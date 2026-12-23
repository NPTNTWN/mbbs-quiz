// JAVASCRIPT LOGIC
        const ENABLE_SHUFFLE = false; 

        let currentQuestionIndex = 0; 
        let score = 0;                
        let activeQuestions = [];     
        let mcqAttempt = null;
        let practiceAttemptId = null;

        function usesMCQChoiceControls() {
            return usesPreviewControls() || mcqAttempt?.mode === "personal";
        }

        function scoringModeLabel() {
            return mcqAttempt?.mode === "personal" ? "Personal keys" : "Neptewne keys";
        }

        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }

        function startQuiz() {
            mcqAttempt = null;
            practiceAttemptId = null;
            activeQuestions = myQuestionBank.map(q => ({ ...q, userAnswer: null }));
            if (ENABLE_SHUFFLE) activeQuestions = shuffleArray(activeQuestions);
            buildQuestionMap();
            showStartScreen();   // the quiz now begins when the Start button is pressed
        };

        function buildQuestionMap() {
            const mapContainer = document.getElementById("question-map");
            mapContainer.innerHTML = ""; 
            for (let i = 0; i < activeQuestions.length; i++) {
                let btn = document.createElement("button");
                btn.className = "map-btn";
                btn.innerText = i + 1;
                btn.onclick = () => jumpToQuestion(i);
                mapContainer.appendChild(btn);
            }
        }

        function updateQuestionMapUI() {
            const mapBtns = document.getElementById("question-map").children;
            for (let i = 0; i < mapBtns.length; i++) {
                mapBtns[i].className = "map-btn"; 
                if (i === currentQuestionIndex) mapBtns[i].classList.add("active");
                
                let q = activeQuestions[i];
                const gradable = gradablePreviewQuestion(q);
                if (q.userAnswer !== null) {
                    if (!gradable || (usesPreviewControls() && questionOnlyPractice())) mapBtns[i].classList.add("answered-neutral");
                    else if (correctMCQResponse(q, q.userAnswer)) mapBtns[i].classList.add("answered-correct");
                    else mapBtns[i].classList.add("answered-incorrect");
                } else if (!gradable) mapBtns[i].classList.add("missing-key");
            }
        }

        function loadQuestion() {
            updatePreviewNotice("mcq");
            document.getElementById("history-button").hidden = false;
            const container = document.getElementById("quiz-container");
            document.getElementById("prev-btn").disabled = (currentQuestionIndex === 0);
            
            if (currentQuestionIndex >= activeQuestions.length) {
                showFinalScore(container, mcqReview);
                return;
            }

            document.getElementById("review-controls").style.display = mcqReview ? "block" : "none";
            document.getElementById("stats-tracker").innerText = 
                `${mcqReview ? "Review · " : ""}Question ${currentQuestionIndex + 1} / ${activeQuestions.length} | ${usesMCQChoiceControls() ? previewStats() : "Score: " + score} · ${scoringModeLabel()}`;
            
            const progressCount = questionOnlyPractice() || mixedPractice() ? answeredMCQCount() : currentQuestionIndex;
            let progressPercentage = (progressCount / activeQuestions.length) * 100;
            document.getElementById("progress-fill").style.width = progressPercentage + "%";
            
            updateQuestionMapUI();

            updatePracticeNextButton();
            const q = activeQuestions[currentQuestionIndex];
            let html = "";
            if (q.caseText) html += `<div class="case-box">${formatScientificText(q.caseText, chosenQuiz, q)}</div>`;
if (q.images) {
    q.images.forEach(src => {
        html += `<a href="${src}" target="_blank"><img class="q-image" src="${src}" alt="Image not found: ${src}"></a>`;
    });
}
html += `<div class="question-text">${formatScientificText(q.question, chosenQuiz, q)}</div>`;
            
            if (usesMCQChoiceControls()) {
                container.innerHTML = html + previewOptions(q);
                const row = savedQuestions.attach(container.querySelector(".question-text"), chosenQuiz, "mcq", q);
                attachQuestionMetadata(row);
                if (typeof attachPracticeRepeats === "function") attachPracticeRepeats(row, chosenQuiz, "mcq", q);
                const reveal = mcqReview || q.userAnswer !== null;
                const standardPaper = !usesPreviewControls();
                document.getElementById("mcq-explanation").innerHTML = standardPaper && reveal
                    ? standardMCQFeedback(q)
                    : previewExplanation(q);
                if (reveal) {
                    document.getElementById("mcq-explanation").innerHTML += renderVisualExplanation(q.visualExplanation);
                }
                showPersonalMCQ(q, row);
                return;
            }
            if (!gradablePreviewQuestion(q)) html += pendingAnswerNotice(q.userAnswer !== null);
            q.options.forEach((opt, index) => {
                let extraClass = mcqReview ? "disabled" : "";
                if (q.userAnswer !== null) {
                    if (correctMCQResponse(q, index)) extraClass = "correct disabled";
                    else if (gradablePreviewQuestion(q) && index === q.userAnswer) extraClass = "incorrect disabled";
                    else extraClass = "disabled";
                }
                const selected = (q.userAnswer ?? q.draftChoices?.[0]) === index;
                html += `<button class="option-btn ${extraClass}" aria-pressed="${selected}" onclick="checkAnswer(this, ${index})">${formatScientificText(opt, chosenQuiz, q)}</button>`;
            });
            
            let displayStyle = (q.userAnswer !== null) ? "block" : "none";
            document.getElementById("mcq-explanation").innerHTML = standardMCQFeedback(q, displayStyle);
            
            const visual = renderVisualExplanation(q.visualExplanation);
            if (visual) document.getElementById("mcq-explanation").insertAdjacentHTML("beforeend", `<div id="visual-answer" style="display: ${displayStyle}">${visual}</div>`);
            container.innerHTML = html;
            const row = savedQuestions.attach(container.querySelector(".question-text"), chosenQuiz, "mcq", q);
            attachQuestionMetadata(row);
            if (typeof attachPracticeRepeats === "function") attachPracticeRepeats(row, chosenQuiz, "mcq", q);
            showPersonalMCQ(q, row);
        }

        function attachQuestionMetadata(row) {
            const metadata = document.createElement("span");
            metadata.className = "practice-metadata";
            metadata.textContent = document.getElementById("stats-tracker").innerText;
            row.append(metadata);
        }

        function standardMCQFeedback(question, displayStyle) {
            const keys = gradablePreviewQuestion(question) ? mcqScoring.official(question) : [];
            const caption = chosenQuiz.provisionalAnswers ? "Suggested answer" : "Neptewne answer";
            const explanation = hasMCQExplanation(question) ? formatScientificText(question.explanation, chosenQuiz, question) : "";
            return mcqFeedback(question, keys, caption, explanation, displayStyle);
        }

        function showPersonalMCQ(question, row) {
            if (!mcqReview && question.userAnswer === null) return;
            const output = document.getElementById("mcq-explanation");
            const shared = document.createElement("div");
            shared.append(...output.childNodes);
            output.append(shared);
            const grading = question.attemptKey ?? { source: "neptewne", choices: questionOnlyPractice() ? [] : mcqScoring.official(question) };
            const actions = document.querySelector("#quiz-container .pending-key-actions");
            personalAnswers.attach(row, { paper: chosenQuiz, mode: "mcq", question, grading, index: currentQuestionIndex }, shared, null, actions);
        }

        function checkAnswer(btn, selected) {
            const q = activeQuestions[currentQuestionIndex];
            if (usesPreviewControls() || q.userAnswer !== null || mcqReview) return;

            q.userAnswer = selected;
            q.draftChoices = [];
            const allBtns = document.querySelectorAll(".option-btn");
            allBtns.forEach((button, index) => {
                button.classList.add("disabled");
                button.setAttribute("aria-pressed", String(index === selected));
            });
            const explanation = document.getElementById("explanation-box");
            if (explanation) explanation.style.display = "block";
            const visual = document.getElementById("visual-answer");
            if (visual) visual.style.display = "block";
            showPersonalMCQ(q, document.querySelector("#quiz-container .bookmark-row"));

            const correct = q.attemptKey?.choices[0] ?? (!q.attemptKey ? q.answerIndex : null);
            if (correctMCQResponse(q, selected)) {
                btn.classList.add("correct");
                score++; 
                document.getElementById("stats-tracker").innerText = 
                    `Question ${currentQuestionIndex + 1} / ${activeQuestions.length} | Score: ${score} · ${scoringModeLabel()}`;
                const metadata = document.querySelector("#quiz-container .practice-metadata");
                if (metadata) metadata.textContent = document.getElementById("stats-tracker").innerText;
            } else if (allBtns[correct]) {
                btn.classList.add("incorrect");
                allBtns[correct].classList.add("correct"); 
            } else {
                const pending = document.getElementById("pending-selection-status");
                if (pending) pending.textContent = pendingSelectionMessage;
            }
            updateQuestionMapUI();
            saveCurrentSession();
        }

        function nextQuestion() {
            if (practiceMode === "written") { writtenNext(); return; }
            if (currentQuestionIndex === activeQuestions.length - 1) {
                if (mcqReview) backToResults();
                else requestFinish();
                return;
            }
            if (currentQuestionIndex < activeQuestions.length) {
                currentQuestionIndex++;
                loadQuestion();
                saveCurrentSession();
            }
        }

        function prevQuestion() {
            if (practiceMode === "written") { writtenPrevious(); return; }
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                loadQuestion();
                saveCurrentSession();
            }
        }

        document.addEventListener("keydown", event => {
            if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey ||
                event.shiftKey || practiceMode !== "mcq" || mcqStage !== "active" || mcqReview ||
                isPaused || practiceOverlay || document.getElementById("practice-content").hidden ||
                document.querySelector("dialog[open], :popover-open")) return;
            const target = event.target;
            if (!(target instanceof Element) || target.isContentEditable ||
                target.closest("input, textarea, select, [role='textbox'], [role='tablist']")) return;
            if (target.closest("button, a[href], summary, [role='button']") &&
                !target.closest(".option-btn, #next-btn, #confirm-selection")) return;
            const number = /^(?:Digit|Numpad)([1-5])$/.exec(event.code)?.[1] ?? /^[1-5]$/.exec(event.key)?.[0];
            const key = event.key.toLowerCase();
            if (!number && ![" ", "arrowleft", "arrowright", "arrowup", "arrowdown", "s"].includes(key)) return;
            const question = activeQuestions[currentQuestionIndex];
            if (!question) return;
            const answered = question.userAnswer !== null;
            if ((key === "arrowup" || key === "arrowdown") && answered) return;
            if ((key === "arrowup" || key === "arrowdown") && target.closest("button:not(.option-btn), a[href], summary, [role='button']")) return;
            const confirm = document.getElementById("confirm-selection");
            if (key === " " && !number) {
                const control = target.closest("button, a[href], summary, [role='button']");
                if (control && !control.matches(".option-btn, #next-btn, #confirm-selection")) return;
            }
            event.preventDefault();
            if (event.repeat) return;
            const options = document.querySelectorAll("#quiz-container .option-btn");
            if (key === "arrowup" || key === "arrowdown") {
                const draft = question.draftChoices || [];
                const multiple = usesMCQChoiceControls() && isMultipleAnswer(question);
                const selected = multiple ? draft.at(-1) : draft[0];
                const index = selected == null ? 0 : Math.max(0, Math.min(options.length - 1, selected + (key === "arrowdown" ? 1 : -1)));
                if (!options[index]) return;
                const retained = multiple ? draft.slice(0, -1).filter(choice => choice !== index) : [];
                question.draftChoices = [...retained, index];
                options.forEach((option, i) => option.setAttribute("aria-pressed", String(question.draftChoices.includes(i))));
                const count = document.getElementById("selection-count");
                if (count) count.textContent = previewSelectionCount(question, question.draftChoices);
                if (confirm) confirm.disabled = !validPreviewChoices(question.draftChoices, question, true);
                options[index].focus({ preventScroll: true });
                saveCurrentSession();
                return;
            }
            if (number) {
                const index = Number(number) - 1;
                if (answered || !options[index]) return;
                options[index].focus({ preventScroll: true });
                if (usesMCQChoiceControls() && isMultipleAnswer(question)) options[index].click();
                else {
                    question.draftChoices = [index];
                    options.forEach((option, i) => option.setAttribute("aria-pressed", String(i === index)));
                    saveCurrentSession();
                }
            }
            else if (key === "arrowleft") prevQuestion();
            else if (key === "s") document.querySelector("#quiz-container [data-bookmark-key]")?.click();
            else if (key === " " && !answered) {
                if (usesMCQChoiceControls() && isMultipleAnswer(question)) {
                    if (confirm && !confirm.disabled) confirm.click();
                } else if (validSavedDraft(question.draftChoices, question, usesMCQChoiceControls())) {
                    options[question.draftChoices[0]]?.click();
                }
            } else if ((key === " " || key === "arrowright") && answered &&
                currentQuestionIndex < activeQuestions.length - 1) nextQuestion();
        });

        function jumpToQuestion(index) {
            currentQuestionIndex = index;
            loadQuestion();
            saveCurrentSession();
        }

