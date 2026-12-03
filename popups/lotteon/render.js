// mobile.html, pc.html 을 PNG로 렌더링합니다.
// 사용법: node render.js   (Playwright 필요: npm i -D playwright && npx playwright install chromium)
const path = require("path");
const { chromium } = require("playwright");

const targets = [
  { html: "mobile.html", png: "mobile.png", width: 720, height: 1000 },
  { html: "pc.html", png: "pc.png", width: 1000, height: 600 },
];

(async () => {
  const browser = await chromium.launch();
  for (const t of targets) {
    const page = await browser.newPage({ viewport: { width: t.width, height: t.height }, deviceScaleFactor: 1 });
    await page.goto("file://" + path.join(__dirname, t.html));
    await page.waitForSelector("html[data-ready]");
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(__dirname, t.png), clip: { x: 0, y: 0, width: t.width, height: t.height } });
    console.log("saved", t.png);
    await page.close();
  }
  await browser.close();
})();
