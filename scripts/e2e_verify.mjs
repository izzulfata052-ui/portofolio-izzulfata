import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const BASE_URL = process.env.PORTFOLIO_URL || 'http://127.0.0.1:5173/';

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

const chromePaths = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
];
const executablePath = chromePaths.find((p) => fs.existsSync(p));

// 1. Raw HTML AI-crawler check (no JS execution)
const rawHtml = await (await fetch(BASE_URL)).text();
assert.ok(rawHtml.includes('application/ld+json'), 'Missing JSON-LD structured data in raw HTML');
assert.ok(rawHtml.includes('"@type": "Person"'), 'Missing Person schema in raw HTML');
assert.ok(rawHtml.includes('ssr-fallback'), 'Missing static crawler fallback HTML inside #root');
assert.ok(rawHtml.includes('izzulfata052@gmail.com'), 'Missing contact email in raw HTML');
assert.ok(rawHtml.includes('088233790806'), 'Missing WhatsApp in raw HTML');
assert.ok(rawHtml.includes('izzulfata052-ui'), 'Missing GitHub in raw HTML');
assert.ok(rawHtml.includes('STMM MMTC'), 'Missing STMM MMTC in raw HTML');
assert.ok(rawHtml.includes('Matekstosi'), 'Missing Matekstosi in raw HTML');
assert.ok(rawHtml.includes('Bukanofficial'), 'Missing Bukanofficial in raw HTML');
assert.ok(rawHtml.includes('dhanisproduction.vercel.app'), 'Missing Dhanis Production URL in raw HTML');
console.log('CHECK 1 PASS: Raw HTML AI-crawler fallback & JSON-LD verified');

const browser = await pw.chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {})
});

