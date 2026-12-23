// Repeat references are populated only from the validated Analysis dataset.
let practiceRepeatData = null;
let practiceRepeatMappings = null;
let practiceRepeatPopoverId = 0;
function attachPracticeRepeats(row, paper, mode, question, part) {
    if (!row || !practiceRepeatData) return;
    const type = mode === "mcq" ? "MCQ" : "Written";
    if (practiceRepeatMappings && type === "MCQ" && !question.id) {
        const number = Number(question.number || /^\s*(\d+)/.exec(question.question)?.[1]);
        const entry = practiceRepeatMappings.find(item => item.paperId === paper.id && item.type === "mcq" && item.position === number);
        if (!entry || entry.sourceQuestionText !== question.question ||
            JSON.stringify(entry.sourceOptions) !== JSON.stringify(question.options) ||
            (entry.sourceCaseText || "") !== (question.caseText || "")) return;
    }
    const rawNumber = String(question.number || /^\s*(\d+)/.exec(question.question)?.[1] || "");
    const locator = type === "MCQ" ? (/^36[ab]$/i.test(rawNumber) ? `36(${rawNumber.slice(-1).toLowerCase()})` : Number(rawNumber)) :
        (part || question).id?.slice(paper.id.length + 1);
    const matches = ref => {
        if (ref.paperId !== paper.id || ref.type !== type) return false;
        return ref.locator === locator;
    };
    const parentLocator = part && question.id?.slice(paper.id.length + 1);
    const groups = practiceRepeatData.groups.filter(group => group.refs.some(matches) &&
        !group.refs.some(ref => parentLocator && ref.paperId === paper.id && ref.type === type && ref.locator === parentLocator));
    if (!groups.length) return;
    const refs = groups.flatMap(group => group.refs);
    const unique = [...new Map(refs.map(ref => [[ref.paperId, ref.type, ref.locator].join('/'), ref])).values()];
    const other = unique.filter(ref => !matches(ref));
    if (!other.length) return;
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "practice-repeat";
    trigger.textContent = `↻ ×${unique.length}`;
    trigger.setAttribute("aria-label", `Repeated question, ${unique.length} occurrences`);
    const content = document.createElement("div");
    content.className = "practice-repeat-popover";
    content.id = `practice-repeat-${++practiceRepeatPopoverId}`;
    content.setAttribute("popover", "auto");
    trigger.setAttribute("popovertarget", content.id);
    const append = (tag, text, parent = content) => {
        const element = document.createElement(tag);
        element.textContent = text;
        parent.append(element);
    };
    const labels = new Map(practiceRepeatData.papers.map(item => [item.id, item.label]));
    append("strong", `${unique.length} occurrences`);
    const list = document.createElement("ul");
    content.append(list);
    for (const ref of unique) {
        append("li", `${labels.get(ref.paperId) || ref.paperId} · ${ref.type} ${ref.locator}` +
            (matches(ref) ? " (current)" : "") + (ref.scope ? ` · ${ref.scope}` : "") +
            (ref.matchType ? ` · ${ref.matchType}` : ""), list);
    }
    if (practiceRepeatData.status === "provisional") append("small", "Provisional repeat mapping");
    content.addEventListener("beforetoggle", event => {
        if (event.newState !== "open") return;
        const bounds = trigger.getBoundingClientRect();
        const viewport = document.documentElement;
        const width = Math.min(336, viewport.clientWidth - 16);
        const anchorTop = Math.max(8, Math.min(bounds.top, viewport.clientHeight - 8));
        const anchorBottom = Math.max(8, Math.min(bounds.bottom, viewport.clientHeight - 8));
        const below = viewport.clientHeight - anchorBottom - 14;
        const above = anchorTop - 14;
        const opensAbove = below < 220 && above > below;
        content.style.width = `${width}px`;
        content.style.left = `${Math.max(8, Math.min(bounds.left, viewport.clientWidth - width - 8))}px`;
        content.style.maxHeight = `${Math.max(0, opensAbove ? above : below)}px`;
        content.style.top = opensAbove ? "auto" : `${anchorBottom + 6}px`;
        content.style.bottom = opensAbove ? `${viewport.clientHeight - anchorTop + 6}px` : "auto";
    });
    row.append(trigger, content);
}

