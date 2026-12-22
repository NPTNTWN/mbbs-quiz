// Both the global switch and the subject's switch must be enabled.
// A reference entry can supply inline data or a dataFile in the reference directory.
const referenceConfig = {
    enabled: { analysis: true, lectures: true },
    subjects: {
        "Internal Medicine II": {
            analysis: { enabled: true, highYieldRanking: true, repeatedQuestions: true,
                dataFile: "reference/analysis/internal-medicine-ii-data.js", projectionFile: "reference/analysis/gyne-obs.js" },
            lectures: { enabled: true, useAnalysisCatalogue: true, dataFile: "reference/lectures/internal-medicine-ii.js" },
        },
        "Obstetrics & Gynecology": {
            analysis: { enabled: true, highYieldRanking: true, repeatedQuestions: true,
                dataFile: "reference/analysis/gyne-obs-data.js", projectionFile: "reference/analysis/gyne-obs.js" },
            lectures: { enabled: true, useAnalysisCatalogue: true, dataFile: "reference/lectures/obstetrics-gynecology.js" },
        },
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
