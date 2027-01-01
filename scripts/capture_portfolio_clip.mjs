import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const BASE_URL = process.env.PORTFOLIO_URL || 'http://127.0.0.1:5173/';
const OUT_MP4 =
  process.argv[2] || path.join(os.tmpdir(), 'showreel_v40_cache', 'portfolio_live_1080p.mp4');
const STRIP_JPG = process.argv[3] || '';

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
if (!pw?.chromium) throw new Error('Playwright not found');

const executablePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
].find((p) => fs.existsSync(p));

fs.mkdirSync(path.dirname(OUT_MP4), { recursive: true });
if (STRIP_JPG) fs.mkdirSync(path.dirname(STRIP_JPG), { recursive: true });

const WIDTH = 1920;
const HEIGHT = 1080;
const FPS = 30;
const TOTAL_FRAMES = 105; // 3.50s @ 30fps

const easeInOutCubic = (t) => {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

const ffmpeg = spawn(
  'ffmpeg',
  [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'mjpeg',
    '-r', String(FPS),
    '-i', '-',
    '-frames:v', String(TOTAL_FRAMES),
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '18',
    '-pix_fmt', 'yuv420p',
    '-r', String(FPS),
    '-an',
    OUT_MP4
  ],
  { stdio: ['pipe', 'ignore', 'pipe'] }
);

let ffErr = '';
ffmpeg.stderr.on('data', (d) => {
  ffErr += d.toString();
});

const browser = await pw.chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {})
});

try {
  const ctx = await browser.newContext({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 1
  });
  const page = await ctx.newPage();
  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 45000 });

  // Eager-load images across Hero, Marquee, Spotlight, and Selected Work
  await page.evaluate(async () => {
    await document.fonts.ready;
    const selectors = ['.bh-hero img', '.bm-ribbon img', '#disciplines img', '#selected-work img'];
    const imgs = selectors.flatMap((sel) => Array.from(document.querySelectorAll(sel)));
    for (const img of imgs) {
      img.loading = 'eager';
    }
    await Promise.all(
      imgs.map((img) =>
        img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise((r) => {
              img.addEventListener('load', r, { once: true });
              img.addEventListener('error', r, { once: true });
            })
      )
    );
  });

  // Disable smooth scrolling during programmatic frame capture
  await page.addStyleTag({
    content: 'html { scroll-behavior: auto !important; }'
  });

  await page.waitForTimeout(900);

  const offsets = await page.evaluate(() => {
    const marquee = document.querySelector('.bm-ribbon');
    const disc = document.getElementById('disciplines');
    const sw = document.getElementById('selected-work');
    const rectTop = (el) => (el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : 0);
    const discTop = rectTop(disc);
    const discH = disc ? disc.getBoundingClientRect().height : 800;
    const spotlightY = Math.max(0, Math.round(discTop - Math.max(0, (window.innerHeight - discH) * 0.45)));
    const marqueeY = Math.max(0, Math.round(rectTop(marquee) - window.innerHeight + 190));
    const selectedWorkY = Math.max(0, rectTop(sw) - 52);
    return { marqueeY, spotlightY, selectedWorkY };
  });

  console.log('Captured scroll targets:', offsets);

  const cdp = await ctx.newCDPSession(page);
  const activatePanel = async (idx) => {
    await page.evaluate((i) => {
      const btns = document.querySelectorAll('#disciplines .ds-btn');
      btns[i]?.click();
    }, idx);
  };

  for (let f = 0; f < TOTAL_FRAMES; f++) {
    let targetY = 0;
    if (f <= 10) {
      targetY = 0;
    } else if (f <= 26) {
      const p = easeInOutCubic((f - 10) / 16);
      targetY = offsets.spotlightY * p;
    } else if (f <= 68) {
      targetY = offsets.spotlightY;
    } else if (f <= 86) {
      const p = easeInOutCubic((f - 68) / 18);
      targetY = offsets.spotlightY + (offsets.selectedWorkY - offsets.spotlightY) * p;
    } else {
      targetY = offsets.selectedWorkY + Math.round(((f - 86) / 18) * 180);
    }

    if (f === 36) await activatePanel(1);
    if (f === 48) await activatePanel(2);
    if (f === 60) await activatePanel(3);

    await page.evaluate((y) => {
      window.scrollTo({ top: Math.round(y), behavior: 'instant' });
    }, targetY);

    if (f >= 88) {
      const cardIdx = f < 97 ? 0 : 1;
      const box = await page.locator('#selected-work .sw-item').nth(cardIdx).boundingBox();
      if (box) {
        const localP = cardIdx === 0 ? (f - 88) / 9 : (f - 97) / 8;
        const px = box.x + box.width * (0.28 + 0.44 * localP);
        const py = box.y + box.height * (0.32 + 0.25 * localP);
        await page.mouse.move(px, py);
      }
    }

    await page.waitForTimeout(32);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 94 });
    const buf = Buffer.from(data, 'base64');
    if (!ffmpeg.stdin.write(buf)) {
      await new Promise((r) => ffmpeg.stdin.once('drain', r));
    }
  }

  ffmpeg.stdin.end();
  const exitCode = await new Promise((r) => ffmpeg.on('close', r));
  if (exitCode !== 0) {
    throw new Error(`ffmpeg exited ${exitCode}: ${ffErr.slice(-800)}`);
  }

  if (STRIP_JPG) {
    await new Promise((resolve, reject) => {
      const p = spawn('ffmpeg', [
        '-y', '-v', 'error',
        '-i', OUT_MP4,
        '-vf', 'select=not(mod(n\\,26)),scale=640:360,tile=2x2',
        '-frames:v', '1',
        STRIP_JPG
      ]);
      p.on('close', (c) => (c === 0 ? resolve() : reject(new Error(`strip ffmpeg failed ${c}`))));
    });
  }

  const sz = (fs.statSync(OUT_MP4).size / 1024).toFixed(1);
  console.log(`Captured live v39 portfolio clip: ${OUT_MP4} (${sz} KB, ${TOTAL_FRAMES} frames @ ${FPS}fps)`);
} finally {
  await browser.close();
}
