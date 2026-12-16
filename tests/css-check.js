const assert = require('node:assert/strict');
const fs = require('node:fs');

const css = fs.readFileSync(require('node:path').join(__dirname, '..', 'style.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '');
const count = (pattern) => (css.match(pattern) || []).length;

assert.equal(count(/\{/g), count(/\}/g), 'CSS braces are unbalanced');
for (const selector of [
  '.timer-row', '.pause-btn', '.pause-overlay', '.pause-card',
  '.start-card', '.start-btn', '.time-summary', '.progress-notice',
  '.curriculum-section',
]) {
  assert.ok(css.includes(selector), `Missing CSS selector: ${selector}`);
}
assert.equal(count(/\.site-footer\s*\{/g), 1, 'Expected one footer rule');

console.log('css check passed');
