const mcqScoring = (() => {
    const official = validNeptewneKey;

    function create(mode, paper, bank) {
        const candidates = mode === "personal" ? personalAnswers.scoringKeys(paper, bank) : [];
        const websiteGrading = mode === "personal" || !usesPreviewControls() || paper.scorePreview;
        return { mode, keys: bank.map((question, index) => {
            const id = personalAnswers.scoringIdentity(paper, question, index);
            if (validMCQKey(candidates[index], question)) return { id, source: "personal", choices: candidates[index].slice() };
            const choices = websiteGrading ? official(question) : [];
            return { id, source: choices.length ? "neptewne" : "pending", choices: choices.slice() };
        }) };
    }

    function restore(snapshot, paper, bank, migrated) {
        if (!["neptewne", "personal"].includes(snapshot?.mode) || !Array.isArray(snapshot.keys) ||
            snapshot.keys.length !== bank.length) return null;
        const keys = [];
        for (const [index, question] of bank.entries()) {
            const key = snapshot.keys[index];
            if (!key || typeof key.id !== "string" || !Array.isArray(key.choices) ||
                !["personal", "neptewne", "pending", "invalidated"].includes(key.source) ||
                (key.source === "personal" && snapshot.mode !== "personal")) return null;
            const id = personalAnswers.scoringIdentity(paper, question, index);
            if (key.id !== id) {
                if (!migrated) return null;
                keys.push({ id, source: "invalidated", choices: [] });
                continue;
            }
            const graded = key.source === "personal" || key.source === "neptewne";
            if (graded ? !validMCQKey(key.choices, question) : key.choices.length !== 0) return null;
            keys.push(key);
        }
        const completedResult = snapshot.completedResult;
        if (completedResult !== undefined && (!Number.isInteger(completedResult?.score) ||
            !Number.isInteger(completedResult?.of) || completedResult.score < 0 ||
            completedResult.score > completedResult.of || completedResult.of > bank.length)) return null;
        return completedResult ? { mode: snapshot.mode, keys, completedResult } : { mode: snapshot.mode, keys };
    }

    function apply(bank, snapshot) {
        return bank.map((question, index) => ({ ...question, attemptKey: snapshot?.keys[index] }));
    }

    function savePersonalResult(counts) {
        try {
            localStorage.setItem("mbbsquiz:personal-result:v1:" + chosenQuiz.id, JSON.stringify({
                score: counts.correct, of: counts.gradable, answered: answeredMCQCount(),
                total: activeQuestions.length, time: elapsedSeconds
            }));
        } catch { /* Results remain available for the current attempt. */ }
    }

    function setupSelector(group, paper, bank) {
        const key = "mbbsquiz:scoring-preference:v1:" + paper.id;
        const summary = group.querySelector("output");
        const modes = group.querySelectorAll("input");
        const personal = create("personal", paper, bank);
        const neptewne = create("neptewne", paper, bank);
        let preference;
        try { preference = localStorage.getItem(key); } catch { /* Use the automatic default. */ }
        const mode = ["neptewne", "personal"].includes(preference) ? preference
            : personal.keys.some(key => key.source === "personal") ? "personal" : "neptewne";
        const show = value => {
            const keys = (value === "personal" ? personal : neptewne).keys;
            const count = source => keys.filter(key => key.source === source).length;
            const personalCount = count("personal");
            const pending = count("pending");
            summary.textContent = [
                ...(personalCount ? [personalCount + " personal " + (personalCount === 1 ? "key" : "keys")] : []),
                count("neptewne") + " Neptewne " + (count("neptewne") === 1 ? "key" : "keys"),
                ...(pending ? [pending + " ungraded"] : [])
            ].join(" · ");
        };
        for (const input of modes) {
            input.checked = input.value === mode;
            input.addEventListener("change", () => show(input.value));
            // Clicking the automatic selection also makes it an explicit preference.
            input.addEventListener("click", () => {
                try { localStorage.setItem(key, input.value); } catch { /* Selection still works for this attempt. */ }
            });
        }
        show(mode);
    }

    return { create, restore, apply, official, savePersonalResult, setupSelector };
})();
