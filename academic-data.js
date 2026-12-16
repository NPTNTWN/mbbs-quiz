// Provisional semester dates. Confirm before publication. All times are Beijing time.
const neptewneAcademic = {
    enabled: true,
    // Inclusive day limits for numeric countdowns. Tomorrow and Today have separate styling.
    urgency: { enabled: true, blueMaxDays: 7, amberMaxDays: 3 },
    semester: {
        enabled: true, academicYear: "2026–2027", term: "Fall / First Semester",
        start: "2026-09-14", end: "2027-01-17",
        examWeeks: [17, 18]
    },
    cohorts: {
        "2022": { enabled: true, year: 5, semester: 9, exams: [
            { date: "2027-01-04", subject: "Gynecology & Obstetrics", displayName: "Obstetrics & Gynecology", code: "CLIM408648", start: "14:30", end: "16:30", room: "东配楼-101" },
            { date: "2027-01-06", subject: "Surgery II", code: "CLIM408548", start: "14:30", end: "16:30", room: "东配楼-101" },
            { date: "2027-01-11", subject: "Internal Medicine II", code: "CLIM404148", start: "14:30", end: "16:30", room: "东配楼-101" },
            { date: "2027-01-13", subject: "Forensic Medicine", code: "FORM300148", start: "14:30", end: "16:30", room: "东配楼-101", format: "Open Book" },
            { date: "2027-01-14", subject: "Comprehensive Medical Chinese 7", displayName: "CMC 7", code: "LITE306621", start: "14:30", end: "16:30", room: "西配楼-103" },
        ] },
        "2023": { enabled: true, year: 4, semester: 7, exams: [
            { date: "2027-01-04", subject: "Preventive Medicine", code: "PUBH300248", start: "08:30", end: "10:30", room: "综合楼-西阶二 / 综合楼-东阶二" },
            { date: "2027-01-08", subject: "Pharmacology II", code: "BASM302948", start: "08:30", end: "10:30", room: "综合楼-东阶一 / 综合楼-西阶一" },
            { date: "2027-01-12", subject: "Traditional Chinese Medicine", code: "CLIM401148", start: "14:30", end: "16:30", room: "东配楼-101 / 东配楼-104" },
            { date: "2027-01-14", subject: "Comprehensive Medical Chinese 5", displayName: "CMC 5", code: "LITE303921", start: "08:30", end: "10:30", room: "综合楼-东阶三" },
        ] },
        "2024": { enabled: true, year: 3, semester: 5, exams: [
            { date: "2027-01-05", subject: "Microbiology", code: "BASM301148", start: "08:30", end: "10:30", room: "综合楼-东阶一 / 综合楼-东阶二 / 综合楼-西阶一" },
            { date: "2027-01-08", subject: "Molecular Biology", code: "BIOL300348", start: "14:30", end: "16:30", room: "东配楼-101 / 东配楼-104 / 西配楼-101" },
            { date: "2027-01-11", subject: "Physiology", code: "BIOL300448 / BASM306048", start: "08:30", end: "10:30", room: "综合楼-东阶一 / 综合楼-东阶二 / 综合楼-西阶一 / 综合楼-西阶二" },
            { date: "2027-01-13", subject: "Comprehensive Medical Chinese 3", displayName: "CMC 3", code: "LITE303821", start: "14:30", end: "16:30", room: "西配楼-101 / 西配楼-102 / 西配楼-103 / 西配楼-104" },
            { date: "2027-01-15", subject: "Immunology", code: "BASM300448", start: "14:30", end: "16:30", room: "综合楼-东阶一 / 综合楼-东阶二 / 综合楼-西阶一" },
        ] },
    }
};

if (typeof module !== "undefined") module.exports = neptewneAcademic;