try {
  const context = await browser.newContext({ viewport: { width: 1360, height: 1000 } });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(String(err)));

  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForSelector('h1.bh-morph-h1');

  // Scroll through every section so content-visibility & lazy images mount
  const sectionCount = await page.locator('.bh-section-block').count();
  assert.equal(sectionCount, 4, `Expected 4 section blocks, got ${sectionCount}`);
  for (let i = 0; i < sectionCount; i++) {
    await page.locator('.bh-section-block').nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);

  // Wait for decoded images
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) =>
        img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
              setTimeout(resolve, 4000);
            })
      )
    );
  });

  // Verify WebGL canvases, images, and 8 boards (02C removed)
  const mediaStats = await page.evaluate(() => {
    const canvases = Array.from(document.querySelectorAll('canvas')).map((c) => ({
      w: c.width,
      h: c.height
    }));
    const imgs = Array.from(document.querySelectorAll('img'));
    const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
    const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    const boards = document.querySelectorAll('article.bh-board').length;
    const has02c = Boolean(document.querySelector('#proj-02c'));
    return { canvases, totalImgs: imgs.length, broken, overflow, boards, has02c };
  });
  assert.equal(mediaStats.boards, 8, `Expected 8 boards, got ${mediaStats.boards}`);
  assert.equal(mediaStats.has02c, false, 'Removed board #proj-02c should not exist');
  assert.equal(mediaStats.canvases.length, 4, `Expected 4 WebGL canvases, got ${mediaStats.canvases.length}`);
  assert.ok(mediaStats.canvases.every((c) => c.w > 0 && c.h > 0), 'One or more WebGL canvases have 0 size');
  assert.deepEqual(mediaStats.broken, [], `Broken images: ${mediaStats.broken.join(', ')}`);
  assert.equal(mediaStats.overflow, false, 'Horizontal overflow detected at 1360x1000');
  const dhanisHref = await page.locator('#proj-04a a.btn-cobalt').getAttribute('href');
  assert.equal(dhanisHref, 'https://dhanisproduction.vercel.app', `Unexpected 04A demo URL: ${dhanisHref}`);
  console.log(`CHECK 2 PASS: Desktop render (${mediaStats.boards} boards, 02C removed, ${mediaStats.canvases.length} WebGL, ${mediaStats.totalImgs}/${mediaStats.totalImgs} imgs)`);

  // Broadcast Showreel (#proj-01a) live PGM monitor switching
  await page.locator('#proj-01a').scrollIntoViewIfNeeded();
  const chBtn = page.locator('#proj-01a .bbr-ch-btn', { hasText: '01:30' });
  await chBtn.click();
  assert.equal(await chBtn.getAttribute('aria-selected'), 'true');
  const pgmAfterCh = await page.locator('#proj-01a .bbr-player-wrap img').getAttribute('src');
  assert.ok(pgmAfterCh?.includes('aceone-playback'), `Expected PGM to switch to aceone-playback, got ${pgmAfterCh}`);
  await page.locator('#proj-01a .bbr-feed-btn').first().click();
  const pgmAfterFeed = await page.locator('#proj-01a .bbr-player-wrap img').getAttribute('src');
  assert.ok(pgmAfterFeed?.includes('flow-camera'), `Expected PGM to switch to flow-camera, got ${pgmAfterFeed}`);
  console.log('CHECK 3 PASS: Broadcast showreel live PGM switcher (chapters + feed cards)');

  // 3D Watch Studio (#proj-02b) finish switcher + turntable preview
  await page.locator('#proj-02b').scrollIntoViewIfNeeded();
  for (const name of ['Obsidian', 'Alpine']) {
    const btn = page.locator('#proj-02b .b03a-finish-btn', { hasText: name });
    await btn.click();
    assert.equal(await btn.getAttribute('aria-pressed'), 'true');
  }
  await page.locator('#proj-02b .b03a-finish-btn', { hasText: 'Reset' }).click();
  await page.locator('#proj-02b .b03a-play-trigger').click();
  await page.locator('#proj-02b .b03a-exit-cinema').click();
  console.log('CHECK 4 PASS: 3D Watch Studio finish switcher & turntable toggle');

  // Photography Lightbox (#proj-03a)
  await page.locator('#proj-03a').scrollIntoViewIfNeeded();
  await page.locator('#proj-03a .bph-frame-btn').first().click();
  await page.waitForSelector('.lightbox-box[role="dialog"]');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(120);
  const lbTitle = await page.locator('#photo-lb-title').textContent();
  assert.ok(lbTitle?.includes('2 / 4'), `Expected lightbox to advance to 2 / 4, got ${lbTitle}`);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.lightbox-box[role="dialog"]').count(), 0);
  console.log('CHECK 5 PASS: Photography lightbox keyboard ArrowRight & Escape');

  // Web & 3D Lab (#proj-04a) ingested screenshots & mode switcher
  await page.locator('#proj-04a').scrollIntoViewIfNeeded();
  const desktopMockSrc = await page.locator('#proj-04a .bwb-browser img').getAttribute('src');
  const mobileMockSrc = await page.locator('#proj-04a .bwb-mobile img').getAttribute('src');
  assert.ok(desktopMockSrc?.includes('/media/ingested/proj-04a/'), `Expected ingested desktop screenshot on 04A, got ${desktopMockSrc}`);
  assert.ok(mobileMockSrc?.includes('/media/ingested/proj-04a/'), `Expected ingested mobile screenshot on 04A, got ${mobileMockSrc}`);
  const mockLoaded = await page.locator('#proj-04a .bwb-browser img, #proj-04a .bwb-mobile img').evaluateAll((els) =>
    els.length === 2 && els.every((img) => img.complete && img.naturalWidth > 0)
  );
  assert.equal(mockLoaded, true, 'Dhanis Pro desktop/mobile screenshots failed to load on #proj-04a');
  for (const mode of ['Wireframe', 'Grid', 'Preview']) {
    const mBtn = page.locator('#proj-04a .bwb-mode-btn', { hasText: mode });
    await mBtn.click();
    assert.equal(await mBtn.getAttribute('aria-pressed'), 'true');
  }
  console.log('CHECK 6 PASS: Web & 3D Lab Dhanis Pro screenshots + layer mode switcher');

  // Filter popover (01 -> drops boards to 3, Reset -> restores 8)
  await page.locator('.rail-desktop .rail-btn[aria-label*="Filter"], .rail-desktop .rail-btn[aria-label*="filter"]').first().click();
  await page.waitForSelector('.filter-popover');
  await page.locator('.filter-popover button', { hasText: '01' }).first().click();
  const filteredCount = await page.locator('article.bh-board').count();
  assert.equal(filteredCount, 3, `Expected 3 boards in section 01, got ${filteredCount}`);
  await page.locator('.filter-popover button', { hasText: /All/i }).first().click();
  assert.equal(await page.locator('article.bh-board').count(), 8);
  await page.keyboard.press('Escape');
  console.log('CHECK 7 PASS: Filter popover & reset (8 boards)');

  // Public rail hides + Studio & Edit until footer Studio Mode unlocked
  assert.equal(await page.locator('.rail-desktop .rail-btn--primary').count(), 0, '+ Studio should be hidden on public URL');
  await page.locator('.bh-footer-studio-btn').click();
  await page.waitForSelector('.drawer-panel');
  assert.ok(page.url().includes('studio=1'), `Expected studio=1 in URL, got ${page.url()}`);
  await page.locator('.drawer-tabs button', { hasText: /Export/i }).click();
  assert.equal(await page.locator('#import-json-file').count(), 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.drawer-panel').count(), 0);
  assert.equal(await page.locator('.rail-desktop .rail-btn--primary').count(), 1, '+ Studio should show after unlock');
  console.log('CHECK 8 PASS: Public rail clean, footer Studio Mode unlocks ?studio=1 drawer');

  // Multi-viewport responsive overflow sweep
  for (const vp of [
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 }
  ]) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(200);
    const ov = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(ov, false, `Horizontal overflow at ${vp.width}x${vp.height}`);
  }
  console.log('CHECK 9 PASS: Responsive zero-overflow sweep (768x1024, 390x844, 320x568)');

  // Bilingual EN/ID toggle & print media sanity (8 boards)
  await page.setViewportSize({ width: 1360, height: 1000 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(150);
  const langBtn = page.locator('.rail-desktop .rail-btn--lang');
  await langBtn.click();
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'id', 'Expected html[lang="id"] after toggle');
  assert.ok(page.url().includes('lang=id'), `Expected lang=id in URL, got ${page.url()}`);
  assert.equal((await page.locator('#profile-heading').textContent())?.trim(), 'Di Balik Visual');
  assert.ok((await page.locator('.bh-avail-pill').textContent())?.includes('Magang/KP'), 'Expected ID availability text');
  assert.equal((await page.locator('#clients-heading').textContent())?.trim(), 'Klien & Pengalaman Proyek');
  assert.ok((await page.locator('#proj-04a').textContent())?.includes('Dhanis AI'));
  await langBtn.click();
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'en', 'Expected html[lang="en"] after toggle back');

  await page.emulateMedia({ media: 'print' });
  await page.waitForTimeout(120);
  const printStats = await page.evaluate(() => {
    const sections = Array.from(document.querySelectorAll('#works .bh-section-block'));
    const hiddenCv = sections.filter((el) => getComputedStyle(el).contentVisibility === 'auto').length;
    const boards = Array.from(document.querySelectorAll('article.bh-board'));
    const zeroOpacity = boards.filter((el) => Number(getComputedStyle(el).opacity) < 0.99).length;
    return { sectionCount: sections.length, hiddenCv, boardCount: boards.length, zeroOpacity };
  });
  await page.emulateMedia({ media: 'screen' });
  assert.equal(printStats.hiddenCv, 0, `${printStats.hiddenCv} section blocks stuck at content-visibility: auto in print mode`);
  assert.equal(printStats.zeroOpacity, 0, `${printStats.zeroOpacity} boards below opacity 1 in print mode`);
  assert.equal(printStats.boardCount, 8);
  console.log(`CHECK 10 PASS: EN/ID toggle + print deck sanity (${printStats.sectionCount} sections, ${printStats.boardCount} boards visible)`);

  // CHECK 11: Real scannable QR SVG modules + 1-Page CV Modal
  const qrModules = await page.locator('svg[data-qr-modules]').evaluateAll((els) =>
    els.map((el) => Number(el.getAttribute('data-qr-modules') || '0'))
  );
  assert.ok(qrModules.length >= 4, `Expected >=4 real QR SVGs, got ${qrModules.length}`);
  assert.ok(qrModules.every((m) => m >= 21), `Fake/tiny QR detected: ${qrModules.join(',')}`);
  await page.locator('.rail-desktop .rail-btn--cv').click();
  await page.waitForSelector('.cv-sheet');
  const cvText = await page.locator('.cv-sheet').textContent();
  assert.ok(cvText?.includes('Izzulfata Ahsan As Sidqy'), 'Expected full legal name on 1-page CV');
  assert.ok(cvText?.includes('STMM'), 'Expected STMM MMTC on 1-page CV');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.cv-sheet').count(), 0);
  console.log(`CHECK 11 PASS: Real scannable QR codes (${qrModules.join('/')} modules) + 1-page CV modal`);

  assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join(' | ')}`);
  assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join(' | ')}`);
  console.log('E2E VERIFICATION COMPLETE: 11/11 CHECKS PASSED, 0 console/page errors');
} finally {
  await browser.close();
}
