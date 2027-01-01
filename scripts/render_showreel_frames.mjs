import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(import.meta.dirname, '..');
const MANIFEST_PATH = process.argv[2];
if (!MANIFEST_PATH || !fs.existsSync(MANIFEST_PATH)) {
  throw new Error('Usage: node render_showreel_frames.mjs <manifest.json>');
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'));
const FPS = manifest.fps || 30;
const WIDTH = manifest.width || 1920;
const HEIGHT = manifest.height || 1080;
const BPM = manifest.bpm || 124.0;
const REQUIRED_FONTS = ['Archivo', 'Instrument Serif', 'Manrope', 'JetBrains Mono'];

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

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

// Ephemeral localhost static server mapping repo root (zero external requests)
const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(ROOT, safePath);
  if (!fullPath.startsWith(ROOT) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(fullPath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(fullPath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const STAGE_URL = `http://127.0.0.1:${port}/scripts/showreel_stage.html`;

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
  const failedUrls = [];
  page.on('response', (res) => {
    if (res.status() >= 400) failedUrls.push(`${res.status()} ${res.url()}`);
  });
  await page.goto(STAGE_URL, { waitUntil: 'networkidle', timeout: 45000 });
  if (failedUrls.length > 0) {
    throw new Error(`HTTP failures loading showreel_stage.html: ${failedUrls.join(', ')}`);
  }

  const readiness = await page.evaluate(async (requiredFonts) => {
    const faceLoads = Array.from(document.fonts).map((f) =>
      f.load().catch(() => null)
    );
    await Promise.all(faceLoads);
    await document.fonts.ready;
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((r) => {
              img.addEventListener('load', r, { once: true });
              img.addEventListener('error', r, { once: true });
            })
      )
    );
    const brokenImgs = imgs
      .filter((img) => img.naturalWidth === 0)
      .map((img) => img.getAttribute('src') || '(empty)');
    const loadedFamilies = new Set(
      Array.from(document.fonts)
        .filter((f) => f.status === 'loaded')
        .map((f) => f.family.replace(/^['"]|['"]$/g, ''))
    );
    const missingFonts = requiredFonts.filter((name) => !loadedFamilies.has(name));
    return {
      imgCount: imgs.length,
      brokenImgs,
      totalFaces: document.fonts.size,
      loadedFamilies: Array.from(loadedFamilies),
      missingFonts
    };
  }, REQUIRED_FONTS);

  console.log(
    `Stage ready: ${WIDTH}x${HEIGHT} | imgs=${readiness.imgCount} | faces=${readiness.totalFaces} | fonts=${readiness.loadedFamilies.join(', ')}`
  );
  if (readiness.brokenImgs.length > 0) {
    throw new Error(`Broken images in showreel_stage.html: ${readiness.brokenImgs.join(', ')}`);
  }
  if (readiness.missingFonts.length > 0) {
    throw new Error(`Missing loaded fonts in showreel_stage.html: ${readiness.missingFonts.join(', ')}`);
  }

  const cdp = await ctx.newCDPSession(page);

  // Render transparent PNG overlays first (no raw FFmpeg drawtext)
  const overlays = Array.isArray(manifest.overlays) ? manifest.overlays : [];
  if (overlays.length > 0) {
    await cdp.send('Emulation.setDefaultBackgroundColorOverride', {
      color: { r: 0, g: 0, b: 0, a: 0 }
    });
    for (const ov of overlays) {
      fs.mkdirSync(path.dirname(ov.out), { recursive: true });
      await page.evaluate((id) => window.__showOverlay(id), ov.id);
      const { data } = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        omitBackground: true
      });
      fs.writeFileSync(ov.out, Buffer.from(data, 'base64'));
      console.log(`Rendered PNG overlay: ${ov.id} -> ${ov.out}`);
    }
    await page.evaluate(() => window.__showOverlay(null));
    await cdp.send('Emulation.setDefaultBackgroundColorOverride', {
      color: { r: 11, g: 10, b: 9, a: 1 }
    });
  }

  // Render deterministic frame-exact HTML motion segments
  for (const seg of manifest.segments || []) {
    const frames = Number.isInteger(seg.frames)
      ? seg.frames
      : Math.max(1, Math.round(seg.dur * FPS));
    const segDur = frames / FPS;
    fs.mkdirSync(path.dirname(seg.out), { recursive: true });
    const ff = spawn(
      'ffmpeg',
      [
        '-y',
        '-f', 'image2pipe',
        '-vcodec', 'mjpeg',
        '-r', String(FPS),
        '-i', '-',
        '-frames:v', String(frames),
        '-c:v', 'libx264',
        '-preset', 'medium',
        '-crf', '18',
        '-pix_fmt', 'yuv420p',
        '-r', String(FPS),
        '-an',
        seg.out
      ],
      { stdio: ['pipe', 'ignore', 'pipe'] }
    );
    let errText = '';
    ff.stderr.on('data', (d) => (errText += d.toString()));

    for (let f = 0; f < frames; f++) {
      const t = f / FPS;
      await page.evaluate(
        ([id, localT, dur, bpm]) => {
          window.__seekScene(id, localT, dur, bpm);
        },
        [seg.id, t, segDur, BPM]
      );
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 94 });
      const buf = Buffer.from(data, 'base64');
      if (!ff.stdin.write(buf)) {
        await new Promise((r) => ff.stdin.once('drain', r));
      }
    }
    ff.stdin.end();
    const code = await new Promise((r) => ff.on('close', r));
    if (code !== 0) {
      throw new Error(`ffmpeg failed for ${seg.id} (code ${code}): ${errText.slice(-600)}`);
    }
    console.log(`Rendered ${seg.id}: ${frames} frames (${segDur.toFixed(3)}s) -> ${seg.out}`);
  }
} finally {
  await browser.close();
  server.close();
}
