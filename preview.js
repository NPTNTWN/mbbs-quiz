// Selection and feedback controls for previews and reviewed study papers.
function usesPreviewControls() {
    return chosenQuiz.status === "preview" || chosenQuiz.reviewedStudyAnswers === true || chosenQuiz.ungradedPractice === true ||
        (chosenQuiz.provisionalAnswers === true && chosenQuiz.scorePreview === true);
}

function isMultipleAnswer(question) {
    return !!question.requiredChoices || question.multipleAnswers === true;
}

function gradablePreviewQuestion(question) {
    if (question.answerStatus === "pending") return false;
    return isMultipleAnswer(question)
        ? validPreviewChoices(question.answerIndices, question, true)
        : Number.isInteger(question.answerIndex) && question.answerIndex >= 0 && question.answerIndex < question.options.length;
}

function previewReadiness(bank = activeQuestions) {
    if (!chosenQuiz.scorePreview || !bank.some(gradablePreviewQuestion)) return "ungraded";
    return bank.every(gradablePreviewQuestion) ? "complete" : "mixed";
}

function mixedPractice(bank = activeQuestions) {
    return usesPreviewControls() && previewReadiness(bank) === "mixed";
}

function questionOnlyPractice(bank = activeQuestions) {
    return usesPreviewControls() && previewReadiness(bank) === "ungraded";
}

function correctMCQResponse(question, response) {
    if (question.answerStatus === "pending") return false;
    if (!isMultipleAnswer(question)) return Number.isInteger(response) && response === question.answerIndex;
    return validPreviewChoices(response, question, true) &&
        validPreviewChoices(question.answerIndices, question, true) &&
        response.length === question.answerIndices.length &&
        response.every(index => question.answerIndices.includes(index));
}

function updatePreviewNotice(mode) {
    const notice = document.getElementById("preview-notice");
    notice.hidden = !usesPreviewControls();
    const prefix = chosenQuiz.status === "preview" ? "Local preview · " : "";
    if (!notice.hidden) notice.textContent = prefix + (mode === "mcq"
        ? chosenQuiz.sourceReferenceKeys
            ? "Unofficial reference keys from source PDFs. " +
                (mixedPractice() ? "Pending keys are excluded from the score." : "Provisional scoring.")
            : chosenQuiz.reviewedStudyAnswers
            ? "Academically reviewed study answers (unofficial). " +
                (mixedPractice() ? "Mixed practice · Pending keys do not count toward the score."
                    : questionOnlyPractice() ? "Ungraded practice." : "Provisional scoring.")
            : chosenQuiz.provisionalAnswers && chosenQuiz.scorePreview
                ? "Provisional AI-assisted answers (not fully verified). Pending keys do not count toward the score."
                : "Answer key pending."
        : chosenQuiz.incompleteWritten
            ? "The source lists 10 Written questions and supplies 6."
            : "Model answers pending.");
}

function mixedPracticeCounts() {
    const counts = { gradable: 0, correct: 0, incorrect: 0, unanswered: 0, pending: 0, pendingAnswered: 0 };
    for (const q of activeQuestions) {
        if (!gradablePreviewQuestion(q)) {
            counts.pending++;
            if (q.userAnswer !== null) counts.pendingAnswered++;
        } else {
            counts.gradable++;
            if (q.userAnswer === null) counts.unanswered++;
            else if (correctMCQResponse(q, q.userAnswer)) counts.correct++;
            else counts.incorrect++;
        }
    }
    return counts;
}

function mixedPracticeResults() {
    const c = mixedPracticeCounts();
    return `<p class="results-score">Provisional score: ${c.correct}/${c.gradable} (${(100 * c.correct / c.gradable).toFixed(1)}%)</p>
        <p>Gradable questions: ${c.correct} correct · ${c.incorrect} incorrect · ${c.unanswered} unanswered</p>
        <p>Pending keys: ${c.pending} (${c.pendingAnswered} answered · ${c.pending - c.pendingAnswered} unanswered)</p>`;
}

function previewStats() {
    if (mixedPractice()) {
        const c = mixedPracticeCounts();
        return `${chosenQuiz.provisionalAnswers && !chosenQuiz.reviewedStudyAnswers ? "Provisional score" : "Score"}: ${c.correct}/${c.gradable} · Pending keys: ${c.pendingAnswered}/${c.pending} answered`;
    }
    return questionOnlyPractice() ? `Answered: ${answeredMCQCount()} / ${activeQuestions.length}` : "Score: " + score;
}

const pendingSelectionMessage = "Selection recorded · Not graded.";

function pendingAnswerNotice(answered) {
    return `<div class="progress-notice">
        <strong class="pending-key-title"><span class="pending-key-icon" aria-hidden="true">i</span> Answer key pending</strong>
        <div>Your selection will not be graded.</div>
        <div class="pending-selection-line">
            <span class="pending-selection-space" aria-hidden="true">${pendingSelectionMessage}</span>
            <span id="pending-selection-status" role="status">${answered ? pendingSelectionMessage : ""}</span>
        </div>
    </div>`;
}

