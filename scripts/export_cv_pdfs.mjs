import assert from 'node:assert/strict';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const candidates = [
  'playwright',
  'playwright-core',
  'C:\\Users\\Acer\\.gemini\\config\\plugins\\explainer-video\\node_modules\\playwright-core',
  'C:\\Users\\Acer\\AppData\\Local\\npm-cache\\_npx\\9833c18b2d85bc59\\node_modules\\playwright-core'
];
let pw = null;
for (const c of candidates) {
  try {
    pw = require(c);
    break;
  } catch {
    // try next candidate
  }
}
if (!pw || !pw.chromium) {
  throw new Error('Could not locate playwright / playwright-core.');
}
const { chromium } = pw;
const chromePaths = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
];
const executablePath = chromePaths.find((p) => fsSync.existsSync(p));

const BASE_URL = process.env.CV_BASE_URL || 'http://127.0.0.1:5173';
const OUT_DIR = path.resolve('cv');
const QA_DIR = path.resolve(
  'C:\\Users\\Acer\\.gemini\\antigravity\\brain\\5fc6dc54-8798-43af-b6e3-19fb3ea70551\\scratch\\qa-v42'
);

function countPdfPages(buffer) {
  const latin1 = buffer.toString('latin1');
  const matches = latin1.match(/\/Type\s*\/Page\b/g);
  return matches ? matches.length : 0;
}

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(QA_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true, executablePath });
  const context = await browser.newContext({ viewport: { width: 1360, height: 1000 }, deviceScaleFactor: 2 });
  const page = await context.newPage();

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  try {
    await page.goto(`${BASE_URL}/?lang=id`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.rail-desktop .rail-btn--cv').click();
    await page.waitForSelector('.cv-sheet');

    const imgCheck = await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('.cv-sheet img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete && img.naturalWidth > 0
            ? Promise.resolve()
            : img.decode?.().catch(() => undefined)
        )
      );
      return imgs.map((img) => ({
        src: img.getAttribute('src'),
        ok: img.complete && img.naturalWidth > 0
      }));
    });
    assert.ok(imgCheck.every((i) => i.ok), `Broken images in CV: ${JSON.stringify(imgCheck)}`);

    const sheetText = (await page.locator('.cv-sheet').textContent()) || '';
    assert.ok(sheetText.includes('Dhanis Production'), 'Missing Dhanis Production');
    assert.ok(sheetText.includes('Dhanis AI'), 'Missing Dhanis AI');
    assert.ok(sheetText.includes('Website Portofolio 2026'), 'Missing Website Portofolio 2026');
    assert.ok(sheetText.includes('Keahlian Utama'), 'Missing Keahlian Utama');
    assert.ok(!/\bKP\b/.test(sheetText), 'Forbidden KP mention found in CV');
    assert.ok(!/ILCE|6300|Sony/i.test(sheetText), 'Forbidden Sony ILCE-6300 mention found in CV');
    assert.ok(!/Dossier/i.test(sheetText), 'Forbidden Dossier label found in CV');
    assert.ok(!/Terbuka untuk Broadcast/i.test(sheetText), 'Forbidden availability line found in CV');
    assert.ok(!/dhanisproduction\.vercel\.app/i.test(sheetText), 'Forbidden dhanisproduction.vercel.app found in CV');

    await page.screenshot({
      path: path.join(QA_DIR, 'cv-modal-single-id.png'),
      fullPage: false
    });

    await page.setViewportSize({ width: 794, height: 1123 });
    await page.evaluate(() => {
      document.documentElement.classList.add('print-cv-only');
      document.body.classList.add('print-cv-only');
    });
    await page.emulateMedia({ media: 'print' });
    await page.waitForTimeout(150);

    const dims = await page.evaluate(() => {
      const sheet = document.querySelector('.cv-sheet');
      if (!sheet) return null;
      return {
        scrollHeight: sheet.scrollHeight,
        clientHeight: sheet.clientHeight,
        rectH: Math.round(sheet.getBoundingClientRect().height),
        rectW: Math.round(sheet.getBoundingClientRect().width)
      };
    });
    assert.ok(dims, 'Missing .cv-sheet');
    assert.ok(
      dims.scrollHeight <= dims.clientHeight + 2,
      `Content clipped in CV: scrollHeight=${dims.scrollHeight} > clientHeight=${dims.clientHeight}`
    );

    const pdfPath = path.join(OUT_DIR, 'CV-Izzulfata-2026.pdf');
    const pdfBuf = await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true
    });
    const pages = countPdfPages(pdfBuf);
    assert.equal(pages, 1, `Expected 1 page for CV-Izzulfata-2026.pdf, got ${pages}`);
    console.log(
      `EXPORT OK: CV-Izzulfata-2026.pdf (${pages} page, ${(pdfBuf.length / 1024).toFixed(1)} KB, sheet=${dims.rectW}x${dims.rectH}px, scroll=${dims.scrollHeight}/${dims.clientHeight})`
    );
    assert.equal(consoleErrors.length, 0, `Console/page errors: ${consoleErrors.join(' | ')}`);
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
