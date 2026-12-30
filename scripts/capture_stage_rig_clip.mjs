import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const BASE_URL = process.env.PORTFOLIO_URL || 'http://127.0.0.1:5173/';
const OUT_MP4 =
  process.argv[2] || path.join(os.tmpdir(), 'showreel_v18_cache', 'stage_rig_clip.mp4');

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
    // next
  }
}
if (!pw?.chromium) throw new Error('Playwright not found');

const executablePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
].find((p) => fs.existsSync(p));

fs.mkdirSync(path.dirname(OUT_MP4), { recursive: true });

const FPS = 30;
const TOTAL_FRAMES = 105; // 3.5s @ 30fps

const ffmpeg = spawn(
  'ffmpeg',
  [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'mjpeg',
    '-r', String(FPS),
    '-i', '-',
    '-vf', 'scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720',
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
  // Generous viewport so #proj-04b .stage-rig-viewport sits cleanly inside the screen with no fixed hacks
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 30000 });
  await page.locator('#proj-04b').scrollIntoViewIfNeeded();
  await page.waitForSelector('#proj-04b [data-stage-rig="three-r188"] canvas', { timeout: 20000 });
  await page.addStyleTag({
    content: `
      .three-watch-hint, .studio-header { opacity: 0 !important; pointer-events: none !important; }
      #proj-04b .stage-rig-viewport { max-height: 680px !important; }
    `
  });
  await page.evaluate(() => {
    const el = document.querySelector('#proj-04b .stage-rig-viewport');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
    window.dispatchEvent(new Event('resize'));
  });
  await page.waitForTimeout(700);

  const locator = page.locator('#proj-04b .stage-rig-viewport');

  const clickCam = async (camText) => {
    await page.evaluate((txt) => {
      const btn = Array.from(document.querySelectorAll('#proj-04b .rig-btn--cam')).find((el) =>
        (el.textContent || '').includes(txt)
      );
      btn?.click();
    }, camText);
  };
  const clickLight = async (lightText) => {
    await page.evaluate((txt) => {
      const btn = Array.from(document.querySelectorAll('#proj-04b .rig-btn--light')).find((el) =>
        (el.textContent || '').includes(txt)
      );
      btn?.click();
    }, lightText);
  };

  const cues = new Map([
    [0, { cam: 'CAM 1 WIDE', light: 'Tungsten' }],
    [24, { cam: 'CAM 2 FOH', light: 'Crimson Live' }],
    [50, { cam: 'CAM 3 STAGE L', light: 'Broadcast Cool' }],
    [76, { cam: 'CAM 4 CRANE', light: 'Crimson Live' }]
  ]);

  let minByteLen = Infinity;
  let maxByteLen = 0;

  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const cue = cues.get(f);
    if (cue) {
      await clickCam(cue.cam);
      await clickLight(cue.light);
    }
    await page.waitForTimeout(30);
    const buf = await locator.screenshot({ type: 'jpeg', quality: 92 });
    if (buf.length < minByteLen) minByteLen = buf.length;
    if (buf.length > maxByteLen) maxByteLen = buf.length;
    if (!ffmpeg.stdin.write(buf)) {
      await new Promise((r) => ffmpeg.stdin.once('drain', r));
    }
  }

  ffmpeg.stdin.end();
  const exitCode = await new Promise((r) => ffmpeg.on('close', r));
  if (exitCode !== 0) {
    throw new Error(`ffmpeg exited ${exitCode}: ${ffErr.slice(-800)}`);
  }
  const sz = (fs.statSync(OUT_MP4).size / 1024).toFixed(1);
  console.log(
    `Captured 3D stage rig clip: ${OUT_MP4} (${sz} KB, ${TOTAL_FRAMES} frames @ ${FPS}fps, jpeg=${minByteLen}..${maxByteLen}B)`
  );
} finally {
  await browser.close();
}