function showFinalScore(container, restored = false) {
    updatePreviewNotice("mcq");
    document.getElementById("mcq-explanation").innerHTML = "";
    const completedNow = !restored && mcqStage === "active";
    mcqStage = "complete";
    mcqReview = false;
    const answered = answeredMCQCount();
    const unanswered = activeQuestions.length - answered;
    if (completedNow) {
        practiceAttemptId ??= practiceHistory.newId();
        const counts = mixedPracticeCounts();
        const personal = mcqAttempt?.mode === "personal";
        practiceHistory.record(chosenQuiz.id, { id: practiceAttemptId, score: counts.correct,
            of: counts.gradable, duration: elapsedSeconds, pending: counts.pending,
            pendingAnswered: counts.pendingAnswered,
            status: personal ? "Personal keys" : chosenQuiz.provisionalAnswers ? "Provisional" : counts.gradable ? "Verified" : "Ungraded" });
        if (personal) mcqScoring.savePersonalResult(counts);
        else if (unanswered === 0) saveBestResult();
        if (chosenQuiz.provisionalAnswers && !personal && counts.gradable) {
            try {
                const key = "mbbsquiz:provisional-result:" + chosenQuiz.id;
                const prior = JSON.parse(localStorage.getItem(key));
                localStorage.setItem(key, JSON.stringify({ score: counts.correct, of: counts.gradable,
                    time: elapsedSeconds, pending: counts.pending, historyId: practiceAttemptId,
                    legacy: prior?.historyId ? prior.legacy : prior }));
            }
            catch (e) { /* Practice remains available without storage. */ }
        }
    }
    stopTimer();
    document.getElementById("timer-row").style.display = "none";
    document.getElementById("progress-fill").style.width = (answered / activeQuestions.length * 100) + "%";
    document.getElementById("stats-tracker").innerText = "";
    document.getElementById("question-map").style.display = "none";
    document.querySelector(".nav-controls").style.display = "none";
    document.getElementById("review-controls").style.display = "none";

    let percentage = Math.round((score / activeQuestions.length) * 100);
    const recorded = mcqAttempt?.completedResult;

    // Time summary
    const avg = Math.round(elapsedSeconds / activeQuestions.length);
    let slowest = 0;
    questionSeconds.forEach((t, i) => { if (t > questionSeconds[slowest]) slowest = i; });

    container.innerHTML = `
        <div class="score-board">
            <h2>Practice finished</h2>
            <p class="search-meta">${scoringModeLabel()}</p>
            ${mcqAttempt?.keys.some(key => key.source === "invalidated") ? '<p>Questions with changed grading identities are ungraded and marked for review.</p>' : ""}
            ${recorded ? `<p class="results-score">Recorded score before bank update: ${recorded.score} / ${recorded.of}</p>`
                : mixedPractice() ? mixedPracticeResults() : questionOnlyPractice() ? "" : `<p class="results-score">${chosenQuiz.provisionalAnswers ? "Provisional practice score" : "Final score"}: ${score} / ${activeQuestions.length}</p>
            <p class="results-percentage">You scored ${percentage}%</p>`}
            ${mixedPractice() ? "" : `<p>${answered} answered · ${unanswered} unanswered</p>`}
            <div class="time-summary">
                <div><span>Total time</span><b>${formatTime(elapsedSeconds)}</b></div>
                <div><span>Average per question</span><b>${formatTime(avg)}</b></div>
                <div><span>Slowest question</span><b>#${slowest + 1} (${formatTime(questionSeconds[slowest])})</b></div>
            </div>
            <div class="score-actions">
                <button class="nav-btn score-primary" onclick="reviewMCQ()">Review Questions</button>
                <button class="nav-btn score-secondary" onclick="restartMode()">Restart</button>
                <button class="nav-btn history-result" onclick="practiceHistory.show(chosenQuiz)">History</button>
                ${typeof writtenQuestionBank !== "undefined" && writtenQuestionBank.length ? `<button class="nav-btn score-secondary" onclick="switchMode('written')">Switch to Written</button>` : ""}
            </div>
        </div>
    `;
    if (!restored) saveCurrentSession();
}
        

        // ======================== TIMER ========================
        let elapsedSeconds = 0;     // total time while the clock was running
        let timerId = null;         // the running clock (null = stopped)
        let isPaused = false;
        let questionSeconds = [];   // seconds spent on each question

        function formatTime(sec) {
            const h = Math.floor(sec / 3600);
            const m = Math.floor((sec % 3600) / 60);
            const s = sec % 60;
            const mm = String(m).padStart(2, "0");
            const ss = String(s).padStart(2, "0");
        return h > 0 ? h + ":" + mm + ":" + ss : mm + ":" + ss;
        }

        function startTimer() {
            if (timerId !== null) return;
            timerId = setInterval(() => {
                if (document.hidden) { pauseQuiz(); return; }
                elapsedSeconds++;
                if (practiceMode === "mcq") questionSeconds[currentQuestionIndex] = (questionSeconds[currentQuestionIndex] || 0) + 1;
                document.getElementById("timer-display").innerText = "⏱ " + formatTime(elapsedSeconds);
                if (elapsedSeconds % 10 === 0) saveCurrentSession();
            }, 1000);
        }

        function stopTimer() {
            clearInterval(timerId);
            timerId = null;
        }

        function pauseQuiz() {      
            if (timerId === null || isPaused) return;
            stopTimer();
            isPaused = true;
            showPauseOverlay();
            saveCurrentSession();
        }

        function resumeQuiz() {     
            if (!isPaused) return;
            isPaused = false;
            closePracticeOverlay();
            if (practiceMode === "mcq") {
                const draft = activeQuestions[currentQuestionIndex]?.draftChoices;
                if (draft?.length) document.querySelectorAll("#quiz-container .option-btn")[draft[0]]?.focus({ preventScroll: true });
            }
            startTimer();
            saveCurrentSession();
        }

        // Pause automatically when the tab is hidden (switch tab, minimize, lock the phone)
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) pauseQuiz();
            saveCurrentSession();
        });
        // Some phones fire pagehide instead of visibilitychange when switching apps
        window.addEventListener("pagehide", () => { pauseQuiz(); saveCurrentSession(); });

        // ===================== START SCREEN =====================
        function showStartScreen() {
            updatePreviewNotice("mcq");
            document.getElementById("mcq-explanation").innerHTML = "";
            document.getElementById("review-controls").style.display = "none";
            document.getElementById("question-map").style.display = "none";
            document.querySelector(".nav-controls").style.display = "none";
            document.getElementById("stats-tracker").innerText = "";
            document.getElementById("quiz-container").innerHTML = `
                <div class="start-card">
                    <div class="start-count">${activeQuestions.length} questions</div>
                    <p class="start-text">The timer starts when you press Start. It pauses automatically if you leave this tab.</p>
                    ${usesPreviewControls() ? "" : `<p class="start-text">${chosenQuiz.provisionalAnswers ? "AI-assisted answers for study reference." : "Some answers are AI-assisted. double-check answers."}</p>`}
                    ${partialPaperNotice(chosenQuiz)}
                    ${incompatibleScoringSave ? '<p class="progress-notice">The saved scoring keys could not be restored. Your progress is still saved.</p>' : ""}
                    <fieldset class="mcq-scoring-selector">
                        <legend>Scoring mode</legend>
                        <div class="mcq-segments">
                            <label><input type="radio" name="mcq-scoring-mode" value="neptewne"><span>Neptewne keys</span></label>
                            <label><input type="radio" name="mcq-scoring-mode" value="personal"><span>Personal keys</span></label>
                        </div>
                        <output aria-live="polite"></output>
                    </fieldset>
                    <button class="nav-btn start-btn" onclick="beginQuiz()">Start</button>
                </div>`;
            mcqScoring.setupSelector(document.querySelector(".mcq-scoring-selector"), chosenQuiz, activeQuestions);
        }

        function beginQuiz() {
            if (incompatibleScoringSave && !confirm("Start a new attempt and replace the saved attempt?")) return;
            incompatibleScoringSave = false;
            practiceAttemptId = practiceHistory.newId();
            const mode = document.querySelector('input[name="mcq-scoring-mode"]:checked').value;
            mcqAttempt = mcqScoring.create(mode, chosenQuiz, activeQuestions);
            activeQuestions = mcqScoring.apply(activeQuestions, mcqAttempt);
            mcqStage = "active";
            document.getElementById("question-map").style.display = "";
            document.querySelector(".nav-controls").style.display = "";
            document.getElementById("timer-row").style.display = "flex";
            questionSeconds = activeQuestions.map(() => 0);
            document.getElementById("timer-display").innerText = "⏱ " + formatTime(elapsedSeconds);
            loadQuestion();
            startTimer();
            saveCurrentSession();
        }

 
// ============ BEST RESULT (saved in this browser only) ============
function saveBestResult() {
    try {
        // Skip provisional keys and papers whose question count may change.
        if (typeof chosenQuiz === "undefined" || chosenQuiz.status === "progress" || usesPreviewControls() || chosenQuiz.provisionalAnswers ||
            mcqAttempt?.mode === "personal" || (mcqAttempt && activeQuestions.some(q => !gradablePreviewQuestion(q)))) return;
        const time = (typeof elapsedSeconds !== "undefined") ? elapsedSeconds : null;
        const key = "mbbsquiz:" + chosenQuiz.id;
        const old = JSON.parse(localStorage.getItem(key));
        const better = !old || score > old.score ||
            (score === old.score && time !== null && (old.time == null || time < old.time));
        if (better) {
            localStorage.setItem(key, JSON.stringify({ score: score, of: activeQuestions.length, time,
                historyId: practiceAttemptId, legacy: old?.historyId ? old.legacy : old }));
        }
    } catch (e) { /* storage not available, ignore */ }
}        

        
