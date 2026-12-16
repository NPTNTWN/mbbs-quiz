const FLOATING_HEADER_SCROLL_THRESHOLD = 16;

function initializeFloatingHeader(subject, year) {
    if (FLOATING_HEADER_MODE === 0 || !subject) return;

    const header = document.getElementById("floating-quiz-header");
    const timerRow = header.parentElement;
    const practiceContent = document.getElementById("practice-content");
    const container = timerRow.closest(".container");
    container.classList.add("floating-quiz-enabled");
    const originalHeader = container.querySelector(".header");
    const tracker = document.getElementById("stats-tracker");
    const map = document.getElementById("question-map");
    const icon = header.querySelector(".floating-quiz-icon");
    const name = header.querySelector(".floating-quiz-subject");
    const position = header.querySelector(".floating-quiz-position");
    const label = header.querySelector(".floating-quiz-mode");
    const points = header.querySelector(".floating-quiz-score");
    const editorSelector = "input, textarea, select, [contenteditable]";
    let anchor = Math.max(0, window.scrollY);
    let visible = false;
    let frame = 0;

    icon.textContent = subject.icon;
    name.textContent = subject.name;
    name.title = subject.name;
    header.querySelector(".floating-quiz-year").textContent = year;

    function setVisible(next) {
        if (visible === next) return;
        visible = next;
        container.classList.toggle("has-floating-quiz-header", next);
        header.inert = !next;
        if (next) syncHeader();
    }

    function syncHeader() {
        const { index, total } = practicePosition();
        const written = practiceMode === "written";
        position.textContent = `Question ${index + 1} / ${total}`;
        label.textContent = written ? "Neptewne · Written Practice" : "Neptewne · MCQ Practice";
        points.textContent = written || questionOnlyPractice() ? "" : previewStats().split(" · ")[0];
        header.setAttribute("aria-label", [subject.name + " " + year, position.textContent,
            label.textContent, points.textContent, "Go to question grid"].filter(Boolean).join(", "));
    }

    function updateVisibility() {
        frame = 0;
        const y = Math.max(0, window.scrollY);
        const viewport = window.visualViewport;
        const eligible = !container.inert && !practiceContent.hidden && timerRow.style.display === "flex" &&
            !document.activeElement?.closest(editorSelector) &&
            (viewport?.height ?? window.innerHeight) >= 240 &&
            originalHeader.getBoundingClientRect().bottom <= 0;

        if (!eligible || FLOATING_HEADER_MODE === 2) {
            anchor = y;
            setVisible(eligible);
            return;
        }

        // Track the furthest point in the current direction so small reversals do not flicker.
        anchor = visible ? Math.min(anchor, y) : Math.max(anchor, y);
        if (Math.abs(y - anchor) >= FLOATING_HEADER_SCROLL_THRESHOLD) {
            anchor = y;
            setVisible(!visible);
        }
    }

    function scheduleVisibilityUpdate() {
        if (!frame) frame = requestAnimationFrame(updateVisibility);
    }

    // These are existing render outputs and state transitions, including restored sessions.
    const observer = new MutationObserver(() => {
        if (container.inert || practiceContent.hidden || timerRow.style.display !== "flex") setVisible(false);
        if (visible) syncHeader();
        scheduleVisibilityUpdate();
    });
    observer.observe(tracker, { childList: true });
    observer.observe(timerRow, { attributes: true, attributeFilter: ["style"] });
    observer.observe(container, { attributes: true, attributeFilter: ["inert"] });
    observer.observe(practiceContent, { attributes: true, attributeFilter: ["hidden"] });
    window.addEventListener("scroll", scheduleVisibilityUpdate, { passive: true });
    window.addEventListener("resize", scheduleVisibilityUpdate);
    window.visualViewport?.addEventListener("resize", scheduleVisibilityUpdate);
    document.addEventListener("focusin", scheduleVisibilityUpdate);
    document.addEventListener("focusout", scheduleVisibilityUpdate);

    header.addEventListener("click", () => {
        map.querySelector(".map-btn.active")?.focus({ preventScroll: true });
        const inset = Number.parseFloat(getComputedStyle(timerRow).top);
        const barHeight = header.getBoundingClientRect().bottom - timerRow.getBoundingClientRect().top + inset;
        window.scrollTo({ top: window.scrollY + map.getBoundingClientRect().top - barHeight - 4,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
}
