// Coordinate the two practice sessions and their local saved progress.
let practiceMode = "mcq";
let mcqStage = "start";
let mcqSession = null;
let writtenClock = { elapsed: 0, paused: false };

function loadWrittenBank(path, onReady) {
    const script = document.createElement("script");
    script.src = path;
    script.onload = function () {
        const writtenAvailable = typeof writtenQuestionBank !== "undefined" && !!writtenQuestionBank?.length;
        if (writtenAvailable) {
            if (chosenQuiz.file) document.getElementById("practice-modes").style.display = "flex";
            else practiceMode = "written";
            initializeSavedWritten();
            if (practiceMode === "mcq" && mcqStage === "complete" && !mcqReview) showFinalScore(document.getElementById("quiz-container"), true);
        }
        if (writtenAvailable || chosenQuiz.file) onReady?.(writtenAvailable);
    };
    script.onerror = function () {
        if (!chosenQuiz.file) document.getElementById("quiz-container").textContent = "Could not load Written practice.";
        // The existing MCQ remains usable if the optional bank cannot load.
        console.warn("Could not load Written practice: " + path);
        if (chosenQuiz.file) onReady?.(false);
    };
    document.body.appendChild(script);
}

function switchMode(mode) {
    if (mode === practiceMode || (mode === "mcq" && !chosenQuiz.file)) return;
    saveCurrentSession();
    stopTimer();
    if (practiceMode === "mcq") {
        mcqSession = { elapsed: elapsedSeconds, paused: isPaused,
            completion: document.getElementById("quiz-container").innerHTML };
    } else {
        writtenClock = { elapsed: elapsedSeconds, paused: isPaused };
    }
    closePracticeOverlay();
    isPaused = false;
    practiceMode = mode;
    try { localStorage.setItem("mbbsquiz:lastmode:" + chosenQuiz.id, mode); } catch (e) {}
    ["mcq", "written"].forEach(function (name) {
        const button = document.getElementById("mode-" + name);
        button.classList.toggle("active", name === mode);
        button.setAttribute("aria-pressed", String(name === mode));
    });
    if (mode === "written") {
        document.getElementById("mcq-explanation").innerHTML = "";
        elapsedSeconds = writtenClock.elapsed;
        isPaused = writtenClock.paused;
        if (pendingWritten) continueSaved();
        else { renderWritten(); if (writtenStage === "active" && !writtenReview) restorePracticeTimer(); }
    } else {
        elapsedSeconds = mcqSession.elapsed;
        isPaused = mcqSession.paused;
        document.getElementById("progress-fill").style.width = "0%";
        if (pendingMCQ) {
            continueSaved();
        } else if (mcqStage === "start") {
            buildQuestionMap();
            document.getElementById("timer-row").style.display = "none";
            showStartScreen();
        } else if (mcqStage === "complete" && !mcqReview) {
            document.getElementById("timer-row").style.display = "none";
            document.getElementById("question-map").style.display = "none";
            document.querySelector(".nav-controls").style.display = "none";
            document.getElementById("stats-tracker").innerText = "Quiz Complete";
            document.getElementById("progress-fill").style.width = "100%";
            showFinalScore(document.getElementById("quiz-container"), true);
        } else {
            buildQuestionMap();
            document.getElementById("question-map").style.display = "";
            document.querySelector(".nav-controls").style.display = "";
            document.getElementById("timer-row").style.display = mcqReview ? "none" : "flex";
            loadQuestion();
            if (!mcqReview) restorePracticeTimer();
        }
    }
}

function restorePracticeTimer() {
    document.getElementById("timer-display").innerText = "⏱ " + formatTime(elapsedSeconds);
    if (isPaused) showPauseOverlay();
    else startTimer();
}

// Versioned snapshots store answers and progress, never the question banks.
const SESSION_SCHEMA = 1;
let pendingMCQ = null;
let pendingWritten = null;
let mcqReview = false;
let writtenReview = false;
let savedLastMode = "mcq";
let incompatibleScoringSave = false;

