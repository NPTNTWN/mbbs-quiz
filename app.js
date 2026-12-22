// JAVASCRIPT LOGIC
        const ENABLE_SHUFFLE = false; 

        let currentQuestionIndex = 0; 
        let score = 0;                
        let activeQuestions = [];     
        let mcqAttempt = null;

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
            let html = q.caseText ? `<div class="case-box">${formatScientificText(q.caseText, chosenQuiz, q)}</div>` : "";
if (q.images) {
    q.images.forEach(src => {
        html += `<a href="${src}" target="_blank"><img class="q-image" src="${src}" alt="Image not found: ${src}"></a>`;
    });
}
html += `<div class="question-text">${formatScientificText(q.question, chosenQuiz, q)}</div>`;
            
            if (usesMCQChoiceControls()) {
                container.innerHTML = html + previewOptions(q);
                const row = savedQuestions.attach(container.querySelector(".question-text"), chosenQuiz, "mcq", q);
                const reveal = mcqReview || (!questionOnlyPractice() && q.userAnswer !== null);
                const standardPaper = !usesPreviewControls();
                document.getElementById("mcq-explanation").innerHTML = standardPaper && reveal && hasMCQExplanation(q)
                    ? `<div id="explanation-box" class="explanation"><strong>Rationale:</strong> ${formatScientificText(q.explanation, chosenQuiz, q)}</div>`
                    : previewExplanation(q);
                if (reveal && (standardPaper || ((chosenQuiz.reviewedStudyAnswers ||
                    (chosenQuiz.provisionalAnswers && chosenQuiz.scorePreview)) &&
                    (mcqScoring.official(q).length || !mixedPractice())))) {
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
                html += `<button class="option-btn ${extraClass}" onclick="checkAnswer(this, ${index})">${formatScientificText(opt, chosenQuiz, q)}</button>`;
            });
            
            let displayStyle = (q.userAnswer !== null) ? "block" : "none";
            const letters = chosenQuiz.provisionalAnswers ? mcqAnswerLetters(q) : "";
            const caption = letters ? "Suggested answer: " + letters : "Rationale:";
            const reviewNotice = q.reviewRecommended ? '<span class="academic-notice">Review recommended</span>' : "";
            document.getElementById("mcq-explanation").innerHTML = hasMCQExplanation(q) ? `<div id="explanation-box" class="explanation" style="display: ${displayStyle}"><strong>${caption}</strong> ${formatScientificText(q.explanation, chosenQuiz, q)}${reviewNotice}</div>` : "";
            
            const visual = renderVisualExplanation(q.visualExplanation);
            if (visual) document.getElementById("mcq-explanation").insertAdjacentHTML("beforeend", `<div id="visual-answer" style="display: ${displayStyle}">${visual}</div>`);
            container.innerHTML = html;
            showPersonalMCQ(q, savedQuestions.attach(container.querySelector(".question-text"), chosenQuiz, "mcq", q));
        }

        function showPersonalMCQ(question, row) {
            if (!mcqReview && question.userAnswer === null) return;
            const output = document.getElementById("mcq-explanation");
            const shared = document.createElement("div");
            shared.append(...output.childNodes);
            output.append(shared);
            const grading = question.attemptKey ?? { source: "neptewne", choices: questionOnlyPractice() ? [] : mcqScoring.official(question) };
            personalAnswers.attach(row, { paper: chosenQuiz, mode: "mcq", question, grading, index: currentQuestionIndex }, shared);
        }

        function checkAnswer(btn, selected) {
            const q = activeQuestions[currentQuestionIndex];
            if (usesPreviewControls() || q.userAnswer !== null || mcqReview) return;

            q.userAnswer = selected;
            const allBtns = document.querySelectorAll(".option-btn");
            allBtns.forEach(b => b.classList.add("disabled")); 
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

        function jumpToQuestion(index) {
            currentQuestionIndex = index;
            loadQuestion();
            saveCurrentSession();
        }

function showFinalScore(container, restored = false) {
    updatePreviewNotice("mcq");
    document.getElementById("mcq-explanation").innerHTML = "";
    mcqStage = "complete";
    mcqReview = false;
    const answered = answeredMCQCount();
    const unanswered = activeQuestions.length - answered;
    if (!restored && mcqAttempt?.mode === "personal") mcqScoring.savePersonalResult(mixedPracticeCounts());
    else if (!restored && unanswered === 0) saveBestResult();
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
            localStorage.setItem(key, JSON.stringify({ score: score, of: activeQuestions.length, time: time }));
        }
    } catch (e) { /* storage not available, ignore */ }
}        

        
