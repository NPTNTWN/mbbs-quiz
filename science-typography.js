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
const scientificNotation = new Map([
    ["Na+", "Na⁺"], ["K+", "K⁺"], ["H+", "H⁺"], ["Cl-", "Cl⁻"],
    ["Ca2+", "Ca²⁺"], ["Mg2+", "Mg²⁺"], ["CO2", "CO₂"], ["O2", "O₂"],
    ["MgCl2", "MgCl₂"], ["CaCl2", "CaCl₂"], ["FeCl3", "FeCl₃"],
    ["HCO3-", "HCO₃⁻"],
]);
const scientificAliases = new Map([...scientificNotation].flatMap(([plain, formatted]) =>
    [[plain.toLowerCase(), plain], [formatted.toLowerCase(), plain]]));
const scientificToken = /\b(?:Na\+|K\+|H\+|Cl-(?![\w−-])|Ca2\+|Mg2\+|CO2|O2|MgCl2|CaCl2|FeCl3|HCO3-(?![\w−-]))(?![\w+⁺⁻₀-₉])/g;

// The reviewed exponents follow a numeric count and use the source unit /L.
const scientificPower = /(?<=\d[ \t])[x×][ \t]*10\^(9|12)(?=\/L\b)/g;
const superscriptPower = { 9: "⁹", 12: "¹²" };

function hasScientificPilot(paper, question) {
    if (question.id === paper.id + "-case-2") return ["intmed2020", "gyob2018"].includes(paper.id);
    const number = question.id
        ? question.id.startsWith(paper.id + "-mcq-") && Number(question.id.split("-").at(-1))
        : Number(/^\s*(\d+)\s*[.)]/.exec(question.question)?.[1]);
    return scientificPilot[paper.id]?.includes(number) === true;
}

function formatScientificText(text, paper, question) {
    if (typeof text !== "string" || !hasScientificPilot(paper, question)) return text;
    // Leave existing superscript/subscript markup, tag attributes and entities intact.
    return text.replace(/<(sup|sub)\b[^>]*>[\s\S]*?<\/\1\s*>|<[^>]*>|&(?:#\d+|#x[\da-f]+|[a-z][\w]*);|[^<&]+/gi,
        part => /^[<&]/.test(part) ? part : part.replace(scientificToken, token => scientificNotation.get(token))
            .replace(scientificPower, (_, power) => "× 10" + superscriptPower[power]));
}

function scientificSearchTokens(text) {
    return new Set([
        ...(text.match(scientificToken) || []),
        ...Array.from(text.matchAll(scientificPower), match => "10^" + match[1] + "/l"),
    ]);
}

function normalizeScientificQuery(text) {
    return text.replace(/(?<![\w.])(?:[x×]\s+)?10(?:\^(9|12)|(⁹|¹²))\/l\b/g,
        (_, power, unicode) => "10^" + (power || (unicode === "⁹" ? 9 : 12)) + "/l");
}

function matchesScientificTerm(tokens, term) {
    return tokens?.has(scientificAliases.get(term) ?? term) === true;
}
