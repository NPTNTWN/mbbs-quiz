// Coordinate the two in-memory practice sessions. Nothing is saved on reload.
let practiceMode = "mcq";
let mcqStage = "start";
let mcqSession = null;
let writtenClock = { elapsed: 0, paused: false };

function loadWrittenBank(path) {
    const script = document.createElement("script");
    script.src = path;
    script.onload = function () {
        if (typeof writtenQuestionBank !== "undefined" && writtenQuestionBank.length) {
            document.getElementById("practice-modes").style.display = "flex";
        }
    };
    script.onerror = function () {
        // The existing MCQ remains usable if the optional bank cannot load.
        console.warn("Could not load Written practice: " + path);
    };
    document.body.appendChild(script);
}

function switchMode(mode) {
    if (mode === practiceMode) return;
    stopTimer();
    if (practiceMode === "mcq") {
        mcqSession = { elapsed: elapsedSeconds, paused: isPaused,
            completion: document.getElementById("quiz-container").innerHTML };
    } else {
        writtenClock = { elapsed: elapsedSeconds, paused: isPaused };
    }
    document.getElementById("pause-overlay").style.display = "none";
    isPaused = false;
    practiceMode = mode;
    ["mcq", "written"].forEach(function (name) {
        const button = document.getElementById("mode-" + name);
        button.classList.toggle("active", name === mode);
        button.setAttribute("aria-pressed", String(name === mode));
    });
    if (mode === "written") {
        elapsedSeconds = writtenClock.elapsed;
        isPaused = writtenClock.paused;
        renderWritten();
        if (writtenStage === "active") restorePracticeTimer();
    } else {
        elapsedSeconds = mcqSession.elapsed;
        isPaused = mcqSession.paused;
        document.getElementById("progress-fill").style.width = "0%";
        if (mcqStage === "start") {
            document.getElementById("timer-row").style.display = "none";
            showStartScreen();
        } else if (mcqStage === "complete") {
            document.getElementById("timer-row").style.display = "none";
            document.getElementById("question-map").style.display = "none";
            document.querySelector(".nav-controls").style.display = "none";
            document.getElementById("stats-tracker").innerText = "Quiz Complete";
            document.getElementById("progress-fill").style.width = "100%";
            document.getElementById("quiz-container").innerHTML = mcqSession.completion;
        } else {
            buildQuestionMap();
            document.getElementById("question-map").style.display = "";
            document.querySelector(".nav-controls").style.display = "";
            document.getElementById("timer-row").style.display = "flex";
            loadQuestion();
            restorePracticeTimer();
        }
    }
}

function restorePracticeTimer() {
    document.getElementById("timer-display").innerText = "⏱ " + formatTime(elapsedSeconds);
    if (isPaused) document.getElementById("pause-overlay").style.display = "flex";
    else startTimer();
}