function bankSignature(bank) {
    const text = JSON.stringify(bank);
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
    return (hash >>> 0).toString(16) + ":" + text.length;
}
// Written progress depends on question structure, even when model answers change.
function writtenBankSignature(bank) {
    const structure = bank.map(q => ({
        id: q.id, type: q.type, section: q.section, number: q.number,
        marks: q.marks, question: q.question, caseText: q.caseText,
        subquestions: q.subquestions?.map(sub => ({
            id: sub.id, number: sub.number, marks: sub.marks, question: sub.question
        }))
    }));
    return "written-v1:" + bankSignature(structure);
}
function matchesSessionBank(mode, bank, signature) {
    if (mode === "mcq") return signature === bankSignature(bank);
    // Legacy sessions are safe only if their full-bank signature still matches.
    if (signature === writtenBankSignature(bank) || signature === bankSignature(bank)) return true;
    // Older Written saves can still match the bank before figures were attached.
    return bank.some(q => q.images || q.imageLabels) &&
        signature === bankSignature(bank.map(({ images, imageLabels, ...question }) => question));
}
function sessionKey(mode) { return "mbbsquiz:session:" + chosenQuiz.id + ":" + mode; }
// Reconstruct earlier banks only for the reviewed papers and known source fingerprints.
function previousPreviewBank(bank, signature) {
    if (!chosenQuiz.reviewedStudyAnswers) return null;
    const id = chosenQuiz.id;
    const pending = { micro2022: "761afd13:10605", micro2023: "a1e60fbf:11293",
        "immuno2022-1": "c87a25b0:13605", "immuno2022-2": "ad2c21e9:12435" }[id];
    const previousMicrobiology = id === "micro2023" && signature === "ccf5adea:12383";
    if ((!pending || signature !== pending) && !previousMicrobiology) return null;
    const prior = bank.map(question => {
        if (previousMicrobiology && question.id !== "micro2023-mcq-6") return question;
        const { answerIndices, reviewRecommended, ...original } = question;
        if (question.id === "immuno2022-1-mcq-17" && question.options[1] === "B. TNF-α") {
            original.options = question.options.map((option, i) => i === 1 ? "B. TNF-" : option);
        }
        return { ...original, answerIndex: null, explanation: "Answer pending.", answerStatus: "pending" };
    });
    return bankSignature(prior) === signature ? prior : null;
}
// Each verified migration applies to one paper, mode and exact destination bank.
const releaseSessionMigrations = {
    "intmed2020a:mcq": { prior: ["22a59f43:22753", "7f39b383:20654", "f841081e:22333"], target: "6427f19c:20234", ungraded: true, currentPrior: "f841081e:22333" },
    "intmed2020b:mcq": { prior: ["32568a06:23173", "464cfc16:21115", "b2dd587d:22781"], target: "5f27ab67:20723", ungraded: true, currentPrior: "b2dd587d:22781", gradedPrior: "920c7aca:22809", priorPending: [5, 8] },
    "intmed2021a:mcq": { prior: ["8f075ea3:20893", "b4e91941:18858", "f7ba050c:20524"], target: "58e946e3:18500", ungraded: true, currentPrior: "f7ba050c:20524", gradedPrior: "2e3de291:20487", priorPending: [29], options: { index: 29, map: [0, null, null, null, null] } },
    "gyob2020a:mcq": {"prior":["dbd1fd35:19925"],"target":"520d1b5:50152","ungraded":true},
    "gyob2021a:mcq": {"prior":["e1c0605c:22473"],"target":"4f314c25:51233","ungraded":true},
    "intmed2016:written": {"prior":["written-v1:371d68b6:2959","8d91e2c3:3690"],"target":"written-v1:371d68b6:2959"},
    "intmed2017:written": {"prior":["written-v1:54a1f464:3529","578548cb:4306"],"target":"written-v1:54a1f464:3529"},
    "intmed2018:mcq": {"prior":["a8e9c823:32822"],"target":"6827fad0:32796"},
    "intmed2018:written": {"prior":["written-v1:80334453:5454","3a60a252:6195"],"target":"written-v1:80334453:5454"},
    "surg2016:mcq": {"prior":["7a657b8:47453"],"target":"caf3cfb1:45688"},
    "surg2016:written": {"prior":["written-v1:96f811bd:2325","a0ed2f29:2849"],"target":"written-v1:96f811bd:2325"},
    "surg2017:mcq": {"prior":["c83f8e44:44240"],"target":"70150283:42442"},
    "surg2017:written": {"prior":["written-v1:d69e34a0:2367","8aba7a68:2847"],"target":"written-v1:d69e34a0:2367"},
    "surg2018:mcq": {"prior":["ec39a1ea:46934"],"target":"b3c61f3:45016"},
    "surg2018:written": {"prior":["written-v1:22a3262f:2375","7456da3a:2924"],"target":"written-v1:22a3262f:2375"},
    "gyob2016:mcq": {"prior":["9dfcd9a4:24889"],"target":"696259ee:24924","options":{"index":21,"map":[0,3,4]}},
    "gyob2016:written": {"prior":["written-v1:e8ff91fb:3421","37d142c5:4096"],"target":"written-v1:e8ff91fb:3421"},
    "gyob2017:written": {"prior":["written-v1:566858a3:3556","6e175407:4261"],"target":"written-v1:566858a3:3556"},
    "gyob2018:written": {"prior":["written-v1:8d127178:3106","d7db74cb:3799"],"target":"written-v1:8d127178:3106"},
    "frsc2015:written": {"prior":["written-v1:edf26b56:2807","7aa57992:3783"],"target":"written-v1:edf26b56:2807"},
    "frsc2016:written": {"prior":["written-v1:8e126f9:3270","dfc59f49:4326"],"target":"written-v1:8e126f9:3270"},
    "frsc2017:written": {"prior":["written-v1:e4a006da:5861","caeb641a:7392"],"target":"written-v1:82f82e57:5848"},
    "frsc2018:written": {"prior":["written-v1:e65e977f:5468","a5c07d73:6836"],"target":"written-v1:dafc7e61:5470"},
    "frsc2021:written": {"prior":["written-v1:ce5d29b1:5637","55acc6e1:7098"],"target":"written-v1:58120a6b:5629"},
    "immuno2022-1:written": {"prior":["written-v1:a77d09a7:2437","9b160526:3273"],"target":"written-v1:a77d09a7:2437"},
    "immuno2022-2:written": {"prior":["written-v1:6f5976c:2347","90041df6:3183"],"target":"written-v1:6f5976c:2347"},
    "physio2022:written": {"prior":["written-v1:7e1d5509:1772","e6a3f981:2228"],"target":"written-v1:7e1d5509:1772"},
    "physio2023:written": {"prior":["written-v1:6b9e0ec0:1346","8ad62010:1802"],"target":"written-v1:6b9e0ec0:1346"},
    "micro2022:written": {"prior":["written-v1:9660f22f:2380","932dcfff:3249"],"target":"written-v1:9660f22f:2380"},
    "micro2023:written": {"prior":["written-v1:aa13ad63:2210","7b66b53e:3079"],"target":"written-v1:aa13ad63:2210"},
    "molbio2019:written": {"prior":["written-v1:70e5482e:2397","a7ccebd4:3198"],"target":"written-v1:70e5482e:2397"},
    "molbio2022:written": {"prior":["written-v1:7d4bd1d5:1884","924fe55f:2685"],"target":"written-v1:7d4bd1d5:1884"},
    "pharma2017:written": {"prior":["written-v1:cca66f70:4191","a6737c9e:4321"],"target":"written-v1:263e5604:4192"},
    "pharma2018:written": {"prior":["written-v1:bb59eb83:4337","5216acbf:4469"],"target":"written-v1:bb59eb83:4337"},
    "pharma2019:written": {"prior":["written-v1:b3b7ff26:4063","bc23382e:4231"],"target":"written-v1:b3b7ff26:4063"},
};

