(() => {
    "use strict";
    const clock = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    });
    // UTC is only a coordinate for comparing calendar dates without local DST.
    function dayNumber(date) {
        if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN;
        const value = Date.parse(date);
        return Number.isFinite(value) && new Date(value).toISOString().startsWith(date)
            ? value / 86400000 : NaN;
    }

    function progress(term, today) {
        if (!term?.enabled) return null;
        const first = dayNumber(term.start), last = dayNumber(term.end);
        const weeks = Math.ceil((last - first + 1) / 7);
        if (!(first <= today && today <= last && weeks <= 53)) return null;
        const examWeeks = Array.isArray(term.examWeeks)
            ? [...new Set(term.examWeeks.filter(n => Number.isInteger(n) && n >= 1 && n <= weeks))]
            : [];
        return { start: term.start, end: term.end, weeks, examWeeks, week: Math.floor((today - first) / 7) + 1 };
    }

    const validTime = t => typeof t === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
    const clean = value => typeof value === "string" ? value.trim() : "";

    function upcoming(records, today, time) {
        const rows = [];
        if (!Array.isArray(records)) return rows;
        for (const exam of records) {
            if (!clean(exam?.subject) || !validTime(exam.start) || !validTime(exam.end)
                || exam.start >= exam.end) continue;
            const days = dayNumber(exam.date) - today;
            if (!(days >= 0) || (days === 0 && time >= exam.end)) continue;
            const status = days > 1 ? days + "d" : days === 1 ? "Tomorrow"
                : time < exam.start ? "Today" : "In progress";
            rows.push({ ...exam, days, status });
        }
        return rows.sort((a, b) => a.days - b.days || a.start.localeCompare(b.start));
    }

    function tileTone(exam, settings) {
        if (!settings?.enabled) return "disabled";
        if (exam.status === "In progress") return "active";
        if (exam.days <= 1) return "imminent";
        if (exam.days <= settings.amberMaxDays) return "soon";
        if (exam.days <= settings.blueMaxDays) return "approaching";
        return "neutral";
    }

    function overview(config, now) {
        const result = { term: null, groups: {} };
        if (!config?.enabled) return result;
        const parts = Object.fromEntries(clock.formatToParts(now).map(p => [p.type, p.value]));
        const today = dayNumber([parts.year, parts.month, parts.day].join("-"));
        result.term = progress(config.semester, today);
        for (const group of Object.values(config.cohorts || {})) {
            if (!group?.enabled || !Number.isInteger(group.year) || !Number.isInteger(group.semester)) continue;
            const rows = upcoming(group.exams, today, parts.hour + ":" + parts.minute);
            for (const exam of rows) exam.tone = tileTone(exam, config.urgency);
            if (rows.length) result.groups[group.year + "-" + group.semester] = rows;
        }
        return result;
    }

    if (typeof module !== "undefined") module.exports = overview;
    if (typeof document === "undefined" || typeof neptewneAcademic === "undefined"
        || !neptewneAcademic?.enabled) return;

    function element(tag, text = "", className = "") {
        const node = document.createElement(tag);
        node.textContent = text;
        node.className = className;
        return node;
    }

    function label(date, options) {
        return new Date(date).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
    }

    function renderTerm({ start, end, week, weeks, examWeeks }) {
        const box = element("section", "", "academic academic-term");
        const header = element("div", "", "academic-head");
        const short = { month: "short", day: "numeric", year: "numeric" };
        header.append(element("h2", "Semester Progress"), element("strong", "Week " + week + " / " + weeks));
        const footer = element("div", label(start, short) + " – " + label(end, short), "academic-dates");
        if (examWeeks.length) footer.append(element("span", "Exam weeks"));
        const bar = element("div", "", "academic-bar");
        bar.setAttribute("role", "img");
        bar.setAttribute("aria-label", "Semester progress, week " + week + " of " + weeks
            + ", " + (week - 1) + " completed, " + (weeks - week) + " remaining after this week"
            + (examWeeks.length ? ", exam weeks " + examWeeks.join(", ") : ""));
        for (let i = 1; i <= weeks; i++) {
            const segment = element("i", "", i < week ? "elapsed" : i === week ? "current" : "");
            if (examWeeks.includes(i)) segment.classList.add("exam");
            bar.append(segment);
        }
        box.append(header, bar, footer);
        return box;
    }

    // Keep state on each live disclosure. When a schedule changes, match by
    // exam identity within its semester, never by position or countdown.
    function renderExams(rows, previous) {
        const old = new Map();
        for (const row of previous?.querySelectorAll(".academic-row") || []) {
            old.set(row.dataset.exam, row);
        }
        const box = element("section", "", "academic academic-exams");
        const months = [...new Set(rows.map(r => label(r.date, { month: "long", year: "numeric" })))];
        box.append(element("h3", "Upcoming Exams — " + months.join(" · ")));
        rows.forEach((exam, i) => {
            const key = JSON.stringify([exam.date, exam.start, exam.code, exam.subject]);
            const prior = old.get(key);
            const row = element("div", "", "academic-row");
            row.dataset.exam = key;
            const countdown = element("div", "", "academic-countdown");
            countdown.dataset.tone = exam.tone;
            if (exam.days > 1) {
                countdown.append(element("b", exam.days), element("small", "days left"));
            } else {
                box.classList.add("has-status");
                countdown.textContent = exam.status;
            }
            if (i === 0) row.setAttribute("aria-current", "true");
            const id = "exam-" + (++nextId);
            countdown.id = id + "-count";
            const details = element("div");
            const title = element("strong");
            const toggle = element("button", clean(exam.displayName) || exam.subject, "academic-toggle");
            toggle.type = "button";
            // A pointer press on an already focused button can retain :focus-visible.
            const clearPointer = () => toggle.classList.remove("pointer-focus");
            toggle.addEventListener("pointerdown", event => {
                if (event.button === 0) toggle.classList.add("pointer-focus");
            });
            toggle.addEventListener("keydown", clearPointer);
            toggle.addEventListener("blur", clearPointer);
            title.append(toggle);
            const date = element("time", label(exam.date, { weekday: "short", month: "short", day: "numeric" }));
            date.dateTime = exam.date;
            date.setAttribute("aria-label", label(exam.date, { dateStyle: "full" }));
            date.id = id + "-date";
            const hours = element("span", " · " + exam.start + "–" + exam.end);
            hours.id = id + "-hours";
            const when = element("span", "", "academic-when");
            when.append(date, hours);
            const extra = element("span", "", "academic-extra");
            extra.id = id + "-extra";
            const meta = element("small", clean(exam.room), "academic-meta");
            if (clean(exam.format)) meta.append(element("span", clean(exam.format), "academic-format"));
            extra.append(meta);
            toggle.setAttribute("aria-controls", hours.id + " " + extra.id);
            function expand(open) {
                toggle.setAttribute("aria-expanded", String(open));
                row.classList.toggle("is-open", open);
                hours.hidden = !open;
                extra.setAttribute("aria-hidden", String(!open));
                const description = [countdown.id, date.id];
                if (open) description.push(hours.id, extra.id);
                toggle.setAttribute("aria-describedby", description.join(" "));
            }
            expand(prior?.classList.contains("is-open") || false);
            toggle.addEventListener("click", () => expand(hours.hidden));
            details.append(title, when, extra);
            row.append(countdown, details);
            box.append(row);
        });
        return box;
    }

    let nextId = 0;

    const anchors = document.querySelectorAll("#academic-progress, template[data-academic]");
    const mounted = new Map();
    let timer;
    function refresh() {
        clearTimeout(timer);
        if (document.hidden) return;
        const { term, groups } = overview(neptewneAcademic, new Date());
        for (const anchor of anchors) {
            const key = anchor.dataset.academic;
            const value = key ? groups[key] : term;
            const previous = mounted.get(anchor);
            const signature = JSON.stringify(value);
            if (signature === previous?.signature) continue;
            const focusKey = previous?.node.contains(document.activeElement)
                ? document.activeElement.closest(".academic-row")?.dataset.exam : null;
            const pointerFocus = focusKey && document.activeElement.classList.contains("pointer-focus");
            previous?.node.remove();
            mounted.delete(anchor);
            if (!value) continue;
            const node = key ? renderExams(value, previous?.node) : renderTerm(value);
            anchor.after(node);
            if (focusKey) {
                const match = Array.from(node.querySelectorAll(".academic-row"))
                    .find(row => row.dataset.exam === focusKey);
                const button = (match || node).querySelector("button");
                if (pointerFocus) button.classList.add("pointer-focus");
                button.focus({ preventScroll: true });
            }
            mounted.set(anchor, { node, signature });
        }
        timer = setTimeout(refresh, 60000 - Date.now() % 60000);
    }
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
    refresh();
})();
