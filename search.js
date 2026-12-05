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
        return { paper, mode, question, index, sub, prompt, searchable: searchable.toLowerCase() };
    }

    async function buildCatalog() {
        const papers = quizList.filter(paper => !paper.status);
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
        const number = question.number ?? /^\s*(\d+)[.)]/.exec(question.question)?.[1] ?? index + 1;
        const section = question.section ? " · " + question.section : "";
        return paper.subject + " · " + paper.year + " · " + label + section +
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
    }

    function showSubquestion(parent, sub) {
        const block = append(parent, "div", null, "written-subquestion");
        append(block, "p", sub.number + (/[.)]$/.test(sub.number) ? " " : ". ") + sub.question +
            (sub.marks == null ? "" : " (" + sub.marks + " marks)"));
        answerDetails(block, Array.isArray(sub.answer) ? sub.answer.join("\n") : String(sub.answer ?? ""));
    }

    function showPreview(item, button) {
        const { question, mode, sub } = item;
        previousResult = button;
        preview.replaceChildren();
        const back = append(preview, "button", "← Back to search", "nav-btn");
        back.type = "button";
        back.onclick = showList;
        append(preview, "p", describe(item) + (question.marks == null ? "" : " · " + question.marks + " marks"), "written-heading");
        const title = append(preview, "h3", null, "question-text");
        title.innerHTML = safeMarkup(question.question);
        if (question.caseText) {
            append(preview, "div", null, "case-box").innerHTML = safeMarkup(question.caseText);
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
            (question.options || []).forEach(option => {
                append(options, "li").innerHTML = safeMarkup(option);
            });
            const correct = question.options?.[question.answerIndex];
            const caption = item.paper.provisionalAnswers ? "Suggested answer" : "Answer:";
            const rationale = correct == null ? "" : "<strong>" + caption + "</strong> " + correct +
                (question.explanation ? "<br><strong>Rationale:</strong> " + question.explanation : "");
            answerDetails(preview, rationale, true, question.reviewRecommended);
        } else if (sub) {
            showSubquestion(preview, sub);
        } else if (question.subquestions?.length) {
            question.subquestions.forEach(part => showSubquestion(preview, part));
        } else {
            answerDetails(preview, Array.isArray(question.answer) ? question.answer.join("\n") : String(question.answer ?? ""));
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
        const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        results.replaceChildren();
        if (!terms.length) {
            status.textContent = "Enter a keyword to search available exam questions.";
            return;
        }
        const mode = filter.value;
        status.textContent = "Loading questions…";
        catalog ||= buildCatalog();
        const { entries, failed } = await catalog;
        if (current !== request) return;
        if (failed) catalog = null;
        const matches = entries.filter(item => (mode === "all" || mode === item.mode) &&
            terms.every(term => item.searchable.includes(term)));
        const warning = failed ? " Some question banks could not load. Search again to retry." : "";
        status.textContent = matches.length
            ? matches.length + (matches.length === 1 ? " match." : " matches.") + warning
            : (failed ? "No matches in the loaded papers." : "No questions match your search.") + warning;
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

    opener.addEventListener("click", () => { dialog.showModal(); showList(); });
    dialog.addEventListener("close", () => opener.focus());
    form.addEventListener("submit", event => { event.preventDefault(); search(); });
    filter.addEventListener("change", search);
})();
