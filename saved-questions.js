// Bookmarks are independent of practice snapshots and answer-bank revisions.
const savedQuestions = (() => {
    const storageKey = "mbbsquiz:saved-questions:v1";
    const undoKey = storageKey + ":undo";
    const undoDuration = 5000;
    let batch, notification, dismissTimer, lastControl, renderList;
    const icon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg>';
    const key = ({ paperId, mode, questionId, partId }) => JSON.stringify([paperId, mode, questionId, partId]);

    function questionId(question) {
        if (question.id != null) return String(question.id);
        // Legacy banks lack IDs. Use only the displayed question and its context.
        const text = JSON.stringify([question.question, question.caseText, question.options]);
        let hash = 2166136261;
        for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
        return "legacy-" + (hash >>> 0).toString(16) + "-" + text.length;
    }

    function read() {
        try {
            const entries = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
            if (!Array.isArray(entries)) return null;
            const valid = entries.filter(entry => entry && typeof entry.paperId === "string" &&
                ["mcq", "written"].includes(entry.mode) && typeof entry.questionId === "string" &&
                (entry.partId === null || (entry.mode === "written" && typeof entry.partId === "string")) &&
                typeof entry.prompt === "string");
            return new Map(valid.map(entry => [key(entry), entry]));
        } catch (error) {
            return null;
        }
    }

    function write(entries) {
        try {
            localStorage.setItem(storageKey, JSON.stringify([...entries.values()]));
            return true;
        } catch (error) {
            return false;
        }
    }

    function setBatch(next) {
        batch = next;
        try {
            if (batch) sessionStorage.setItem(undoKey, JSON.stringify(batch));
            else sessionStorage.removeItem(undoKey);
        } catch (error) { /* Undo remains available on this page. */ }
        syncUndo();
    }

    function loadBatch() {
        try {
            const saved = JSON.parse(sessionStorage.getItem(undoKey));
            batch = Array.isArray(saved?.order) && Array.isArray(saved?.removed) && Number.isFinite(saved.deadline) ? saved : null;
        } catch (error) { /* Ignore invalid or unavailable temporary state. */ }
        syncUndo();
    }

    function removeBookmark(entries, id, control) {
        if (!entries.has(id)) return true;
        const order = [...entries.keys()], item = entries.get(id);
        entries.delete(id);
        if (!write(entries)) return false;
        const active = batch?.deadline > Date.now() ? batch : { order: [], removed: [] };
        const removed = new Map(active.removed);
        if (!removed.has(id)) removed.set(id, item);
        lastControl = control;
        setBatch({ order: [...new Set([...active.order, ...order])], removed: [...removed], deadline: Date.now() + undoDuration });
        return true;
    }

    function syncUndo() {
        clearTimeout(dismissTimer);
        if (batch && batch.deadline <= Date.now()) return setBatch(null);
        if (!batch) {
            if (notification?.contains(document.activeElement)) {
                (lastControl?.isConnected ? lastControl : document.querySelector("#question-search[open] button, #saved-type .active, .bookmark-button"))?.focus();
            }
            notification?.remove();
            notification = null;
            return;
        }
        if (!notification) {
            notification = document.createElement("div");
            notification.className = "bookmark-undo";
            notification.innerHTML = icon.replace("</svg>", '<path d="M9 9h6"/></svg>') +
                '<strong role="status"></strong><button type="button" class="nav-btn">Undo</button>' +
                '<div class="bookmark-countdown" aria-hidden="true"><span></span></div>';
            const message = notification.querySelector("[role=status]");
            const undo = notification.querySelector("button");
            undo.onclick = () => {
                if (batch.deadline <= Date.now()) return setBatch(null);
                const entries = read();
                if (entries) {
                    for (const [id, item] of batch.removed) if (!entries.has(id)) entries.set(id, item);
                    const ordered = new Map();
                    for (const id of batch.order) if (entries.has(id)) ordered.set(id, entries.get(id));
                    for (const [id, item] of entries) ordered.set(id, item);
                    if (write(ordered)) {
                        const hadFocus = notification.contains(document.activeElement);
                        setBatch(null);
                        refreshButtons();
                        renderList?.();
                        if (hadFocus && renderList) document.querySelector("#saved-type .active").focus();
                        return;
                    }
                }
                message.textContent = "Bookmarks could not be restored.";
            };
        }
        const parent = document.querySelector("#question-search[open]") ?? document.body;
        if (notification.parentNode !== parent) parent.append(notification);
        const count = batch.removed.length;
        const notice = count === 1 ? "Bookmark removed" : count + " bookmarks removed";
        const message = notification.querySelector("[role=status]"), bar = notification.querySelector(".bookmark-countdown span");
        if (message.textContent !== notice) message.textContent = notice;
        const remaining = Math.max(0, batch.deadline - Date.now());
        bar.getAnimations().forEach(animation => animation.cancel());
        bar.style.transform = "scaleX(" + Math.min(1, remaining / undoDuration) + ")";
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            bar.animate([{ transform: bar.style.transform }, { transform: "scaleX(0)" }], { duration: remaining, fill: "forwards" });
        }
        dismissTimer = setTimeout(syncUndo, remaining);
    }

    function link(entry) {
        const params = new URLSearchParams({
            savedPaper: entry.paperId, savedMode: entry.mode, savedId: entry.questionId
        });
        if (entry.partId !== null) params.set("savedPart", entry.partId);
        return "index.html?" + params;
    }

    function refreshButtons() {
        const entries = read();
        for (const button of document.querySelectorAll("[data-bookmark-key]")) {
            button.setAttribute("aria-pressed", String(entries?.has(button.dataset.bookmarkKey) ?? false));
        }
    }

    function attach(title, paper, mode, question, part) {
        if (!title) return;
        const prompt = document.createElement("template");
        prompt.innerHTML = String((part ?? question).question);
        const entry = {
            paperId: paper.id,
            mode,
            questionId: questionId(question),
            partId: part ? questionId(part) : null,
            prompt: prompt.content.textContent.trim()
        };
        const id = key(entry);
        const row = document.createElement("div");
        row.className = "bookmark-row";
        if (title.closest("#quiz-container")) row.classList.add("practice-toolbar");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "nav-btn bookmark-button";
        const label = part ? "Bookmark part " + part.number : "Bookmark question";
        button.setAttribute("aria-label", label);
        button.setAttribute("aria-pressed", String(read()?.has(id) ?? false));
        button.title = label;
        button.dataset.bookmarkKey = id;
        button.innerHTML = icon;
        const status = document.createElement("span");
        status.className = "bookmark-status";
        status.setAttribute("role", "status");
        title.before(row);
        row.append(title, button, status);
        button.addEventListener("click", () => {
            const entries = read();
            if (!entries) {
                status.textContent = "Bookmarks are unavailable in this browser.";
                return;
            }
            const updated = entries.has(id) ? removeBookmark(entries, id, button) : write(entries.set(id, entry));
            if (updated) {
                status.textContent = "";
                refreshButtons();
            } else status.textContent = "Bookmark could not be updated.";
        });
        return row;
    }

    function initPage() {
        const list = document.getElementById("saved-list");
        if (!list) return;
        const semester = document.getElementById("saved-semester");
        const subject = document.getElementById("saved-subject");
        const types = document.getElementById("saved-type").querySelectorAll("button");
        const status = document.getElementById("saved-status");
        const papers = new Map(quizList.map(paper => [paper.id, paper]));
        const available = quizList.filter(canPracticePaper);
        let type = "all";
        for (const { semester: number, year } of practiceSemesters) {
            if (available.some(paper => paperSemester(paper) === number)) {
                semester.add(new Option("Year " + year + " Semester " + number, number));
            }
        }

        const matchesSemester = paper => semester.value === "all" || (paper && paperSemester(paper) === Number(semester.value));
        function updateSubjects() {
            const previous = subject.value;
            const names = [...new Set(available.filter(matchesSemester).map(paper => paper.subject))];
            subject.replaceChildren(new Option("All subjects", "all"), ...names.map(name => new Option(name, name)));
            subject.value = names.includes(previous) ? previous : "all";
        }

        function add(parent, tag, text, className) {
            const node = document.createElement(tag);
            if (text != null) node.textContent = text;
            if (className) node.className = className;
            parent.append(node);
            return node;
        }

        function render() {
            list.replaceChildren();
            const entries = read();
            if (!entries) {
                status.textContent = "Bookmarks are unavailable in this browser.";
                return;
            }
            const groups = new Map();
            let count = 0;
            for (const [id, entry] of entries) {
                const paper = papers.get(entry.paperId);
                const name = paper?.subject ?? "Unavailable papers";
                if (!matchesSemester(paper) || (subject.value !== "all" && subject.value !== name)) continue;
                if (type !== "all" && type !== entry.mode) continue;
                if (!groups.has(name)) groups.set(name, []);
                groups.get(name).push({ id, entry, paper });
                count++;
            }
            status.textContent = count ? count + (count === 1 ? " saved question" : " saved questions")
                : entries.size ? "No saved questions match these filters." : "No saved questions yet.";
            for (const [name, items] of groups) {
                const section = add(list, "section", null, "saved-group");
                add(section, "h2", name);
                const paperGroups = new Map();
                for (const item of items) {
                    const paperName = item.paper?.title ?? item.entry.paperId;
                    const label = paperName + " · " + (item.entry.mode === "mcq" ? "MCQ" : "Written");
                    if (!paperGroups.has(label)) paperGroups.set(label, []);
                    paperGroups.get(label).push(item);
                }
                for (const [label, items] of paperGroups) {
                    add(section, "h3", label);
                    const rows = add(section, "ul");
                    for (const { id, entry, paper } of items) {
                        const row = add(rows, "li");
                        const canOpen = canPracticePaper(paper) && (entry.mode === "mcq" ? paper.file : paper.writtenFile);
                        const prompt = add(row, canOpen ? "a" : "span", entry.prompt);
                        if (canOpen) prompt.href = link(entry);
                        const remove = add(row, "button", null, "nav-btn saved-remove");
                        remove.innerHTML = icon.replace("</svg>", '<path d="M9 9h6"/></svg>');
                        remove.type = "button";
                        remove.title = "Remove bookmark";
                        remove.setAttribute("aria-label", "Remove bookmark for " + entry.prompt);
                        remove.addEventListener("click", () => {
                            const current = read();
                            if (!current) {
                                status.textContent = "Bookmarks are unavailable in this browser.";
                                return;
                            }
                            if (!removeBookmark(current, id, remove)) {
                                status.textContent = "Bookmark could not be removed.";
                                return;
                            }
                            const index = [...list.querySelectorAll("button")].indexOf(remove);
                            render();
                            const buttons = list.querySelectorAll("button");
                            lastControl = buttons[Math.min(index, buttons.length - 1)] ?? [...types].find(button => button.dataset.type === type);
                            lastControl.focus();
                        });
                    }
                }
            }
        }

        renderList = render;
        updateSubjects();
        semester.addEventListener("change", () => { updateSubjects(); render(); });
        subject.addEventListener("change", render);
        for (const button of types) button.addEventListener("click", () => {
            type = button.dataset.type;
            for (const control of types) {
                control.classList.toggle("active", control === button);
                control.setAttribute("aria-pressed", String(control === button));
            }
            render();
        });
        window.addEventListener("storage", event => { if (event.key === storageKey || event.key === null) render(); });
        window.addEventListener("pageshow", render);
        render();
    }

    window.addEventListener("storage", event => {
        if (event.key === storageKey || event.key === null) refreshButtons();
    });
    window.addEventListener("pageshow", () => { refreshButtons(); loadBatch(); });
    document.addEventListener("DOMContentLoaded", () => { initPage(); loadBatch(); });
    return { questionId, attach, syncUndo };
})();

