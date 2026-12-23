// The shared reference loader evaluates this factory only in private development.
document.currentScript.referenceData = function buildRepeatedQuestions(data, setPressed, navState) {
    const internalMedicine = data?.subject === "Internal Medicine II";
    const mapped = (internalMedicine || data?.subject === "Obstetrics & Gynecology") &&
        data.revision === 1 && data.status === "provisional";
    const writtenLocator = internalMedicine ? /^(noun|brief|case)-[1-9]\d*$/ : mapped
        ? /^(definition|short|long|case)-[1-9]\d*$/ : /^(short|long|case)-[1-9]\d*$/;
    const surgery = data?.subject === "Surgery II" && data.revision === 2 && data.status === "complete";
    if ((!mapped && !surgery) ||
        !Array.isArray(data.groups) || !Array.isArray(data.papers) || !data.papers.length) return null;
    const papers = new Map();
    for (const p of data.papers) {
        if (!p || typeof p.id !== "string" || !p.id.trim() || typeof p.label !== "string" || !p.label.trim() ||
            typeof p.active !== "boolean" || papers.has(p.id)) return null;
        papers.set(p.id, p);
    }
    const ids = new Set();
    for (const g of data.groups) {
        if (!g || typeof g.id !== "string" || !g.id.trim() || ids.has(g.id) ||
            typeof g.title !== "string" || !g.title.trim() || !Array.isArray(g.refs)) return null;
        ids.add(g.id);
        const locators = new Set();
        for (const r of g.refs) {
            if (!r || !papers.has(r.paperId) || (surgery && r.page == null && r.paragraph == null) ||
                (mapped && !["exact", "equivalent"].includes(r.matchType)) ||
                (r.page != null && (!Number.isInteger(r.page) || r.page < 1)) ||
                (r.paragraph != null && (!Number.isInteger(r.paragraph) || r.paragraph < 1)) ||
                (r.scope != null && typeof r.scope !== "string") ||
                (r.variant != null && (typeof r.variant !== "string" || !r.variant.trim()))) return null;
            if (r.type === "MCQ") {
                if (!(Number.isInteger(r.locator) && r.locator >= 1 && r.locator <= (internalMedicine ? 30 : mapped ? 50 : 40)) &&
                    !(r.paperId === "surg2015b" && ["36(a)", "36(b)"].includes(r.locator))) return null;
            } else if (r.type !== "Written" || typeof r.locator !== "string" || !writtenLocator.test(r.locator)) return null;
            const key = [r.paperId, r.type, r.locator].join("/");
            if (locators.has(key)) return null;
            locators.add(key);
        }
        if (paperIds(g.refs).size < 2) return null;
    }
    function paperIds(refs) { return new Set(refs.map(r => r.paperId)); }
    function add(parent, tag, text) {
        const el = document.createElement(tag);
        if (text !== undefined) el.textContent = text;
        parent.append(el);
        return el;
    }
    const region = document.createElement("section");
    region.className = "surgery-repeats";
    const overall = mapped ? "Overall" : "All";
    add(region, "h4", "Repeated Questions");
    if (mapped) add(region, "p", data.coverage);
    if (!data.groups.length) {
        add(region, "p", "No repeated questions found in the reviewed papers.");
        return compose;
    }
    const controls = add(region, "div");
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "Question type");
    const list = add(region, "div");
    for (const type of [overall, "MCQ", "Written"]) {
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
            const refs = group.refs.filter(r => type === overall || r.type === type);
            return {group, refs, count: paperIds(refs).size};
        }).filter(item => item.count);
        visible.sort((a,b) => b.count - a.count || a.group.id.localeCompare(b.group.id, "en"));
        for (const {group, refs, count} of visible) {
            const details = add(list, "details");
            const summary = add(details, "summary");
            add(summary, "strong", group.title);
            const active = paperIds(refs.filter(r => papers.get(r.paperId).active)).size;
            const suffix = type === overall ? "" : " in " + type + " / " + paperIds(group.refs).size + " overall";
            add(summary, "small", count + (count === 1 ? " paper" : " papers") + suffix + " \u00b7 " + active + " in Neptewne");
            const reused = [...paperIds(refs)].filter(id => refs.filter(r => r.paperId === id).length > 1)
                .map(id => papers.get(id).label);
            if (reused.length) add(details, "p", "Within-paper reuse: " + reused.join(", "));
            if (mapped && group.note) add(details, "p", group.note);
            if (internalMedicine && group.figureQualification) add(details, "p", "Text-only match · " + group.figureQualification);
            const items = add(details, "ul");
            for (const r of refs) {
                const locator = internalMedicine ? r.locator.toString().replace(/^noun-/, "definition-") : r.locator;
                const label = r.type === "MCQ" ? "Q" + r.locator : locator.replace("-", " ");
                const availability = papers.get(r.paperId).active ? "" : " · External";
                const match = r.matchType === "exact" ? "Exact" : r.variant ? "Exact " + r.variant : "Equivalent";
                add(items, "li", papers.get(r.paperId).label + " · " + r.type + " · " + label +
                    " · " + match + availability + (r.scope ? " (" + r.scope + ")" : ""));
            }
        }
        if (!visible.length) add(list, "p", "No references for this question type.");
    }
    const guide = add(region, "details");
    add(guide, "summary", "About these labels");
    const definitions = add(guide, "dl");
    definitions.className = "repeat-glossary";
    for (const [term, description] of [
        ["Exact", "The question and its answer choices match apart from minor formatting."],
        ["Exact A/B variants", "Matching versions within a group. These letters are unrelated to examination form letters."],
        ["Equivalent", "Questions have the same examination intent despite differences in wording or details."],
        ["External", "A source paper unavailable for practice in Neptewne."],
        ["Within-paper reuse", "An intent appears more than once in the same paper."],
        ["Paper counts", "Each distinct paper counts once, even with multiple references. Filter counts use only the selected question type."]
    ]) {
        add(definitions, "dt", term);
        add(definitions, "dd", description);
    }
    if (mapped) add(guide, "small", data.methodology);
    else add(guide, "small", "Sources: SURGERY II FINAL COMBINED.pdf and Surgery II Final (Ploy).docx. The parenthetical years on the Ploy forms remain unverified.");
    render(["MCQ", "Written"].includes(navState.state.repeatFilter) ? navState.state.repeatFilter : overall);
    return compose;
};
