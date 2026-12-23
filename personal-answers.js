const personalAnswers = (() => {
    const storageKey = "mbbsquiz:personal-answers:v1";
    const pencil = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 5 4 4M4 20l4-1 12-12-3-3L5 16z"/></svg>';
    let notificationTimer;
    const notification = node("div", "", "bookmark-undo personal-toast");
    notification.setAttribute("role", "status");

    function notify(message) {
        const parent = document.querySelector("#question-search[open]") ?? document.body;
        if (!notification.isConnected || notification.parentElement !== parent) parent.append(notification);
        notification.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg>';
        notification.append(node("span", message));
        clearTimeout(notificationTimer);
        notificationTimer = setTimeout(() => notification.remove(), 2400);
    }

    function node(tag, text, className) {
        const element = document.createElement(tag);
        if (text) element.textContent = text;
        if (className) element.className = className;
        return element;
    }

    function button(text, action, className = "nav-btn") {
        const control = node("button", text, className);
        control.type = "button";
        control.addEventListener("click", action);
        return control;
    }

    function read() {
        try {
            const entries = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
            return Array.isArray(entries) ? entries.filter(record =>
                record && typeof record.text === "string" && Array.isArray(record.choices)) : null;
        } catch {
            return null;
        }
    }

    function write(entries) {
        try {
            localStorage.setItem(storageKey, JSON.stringify(entries));
            return true;
        } catch {
            return false;
        }
    }

    const shape = item => [savedQuestions.questionId(item), item.question, item.caseText,
        item.options, item.requiredChoices, item.multipleAnswers, item.images, item.imageLabels,
        item.number, item.section, item.type, item.marks];

    function compatibleShape(paper, question) {
        const current = shape(question);
        const reviewed = {
            "surg2021a-mcq-26": "bf45683a:748",
            "surg2021a-mcq-27": "5080f2aa:749",
            "surg2021a-mcq-28": "bf71f54:829",
            "surg2020a-case-2": "781d5b83:509"
        };
        if (!reviewed[question.id]) return current;
        const serialized = JSON.stringify(current);
        let hash = 2166136261;
        for (let i = 0; i < serialized.length; i++) hash = Math.imul(hash ^ serialized.charCodeAt(i), 16777619);
        if ((hash >>> 0).toString(16) + ":" + serialized.length !== reviewed[question.id]) return current;
        if (paper.id === "surg2021a" && question.id.startsWith("surg2021a-mcq-")) {
            current[2] = current[2].replace(" The X-ray film is shown below.",
                " [Accompanied by Lumbar Spine X-Ray / CT images] [Referenced lumbar X-ray / CT images are absent from the supplied DOCX.]");
            current[6] = undefined;
        } else if (paper.id === "surg2020a" && question.id === "surg2020a-case-2") {
            current[2] = current[2].replace("The patient goes to the emergency department for an X-ray. The result is shown in the figure.",
                "The patient goes to the emergency department for an X-ray (showing a fracture of the surgical neck of the right humerus / shoulder joint dislocation).");
            current[6] = undefined;
            current[7] = undefined;
        }
        return current;
    }

    function identity({ paper, mode, question, index, part }) {
        return {
            bank: JSON.stringify([paper.id, mode]),
            slot: JSON.stringify([index, part ? question.subquestions.indexOf(part) : null]),
            bookmark: JSON.stringify([savedQuestions.questionId(question), part ? savedQuestions.questionId(part) : null]),
            fingerprint: JSON.stringify([compatibleShape(paper, question), question.subquestions?.map(shape), part && shape(part)])
        };
    }

    function scoringIdentity(paper, question, index) {
        const { slot, bookmark, fingerprint } = identity({ paper, question, index, mode: "mcq" });
        return JSON.stringify([slot, bookmark, fingerprint]);
    }

    function scoringKeys(paper, bank) {
        const entries = read() ?? [];
        return bank.map((question, index) => {
            const id = identity({ paper, question, index, mode: "mcq" });
            return entries.find(record => matches(record, id))?.choices;
        });
    }

    function matches(record, id) {
        return record.bank === id.bank && record.slot === id.slot &&
            record.bookmark === id.bookmark && record.fingerprint === id.fingerprint;
    }

    const letters = choices => choices.map(index => String.fromCharCode(65 + index)).join(", ");
    const answerText = answer => (Array.isArray(answer) ? answer.join("\n") : String(answer ?? "")).trim();

    function optionText(value) {
        const template = node("template");
        template.innerHTML = String(value).replace(/<br\s*\/?\s*>/gi, " ");
        return template.content.textContent;
    }

    function editor(opener, context, id, refresh, fallback) {
        const entries = read();
        const current = entries?.find(record => matches(record, id));
        const outdated = entries?.find(record => record.bank === id.bank &&
            (record.slot === id.slot || record.bookmark === id.bookmark) && !matches(record, id));
        const { mode, question, part } = context;
        const mcq = mode === "mcq";
        const shared = answerText((part ?? question).answer);
        const dialog = node("dialog", "", "search-dialog personal-editor " + (mcq ? "personal-editor-mcq" : "personal-editor-written"));
        const heading = node("h2", "My Answer");
        heading.id = "personal-editor-title";
        dialog.setAttribute("aria-labelledby", heading.id);
        const form = node("form");
        form.method = "dialog";
        form.append(heading);
        const status = node("p", "", "personal-status");
        status.setAttribute("role", "status");
        let getChoices = () => [];
        let explicitlyClearedKey = false;

        if (mcq) {
            const official = validNeptewneKey(question);
            form.append(node("p", official.length ? "Neptewne key: " + letters(official) : "Neptewne key pending", "search-meta"));
            form.append(node("p", "Key changes apply to future attempts.", "search-meta"));
            const options = question.options ?? [];
            const multi = isMultipleAnswer(question);
            if (question.requiredChoices) form.append(node("p", "Select " + question.requiredChoices + " options for a personal key.", "search-meta"));
            const selected = new Set(current?.choices ?? []);
            const group = node("div", "", "personal-letters");
            group.setAttribute("role", "group");
            group.setAttribute("aria-label", "My answer options");
            const preview = node("div", "", "personal-option-preview");
            preview.setAttribute("aria-live", "polite");
            const controls = options.map((option, index) => button(letters([index]), () => {
                explicitlyClearedKey = false;
                if (!multi) selected.clear();
                if (selected.has(index)) selected.delete(index);
                else selected.add(index);
                renderChoices();
            }));
            function renderChoices() {
                controls.forEach((control, index) => control.setAttribute("aria-pressed", String(selected.has(index))));
                preview.replaceChildren(...getChoices().map(index => {
                    const full = optionText(options[index]).replace(/^\s*[A-Z][.)]\s*/i, "");
                    return node("p", letters([index]) + ". " + full);
                }));
            }
            getChoices = () => [...selected].sort((a, b) => a - b);
            group.append(...controls);
            form.append(group, preview, button(official.length ? "Use Neptewne Key" : "Clear personal key", () => {
                explicitlyClearedKey = true;
                selected.clear();
                renderChoices();
            }, "nav-btn personal-clear"));
            renderChoices();
        }
        const label = node("label", mcq ? "My explanation (optional)" : "My written answer");
        const text = node("textarea");
        text.rows = 5;
        text.value = current?.text ?? "";
        label.append(text);
        form.append(label);
        if (!mcq && shared) {
            const copy = button("Copy Neptewne Answer", () => {
                if (text.value.trim() && copy.textContent === "Copy Neptewne Answer") {
                    copy.textContent = "Replace draft with Neptewne Answer";
                    return;
                }
                text.value = shared;
                copy.textContent = "Copy Neptewne Answer";
                text.focus();
            });
            text.addEventListener("input", () => { copy.textContent = "Copy Neptewne Answer"; });
            form.append(copy);
        }
        if (outdated) {
            const review = node("details", "", "personal-previous");
            review.append(node("summary", "Outdated personal answer"),
                node("p", "The question or its position changed. Review the previous answer before reusing it."),
                node("p", outdated.choices.length ? "Previous key: " + letters(outdated.choices) : ""),
                node("p", outdated.text, "personal-text"));
            form.append(review);
        }

        const actions = node("div", "", "personal-actions");
        const primaryActions = node("div", "", "personal-primary-actions");
        const save = node("button", "Save", "nav-btn search-primary");
        save.type = "submit";
        primaryActions.append(save, button("Cancel", () => dialog.close()));
        actions.append(primaryActions);
        const writeChange = record => {
            const latest = read();
            if (!latest) {
                status.textContent = "Personal answers are unavailable in this browser.";
                return;
            }
            if (JSON.stringify(latest.find(existing => matches(existing, id))) !== JSON.stringify(current)) {
                status.textContent = "This answer changed elsewhere. Reopen the editor to review it.";
                return;
            }
            const next = latest.filter(existing => !matches(existing, id));
            if (record) next.push(record);
            if (!write(next)) {
                status.textContent = "Your changes could not be saved.";
                return;
            }
            refresh();
            dialog.close();
            notify(record ? "Personal answer saved." : "Personal answer reset.");
        };
        if (current) {
            const reset = button("Reset Personal Changes", () => {
                if (reset.dataset.confirm) writeChange(null);
                else {
                    reset.dataset.confirm = "true";
                    reset.textContent = "Confirm reset";
                    status.textContent = "Confirm to remove your personal answer.";
                }
            }, "nav-btn personal-reset");
            actions.append(reset);
        }
        actions.append(status);
        const body = node("div", "", "personal-editor-body");
        body.append(...form.children);
        form.append(body, actions);
        form.addEventListener("submit", event => {
            event.preventDefault();
            const choices = getChoices();
            const answer = text.value.trim();
            if (mcq && choices.length && !validMCQKey(choices, question)) {
                status.textContent = question.requiredChoices
                    ? "Select exactly " + question.requiredChoices + " options or clear the personal key."
                    : "Select a valid personal key.";
                return;
            }
            if (!answer && !choices.length) {
                if (explicitlyClearedKey && current?.choices.length && !current.text) {
                    writeChange(null);
                    return;
                }
                status.textContent = current ? "Use Reset Personal Changes to remove this answer." : "Enter a personal answer or explanation.";
                return;
            }
            writeChange({ ...id, choices, text: answer });
        });
        if (!entries) {
            status.textContent = "Personal answers are unavailable in this browser.";
            save.disabled = true;
        }
        dialog.append(form);
        document.body.append(dialog);
        const viewport = window.visualViewport;
        const fitViewport = () => {
            dialog.style.setProperty("--personal-viewport-height", viewport.height + "px");
            dialog.style.setProperty("--personal-viewport-top", viewport.offsetTop + "px");
            dialog.style.setProperty("--personal-viewport-width", viewport.width + "px");
            dialog.style.setProperty("--personal-viewport-left", viewport.offsetLeft + "px");
        };
        if (viewport) {
            fitViewport();
            viewport.addEventListener("resize", fitViewport);
            viewport.addEventListener("scroll", fitViewport);
        }
        dialog.addEventListener("close", () => {
            viewport?.removeEventListener("resize", fitViewport);
            viewport?.removeEventListener("scroll", fitViewport);
            dialog.remove();
            (opener.isConnected && !opener.hidden ? opener : fallback)?.focus();
        }, { once: true });
        dialog.showModal();
        (form.querySelector('.personal-letters [aria-pressed="true"], .personal-letters button') ?? text).focus();
    }

    function attach(row, context, shared, disclosure, actions) {
        if (!row || !shared) return;
        const id = identity(context);
        const mcq = context.mode === "mcq";
        const official = mcq ? validNeptewneKey(context.question) : [];
        const hasShared = mcq ? official.length > 0 || shared.children.length > 0
            : !!answerText((context.part ?? context.question).answer) || shared.childElementCount > 1;
        const area = node("div", "", "personal-answer-area");
        const status = node("span", "", "personal-status");
        status.setAttribute("role", "status");
        const editLabel = context.part ? "Edit personal answer for part " + context.part.number : "Edit personal answer";
        shared.classList.add("personal-shared");
        const edit = button("", () => editor(edit, context, id, refresh),
            actions ? "nav-btn personal-edit" : "nav-btn bookmark-button personal-edit");
        if (!actions) edit.innerHTML = pencil;
        edit.setAttribute("aria-label", editLabel);
        edit.title = editLabel;
        row.classList.add("personal-controls");
        if (actions) actions.replaceChildren(edit);
        else row.insertBefore(edit, row.querySelector(".bookmark-status"));
        shared.before(area);
        area.append(status);
        const content = node("div");
        area.prepend(content);
        const comparison = node("details", "", "personal-comparison");
        comparison.append(node("summary", mcq && actions && !official.length ? "Neptewne rationale" : "Neptewne Answer"));
        const hasAnswerHeading = !!shared.querySelector(".mcq-answer-heading");
        if (official.length && !hasAnswerHeading) comparison.append(node("p", "Neptewne key: " + letters(official)));

        function refresh() {
            const records = read();
            const current = records?.find(record => matches(record, id));
            const outdated = records?.some(record => record.bank === id.bank &&
                (record.slot === id.slot || record.bookmark === id.bookmark) && !matches(record, id));
            content.replaceChildren();
            if (current) {
                const block = node("div", "", "written-answer answer-model personal-answer");
                block.append(node("strong", mcq && !current.choices.length ? "My Explanation" : "My Answer"));
                if (current.choices.length) {
                    block.append(node("p", "My key: " + letters(current.choices)));
                }
                if (current.text) block.append(node("p", current.text, "personal-text"));
                content.append(block);
                if (hasShared) {
                    comparison.append(shared);
                    content.append(comparison);
                } else area.after(shared);
                shared.hidden = !hasShared;
            } else {
                area.after(shared);
                shared.hidden = false;
                if (!hasShared && !actions && !context.caseNotes) content.append(button(mcq ? "Add personal answer" : "Add Answer",
                    event => editor(event.currentTarget, context, id, refresh, edit)));
            }
            const grading = context.grading;
            const sameKey = choices => grading.choices.length === choices.length &&
                grading.choices.every(index => choices.includes(index));
            const repeatsHeading = grading?.source === "neptewne" && !current && hasAnswerHeading && sameKey(official);
            const repeatsPersonal = grading?.source === "personal" && current?.choices.length &&
                sameKey(current.choices) && (!official.length || sameKey(official));
            if (grading && (!actions || grading.choices.length || grading.source === "invalidated") &&
                !repeatsHeading && !repeatsPersonal) {
                const source = grading.source === "personal" ? "Personal" : "Neptewne";
                const label = grading.choices.length
                    ? "Grading key (" + source + "): " + letters(grading.choices)
                    : grading.source === "invalidated" ? "Grading key needs review after a question update." : "No grading key for this attempt.";
                content.append(node("p", label, "search-meta"));
            }
            if (outdated) content.append(node("p", "Outdated personal answer · open the editor to review.", "search-meta"));
            edit.classList.toggle("has-personal-answer", !!current);
            const label = actions ? current ? "Edit personal answer" : "Add personal answer"
                : current ? editLabel + " (saved)" : editLabel;
            if (actions) edit.textContent = edit.title = label;
            edit.setAttribute("aria-label", label);
        }
        if (disclosure) {
            const sync = () => { edit.hidden = !disclosure.open; };
            disclosure.addEventListener("toggle", sync);
            sync();
        }
        refresh();
    }

    return { attach, scoringIdentity, scoringKeys };
})();
