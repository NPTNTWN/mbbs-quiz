(() => {
    const panel = document.getElementById("grade-panel");
    const field = id => panel.querySelector("#grade-" + id);
    const storageKey = "mbbsquiz:grade-configurations:v1";
    const finalWeight = field("final-weight");
    const target = field("target");
    const attendance = field("attendance");
    const attendanceName = field("attendance-name");
    const components = field("components");
    const minimumEnabled = field("min-enabled");
    const minimum = field("minimum");
    const savedSubjects = field("subject");
    const subjectName = field("subject-name");
    const add = field("add");
    let nextScoreId = 0;
    let configurations = new Map();

    // Use integer arithmetic on a shared decimal scale so an exact whole mark
    // never acquires a floating-point remainder before rounding upward.
    const places = 340;
    const unit = 10n ** BigInt(places);
    const hundred = 100n * unit;

    function decimal(value) {
        const [significand, exponent = "0"] = value.toLowerCase().split("e");
        const [whole, fraction = ""] = significand.split(".");
        const power = places + Number(exponent) - fraction.length;
        if (power < 0) return decimal(String(Number(value)));
        return BigInt(whole + fraction) * 10n ** BigInt(power);
    }

    function decimalNumber(value) {
        const digits = value.toString().padStart(places + 1, "0");
        return Number(digits.slice(0, -places) + "." + digits.slice(-places));
    }

    function percentage(value) {
        return Number(decimalNumber(value).toFixed(2)) + "%";
    }

    function roundedPercent(numerator, denominator) {
        const cents = (200n * numerator + denominator) / (2n * denominator);
        return Number(cents) / 100 + "%";
    }

    function read(input, enabled = true, positive = false) {
        let value = null;
        if (enabled && input.validity.valid && (!positive || input.valueAsNumber > 0)) {
            const scaled = decimal(input.valueAsNumber === 0 ? "0" : input.value);
            if (scaled >= 0n && scaled <= hundred) value = scaled;
        }
        if (enabled && value === null) {
            input.setAttribute("aria-invalid", "true");
            input.setAttribute("aria-describedby", input === finalScore ? "grade-overall-result" : "grade-detail");
        } else {
            input.removeAttribute("aria-invalid");
            input.removeAttribute("aria-describedby");
        }
        return value;
    }

    function addScore(parent, name, value, id = "grade-score-" + ++nextScoreId) {
        const score = field("score-fields").content.firstElementChild.cloneNode(true);
        const number = score.querySelector(".grade-number");
        const range = score.querySelector(".grade-range");
        number.id = id;
        score.querySelector("label").htmlFor = number.id;
        number.value = value;
        if (number.value !== "") range.value = number.value;
        function label(assessment) {
            number.setAttribute("aria-label", assessment + " estimated score (%)");
            range.setAttribute("aria-label", assessment + " estimated score slider");
        }
        label(name);
        number.addEventListener("input", () => {
            if (number.validity.valid) range.value = number.value;
        });
        range.addEventListener("input", () => { number.value = range.value; });
        parent.append(score);
        return { score, number, range, label };
    }

    const attendanceScore = addScore(attendance, "Attendance", "100");
    const finalScore = addScore(field("overall-score"), "Final exam", "60", "grade-final-score").number;

    const shortcuts = panel.querySelectorAll("[data-weight]");
    const bar = field("bar");
    const legend = field("legend");
    const assessmentColors = ["#9477ac", "#af865a", "#608f9c", "#a86e80", "#82894d"];

    function showWeights(weights, visible) {
        bar.replaceChildren();
        legend.replaceChildren();
        field("distribution").hidden = !visible;
        if (!visible) return;
        weights.forEach(([name, weight, color]) => {
            const segment = document.createElement("span");
            segment.style.flexGrow = decimalNumber(weight);
            segment.style.setProperty("--weight-color", color);
            bar.append(segment);
            const label = document.createElement("li");
            label.style.setProperty("--weight-color", color);
            label.textContent = name + " " + percentage(weight);
            legend.append(label);
        });
    }

    function addComponent({ name = "Lab", weight = "0", score = "100" } = {}, focus = false) {
        const component = field("component-fields").content.firstElementChild.cloneNode(true);
        const nameInput = component.querySelector(".grade-name");
        const weightInput = component.querySelector(".grade-weight");
        const remove = component.querySelector(".grade-remove");
        nameInput.value = name;
        weightInput.value = weight;
        const fields = addScore(component, name, score);
        component.append(remove);
        function label() {
            const name = nameInput.value.trim() || "Assessment";
            fields.label(name);
            weightInput.setAttribute("aria-label", name + " weight (%)");
            remove.setAttribute("aria-label", "Remove " + name);
        }
        label();
        nameInput.addEventListener("input", label);
        remove.addEventListener("click", () => {
            component.remove();
            add.focus();
            refresh();
        });
        components.append(component);
        if (focus) nameInput.focus();
    }

    function refresh() {
        const exam = read(finalWeight, true, true);
        const targetGrade = read(target);
        const threshold = read(minimum, minimumEnabled.checked);
        field("min-row").hidden = !minimumEnabled.checked;
        const attendanceLabel = attendanceName.value.trim() || "Attendance";
        field("attendance-title").textContent = attendanceLabel;
        attendanceScore.label(attendanceLabel);

        let assigned = exam ?? 0n;
        let weightsValid = exam !== null;
        let scoresValid = true;
        let contribution = 0n;
        const extraWeights = [];
        for (const component of components.children) {
            const weight = read(component.querySelector(".grade-weight"));
            const score = read(component.querySelector(".grade-number"));
            const name = component.querySelector(".grade-name").value.trim() || "Assessment";
            extraWeights.push([name, weight, assessmentColors[extraWeights.length % assessmentColors.length]]);
            weightsValid &&= weight !== null;
            scoresValid &&= score !== null;
            assigned += weight ?? 0n;
            contribution += (weight ?? 0n) * (score ?? 0n);
        }
        const attendanceWeight = weightsValid && assigned <= hundred ? hundred - assigned : null;
        showWeights([["Final exam", exam, "var(--accent)"], [attendanceLabel, attendanceWeight, "#658c72"], ...extraWeights],
            attendanceWeight !== null);
        for (const shortcut of shortcuts) {
            shortcut.setAttribute("aria-pressed", String(exam === BigInt(shortcut.dataset.weight) * unit));
        }
        field("attendance-weight").textContent = attendanceWeight === null ? "—" : percentage(attendanceWeight);
        attendanceScore.score.hidden = attendanceWeight === 0n;
        const score = read(attendanceScore.number, attendanceWeight !== 0n);
        if (attendanceWeight > 0n) {
            scoresValid &&= score !== null;
            contribution += attendanceWeight * (score ?? 0n);
        }

        let sharedError = "";
        if (exam === null) sharedError = "Enter a final exam weight above 0% and up to 100%.";
        else if (!weightsValid) sharedError = "Enter each additional weight from 0% to 100%.";
        else if (assigned > hundred) sharedError = "Combined weights must be 100% or less.";
        else if (!scoresValid) sharedError = "Enter each estimated score from 0 to 100.";

        const weightError = field("weight-error");
        weightError.textContent = weightsValid && assigned > hundred ? sharedError : "";
        weightError.hidden = !weightError.textContent;
        let requiredError = sharedError;
        if (!requiredError && targetGrade === null) requiredError = "Enter a target grade from 0% to 100%.";
        if (!requiredError && minimumEnabled.checked && threshold === null) requiredError = "Enter a minimum exam score from 0 to 100.";

        let marks = "—";
        let caption = "";
        let detail = requiredError;
        if (!requiredError) {
            let required = targetGrade * hundred - contribution;
            const floor = (threshold ?? 0n) * exam;
            if (required < floor) required = floor;
            const denominator = exam * unit;
            caption = "To reach " + percentage(targetGrade) + " overall";
            if (required > 100n * denominator) {
                marks = "Target cannot be reached";
                detail = "";
            } else {
                marks = (required + denominator - 1n) / denominator;
                detail = "Calculated requirement: " + roundedPercent(required, denominator);
            }
        }
        field("marks").textContent = marks;
        if (typeof marks === "bigint") {
            const scale = document.createElement("span");
            scale.textContent = " / 100";
            field("marks").append(scale);
        }
        field("caption").textContent = caption;
        field("detail").textContent = detail;

        const overallOpen = field("overall").open;
        const expectedExam = read(finalScore, overallOpen);
        if (overallOpen) {
            const overall = sharedError || (expectedExam === null
                ? "Enter an estimated final exam score from 0 to 100."
                : "Expected overall grade: " + roundedPercent(contribution + expectedExam * exam, hundred * unit));
            field("overall-result").textContent = overall;
        }
        return !requiredError;
    }

    function snapshot() {
        return {
            finalWeight: finalWeight.value,
            attendanceName: attendanceName.value,
            attendanceScore: attendanceScore.number.value,
            target: target.value,
            minimum: minimumEnabled.checked ? minimum.value : null,
            components: Array.from(components.children, component => ({
                name: component.querySelector(".grade-name").value,
                weight: component.querySelector(".grade-weight").value,
                score: component.querySelector(".grade-number").value
            }))
        };
    }

    function load(config) {
        finalWeight.value = config.finalWeight;
        attendanceName.value = config.attendanceName;
        attendanceScore.number.value = config.attendanceScore;
        attendanceScore.range.value = config.attendanceScore;
        target.value = config.target;
        minimumEnabled.checked = config.minimum !== null;
        minimum.value = config.minimum ?? "0";
        components.replaceChildren();
        config.components.forEach(component => addComponent(component));
        refresh();
    }

    function status(message) {
        const output = field("save-status");
        output.hidden = !message;
        output.textContent = message;
    }

    function readConfigurations() {
        const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
        return new Map(saved.filter(([name, config]) => typeof name === "string" && Array.isArray(config?.components)));
    }

    function updateSubjectChoices(selected = "") {
        savedSubjects.replaceChildren(new Option("Choose a subject", ""));
        for (const name of configurations.keys()) savedSubjects.add(new Option(name, name));
        savedSubjects.value = selected;
        showSavedActions();
    }

    function showSavedActions() {
        field("save").hidden = Boolean(savedSubjects.value);
        field("update").hidden = field("delete").hidden = !savedSubjects.value;
        field("update").disabled = field("delete").disabled = !savedSubjects.value;
    }

    function changeSaved(action) {
        const selected = savedSubjects.value;
        const name = subjectName.value.trim();
        if (action !== "delete") {
            if (!name) return status("Enter a subject name.");
            if (!refresh()) return status("Correct the calculator inputs before saving.");
        }
        try {
            const updated = readConfigurations();
            if (action !== "save" && !updated.has(selected)) return status("The selected configuration is no longer saved.");
            if (action !== "delete" && (action === "save" || selected !== name) && updated.has(name)) {
                return status("That subject name is already saved.");
            }
            if (action !== "save") updated.delete(selected);
            if (action !== "delete") updated.set(name, snapshot());
            localStorage.setItem(storageKey, JSON.stringify([...updated]));
            configurations = updated;
            updateSubjectChoices(action === "delete" ? "" : name);
            if (action === "delete") subjectName.value = "";
            status(action === "delete" ? "Configuration deleted." : "Configuration saved.");
        } catch {
            status("Saved configurations are unavailable in this browser.");
        }
    }

    savedSubjects.addEventListener("change", () => {
        const name = savedSubjects.value;
        subjectName.value = name;
        if (name) load(configurations.get(name));
        showSavedActions();
        status("");
    });
    for (const action of ["save", "update", "delete"]) {
        field(action).addEventListener("click", () => changeSaved(action));
    }
    field("saved").addEventListener("toggle", () => {
        if (!field("saved").open) return;
        try {
            configurations = readConfigurations();
            updateSubjectChoices(savedSubjects.value);
        } catch {
            status("Saved configurations are unavailable in this browser.");
        }
    });
    add.addEventListener("click", () => {
        const index = components.childElementCount;
        addComponent({ name: index ? "Other " + index : "Lab" }, true);
        refresh();
    });
    for (const shortcut of shortcuts) {
        shortcut.addEventListener("click", () => {
            finalWeight.value = shortcut.dataset.weight;
            refresh();
        });
    }
    panel.addEventListener("input", refresh);
    panel.addEventListener("focusout", event => {
        const input = event.target;
        if (input.type === "number" && /^-?\d*\.\d+$/.test(input.value)) {
            input.value = input.valueAsNumber === 0 ? "0" : input.value.replace(/0+$/, "").replace(/\.$/, "");
        }
    });
    field("overall").addEventListener("toggle", refresh);
    refresh();
})();
