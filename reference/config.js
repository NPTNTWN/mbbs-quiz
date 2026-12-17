// Both the global switch and the subject's switch must be enabled.
// A reference entry can supply inline data or a dataFile in the reference directory.
const referenceConfig = {
    enabled: { analysis: true, lectures: true },
    subjects: {
        "Forensic Medicine": {
            analysis: { enabled: true, highYieldRanking: true, rankingFile: "reference/analysis/forensic-medicine.js" },
            lectures: { enabled: true, dataFile: "reference/lectures/forensic-medicine.js" },
        },
        "Surgery II": {
            analysis: { enabled: true, highYieldRanking: true, repeatedQuestions: true, repeatsFile: "reference/analysis/surgery-ii-repeats.js" },
            lectures: { enabled: true, dataFile: "reference/lectures/surgery-ii.js" },
        },
    },
};
