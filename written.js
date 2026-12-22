// Written practice state stays in memory for the current page only.
let writtenStage = "start";
let writtenIndex = 0;
let writtenVisited = {};
let writtenRevealed = {};

function writtenEscape(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
}

function writtenSectionLabel(section) {
    if (/definition|noun explanation/i.test(section)) return "Definitions";
    if (/brief|简答/i.test(section)) return "Short Answers";
    if (/论述|essay|long.answer/i.test(section)) return "Long Answers";
    if (/case analysis|病案分析/i.test(section)) return "Cases";
    return section;
}

function writtenAnswerMarkup(text) {
    return text.trim().split(/\n\s*\n/).map(block => {
        const lines = block.split(/\r?\n/);
        if (lines.every(line => /^\s*[-*]\s+\S/.test(line))) {
            return "<ul>" + lines.map(line => "<li>" + writtenEscape(line.replace(/^\s*[-*]\s+/, "")) + "</li>").join("") + "</ul>";
        }
        if (/^#{1,6}\s+\S/.test(lines[0])) {
            const title = "<h4>" + writtenEscape(lines.shift().replace(/^#{1,6}\s+/, "")) + "</h4>";
            return title + (lines.length ? "<p>" + writtenEscape(lines.join("\n")) + "</p>" : "");
        }
        return "<p>" + writtenEscape(block) + "</p>";
    }).join("");
}
function writtenHasAnswer(item) {
    const hasText = answer => (Array.isArray(answer) ? answer.join("\n") : String(answer == null ? "" : answer)).trim() !== "";
    return item.type === "case" && item.subquestions?.length
        ? item.subquestions.every(sub => hasText(sub.answer)) : hasText(item.answer);
}
function writtenAnswer(key, answer, visual) {
    const visible = !!writtenRevealed[key];
    const content = Array.isArray(answer) ? answer.join("\n") : String(answer == null ? "" : answer);
    const panel = !content.trim()
        ? '<div class="written-answer answer-pending">Model answer pending</div>'
        : '<div class="written-answer answer-model"><strong class="answer-label">MODEL ANSWER</strong>' + writtenAnswerMarkup(content) + "</div>";
    return `<button type="button" class="nav-btn written-reveal" data-answer-key="${key}" aria-expanded="${visible}" onclick="toggleWrittenAnswer('${key}')">${visible ? "Hide Answer" : "Reveal Answer"}</button>` + (visible ? '<div class="personal-written-shared">' + panel + renderVisualExplanation(visual) + "</div>" : "");
}

function toggleWrittenAnswer(key) {
    writtenRevealed[key] = !writtenRevealed[key];
    renderWritten();
    document.querySelector('[data-answer-key="' + key + '"]')?.focus({ preventScroll: true });
    saveCurrentSession();
}

function renderWritten() {
    updatePreviewNotice("written");
    const container = document.getElementById("quiz-container");
    const map = document.getElementById("question-map");
    const nav = document.querySelector(".nav-controls");
    document.getElementById("review-controls").style.display = writtenReview ? "block" : "none";
    document.getElementById("timer-row").style.display = writtenStage === "active" ? "flex" : "none";
    map.style.display = (writtenStage === "active" || writtenReview) ? "" : "none";
    nav.style.display = (writtenStage === "active" || writtenReview) ? "" : "none";
    if (writtenStage === "start") {
        document.getElementById("stats-tracker").innerText = "";
        document.getElementById("progress-fill").style.width = "0%";
        container.innerHTML = `<div class="start-card"><div class="start-count">Written practice</div><p class="start-text">The timer starts when you press Start.</p>${partialPaperNotice(chosenQuiz)}<button class="nav-btn start-btn" onclick="beginWritten()">Start</button></div>`;
        return;
    }
    if (writtenStage === "complete" && !writtenReview) {
        document.getElementById("stats-tracker").innerText = "";
        document.getElementById("progress-fill").style.width = (Object.keys(writtenVisited).length / writtenQuestionBank.length * 100) + "%";
        container.innerHTML = `<div class="score-board"><h2>Practice finished</h2><div class="time-summary"><div><span>Questions viewed</span><b>${Object.keys(writtenVisited).length} / ${writtenQuestionBank.length}</b></div><div><span>Total time</span><b>${formatTime(elapsedSeconds)}</b></div></div><div class="score-actions"><button class="nav-btn score-primary" onclick="reviewWritten()">Review Questions</button><button class="nav-btn score-secondary" onclick="restartMode()">Restart</button>${chosenQuiz.file ? "<button class=\"nav-btn score-secondary\" onclick=\"switchMode('mcq')\">Switch to MCQ</button>" : ""}</div></div>`;
        return;
    }
    updatePracticeNextButton();
    const q = writtenQuestionBank[writtenIndex];
    if (!writtenReview) writtenVisited[q.id] = true;
    document.getElementById("stats-tracker").innerText = `${writtenReview ? "Review · " : ""}Question ${writtenIndex + 1} / ${writtenQuestionBank.length}`;
    document.getElementById("progress-fill").style.width = (writtenIndex / writtenQuestionBank.length * 100) + "%";
    document.getElementById("prev-btn").disabled = writtenIndex === 0;
    map.innerHTML = "";
    let lastSection = null;
    writtenQuestionBank.forEach(function (item, index) {
        if (item.section !== lastSection) {
            const label = document.createElement("span");
            label.className = "written-group";
            label.textContent = writtenSectionLabel(item.section);
            map.appendChild(label);
            lastSection = item.section;
        }
        const button = document.createElement("button");
        button.className = "map-btn" + (index === writtenIndex ? " active" : "") + (writtenVisited[item.id] ? " written-visited" : "") + (writtenHasAnswer(item) ? "" : " missing-key");
        button.textContent = item.number;
        button.setAttribute("aria-label", item.section + " question " + item.number);
        button.onclick = function () { writtenIndex = index; renderWritten(); saveCurrentSession(); };
        map.appendChild(button);
    });
    let html = `<div class="written-heading"><span>${writtenEscape(q.section)}</span><span>Question ${writtenEscape(q.number)}${q.marks == null ? "" : ` · ${writtenEscape(q.marks)} marks`}</span></div>`;
    html += `<h3 class="question-text written-text">${writtenEscape(formatScientificText(q.question, chosenQuiz, q))}</h3>`;
    if (q.caseText) {
        const paragraphs = q.caseText.replace(/ +(?=(?:Physical examination|Labs tests|Laboratory examinations|Auxiliary examinations|Supplementary inspection):)/gi, "\n\n");
        html += `<div class="case-box written-text">${writtenEscape(formatScientificText(paragraphs, chosenQuiz, q))}</div>`;
    }
    html += writtenFigureMarkup(q);
    if (q.type === "case" && q.subquestions?.length) {
        q.subquestions.forEach(function (sub, index) {
            html += `<div class="written-subquestion"><p class="written-text">${writtenEscape(sub.number)}. ${writtenEscape(sub.question)}${sub.marks == null ? "" : ` (${writtenEscape(sub.marks)} marks)`}</p>${writtenAnswer('sub-' + writtenIndex + '-' + index, sub.answer, sub.visualExplanation)}</div>`;
        });
    }
    html += writtenAnswer('question-' + writtenIndex, q.answer, q.visualExplanation);
    container.innerHTML = html;
    const context = { paper: chosenQuiz, mode: "written", question: q, index: writtenIndex };
    const row = savedQuestions.attach(container.querySelector(".question-text"), chosenQuiz, "written", q);
    personalAnswers.attach(row, context, container.querySelector(":scope > .personal-written-shared"));
    container.querySelectorAll(".written-subquestion > p").forEach((title, index) => {
        const block = title.parentElement;
        const part = q.subquestions[index];
        const row = savedQuestions.attach(title, chosenQuiz, "written", q, part);
        personalAnswers.attach(row, { ...context, part }, block.querySelector(".personal-written-shared"));
    });
}

function beginWritten() { writtenStage = "active"; renderWritten(); startTimer(); saveCurrentSession(); }
function writtenNext() {
    if (writtenIndex === writtenQuestionBank.length - 1) {
        if (writtenReview) backToResults();
        else requestFinish();
        return;
    }
    writtenIndex++;
    renderWritten();
    saveCurrentSession();
}
function finishWritten() {
    writtenStage = "complete";
    writtenReview = false;
    stopTimer();
    renderWritten();
    saveCurrentSession();
}
function writtenPrevious() { if (writtenIndex > 0) writtenIndex--; renderWritten(); saveCurrentSession(); }
function reviewWritten() { stopTimer(); isPaused = false; document.getElementById("pause-overlay").style.display = "none"; writtenReview = true; writtenIndex = 0; renderWritten(); }
