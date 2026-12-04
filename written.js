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

function writtenAnswer(key, answer) {
    const visible = !!writtenRevealed[key];
    const content = Array.isArray(answer) ? answer.join("\n") : String(answer == null ? "" : answer);
    const displayAnswer = content.trim() ? content : "Answer coming soon\nThe lecture-based model answer has not been added yet.";
    return `<button type="button" class="nav-btn written-reveal" onclick="toggleWrittenAnswer('${key}')">${visible ? "Hide answer" : "Reveal answer"}</button>` +
        (visible ? `<div class="explanation written-answer" style="display: block">${writtenEscape(displayAnswer)}</div>` : "");
}

function toggleWrittenAnswer(key) {
    writtenRevealed[key] = !writtenRevealed[key];
    renderWritten();
    saveCurrentSession();
}

function renderWritten() {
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
        container.innerHTML = `<div class="start-card"><div class="start-count">Written practice</div><p class="start-text">The timer starts when you press Start.</p><button class="nav-btn start-btn" onclick="beginWritten()">Start</button></div>`;
        return;
    }
    if (writtenStage === "complete" && !writtenReview) {
        document.getElementById("stats-tracker").innerText = "Written practice complete";
        document.getElementById("progress-fill").style.width = "100%";
        container.innerHTML = `<div class="score-board"><h2>Written practice complete</h2><div class="time-summary"><div><span>Questions viewed</span><b>${Object.keys(writtenVisited).length} / ${writtenQuestionBank.length}</b></div><div><span>Total time</span><b>${formatTime(elapsedSeconds)}</b></div></div><div class="score-actions"><button class="nav-btn score-primary" onclick="reviewWritten()">Review Questions</button><button class="nav-btn score-secondary" onclick="restartMode()">Restart</button><button class="nav-btn score-secondary" onclick="switchMode('mcq')">Switch to MCQ</button></div></div>`;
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
            label.textContent = item.section;
            map.appendChild(label);
            lastSection = item.section;
        }
        const button = document.createElement("button");
        button.className = "map-btn" + (index === writtenIndex ? " active" : "") + (writtenVisited[item.id] ? " written-visited" : "");
        button.textContent = item.number;
        button.setAttribute("aria-label", item.section + " question " + item.number);
        button.onclick = function () { writtenIndex = index; renderWritten(); saveCurrentSession(); };
        map.appendChild(button);
    });
    let html = `<p class="written-heading">${writtenEscape(q.section)} · Question ${writtenEscape(q.number)}${q.marks == null ? "" : ` · ${writtenEscape(q.marks)} marks`}</p>`;
    if (q.caseText) html += `<div class="case-box written-text">${writtenEscape(q.caseText)}</div>`;
    html += `<div class="question-text written-text">${writtenEscape(q.question)}</div>`;
    if (q.type === "case") {
        q.subquestions.forEach(function (sub, index) {
            html += `<div class="written-subquestion"><p class="written-text">${writtenEscape(sub.number)}. ${writtenEscape(sub.question)}${sub.marks == null ? "" : ` (${writtenEscape(sub.marks)} marks)`}</p>${writtenAnswer('sub-' + writtenIndex + '-' + index, sub.answer)}</div>`;
        });
    } else html += writtenAnswer('question-' + writtenIndex, q.answer);
    container.innerHTML = html;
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
