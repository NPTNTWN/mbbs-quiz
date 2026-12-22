
// SUBJECTS: one line per subject. The menu sorts them by credit (highest first).
// "name" must match "subject" in the quiz list below EXACTLY.
// hideCard: true = counted in the total credits, but no card is shown (no past paper).
const subjects = [
  { name: "Internal Medicine II",           credit: 8.0, icon: "🩺" },
  { name: "Surgery II",                     credit: 5.5, icon: "🏥" },
  { name: "Obstetrics & Gynecology",        credit: 5.5, icon: "👶" },
  { name: "Forensic Medicine",              credit: 3.0, icon: "🔎" },
  { name: "Comprehensive Medical Chinese",  credit: 4.0, icon: "📖", hideCard: true },  // <-- put the real credit here
];

// VERSION and AUTHOR: change the version to the date whenever you update the project
const appInfo = { version: "12.12.0" };
// Floating quiz header: 0 = disabled, 1 = auto-hide, 2 = always visible below the original header.
const FLOATING_HEADER_MODE = 1;

// Keep the static asset query in both HTML pages aligned with the release version.
function releaseAsset(path) {
  const url = new URL(path, document.baseURI);
  url.searchParams.set("v", appInfo.version);
  return url.href;
}
function footerText() {
  return "Neptewne · Version " + appInfo.version;
}

// This is the only place you will edit when you add a new quiz
const quizList = [
  { subject: "Internal Medicine II", year: 2016, title: "Int Med II 2016", id: "intmed2016", file: "year-5/intmedmcq2016.js", writtenFile: "year-5/intmedwritten2016.js" },
  { subject: "Internal Medicine II", year: 2017, title: "Int Med II 2017", id: "intmed2017", file: "year-5/intmedmcq2017.js", writtenFile: "year-5/intmedwritten2017.js" },
  { subject: "Internal Medicine II", year: 2018, title: "Int Med II 2018", id: "intmed2018", file: "year-5/intmedmcq2018.js", writtenFile: "year-5/intmedwritten2018.js" },
  { subject: "Internal Medicine II", year: "2020 A", title: "Int Med II 2020 A", id: "intmed2020a", file: "year-5/intmedmcq2020a.js", writtenFile: "year-5/intmedwritten2020a.js", provisionalAnswers: true, scorePreview: true, sourceReferenceKeys: true },
  { subject: "Internal Medicine II", year: "2020 B", title: "Int Med II 2020 B", id: "intmed2020b", file: "year-5/intmedmcq2020b.js", writtenFile: "year-5/intmedwritten2020b.js", provisionalAnswers: true, scorePreview: true, sourceReferenceKeys: true },
  { subject: "Internal Medicine II", year: "2021 A", title: "Int Med II 2021 A", id: "intmed2021a", file: "year-5/intmedmcq2021a.js", writtenFile: "year-5/intmedwritten2021a.js", provisionalAnswers: true, scorePreview: true, sourceReferenceKeys: true },
  { subject: "Internal Medicine II", year: 2020, title: "Int Med II 2020", id: "intmed2020", status: "soon", total: 30 },
  { subject: "Surgery II",           year: 2016, title: "Surgery II 2016", id: "surg2016",   file: "year-5/surgmcq2016.js", writtenFile: "year-5/surgwritten2016.js" },
  { subject: "Surgery II",           year: 2017, title: "Surgery II 2017", id: "surg2017",   file: "year-5/surgmcq2017.js", writtenFile: "year-5/surgwritten2017.js" },
  { subject: "Surgery II",           year: 2018, title: "Surgery II 2018", id: "surg2018",   file: "year-5/surgmcq2018.js", writtenFile: "year-5/surgwritten2018.js" },
  { subject: "Surgery II", year: "2015 B", title: "Surgery II 2015 B", id: "surg2015b", file: "year-5/surgmcq2015b.js", writtenFile: "year-5/surgwritten2015b.js", ungradedPractice: true },
  { subject: "Surgery II", year: "2020 A", title: "Surgery II 2020 A", id: "surg2020a", file: "year-5/surgmcq2020a.js", writtenFile: "year-5/surgwritten2020a.js", ungradedPractice: true },
  { subject: "Surgery II", year: "2021 A", title: "Surgery II 2021 A", id: "surg2021a", file: "year-5/surgmcq2021a.js", writtenFile: "year-5/surgwritten2021a.js", ungradedPractice: true },
  { subject: "Obstetrics & Gynecology", year: 2016, title: "Gyne & Obs 2016", id: "gyob2016", file: "year-5/gyobmcq2016.js", writtenFile: "year-5/gyobwritten2016.js" },
  { subject: "Obstetrics & Gynecology", year: 2017, title: "Gyne & Obs 2017", id: "gyob2017", file: "year-5/gyobmcq2017.js", writtenFile: "year-5/gyobwritten2017.js" },
  { subject: "Obstetrics & Gynecology", year: 2018, title: "Gyne & Obs 2018", id: "gyob2018", file: "year-5/gyobmcq2018.js", writtenFile: "year-5/gyobwritten2018.js" },
  { subject: "Obstetrics & Gynecology", year: "2020 A", title: "Gyne & Obs 2020 A", id: "gyob2020a", file: "year-5/gyobmcq2020a.js", writtenFile: "year-5/gyobwritten2020a.js", provisionalAnswers: true, scorePreview: true },
  { subject: "Obstetrics & Gynecology", year: "2021 A", title: "Gyne & Obs 2021 A", id: "gyob2021a", file: "year-5/gyobmcq2021a.js", writtenFile: "year-5/gyobwritten2021a.js", provisionalAnswers: true, scorePreview: true },
  { subject: "Forensic Medicine", year: 2015, title: "Forensic Med 2015", id: "frsc2015", file: "year-5/frscmcq2015.js", writtenFile: "year-5/frscwritten2015.js", provisionalAnswers: true, total: 30 },
  { subject: "Forensic Medicine", year: 2016, title: "Forensic Med 2016", id: "frsc2016", file: "year-5/frscmcq2016.js", writtenFile: "year-5/frscwritten2016.js", provisionalAnswers: true, total: 30 },
  { subject: "Forensic Medicine", year: 2017, title: "Forensic Med 2017", id: "frsc2017", writtenFile: "year-5/frscwritten2017.js" },
  { subject: "Forensic Medicine", year: 2018, title: "Forensic Med 2018", id: "frsc2018", writtenFile: "year-5/frscwritten2018.js" },
  { subject: "Forensic Medicine", year: "2020 A", title: "Forensic Med 2020 A", id: "frsc2020a", writtenFile: "year-5/frscwritten2020a.js" },
  { subject: "Forensic Medicine", year: "2020 B", title: "Forensic Med 2020 B", id: "frsc2020b", writtenFile: "year-5/frscwritten2020b.js" },
  { subject: "Forensic Medicine", year: 2021, title: "Forensic Med 2021", id: "frsc2021", writtenFile: "year-5/frscwritten2021.js" },
];

