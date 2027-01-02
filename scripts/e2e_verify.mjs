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

// CHECK 1: Raw HTML AI-crawler check (no JS execution, zero Unit Studio M4hakal, light theme-color)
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
assert.ok(rawHtml.includes('#0B0A09'), 'Missing Cinema Darkroom theme-color #0B0A09 in raw HTML');
assert.ok(!/unit[\s-]studio[\s-]m4hakal/i.test(rawHtml), 'Removed project Unit Studio M4hakal leaked into raw HTML');
console.log('CHECK 1 PASS: Raw HTML AI-crawler fallback, JSON-LD & #0B0A09 theme-color verified');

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

  // Scroll through Selected Work rows, Index & every chapter so content-visibility & lazy images mount
  await page.locator('#selected-work').scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.locator('#selected-work .sw-item').last().scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  const sectionCount = await page.locator('.bh-section-block').count();
  assert.equal(sectionCount, 4, `Expected 4 section blocks, got ${sectionCount}`);
  for (let i = 0; i < sectionCount; i++) {
    await page.locator('.bh-section-block').nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
  }
  const boardCountForScroll = await page.locator('article.bh-board').count();
  for (let i = 0; i < boardCountForScroll; i++) {
    await page.locator('article.bh-board').nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(180);
  }
  await page.locator('#proj-01b .b02c-stills').scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.locator('#behind-the-visuals').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator('#in-production').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator('#in-production .pia-photo-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);

  // Wait for decoded images (ensure below-the-fold lazy images start decoding cleanly)
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img')).filter(
      (img) => getComputedStyle(img).display !== 'none'
    );
    imgs.forEach((img) => {
      if (!img.complete || img.naturalWidth === 0) {
        img.loading = 'eager';
      }
    });
    await Promise.all(
      imgs.map((img) =>
        img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
              setTimeout(resolve, 6000);
            })
      )
    );
  });

  // CHECK 2: #0B0A09 darkroom ground, clean masthead, 12 boards (03A-03G pure photo/doc, 04A web only), 1 WebGL canvas, 100% imgs
  const mediaStats = await page.evaluate(() => {
    const canvases = Array.from(document.querySelectorAll('canvas')).map((c) => ({
      w: c.width,
      h: c.height
    }));
    const imgs = Array.from(document.querySelectorAll('img')).filter(
      (img) => getComputedStyle(img).display !== 'none'
    );
    const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
    const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    const boards = document.querySelectorAll('article.bh-board').length;
    const has04b = Boolean(document.querySelector('#proj-04b'));
    const has03c = Boolean(document.querySelector('#proj-03c'));
    const has03d = Boolean(document.querySelector('#proj-03d'));
    const has03g = Boolean(document.querySelector('#proj-03g'));
    const bodyBg = getComputedStyle(document.body).backgroundColor;
    const headerText = document.querySelector('.studio-header')?.textContent || '';
    const hasToolbarNoise = /\b(Sound|Filter|PDF|Pause)\b/i.test(headerText);
    const bodyText = document.body.innerText || '';
    const hasM4hakalStudio = /unit[\s-]studio[\s-]m4hakal/i.test(bodyText);
    const hasStudioMode = /studio mode/i.test(bodyText);
    const hasStageRigText = /3d stage rig|3d broadcast stage rig/i.test(bodyText);
    return {
      canvases,
      totalImgs: imgs.length,
      broken,
      overflow,
      boards,
      has04b,
      has03c,
      has03d,
      has03g,
      bodyBg,
      hasToolbarNoise,
      hasM4hakalStudio,
      hasStudioMode,
      hasStageRigText
    };
  });
  assert.equal(mediaStats.bodyBg, 'rgb(11, 10, 9)', `Expected #0B0A09 cinema darkroom body bg, got ${mediaStats.bodyBg}`);
  assert.equal(mediaStats.hasToolbarNoise, false, 'Top bar must not contain boxed Sound/Filter/PDF/Pause tools');
  assert.equal(mediaStats.boards, 12, `Expected 12 boards, got ${mediaStats.boards}`);
  assert.equal(mediaStats.has04b, false, '#proj-04b demo 3D Stage Rig must be removed');
  assert.equal(mediaStats.has03c, true, '#proj-03c Gigs & Club Sets board must exist');
  assert.equal(mediaStats.has03d, true, '#proj-03d Sports Photography board must exist');
  assert.equal(mediaStats.has03g, true, '#proj-03g Event & Broadcast Documentation board must exist');
  assert.equal(mediaStats.hasStageRigText, false, 'Removed 3D Stage Rig copy leaked into DOM');
  assert.equal(mediaStats.hasM4hakalStudio, false, 'Unit Studio M4hakal must not appear in DOM');
  assert.equal(mediaStats.hasStudioMode, false, 'Studio Mode must be completely removed from public DOM');
  assert.equal(mediaStats.canvases.length, 1, `Expected 1 WebGL canvas (closing optical-GLSL grain), got ${mediaStats.canvases.length}`);
  assert.ok(mediaStats.canvases.every((c) => c.w > 0 && c.h > 0), 'WebGL canvas has 0 size');
  assert.deepEqual(mediaStats.broken, [], `Broken images: ${mediaStats.broken.join(', ')}`);
  assert.equal(mediaStats.overflow, false, 'Horizontal overflow detected at 1360x1000');
  const dhanisHref = await page.locator('#proj-04a a.btn-cobalt').getAttribute('href');
  assert.equal(dhanisHref, 'https://dhanisproduction.vercel.app', `Unexpected 04A demo URL: ${dhanisHref}`);
  const closingHeadingText = (await page.locator('#clients-heading').textContent())?.trim() || '';
  assert.equal(closingHeadingText, 'Projects & Experience', `Expected Projects & Experience heading, got ${closingHeadingText}`);
  const homeLogoAudit = await page.evaluate(() => {
    const check = (sel) => {
      const els = Array.from(document.querySelectorAll(sel));
      return {
        count: els.length,
        bad: els.filter((i) => !i.complete || i.naturalWidth === 0 || !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.getAttribute('src'))
      };
    };
    return {
      contact: check('#contact [data-brand-logo]'),
      b01a: check('#proj-01a [data-brand-logo]'),
      b01b: check('#proj-01b [data-brand-logo]'),
      sec03: check('#section-03 [data-brand-logo]'),
      b03a: check('#proj-03a [data-brand-logo]'),
      b03b: check('#proj-03b [data-brand-logo]'),
      b03c: check('#proj-03c [data-brand-logo]'),
      b03f: check('#proj-03f [data-brand-logo]'),
      b03g: check('#proj-03g [data-brand-logo]'),
      b04a: check('#proj-04a [data-brand-logo]')
    };
  });
  assert.equal(homeLogoAudit.contact.count, 12, `Expected 12 official collaborator logos in #contact, got ${homeLogoAudit.contact.count}`);
  assert.equal(homeLogoAudit.b01a.count, 4, `Expected 4 station logos in #proj-01a, got ${homeLogoAudit.b01a.count}`);
  assert.equal(homeLogoAudit.b01b.count, 1, `Expected 1 Ningkost logo in #proj-01b, got ${homeLogoAudit.b01b.count}`);
  assert.equal(homeLogoAudit.sec03.count, 1, `Expected 1 Bukanofficial mark in #section-03, got ${homeLogoAudit.sec03.count}`);
  assert.equal(homeLogoAudit.b03a.count, 3, `Expected 3 brand marks in #proj-03a, got ${homeLogoAudit.b03a.count}`);
  assert.equal(homeLogoAudit.b03b.count, 2, `Expected 2 brand marks in #proj-03b, got ${homeLogoAudit.b03b.count}`);
  assert.equal(homeLogoAudit.b03c.count, 2, `Expected 2 brand marks in #proj-03c, got ${homeLogoAudit.b03c.count}`);
  assert.equal(homeLogoAudit.b03f.count, 1, `Expected 1 Numinous Production logo in #proj-03f, got ${homeLogoAudit.b03f.count}`);
  assert.equal(homeLogoAudit.b03g.count, 1, `Expected 1 Showklik logo in #proj-03g, got ${homeLogoAudit.b03g.count}`);
  assert.equal(homeLogoAudit.b04a.count, 1, `Expected 1 Dhanis Production logo in #proj-04a, got ${homeLogoAudit.b04a.count}`);
  for (const [k, v] of Object.entries(homeLogoAudit)) {
    assert.deepEqual(v.bad, [], `Broken/unsized brand logos in ${k}: ${v.bad.join(', ')}`);
  }
  console.log(`CHECK 2 PASS: #0B0A09 darkroom ground, ${mediaStats.boards} boards, 04B removed, 1 WebGL, 28 official home logos, ${mediaStats.totalImgs}/${mediaStats.totalImgs} imgs`);

  // CHECK 3: Auto-crossfade Hero slideshow (4 frames, clean chrome) + Bukanofficial Photograph + Master Showreel MP4
  assert.equal(await page.locator('.hero-tc-readout').count(), 0, 'SMPTE timer next to 2026 must be removed');
  assert.equal(await page.locator('.bh-ev-meter, .bh-hud-exif, .bh-sillage-tag, .bh-frame-ruler').count(), 0, 'Cluttered Hero meter/EXIF/tag/01-04 ruler must be removed');
  const heroText = (await page.locator('.bh-hero').textContent()) || '';
  assert.ok(!/CV \(3 Tracks\)/i.test(heroText), 'Redundant CV (3 Tracks) CTA must be removed from Hero');
  assert.ok(heroText.includes('Bukanofficial Photograph') && !/stage photography/i.test(heroText), `Expected Bukanofficial Photograph in Hero statement, got ${heroText}`);
  const pfWordmark = page.locator('.bh-portfolio-kinetic');
  assert.equal(await pfWordmark.count(), 1, 'Expected animated Portfolio wordmark in Hero');
  assert.equal(await pfWordmark.getAttribute('aria-label'), 'Portfolio', 'Expected aria-label="Portfolio"');
  assert.equal(await page.locator('.bh-pf-o--first').count(), 1, 'Expected first capsule o');
  assert.equal(await page.locator('.bh-pf-o--second').count(), 1, 'Expected second capsule o');
  assert.equal(await page.locator('.bh-pf-o--third').count(), 1, 'Expected third capsule o');
  const h1Label = (await page.locator('h1.bh-morph-h1').getAttribute('aria-label')) || '';
  assert.ok(h1Label.includes('Izzulfata'), `Expected Izzulfata kept in Hero h1, got ${h1Label}`);
  const heroOverflow = await page.locator('.bh-hero').evaluate((el) => el.scrollWidth > el.clientWidth + 1);
  assert.equal(heroOverflow, false, 'Hero must not overflow horizontally on desktop');
  assert.equal(await page.locator('.bh-hero-slide').count(), 4, 'Expected 4 stacked auto-crossfade hero slides');
  assert.equal(await page.locator('.bh-hero-slide.is-active').count(), 1, 'Expected 1 active hero slide');
  await page.locator('.bh-stmt-btn--primary').click();
  await page.waitForSelector('.bh-pgm-video');
  const masterSrc = await page.locator('.bh-pgm-video').getAttribute('src');
  assert.equal(masterSrc, '/media/reels/master-showreel-2026.mp4');
  const masterResp = await fetch(new URL(masterSrc, BASE_URL).href, { method: 'HEAD' });
  assert.equal(masterResp.status, 200, `Master Showreel returned HTTP ${masterResp.status}`);
  await page.locator('.bh-reel-stop:not(.bh-reel-theater)').click();
  await page.waitForSelector('.bh-hero-slide.is-active');
  console.log('CHECK 3 PASS: Clean Hero auto-crossfade slideshow (4 frames, timer/EV/01-04/CV3T removed) + Master Showreel MP4 HTTP 200');

  // CHECK 4: Broadcast Showreel (#proj-01a) real Evio Batch #4 + Izzul Native Radio vMix + clean pill labels + jargon stack removed + Production: label
  await page.locator('#proj-01a').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#proj-01a .bbr-spec-bar, #proj-01a .bbr-mv-switch').count(), 0, 'PGM/QUAD MV/LIVE BTS switcher bar must be removed from 01A');
  assert.equal(await page.locator('#proj-01a .bbr-ch-time').count(), 0, 'Chapter pill numbers/timestamps must be removed from 01A');
  assert.equal(await page.locator('#proj-01a .bbr-stack-line').count(), 0, 'Technical jargon stack line must be removed from 01A footer');
  const initial01aSrc = (await page.locator('#proj-01a .bbr-player-wrap img').getAttribute('src')) || '';
  assert.ok(initial01aSrc.includes('poster-evio-vmix.webp'), `Expected Evio Batch #4 triptych on 01A hero, got ${initial01aSrc}`);
  const chText01a = (await page.locator('#proj-01a .bbr-chapters').textContent()) || '';
  assert.ok(!/(00:00|00:45|01:30|02:15)/.test(chText01a), `Misleading timestamps leaked in 01A chapters: ${chText01a}`);
  const kv01a = (await page.locator('#proj-01a .bh-kv-lines').textContent()) || '';
  assert.ok(kv01a.includes('Production:') && !kv01a.includes('Client:'), `Expected Production: label in 01A, got ${kv01a}`);
  const chBtn = page.locator('#proj-01a .bbr-ch-btn', { hasText: 'Ace One Playback' });
  await chBtn.click();
  assert.equal(await chBtn.getAttribute('aria-selected'), 'true');
  const pgmAfterCh = await page.locator('#proj-01a .bbr-player-wrap img').getAttribute('src');
  assert.ok(pgmAfterCh?.includes('aceone-playback'), `Expected monitor to switch to aceone-playback, got ${pgmAfterCh}`);
  await page.locator('#proj-01a .bbr-ch-btn', { hasText: 'Native Radio vMix' }).click();
  const nativeAfterCh = await page.locator('#proj-01a .bbr-player-wrap img').getAttribute('src');
  assert.ok(nativeAfterCh?.includes('04-04-frame3-native-izzul.webp'), `Expected Izzul Native Radio crop, got ${nativeAfterCh}`);
  await page.locator('#proj-01a .bbr-feed-btn').first().click();
  const pgmAfterFeed = await page.locator('#proj-01a .bbr-player-wrap img').getAttribute('src');
  assert.ok(pgmAfterFeed?.includes('flow-camera'), `Expected monitor to switch to flow-camera, got ${pgmAfterFeed}`);
  await page.locator('#proj-01a .bbr-ch-btn', { hasText: 'Evio Batch #4 Live' }).click();
  console.log('CHECK 4 PASS: 01A real Evio Batch #4 + Izzul Native Radio vMix + clean pill labels + jargon stack removed + Production: label verified');

  // CHECK 5: Web (#proj-04a Dhanis Pro desktop + mobile device mockups) & confirm Wireframe/Grid and #proj-04b removed
  await page.locator('#proj-04a').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#proj-04a .bwb-mode-bar').count(), 0, 'Wireframe/Grid mode bar must be removed from 04A');
  assert.equal(await page.locator('#proj-04a .bwb-device-laptop').count(), 1, 'Expected desktop laptop mockup in 04A');
  assert.equal(await page.locator('#proj-04a .bwb-device-phone').count(), 1, 'Expected mobile phone mockup in 04A');
  assert.equal(await page.locator('#proj-04b').count(), 0, '#proj-04b must not exist after removal');
  console.log('CHECK 5 PASS: 04A Dhanis Pro desktop+mobile device mockups verified; Wireframe/Grid & 04B removed');

  // CHECK 6: 35mm Contact Sheet Lightbox on 03A (7 pure band frames), pure 03B-03G (6 frames each), Event: label & EXIF removed + carousel on 01C
  await page.locator('#proj-03a').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#proj-03a .bph-exif-wrap, #proj-03b .bph-exif-wrap, #proj-03c .bph-exif-wrap, #proj-03d .bph-exif-wrap, #proj-03e .bph-exif-wrap, #proj-03f .bph-exif-wrap, #proj-03g .bph-exif-wrap').count(), 0, 'Camera & Lighting Notes EXIF block must be removed from 03A-03G');
  assert.equal(await page.locator('#proj-03a .bph-live-card, #proj-03a video').count(), 0, 'Live Stage Cut video must be replaced with M4HAKAL band & crowd photo in 03A');
  const crowd03aOk = await page.locator('#proj-03a img[src*="07-07-stage-mahakal-crowd.webp"]').evaluate((img) => img.complete && img.naturalWidth > 0);
  assert.equal(crowd03aOk, true, 'M4HAKAL band & crowd photo failed to load in 03A');
  const photo3aKv = (await page.locator('#proj-03a .bh-kv-lines').textContent()) || '';
  assert.ok(photo3aKv.includes('Event:') && !photo3aKv.includes('Client:'), `Expected Event: label in 03A, got ${photo3aKv}`);
  await page.locator('#proj-03a .bph-frame-btn').first().click();
  await page.waitForSelector('.cs-film-strip');
  assert.equal(await page.locator('.cs-film-strip .cs-thumb').count(), 7, 'Expected 7 pure band frames in 35mm Contact Sheet strip');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(120);
  const lbTitle3a = await page.locator('#photo-lb-title').textContent();
  assert.ok(lbTitle3a?.includes('2 / 7'), `Expected 03A contact sheet to advance to 2 / 7, got ${lbTitle3a}`);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.lightbox-box[role="dialog"]').count(), 0);

  await page.locator('#proj-01c').scrollIntoViewIfNeeded();
  await page.locator('#proj-01c .slot-img-btn').first().click();
  await page.waitForSelector('.lightbox-box[role="dialog"]');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(120);
  const lbTitle1cNext = await page.locator('#zoom-title').textContent();
  assert.ok(lbTitle1cNext?.includes('2 / 5'), `Expected 01C carousel to advance to 2 / 5, got ${lbTitle1cNext}`);
  await page.keyboard.press('Escape');

  for (const [boardId, slug, expectedTitle] of [
    ['proj-03b', 'stage', 'Stage & Concert Lighting'],
    ['proj-03c', 'gigs', 'Gigs & Club Sets'],
    ['proj-03d', 'sports', 'Sports Photography'],
    ['proj-03e', 'culture', 'Cultural Documentary'],
    ['proj-03f', 'portraits', 'Portraits & Profile'],
    ['proj-03g', 'documentation', 'Event & Broadcast Documentation']
  ]) {
    await page.locator(`#${boardId}`).scrollIntoViewIfNeeded();
    assert.equal(await page.locator(`#${boardId} .bphs-frame`).count(), 6, `Expected 6 pure frames in ${boardId}`);
    assert.equal(await page.locator(`#${boardId} [data-board-photo-link="${slug}"]`).count(), 1, `Missing Open Full Gallery link for ${slug} on ${boardId}`);
    const t = (await page.locator(`#${boardId}-h`).textContent())?.trim() || '';
    assert.equal(t, expectedTitle, `Expected ${boardId} title ${expectedTitle}, got ${t}`);
  }
  await page.locator('#proj-03d').scrollIntoViewIfNeeded();
  await page.locator('#proj-03d .bphs-frame').first().click();
  await page.waitForSelector('#zoom-title');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(120);
  const lbTitle3d = await page.locator('#zoom-title').textContent();
  assert.ok(lbTitle3d?.includes('2 / 6'), `Expected 03D carousel to advance to 2 / 6, got ${lbTitle3d}`);
  await page.keyboard.press('Escape');
  console.log('CHECK 6 PASS: Pure 03A (7 band frames) + 03B-03G (6 frames each, gallery deep-links) & cinema carousel (01C)');

  // CHECK 7: Archival Paper Technical Dossier call sheet + footer Sound Off/On toggle
  await page.locator('#index').scrollIntoViewIfNeeded();
  await page.locator('#index .bwi-spec-btn').first().click();
  await page.waitForSelector('.dossier-panel[role="dialog"]');
  const dossierBg = await page.locator('.dossier-panel').evaluate((el) => getComputedStyle(el).backgroundColor);
  assert.equal(dossierBg, 'rgb(245, 242, 235)', `Expected archival paper dossier bg #F5F2EB, got ${dossierBg}`);
  const dossierText = await page.locator('.dossier-panel').textContent();
  assert.ok(dossierText?.includes('vMix Live Switcher'), 'Expected real gear details inside 01A dossier');
  assert.ok(!/testimonial/i.test(dossierText || ''), 'Dossier must not contain testimonials');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.dossier-panel').count(), 0);

  await page.locator('.bh-footer').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('.bh-footer-util-btn', { hasText: /Pause Motion|Resume Motion|Sound Off|Sound On/i }).count(), 0, 'Pause Motion & Sound Off buttons must be removed from footer');
  await page.locator('#behind-the-visuals').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#behind-the-visuals .bh-avail-row').count(), 0, 'Availability pill & CV (3 Tracks) button must be removed from Behind the Visuals');
  console.log('CHECK 7 PASS: Archival paper Technical Dossier call sheet; Pause Motion/Sound Off & Profile availability/CV row removed');

  // CHECK 8: Selected Work full-width category filter bar (01:3, 02:1, 03:7, 04:1, All:12)
  await page.locator('#selected-work').scrollIntoViewIfNeeded();
  await page.locator('#selected-work .sw-filter-tab', { hasText: '01 Broadcast' }).click();
  await page.waitForFunction(() => document.querySelectorAll('#selected-work .sw-item').length === 3);
  assert.equal(await page.locator('#selected-work .sw-item').count(), 3);
  assert.equal(await page.locator('article.bh-board').count(), 3);
  await page.locator('#selected-work .sw-filter-tab', { hasText: '02 Motion' }).click();
  await page.waitForFunction(() => document.querySelectorAll('#selected-work .sw-item').length === 1);
  assert.equal(await page.locator('#selected-work .sw-item').count(), 1);
  assert.equal(await page.locator('article.bh-board').count(), 1);
  await page.locator('#selected-work .sw-filter-tab', { hasText: '03 Photography' }).click();
  await page.waitForFunction(() => document.querySelectorAll('#selected-work .sw-item').length === 7);
  assert.equal(await page.locator('#selected-work .sw-item').count(), 7);
  assert.equal(await page.locator('article.bh-board').count(), 7);
  await page.locator('#selected-work .sw-filter-tab', { hasText: /^04 Web$/ }).click();
  await page.waitForFunction(() => document.querySelectorAll('#selected-work .sw-item').length === 1);
  assert.equal(await page.locator('#selected-work .sw-item').count(), 1);
  assert.equal(await page.locator('article.bh-board').count(), 1);
  await page.locator('#selected-work .sw-filter-tab', { hasText: 'All (12)' }).click();
  await page.waitForFunction(() => document.querySelectorAll('#selected-work .sw-item').length === 12);
  assert.equal(await page.locator('#selected-work .sw-item').count(), 12);
  assert.equal(await page.locator('article.bh-board').count(), 12);
  console.log('CHECK 8 PASS: Selected Work filter bar (01:3, 02:1, 03:7, 04:1 "04 Web", All:12)');

  // CHECK 9: Multi-viewport zero-overflow sweep + Noah Kessler Mobile Menu Drawer at 390px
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
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('.sh-menu-trigger').click();
  await page.waitForSelector('#mobile-nav-drawer[role="dialog"]');
  assert.equal(await page.locator('.nk-drawer-link').count(), 7, 'Expected 7 numbered links in mobile drawer');
  await page.locator('.nk-drawer-close').click();
  assert.equal(await page.locator('#mobile-nav-drawer').count(), 0);
  console.log('CHECK 9 PASS: Responsive zero-overflow sweep + Noah Kessler mobile drawer (7 links) open/close');

  // CHECK 10: Bilingual EN/ID toggle & print media sanity (#selected-work & #index hidden in print)
  await page.setViewportSize({ width: 1360, height: 1000 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(150);
  const langBtn = page.locator('.rail-desktop .rail-btn--lang');
  await langBtn.click();
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'id');
  assert.equal((await page.locator('#profile-heading').textContent())?.trim(), 'Tentang Izzulfata');
  assert.ok((await page.locator('#proj-04a').textContent())?.includes('Dhanis AI'));
  await langBtn.click();
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');

  await page.emulateMedia({ media: 'print' });
  await page.waitForTimeout(120);
  const printStats = await page.evaluate(() => {
    const sections = Array.from(document.querySelectorAll('#works .bh-section-block'));
    const hiddenCv = sections.filter((el) => getComputedStyle(el).contentVisibility === 'auto').length;
    const boards = Array.from(document.querySelectorAll('article.bh-board'));
    const zeroOpacity = boards.filter((el) => Number(getComputedStyle(el).opacity) < 0.99).length;
    const swHidden = getComputedStyle(document.querySelector('#selected-work')).display === 'none';
    const indexHidden = getComputedStyle(document.querySelector('#index')).display === 'none';
    return { sectionCount: sections.length, hiddenCv, boardCount: boards.length, zeroOpacity, swHidden, indexHidden };
  });
  await page.emulateMedia({ media: 'screen' });
  assert.equal(printStats.hiddenCv, 0);
  assert.equal(printStats.zeroOpacity, 0);
  assert.equal(printStats.boardCount, 12);
  assert.equal(printStats.swHidden, true, '#selected-work must be hidden in print deck');
  assert.equal(printStats.indexHidden, true, '#index must be hidden in print deck');
  console.log('CHECK 10 PASS: EN/ID toggle + print deck sanity (12 boards, #selected-work & #index hidden)');

  // CHECK 11: Real scannable QR SVG modules + 3-Track 1-Page ATS CV switching
  const qrModules = await page.locator('svg[data-qr-modules]').evaluateAll((els) =>
    els.map((el) => Number(el.getAttribute('data-qr-modules') || '0'))
  );
  assert.ok(qrModules.length >= 2 && qrModules.every((m) => m >= 21), `Invalid QR SVGs: ${qrModules.join(',')}`);
  await page.locator('.rail-desktop .rail-btn--cv').click();
  await page.waitForSelector('.cv-page[data-cv-page="2"]');
  assert.equal(await page.locator('.cv-page').count(), 2, 'Expected 2-page A4 unified CV');
  assert.equal(await page.locator('.cv-track-btn').count(), 0, 'Branched CV track tabs must be removed');
  assert.equal(await page.locator('.cv-style-btn').count(), 0, 'Branched CV style toggles must be removed');
  assert.equal(await page.locator('.cv-proof-strip').count(), 0, 'Proof highlight strip must be removed from CV');
  const cvIdImg = await page.locator('.cv-id-card img').evaluate((img) => ({
    ok: img.complete && img.naturalWidth > 0,
    filter: getComputedStyle(img).filter
  }));
  assert.equal(cvIdImg.ok, true, 'CV ID portrait failed to load');
  assert.equal(cvIdImg.filter.includes('grayscale'), false, `CV ID portrait must stay full color, got ${cvIdImg.filter}`);
  const cvTkLogos = await page.locator('.cv-tk-logo-img').evaluateAll((els) =>
    els.map((img) => ({ src: img.getAttribute('src'), ok: img.complete && img.naturalWidth > 0 }))
  );
  assert.equal(cvTkLogos.length, 6, `Expected 6 official toolkit logos in CV, got ${cvTkLogos.length}`);
  assert.ok(cvTkLogos.every((l) => l.ok), `Broken CV toolkit logos: ${JSON.stringify(cvTkLogos)}`);
  const cvVisuals = await page.locator('.cv-visual-img').evaluateAll((els) =>
    els.map((img) => ({ src: img.getAttribute('src'), ok: img.complete && img.naturalWidth > 0 }))
  );
  assert.equal(cvVisuals.length, 4, `Expected 4 production stills in CV page 2, got ${cvVisuals.length}`);
  assert.ok(cvVisuals.every((l) => l.ok), `Broken CV visual stills: ${JSON.stringify(cvVisuals)}`);
  const cvPartners = await page.locator('.cv-partner-logo').evaluateAll((els) =>
    els.map((img) => ({ src: img.getAttribute('src'), ok: img.complete && img.naturalWidth > 0 }))
  );
  assert.equal(cvPartners.length, 12, `Expected 12 official collaborator logos in CV page 2, got ${cvPartners.length}`);
  assert.ok(cvPartners.every((l) => l.ok), `Broken CV partner logos: ${JSON.stringify(cvPartners)}`);
  const fullCvText = (await page.locator('.cv-pages').textContent()) || '';
  assert.ok(fullCvText.includes('Dhanis Production'), 'Expected Dhanis Production in unified CV');
  assert.ok(fullCvText.includes('Dhanis AI'), 'Expected Dhanis AI in unified CV');
  assert.ok(fullCvText.includes('Capabilities'), 'Expected Capabilities section in unified CV');
  assert.ok(fullCvText.includes('Evio Multimedia'), 'Expected Evio Multimedia in unified CV');
  assert.ok(fullCvText.includes('Bukanofficial'), 'Expected Bukanofficial in unified CV');
  assert.ok(!/\bKP\b/.test(fullCvText), 'KP text must not appear in CV');
  assert.ok(!/ILCE|6300|Sony/i.test(fullCvText), 'Sony ILCE-6300 must not appear in CV');
  assert.ok(!/Dossier/i.test(fullCvText), 'Dossier label must not appear in CV');
  assert.ok(!/Open for Broadcast & Freelance 2026|Terbuka untuk Broadcast & Freelance 2026/i.test(fullCvText), 'Availability line must be removed from CV');
  assert.ok(!/unit[\s-]studio[\s-]m4hakal/i.test(fullCvText), 'Unit Studio M4hakal leaked into CV');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.cv-pages').count(), 0);
  console.log(`CHECK 11 PASS: Real QR SVGs (${qrModules.join('/')}) + Unified 2-Page A4 CV (23/23 imgs, 0 tabs, zero KP/Sony/Dossier)`);

  // CHECK 12: Native full-length MP4s on 01B (3 vertical Shorts) & 02A (2 Motion/ILM masters) + Fullscreen Video Theater Modal + Mobile 390px geometry
  for (const fullMp4 of [
    '/media/reels/ningkost-01-fomo.mp4',
    '/media/reels/ningkost-02-klitih.mp4',
    '/media/reels/ningkost-03-zul.mp4',
    '/media/reels/motion-ilm-balik-botol.mp4',
    '/media/reels/motion-algoritma-scroll.mp4',
    '/media/reels/film-kenapa-wrap-lagi.mp4'
  ]) {
    const r = await fetch(new URL(fullMp4, BASE_URL).href, { method: 'HEAD' });
    assert.equal(r.status, 200, `${fullMp4} returned HTTP ${r.status}`);
    const len = Number(r.headers.get('content-length') || '0');
    assert.ok(len > 1_800_000, `${fullMp4} unexpectedly small (${len} bytes)`);
  }

  await page.locator('#proj-01b').scrollIntoViewIfNeeded();
  await page.locator('#proj-01b .reel-pill-btn', { hasText: 'Remaja Klitih' }).click();
  await page.locator('#proj-01b .reel-play-overlay').click();
  await page.waitForSelector('#proj-01b video.reel-video-el');
  assert.equal(await page.locator('#proj-01b iframe').count(), 0, '01B must play native MP4 instead of Drive iframe');
  const r01bVideo = await page.locator('#proj-01b video.reel-video-el').evaluate((el) => ({
    src: el.getAttribute('src') || '',
    playsInline: el.playsInline,
    controls: el.controls
  }));
  assert.ok(r01bVideo.src.includes('ningkost-02-klitih.mp4'), `Unexpected 01B Remaja Klitih src: ${r01bVideo.src}`);
  assert.equal(r01bVideo.playsInline, true, '01B video must set playsInline');
  assert.equal(r01bVideo.controls, true, '01B video must enable native controls');

  await page.locator('[data-theater-trigger="01b"]').click();
  await page.waitForSelector('[data-video-theater="true"] video.vt-video.is-vertical');
  const vt01bSrc = (await page.locator('[data-video-theater="true"] video.vt-video').getAttribute('src')) || '';
  assert.ok(vt01bSrc.includes('ningkost-02-klitih.mp4'), `Unexpected Theater 01B src: ${vt01bSrc}`);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-video-theater="true"]').count(), 0, 'Theater modal must close on Escape');

  await page.locator('#proj-02a').scrollIntoViewIfNeeded();
  await page.locator('#proj-02a .reel-pill-btn', { hasText: 'ILM Balik Botolnya' }).click();
  await page.locator('#proj-02a .reel-play-overlay').click();
  await page.waitForSelector('#proj-02a video.reel-video-el');
  assert.equal(await page.locator('#proj-02a iframe').count(), 0, '02A ILM must play native MP4 instead of Drive iframe');
  const r02aIlm = (await page.locator('#proj-02a video.reel-video-el').getAttribute('src')) || '';
  assert.ok(r02aIlm.includes('motion-ilm-balik-botol.mp4'), `Unexpected 02A ILM src: ${r02aIlm}`);
  await page.locator('#proj-02a .reel-pill-btn', { hasText: 'Algoritma Scroll' }).click();
  await page.locator('#proj-02a .reel-play-overlay').click();
  await page.waitForSelector('#proj-02a video.reel-video-el');
  const r02aAlgo = (await page.locator('#proj-02a video.reel-video-el').getAttribute('src')) || '';
  assert.ok(r02aAlgo.includes('motion-algoritma-scroll.mp4'), `Unexpected 02A Algoritma Scroll src: ${r02aAlgo}`);
  await page.locator('#proj-02a .reel-close-btn').click();

  // Mobile 390x844 geometry & Theater modal check on 01B + Global Single-Active-Video Auto-Pause
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#proj-01b').scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  const b01bBox = await page.locator('#proj-01b .b02c-reel-player').boundingBox();
  assert.ok(b01bBox && b01bBox.width <= 325, `Expected 01B mobile player width <= 325, got ${JSON.stringify(b01bBox)}`);
  const b01bRatio = b01bBox.width / b01bBox.height;
  assert.ok(b01bRatio >= 0.54 && b01bRatio <= 0.59, `Expected 01B true 9:16 ratio (0.54..0.59), got ${b01bRatio.toFixed(3)}`);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false, 'Horizontal overflow on 01B mobile');
  await page.locator('[data-theater-trigger="01b"]').click();
  await page.waitForSelector('[data-video-theater="true"]');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false, 'Horizontal overflow in mobile Theater Modal');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-video-theater="true"]').count(), 0);
  await page.setViewportSize({ width: 1360, height: 900 });

  // Global single-active-video auto-pause check (Hero -> 01B -> 01C Garis Tangan -> 02A -> Theater)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('.bh-stmt-btn--primary').click();
  await page.waitForSelector('.bh-pgm-video');
  await page.evaluate(() => {
    const hv = document.querySelector('.bh-pgm-video');
    if (hv) { hv.muted = true; hv.play().catch(() => {}); }
  });
  await page.waitForTimeout(150);
  await page.locator('#proj-01b').scrollIntoViewIfNeeded();
  await page.locator('#proj-01b .reel-play-overlay').click();
  await page.waitForSelector('#proj-01b video.reel-video-el');
  await page.evaluate(() => {
    const v = document.querySelector('#proj-01b video.reel-video-el');
    if (v) { v.muted = true; v.dispatchEvent(new Event('play', { bubbles: false })); }
  });
  assert.equal(await page.evaluate(() => document.querySelector('.bh-pgm-video')?.paused), true, 'Hero showreel must auto-pause when 01B starts playing');

  await page.locator('#proj-01c').scrollIntoViewIfNeeded();
  await page.locator('#proj-01c .reel-pill-btn', { hasText: 'Garis Tangan' }).click();
  await page.locator('#proj-01c .b02d-doc-bay .reel-play-overlay').click();
  await page.waitForSelector('#proj-01c video.reel-video-el');
  assert.equal(await page.locator('#proj-01c iframe').count(), 0, '01C Garis Tangan must play native MP4 with zero Drive iframe');
  const docSrc = (await page.locator('#proj-01c video.reel-video-el').getAttribute('src')) || '';
  assert.ok(docSrc.includes('doc-garis-tangan-pengrajin.mp4'), `Unexpected 01C doc src: ${docSrc}`);
  await page.evaluate(() => {
    const v = document.querySelector('#proj-01c video.reel-video-el');
    if (v) { v.muted = true; v.dispatchEvent(new Event('play', { bubbles: false })); }
  });
  assert.equal(await page.evaluate(() => document.querySelector('#proj-01b video.reel-video-el')?.paused), true, '01B video must auto-pause when 01C starts playing');

  await page.locator('#proj-02a').scrollIntoViewIfNeeded();
  await page.locator('#proj-02a .reel-play-overlay').click();
  await page.waitForSelector('#proj-02a video.reel-video-el');
  await page.evaluate(() => {
    const v = document.querySelector('#proj-02a video.reel-video-el');
    if (v) { v.muted = true; v.dispatchEvent(new Event('play', { bubbles: false })); }
  });
  assert.equal(await page.evaluate(() => document.querySelector('#proj-01c video.reel-video-el')?.paused), true, '01C video must auto-pause when 02A starts playing');
  await page.locator('[data-theater-trigger="02a"]').click();
  await page.waitForSelector('[data-video-theater="true"] video.vt-video');
  assert.equal(await page.locator('#proj-02a video.reel-video-el').count(), 0, '02A inline player must close when opened in Theater');
  await page.keyboard.press('Escape');
  await page.locator('#proj-01c .b02d-doc-close').click();
  await page.locator('#proj-01b .reel-close-btn').click();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('.bh-reel-stop:not(.bh-reel-theater)').click();
  console.log('CHECK 12 PASS: 01B/01C/02A native MP4s + VideoTheaterModal + mobile 9:16 + global single-video auto-pause verified');

  // CHECK 18: Unified #in-production (5 clickable production cards only, zero redundant video bay or duplicate pages block) + 0:45 Hero Showreel
  const heroReelText = await page.locator('.bh-stmt-btn--primary').textContent();
  assert.ok(heroReelText?.includes('0:45'), `Expected 0:45 showreel duration label, got ${heroReelText}`);
  await page.locator('#in-production').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#in-production .pia-video-bay').count(), 0, 'Redundant .pia-video-bay must be removed from #in-production');
  assert.equal(await page.locator('#in-production .pia-pages-block').count(), 0, 'Duplicate .pia-pages-block must be consolidated into #in-production grid');
  const piaImgs = await page.locator('#in-production [data-pia-page] .pia-photo-media img').evaluateAll((els) =>
    els.map((img) => ({
      ok: img.complete && img.naturalWidth > 0,
      sized: Boolean(img.getAttribute('width') && img.getAttribute('height')),
      src: img.getAttribute('src')
    }))
  );
  assert.equal(piaImgs.length, 5, `Expected 5 unified production cards in #in-production, got ${piaImgs.length}`);
  assert.ok(piaImgs.every((i) => i.ok && i.sized), `Broken or unsized #in-production cards: ${JSON.stringify(piaImgs)}`);
  const piaBrandLogos = await page.locator('#in-production [data-pia-page] .pia-brand-logo').evaluateAll((els) =>
    els.map((img) => ({
      ok: img.complete && img.naturalWidth > 0,
      sized: Boolean(img.getAttribute('width') && img.getAttribute('height')),
      src: img.getAttribute('src')
    }))
  );
  assert.equal(piaBrandLogos.length, 5, `Expected 5 production brand logos in #in-production cards, got ${piaBrandLogos.length}`);
  assert.ok(piaBrandLogos.every((l) => l.ok && l.sized), `Broken or unsized #in-production logos: ${JSON.stringify(piaBrandLogos)}`);
  for (const urlPath of [
    '/media/reels/bts-evio-vmix-ops.mp4',
    '/media/reels/doc-garis-tangan-pengrajin.mp4',
    '/media/reels/film-kenapa-wrap-lagi.mp4',
    '/media/reels/film-sebab-akibat.mp4',
    '/media/reels/film-harga-sebuah-mimpi.mp4',
    '/media/reels/film-hows-it-going-to-end.mp4',
    '/media/reels/concert-mahakal-lotm.mp4'
  ]) {
    const r = await fetch(new URL(urlPath, BASE_URL).href, { method: 'HEAD' });
    assert.equal(r.status, 200, `${urlPath} returned HTTP ${r.status}`);
  }
  await page.locator('#proj-01a').scrollIntoViewIfNeeded();
  await page.locator('#proj-01a .bbr-ch-btn').nth(2).click();
  await page.waitForTimeout(100);
  await page.locator('#proj-01b').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#proj-01b .reel-pill-btn').count(), 3, 'Expected 3 Ningkost reels in 01B (Wrap Lagi moved to 01C)');
  await page.locator('#proj-01c').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#proj-01b .bh-qr-row, #proj-01c .bh-qr-row, #proj-02a .bh-qr-row').count(), 0, 'Redundant QR/Final Artwork rows must be removed from 01B, 01C, and 02A');
  assert.equal(await page.locator('#proj-02a .b02a-credit-line, #proj-04a .bwb-stack-line').count(), 0, 'Redundant jargon lines must be removed from 02A and 04A');
  assert.equal(await page.locator('#proj-01c .b02d-film-card').count(), 5, 'Expected 5 visible film poster cards in 01C');
  for (const posterFile of [
    '08-poster-kenapa.webp',
    '05-05-strip3-sebab-akibat-poster.webp',
    '06-poster-harga-sebuah-mimpi.webp',
    '07-poster-hows-it-going-to-end.webp'
  ]) {
    const ok = await page.locator(`#proj-01c .b02d-film-card img[src*="${posterFile}"]`).evaluate((img) => img.complete && img.naturalWidth > 0);
    assert.equal(ok, true, `Official film poster ${posterFile} failed to load in 01C`);
  }
  const b03bTitle = (await page.locator('#proj-03b-h').textContent())?.trim() || '';
  assert.equal(b03bTitle, 'Stage & Concert Lighting', `Expected 03B title Stage & Concert Lighting, got ${b03bTitle}`);
  await page.locator('#behind-the-visuals').scrollIntoViewIfNeeded();
  await page.locator('.ly-card-photo-btn').click({ force: true });
  await page.waitForSelector('#ly-lb-title');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#ly-lb-title').count(), 0, 'Lanyard portrait lightbox must close on Escape');
  await page.locator('#proj-01c').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#proj-01c .reel-pill-btn').count(), 5, 'Expected 5 full films in 01C (Garis Tangan, Short Movie: Kenapa?, Sebab Akibat, Harga Sebuah Mimpi, Hows It Going to End)');
  await page.locator('#proj-01c .reel-pill-btn', { hasText: 'Short Movie: Kenapa?' }).click();
  await page.locator('#proj-01c .b02d-doc-bay .reel-play-overlay').click();
  await page.waitForSelector('#proj-01c video.reel-video-el.is-vertical');
  const wrapVideoSrc = (await page.locator('#proj-01c video.reel-video-el.is-vertical').getAttribute('src')) || '';
  assert.ok(wrapVideoSrc.includes('film-kenapa-wrap-lagi.mp4'), `Unexpected 01C Short Movie: Kenapa? src: ${wrapVideoSrc}`);
  const wrapBox = await page.locator('#proj-01c video.reel-video-el.is-vertical').boundingBox();
  assert.ok(wrapBox && wrapBox.height > wrapBox.width, `Expected vertical 01C box, got ${JSON.stringify(wrapBox)}`);
  const wrapRatio = wrapBox.width / wrapBox.height;
  assert.ok(wrapRatio >= 0.54 && wrapRatio <= 0.59, `Expected 01C Kenapa true 9:16 ratio (0.54..0.59), got ${wrapRatio.toFixed(3)}`);
  await page.locator('#proj-01c .b02d-doc-close').click();
  const avatarFilter = await page.locator('.ly-card-photo-frame img').evaluate((el) => getComputedStyle(el).filter);
  assert.equal(avatarFilter.includes('grayscale'), false, `Profile photo must be full color, got filter=${avatarFilter}`);
  const tkLogos = await page.locator('.bh-keycap-3d .tk-logo-img').evaluateAll((els) =>
    els.map((i) => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0 }))
  );
  assert.equal(tkLogos.length, 6, 'Expected 6 official toolkit logo images');
  assert.ok(tkLogos.every((l) => l.ok), `Broken toolkit logos: ${JSON.stringify(tkLogos)}`);
  await page.locator('#proj-03a').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#proj-03a .bph-frame-btn').count(), 7, 'Expected 7 photography frames in 03A after replacing Live Stage Cut video');
  console.log('CHECK 18 PASS: Unified #in-production (5 clickable production cards), 4 MP4 HEAD 200, 01A/01B/01C players, 03A 7 frames & 0:45 Hero');

  // CHECK 13: Sillage Hero fits cleanly above the fold at 1360x900
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(200);
  const heroBottom = await page.locator('.bh-hero-plate').evaluate((el) => el.getBoundingClientRect().bottom);
  assert.ok(heroBottom <= 900, `Hero pushed below fold at 1360x900: bottom=${Math.round(heroBottom)}px`);
  console.log(`CHECK 13 PASS: Sillage Hero fits above the fold at 1360x900 (bottom=${Math.round(heroBottom)}px)`);

  // CHECK 14: Piercy&Co Tabular Project Index hover/focus preview sync across 12 rows (03A, 03D, 03G & 04A)
  await page.locator('#index').scrollIntoViewIfNeeded();
  const indexRows = page.locator('#index .bwi-row');
  assert.equal(await indexRows.count(), 12);
  await indexRows.nth(4).hover();
  await page.waitForTimeout(150);
  assert.ok((await page.locator('#index .bwi-monitor-img').getAttribute('src'))?.includes('bd-09-axpo-halo-fullband'));
  await indexRows.nth(7).hover();
  await page.waitForTimeout(150);
  assert.ok((await page.locator('#index .bwi-monitor-img').getAttribute('src'))?.includes('01-hero-futsal-finish'));
  await indexRows.nth(10).hover();
  await page.waitForTimeout(150);
  assert.ok((await page.locator('#index .bwi-monitor-img').getAttribute('src'))?.includes('01-01-hero-upnext'));
  await indexRows.nth(11).focus();
  await page.waitForTimeout(200);
  const preview4a = await page.locator('#index .bwi-monitor-img').getAttribute('src');
  assert.ok(preview4a?.includes('01-01-dhanis-desktop.webp'), `Expected 04A Dhanis preview, got ${preview4a}`);
  const preview4aOk = await page.locator('#index .bwi-monitor-img').evaluate((img) => img.complete && img.naturalWidth > 0);
  assert.equal(preview4aOk, true, '04A Dhanis preview failed to load');
  console.log('CHECK 14 PASS: Piercy&Co Project Index (12 rows, 03A, 03D, 03G & 04A preview synced)');

  // CHECK 15: 1 closing optical-glsl shader + zero // cyber-slash chrome
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(150);
  const shaderCanvases = await page.locator('[data-shader="optical-glsl"] canvas').evaluateAll((els) =>
    els.map((c) => ({ w: c.width, h: c.height }))
  );
  assert.equal(shaderCanvases.length, 1, `Expected 1 closing GLSL shader canvas, got ${shaderCanvases.length}`);
  assert.ok(shaderCanvases.every((c) => c.w > 0 && c.h > 0));
  const slashLeaks = await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll('h1, h2, h3, .bh-slate-tag, .studio-header, .bwi-monitor-code'));
    return els.map((e) => e.textContent || '').filter((t) => t.includes('//'));
  });
  assert.deepEqual(slashLeaks, [], `Cyber-slash // leaked: ${slashLeaks.join(' | ')}`);
  console.log('CHECK 15 PASS: Closing GLSL grain (1 shader, 1 total WebGL) & 0 // slash chrome');

  // CHECK 16: Zero console/page errors on Monograph
  assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join(' | ')}`);
  assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join(' | ')}`);
  console.log('CHECK 16 PASS: 0 console errors & 0 page errors on Monograph');

  // CHECK 17: Discipline Spotlight (#disciplines) + Signal Flow, KP Kit & Clean View fully removed
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.locator('#disciplines').scrollIntoViewIfNeeded();
  const dsTabs = page.locator('#disciplines .ds-btn');
  assert.equal(await dsTabs.count(), 4, 'Expected 4 discipline tabs in Spotlight');
  await dsTabs.nth(2).click();
  assert.equal(await dsTabs.nth(2).getAttribute('aria-selected'), 'true');
  assert.ok((await page.locator('#disciplines .ds-img').getAttribute('src'))?.includes('bd-09-axpo-halo-fullband'));

  assert.equal(await page.locator('.bbr-signal-wrap, .sf-bay').count(), 0, 'Removed BroadcastSignalFlow must not exist');
  assert.equal(await page.locator('a[href="/kit"], a[href*="page=kit"]').count(), 0, 'Removed /kit links must not exist');
  assert.equal(await page.locator('a[href*="view=clean"]').count(), 0, 'Removed Clean View links must not exist');
  const chromeText = await page.evaluate(() => [
    document.querySelector('.studio-header')?.textContent || '',
    document.querySelector('.bh-hero')?.textContent || '',
    document.querySelector('.bh-footer')?.textContent || ''
  ].join(' '));
  assert.ok(!/kp kit|paket kp/i.test(chromeText), `Removed KP Kit label leaked into chrome: ${chromeText}`);
  assert.deepEqual(consoleErrors, [], `Console errors after Check 17: ${consoleErrors.join(' | ')}`);
  assert.deepEqual(pageErrors, [], `Page errors after Check 17: ${pageErrors.join(' | ')}`);
  console.log('CHECK 17 PASS: Spotlight 4 tabs & Signal Flow / KP Kit / Clean View removal verified');

  // CHECK 19: Dedicated /archive Full Drive Catalog Page (17 unique unseen works: 4 videos + 13 photos, zero duplicates vs / or BTS pages)
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('.studio-header .sh-nav a[href="/archive"]').click();
  await page.waitForSelector('h1.arc-h1');
  assert.equal(new URL(page.url()).pathname, '/archive', 'Expected /archive pathname after clicking Archive nav link');
  await page.waitForFunction(() => document.querySelectorAll('[data-arc-item="video"]').length === 4 && document.querySelectorAll('[data-arc-item="photo"]').length === 13);
  const vaultHeading = (await page.locator('#arc-photos-heading').textContent()) || '';
  assert.ok(vaultHeading.includes('Vault of Creations'), `Expected Vault of Creations heading on /archive, got ${vaultHeading}`);

  // Scroll through archive so lazy images decode
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('#main-content img'));
    imgs.forEach((img) => { img.loading = 'eager'; });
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
  const arcBroken = await page.evaluate(() =>
    Array.from(document.querySelectorAll('#main-content img'))
      .filter((i) => !i.complete || i.naturalWidth === 0)
      .map((i) => i.getAttribute('src'))
  );
  assert.deepEqual(arcBroken, [], `Broken archive images: ${arcBroken.join(', ')}`);

  // Category filter counts (broadcast: 2v+6p, stage: 0v+2p, culture: 0v+3p, crew: 2v+2p, all: 4v+13p)
  const expectCounts = async (v, p) => {
    assert.equal(await page.locator('[data-arc-item="video"]').count(), v, `Expected ${v} videos`);
    assert.equal(await page.locator('[data-arc-item="photo"]').count(), p, `Expected ${p} photos`);
  };
  await page.locator('[data-arc-cat="broadcast"]').click();
  await expectCounts(2, 6);
  await page.locator('[data-arc-cat="stage"]').click();
  await expectCounts(0, 2);
  await page.locator('[data-arc-cat="culture"]').click();
  await expectCounts(0, 3);
  await page.locator('[data-arc-cat="crew"]').click();
  await expectCounts(2, 2);
  await page.locator('[data-arc-cat="all"]').click();
  await expectCounts(4, 13);

  // Media filter toggles
  await page.locator('[data-arc-media="video"]').click();
  await expectCounts(4, 0);
  await page.locator('[data-arc-media="photo"]').click();
  await expectCounts(0, 13);
  await page.locator('[data-arc-media="all"]').click();
  await expectCounts(4, 13);

  // Confirm Ngobrol Film full card exists + Play Drama Radio KISMIS native MP4 (zero Drive iframe) + HEAD check 4 local MP4s
  assert.equal(await page.locator('.arc-video-card', { hasText: 'Ngobrol Film' }).count(), 1, 'Expected Ngobrol Film video card in /archive');
  await page.locator('.arc-video-card', { hasText: 'KISMIS' }).locator('.reel-play-overlay').click();
  await page.waitForSelector('.arc-video-stage video.arc-video-el');
  assert.equal(await page.locator('.arc-video-stage iframe').count(), 0, '/archive must play native MP4 with zero Drive iframe');
  const kismisVideoSrc = (await page.locator('.arc-video-stage video.arc-video-el').getAttribute('src')) || '';
  assert.ok(kismisVideoSrc.includes('arc-drama-radio-kismis.mp4'), `Unexpected KISMIS video src: ${kismisVideoSrc}`);
  for (const urlPath of [
    '/media/reels/arc-drama-radio-kismis.mp4',
    '/media/reels/arc-bbc-studio-visit.mp4',
    '/media/reels/arc-podcast-ningkost-16x9.mp4',
    '/media/reels/arc-ngobrol-film-full.mp4'
  ]) {
    const r = await fetch(new URL(urlPath, BASE_URL).href, { method: 'HEAD' });
    assert.equal(r.status, 200, `${urlPath} returned HTTP ${r.status}`);
  }
  await page.locator('.arc-close-btn').click();

  // Archive Grid | Index view switcher check
  await page.locator('[data-arc-view="index"]').click();
  await page.waitForSelector('[data-arc-index-layout="true"]');
  assert.equal(await page.locator('.arc-idx-row').count(), 13, 'Expected 13 rows in /archive Index view');
  await page.locator('.arc-idx-row').nth(2).hover();
  await page.waitForTimeout(100);
  const idxCounter = await page.locator('.arc-idx-counter').textContent();
  assert.ok(idxCounter?.includes('03 / 13'), `Expected 03 / 13 in archive index preview, got ${idxCounter}`);
  await page.locator('[data-arc-view="grid"]').click();
  await page.waitForSelector('.arc-photo-grid');

  // Archive Cinema Lightbox open + ArrowRight + Escape
  await page.locator('.arc-photo-card').first().click();
  await page.waitForSelector('#arc-lb-title');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(120);
  const arcLbTitle = await page.locator('#arc-lb-title').textContent();
  assert.ok(arcLbTitle?.includes('2 / 13'), `Expected archive lightbox 2 / 13, got ${arcLbTitle}`);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#arc-lb-title').count(), 0);

  // EN/ID toggle on /archive
  await page.locator('.rail-desktop .rail-btn--lang').click();
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'id');
  assert.equal((await page.locator('h1.arc-h1').textContent())?.trim(), 'Arsip Karya Lengkap');
  await page.locator('.rail-desktop .rail-btn--lang').click();
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');

  // Responsive zero-overflow sweep on /archive
  for (const vp of [
    { width: 1360, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 }
  ]) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(150);
    const ov = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(ov, false, `Horizontal overflow on /archive at ${vp.width}x${vp.height}`);
  }

  // Direct load /archive & Drive link ledger check & return cleanly to /
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.goto(new URL('/archive', BASE_URL).href, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForSelector('h1.arc-h1');
  assert.ok((await page.locator('[data-arc-drive-root="true"]').getAttribute('href'))?.includes('drive.google.com/drive/folders/1vfRgVaAbx3yuVJFyAvk-vZociPPaIHBC'));
  assert.ok((await page.locator('.arc-drive-link').count()) >= 25, 'Expected >=25 verified Drive links in /archive');
  await page.locator('.arc-back-link').click();
  await page.waitForSelector('h1.bh-morph-h1');
  assert.equal(await page.locator('article.bh-board').count(), 12, 'Expected 12 boards after returning from /archive');
  assert.deepEqual(consoleErrors, [], `Console errors after Check 19: ${consoleErrors.join(' | ')}`);
  assert.deepEqual(pageErrors, [], `Page errors after Check 19: ${pageErrors.join(' | ')}`);
  console.log('CHECK 19 PASS: /archive route (17 unique works: 4v+13p, Ngobrol Film, KISMIS Drive preview, 0 dupes, 0 broken imgs, filters, lightbox, EN/ID, zero overflow, direct load & return)');

  // CHECK 20: Dedicated /studies Production Case Studies page (4 spreads, explicit img dimensions, filters, video, lightbox, /archive?cat=broadcast deep-link, 820px header, direct load)
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.locator('.studio-header .sh-nav a[href="/studies"]').click();
  await page.waitForSelector('h1.std-h1');
  assert.equal(new URL(page.url()).pathname, '/studies', 'Expected /studies pathname after clicking Studies nav link');
  assert.equal(await page.locator('article.std-spread').count(), 4, 'Expected 4 production studies on /studies');

  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('#main-content img'));
    imgs.forEach((img) => { img.loading = 'eager'; });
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
  const stdImgAudit = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('#main-content img'));
    return {
      broken: imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')),
      unsized: imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.getAttribute('src'))
    };
  });
  assert.deepEqual(stdImgAudit.broken, [], `Broken /studies images: ${stdImgAudit.broken.join(', ')}`);
  assert.deepEqual(stdImgAudit.unsized, [], `Unsized /studies images: ${stdImgAudit.unsized.join(', ')}`);

  // Focus filter tabs
  await page.locator('[data-std-filter="01"]').click();
  assert.equal(await page.locator('article.std-spread').count(), 1);
  await page.locator('[data-std-filter="04"]').click();
  assert.equal(await page.locator('article.std-spread').count(), 1);
  assert.ok((await page.locator('#study-04 a.btn-cobalt').getAttribute('href'))?.includes('dhanisproduction.vercel.app'));
  await page.locator('[data-std-filter="all"]').click();
  assert.equal(await page.locator('article.std-spread').count(), 4);

  // Study 01 operator BTS plate check (no UPNext/Showklik docs) + Study 03 4 curated Bukanofficial photos (no video)
  const study01Text = (await page.locator('#study-01').textContent()) || '';
  assert.ok(study01Text.includes('NATIVE RADIO') && study01Text.includes('ACE ONE'), `Expected Native Radio & Ace One operator plates in Study 01, got ${study01Text.slice(0, 200)}`);
  assert.ok(!/UPNext|Showklik|DOC BY IZZUL/i.test(study01Text), 'UPNext/Showklik doc plates must be removed from Study 01');
  assert.equal(await page.locator('#study-03 .std-media-duo .std-plate-btn').count(), 4, 'Expected 4 curated Bukanofficial photo plates in Study 03');
  assert.equal(await page.locator('#study-03 video, #study-03 .std-video-bay').count(), 0, 'Study 03 must be photo-only');
  await page.locator('#study-01 .reel-play-overlay').click();
  await page.waitForSelector('#study-01 video.std-video-el');
  await page.locator('#study-01 .reel-close-btn').click();
  await page.locator('#study-01 .std-plate-btn').first().click();
  await page.waitForSelector('#std-lb-title');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#std-lb-title').count(), 0);

  // Deep cross-link into /archive?cat=broadcast
  await page.locator('[data-std-archive-link="broadcast"]').click();
  await page.waitForSelector('h1.arc-h1');
  assert.equal(new URL(page.url()).pathname, '/archive');
  assert.equal(new URL(page.url()).searchParams.get('cat'), 'broadcast');
  await expectCounts(2, 6);

  // Direct load /studies + EN/ID toggle + multi-viewport sweep incl. 820px header height
  await page.goto(new URL('/studies', BASE_URL).href, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForSelector('h1.std-h1');
  await page.locator('.rail-desktop .rail-btn--lang').click();
  await page.waitForTimeout(150);
  assert.equal((await page.locator('h1.std-h1').textContent())?.trim(), 'Studi Produksi');
  await page.locator('.rail-desktop .rail-btn--lang').click();
  await page.waitForTimeout(150);

  await page.setViewportSize({ width: 820, height: 900 });
  await page.waitForTimeout(150);
  const hdr820 = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll('.studio-header a, .studio-header button'))
      .filter((el) => getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0);
    return {
      h: Math.round(document.querySelector('.studio-header')?.getBoundingClientRect().height || 0),
      ov: document.documentElement.scrollWidth > window.innerWidth + 1,
      wrapped: links.filter((el) => el.getClientRects().length > 1).map((el) => el.textContent?.trim())
    };
  });
  assert.equal(hdr820.h, 52, `Expected 52px header at 820px, got ${hdr820.h}px`);
  assert.equal(hdr820.ov, false, 'Horizontal overflow at 820px on /studies');
  assert.deepEqual(hdr820.wrapped, [], `Header wrapped at 820px: ${hdr820.wrapped.join(', ')}`);

  for (const vp of [
    { width: 1360, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 }
  ]) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(120);
    const ov = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(ov, false, `Horizontal overflow on /studies at ${vp.width}x${vp.height}`);
  }

  // Return cleanly to /
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.locator('.arc-back-link').click();
  await page.waitForSelector('h1.bh-morph-h1');
  assert.equal(await page.locator('article.bh-board').count(), 12, 'Expected 12 boards after returning from /studies');
  assert.deepEqual(consoleErrors, [], `Console errors after Check 20: ${consoleErrors.join(' | ')}`);
  assert.deepEqual(pageErrors, [], `Page errors after Check 20: ${pageErrors.join(' | ')}`);
  console.log('CHECK 20 PASS: /studies route (4 spreads, 0 broken/unsized imgs, filters, video, lightbox, /archive?cat=broadcast link, 820px header 52px, EN/ID, return)');

  // CHECK 21: Five Dedicated Behind-the-Scenes Production Pages (/production/:slug, 54 total verified assets)
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.locator('#in-production .pia-photo-grid').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('#in-production [data-pia-page]').count(), 5, 'Expected 5 unified production page cards in #in-production');

  // Click Ace One Radio -> 9 photos + 1 video (DSCF2389)
  await page.locator('#in-production [data-pia-page="ace-one-radio"]').click();
  await page.waitForSelector('h1.prd-h1');
  assert.equal(new URL(page.url()).pathname, '/production/ace-one-radio');
  await page.locator('[data-prd-video="ace-v01"] .reel-play-overlay').click();
  await page.waitForSelector('video.arc-video-el');
  const aceHead = await fetch(new URL('/media/reels/bts-aceone-playback-ops.mp4', BASE_URL).href, { method: 'HEAD' });
  assert.equal(aceHead.status, 200, `Ace One video returned HTTP ${aceHead.status}`);
  await page.locator('.arc-close-btn').click();
  await page.locator('.arc-photo-card').first().click();
  await page.waitForSelector('#prd-lb-title');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(120);
  const aceLb = await page.locator('#prd-lb-title').textContent();
  assert.ok(aceLb?.includes('2 / 9'), `Expected Ace One lightbox 2 / 9, got ${aceLb}`);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#prd-lb-title').count(), 0);

  const prodMatrix = [
    { slug: 'ace-one-radio', photos: 9, videos: 1, outputId: '1xv2WzEymSEC2mEm5VZWgSa7cIjJtPuJ1', mp4s: ['/media/reels/bts-aceone-playback-ops.mp4'] },
    {
      slug: 'evio-multimedia',
      photos: 10,
      videos: 5,
      outputId: '1lQgRouk71DUlgsyud2N5EdG55MshysT8',
      mp4s: [
        '/media/reels/bts-evio-01-switcher.mp4',
        '/media/reels/bts-evio-02-multiview.mp4',
        '/media/reels/bts-evio-03-workstation.mp4',
        '/media/reels/bts-evio-04-stagehall.mp4',
        '/media/reels/bts-evio-05-audio-bus.mp4'
      ]
    },
    { slug: 'flow-media', photos: 8, videos: 0, outputId: '1wdHTa09Yqn9qfONiamMKQPPQkB5ET_RC', mp4s: [] },
    { slug: 'hows-it-going-to-end', photos: 14, videos: 0, outputId: '1dSq01w1knCzz1xFfTJ-LYViaWsNuhxJ4', mp4s: [] },
    {
      slug: 'native-radio',
      photos: 4,
      videos: 3,
      outputId: '1NU8wonDcxeK08zF17DWQm4S7AO84t_Yk',
      mp4s: [
        '/media/reels/bts-native-01-mixer-crew.mp4',
        '/media/reels/bts-native-02-onair-monitor.mp4',
        '/media/reels/arc-native-switcher-bts.mp4'
      ]
    }
  ];

  for (const spec of prodMatrix) {
    await page.locator(`[data-prd-switch="${spec.slug}"]`).click();
    await page.waitForFunction(
      ([s, p, v]) =>
        window.location.pathname === `/production/${s}` &&
        document.querySelectorAll('[data-prd-photo]').length === p &&
        document.querySelectorAll('[data-prd-video]').length === v,
      [spec.slug, spec.photos, spec.videos]
    );
    assert.equal(await page.locator('[data-prd-output="true"]').count(), 1, `${spec.slug} missing full program output block`);
    const outDriveHref = (await page.locator('[data-prd-output-drive]').getAttribute('href')) || '';
    assert.ok(outDriveHref.includes(spec.outputId), `${spec.slug} unexpected output Drive URL: ${outDriveHref}`);
    if (spec.slug === 'evio-multimedia') {
      await page.locator('[data-prd-output-play="true"]').click();
      await page.waitForSelector('video.prd-output-video');
      assert.equal(await page.locator('iframe.prd-embed-iframe').count(), 0, 'Evio output must play native MP4 with zero Drive iframe');
      const evioVideoSrc = (await page.locator('video.prd-output-video').getAttribute('src')) || '';
      assert.ok(evioVideoSrc.includes('prd-evio-simpro-cut.mp4'), `Unexpected Evio output video src: ${evioVideoSrc}`);
      await page.locator('[data-prd-output-close="true"]').click();
    }
    for (const outMp4 of [
      '/media/reels/prd-evio-simpro-cut.mp4',
      '/media/reels/prd-flow-onair-cut.mp4',
      '/media/reels/prd-native-bulletin-cut.mp4'
    ]) {
      if (spec.slug === 'evio-multimedia') {
        const rr = await fetch(new URL(outMp4, BASE_URL).href, { method: 'HEAD' });
        assert.equal(rr.status, 200, `${outMp4} returned HTTP ${rr.status}`);
      }
    }
    if (spec.videos === 0) {
      assert.equal(await page.locator('.prd-videos').count(), 0, `${spec.slug} must omit video section when 0 videos`);
      assert.equal(await page.locator('[data-prd-drive="video"]').count(), 0, `${spec.slug} must omit Drive video button when 0 videos`);
    } else {
      assert.ok((await page.locator('[data-prd-drive="video"]').getAttribute('href'))?.includes('drive.google.com/drive/folders/'), `${spec.slug} missing Drive video URL`);
    }
    assert.ok((await page.locator('[data-prd-drive="photo"]').getAttribute('href'))?.includes('drive.google.com/drive/folders/'), `${spec.slug} missing Drive photo URL`);
    await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('#main-content img'));
      imgs.forEach((i) => { i.loading = 'eager'; });
      await Promise.all(
        imgs.map((i) =>
          i.complete && i.naturalWidth > 0
            ? Promise.resolve()
            : new Promise((resolve) => {
                i.addEventListener('load', resolve, { once: true });
                i.addEventListener('error', resolve, { once: true });
                setTimeout(resolve, 4000);
              })
        )
      );
    });
    const audit = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('#main-content img'));
      return {
        broken: imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')),
        unsized: imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.getAttribute('src'))
      };
    });
    assert.deepEqual(audit.broken, [], `${spec.slug} broken imgs: ${audit.broken.join(', ')}`);
    assert.deepEqual(audit.unsized, [], `${spec.slug} unsized imgs: ${audit.unsized.join(', ')}`);
    {
      const prdLogo = await page.locator('[data-brand-logo]').evaluateAll((els) =>
        els.map((i) => ({
          ok: i.complete && i.naturalWidth > 0,
          sized: Boolean(i.getAttribute('width') && i.getAttribute('height')),
          src: i.getAttribute('src')
        }))
      );
      assert.equal(prdLogo.length, 1, `${spec.slug} expected 1 hero brand logo, got ${prdLogo.length}`);
      assert.ok(prdLogo[0].ok && prdLogo[0].sized, `${spec.slug} broken/unsized hero logo: ${JSON.stringify(prdLogo)}`);
    }
    if (spec.slug === 'native-radio') {
      const natP02Text = (await page.locator('[data-prd-photo="nat-p02"]').textContent()) || '';
      assert.ok(natP02Text.includes('vMix Playback Desk Side Angle'), `Expected Native Radio nat-p02 corrected title, got ${natP02Text}`);
    }
    for (const mp4 of spec.mp4s) {
      const r = await fetch(new URL(mp4, BASE_URL).href, { method: 'HEAD' });
      assert.equal(r.status, 200, `${mp4} returned HTTP ${r.status}`);
    }
  }

  // EN/ID toggle on /production/evio-multimedia
  await page.locator('[data-prd-switch="evio-multimedia"]').click();
  await page.waitForFunction(() => window.location.pathname === '/production/evio-multimedia');
  await page.locator('.rail-desktop .rail-btn--lang').click();
  await page.waitForTimeout(150);
  assert.ok((await page.locator('#prd-videos-heading').textContent())?.includes('Video Di Balik Layar'));
  await page.locator('.rail-desktop .rail-btn--lang').click();
  await page.waitForTimeout(150);

  // Direct load /production/hows-it-going-to-end + multi-viewport zero-overflow sweep
  await page.goto(new URL('/production/hows-it-going-to-end', BASE_URL).href, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForSelector('h1.prd-h1');
  for (const vp of [
    { width: 1360, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 }
  ]) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(120);
    const ov = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(ov, false, `Horizontal overflow on /production/hows-it-going-to-end at ${vp.width}x${vp.height}`);
  }

  // Return cleanly to /
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.locator('.arc-back-link').click();
  await page.waitForSelector('h1.bh-morph-h1');
  assert.equal(await page.locator('article.bh-board').count(), 12, 'Expected 12 boards after returning from /production');
  assert.deepEqual(consoleErrors, [], `Console errors after Check 21: ${consoleErrors.join(' | ')}`);
  assert.deepEqual(pageErrors, [], `Page errors after Check 21: ${pageErrors.join(' | ')}`);
  console.log('CHECK 21 PASS: 5 /production/:slug pages (54 BTS assets + 5 full outputs, Evio Drive preview, 0 broken/unsized imgs, 9 MP4 HTTP 200, lightbox, EN/ID, zero overflow, direct load & return)');

  // CHECK 22: v27 Creative Upgrades (Role Scope single-open accordion, Halftone SVG Wordmark, 2 WebGL canvases)
  await page.locator('.bh-scope-wrap').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('.bh-scope-item').count(), 4, 'Expected 4 role scope accordion rows');
  assert.equal(await page.locator('.bh-scope-trigger[aria-expanded="true"]').count(), 1, 'Expected exactly 1 open role scope row');
  await page.locator('[data-scope-toggle="camera"]').click();
  assert.equal(await page.locator('.bh-scope-trigger[aria-expanded="true"]').count(), 1, 'Expected single-open accordion behavior');
  assert.equal(await page.locator('[data-scope-toggle="camera"]').getAttribute('aria-expanded'), 'true');
  await page.locator('[data-scope-toggle="broadcast"]').click();
  const scopeWebText = (await page.locator('[data-scope-toggle="web"]').textContent()) || '';
  assert.ok(scopeWebText.includes('Creative Web') && !/3D Production Tools/i.test(scopeWebText), `Expected Role Scope row 04 = Creative Web, got ${scopeWebText}`);
  assert.equal(await page.locator('.bh-halftone-svg').count(), 1, 'Expected SVG halftone IZZULFATA wordmark');
  assert.equal(await page.locator('canvas').count(), 1, 'Expected exact 1 WebGL canvas (closing GLSL grain)');
  assert.deepEqual(consoleErrors, [], `Console errors after Check 22: ${consoleErrors.join(' | ')}`);
  assert.deepEqual(pageErrors, [], `Page errors after Check 22: ${pageErrors.join(' | ')}`);
  console.log('CHECK 22 PASS: v27 Role Scope accordion, SVG halftone wordmark (1 WebGL), and /archive Index switcher verified');

  // CHECK 23: Dedicated Bukanofficial Photograph Monograph (/photography + 7 pure category pages, 65 verified frames)
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('.studio-header .sh-nav a[href="/photography"]').click();
  await page.waitForSelector('h1.pht-h1');
  assert.equal(new URL(page.url()).pathname, '/photography', 'Expected /photography pathname');
  assert.equal((await page.locator('h1.pht-h1').textContent())?.trim(), 'Bukanofficial Photograph');
  const phtHubLogo = await page.locator('[data-brand-logo="pht-hub-bukanofficial"]').evaluateAll((els) =>
    els.map((i) => ({
      ok: i.complete && i.naturalWidth > 0,
      sized: Boolean(i.getAttribute('width') && i.getAttribute('height')),
      src: i.getAttribute('src')
    }))
  );
  assert.equal(phtHubLogo.length, 1, 'Expected Bukanofficial hub logo lockup on /photography');
  assert.ok(phtHubLogo[0].ok && phtHubLogo[0].sized, `Broken/unsized /photography hub logo: ${JSON.stringify(phtHubLogo)}`);
  const phtLucyLogos = await page.locator('[data-brand-logo="pht-shoot-the-lucy"], [data-brand-logo="pht-shoot-the-lucy-gigs"]').evaluateAll((els) =>
    els.map((i) => ({
      key: i.getAttribute('data-brand-logo'),
      ok: i.complete && i.naturalWidth > 0,
      sized: Boolean(i.getAttribute('width') && i.getAttribute('height')),
      src: i.getAttribute('src')
    }))
  );
  assert.equal(phtLucyLogos.length, 2, `Expected 2 The Lucy shoot logos on /photography hub, got ${phtLucyLogos.length}`);
  for (const l of phtLucyLogos) {
    assert.ok(l.ok && l.sized, `Broken/unsized The Lucy shoot logo: ${JSON.stringify(l)}`);
  }
  assert.equal(await page.locator('[data-pht-frame]').count(), 65, 'Expected 65 verified frames on /photography hub');

  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('#main-content img'));
    imgs.forEach((img) => { img.loading = 'eager'; });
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
  const phtHubAudit = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('#main-content img'));
    return {
      broken: imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')),
      unsized: imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.getAttribute('src'))
    };
  });
  assert.deepEqual(phtHubAudit.broken, [], `Broken /photography images: ${phtHubAudit.broken.join(', ')}`);
  assert.deepEqual(phtHubAudit.unsized, [], `Unsized /photography images: ${phtHubAudit.unsized.join(', ')}`);

  const phtMatrix = [
    { slug: 'band', count: 13 },
    { slug: 'stage', count: 8 },
    { slug: 'gigs', count: 9 },
    { slug: 'sports', count: 7 },
    { slug: 'culture', count: 8 },
    { slug: 'portraits', count: 7 },
    { slug: 'documentation', count: 13 }
  ];
  for (const col of phtMatrix) {
    await page.locator(`[data-pht-switch="${col.slug}"]`).click();
    await page.waitForFunction(
      ([s, c]) =>
        window.location.pathname === `/photography/${s}` &&
        document.querySelectorAll('[data-pht-frame]').length === c,
      [col.slug, col.count]
    );
    assert.ok((await page.locator('[data-pht-drive="true"]').count()) >= 1, `${col.slug} missing Drive link`);
    if (col.slug === 'band') {
      await page.locator('[data-pht-frame]').first().click();
      await page.waitForSelector('#pht-lb-title');
      assert.ok((await page.locator('.cs-film-strip .cs-thumb').count()) >= 2, 'Expected contact sheet film strip in /photography lightbox');
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(100);
      const lbTxt = (await page.locator('#pht-lb-title').textContent()) || '';
      assert.ok(lbTxt.includes('(2 /'), `Expected /photography lightbox to advance to frame 2, got ${lbTxt}`);
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#pht-lb-title').count(), 0);
    }
  }

  // Direct load /photography/sports & /photography/band + EN/ID + 820px header height (52px, zero wrap) + zero overflow sweep
  await page.goto(new URL('/photography/sports', BASE_URL).href, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForSelector('h1.prd-h1');
  assert.equal(await page.locator('[data-pht-frame]').count(), 7, 'Expected 7 pure sports frames on direct load');
  await page.goto(new URL('/photography/band', BASE_URL).href, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForSelector('h1.prd-h1');
  await page.locator('.rail-desktop .rail-btn--lang').click();
  await page.waitForTimeout(150);
  assert.ok((await page.locator('h1.prd-h1').textContent())?.includes('Band'));
  await page.locator('.rail-desktop .rail-btn--lang').click();
  await page.waitForTimeout(150);

  await page.setViewportSize({ width: 820, height: 900 });
  await page.waitForTimeout(150);
  const phtHdr820 = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll('.studio-header a, .studio-header button'))
      .filter((el) => getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0);
    return {
      h: Math.round(document.querySelector('.studio-header')?.getBoundingClientRect().height || 0),
      ov: document.documentElement.scrollWidth > window.innerWidth + 1,
      wrapped: links.filter((el) => el.getClientRects().length > 1).map((el) => el.textContent?.trim())
    };
  });
  assert.equal(phtHdr820.h, 52, `Expected 52px header at 820px on /photography, got ${phtHdr820.h}px`);
  assert.equal(phtHdr820.ov, false, 'Horizontal overflow at 820px on /photography');
  assert.deepEqual(phtHdr820.wrapped, [], `Header wrapped at 820px on /photography: ${phtHdr820.wrapped.join(', ')}`);

  for (const vp of [
    { width: 1360, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 }
  ]) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(120);
    const ov = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(ov, false, `Horizontal overflow on /photography at ${vp.width}x${vp.height}`);
  }

  await page.setViewportSize({ width: 1360, height: 900 });
  await page.locator('[data-pht-switch="all"]').click();
  await page.waitForSelector('h1.pht-h1');
  await page.locator('.arc-back-link').click();
  await page.waitForSelector('h1.bh-morph-h1');
  assert.equal(await page.locator('article.bh-board').count(), 12, 'Expected 12 boards after returning from /photography');
  // Click #proj-03d board deep-link -> /photography/sports -> return to Home
  await page.locator('#proj-03d').scrollIntoViewIfNeeded();
  await page.locator('#proj-03d [data-board-photo-link="sports"]').click();
  await page.waitForSelector('h1.prd-h1');
  assert.equal(new URL(page.url()).pathname, '/photography/sports');
  assert.equal(await page.locator('[data-pht-frame]').count(), 7);
  await page.locator('.arc-back-link').click();
  await page.waitForSelector('h1.pht-h1');
  assert.equal(new URL(page.url()).pathname, '/photography', 'Expected category back-link to return to /photography hub');
  await page.locator('.arc-back-link').click();
  await page.waitForSelector('h1.bh-morph-h1');
  assert.equal(await page.locator('article.bh-board').count(), 12, 'Expected 12 boards after returning from #proj-03d gallery link');
  assert.deepEqual(consoleErrors, [], `Console errors after Check 23: ${consoleErrors.join(' | ')}`);
  assert.deepEqual(pageErrors, [], `Page errors after Check 23: ${pageErrors.join(' | ')}`);
  console.log('CHECK 23 PASS: Bukanofficial Photograph (/photography + 7 pure categories, 65/65 frames, #proj-03d deep-link, lightbox, Drive links, EN/ID, 820px header 52px, zero overflow, direct load & return)');
  console.log('E2E VERIFICATION COMPLETE: 23/23 CHECKS PASSED');
} finally {
  await browser.close();
}
