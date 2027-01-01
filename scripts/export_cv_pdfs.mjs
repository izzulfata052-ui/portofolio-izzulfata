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

const EXPORTS = [
  { file: 'CV-Izzulfata-KP-Broadcast-ID.pdf', lang: 'id', trackIdx: 0, style: 'profile', shot: 'cv-print-profile-id-kp.png' },
  { file: 'CV-Izzulfata-Hybrid-ID.pdf', lang: 'id', trackIdx: 1, style: 'profile' },
  { file: 'CV-Izzulfata-Web-ID.pdf', lang: 'id', trackIdx: 2, style: 'profile' },
  { file: 'CV-Izzulfata-KP-Broadcast-EN.pdf', lang: 'en', trackIdx: 0, style: 'profile' },
  { file: 'CV-Izzulfata-Hybrid-EN.pdf', lang: 'en', trackIdx: 1, style: 'profile', shot: 'cv-print-profile-en-hybrid.png' },
  { file: 'CV-Izzulfata-ATS-Polos-KP-ID.pdf', lang: 'id', trackIdx: 0, style: 'ats', shot: 'cv-print-ats-id-kp.png' }
];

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
    // Capture desktop screen modal view (ID / KP / Profile Design)
    await page.goto(`${BASE_URL}/?lang=id`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.rail-desktop .rail-btn--cv').click();
    await page.waitForSelector('.cv-sheet');
    await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('.cv-sheet img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete && img.naturalWidth > 0
            ? Promise.resolve()
            : img.decode?.().catch(() => undefined)
        )
      );
    });
    await page.screenshot({
      path: path.join(QA_DIR, 'cv-modal-profile-id-kp.png'),
      fullPage: false
    });

    // Capture mobile 390x844 modal view & assert zero horizontal overflow
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    const mobileOverflow = await page.evaluate(() => {
      const box = document.querySelector('.cv-modal-box');
      return {
        doc: document.documentElement.scrollWidth > window.innerWidth + 1,
        box: box ? box.scrollWidth > box.clientWidth + 1 : false,
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth
      };
    });
    assert.equal(mobileOverflow.doc, false, `Mobile doc overflow: ${JSON.stringify(mobileOverflow)}`);
    assert.equal(mobileOverflow.box, false, `Mobile modal overflow: ${JSON.stringify(mobileOverflow)}`);
    await page.screenshot({
      path: path.join(QA_DIR, 'cv-mobile-390.png'),
      fullPage: false
    });

    // Export all 6 PDFs in strict A4 1-page print mode
    for (const job of EXPORTS) {
      await page.emulateMedia({ media: 'screen' });
      await page.setViewportSize({ width: 1360, height: 1000 });
      const url = `${BASE_URL}/?lang=${job.lang}`;
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const htmlLang = await page.evaluate(() => document.documentElement.lang);
      assert.equal(htmlLang, job.lang, `Expected html lang=${job.lang} for ${job.file}, got ${htmlLang}`);
      await page.locator('.rail-desktop .rail-btn--cv').click();
      await page.waitForSelector('.cv-sheet');
      await page.locator('.cv-track-btn').nth(job.trackIdx).click();
      await page.locator(`.cv-style-btn[data-style="${job.style}"]`).click();
      const sheetText = (await page.locator('.cv-sheet').textContent()) || '';
      if (job.lang === 'en') {
        assert.ok(sheetText.includes('Selected Projects'), `Expected English CV text in ${job.file}`);
      } else {
        assert.ok(sheetText.includes('Proyek Pilihan'), `Expected Indonesian CV text in ${job.file}`);
      }
      await page.setViewportSize({ width: 794, height: 1123 });
      await page.waitForTimeout(150);

      const imgCheck = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('.cv-sheet img')).filter(
          (img) => getComputedStyle(img.closest('.cv-id-card, .cv-toolkit-logos') || img).display !== 'none'
        );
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
      assert.ok(imgCheck.every((i) => i.ok), `Broken images in ${job.file}: ${JSON.stringify(imgCheck)}`);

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
          offsetHeight: sheet.offsetHeight,
          rectH: Math.round(sheet.getBoundingClientRect().height),
          rectW: Math.round(sheet.getBoundingClientRect().width)
        };
      });
      assert.ok(dims, `Missing .cv-sheet for ${job.file}`);
      assert.ok(
        dims.scrollHeight <= dims.clientHeight + 2,
        `Content clipped in ${job.file}: scrollHeight=${dims.scrollHeight} > clientHeight=${dims.clientHeight}`
      );

      if (job.shot) {
        await page.screenshot({
          path: path.join(QA_DIR, job.shot),
          fullPage: false
        });
      }

      const pdfPath = path.join(OUT_DIR, job.file);
      const pdfBuf = await page.pdf({
        path: pdfPath,
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true
      });
      const pages = countPdfPages(pdfBuf);
      assert.equal(pages, 1, `Expected 1 page for ${job.file}, got ${pages}`);
      console.log(
        `EXPORT OK: ${job.file} (${pages} page, ${(pdfBuf.length / 1024).toFixed(1)} KB, sheet=${dims.rectW}x${dims.rectH}px, scroll=${dims.scrollHeight}/${dims.clientHeight})`
      );
    }

    assert.equal(consoleErrors.length, 0, `Console/page errors: ${consoleErrors.join(' | ')}`);
    console.log(`ALL ${EXPORTS.length} A4 PDF EXPORTS + QA SCREENSHOTS COMPLETE`);
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