const localDevelopment = location.protocol === "file:" ||
  (["http:", "https:"].includes(location.protocol) && ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname));

for (const [subject, bank, years] of [
  ["Immunology", "immuno", ["2022-1", "2022-2"]],
  ["Physiology", "physio", ["2022", "2023"]],
  ["Microbiology", "micro", ["2022", "2023"]],
  ["Molecular Biology", "molbio", ["2019", "2022"]],
]) {
  const reviewed = bank === "micro" || bank === "immuno";
  for (const year of years) quizList.push({
    subject, year, title: subject + " " + year, id: bank + year,
    file: "year-3/" + bank + "mcq" + year + ".js",
    writtenFile: "year-3/" + bank + "written" + year + ".js",
    semester: 5,
    ...(reviewed ? { reviewedStudyAnswers: true, provisionalAnswers: true, scorePreview: true } : { ungradedPractice: true }),
    incompleteWritten: bank === "physio" && year === "2022",
  });
}
for (const year of [2017, 2018, 2019]) {
  quizList.push({
    subject: "Pharmacology II", year, title: "Pharmacology II " + year, id: "pharma" + year,
    file: "year-4/pharmamcq" + year + ".js",
    writtenFile: "year-4/pharmawritten" + year + ".js",
    semester: 7, ungradedPractice: true,
  });
}
for (const [year, designation, sourceCompleteness] of [
  [2016, "B"], [2017, "A"], [2018, "B"], [2019, "A"],
  [2021, "A", { available: 46, total: 56 }],
]) {
  const id = "tcm" + year + designation.toLowerCase();
  quizList.push({
    subject: "Traditional Chinese Medicine", year: year + " " + designation, title: "TCM " + year + " " + designation, id,
    file: "year-4/" + id + "-mcq.js", writtenFile: "year-4/" + id + "-written.js",
    semester: 7, ungradedPractice: true,
    ...(sourceCompleteness && { sourceCompleteness }),
  });
}
for (const year of [2017, 2018, 2019]) {
  const id = "prevent" + year + "a";
  quizList.push({
    subject: "Preventive Medicine", year: year + " A", title: "Preventive Medicine " + year + " A", id,
    file: "year-4/" + id + "-mcq.js", writtenFile: "year-4/" + id + "-written.js",
    semester: 7, reviewedStudyAnswers: true, provisionalAnswers: true, scorePreview: true,
  });
}
function partialPaperNotice(paper) {
  const counts = paper.sourceCompleteness;
  return counts ? `<p class="start-partial">Partial paper · ${counts.available} of ${counts.total} questions available.</p>` : "";
}
const practiceSemesters = [{ semester: 9, year: 5 }, { semester: 7, year: 4 }, { semester: 5, year: 3 }];
function paperSemester(paper) { return paper.semester || 9; }

