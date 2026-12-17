// A reference view suspends the current practice UI without replacing its DOM or mode.
const initializeReferenceViews = async (paper, writtenAvailable) => {
    if (typeof referenceConfig === "undefined") return;

    const navState = paperNavigation(paper.id);
    const labels = { analysis: "Analysis", lectures: "Lectures" };
    const subjectConfig = referenceConfig?.subjects?.[paper.subject];
    const views = await Promise.all(Object.entries(labels).map(async ([key, label]) => {
        const settings = subjectConfig?.[key];
        if (referenceConfig?.enabled?.[key] !== true || settings?.enabled !== true) return null;
        if (key === "analysis") {
            const surgery = paper.subject === "Surgery II";
            const useRepeats = surgery && settings.repeatedQuestions === true && typeof settings.repeatsFile === "string";
            const [ranking, factory, data] = await Promise.all([
                settings.highYieldRanking === true && loadReferenceData(surgery ? "reference/analysis/surgery-ii.js" : settings.rankingFile),
                useRepeats && loadReferenceData("reference/analysis/repeated-questions.js"),
                useRepeats && loadReferenceData(settings.repeatsFile)
            ]);
            const ranked = validRanking(ranking, surgery) ? buildRanking(ranking, surgery) : null;
            const compose = typeof factory === "function" && factory(data, setPressed, navState);
            const content = compose ? compose(ranked) : ranked;
            if (content && (!compose || !ranked)) navState.state.module = ranked ? "ranking" : "repeats";
            return content ? { key, label, content } : null;
        }
        let data = settings.data;
        const dataFile = settings.dataFile;
        if (data === undefined && typeof dataFile === "string") {
            data = await loadReferenceData(dataFile).catch(() => null);
        }
        const titles = data?.titles;
        if (key === "lectures" && Array.isArray(titles) && titles.length &&
            titles.every(title => typeof title === "string" && title.trim())) {
            const proposedGroups = data.groups;
            const validGroups = Array.isArray(proposedGroups) && proposedGroups.length &&
                proposedGroups[0].start === 1 &&
                proposedGroups.every((group, index) => typeof group?.name === "string" && group.name.trim() &&
                    Number.isInteger(group.start) && group.start >= 1 && group.start <= titles.length &&
                    (index === 0 || group.start > proposedGroups[index - 1].start));
            return { key, label, titles, groups: validGroups ? proposedGroups : [], ongoing: data.ongoing === true };
        }
        return typeof data?.description === "string" && data.description.trim()
            ? { key, label, description: data.description } : null;
    }));
    const available = views.filter(Boolean);
    if (!available.length || !(await loadStyles())) {
        if (navState.state.view !== "practice") navState.update({view: "practice"});
        return;
    }

    const navigation = document.getElementById("practice-modes");
    const practiceContent = document.getElementById("practice-content");
    const tracker = document.getElementById("stats-tracker");
    const panel = document.getElementById("reference-panel");
    const heading = document.getElementById("reference-heading");
    const description = document.getElementById("reference-description");
    const lectureList = document.createElement("ol");
    lectureList.className = "lecture-list";
    lectureList.setAttribute("role", "list");
    lectureList.hidden = true;
    description.after(lectureList);
    const analysisPanel = available.find(view => view.content)?.content;
    if (analysisPanel) { analysisPanel.hidden = true; panel.append(analysisPanel); }
    const pauseCard = document.getElementById("pause-card");
    const practiceButtons = {
        mcq: document.getElementById("mode-mcq"),
        written: document.getElementById("mode-written"),
    };
    const referenceButtons = new Map();
    const pauseActions = document.createElement("div");
    pauseActions.className = "reference-pause-actions";
    let currentView = null;
    let wasRunning = false;

    for (const view of available) {
        const button = makeButton(view);
        button.id = "mode-" + view.key;
        button.setAttribute("aria-controls", panel.id);
        button.setAttribute("aria-pressed", "false");
        navigation.appendChild(button);
        referenceButtons.set(view.key, button);
        pauseActions.appendChild(makeButton(view));
    }
    pauseCard.appendChild(pauseActions);

    practiceButtons.mcq.hidden = !paper.file;
    practiceButtons.written.hidden = !writtenAvailable;
    for (const [mode, button] of Object.entries(practiceButtons)) {
        setPressed(button, mode === practiceMode);
        button.addEventListener("click", event => {
            if (!currentView) return;
            // Handle this return here before the button's normal practice click handler.
            event.stopImmediatePropagation();
            returnToPractice(mode);
        }, { capture: true });
    }
    navigation.setAttribute("role", "group");
    navigation.setAttribute("aria-label", "Quiz views");
    navigation.classList.add("has-reference-views");
    navigation.style.display = "flex";

    if (navState.state.view !== "practice") openReference(available.find(v => v.key === navState.state.view) ?? available[0], true);

    function makeButton(view) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "mode-btn";
        button.textContent = view.label;
        button.addEventListener("click", () => openReference(view));
        return button;
    }

    function openReference(view, restoring = false) {
        if (!currentView) {
            if (practiceOverlay && practiceOverlay !== "pause") return;
            if (!restoring) saveCurrentSession();
            wasRunning = timerId !== null;
            stopTimer();
            if (practiceOverlay === "pause") closePracticeOverlay();
            practiceContent.hidden = true;
            tracker.hidden = true;
            setPressed(practiceButtons[practiceMode], false);
        }
        currentView = view.key;
        navState.update({view: currentView});
        if (analysisPanel) analysisPanel.hidden = !view.content;
        heading.textContent = view.content ? "Exam Intelligence" : view.label;
        if (view.titles) {
            const count = document.createElement("span");
            count.className = "lecture-count";
            count.textContent = " (" + view.titles.length + ")";
            heading.appendChild(count);
            if (view.ongoing) {
                const status = document.createElement("span");
                status.className = "lecture-status";
                status.textContent = "Ongoing";
                heading.appendChild(status);
            }
        }
        description.hidden = !view.description;
        description.textContent = view.description ?? "";
        lectureList.hidden = !view.titles;
        lectureList.replaceChildren(...(view.titles ?? []).flatMap((title, index) => {
            const item = document.createElement("li");
            const number = document.createElement("span");
            number.className = "lecture-number";
            number.setAttribute("aria-hidden", "true");
            number.textContent = String(index + 1).padStart(2, "0");
            const label = document.createElement("span");
            label.textContent = title;
            item.append(number, label);
            const group = view.groups?.find(section => section.start === index + 1);
            if (!group) return [item];
            const section = document.createElement("li");
            section.className = "lecture-section";
            const groupHeading = document.createElement("h4");
            groupHeading.textContent = group.name;
            section.appendChild(groupHeading);
            return [section, item];
        }));
        panel.hidden = false;
        for (const [key, button] of referenceButtons) setPressed(button, key === currentView);
        if (!restoring) heading.focus({ preventScroll: true });
    }

    function returnToPractice(mode) {
        currentView = null;
        navState.update({view: "practice"});
        panel.hidden = true;
        practiceContent.hidden = false;
        tracker.hidden = false;
        for (const button of referenceButtons.values()) setPressed(button, false);
        if (mode !== practiceMode) {
            switchMode(mode);
            return;
        }
        setPressed(practiceButtons[mode], true);
        if (wasRunning || isPaused) restorePracticeTimer();
    }

    function setPressed(button, pressed) {
        button.classList.toggle("active", pressed);
        button.setAttribute("aria-pressed", String(pressed));
    }

    function loadReferenceData(path) {
        return new Promise(resolve => {
            const script = document.createElement("script");
            script.src = releaseAsset(path);
            const finish = data => {
                script.remove();
                resolve(data);
            };
            // Reference data files attach their data to the loading script element.
            script.onload = () => finish(script.referenceData);
            script.onerror = () => finish(null);
            document.head.appendChild(script);
        });
    }

    function validRanking(data, surgery) {
        const chapterCount = surgery ? 27 : 13;
        if (data?.revision !== (surgery ? 2 : 1) || !Array.isArray(data.groups) || data.groups.length !== (surgery ? 29 : 14)) return false;
        if (typeof data.coverage !== "string" || !data.coverage.trim() || typeof data.methodology !== "string" || !data.methodology.trim()) return false;
        const numbers = new Set(), ids = new Set();
        let mcq = 0, written = 0;
        for (const row of data.groups) {
            if (!row || typeof row.title !== "string" || !row.title.trim() || !Array.isArray(row.chapters) ||
                ids.has(row.id) || !Number.isSafeInteger(row.mcq) || row.mcq < 0 ||
                !Number.isSafeInteger(row.written) || row.written < 0) return false;
            const first = row.chapters[0];
            if (first === undefined) {
                if (!(surgery ? ["oncology", "uncertain-tumor", "unclassified"] : ["unclassified"]).includes(row.id)) return false;
            } else if (row.id !== "ch" + first || (surgery && first === 10
                ? row.chapters.length !== 2 || row.chapters[1] !== 11 : row.chapters.length !== 1)) return false;
            ids.add(row.id);
            for (const n of row.chapters) {
                if (!Number.isInteger(n) || n < 1 || n > chapterCount || numbers.has(n)) return false;
                numbers.add(n);
            }
            mcq += row.mcq;
            written += row.written;
        }
        return numbers.size === chapterCount && (surgery
            ? ids.has("ch10") && mcq === 240 && written === 360
            : mcq === 60 && written === 640);
    }

    function buildRanking({groups, coverage: sourceCoverage, methodology}, surgery) {
        const region = document.createElement("div");
        region.className = "surgery-ranking";
        region.hidden = true;
        function add(parent, tag, text) {
            const el = document.createElement(tag);
            if (text !== undefined) el.textContent = text;
            parent.append(el);
            return el;
        }
        function disclosure(label) {
            const details = add(region, "details");
            add(details, "summary", label);
            return details;
        }
        add(region, "p", sourceCoverage).className = "ranking-source";
        const controls = add(region, "div");
        controls.setAttribute("role", "group");
        controls.setAttribute("aria-label", "Ranking filter");
        const stats = add(region, "dl");
        function stat(label) {
            const tile = add(stats, "div");
            add(tile, "dt", label);
            return add(tile, "dd");
        }
        const historical = stat("Historical marks");
        const coverage = stat("Top 6 groups' coverage");
        stat("Total lectures").textContent = groups.reduce((n,g) => n + g.chapters.length, 0);
        add(region, "h4", "Chapter ranking");
        const list = add(region, "ol");
        const zeroSection = disclosure("Zero-mark chapters");
        const zeros = add(zeroSection, "ol");
        const unmatched = add(region, "div");
        unmatched.className = "ranking-unclassified";
        add(disclosure("Methodology"), "p", methodology);
        const methodologyPanel = region.lastElementChild;
        add(methodologyPanel, "p", "The longest bar marks the highest weight in this filter. Percentages show shares of all historical marks in the filter.");
        add(region, "p", "Historical weights are not predictions of future examinations.").className = "ranking-caption";
        const totals = surgery ? { Overall: 600, MCQ: 240, Written: 360 } : { Overall: 700, MCQ: 60, Written: 640 };
        for (const metric of Object.keys(totals)) {
            const button = add(controls, "button", metric);
            button.type = "button";
            button.className = "mode-btn";
            button.addEventListener("click", () => { render(metric); navState.update({rankingFilter: metric}); });
        }
        function render(metric) {
            for (const b of controls.children) setPressed(b, b.textContent === metric);
            const marks = g => metric === "Overall" ? g.mcq + g.written : g[metric.toLowerCase()];
            const sorted = [...groups].sort((a, b) => marks(b) - marks(a));
            const mapped = sorted.filter(g => g.chapters.length);
            const share = n => (100 * n / totals[metric]).toFixed(1) + "%";
            historical.textContent = totals[metric];
            coverage.textContent = share(mapped.slice(0, 6).reduce((n,g) => n + marks(g), 0));
            for (const section of [list, zeros, unmatched]) section.replaceChildren();
            zeroSection.hidden = !mapped.some(group => marks(group) === 0);
            const unclassified = sorted.filter(group => !group.chapters.length && marks(group) > 0);
            unmatched.hidden = !unclassified.length;
            for (const group of unclassified) {
                const row = add(unmatched, "p");
                row.textContent = group.title + " · " + share(marks(group)) + " · " + marks(group) + (marks(group) === 1 ? " mark" : " marks");
            }
            for (const group of mapped) {
                const section = marks(group) ? list : zeros;
                const row = add(section, "li");
                add(row, "span", group.chapters.map(n => String(n).padStart(2, "0")).join("\u2013") || "\u2014");
                add(row, "span", group.title);
                add(row, "strong", share(marks(group)));
                add(row, "small", marks(group) + (marks(group) === 1 ? " mark" : " marks"));
                const bar = add(row, "i");
                bar.setAttribute("aria-hidden", "true");
                bar.style.width = (100 * marks(group) / marks(sorted[0])) + "%";
            }
        }
        render(Object.keys(totals).includes(navState.state.rankingFilter) ? navState.state.rankingFilter : "Overall");
        return region;
    }

    function loadStyles() {
        return new Promise(resolve => {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = releaseAsset("reference/reference.css");
            link.onload = () => resolve(true);
            link.onerror = () => {
                link.remove();
                resolve(false);
            };
            document.head.appendChild(link);
        });
    }
};
