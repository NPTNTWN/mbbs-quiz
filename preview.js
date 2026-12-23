// Selection and feedback controls for previews and reviewed study papers.
function usesPreviewControls() {
    return chosenQuiz.status === "preview" || chosenQuiz.reviewedStudyAnswers === true || chosenQuiz.ungradedPractice === true;
}

function gradablePreviewQuestion(question) {
    if (question.attemptKey) return question.attemptKey.choices.length > 0;
    if (question.answerStatus === "pending") return false;
    return isMultipleAnswer(question)
        ? validPreviewChoices(question.answerIndices, question, true)
        : Number.isInteger(question.answerIndex) && question.answerIndex >= 0 && question.answerIndex < question.options.length;
}

function previewReadiness(bank = activeQuestions) {
    if ((!bank[0]?.attemptKey && !chosenQuiz.scorePreview) || !bank.some(gradablePreviewQuestion)) return "ungraded";
    return bank.every(gradablePreviewQuestion) ? "complete" : "mixed";
}

function mixedPractice(bank = activeQuestions) {
    return !!(usesPreviewControls() || bank[0]?.attemptKey) && previewReadiness(bank) === "mixed";
}

function questionOnlyPractice(bank = activeQuestions) {
    return !!(usesPreviewControls() || bank[0]?.attemptKey) && previewReadiness(bank) === "ungraded";
}

function correctMCQResponse(question, response) {
    if (question.attemptKey) {
        const choices = question.attemptKey.choices;
        if (!isMultipleAnswer(question)) return choices.length === 1 && response === choices[0];
        return validPreviewChoices(response, question, true) && response.length === choices.length &&
            response.every(index => choices.includes(index));
    }
    if (question.answerStatus === "pending") return false;
    if (!isMultipleAnswer(question)) return Number.isInteger(response) && response === question.answerIndex;
    return validPreviewChoices(response, question, true) &&
        validPreviewChoices(question.answerIndices, question, true) &&
        response.length === question.answerIndices.length &&
        response.every(index => question.answerIndices.includes(index));
}