function visiblePaper(paper) {
  return paper.status !== "preview" || localDevelopment;
}
function canPracticePaper(paper) {
  return !!paper && visiblePaper(paper) && paper.status !== "soon";
}
function paperSubject(paper) {
  if (paper.semester === 7) {
    const course = curriculumCourses.find(c => c.year === 4 && c.semester === 1 && c.englishName === paper.subject);
    const icons = { "Pharmacology II": "💊", "Traditional Chinese Medicine": "☯️", "Preventive Medicine": "💉" };
    return { name: paper.subject, icon: icons[paper.subject] || "📘", credit: course?.credits || 0 };
  }
  if (paper.semester !== 5) return subjects.find(s => s.name === paper.subject);
  const course = curriculumCourses.find(c => c.year === 3 && c.semester === 1 && c.englishName === paper.subject);
  const icons = { Physiology: "🫀", Microbiology: "🦠", Immunology: "🛡️", "Molecular Biology": "🧬" };
  return { name: paper.subject, icon: icons[paper.subject] || "📘", credit: course?.credits || 0 };
}

// For soon [, status: "soon", total: 30 ] 
// For Pregress [, status: "progress", total: 30 ]
function paperModes(paper) {
  return paper.file ? (paper.writtenFile ? "MCQ · Written" : "MCQ") : "Written Practice";
}

// Source options remain intact for indexing, storage and source comparison.
function displayMCQOption(option, question, index) {
  if (question.id === "immuno2022-2-mcq-27" && index === 2) return option.replace("Gliobalstoma", "Glioblastoma");
  if (index !== 0) return option;
  if (question.id === "micro2023-mcq-19") return option.replace("Nasalpharyngeal carcinoma", "Nasopharyngeal carcinoma");
  if (question.id === "micro2023-mcq-20") return option.replace("secretary and serum", "secretory and serum");
  return option;
}

function mcqAnswerIndices(question) {
  return question.answerIndices || (Number.isInteger(question.answerIndex) ? [question.answerIndex] : []);
}

function isMultipleAnswer(question) {
  return !!question.requiredChoices || question.multipleAnswers === true;
}

function validPreviewChoices(choices, question, confirmed) {
  if (!isMultipleAnswer(question) || !Array.isArray(choices)) return false;
  const count = choices.length;
  const fixed = question.requiredChoices;
  return (fixed ? (confirmed ? count === fixed : count <= fixed) : (!confirmed || count > 0)) &&
    new Set(choices).size === count &&
    choices.every(index => Number.isInteger(index) && index >= 0 && index < question.options.length);
}

function validMCQKey(choices, question) {
  return isMultipleAnswer(question) ? validPreviewChoices(choices, question, true)
    : Array.isArray(choices) && choices.length === 1 &&
      Number.isInteger(choices[0]) && choices[0] >= 0 && choices[0] < question.options.length;
}

function validNeptewneKey(question) {
  const choices = mcqAnswerIndices(question);
  return question.answerStatus !== "pending" && validMCQKey(choices, question) ? choices : [];
}

function mcqAnswerLetters(question) {
  return mcqAnswerIndices(question).map(index =>
    question.options[index]?.match(/^\s*([A-Z])[.)]/i)?.[1]?.toUpperCase() ?? String.fromCharCode(65 + index)
  ).join(" + ");
}

function hasMCQExplanation(question) {
  return typeof question.explanation === "string" &&
    question.explanation.replace(/<[^>]*>|&nbsp;|&#160;|&#xa0;/gi, "").trim() !== "";
}

// Shared by Written practice and read-only search previews.
function writtenFigureMarkup(question) {
  return (question.images || []).map((path, index) => {
    if (!/^images\/[a-z0-9_-]+\.(?:png|jpe?g|gif|webp|avif)$/i.test(path)) return "";
    const label = String(question.imageLabels?.[index] || ("Figure " + (index + 1)))
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    return '<figure class="written-figure"><a href="' + path +
      '" target="_blank" rel="noopener"><img class="q-image" src="' + path + '" alt="' + label +
      '"></a><figcaption>' + label + '</figcaption></figure>';
  }).join("");
}