function migrateReleaseSession(mode, bank, saved) {
    if (saved?.schema !== SESSION_SCHEMA) return;
    const migration = releaseSessionMigrations[chosenQuiz.id + ":" + mode];
    if (!migration) return;
    const current = saved.bank === migration.currentPrior && !!migration.currentPrior;
    const graded = saved.bank === migration.gradedPrior && !!migration.gradedPrior;
    if (!graded && ![].concat(migration.prior).includes(saved.bank)) return;
    const signature = mode === "mcq" ? bankSignature(bank) : writtenBankSignature(bank);
    if (signature !== migration.target) return;
    if (migration.options && !current) {
        const { index, map } = migration.options;
        if (!Array.isArray(saved.answers)) return;
        const answer = saved.answers[index];
        if (answer !== null) {
            if (!Number.isInteger(answer) || answer < 0 || answer >= map.length) return;
            saved.answers[index] = map[answer];
        }
    }
    saved.bank = signature;
    return graded ? { priorPending: migration.priorPending } : { ungraded: !current && migration.ungraded };
}
function readSession(mode, bank) {
    try {
        const value = JSON.parse(localStorage.getItem(sessionKey(mode)));
        const migration = migrateReleaseSession(mode, bank, value);
        const priorPending = migration?.priorPending;
        const previous = mode === "mcq" && value && previousPreviewBank(bank, value.bank);
        if (!value || value.schema !== SESSION_SCHEMA || (!previous && !matchesSessionBank(mode, bank, value.bank)) ||
            !["active", "complete"].includes(value.stage) || !Number.isInteger(value.index) ||
            value.index < 0 || value.index > bank.length || !Number.isInteger(value.elapsed) || value.elapsed < 0 ||
            typeof value.paused !== "boolean") return null;
        if (mode === "mcq") {
            if (value.scoring !== undefined) return readScoredSession(value, bank, !!(migration || previous));
            const mixed = mixedPractice(bank);
            // Dev.8 used this bank ungraded; dev.9 used it in mixed mode.
            const previousMixed = previous && chosenQuiz.id === "micro2023" &&
                value.bank === "ccf5adea:12383" && value.scoreMode === "mixed";
            // The private Gynecology banks are unchanged; only their scoring mode changed.
            const legacyUngradedGyne = !previous && mixed && value.scoreMode === undefined &&
                value.bank === bankSignature(bank) && chosenQuiz.status === "preview" &&
                chosenQuiz.provisionalAnswers && chosenQuiz.scorePreview &&
                ["gyob2020a", "gyob2021a"].includes(chosenQuiz.id);
            const priorUngraded = migration?.ungraded || legacyUngradedGyne;
            const expectedScoreMode = priorPending || previousMixed || (mixed && !previous && !priorUngraded) ? "mixed" : undefined;
            if (value.scoreMode !== expectedScoreMode) return null;
            if (!Array.isArray(value.answers) || value.answers.length !== bank.length ||
                !value.answers.every((answer, i) => validSavedAnswer(answer, bank[i])) ||
                !Array.isArray(value.times) || value.times.length !== bank.length ||
                !value.times.every(t => Number.isInteger(t) && t >= 0) ||
                value.score !== (priorUngraded || (previous && !previousMixed) || questionOnlyPractice(bank) ? 0 : mcqSessionScore(value.answers, previous || bank, priorPending))) return null;
            if (value.drafts !== undefined && (!usesPreviewControls() || !Array.isArray(value.drafts) ||
                value.drafts.length !== bank.length || !value.drafts.every((draft, i) =>
                    draft === null || (value.answers[i] === null && validPreviewChoices(draft, bank[i], false))))) return null;
            if (previous || priorUngraded || priorPending) {
                value.bank = bankSignature(bank);
                value.score = questionOnlyPractice(bank) ? 0 : mcqSessionScore(value.answers, bank);
                if (mixed) value.scoreMode = "mixed";
                else delete value.scoreMode;
            }
        } else {
            if (value.index >= bank.length || !value.visited || typeof value.visited !== "object" ||
                !value.revealed || typeof value.revealed !== "object" || Array.isArray(value.visited) || Array.isArray(value.revealed)) return null;
            const ids = bank.map(q => q.id);
            if (!Object.keys(value.visited).every(id => ids.includes(id) && value.visited[id] === true)) return null;
            const keys = [];
            bank.forEach((q, i) => {
                keys.push("question-" + i);
                if (q.type === "case" && q.subquestions?.length) q.subquestions.forEach((sub, j) => keys.push("sub-" + i + "-" + j));
            });
            if (!Object.keys(value.revealed).every(key => keys.includes(key) && typeof value.revealed[key] === "boolean")) return null;
        }
        if (value.stage === "active" && value.index >= bank.length) return null;
        return value;
    } catch (e) { return null; }
}
function readScoredSession(value, bank, migrated) {
    const scoring = mcqScoring.restore(value.scoring, chosenQuiz, bank, migrated);
    if (!scoring || (value.stage === "active" && value.index >= bank.length)) return null;
    const scoredBank = mcqScoring.apply(bank, scoring);
    const choices = usesPreviewControls() || scoring.mode === "personal";
    if (!Array.isArray(value.answers) || value.answers.length !== bank.length ||
        !value.answers.every((answer, i) => validSavedAnswer(answer, bank[i], choices)) ||
        !Array.isArray(value.times) || value.times.length !== bank.length ||
        !value.times.every(t => Number.isInteger(t) && t >= 0) ||
        !Number.isInteger(value.score) || value.score < 0 || value.score > bank.length) return null;
    if (value.drafts !== undefined && (!choices || !Array.isArray(value.drafts) ||
        value.drafts.length !== bank.length || !value.drafts.every((draft, i) =>
            draft === null || (value.answers[i] === null && validPreviewChoices(draft, bank[i], false))))) return null;
    const restoredScore = mcqSessionScore(value.answers, scoredBank);
    if (!migrated && value.score !== restoredScore) return null;
    if (migrated && value.stage === "complete" && !scoring.completedResult &&
        scoring.keys.some(key => key.source === "invalidated")) {
        const of = value.scoring.keys.filter(key => key.choices.length).length;
        if (value.score > of) return null;
        scoring.completedResult = { score: value.score, of };
    }
    return { ...value, bank: bankSignature(bank), score: restoredScore, scoring };
}
function mcqSessionScore(answers, bank, pending = []) {
    return answers.reduce((total, answer, i) => total + Number(!pending.includes(i) && (!usesPreviewControls() || gradablePreviewQuestion(bank[i])) &&
        correctMCQResponse(bank[i], answer) === true), 0);
}
function saveCurrentSession() {
    if (typeof chosenQuiz === "undefined" || !chosenQuiz) return;
    let data;
    if (practiceMode === "mcq") {
        if (pendingMCQ || mcqStage === "start" || !activeQuestions.length) return;
        data = { schema: SESSION_SCHEMA, bank: bankSignature(myQuestionBank), stage: mcqStage,
            index: currentQuestionIndex, answers: activeQuestions.map(q => q.userAnswer), score: score,
            elapsed: elapsedSeconds, times: questionSeconds, paused: isPaused };
        if (mixedPractice()) data.scoreMode = "mixed";
        if (mcqAttempt) data.scoring = mcqAttempt;
        if (usesMCQChoiceControls()) data.drafts = activeQuestions.map(q => q.draftChoices?.length ? q.draftChoices : null);
    } else {
        if (pendingWritten || writtenStage === "start" || typeof writtenQuestionBank === "undefined") return;
        data = { schema: SESSION_SCHEMA, bank: writtenBankSignature(writtenQuestionBank), stage: writtenStage,
            index: writtenIndex, visited: writtenVisited, revealed: writtenRevealed,
            elapsed: elapsedSeconds, paused: isPaused };
    }
    try {
        const key = sessionKey(practiceMode), value = JSON.stringify(data);
        if (localStorage.getItem(key) !== value) localStorage.setItem(key, value);
    } catch (e) { /* Practice continues in memory when storage is unavailable. */ }
}
function initializeSavedMCQ() {
    pendingMCQ = readSession("mcq", myQuestionBank);
    try { savedLastMode = localStorage.getItem("mbbsquiz:lastmode:" + chosenQuiz.id) || "mcq"; } catch (e) {}
    if (pendingMCQ) continueSaved();
    else {
        try {
            incompatibleScoringSave = JSON.parse(localStorage.getItem(sessionKey("mcq")))?.scoring !== undefined;
        } catch { /* A malformed legacy save cannot supply a scoring snapshot. */ }
        if (incompatibleScoringSave) showStartScreen();
    }
}
function initializeSavedWritten() {
    pendingWritten = readSession("written", writtenQuestionBank);
    if (!chosenQuiz.file) {
        if (pendingWritten) continueSaved();
        else renderWritten();
    } else if (savedLastMode === "written") switchMode("written");
}
function continueSaved() {
    if (practiceMode === "mcq") {
        const data = pendingMCQ; pendingMCQ = null;
        mcqAttempt = data.scoring ?? null;
        activeQuestions = mcqScoring.apply(myQuestionBank, mcqAttempt)
            .map((q, i) => ({ ...q, userAnswer: data.answers[i], draftChoices: data.drafts?.[i] || [] }));
        currentQuestionIndex = data.index; score = data.score; questionSeconds = data.times.slice();
        elapsedSeconds = data.elapsed; isPaused = data.stage === "active"; mcqStage = data.stage; mcqReview = false;
        if (mcqStage === "complete") showFinalScore(document.getElementById("quiz-container"), true);
        else { buildQuestionMap(); document.getElementById("question-map").style.display = ""; document.querySelector(".nav-controls").style.display = ""; document.getElementById("timer-row").style.display = "flex"; loadQuestion(); restorePracticeTimer(); }
    } else {
        const data = pendingWritten; pendingWritten = null;
        writtenStage = data.stage; writtenIndex = data.index; writtenVisited = data.visited; writtenRevealed = data.revealed;
        elapsedSeconds = data.elapsed; isPaused = data.stage === "active"; writtenReview = false;
        renderWritten(); if (writtenStage === "active") restorePracticeTimer();
    }
}
function restartMode() {
    if (!confirm("Restart this practice mode and delete its saved progress?")) return;
    resetPracticeMode();
}
function resetPracticeMode() {
    stopTimer(); isPaused = false; closePracticeOverlay();
    try { localStorage.removeItem(sessionKey(practiceMode)); } catch (e) {}
    elapsedSeconds = 0;
    document.getElementById("timer-row").style.display = "none";
    document.getElementById("progress-fill").style.width = "0%";
    document.getElementById("review-controls").style.display = "none";
    if (practiceMode === "mcq") {
        pendingMCQ = null; incompatibleScoringSave = false; mcqStage = "start"; mcqReview = false; score = 0; currentQuestionIndex = 0; questionSeconds = [];
        startQuiz();
    } else {
        pendingWritten = null; writtenStage = "start"; writtenReview = false; writtenIndex = 0; writtenVisited = {}; writtenRevealed = {};
        renderWritten();
    }
}
function reviewMCQ() {
    stopTimer(); isPaused = false; document.getElementById("pause-overlay").style.display = "none";
    mcqReview = true; currentQuestionIndex = 0; buildQuestionMap();
    document.getElementById("question-map").style.display = "";
    document.querySelector(".nav-controls").style.display = "";
    loadQuestion();
}

