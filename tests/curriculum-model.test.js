const assert = require('node:assert/strict');
const { curriculumCourses } = require('../curriculum-data.js');
const { getCurriculumViewModel, getCourseIcon } = require('../curriculum.js');

const year1Semester1 = getCurriculumViewModel(curriculumCourses, 1, 1);
assert.equal(year1Semester1.courses.length, 5, 'Year 1 Semester 1 course count changed');
assert.equal(year1Semester1.summary.semesterCredits, 27.5, 'Year 1 Semester 1 credits changed');

const year5Semester1 = getCurriculumViewModel(curriculumCourses, 5, 1);
assert.equal(year5Semester1.summary.yearCredits, 50, 'Year 5 credits changed');
assert.equal(year5Semester1.summary.cumulativeCredits, 216.5, 'Year 5 cumulative credits changed');

const year5Semester2 = getCurriculumViewModel(curriculumCourses, 5, 2);
assert.equal(year5Semester2.courses.length, 10, 'Year 5 Semester 2 course count changed');
assert.equal(year5Semester2.summary.semesterCredits, 24, 'Year 5 Semester 2 credits changed');

assert.deepEqual(curriculumCourses[0], {
  id: 1,
  year: 1,
  semester: 1,
  chineseName: '基础医学汉语-1',
  englishName: 'Basic Medical Chinese 1',
  pinyin: 'Jīchǔ yīxué hànyǔ 1',
  courseCode: 'LITE302521',
  totalHours: 160,
  theoryHours: 160,
  labHours: 0,
  credits: 10,
}, 'Course 1 data changed');

assert.equal(year1Semester1.courseCount, 5, 'View model should expose the semester course count');
assert.equal(curriculumCourses.length, 56, 'Expected all 56 courses');
for (const course of curriculumCourses) {
  assert.notEqual(getCourseIcon(course.englishName), '📘', 'Missing icon for ' + course.englishName);
}

console.log('curriculum model tests passed');
