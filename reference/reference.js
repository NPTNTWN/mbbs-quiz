// A reference view suspends the current practice UI without replacing its DOM or mode.
const initializeReferenceViews = async (paper, writtenAvailable) => {
    if (typeof referenceConfig === "undefined") return;

    const labels = { analysis: "Analysis", lectures: "Lectures" };
    const subjectConfig = referenceConfig?.subjects?.[paper.subject];
    const allowFixtures = localDevelopment && /^\d+\.\d+\.\d+-dev\.\d+$/.test(appInfo.version);
    const views = await Promise.all(Object.entries(labels).map(async ([key, label]) => {
        const settings = subjectConfig?.[key];
        if (referenceConfig?.enabled?.[key] !== true || settings?.enabled !== true) return null;
        let data = settings.data;
        const dataFile = settings.dataFile ?? (allowFixtures ? settings.developmentFixture : undefined);
        if (data === undefined && typeof dataFile === "string") {
            data = await loadReferenceData(dataFile).catch(() => null);
        }
        const titles = data?.titles;
        if (key === "lectures" && Array.isArray(titles) && titles.length &&
            titles.every(title => typeof title === "string" && title.trim())) {
            return { key, label, titles };
        }
        return typeof data?.description === "string" && data.description.trim()
            ? { key, label, description: data.description } : null;
    }));
    const available = views.filter(Boolean);
    if (!available.length || !(await loadStyles())) return;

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

    function makeButton(view) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "mode-btn";
        button.textContent = view.label;
        button.addEventListener("click", () => openReference(view));
        return button;
    }

    function openReference(view) {
        if (!currentView) {
            if (practiceOverlay && practiceOverlay !== "pause") return;
            saveCurrentSession();
            wasRunning = timerId !== null;
            stopTimer();
            if (practiceOverlay === "pause") closePracticeOverlay();
            practiceContent.hidden = true;
            tracker.hidden = true;
            setPressed(practiceButtons[practiceMode], false);
        }
        currentView = view.key;
        heading.textContent = view.label;
        if (view.titles) {
            const count = document.createElement("span");
            count.className = "lecture-count";
            count.textContent = " (" + view.titles.length + ")";
            heading.appendChild(count);
        }
        description.hidden = !view.description;
        description.textContent = view.description ?? "";
        lectureList.hidden = !view.titles;
        lectureList.replaceChildren(...(view.titles ?? []).map((title, index) => {
            const item = document.createElement("li");
            const number = document.createElement("span");
            number.className = "lecture-number";
            number.setAttribute("aria-hidden", "true");
            number.textContent = String(index + 1).padStart(2, "0");
            const label = document.createElement("span");
            label.textContent = title;
            item.append(number, label);
            return item;
        }));
        panel.hidden = false;
        for (const [key, button] of referenceButtons) setPressed(button, key === currentView);
        heading.focus({ preventScroll: true });
    }

    function returnToPractice(mode) {
        currentView = null;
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
