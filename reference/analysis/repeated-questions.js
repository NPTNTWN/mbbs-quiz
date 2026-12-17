// The shared reference loader evaluates this factory only in private development.
document.currentScript.referenceData = function buildRepeatedQuestions(data, setPressed, navState) {
    if (data?.subject !== "Surgery II" || data.revision !== 1 || data.status !== "complete" ||
        !Array.isArray(data.groups) || !Array.isArray(data.papers) || !data.papers.length) return null;
    const papers = new Map();
    for (const p of data.papers) {
        if (!p || !Number.isInteger(p.year) || p.year < 1900 || p.year > 2100 ||
            typeof p.active !== "boolean" || papers.has(p.year)) return null;
        papers.set(p.year, p);
    }
    const ids = new Set();
    for (const g of data.groups) {
        if (!g || typeof g.id !== "string" || !g.id.trim() || ids.has(g.id) ||
            typeof g.title !== "string" || !g.title.trim() || !Array.isArray(g.refs)) return null;
        ids.add(g.id);
        const locators = new Set();
        for (const r of g.refs) {
            if (!r || !papers.has(r.year) || !Number.isInteger(r.page) || r.page < 1 ||
                (r.scope != null && typeof r.scope !== "string") ||
                (r.variant != null && (typeof r.variant !== "string" || !r.variant.trim()))) return null;
            if (r.type === "MCQ") {
                if (!Number.isInteger(r.locator) || r.locator < 1 || r.locator > 40) return null;
            } else if (r.type !== "Written" || typeof r.locator !== "string" || !/^(short|long|case)-[1-9]\d*$/.test(r.locator)) return null;
            const key = [r.year, r.type, r.locator].join("/");
            if (locators.has(key)) return null;
            locators.add(key);
        }
        if (years(g.refs).size < 2) return null;
    }
    function years(refs) { return new Set(refs.map(r => r.year)); }
    function add(parent, tag, text) {
        const el = document.createElement(tag);
        if (text !== undefined) el.textContent = text;
        parent.append(el);
        return el;
    }
    const region = document.createElement("section");
    region.className = "surgery-repeats";
    add(region, "h4", "Repeated Questions");
    if (!data.groups.length) {
        add(region, "p", "No repeated questions found in the reviewed papers.");
        return compose;
    }
    const controls = add(region, "div");
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "Question type");
    const list = add(region, "div");
    for (const type of ["All", "MCQ", "Written"]) {
        const b = add(controls, "button", type);
        b.type = "button";
        b.className = "mode-btn";
        b.onclick = () => { render(type); navState.update({repeatFilter: type}); };
    }
    function compose(ranking) {
        if (!ranking) return region;
        const wrapper = document.createElement("div");
        const nav = add(wrapper, "div");
        nav.className = "analysis-modules";
        nav.setAttribute("role", "group");
        nav.setAttribute("aria-label", "Analysis modules");
        wrapper.append(ranking, region);
        for (const [label, target] of [["Chapter Ranking", ranking], ["Repeated Questions", region]]) {
            const button = add(nav, "button", label);
            button.type = "button";
            button.className = "mode-btn";
            button.onclick = () => {
                navState.update({module: target === ranking ? "ranking" : "repeats"});
                ranking.hidden = target !== ranking;
                region.hidden = target !== region;
                for (const b of nav.children) setPressed(b, b === button);
            };
        }
        const initial = navState.state.module === "repeats" ? nav.lastElementChild : nav.firstElementChild;
        initial.click();
        return wrapper;
    }
    function render(type) {
        for (const b of controls.children) setPressed(b, b.textContent === type);
        list.replaceChildren();
        const visible = data.groups.map(group => {
            const refs = group.refs.filter(r => type === "All" || r.type === type);
            return {group, refs, count: years(refs).size};
        }).filter(item => item.count);
        visible.sort((a,b) => b.count - a.count || a.group.id.localeCompare(b.group.id, "en"));
        for (const {group, refs, count} of visible) {
            const details = add(list, "details");
            const summary = add(details, "summary");
            add(summary, "strong", group.title);
            const active = years(refs.filter(r => papers.get(r.year).active)).size;
            const suffix = type === "All" ? "" : " in " + type + " / " + years(group.refs).size + " overall";
            add(summary, "small", count + (count === 1 ? " paper" : " papers") + suffix + " \u00b7 " + active + " in Neptewne");
            const reused = [...years(refs)].filter(year => refs.filter(r => r.year === year).length > 1);
            if (reused.length) add(details, "p", "Within-paper reuse: " + reused.join(", "));
            const items = add(details, "ul");
            for (const r of refs) {
                const label = r.type === "MCQ" ? "Q" + r.locator : r.locator.replace("-", " ");
                const availability = papers.get(r.year).active ? "In Neptewne" : "External source only";
                const match = r.variant ? "Exact variant " + r.variant : "Equivalent intent";
                add(items, "li", r.year + " " + r.type + " " + label + " \u00b7 " + availability +
                    " \u00b7 " + match + (r.scope ? " (" + r.scope + ")" : "") + " \u00b7 p. " + r.page);
            }
        }
        if (!visible.length) add(list, "p", "No references for this question type.");
    }
    add(region, "small", "Page references: SURGERY II FINAL COMBINED.pdf");
    render(["MCQ", "Written"].includes(navState.state.repeatFilter) ? navState.state.repeatFilter : "All");
    return compose;
};
