// All question content is text; unsupported or malformed components are skipped.
function renderVisualExplanation(blocks, { hideReferences = false } = {}) {
    if (!Array.isArray(blocks)) return "";
    const esc = v => typeof v === "string" ? v.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]) : "";
    const tone = v => ["grey", "blue", "green", "amber", "red", "lavender"].includes(v) ? v : "grey";
    const node = v => v && typeof v.text === "string" ? `<div class="visual-node visual-${tone(v.tone)}">${esc(v.text)}</div>` : "";
    const render = b => {
        if (!b || typeof b !== "object") return "";
        if (hideReferences && b.type === "note" && typeof b.title === "string" && /^(?:academic\s+)?references?\s*:?$/i.test(b.title.trim())) return "";
        const title = typeof b.title === "string" ? `<h4>${esc(b.title)}</h4>` : "";
        let body = "";
        if (b.type === "diagram" && b.root && Array.isArray(b.branches)) {
            const branches = b.branches.filter(x => Array.isArray(x) && x.length && x.every(n => n && typeof n.text === "string"));
            if (!node(b.root) || (b.end && !node(b.end)) || !branches.length) return "";
            body = node(b.root) + '<div class="visual-arrow" aria-hidden="true">↓</div><div class="visual-branches' + (branches.length === 1 ? ' visual-sequence' : '') + '">' + branches.map(branch => '<div class="visual-branch">' + branch.map((n,i) => (i ? '<div class="visual-arrow" aria-hidden="true">↓</div>' : '') + node(n)).join("") + '</div>').join("") + '</div>' + (b.end ? '<p class="visual-connection">' + esc(b.connection) + '</p>' + node(b.end) : "");
        } else if (b.type === "orientation" && Array.isArray(b.items)) {
            const items = b.items.filter(i => i && typeof i.label === "string" && typeof i.description === "string" && Number.isFinite(i.angle) && Math.abs(i.angle) <= 90);
            if (!items.length) return "";
            body = '<div class="visual-orientations">' + items.map(i => '<figure><svg viewBox="0 0 160 200" role="img" aria-label="' + esc(i.label + ': ' + i.description) + '"><ellipse cx="80" cy="100" rx="65" ry="90" class="visual-uterus"/><line x1="80" y1="5" x2="80" y2="195" class="visual-maternal-axis"/><g transform="rotate(' + i.angle + ' 80 100)"><ellipse cx="80" cy="106" rx="23" ry="37" class="visual-fetal-body"/><circle cx="80" cy="54" r="15" class="visual-fetal-body"/><line x1="80" y1="31" x2="80" y2="153" class="visual-fetal-axis"/></g></svg><figcaption><strong>' + esc(i.label) + '</strong><br>' + esc(i.description) + '</figcaption></figure>').join("") + '</div><p class="visual-axis-legend"><span>Maternal axis (dashed)</span><span>Fetal axis (solid)</span></p>';
        } else if (b.type === "range" && Number.isFinite(b.min) && Number.isFinite(b.max) && Number.isFinite(b.low) && Number.isFinite(b.high) && Number.isFinite(b.value) && b.min < b.low && b.low < b.high && b.high < b.max && b.value >= b.min && b.value <= b.max) {
            const pct = value => (value - b.min) / (b.max - b.min) * 100;
            body = '<div class="visual-range" role="img" aria-label="' + esc(b.description) + '"><div class="visual-range-bar"><span class="visual-range-outer" style="width:' + pct(b.low) + '%"></span><span class="visual-range-normal" style="width:' + (pct(b.high)-pct(b.low)) + '%"></span><span class="visual-range-outer" style="width:' + (100-pct(b.high)) + '%"></span><span class="visual-range-marker" style="left:' + pct(b.value) + '%">' + esc(String(b.value)) + '</span></div><div class="visual-range-labels"><span>' + esc(b.below) + '</span><span>' + esc(b.normal) + '</span><span>' + esc(b.above) + '</span></div></div>';
        } else if (b.type === "traces" && Array.isArray(b.series) && b.series.length === 2 && b.series.every(series => series && typeof series.label === "string" && Array.isArray(series.values) && series.values.length >= 2 && series.values.every(value => Number.isFinite(value) && value >= 0 && value <= 100))) {
            body = '<figure class="visual-traces"><svg viewBox="0 0 400 220" role="img" aria-label="' + esc(b.description) + '">' +
                '<path d="M40 15V185H390 M40 100H390" class="visual-trace-axis"/>' +
                b.series.map((series, index) => {
                    const points = series.values.map((value, i) => (40 + i * 350 / (series.values.length - 1)) + "," + (90 + index * 90 - value * .7)).join(" ");
                    return '<polyline class="visual-trace-line" points="' + points + '"/>';
                }).join("") + '</svg><figcaption>' + b.series.map(series => '<span>' + esc(series.label) + '</span>').join("") +
                '<span>' + esc(b.axisLabel) + '</span></figcaption></figure>';
        } else if (b.type === "acronym" && Array.isArray(b.rows)) {
            const rows = b.rows.filter(r => r && typeof r.label === "string" && typeof r.text === "string");
            if (!rows.length) return "";
            body = '<div class="visual-acronym">' + rows.map(r => `<div class="visual-acronym-row visual-${tone(r.tone)}"><strong>${esc(r.label)}</strong><div><b>${esc(r.text)}</b><div>${esc(r.detail)}</div><div lang="th">${esc(r.translation)}</div></div></div>`).join("") + '</div>';
        } else if (b.type === "table" && Array.isArray(b.headers) && b.headers.length && Array.isArray(b.rows)) {
            body = '<div class="visual-table-wrap"><table><thead><tr>' + b.headers.map(h => '<th scope="col">' + esc(h) + '</th>').join("") + '</tr></thead><tbody>' + b.rows.filter(r => Array.isArray(r) && r.length === b.headers.length).map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join("") + '</tr>').join("") + '</tbody></table></div>';
        } else if (b.type === "callout" && typeof b.text === "string") body = node(b);
        else if (b.type === "list" && Array.isArray(b.items)) body = '<ul>' + b.items.filter(i => typeof i === "string").map(i => '<li>' + esc(i) + '</li>').join("") + '</ul>';
        else if (b.type === "note" && typeof b.text === "string") body = '<p>' + esc(b.text) + '</p>';

        else if (b.type === "image" && typeof b.src === "string") {
            if (!/^images\/[a-zA-Z0-9_-]+\.(webp|png|jpg|jpeg)$/i.test(b.src)) return "";
            body = '<img src="year-5/' + esc(b.src) +
                '" alt="' + esc(b.alt || b.title || "Visual explanation") +
                '" loading="lazy" style="display:block;max-width:100%;height:auto;margin:12px auto;border-radius:8px;">';
        }
        else return "";


        return '<section class="visual-section">' + title + body + (typeof b.caption === "string" ? '<p class="visual-caption">' + esc(b.caption) + '</p>' : '') + '</section>';
    };
    const content = blocks.map(render).join("");
    return content ? '<div class="visual-explanation">' + content + '</div>' : "";
}