function previewOptions(q) {
    const selected = isMultipleAnswer(q) ? q.userAnswer || q.draftChoices || [] : [q.userAnswer];
    const locked = mcqReview || q.userAnswer !== null;
    const correct = !questionOnlyPractice() && gradablePreviewQuestion(q) && q.userAnswer !== null ? mcqAnswerIndices(q) : [];
    const pending = !gradablePreviewQuestion(q) ? pendingAnswerNotice(q.userAnswer !== null) : "";
    const options = q.options.map((option, index) => {
        const feedback = correct.includes(index) ? " correct" : correct.length && selected.includes(index) ? " incorrect" : "";
        return `<button type="button" class="option-btn${feedback}" aria-pressed="${selected.includes(index)}" ${locked ? "disabled" : ""} onclick="selectPreviewOption(this, ${index})">${formatScientificText(displayMCQOption(option, q, index), chosenQuiz, q)}</button>`;
    }).join("");
    if (!isMultipleAnswer(q)) return pending + options;
    const instructions = q.requiredChoices ? "Select two answers." : "Select all applicable answers.";
    const draft = q.draftChoices || [];
    return pending + `<p class="academic-notice">${instructions}</p>` + options +
        `<div class="mcq-selection"><span id="selection-count" aria-live="polite">${previewSelectionCount(q, selected)}${q.userAnswer !== null && !pending ? " · Confirmed" : ""}</span>` +
        (mcqReview || (locked && !pending) ? "" : `<button id="confirm-selection" class="nav-btn" type="button" onclick="confirmPreviewSelection()" ${locked || !validPreviewChoices(draft, q, true) ? "disabled" : ""}>Confirm Selection</button>`) +
        "</div>";
}

function previewSelectionCount(question, selected) {
    const target = question.requiredChoices ? " / " + question.requiredChoices : "";
    return selected.length + target + " selected";
}

function selectPreviewOption(button, index) {
    const q = activeQuestions[currentQuestionIndex];
    if (!usesPreviewControls() || mcqReview || q.userAnswer !== null) return;
    if (!isMultipleAnswer(q)) {
        q.userAnswer = index;
        lockPreviewOptions(button);
    } else {
        const selected = q.draftChoices ||= [];
        const existing = selected.indexOf(index);
        if (existing !== -1) selected.splice(existing, 1);
        else if (validPreviewChoices([...selected, index], q, false)) selected.push(index);
        else return;
        button.setAttribute("aria-pressed", String(selected.includes(index)));
        document.getElementById("selection-count").textContent = previewSelectionCount(q, selected);
        document.getElementById("confirm-selection").disabled = !validPreviewChoices(selected, q, true);
    }
    saveCurrentSession();
}

function confirmPreviewSelection() {
    const q = activeQuestions[currentQuestionIndex];
    if (!usesPreviewControls() || mcqReview || q.userAnswer !== null ||
        !validPreviewChoices(q.draftChoices, q, true)) return;
    q.userAnswer = q.draftChoices;
    q.draftChoices = [];
    if (gradablePreviewQuestion(q)) document.getElementById("selection-count").textContent += " · Confirmed";
    document.getElementById("confirm-selection").disabled = true;
    lockPreviewOptions();
    saveCurrentSession();
}

function lockPreviewOptions(button) {
    const question = activeQuestions[currentQuestionIndex];
    if (!questionOnlyPractice() && gradablePreviewQuestion(question)) {
        if (correctMCQResponse(question, question.userAnswer)) score++;
        loadQuestion();
        document.getElementById("next-btn").focus({ preventScroll: true });
        return;
    }
    const pendingStatus = document.getElementById("pending-selection-status");
    if (pendingStatus) pendingStatus.textContent = pendingSelectionMessage;
    if (button) button.setAttribute("aria-pressed", "true");
    document.querySelectorAll(".option-btn").forEach(option => option.disabled = true);
    document.getElementById("stats-tracker").textContent =
        `Question ${currentQuestionIndex + 1} / ${activeQuestions.length} | ${previewStats()}`;
    document.getElementById("progress-fill").style.width = answeredMCQCount() / activeQuestions.length * 100 + "%";
    updateQuestionMapUI();
    document.getElementById("next-btn").focus({ preventScroll: true });
}

function validPreviewChoices(choices, question, confirmed) {
    if (!isMultipleAnswer(question) || !Array.isArray(choices)) return false;
    const count = choices.length;
    const fixed = question.requiredChoices;
    return (fixed ? (confirmed ? count === fixed : count <= fixed) : (!confirmed || count > 0)) &&
        new Set(choices).size === choices.length &&
        choices.every(index => Number.isInteger(index) && index >= 0 && index < question.options.length);
}

function validSavedAnswer(answer, question) {
    if (answer === null) return true;
    if (usesPreviewControls() && isMultipleAnswer(question)) return validPreviewChoices(answer, question, true);
    return Number.isInteger(answer) && answer >= 0 && answer < question.options.length;
}

function previewExplanation(question) {
    const provisional = chosenQuiz.provisionalAnswers && chosenQuiz.scorePreview && !chosenQuiz.reviewedStudyAnswers;
    if ((!chosenQuiz.reviewedStudyAnswers && !provisional) || (!mcqReview && (questionOnlyPractice() || question.userAnswer === null))) return "";
    if (!gradablePreviewQuestion(question) && mixedPractice()) return "";
    const selected = mcqAnswerIndices(question);
    const caption = selected.length
        ? (provisional
            ? "Suggested answer: " + mcqAnswerLetters(question) + " "
            : "Academically reviewed study answer: " + selected.map(i => "ABCDE"[i]).join(" + ") + ". ")
        : "";
    const review = question.reviewRecommended ? '<span class="academic-notice">Review recommended</span>' : "";
    if (!hasMCQExplanation(question)) return '<p class="academic-notice">' + caption.trim() + '</p>' + review;
    const explanation = provisional
        ? writtenEscape(question.explanation)
            .replace(/&lt;(\/?(?:b|strong|i|em|sup|sub)|br\s*\/?)&gt;/gi, "<$1>")
            .replace(/&amp;((?:amp|lt|gt|quot|nbsp|apos|#\d+|#x[\da-f]+);)/gi, "&$1")
        : writtenEscape(question.explanation);
    return '<div class="explanation" style="display:block"><strong>' + caption +
        '</strong>' + explanation + review + '</div>';
}
