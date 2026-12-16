// Both the global switch and the subject's switch must be enabled.
// A reference entry can supply inline data or a dataFile in the reference directory.
const referenceConfig = {
    enabled: { analysis: true, lectures: true },
    subjects: {
        "Forensic Medicine": {
            analysis: { enabled: false },
            lectures: { enabled: true, dataFile: "reference/lectures/forensic-medicine.js" },
        },
        "Surgery II": {
            analysis: { enabled: true },
            lectures: { enabled: true },
        },
    },
};
