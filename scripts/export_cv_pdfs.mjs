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
  'C:\\Users\\Acer\\.gemini\\antigravity\\brain\\5fc6dc54-8798-43af-b6e3-19fb3ea70551\\scratch\\qa-v44'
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
    await page.waitForSelector('.cv-page[data-cv-page="2"]');
    assert.equal(await page.locator('.cv-proof-strip').count(), 0, 'Proof highlight strip must be removed from CV');

    const imgCheck = await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('.cv-pages img'));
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
    assert.equal(imgCheck.length, 23, `Expected 23 CV images (1 portrait + 6 tools + 4 stills + 12 logos), got ${imgCheck.length}`);
    assert.ok(imgCheck.every((i) => i.ok), `Broken images in CV: ${JSON.stringify(imgCheck.filter((i) => !i.ok))}`);

    const allText = (await page.locator('.cv-pages').textContent()) || '';
    const headerText = (await page.locator('.cv-header').textContent()) || '';
    assert.ok(allText.includes('Dhanis Production'), 'Missing Dhanis Production');
    assert.ok(allText.includes('Dhanis AI'), 'Missing Dhanis AI');
    assert.ok(allText.includes('Website Portofolio 2026'), 'Missing Website Portofolio 2026');
    assert.ok(allText.includes('Keahlian Utama'), 'Missing Keahlian Utama');
    assert.ok(!/\bKP\b/.test(allText), 'Forbidden KP mention found in CV');
    assert.ok(!/ILCE|6300|Sony/i.test(allText), 'Forbidden Sony ILCE-6300 mention found in CV');
    assert.ok(!/Dossier/i.test(allText), 'Forbidden Dossier label found in CV');
    assert.ok(!/Terbuka untuk Broadcast/i.test(allText), 'Forbidden availability line found in CV');
    assert.ok(!/dhanisproduction\.vercel\.app/i.test(headerText), 'Forbidden dhanisproduction.vercel.app found in CV header');

    await page.screenshot({
      path: path.join(QA_DIR, 'cv-modal-2page-id.png'),
      fullPage: false
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    const mobileOv = await page.evaluate(() => ({
      doc: document.documentElement.scrollWidth > window.innerWidth + 1,
      pages: (document.querySelector('.cv-pages')?.scrollWidth ?? 0) > (document.querySelector('.cv-pages')?.clientWidth ?? 0) + 1
    }));
    assert.equal(mobileOv.doc, false, `Mobile document overflow: ${JSON.stringify(mobileOv)}`);
    assert.equal(mobileOv.pages, false, `Mobile .cv-pages overflow: ${JSON.stringify(mobileOv)}`);
    await page.screenshot({
      path: path.join(QA_DIR, 'cv-mobile-2page-390.png'),
      fullPage: false
    });

    await page.setViewportSize({ width: 794, height: 1123 });
    // Downscale embedded print bitmaps to crisp 300 DPI target dimensions so PDF stays email/portal-friendly (< 1.5 MB)
    await page.evaluate(async () => {
      const targets = [
        { sel: '.cv-id-photo img', maxW: 480, mime: 'image/jpeg', q: 0.88 },
        { sel: '.cv-visual-img', maxW: 640, mime: 'image/jpeg', q: 0.84 },
        { sel: '.cv-partner-logo', maxW: 360, mime: 'image/png', q: 0.92 }
      ];
      for (const { sel, maxW, mime, q } of targets) {
        const imgs = Array.from(document.querySelectorAll(sel));
        for (const img of imgs) {
          if (!img.naturalWidth || !img.naturalHeight) continue;
          const scale = Math.min(1, maxW / img.naturalWidth);
          const w = Math.max(1, Math.round(img.naturalWidth * scale));
          const h = Math.max(1, Math.round(img.naturalHeight * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) continue;
          if (mime === 'image/jpeg') {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, w, h);
          }
          ctx.drawImage(img, 0, 0, w, h);
          img.src = canvas.toDataURL(mime, q);
          await img.decode?.().catch(() => undefined);
        }
      }
    });
    await page.evaluate(() => {
      document.documentElement.classList.add('print-cv-only');
      document.body.classList.add('print-cv-only');
    });
    await page.emulateMedia({ media: 'print' });
    await page.waitForTimeout(200);

    const pageDims = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.cv-page')).map((el) => ({
        page: el.getAttribute('data-cv-page'),
        scrollHeight: el.scrollHeight,
        clientHeight: el.clientHeight,
        rectW: Math.round(el.getBoundingClientRect().width),
        rectH: Math.round(el.getBoundingClientRect().height)
      }))
    );
    assert.equal(pageDims.length, 2, `Expected 2 .cv-page elements, got ${pageDims.length}`);
    for (const d of pageDims) {
      assert.ok(
        d.scrollHeight <= d.clientHeight + 2,
        `Content clipped on CV page ${d.page}: scrollHeight=${d.scrollHeight} > clientHeight=${d.clientHeight}`
      );
    }

    const pdfPath = path.join(OUT_DIR, 'CV-Izzulfata-2026.pdf');
    const pdfBuf = await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true
    });
    const pages = countPdfPages(pdfBuf);
    assert.equal(pages, 2, `Expected 2 pages for CV-Izzulfata-2026.pdf, got ${pages}`);
    console.log(
      `EXPORT OK: CV-Izzulfata-2026.pdf (${pages} pages, ${(pdfBuf.length / 1024).toFixed(1)} KB, imgs=${imgCheck.length}/23, dims=${JSON.stringify(pageDims)})`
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
