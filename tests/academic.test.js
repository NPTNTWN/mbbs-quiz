const assert = require("node:assert/strict");
const data = require("../academic-data");
const overview = require("../academic");
const view = (date, config = data) => overview(config, new Date(date + "+08:00"));
const preview = "2026-12-16T00:00";
const groups = view(preview).groups;
const keys = ["5-9", "4-7", "3-5"];
assert.deepEqual(Object.keys(data.cohorts), ["2022", "2023", "2024"]);
assert.deepEqual(Object.keys(groups), keys);
const expected = [[19,21,26,28,29], [19,23,27,29], [20,23,26,28,30]];
for (const [i, cohort] of Object.values(data.cohorts).entries()) {
    assert.equal(cohort.exams.length, expected[i].length);
    assert.deepEqual(groups[keys[i]].map(r => r.days), expected[i]);
    const last = groups[keys[i]].at(-1);
    const end = new Date(last.date + "T" + last.end + "+08:00");
    assert.equal(overview(data, +end - 1).groups[keys[i]][0].status, "In progress");
    assert.equal(overview(data, end).groups[keys[i]], undefined);
}
const rows = Object.values(groups).flat();
assert.equal(rows.length, 14);
assert.deepEqual(rows.filter(r => r.format).map(r => [r.subject,r.format]), [["Forensic Medicine","Open Book"]]);
assert.deepEqual(rows.filter(r => r.subject === "Physiology").map(r => r.code), ["BIOL300448 / BASM306048"]);
assert.equal(rows.map(r => new Date(r.date).getUTCDay()).join(""), "13134152425135");
assert.equal(view("2026-12-15T23:59").groups["5-9"][0].days, 20);
for (const [time,status] of [["04T12:00","2d"],["05T00:00","Tomorrow"],["06T14:29","Today"],
    ["06T14:30","In progress"],["06T16:29","In progress"],["06T16:30",undefined]]) {
    const list = view("2027-01-" + time).groups["5-9"];
    assert.equal(list.find(r => r.subject === "Surgery II")?.status, status);
    assert.equal(list[0].subject, time.startsWith("04") ? "Gynecology & Obstetrics" :
        status ? "Surgery II" : "Internal Medicine II");
}
for (const [time,week] of [["2026-09-13T23:59",undefined], ["2026-09-14T00:00",1],
    [preview,14], ["2027-01-17T23:59",18], ["2027-01-18T00:00",undefined]]) {
    const term = view(time).term;
    assert.equal(term?.week, week);
    if (week) assert.equal(term.weeks, 18);
}
const change = fn => {
    const copy = structuredClone(data);
    fn(copy);
    return view(preview, copy);
};
assert.deepEqual(change(c => c.enabled = false), { term:null, groups:{} });
for (const mutate of [c => c.semester.enabled = false, c => c.semester.start = "2026-02-30"]) {
    assert.deepEqual(change(mutate), { term:null, groups });
}
Object.keys(data.cohorts).forEach((id,i) => {
    const result = change(c => c.cohorts[id].enabled = false);
    assert.deepEqual(Object.keys(result.groups), keys.filter(k => k !== keys[i]));
    assert.equal(result.term.week,14);
});
assert.deepEqual(change(c => Object.values(c.cohorts).forEach(g => g.exams = [])).groups, {});
const mixed = change(c => {
    const list = c.cohorts[2022].exams;
    delete list[0].room;
    list.reverse().push(null, {...list[0], date:"2027-02-30"}, {...list[0], end:"25:00"});
});
assert.equal(mixed.groups["5-9"].length,5);
assert.equal(mixed.groups["5-9"][0].days,19);
assert.deepEqual(mixed.groups["4-7"], groups["4-7"]);
assert.deepEqual(data.semester.examWeeks, [17, 18]);
for (const [date, week] of [["2026-12-16",14], ["2026-12-28",16], ["2027-01-04",17], ["2027-01-11",18]]) {
    const term = view(date + "T00:00").term;
    assert.equal(term.week, week);
    assert.deepEqual(term.examWeeks, [17, 18]);
    assert.equal(term.examWeeks.includes(term.week), week >= 17);
}
for (const weeks of [undefined, null, "17", [0, -1, 19, 1.2, "18"]]) {
    const state = change(c => c.semester.examWeeks = weeks);
    assert.deepEqual(state.term.examWeeks, []);
    assert.deepEqual(state.groups, groups);
}
assert.deepEqual(change(c => c.semester.examWeeks = [3, 3, 14, 23]).term.examWeeks, [3, 14]);
// First Year 5 paper starts at 14:30 Beijing time on January 4.
for (const [date, days, tone] of [
    ["2026-12-16T12:00",19,"neutral"], ["2026-12-27T12:00",8,"neutral"],
    ["2026-12-28T12:00",7,"approaching"], ["2026-12-31T12:00",4,"approaching"],
    ["2027-01-01T12:00",3,"soon"], ["2027-01-02T12:00",2,"soon"],
    ["2027-01-03T12:00",1,"imminent"], ["2027-01-04T14:29",0,"imminent"],
    ["2027-01-04T14:30",0,"active"]
]) {
    const first = view(date).groups["5-9"][0];
    assert.equal(first.days, days);
    assert.equal(first.tone, tone);
    const disabled = { ...data, urgency: { enabled: false } };
    assert.ok(view(date, disabled).groups["5-9"].every(row => row.tone === "disabled"));
}
assert.equal(view("2027-01-04T16:30").groups["5-9"][0].subject, "Surgery II");
assert.equal(change(c => c.urgency.blueMaxDays = 19).groups["5-9"][0].tone, "approaching");
assert.equal(change(c => c.urgency.amberMaxDays = 19).groups["5-9"][0].tone, "soon");
console.log("Academic checks passed", process.env.TZ);
