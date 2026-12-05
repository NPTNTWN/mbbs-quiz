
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
const appInfo = { author: "Tawan22", version: "12.0.0" };
// Keep the static asset query in both HTML pages aligned with the release version.
function releaseAsset(path) {
  const url = new URL(path, document.baseURI);
  url.searchParams.set("v", appInfo.version);
  return url.href;
}
function footerText() {
  return "Made by " + appInfo.author + " · Version " + appInfo.version;
}

// This is the only place you will edit when you add a new quiz
const quizList = [
  { subject: "Internal Medicine II", year: 2016, title: "Int Med II 2016", id: "intmed2016", file: "year-5/intmedmcq2016.js", writtenFile: "year-5/intmedwritten2016.js" },
  { subject: "Internal Medicine II", year: 2017, title: "Int Med II 2017", id: "intmed2017", file: "year-5/intmedmcq2017.js", writtenFile: "year-5/intmedwritten2017.js" },
  { subject: "Internal Medicine II", year: 2018, title: "Int Med II 2018", id: "intmed2018", file: "year-5/intmedmcq2018.js", writtenFile: "year-5/intmedwritten2018.js" },
  { subject: "Internal Medicine II", year: 2020, title: "Int Med II 2020", id: "intmed2020", file: "year-5/intmedmcq2020.js", writtenFile: "year-5/intmedwritten2020.js", status: "soon", total: 30 },
  { subject: "Surgery II",           year: 2016, title: "Surgery II 2016", id: "surg2016",   file: "year-5/surgmcq2016.js", writtenFile: "year-5/surgwritten2016.js" },
  { subject: "Surgery II",           year: 2017, title: "Surgery II 2017", id: "surg2017",   file: "year-5/surgmcq2017.js", writtenFile: "year-5/surgwritten2017.js" },
  { subject: "Surgery II",           year: 2018, title: "Surgery II 2018", id: "surg2018",   file: "year-5/surgmcq2018.js", writtenFile: "year-5/surgwritten2018.js" },
  { subject: "Obstetrics & Gynecology", year: 2016, title: "Gyne & Obs 2016", id: "gyob2016", file: "year-5/gyobmcq2016.js", writtenFile: "year-5/gyobwritten2016.js" },
  { subject: "Obstetrics & Gynecology", year: 2017, title: "Gyne & Obs 2017", id: "gyob2017", file: "year-5/gyobmcq2017.js", writtenFile: "year-5/gyobwritten2017.js" },
  { subject: "Obstetrics & Gynecology", year: 2018, title: "Gyne & Obs 2018", id: "gyob2018", file: "year-5/gyobmcq2018.js", writtenFile: "year-5/gyobwritten2018.js" },
  { subject: "Forensic Medicine", year: 2015, title: "Forensic Med 2015", id: "frsc2015", file: "year-5/frscmcq2015.js", writtenFile: "year-5/frscwritten2015.js", provisionalAnswers: true, total: 30 },
  { subject: "Forensic Medicine", year: 2016, title: "Forensic Med 2016", id: "frsc2016", file: "year-5/frscmcq2016.js", writtenFile: "year-5/frscwritten2016.js", provisionalAnswers: true, total: 30 },
  { subject: "Forensic Medicine", year: 2017, title: "Forensic Med 2017", id: "frsc2017", writtenFile: "year-5/frscwritten2017.js" },
  { subject: "Forensic Medicine", year: 2018, title: "Forensic Med 2018", id: "frsc2018", writtenFile: "year-5/frscwritten2018.js" },
  { subject: "Forensic Medicine", year: 2021, title: "Forensic Med 2021", id: "frsc2021", writtenFile: "year-5/frscwritten2021.js" },
];

// For soon [, status: "soon", total: 30 ] 
// For Pregress [, status: "progress", total: 30 ]
function paperModes(paper) {
  return paper.file ? (paper.writtenFile ? "MCQ · Written" : "MCQ") : "Written Practice";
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
