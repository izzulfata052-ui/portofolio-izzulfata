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

// CHECK 1: Raw HTML AI-crawler check (no JS execution)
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

  // CHECK 2: Desktop render (8 boards, 02B/02C removed, 04B inside section 04, 4 WebGL, 100% imgs)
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
    const has02b = Boolean(document.querySelector('#proj-02b'));
    const has04bInSec04 = Boolean(document.querySelector('#section-04')?.closest('.bh-section-block')?.querySelector('#proj-04b'));
    return { canvases, totalImgs: imgs.length, broken, overflow, boards, has02c, has02b, has04bInSec04 };
  });
  assert.equal(mediaStats.boards, 8, `Expected 8 boards, got ${mediaStats.boards}`);
  assert.equal(mediaStats.has02c, false, 'Removed board #proj-02c should not exist');
  assert.equal(mediaStats.has02b, false, 'Relocated board #proj-02b should not exist');
  assert.equal(mediaStats.has04bInSec04, true, '#proj-04b should live inside section 04');
  assert.equal(mediaStats.canvases.length, 4, `Expected 4 WebGL canvases, got ${mediaStats.canvases.length}`);
  assert.ok(mediaStats.canvases.every((c) => c.w > 0 && c.h > 0), 'One or more WebGL canvases have 0 size');
  assert.deepEqual(mediaStats.broken, [], `Broken images: ${mediaStats.broken.join(', ')}`);
  assert.equal(mediaStats.overflow, false, 'Horizontal overflow detected at 1360x1000');
  const dhanisHref = await page.locator('#proj-04a a.btn-cobalt').getAttribute('href');
  assert.equal(dhanisHref, 'https://dhanisproduction.vercel.app', `Unexpected 04A demo URL: ${dhanisHref}`);
  console.log(`CHECK 2 PASS: Desktop render (${mediaStats.boards} boards, 04B in Pillar 04, ${mediaStats.canvases.length} WebGL, ${mediaStats.totalImgs}/${mediaStats.totalImgs} imgs)`);

  // CHECK 3: Hero 4-frame live production contact switcher + SMPTE timecode
  const smpteText = await page.locator('.hero-tc-readout').textContent();
  assert.match(smpteText?.trim() || '', /^01:\d{2}:\d{2}:\d{2}$/, `Unexpected SMPTE format: ${smpteText}`);
  const expectedHeroSrcs = ['onair-control', 'red-studio', 'stage-mahakal', 'dhanis-desktop'];
  const thumbs = page.locator('.bh-hero-thumb');
  assert.equal(await thumbs.count(), 4, 'Expected 4 hero contact thumbs');
  for (let i = 0; i < 4; i++) {
    await thumbs.nth(i).click();
    assert.equal(await thumbs.nth(i).getAttribute('aria-pressed'), 'true');
    const src = await page.locator('.bh-pgm-img').getAttribute('src');
    assert.ok(src?.includes(expectedHeroSrcs[i]), `Hero thumb ${i} expected ${expectedHeroSrcs[i]}, got ${src}`);
  }
  await thumbs.first().click();
  console.log(`CHECK 3 PASS: Hero 4-frame switcher & SMPTE timecode (${smpteText?.trim()})`);

  // CHECK 4: Broadcast Showreel (#proj-01a) live PGM monitor switching
  await page.locator('#proj-01a').scrollIntoViewIfNeeded();
  const chBtn = page.locator('#proj-01a .bbr-ch-btn', { hasText: '01:30' });
  await chBtn.click();
  assert.equal(await chBtn.getAttribute('aria-selected'), 'true');
  const pgmAfterCh = await page.locator('#proj-01a .bbr-player-wrap img').getAttribute('src');
  assert.ok(pgmAfterCh?.includes('aceone-playback'), `Expected PGM to switch to aceone-playback, got ${pgmAfterCh}`);
  await page.locator('#proj-01a .bbr-feed-btn').first().click();
  const pgmAfterFeed = await page.locator('#proj-01a .bbr-player-wrap img').getAttribute('src');
  assert.ok(pgmAfterFeed?.includes('flow-camera'), `Expected PGM to switch to flow-camera, got ${pgmAfterFeed}`);
  // Check 4b: Quad-Split Multiviewer toggle
  await page.locator('#proj-01a .bbr-mv-btn', { hasText: 'QUAD MV' }).click();
  const quadCells = page.locator('#proj-01a .bbr-quad-cell');
  assert.equal(await quadCells.count(), 4, 'Expected 4 cells in QUAD MV multiviewer');
  await quadCells.nth(2).click();
  assert.equal(await quadCells.nth(2).getAttribute('aria-pressed'), 'true');
  await page.locator('#proj-01a .bbr-mv-btn', { hasText: 'PGM' }).click();
  console.log('CHECK 4 PASS: Broadcast showreel live PGM switcher + QUAD MV multiviewer');

  // CHECK 5: Web & 3D Lab (#proj-04a Dhanis Pro + #proj-04b Watch Studio)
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

  await page.locator('#proj-04b').scrollIntoViewIfNeeded();
  for (const name of ['Obsidian', 'Alpine']) {
    const btn = page.locator('#proj-04b .b03a-finish-btn', { hasText: name });
    await btn.click();
    assert.equal(await btn.getAttribute('aria-pressed'), 'true');
  }
  await page.locator('#proj-04b .b03a-finish-btn', { hasText: 'Reset' }).click();
  await page.locator('#proj-04b .b03a-play-trigger').click();
  await page.locator('#proj-04b .b03a-exit-cinema').click();
  console.log('CHECK 5 PASS: 04A Dhanis Pro switcher + 04B 3D WebGL Lab finish/turntable');

  // CHECK 6: Universal Cinema Lightbox carousel on 03A AND 01C
  await page.locator('#proj-03a').scrollIntoViewIfNeeded();
  await page.locator('#proj-03a .bph-frame-btn').first().click();
  await page.waitForSelector('.lightbox-box[role="dialog"]');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(120);
  const lbTitle3a = await page.locator('#photo-lb-title').textContent();
  assert.ok(lbTitle3a?.includes('2 / 4'), `Expected 03A lightbox to advance to 2 / 4, got ${lbTitle3a}`);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.lightbox-box[role="dialog"]').count(), 0);

  await page.locator('#proj-01c').scrollIntoViewIfNeeded();
  await page.locator('#proj-01c .slot-img-btn').first().click();
  await page.waitForSelector('.lightbox-box[role="dialog"]');
  const lbTitle1cInit = await page.locator('#zoom-title').textContent();
  assert.ok(lbTitle1cInit?.includes('1 / 5'), `Expected 01C carousel to open at 1 / 5, got ${lbTitle1cInit}`);
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(120);
  const lbTitle1cNext = await page.locator('#zoom-title').textContent();
  assert.ok(lbTitle1cNext?.includes('2 / 5'), `Expected 01C carousel to advance to 2 / 5, got ${lbTitle1cNext}`);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.lightbox-box[role="dialog"]').count(), 0);
  console.log('CHECK 6 PASS: Universal Cinema Lightbox carousel verified on 03A & 01C');

  // CHECK 7: Filter popover (01 -> 3, 02 -> 1, 04 -> 2, All -> 8)
  await page.locator('.rail-desktop .rail-btn[aria-label*="Filter"], .rail-desktop .rail-btn[aria-label*="filter"]').first().click();
  await page.waitForSelector('.filter-popover');
  await page.locator('.filter-popover button', { hasText: '01' }).first().click();
  assert.equal(await page.locator('article.bh-board').count(), 3, 'Expected 3 boards in section 01');
  await page.locator('.filter-popover button', { hasText: '02' }).first().click();
  assert.equal(await page.locator('article.bh-board').count(), 1, 'Expected 1 board in section 02');
  await page.locator('.filter-popover button', { hasText: '04' }).first().click();
  assert.equal(await page.locator('article.bh-board').count(), 2, 'Expected 2 boards in section 04');
  await page.locator('.filter-popover button', { hasText: /All/i }).first().click();
  assert.equal(await page.locator('article.bh-board').count(), 8);
  await page.keyboard.press('Escape');
  console.log('CHECK 7 PASS: Filter popover verified (01:3, 02:1, 04:2, All:8)');

  // CHECK 8: Public rail hides + Studio & Edit until footer Studio Mode unlocked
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

  // CHECK 9: Multi-viewport responsive overflow sweep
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

  // CHECK 10: Bilingual EN/ID toggle & print media sanity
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
  assert.ok((await page.locator('#proj-04b').textContent())?.includes('Lab 3D WebGL Interaktif'));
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

  // CHECK 12: 01B & 02A real playable video reels (HTTP 200 + click-to-play mount)
  await page.locator('#proj-01b').scrollIntoViewIfNeeded();
  await page.locator('#proj-01b .reel-pill-btn', { hasText: 'Remaja Klitih' }).click();
  await page.locator('#proj-01b .reel-play-overlay').click();
  await page.waitForSelector('#proj-01b video.reel-video-el');
  const vid01bSrc = await page.locator('#proj-01b video.reel-video-el').getAttribute('src');
  assert.ok(vid01bSrc?.includes('/media/reels/ningkost-02-klitih.mp4'), `Unexpected 01B video src: ${vid01bSrc}`);
  const r01b = await fetch(new URL(vid01bSrc, BASE_URL).href, { method: 'HEAD' });
  assert.equal(r01b.status, 200, `01B reel returned HTTP ${r01b.status}`);
  await page.locator('#proj-01b .reel-close-btn').click();

  await page.locator('#proj-02a').scrollIntoViewIfNeeded();
  await page.locator('#proj-02a .reel-pill-btn', { hasText: 'Algoritma Scroll' }).click();
  await page.locator('#proj-02a .reel-play-overlay').click();
  await page.waitForSelector('#proj-02a video.reel-video-el');
  const vid02aSrc = await page.locator('#proj-02a video.reel-video-el').getAttribute('src');
  assert.ok(vid02aSrc?.includes('/media/reels/motion-algoritma-scroll.mp4'), `Unexpected 02A video src: ${vid02aSrc}`);
  const r02a = await fetch(new URL(vid02aSrc, BASE_URL).href, { method: 'HEAD' });
  assert.equal(r02a.status, 200, `02A reel returned HTTP ${r02a.status}`);
  await page.locator('#proj-02a .reel-close-btn').click();
  console.log('CHECK 12 PASS: 01B & 02A playable MP4 reels verified (HTTP 200 + click-to-play)');

  // CHECK 13: Hero above-the-fold at 1360x900
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(200);
  const heroBottom = await page.locator('.bh-hero-actions').evaluate((el) => el.getBoundingClientRect().bottom);
  assert.ok(heroBottom <= 910, `Hero actions pushed below fold at 1360x900: bottom=${Math.round(heroBottom)}px`);
  console.log(`CHECK 13 PASS: Hero fits cleanly above the fold at 1360x900 (bottom=${Math.round(heroBottom)}px)`);

  // CHECK 14: Editorial Works Index (#index) renders 8 rows, updates preview monitor on hover/focus, and hides in print
  await page.locator('#index').scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const indexRows = page.locator('#index .bwi-row');
  assert.equal(await indexRows.count(), 8, `Expected 8 editorial index rows, got ${await indexRows.count()}`);
  await indexRows.nth(4).hover(); // proj-03a
  await page.waitForTimeout(150);
  const preview3aSrc = await page.locator('#index .bwi-monitor-img').getAttribute('src');
  const preview3aLoaded = await page.locator('#index .bwi-monitor-img').evaluate((img) => img.complete && img.naturalWidth > 0);
  assert.ok(preview3aSrc?.includes('proj-03a'), `Expected preview monitor to switch to proj-03a, got ${preview3aSrc}`);
  assert.equal(preview3aLoaded, true, 'Preview monitor image failed to load for proj-03a');
  const badge3a = await page.locator('#index .bwi-monitor-code').textContent();
  assert.ok(badge3a?.includes('03A') && badge3a?.includes('35MM RAW'), `Unexpected monitor code badge: ${badge3a}`);
  await indexRows.nth(7).focus(); // proj-04b watch lab preview
  await page.waitForTimeout(250);
  const preview4bSrc = await page.locator('#index .bwi-monitor-img').getAttribute('src');
  const preview4bLoaded = await page.locator('#index .bwi-monitor-img').evaluate((img) => img.complete && img.naturalWidth > 0);
  assert.ok(preview4bSrc?.includes('proj-04b'), `Expected preview monitor to switch to proj-04b, got ${preview4bSrc}`);
  assert.equal(preview4bLoaded, true, 'Preview monitor image failed to load for proj-04b');
  await page.emulateMedia({ media: 'print' });
  await page.waitForTimeout(100);
  const indexPrintDisplay = await page.locator('#index').evaluate((el) => getComputedStyle(el).display);
  await page.emulateMedia({ media: 'screen' });
  assert.equal(indexPrintDisplay, 'none', `Expected #index hidden in print mode, got ${indexPrintDisplay}`);
  console.log('CHECK 14 PASS: Editorial Works Index (8 rows, hover/focus monitor sync, 04B preview, print-hidden)');

  // CHECK 15: Custom GLSL optical shader backdrop mounted inside Hero & Closing + zero // cyber-slash chrome
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(150);
  const shaderCanvases = await page.locator('[data-shader="optical-glsl"] canvas').evaluateAll((els) =>
    els.map((c) => ({ w: c.width, h: c.height }))
  );
  assert.equal(shaderCanvases.length, 2, `Expected 2 optical-glsl shader canvases, got ${shaderCanvases.length}`);
  assert.ok(shaderCanvases.every((c) => c.w > 0 && c.h > 0), 'One or more optical-glsl shader canvases have 0 size');
  const slashLeaks = await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('h1, h2, h3, .bh-slate-tag, .studio-header, .bwi-monitor-code'));
    return els.map((e) => e.textContent || '').filter((t) => t.includes('//'));
  });
  assert.deepEqual(slashLeaks, [], `Cyber-slash // leaked into visible chrome: ${slashLeaks.join(' | ')}`);
  console.log(`CHECK 15 PASS: Monochrome GLSL grain active (${shaderCanvases.length} shader, 4 total WebGL) & 0 // slash chrome`);

  // CHECK 16: Zero console/page errors
  assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join(' | ')}`);
  assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join(' | ')}`);
  console.log('CHECK 16 PASS: 0 console errors & 0 page errors');
  console.log('E2E VERIFICATION COMPLETE: 16/16 CHECKS PASSED');
} finally {
  await browser.close();
}