function updatePreviewNotice(mode) {
    const notice = document.getElementById("preview-notice");
    if (mode === "written") {
        notice.textContent = [chosenQuiz.status === "preview" ? "Local preview" : "",
            chosenQuiz.incompleteWritten ? "The source lists 10 Written questions and supplies 6." : "",
            writtenCoverageLabel(writtenCoverage(writtenQuestionBank))].filter(Boolean).join(" · ");
        notice.hidden = false;
        return;
    }
    notice.hidden = !usesPreviewControls();
    const message = mcqAttempt?.mode === "personal"
            ? "Personal keys with Neptewne fallback. " +
                (chosenQuiz.sourceReferenceKeys ? "Neptewne reference keys are unofficial. " :
                    chosenQuiz.provisionalAnswers || chosenQuiz.reviewedStudyAnswers ? "Neptewne fallback keys are provisional. " : "") +
                "Questions without a key are ungraded."
        : chosenQuiz.sourceReferenceKeys
            ? "Unofficial reference keys from source PDFs. " +
                (mixedPractice() ? "Pending keys are excluded from the score." : "Provisional scoring.")
            : chosenQuiz.reviewedStudyAnswers
            ? "Academically reviewed study answers (unofficial). " +
                (mixedPractice() ? "Mixed practice · Pending keys do not count toward the score."
                    : questionOnlyPractice() ? "" : "Provisional scoring.")
            : chosenQuiz.provisionalAnswers && chosenQuiz.scorePreview
                ? "Provisional AI-assisted answers (not fully verified). Pending keys do not count toward the score."
                : "";
    if (!notice.hidden) {
        notice.textContent = [chosenQuiz.status === "preview" ? "Local preview" : "", message].filter(Boolean).join(" · ").trim();
        notice.hidden = !notice.textContent;
    }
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
    const label = mcqAttempt?.mode === "personal" ? "Final score" : "Provisional score";
    return `<p class="results-score">${label}: ${c.correct}/${c.gradable} (${(100 * c.correct / c.gradable).toFixed(1)}%)</p>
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

const pendingSelectionMessage = "Selection recorded.";

function pendingAnswerNotice(answered) {
    return `<div class="progress-notice">
        <strong class="pending-key-title"><span class="pending-key-icon" aria-hidden="true">i</span> No answer key yet</strong>
        <div class="pending-selection-line">
            <span class="pending-selection-space" aria-hidden="true">${pendingSelectionMessage}</span>
            <span id="pending-selection-status" role="status">${answered ? pendingSelectionMessage : ""}</span>
        </div>
        <div class="pending-key-actions"></div>
    </div>`;
}

function previewOptions(q) {
    const selected = q.userAnswer === null ? q.draftChoices || []
        : isMultipleAnswer(q) ? q.userAnswer : [q.userAnswer];
    const locked = mcqReview || q.userAnswer !== null;
    const correct = !questionOnlyPractice() && gradablePreviewQuestion(q) && q.userAnswer !== null
        ? q.attemptKey?.choices ?? mcqAnswerIndices(q) : [];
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
    if (!usesMCQChoiceControls() || mcqReview || q.userAnswer !== null) return;
    if (!isMultipleAnswer(q)) {
        q.userAnswer = index;
        q.draftChoices = [];
        lockPreviewOptions();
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
    if (!usesMCQChoiceControls() || mcqReview || q.userAnswer !== null ||
        !validPreviewChoices(q.draftChoices, q, true)) return;
    q.userAnswer = q.draftChoices;
    q.draftChoices = [];
    if (gradablePreviewQuestion(q)) document.getElementById("selection-count").textContent += " · Confirmed";
    document.getElementById("confirm-selection").disabled = true;
    lockPreviewOptions();
    saveCurrentSession();
}

function lockPreviewOptions() {
    const question = activeQuestions[currentQuestionIndex];
    if (!questionOnlyPractice() && gradablePreviewQuestion(question) && correctMCQResponse(question, question.userAnswer)) score++;
    loadQuestion();
    document.getElementById("next-btn").focus({ preventScroll: true });
}

function validSavedAnswer(answer, question, choiceControls = usesPreviewControls()) {
    if (answer === null) return true;
    if (choiceControls && isMultipleAnswer(question)) return validPreviewChoices(answer, question, true);
    return Number.isInteger(answer) && answer >= 0 && answer < question.options.length;
}

function validSavedDraft(draft, question, choiceControls) {
    if (choiceControls && isMultipleAnswer(question)) return validPreviewChoices(draft, question, false);
    return Array.isArray(draft) && draft.length === 1 &&
        Number.isInteger(draft[0]) && draft[0] >= 0 && draft[0] < question.options.length;
}

function mcqFeedback(question, keys, caption, explanation, displayStyle = "block") {
    const answers = keys.map(index => {
        const option = question.options[index];
        if (typeof option !== "string") return "";
        const displayed = displayMCQOption(option, question, index);
        const prefix = /^\s*([A-Z])[.)]\s*/i.exec(displayed);
        const letter = prefix ? prefix[1].toUpperCase() : String.fromCharCode(65 + index);
        const text = displayed.slice(prefix?.[0].length ?? 0).trim();
        if (!text) return "";
        return '<span class="mcq-answer-option"><span class="mcq-answer-letter">' + letter +
            '.</span> ' + formatScientificText(text, chosenQuiz, question) + '</span>';
    });
    const heading = answers.length && answers.every(Boolean)
        ? '<h3 class="mcq-answer-heading"><span class="mcq-answer-caption">' + caption +
            '</span>' + answers.join("") + '</h3>'
        : "";
    const review = question.reviewRecommended ? '<span class="academic-notice">Review recommended</span>' : "";
    if (!heading && !explanation && !review) return "";
    return '<div id="explanation-box" class="explanation mcq-feedback" style="display:' + displayStyle + '">' +
        heading + (explanation ? '<div class="mcq-explanation-body">' + explanation + '</div>' : "") + review + '</div>';
}

function previewExplanation(question) {
    const provisional = chosenQuiz.provisionalAnswers && chosenQuiz.scorePreview && !chosenQuiz.reviewedStudyAnswers;
    if (!mcqReview && question.userAnswer === null) return "";
    const unscored = questionOnlyPractice() || !gradablePreviewQuestion(question);
    const showKey = (chosenQuiz.reviewedStudyAnswers || provisional) && !unscored &&
        mcqScoring.official(question).length > 0;
    const selected = showKey ? mcqScoring.official(question) : [];
    const caption = provisional ? "Suggested answer" : "Academically reviewed study answer (unofficial)";
    if (!hasMCQExplanation(question) || /^\s*(?:answer(?: key)? )?pending\.?\s*$/i.test(question.explanation.replace(/<[^>]+>/g, ""))) {
        return mcqFeedback(question, selected, caption, "");
    }
    const explanation = provisional || !showKey
        ? writtenEscape(question.explanation)
            .replace(/&lt;(\/?(?:b|strong|i|em|sup|sub)|br\s*\/?)&gt;/gi, "<$1>")
            .replace(/&amp;((?:amp|lt|gt|quot|nbsp|apos|#\d+|#x[\da-f]+);)/gi, "&$1")
        : writtenEscape(question.explanation);
    return mcqFeedback(question, selected, caption, explanation);
}
