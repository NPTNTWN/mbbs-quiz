// Browser regression test. Use Playwright Core and an installed Chrome outside the app.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const url = require("node:url").pathToFileURL(require("node:path").resolve(__dirname, "../index.html")).href;

(async () => {
    const browser = await chromium.launch({ channel: "chrome" });
    try {
        const p = await browser.newPage({ viewport: {width: 320, height: 800}, hasTouch: true });
        await p.clock.setFixedTime(new Date("2026-12-16T12:00+08:00"));
        await p.addInitScript(() => {
            window.writes = [];
            const save = Storage.prototype.setItem;
            Storage.prototype.setItem = function (...args) {
                window.writes.push(args[0]);
                return save.apply(this, args);
            };
        });
        await p.goto(url);
        const buttons = p.locator(".academic-toggle");
        const opened = () => p.locator('.academic-toggle[aria-expanded="true"]').allTextContents();
        const surgery = p.getByRole("button", {name: "Surgery II", exact: true});
        const at = async time => {
            await p.clock.setFixedTime(new Date("2027-01-" + time + "+08:00"));
            await p.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
        };
        assert.equal(await buttons.count(), 14);
        assert.deepEqual(await opened(), []);
        assert.ok(await buttons.evaluateAll(list => list.every(b =>
            b.getAttribute("aria-controls").split(" ").every(id => document.getElementById(id)))));
        assert.equal(await p.locator(".academic-meta:visible").count(), 0);
        assert.doesNotMatch(await p.locator(".academic-exams").first().innerText(), /14:30|东配|Open Book/);
        await p.locator(".academic-row").first().tap({position:{x:22,y:24}});
        await surgery.focus();
        await p.keyboard.press("Space");
        assert.ok(await surgery.evaluate(b => b.matches(":focus-visible") && getComputedStyle(b,"::before").outlineStyle !== "none"));
        await p.keyboard.press("Enter");
        await p.keyboard.press("Enter");
        await buttons.nth(3).tap();
        await buttons.nth(5).tap();
        await buttons.nth(10).tap();
        assert.equal((await opened()).length,5);
        await p.locator(".academic-format").waitFor({state:"visible"});
        assert.match(await p.locator(".academic-row").nth(3).innerText(),/14:30–16:30[\s\S]*东配楼-101[\s\S]*Open Book/);
        assert.deepEqual(await p.evaluate(() => window.writes), []);
        assert.equal(p.url(), url);
        await surgery.focus();
        await at("04T14:30");
        assert.ok(await surgery.evaluate(b => document.activeElement === b));
        assert.equal((await opened()).length,4);
        await at("04T16:30");
        assert.deepEqual(await opened(), ["Surgery II","Forensic Medicine","Molecular Biology"]);
        assert.equal(await p.locator(".academic-row[aria-current] button").first().innerText(),"Surgery II");
        for (const time of ["05T00:00","06T14:29","06T14:30"]) {
            await at(time);
            assert.equal(await surgery.getAttribute("aria-expanded"),"true");
            assert.ok(await surgery.evaluate(b => document.activeElement === b));
        }
        await at("06T16:30");
        assert.equal(await surgery.count(),0);
        assert.deepEqual(await opened(),["Forensic Medicine","Molecular Biology"]);
        await p.reload();
        assert.deepEqual(await opened(),[]);
        await p.emulateMedia({reducedMotion:"reduce"});
        assert.ok(await p.locator(".academic-extra").first().evaluate(e => getComputedStyle(e).transitionDuration==="0s"));
        for(let i=0;i<8;i++) await buttons.first().tap();
        assert.deepEqual(await opened(),[]);
        assert.deepEqual(await p.evaluate(() => window.writes), []);
        await p.emulateMedia({reducedMotion:"no-preference"});
        const first = p.locator(".academic-row").first();
        for (let i=0; i<6; i++) await first.tap({position:{x:280,y:25}});
        await p.waitForTimeout(220);
        assert.deepEqual(await opened(), []);
        const live = await browser.newPage({timezoneId:"America/Los_Angeles"});
        await live.clock.install({time:new Date("2027-01-06T14:29:00+08:00")});
        await live.clock.pauseAt(new Date("2027-01-06T14:29:50+08:00"));
        await live.goto(url);
        const liveButtons = live.locator(".academic-toggle");
        await liveButtons.nth(1).click();
        await liveButtons.first().click();
        await live.clock.fastForward(10000);
        assert.equal(await live.locator(".academic-countdown").first().innerText(),"In progress");
        assert.equal(await live.locator(".is-open").count(),2);
        await live.clock.fastForward(7200000);
        assert.deepEqual(await live.locator(".is-open button").allTextContents(),["Internal Medicine II"]);
        assert.equal(await liveButtons.first().innerText(),"Internal Medicine II");
        console.log("Disclosure, touch, keyboard, focus, refresh, expiry, storage and reduced motion passed");
    } finally { await browser.close(); }
})();