function backToResults() {
    if (practiceMode === "mcq") showFinalScore(document.getElementById("quiz-container"), true);
    else { writtenReview = false; renderWritten(); }
}

let practiceOverlay = "";
let finishWasRunning = false;

function practicePosition() {
    return practiceMode === "mcq"
        ? { index: currentQuestionIndex, total: activeQuestions.length, review: mcqReview }
        : { index: writtenIndex, total: writtenQuestionBank.length, review: writtenReview };
}

function updatePracticeNextButton() {
    const { index, total, review } = practicePosition();
    document.getElementById("next-btn").textContent = index < total - 1
        ? "Next →" : review ? "Back to Results" : "Finish Practice";
}

function showPracticeOverlay(kind, title, message, primary, primaryAction, secondary, secondaryAction) {
    practiceOverlay = kind;
    const overlay = document.getElementById("pause-overlay");
    document.getElementById("pause-card").dataset.dialog = kind;
    document.getElementById("pause-content").innerHTML =
        '<h2 id="practice-dialog-title" class="pause-title">' + title + '</h2>' +
        '<p class="pause-sub">' + message + '</p>' +
        '<div class="practice-dialog-actions">' +
        '<button type="button" class="nav-btn practice-primary" onclick="' + primaryAction + '">' + primary + '</button>' +
        '<button type="button" class="nav-btn" onclick="' + secondaryAction + '">' + secondary + '</button></div>';
    document.querySelector(".container").inert = true;
    overlay.style.display = "flex";
    document.querySelector("#pause-card button").focus();
}