// A reference view suspends the current practice UI without replacing its DOM or mode.
const initializeReferenceViews = async (paper, writtenAvailable) => {
    if (typeof referenceConfig === "undefined") return;

    const navState = paperNavigation(paper.id);
    const labels = { analysis: "Analysis", lectures: "Lectures" };
    const subjectConfig = referenceConfig?.subjects?.[paper.subject];
    const allowFixtures = localDevelopment && /^\d+\.\d+\.\d+-dev\.\d+$/.test(appInfo.version);
    const releaseAnalysis = appInfo.version === "12.13.0";
    const referenceLoads = new Map();
    let repeatMappingSource = null;
    const views = await Promise.all(Object.entries(labels).map(async ([key, label]) => {
        const settings = subjectConfig?.[key];
        if (referenceConfig?.enabled?.[key] !== true || settings?.enabled !== true) return null;
        if (key === "analysis") {
            if (!allowFixtures && !releaseAnalysis) return null;
            const surgery = paper.subject === "Surgery II";
            const useRanking = settings.highYieldRanking === true;
            const useRepeats = settings.repeatedQuestions === true && !!(settings.repeatsFile || settings.projectionFile);
            if (!useRanking && !useRepeats) return null;
            const projection = settings.projectionFile ? Promise.all([
                loadReferenceData(settings.projectionFile), loadReferenceData(settings.dataFile)
            ]).then(([project, source]) => { repeatMappingSource = source; return typeof project === "function" ? project(source) : null; }).catch(() => null) : null;
            const [ranking, factory, data, projected] = await Promise.all([
                !projection && useRanking && loadReferenceData(surgery ? "reference/analysis/surgery-ii.js" : settings.rankingFile),
                useRepeats && loadReferenceData("reference/analysis/repeated-questions.js"),
                !projection && useRepeats && loadReferenceData(settings.repeatsFile),
                projection
            ]);
            const rankingData = projection ? projected?.ranking : validRanking(ranking, surgery) && ranking;
            const totals = rankingData?.totals ?? (surgery
                ? { Overall: 600, MCQ: 240, Written: 360 } : { Overall: 700, MCQ: 60, Written: 640 });
            const ranked = useRanking && rankingData ? buildRanking(rankingData, totals) : null;
            const compose = typeof factory === "function" && factory(projection ? projected?.repeats : data, setPressed, navState);
            if (compose) {
                practiceRepeatData = projection ? projected?.repeats : data;
                practiceRepeatMappings = repeatMappingSource?.questionMappings ?? null;
                if (practiceMode === "mcq" && mcqStage === "active") loadQuestion();
                else if (practiceMode === "written" && writtenStage === "active") renderWritten();
            }
            const content = compose ? compose(ranked) : ranked;
            if (content && (!compose || !ranked)) navState.state.module = ranked ? "ranking" : "repeats";
            return content ? { key, label, content } : null;
        }
        const catalogueFile = subjectConfig.analysis?.dataFile;
        if ((allowFixtures || releaseAnalysis) && settings.useAnalysisCatalogue && typeof catalogueFile === "string") {
            const source = await loadReferenceData(catalogueFile).catch(() => null);
            const catalogue = lectureCatalogue(source?.catalogue?.lectures);
            if (catalogue) return { key, label, ...catalogue };
        }
        let data = settings.data;
        const dataFile = settings.dataFile ?? (allowFixtures ? settings.developmentFixture : undefined);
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
    const lectures = available.find(view => view.key === "lectures");
    if ((allowFixtures || releaseAnalysis) && writtenAvailable && lectures?.titles && paper.subject === "Surgery II") {
        const source = await loadReferenceData("reference/analysis/surgery-ii.js");
        const rows = source?.papers?.find(entry => entry.id === paper.id)?.written ?? [];
        for (const [id, chapter] of rows) {
            const title = lectures.titles[chapter - 1];
            if (!title || lectures.provisional?.has(chapter - 1)) continue;
            const label = `Chapter ${String(chapter).padStart(2, "0")} — ${title}`;
            writtenLectureLabels.set(id, [...new Set([...(writtenLectureLabels.get(id) ?? []), label])]);
        }
        const heading = document.querySelector("#quiz-container .written-heading");
        if (heading && !heading.querySelector(".written-lecture")) {
            heading.insertAdjacentHTML("beforeend", writtenLectureMarkup(writtenQuestionBank[writtenIndex]));
        }
    }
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
    pauseCard.insertBefore(pauseActions, pauseCard.querySelector(".pause-home-actions"));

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
            if (view.ongoing || view.provisional?.size) {
                const status = document.createElement("span");
                status.className = "lecture-status";
                status.textContent = view.provisional?.size
                    ? (view.titles.length - view.provisional.size) + " confirmed · " + view.provisional.size + " provisional"
                    : "Ongoing";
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
            if (view.provisional?.has(index)) markProvisional(label);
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
        if (!referenceLoads.has(path)) referenceLoads.set(path, new Promise(resolve => {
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
        }));
        return referenceLoads.get(path);
    }

    function lectureCatalogue(lectures) {
        if (!Array.isArray(lectures) || !lectures.length || !lectures.every((lecture, index) =>
            lecture?.id === String(index + 1).padStart(2, "0") &&
            typeof lecture.title === "string" && lecture.title.trim() &&
            typeof lecture.clinicalGroup === "string" && lecture.clinicalGroup.trim() &&
            ["confirmed", "provisional"].includes(lecture.status))) return null;
        const groups = [], provisional = new Set();
        for (const [index, lecture] of lectures.entries()) {
            if (lecture.status === "provisional") provisional.add(index);
            if (lecture.clinicalGroup !== groups.at(-1)?.name) groups.push({ start: index + 1, name: lecture.clinicalGroup });
        }
        return { titles: lectures.map(lecture => lecture.title), groups, provisional };
    }

    function markProvisional(label) {
        const badge = document.createElement("em");
        badge.className = "reference-provisional";
        badge.textContent = "Provisional";
        label.append(" ", badge);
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

    function buildRanking({groups, coverage: sourceCoverage, methodology, qualifications = [], flagged = []}, totals) {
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
        for (const note of qualifications) add(methodologyPanel, "p", note);
        for (const [label, ids] of flagged) {
            if (ids.length) add(methodologyPanel, "p", label + " (" + ids.length + ") · " + ids.join(", "));
        }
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
            const share = n => (totals[metric] ? 100 * n / totals[metric] : 0).toFixed(1) + "%";
            historical.textContent = totals[metric];
            coverage.textContent = share(mapped.slice(0, 6).reduce((n,g) => n + marks(g), 0));
            for (const section of [list, zeros, unmatched]) section.replaceChildren();
            zeroSection.hidden = !mapped.some(group => marks(group) === 0);
            const unclassified = sorted.filter(group => !group.chapters.length && (marks(group) > 0 || group.unmatchedItems?.[metric]));
            unmatched.hidden = !unclassified.length;
            for (const group of unclassified) {
                const row = add(unmatched, "p");
                const count = group.unmatchedItems?.[metric];
                row.textContent = group.title + " · " + share(marks(group)) + " · " + marks(group) + (marks(group) === 1 ? " mark" : " marks") +
                    (count ? " · " + count + (count === 1 ? " item" : " items") : "");
            }
            for (const group of mapped) {
                const section = marks(group) ? list : zeros;
                const row = add(section, "li");
                add(row, "span", group.chapters.map(n => String(n).padStart(2, "0")).join("\u2013") || "\u2014");
                const title = add(row, "span", group.title);
                if (group.provisional) markProvisional(title);
                add(row, "strong", share(marks(group)));
                add(row, "small", marks(group) + (marks(group) === 1 ? " mark" : " marks"));
                const bar = add(row, "i");
                bar.setAttribute("aria-hidden", "true");
                bar.style.width = (marks(sorted[0]) ? 100 * marks(group) / marks(sorted[0]) : 0) + "%";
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
