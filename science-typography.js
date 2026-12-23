// Display-only exceptions for the reviewed scientific notation.
const scientificPilot = {
    physio2022: [4, 5, 8, 12, 21, 31],
    physio2023: [5, 10, 12, 17, 19, 21, 27, 31],
    molbio2019: [39],
    molbio2022: [20],
    intmed2016: [21, 22, 23, 24],
    intmed2017: [11, 12, 16, 21, 22, 23, 24, 25, 27],
    intmed2020: [13, 15, 17],
    surg2016: [16, 40],
};
// Items reviewed for the 12.2.1 display-only corrections.
const scientificAuditItems = {
    pharma2017: [11],
    pharma2018: [21, 39],
    gyob2016: [11, 15, "gyob2016-case-1"],
    gyob2017: [1, 7, 8, 16, 19, "gyob2017-case-1", "gyob2017-case-2"],
    gyob2018: [9, "gyob2018-case-1"],
    frsc2018: ["frsc2018-case-1"],
    frsc2021: ["frsc2021-case-1"],
    intmed2016: [11, 14, 15, 16, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, "intmed2016-case-1", "intmed2016-case-2"],
    intmed2017: [1, 6, 11, 12, 13, 14, 16, 17, 18, 21, 22, 23, 24, 25, 26, 27, "intmed2017-case-1", "intmed2017-case-2"],
    intmed2018: [11, 13, 15, 19, 21, 23, 25, 26, 27, "intmed2018-case-1", "intmed2018-case-2"],
    intmed2020: [15, 17, "intmed2020-case-2"],
    surg2016: [14, 17, 19, 26, 27, 28, 29, 35, 36, 37, 38, 39, 40],
    surg2017: [13, 17, 20, 31, 32, 33, 34],
    surg2018: [9, 11, 13, 20, 25, 29, 30, 31, 35, 36, 37, 38, 39, 40, "surg2018-long-2"],
    surg2021a: [34, 35, 36],
};

const scientificNotation = new Map([
    ["Na+", "Na⁺"], ["K+", "K⁺"], ["H+", "H⁺"], ["Cl-", "Cl⁻"],
    ["Ca2+", "Ca²⁺"], ["Mg2+", "Mg²⁺"], ["CO2", "CO₂"], ["O2", "O₂"],
    ["MgCl2", "MgCl₂"], ["CaCl2", "CaCl₂"], ["FeCl3", "FeCl₃"],
    ["HCO3-", "HCO₃⁻"], ["2Cl-", "2Cl⁻"], ["PaO2", "PaO₂"], ["PaCO2", "PaCO₂"],
]);
const scientificAliases = new Map([...scientificNotation].flatMap(([plain, formatted]) =>
    [[plain.toLowerCase(), plain], [formatted.toLowerCase(), plain]]));
const scientificToken = /\b(?:Na\+|K\+|H\+|(?:2)?Cl-(?![\w−-])|Ca2\+|Mg2\+|CO2|O2|MgCl2|CaCl2|FeCl3|PaO2|PaCO2|HCO3-(?![\w−-]))(?![\w+⁺⁻₀-₉])/g;

// The reviewed exponents follow a numeric count and use the source unit /L.
const scientificPower = /(?<=\d[ \t])[x×][ \t]*10\^(9|12)(?=\/L\b)/g;
const superscriptPower = { 9: "⁹", 12: "¹²" };
const auditedCount = /(?<=\d[ \t])[x×][ \t]*10(?:\^?(9|12)|(⁹|¹²))(?=\/L\b)/g;
const attachedUnit = /(?<=\d)(mmHg|mmol\/L|kPa|kg|g\/L|U\/L|mg|mL|ml|cm|mm(?:\/h)?|bpm|fl|fL|pg)\b/g;
const auditedUnit = /(?<=\d[ \t])(?:ug\/L|umol\/L|um3|kg\/m\^2|ml|fl)\b/g;
const unitSymbols = { "ug/L": "μg/L", "umol/L": "μmol/L", um3: "μm³", "kg/m^2": "kg/m²", ml: "mL", fl: "fL" };
const dimensionMultiply = /(?<=\d (?:cm|mm)) x (?=\d+(?:\.\d+)? (?:cm|mm)\b)/g;

function scientificItemKey(paper, question) {
    if (question.id) return question.id.startsWith(paper.id + "-mcq-")
        ? Number(question.id.split("-").at(-1)) : question.id;
    return Number(/^\s*(\d+)\s*[.)]/.exec(question.question)?.[1]);
}

function hasScientificPilot(paper, question) {
    if (question.id === paper.id + "-case-2" && ["intmed2020", "gyob2018"].includes(paper.id)) return true;
    const item = scientificItemKey(paper, question);
    return scientificPilot[paper.id]?.includes(item) === true ||
        scientificAuditItems[paper.id]?.includes(item) === true;
}

function formatScientificText(text, paper, question) {
    if (typeof text !== "string" || !hasScientificPilot(paper, question)) return text;
    const audited = scientificAuditItems[paper.id]?.includes(scientificItemKey(paper, question));
    // Leave existing superscript/subscript markup, tag attributes and entities intact.
    return text.replace(/<(sup|sub)\b[^>]*>[\s\S]*?<\/\1\s*>|<[^>]*>|&(?:#\d+|#x[\da-f]+|[a-z][\w]*);|[^<&]+/gi,
        (part, tag, offset, original) => {
            if (tag || /^[<&]/.test(part)) return part;
            let display = part.replace(scientificToken, token => scientificNotation.get(token))
                .replace(scientificPower, (_, power) => "× 10" + superscriptPower[power]);
            if (!audited) return display;
            // A text segment can end just before an existing exponent tag.
            if (/^<sup>(?:9|12)<\/sup>\/L\b/.test(original.slice(offset + part.length))) {
                display = display.replace(/(?<=\d[ \t])x(?=[ \t]*10$)/, "×");
            }
            return display.replace(auditedCount, (_, power, unicode) => "× 10" + (unicode || superscriptPower[power]))
                .replace(attachedUnit, " $1")
                .replace(auditedUnit, unit => unitSymbols[unit])
                .replace(dimensionMultiply, " × ");
        });
}

function scientificSearchTokens(text) {
    return new Set([
        ...(text.match(scientificToken) || []),
        ...Array.from(text.matchAll(auditedCount), match => "10^" + (match[1] || (match[2] === "⁹" ? 9 : 12)) + "/l"),
    ]);
}

function normalizeScientificQuery(text) {
    return text.replace(/(?<![\w.])(?:[x×]\s+)?10(?:\^?(9|12)|(⁹|¹²))\/l\b/g,
        (_, power, unicode) => "10^" + (power || (unicode === "⁹" ? 9 : 12)) + "/l");
}

function matchesScientificTerm(tokens, term) {
    return tokens?.has(scientificAliases.get(term) ?? term) === true;
}