function closePracticeOverlay() {
    practiceOverlay = "";
    document.querySelector(".container").inert = false;
    document.getElementById("pause-overlay").style.display = "none";
}

function showPauseOverlay() {
    const { index, total } = practicePosition();
    showPracticeOverlay("pause", "Paused", "Question " + (index + 1) + " of " + total + " · " + formatTime(elapsedSeconds),
        "Continue", "resumeQuiz()", "Start Again", "confirmStartAgain()");
}

function resumeFromBackdrop() {
    if (practiceOverlay === "pause") resumeQuiz();
}

function confirmStartAgain() {
    showPracticeOverlay("restart", "Start again?",
        "Only this practice mode will be reset. Other progress and best scores will be preserved.",
        "Start fresh", "resetPracticeMode()", "Cancel", "showPauseOverlay()");
}

function answeredMCQCount() {
    return activeQuestions.filter(q => q.userAnswer !== null).length;
}

function requestFinish() {
    const { total, review } = practicePosition();
    const stage = practiceMode === "mcq" ? mcqStage : writtenStage;
    if (stage !== "active" || review || practiceOverlay) return;
    finishWasRunning = timerId !== null;
    stopTimer();
    saveCurrentSession();
    const message = practiceMode === "mcq"
        ? answeredMCQCount() + " of " + total + " questions answered. Unanswered questions remain unanswered."
        : Object.keys(writtenVisited).length + " of " + total + " questions viewed.";
    showPracticeOverlay("finish", "Finish practice?", message,
        "Finish Practice", "confirmFinish()", "Keep practising", "cancelFinish()");
}

function cancelFinish() {
    if (practiceOverlay !== "finish") return;
    closePracticeOverlay();
    if (finishWasRunning && !document.hidden) startTimer();
    else if (finishWasRunning) {
        isPaused = true;
        showPauseOverlay();
        saveCurrentSession();
    }
}

function confirmFinish() {
    if (practiceOverlay !== "finish") return;
    closePracticeOverlay();
    if (practiceMode === "mcq") showFinalScore(document.getElementById("quiz-container"));
    else finishWritten();
}
