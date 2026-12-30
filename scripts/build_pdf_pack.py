"""
Build reusable dual PDF pack for Izzul Fata Portfolio 2026 (v20).
1. Uses headless Chromium (via Node playwright-core) to render:
   - Full-resolution 11-page archival deck -> scratch/v20_audit/portfolio-deck-2026-v20.pdf
   - 1-page pure-white ATS CV (Broadcast & TV KP track) -> public/downloads/izzul-fata-cv-2026-kp.pdf
2. Uses PyMuPDF (fitz) to compress the 11-page deck into an email-ready PDF (< 8 MB):
   - public/downloads/izzul-fata-portfolio-deck-2026-email.pdf (150 DPI JPEG q82, exact 11 pages)
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import pymupdf as fitz

REPO_ROOT = Path(__file__).resolve().parent.parent
BASE_URL = os.environ.get("PORTFOLIO_URL", "http://127.0.0.1:5173/")
AUDIT_DIR = Path(
    os.environ.get(
        "AUDIT_DIR",
        r"C:\Users\Acer\.gemini\antigravity\brain\5fc6dc54-8798-43af-b6e3-19fb3ea70551\scratch\v20_audit",
    )
)
DOWNLOADS_DIR = REPO_ROOT / "public" / "downloads"

ARCHIVE_DECK = AUDIT_DIR / "portfolio-deck-2026-v20.pdf"
ARCHIVE_CV = AUDIT_DIR / "cv-izzul-fata-2026-v20.pdf"
EMAIL_DECK = DOWNLOADS_DIR / "izzul-fata-portfolio-deck-2026-email.pdf"
PUBLIC_CV = DOWNLOADS_DIR / "izzul-fata-cv-2026-kp.pdf"

MAX_EMAIL_BYTES = 8 * 1024 * 1024

PRINT_HELPER_JS = r"""
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const candidates = [
  'playwright',
  'playwright-core',
  'C:\\Users\\Acer\\.gemini\\config\\plugins\\explainer-video\\node_modules\\playwright-core',
  'C:\\Users\\Acer\\AppData\\Local\\npm-cache\\_npx\\9833c18b2d85bc59\\node_modules\\playwright-core'
];
let pw = null;
for (const c of candidates) {
  try { pw = require(c); break; } catch {}
}
if (!pw?.chromium) throw new Error('Could not locate playwright / playwright-core.');

const chromePaths = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
];
const executablePath = chromePaths.find((p) => fs.existsSync(p));

const [baseUrl, deckOut, cvOut] = process.argv.slice(2);
const browser = await pw.chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {})
});

try {
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(baseUrl, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForSelector('h1.bh-morph-h1');

  const sectionCount = await page.locator('.bh-section-block').count();
  for (let i = 0; i < sectionCount; i++) {
    await page.locator('.bh-section-block').nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
  }
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'));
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

  await page.emulateMedia({ media: 'print' });
  await page.waitForTimeout(250);
  await page.pdf({
    path: deckOut,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true
  });

  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('.rail-desktop .rail-btn--cv').click();
  await page.waitForSelector('.cv-sheet[data-cv-track="kp"]');
  await page.evaluate(() => {
    document.documentElement.classList.add('print-cv-only');
    document.body.classList.add('print-cv-only');
  });
  await page.emulateMedia({ media: 'print' });
  await page.waitForTimeout(200);
  await page.pdf({
    path: cvOut,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true
  });
} finally {
  await browser.close();
}
"""


def compress_pdf_jpeg(src_path: Path, dst_path: Path, dpi: int = 150, quality: int = 82) -> int:
    src = fitz.open(str(src_path))
    out = fitz.open()
    try:
        for page in src:
            pix = page.get_pixmap(dpi=dpi, colorspace=fitz.csRGB, alpha=False)
            img_bytes = pix.tobytes(output="jpeg", jpg_quality=quality)
            new_page = out.new_page(width=page.rect.width, height=page.rect.height)
            new_page.insert_image(new_page.rect, stream=img_bytes)
        out.set_metadata(
            {
                "title": "Izzul Fata - Portfolio Deck 2026 (Email Edition)",
                "author": "Izzul Fata",
                "subject": "Hybrid Creative Technologist - Broadcast, Film, Photo & Web",
                "keywords": "vMix, Broadcast, STMM MMTC, Bukanofficial, Dhanis Production, Portfolio 2026",
            }
        )
        out.save(str(dst_path), garbage=4, deflate=True, clean=True)
        return len(out)
    finally:
        out.close()
        src.close()


def main() -> None:
    AUDIT_DIR.mkdir(parents=True, exist_ok=True)
    DOWNLOADS_DIR.mkdir(parents=True, exist_ok=True)

    with tempfile.NamedTemporaryFile("w", suffix=".mjs", delete=False, encoding="utf-8") as tmp:
        tmp.write(PRINT_HELPER_JS)
        helper_path = Path(tmp.name)

    try:
        subprocess.run(
            ["node", str(helper_path), BASE_URL, str(ARCHIVE_DECK), str(PUBLIC_CV)],
            check=True,
        )
    finally:
        helper_path.unlink(missing_ok=True)

    with fitz.open(str(ARCHIVE_DECK)) as d:
        archive_pages = len(d)
    if archive_pages != 11:
        raise RuntimeError(f"Expected 11 pages in archive deck, got {archive_pages}")

    with fitz.open(str(PUBLIC_CV)) as c:
        cv_pages = len(c)
    if cv_pages != 1:
        raise RuntimeError(f"Expected 1 page in KP CV, got {cv_pages}")
    shutil.copy2(PUBLIC_CV, ARCHIVE_CV)

    chosen_dpi = 150
    chosen_q = 82
    email_pages = compress_pdf_jpeg(ARCHIVE_DECK, EMAIL_DECK, dpi=chosen_dpi, quality=chosen_q)
    email_size = EMAIL_DECK.stat().st_size

    if email_size >= MAX_EMAIL_BYTES:
        for dpi, q in ((140, 76), (130, 72), (120, 68)):
            chosen_dpi, chosen_q = dpi, q
            email_pages = compress_pdf_jpeg(ARCHIVE_DECK, EMAIL_DECK, dpi=dpi, quality=q)
            email_size = EMAIL_DECK.stat().st_size
            if email_size < MAX_EMAIL_BYTES:
                break

    if email_pages != 11:
        raise RuntimeError(f"Expected 11 pages in email deck, got {email_pages}")
    if email_size >= MAX_EMAIL_BYTES:
        raise RuntimeError(f"Email PDF still exceeds 8 MB: {email_size} bytes")

    report = {
        "archiveDeck": {"path": str(ARCHIVE_DECK), "pages": archive_pages, "bytes": ARCHIVE_DECK.stat().st_size},
        "emailDeck": {
            "path": str(EMAIL_DECK),
            "pages": email_pages,
            "bytes": email_size,
            "mb": round(email_size / (1024 * 1024), 2),
            "dpi": chosen_dpi,
            "jpegQuality": chosen_q,
        },
        "kpCv": {"path": str(PUBLIC_CV), "pages": cv_pages, "bytes": PUBLIC_CV.stat().st_size},
    }
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
