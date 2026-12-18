// Builds assets/Ahmed-Mohsen-CV.pdf from index.html's print layout.
// Run from the repository root after changing the page content:
//   node tools/build-cv.js
// Needs Node and Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const root = path.resolve(__dirname, '..');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(root, 'index.html'));
  await page.emulateMedia({ media: 'print' });
  await page.pdf({
    path: path.join(root, 'assets', 'Ahmed-Mohsen-CV.pdf'),
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: false,
  });
  await browser.close();
  console.log('Wrote assets/Ahmed-Mohsen-CV.pdf');
})();
