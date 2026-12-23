// Search loads the existing data scripts on demand, in separate script scopes.
(function () {
    const dialog = document.getElementById("question-search");
    const opener = document.getElementById("open-search");
    const form = document.getElementById("search-form");
    const query = document.getElementById("search-query");
    const filter = document.getElementById("search-filter");
    const status = document.getElementById("search-status");
    const results = document.getElementById("search-results");
    const preview = document.getElementById("search-preview");
    const list = document.getElementById("search-list");
    let catalog;
    let previousResult;
    let request = 0;
    const formatHint = "Try a keyword or a reference such as Molecular Biology 2022 Q35.";
    const subjectNames = new Set(quizList.map(paper => normalize(paper.subject)));

    function normalize(text) {
        return text.trim().toLowerCase().replace(/\s+/g, " ");
    }

    function examinationReference(text) {
        if (subjectNames.has(text)) return { subject: text };
        const parts = /^(.+?) (\d{4}(?:\s*-\s*\d+| [ab])?)(?: q\s*(\d+))?$/.exec(text);
        if (!parts || !subjectNames.has(parts[1])) return null;
        return { subject: parts[1], year: parts[2].replace(/\s*-\s*/g, "-"), number: parts[3] };
    }

    function questionNumber(question, index) {
        return question.number ?? /^\s*(\d+)\s*[.)]/.exec(question.question)?.[1] ?? index + 1;
    }

    function matchesReference(item, ref) {
        return normalize(item.paper.subject) === ref.subject &&
            (ref.year === undefined || normalize(String(item.paper.year)) === ref.year || normalize(String(item.paper.year)).replace(/ [ab]$/, "") === ref.year) &&
            (ref.number === undefined || String(questionNumber(item.question, item.index)) === ref.number);
    }

    function loadBank(path, mode) {
        return new Promise((resolve, reject) => {
            const frame = document.createElement("iframe");
            frame.hidden = true;
            frame.title = "Question bank loader";
            document.body.appendChild(frame);
            function finish(error, bank) {
                clearTimeout(timeout);
                frame.remove();
                if (error) reject(error);
                else resolve(bank);
            }
            const timeout = setTimeout(() => finish(new Error(path)), 15000);
            try {
                const scope = frame.contentDocument;
                const script = scope.createElement("script");
                script.src = releaseAsset(path);
                script.onerror = () => finish(new Error(path));
                script.onload = () => {
                    const bridge = scope.createElement("script");
                    // Only fixed expressions are executed. Paths come from quizList.
                    bridge.textContent = mode === "mcq"
                        ? "window.searchBank = myQuestionBank;"
                        : "window.searchBank = writtenQuestionBank;";
                    scope.body.appendChild(bridge);
                    const bank = frame.contentWindow.searchBank;
                    if (Array.isArray(bank)) finish(null, bank);
                    else finish(new Error(path));
                };
                scope.body.appendChild(script);
            } catch (error) { finish(error); }
        });
    }

    function append(parent, tag, text, className) {
        const element = document.createElement(tag);
        if (text != null) element.textContent = text;
        if (className) element.className = className;
        parent.appendChild(element);
        return element;
    }

    // Existing MCQ banks use these inline tags. All other markup stays text.
    function safeMarkup(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[char]).replace(/&lt;(\/?(?:b|strong|sup|sub)|br\s*\/?)&gt;/gi, "<$1>")
            .replace(/&amp;((?:#\d{1,7}|#x[0-9a-f]{1,6}|lt|gt|amp|quot|nbsp|le|ge|times|mu|deg);)/gi, "&$1");
    }

    function plainText(value) {
        const element = document.createElement("div");
        element.innerHTML = safeMarkup(value).replace(/<br\s*\/?>/gi, " ");
        return element.textContent;
    }

    function entry(paper, mode, question, index, sub) {
        const prompt = plainText(sub ? sub.question : question.question);
        const stem = plainText(question.caseText);
        const searchable = sub ? prompt : [prompt, stem].filter(Boolean).join(" ");
        const reviewed = !sub && hasScientificPilot(paper, question);
        const displayText = reviewed ? [question.question, question.caseText].map(
            text => plainText(formatScientificText(text, paper, question))).join(" ") : "";
        const notation = reviewed ? scientificSearchTokens(
            [question.question, question.caseText, ...(question.options || []), question.explanation]
                .flatMap(text => [plainText(text), plainText(formatScientificText(text, paper, question))]).join(" ")) : null;
        const spellings = mode === "mcq" && paper.reviewedStudyAnswers
            ? (question.options || []).flatMap((option, i) => {
                const display = displayMCQOption(option, question, i);
                return display === option ? [] : [plainText(option), plainText(display)];
            }).join(" ").toLowerCase()
            : "";
        return { paper, mode, question, index, sub, prompt, notation, searchable: [searchable, displayText, spellings].join(" ").trim().toLowerCase() };
    }

    async function buildCatalog() {
        const papers = quizList.filter(paper => canPracticePaper(paper) && (!paper.status || paper.status === "preview"));
        const jobs = papers.flatMap(paper => [["mcq", paper.file], ["written", paper.writtenFile]]
            .filter(([, path]) => path).map(([mode, path]) => ({ paper, mode, path })));
        const banks = await Promise.allSettled(jobs.map(job => loadBank(job.path, job.mode)));
        const entries = [];
        let failed = 0;
        banks.forEach((result, i) => {
            if (result.status === "rejected") { failed++; return; }
            const { paper, mode } = jobs[i];
            result.value.forEach((question, index) => {
                entries.push(entry(paper, mode, question, index));
                if (mode === "written") {
                    (question.subquestions || []).forEach(sub => entries.push(entry(paper, mode, question, index, sub)));
                }
            });
        });
        return { entries, failed };
    }

    function describe({ paper, mode, question, index, sub }) {
        const label = mode === "mcq" ? "MCQ" : "Written";
        const number = questionNumber(question, index);
        const section = question.section ? " · " + question.section : "";
        return paper.subject + " · " + paper.year + (paper.status === "preview" ? " · Local preview" : "") + " · " + label + section +
            " · Question " + number + (sub ? " · Part " + sub.number : "");
    }

    function answerDetails(parent, text, formatted = false, reviewRecommended = false) {
        const details = append(parent, "details", null, "search-answer");
        append(details, "summary", "Reveal Answer", "nav-btn");
        details.addEventListener("toggle", () => {
            details.firstElementChild.textContent = details.open ? "Hide Answer" : "Reveal Answer";
        });
        const panel = append(details, "div", null, "written-answer");
        if (!text.trim()) {
            panel.classList.add("answer-pending");
            panel.textContent = "Model answer pending";
        } else {
            panel.classList.add("answer-model");
            if (formatted) panel.innerHTML = safeMarkup(text);
            else panel.textContent = text;
            if (reviewRecommended) append(panel, "span", "Review recommended", "academic-notice");
        }
        return details;
    }

    function attachPersonalPreview(row, item, details) {
        personalAnswers.attach(row, item, details.lastElementChild, details);
    }

    function showSubquestion(parent, sub, item) {
        const block = append(parent, "div", null, "written-subquestion");
        const title = append(block, "p", sub.number + (/[.)]$/.test(sub.number) ? " " : ". ") + sub.question +
            (sub.marks == null ? "" : " (" + sub.marks + " marks)"));
        const row = savedQuestions.attach(title, item.paper, item.mode, item.question, sub);
        const details = answerDetails(block, Array.isArray(sub.answer) ? sub.answer.join("\n") : String(sub.answer ?? ""));
        attachPersonalPreview(row, { ...item, part: sub }, details);
    }

    function showPreview(item, button, fromSaved = false) {
        const { question, mode, sub } = item;
        previousResult = button;
        preview.replaceChildren();
        const back = fromSaved ? savedBackLink() : append(preview, "button", "← Back to search", "nav-btn");
        if (!fromSaved) {
            back.type = "button";
            back.onclick = showList;
        }
        append(preview, "p", describe(item) + (question.marks == null ? "" : " · " + question.marks + " marks"), "written-heading");
        const title = append(preview, "h3", null, "question-text");
        title.innerHTML = safeMarkup(formatScientificText(question.question, item.paper, question));
        const row = !sub ? savedQuestions.attach(title, item.paper, mode, question) : null;
        if (question.caseText) {
            append(preview, "div", null, "case-box").innerHTML = safeMarkup(formatScientificText(question.caseText, item.paper, question));
        }
        if (mode === "written") preview.insertAdjacentHTML("beforeend", writtenFigureMarkup(question));
        else (question.images || []).forEach(path => {
            // Allow local image assets only. Ignore URLs and traversal segments.
            if (!/^images\/(?:[a-z0-9_-]+\/)*[a-z0-9_.-]+\.(?:png|jpe?g|gif|webp|avif)$/i.test(path)) return;
            const image = append(preview, "img", null, "q-image");
            image.src = path;
            image.alt = "Examination figure for " + describe(item);
        });
        if (mode === "mcq") {
            const options = append(preview, "ul", null, "search-options");
            (question.options || []).forEach((option, i) => {
                append(options, "li").innerHTML = safeMarkup(formatScientificText(displayMCQOption(option, question, i), item.paper, question));
            });
            const indices = validNeptewneKey(question);
            const correct = !indices.length ? "" : item.paper.provisionalAnswers || item.paper.reviewedStudyAnswers
                ? mcqAnswerLetters(question)
                : indices.map(i => displayMCQOption(question.options[i], question, i)).join(" + ");
            const caption = item.paper.reviewedStudyAnswers ? "Academically reviewed study answer (unofficial):"
                : item.paper.provisionalAnswers ? "Suggested answer:" : "Answer:";
            const rationale = !correct ? "" : "<strong>" + caption + "</strong> " + formatScientificText(correct, item.paper, question) +
                (hasMCQExplanation(question) ? "<br><strong>Rationale:</strong> " + formatScientificText(question.explanation, item.paper, question) : "");
            if (question.requiredChoices === 2) append(preview, "p", "Select two answers.", "academic-notice");
            else if (question.multipleAnswers === true) append(preview, "p", "Select all applicable answers.", "academic-notice");
            if ((item.paper.status === "preview" || item.paper.reviewedStudyAnswers || item.paper.ungradedPractice) && !correct) {
                const pending = append(preview, "div", null, "progress-notice");
                append(pending, "strong", "No answer key yet", "pending-key-title");
                const actions = append(pending, "div", null, "pending-key-actions");
                personalAnswers.attach(row, item, append(preview, "div"), null, actions);
            } else {
                attachPersonalPreview(row, item, answerDetails(preview, rationale, true, question.reviewRecommended));
            }
        } else if (sub) {
            showSubquestion(preview, sub, item);
        } else {
            const details = answerDetails(preview, Array.isArray(question.answer) ? question.answer.join("\n") : String(question.answer ?? ""));
            attachPersonalPreview(row, item, details);
            question.subquestions?.forEach(part => showSubquestion(preview, part, item));
        }
        list.hidden = true;
        preview.hidden = false;
        back.focus();
    }

    function showList() {
        preview.hidden = true;
        list.hidden = false;
        if (previousResult?.isConnected) previousResult.focus();
        else query.focus();
    }

    async function search() {
        const current = ++request;
        const text = normalize(query.value);
        results.replaceChildren();
        if (!text) {
            status.textContent = formatHint;
            return;
        }
        const ref = examinationReference(text);
        const terms = normalizeScientificQuery(text).split(" ");
        const mode = filter.value;
        status.textContent = "Loading questions…";
        catalog ||= buildCatalog();
        const { entries, failed } = await catalog;
        if (current !== request) return;
        if (failed) catalog = null;
        const matches = entries.filter(item => (mode === "all" || mode === item.mode) &&
            (ref ? matchesReference(item, ref) : terms.every(term => item.searchable.includes(term) || matchesScientificTerm(item.notation, term))));
        const warning = failed ? " Some question banks could not load. Search again to retry." : "";
        status.textContent = matches.length
            ? matches.length + (matches.length === 1 ? " match." : " matches.") + warning
            : (failed ? "No matches in the loaded papers." : "No questions match your search.") + " " + formatHint + warning;
        let offset = 0;
        function showMore() {
            matches.slice(offset, offset + 25).forEach(item => {
                const button = append(results, "button", null, "nav-btn search-result");
                button.type = "button";
                append(button, "span", describe(item), "search-meta");
                append(button, "span", item.prompt);
                button.onclick = () => showPreview(item, button);
            });
            offset += 25;
            if (offset < matches.length) {
                const more = append(results, "button", "Show more", "nav-btn");
                more.type = "button";
                more.onclick = () => {
                    const next = more.previousElementSibling;
                    more.remove();
                    showMore();
                    next.nextElementSibling?.focus();
                };
            }
        }
        showMore();
    }

    opener.addEventListener("click", () => { dialog.showModal(); savedQuestions.syncUndo(); showList(); });
    dialog.addEventListener("close", () => { savedQuestions.syncUndo(); opener.focus(); });
    form.addEventListener("submit", event => { event.preventDefault(); search(); });
    filter.addEventListener("change", search);

    function savedBackLink() {
        const back = append(preview, "a", "← Back to Saved Questions", "nav-btn");
        back.href = "saved.html";
        return back;
    }

    async function openSavedPreview(params) {
        const current = ++request;
        let closed = false;
        dialog.addEventListener("close", () => { closed = true; }, { once: true });
        const paper = quizList.find(p => p.id === params.get("savedPaper"));
        const mode = params.get("savedMode");
        const path = canPracticePaper(paper) && (mode === "mcq" ? paper.file : mode === "written" && paper.writtenFile);
        dialog.showModal();
        savedQuestions.syncUndo();
        list.hidden = true;
        preview.hidden = false;
        savedBackLink().focus();
        const message = append(preview, "p", "Loading saved question…", "search-meta");
        message.setAttribute("role", "status");
        const bank = path && await loadBank(path, mode).catch(() => null);
        if (closed || request !== current) return;
        const index = bank ? bank.findIndex(q => savedQuestions.questionId(q) === params.get("savedId")) : -1;
        const question = bank?.[index];
        const part = params.get("savedPart");
        const sub = part !== null && question?.subquestions?.find(q => savedQuestions.questionId(q) === part);
        if (question && (part === null || sub)) showPreview(entry(paper, mode, question, index, sub || undefined), null, true);
        else message.textContent = "This saved question is unavailable.";
    }

    const params = new URLSearchParams(location.search);
    if (params.has("savedPaper")) openSavedPreview(params);
})();
