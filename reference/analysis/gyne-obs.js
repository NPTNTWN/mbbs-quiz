// Project the reviewed mappings without inferring topics or repeat membership.
document.currentScript.referenceData = function projectMappedAnalysis(data) {
    const subject = { "Gynecology & Obstetrics": "Obstetrics & Gynecology", "Internal Medicine II": "Internal Medicine II" }[data?.subject];
    if (data?.schemaVersion !== 1 || !subject) return null;
    const internalMedicine = subject === "Internal Medicine II";
    const { catalogue, papers, questionMappings, repeatGroups, rules } = data;
    const lectures = new Map(catalogue.lectures.map(lecture => [lecture.id, lecture]));
    const paperIds = new Set(papers.map(paper => paper.paperId));
    const groups = new Map();
    const groupIds = new Set();
    for (const group of catalogue.analysisGroups) {
        if (groupIds.has(group.id)) return null;
        groupIds.add(group.id);
        // Catalogue edits can leave an allocation awaiting review. Keep its marks as unmatched.
        if (group.lectureIds.length && group.lectureIds.every(id => lectures.has(id))) groups.set(group.id, group);
    }

    const modes = { Overall: null, MCQ: "mcq", Written: "written" };
    const items = new Map();
    for (const question of questionMappings) {
        if (items.has(question.exportId) || !paperIds.has(question.paperId) ||
            !["mcq", "written"].includes(question.type) ||
            !Number.isFinite(question.analysisMarks) || question.analysisMarks < 0) return null;
        items.set(question.exportId, question);
    }
    const stats = {};
    for (const [label, type] of Object.entries(modes)) {
        const scored = questionMappings.filter(question => !type || question.type === type);
        const totalMarks = scored.reduce((total, question) => total + question.analysisMarks, 0);
        const rows = new Map([...groups.values()].map(group => [group.id, {
            groupId: group.id, title: group.title, marks: 0, weightedItemCount: 0,
            distinctItemCount: 0, papers: new Set(), explicitSourceMarks: 0, nonExplicitSourceMarks: 0
        }]));
        let unmatchedMarks = 0, unmatchedItems = 0;
        for (const question of scored) {
            let mappedMarks = 0, hasUnmatched = false;
            const seen = new Set();
            for (const allocation of question.allocation) {
                const { groupId, marks, weight } = allocation;
                if (!Number.isFinite(marks) || marks < 0 || !Number.isFinite(weight) || weight < 0 ||
                    seen.has(groupId)) return null;
                seen.add(groupId);
                const row = rows.get(groupId);
                if (!row) {
                    hasUnmatched = true;
                    continue;
                }
                mappedMarks += marks;
                row.marks += marks;
                row.weightedItemCount += weight;
                row.distinctItemCount++;
                row.papers.add(question.paperId);
                row[question.marksSource === "explicit" ? "explicitSourceMarks" : "nonExplicitSourceMarks"] += marks;
            }
            const unallocated = question.analysisMarks - mappedMarks;
            if (unallocated < -1e-8) return null;
            if (unallocated > 1e-8) unmatchedMarks += unallocated;
            if (hasUnmatched || unallocated > 1e-8 || !seen.size) unmatchedItems++;
        }
        const groupStats = [...rows.values()].map(row => ({
            ...row,
            percentage: totalMarks ? Number((100 * row.marks / totalMarks).toFixed(4)) : 0,
            papers: [...row.papers].sort()
        })).sort((a, b) => b.marks - a.marks || a.groupId.localeCompare(b.groupId, "en"));
        stats[label] = { totalMarks, totalScoredItems: scored.length, groups: groupStats, unmatchedMarks, unmatchedItems };
    }

    const projectedGroups = [...groups.values()].map(group => ({
        id: group.id, title: group.title, chapters: group.lectureIds.map(Number),
        provisional: group.status === "provisional",
        mcq: stats.MCQ.groups.find(row => row.groupId === group.id).marks,
        written: stats.Written.groups.find(row => row.groupId === group.id).marks
    }));
    if (stats.Overall.unmatchedItems) projectedGroups.push({
        id: "unmatched", title: "Unmatched", chapters: [],
        mcq: stats.MCQ.unmatchedMarks, written: stats.Written.unmatchedMarks,
        unmatchedItems: { Overall: stats.Overall.unmatchedItems, MCQ: stats.MCQ.unmatchedItems, Written: stats.Written.unmatchedItems }
    });
    const confirmed = [...lectures.values()].filter(lecture => lecture.status === "confirmed").length;
    const provisional = [...lectures.values()].filter(lecture => lecture.status === "provisional").length;
    const coverage = papers.length + " papers · " + groups.size + " analysis groups · " +
        confirmed + " confirmed and " + provisional + " provisional lectures · " +
        (internalMedicine ? "Includes reconstructed marks and analytical splits" : "Includes assumed marks");
    const flagged = [
        ["Review recommended", question => question.needsReview],
        ["Figures unavailable in the source export", question => question.figureUnavailable],
        ["Answer keys pending in the source export", question => question.answerPending]
    ].map(([label, predicate]) => [label, questionMappings.filter(predicate).map(q => q.exportId)]);
    const reviewNotes = internalMedicine ? questionMappings.filter(q => q.needsReview && q.note)
        .map(q => q.exportId + " · " + q.note) : [];
    if (internalMedicine) flagged.push(["Provisional topic mappings", questionMappings.filter(q => q.mappingStatus === "provisional").map(q => q.exportId)]);
    const ranking = {
        groups: projectedGroups, coverage, methodology: rules.marks,
        qualifications: [rules.ranking, rules.scope, catalogue.groupingPolicy, ...reviewNotes],
        flagged, totals: Object.fromEntries(Object.entries(stats).map(([label, mode]) => [label, mode.totalMarks]))
    };
    const repeats = {
        subject, revision: 1, status: "provisional",
        coverage, methodology: rules.repeats,
        papers: papers.map(paper => ({ id: paper.paperId, label: paper.paper, active: true })),
        groups: []
    };
    for (const group of repeatGroups) {
        const refs = [];
        for (const id of group.memberExportIds) {
            const question = items.get(id);
            if (!question || question.type !== group.type) return { ranking, stats };
            const mcq = question.type === "mcq";
            refs.push({
                paperId: question.paperId, type: mcq ? "MCQ" : "Written",
                locator: mcq ? question.position : question.questionId.slice(question.paperId.length + 1),
                matchType: group.matchType
            });
        }
        repeats.groups.push({ id: group.id, title: group.title, note: group.note,
            figureQualification: group.figureQualification, refs });
    }
    return { ranking, repeats, stats };
};
