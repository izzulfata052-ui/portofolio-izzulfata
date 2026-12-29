import type { BoardLayoutVariant, SectionCode } from '../data/types';

export interface AutoMatchInput {
  fileName?: string;
  title?: string;
  role?: string;
  summary?: string;
  aspectRatio?: number;
  isVideo?: boolean;
  section?: SectionCode;
}

export interface AutoMatchResult {
  section: SectionCode;
  layout: BoardLayoutVariant;
  reason: string;
}

const KEYWORD_RULES: Array<{
  section: SectionCode;
  layout: BoardLayoutVariant;
  words: string[];
  reason: string;
}> = [
  {
    section: '01',
    layout: 'showreel-broadcast',
    words: ['vmix', 'broadcast', 'livestream', 'live stream', 'stream', 'playback', 'multicam', 'multi-cam', 'switch', 'pgm', 'showreel', 'reel'],
    reason: 'Matched broadcast/showreel discipline keywords'
  },
  {
    section: '01',
    layout: 'crimson-campaign',
    words: ['video edit', 'editing', 'highlight', 'commercial', 'cut', 'teaser', 'aftermovie', 'trailer', 'short', 'reels', 'tiktok'],
    reason: 'Matched commercial video edit / vertical reel keywords'
  },
  {
    section: '02',
    layout: 'ice-3d-video',
    words: ['3d', 'blender', 'cinema4d', 'c4d', 'watch', 'product render', 'cgi', 'webgl', 'threejs', 'three.js'],
    reason: 'Matched 3D visualization and CGI keywords'
  },
  {
    section: '02',
    layout: 'midnight-cgi',
    words: ['motion', 'after effects', 'ae', 'kinetic', 'title', 'intro', 'bumper', 'lower third', 'vfx', 'animasi', 'animation'],
    reason: 'Matched motion graphics and kinetic title keywords'
  },
  {
    section: '02',
    layout: 'spark-pipeline',
    words: ['sketch', 'storyboard', 'wip', 'pipeline', 'breakdown', 'process', 'blockout'],
    reason: 'Matched breakdown and pipeline keywords'
  },
  {
    section: '03',
    layout: 'photo-editorial',
    words: ['photo', 'foto', 'fotografi', 'photography', 'portrait', 'potret', 'stage', 'panggung', 'event', 'wedding', 'street', 'sony', 'canon', 'fuji', 'raw', 'lightroom', 'dsc_', 'img_'],
    reason: 'Matched editorial photography keywords'
  },
  {
    section: '03',
    layout: 'key-visual',
    words: ['key visual', 'poster', 'campaign', 'visual direction', 'banner', 'cover', 'feed', 'carousel'],
    reason: 'Matched campaign key visual keywords'
  },
  {
    section: '04',
    layout: 'web-3d-showcase',
    words: ['web', 'website', 'react', 'next', 'vite', 'typescript', 'html', 'css', 'ui', 'ux', 'figma', 'github', 'app', 'dashboard', 'landing', 'frontend', 'dev', 'code', 'kode'],
    reason: 'Matched web development and interactive UI keywords'
  }
];

export function recommendBoardTemplate(input: AutoMatchInput): AutoMatchResult {
  const hay = [input.fileName, input.title, input.role, input.summary]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (input.isVideo) {
    if (input.aspectRatio && input.aspectRatio < 0.8) {
      return {
        section: input.section || '01',
        layout: 'crimson-campaign',
        reason: 'Vertical 9:16 video matches Crimson Billboard & Reel layout'
      };
    }
    return {
      section: input.section || '01',
      layout: 'showreel-broadcast',
      reason: 'Landscape video matches Dark Broadcast Showreel layout'
    };
  }

  for (const rule of KEYWORD_RULES) {
    if (rule.words.some((w) => hay.includes(w))) {
      return {
        section: input.section || rule.section,
        layout: rule.layout,
        reason: rule.reason
      };
    }
  }

  if (input.section === '01') {
    return {
      section: '01',
      layout: input.aspectRatio && input.aspectRatio < 0.8 ? 'crimson-campaign' : 'showreel-broadcast',
      reason: 'Defaulted to Section 01 broadcast/video showreel layout'
    };
  }
  if (input.section === '02') {
    return {
      section: '02',
      layout: 'midnight-cgi',
      reason: 'Defaulted to Section 02 dark motion graphics stage'
    };
  }
  if (input.section === '03') {
    return {
      section: '03',
      layout: 'photo-editorial',
      reason: 'Defaulted to Section 03 editorial photography contact sheet'
    };
  }
  if (input.section === '04') {
    return {
      section: '04',
      layout: 'web-3d-showcase',
      reason: 'Defaulted to Section 04 interactive web and 3D deck'
    };
  }

  if (input.aspectRatio && input.aspectRatio < 0.82) {
    return {
      section: '01',
      layout: 'crimson-campaign',
      reason: 'Portrait 9:16 frame paired with vertical reel layout'
    };
  }
  if (input.aspectRatio && input.aspectRatio >= 1.55) {
    return {
      section: '03',
      layout: 'key-visual',
      reason: 'Widescreen 16:9 image paired with key visual breakdown'
    };
  }

  return {
    section: '03',
    layout: 'photo-editorial',
    reason: 'General image paired with editorial contact-sheet gallery'
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${[clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

export function extractDominantPalette(dataUrl: string, maxColors = 6): Promise<string[]> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onerror = () => resolve(['#212A2F', '#544DDA', '#D2E2FB', '#C8352D']);
    img.onload = () => {
      try {
        const size = 48;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(['#212A2F', '#544DDA', '#D2E2FB', '#C8352D']);
          return;
        }
        ctx.drawImage(img, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;

        const buckets = new Map<string, { count: number; r: number; g: number; b: number }>();
        for (let i = 0; i < data.length; i += 4) {
          const a = data[i + 3];
          if (a < 180) continue;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const sat = max - min;
          // Filter out near-white and flat low-contrast grays
          if (lum > 240 && sat < 20) continue;
          if (lum < 14 && sat < 12) continue;

          const kr = Math.floor(r / 32) * 32;
          const kg = Math.floor(g / 32) * 32;
          const kb = Math.floor(b / 32) * 32;
          const key = `${kr},${kg},${kb}`;
          const cur = buckets.get(key) || { count: 0, r: 0, g: 0, b: 0 };
          cur.count += 1;
          cur.r += r;
          cur.g += g;
          cur.b += b;
          buckets.set(key, cur);
        }

        const sorted = Array.from(buckets.values())
          .sort((a, b) => b.count - a.count)
          .map((v) => ({
            r: v.r / v.count,
            g: v.g / v.count,
            b: v.b / v.count
          }));

        const chosen: Array<{ r: number; g: number; b: number }> = [];
        for (const c of sorted) {
          const distinct = chosen.every(
            (e) => Math.hypot(c.r - e.r, c.g - e.g, c.b - e.b) >= 48
          );
          if (distinct) {
            chosen.push(c);
          }
          if (chosen.length >= maxColors) break;
        }

        const out = chosen.map((c) => rgbToHex(c.r, c.g, c.b));
        resolve(out.length >= 2 ? out : ['#212A2F', '#544DDA', '#D2E2FB', '#C8352D']);
      } catch {
        resolve(['#212A2F', '#544DDA', '#D2E2FB', '#C8352D']);
      }
    };
    img.src = dataUrl;
  });
}

export function probeMediaDimensions(file: File): Promise<{ aspectRatio: number; isVideo: boolean }> {
  return new Promise((resolve) => {
    if (file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      const vid = document.createElement('video');
      vid.preload = 'metadata';
      vid.onloadedmetadata = () => {
        const ar = vid.videoHeight > 0 ? vid.videoWidth / vid.videoHeight : 16 / 9;
        URL.revokeObjectURL(url);
        resolve({ aspectRatio: ar, isVideo: true });
      };
      vid.onerror = () => {
        URL.revokeObjectURL(url);
        resolve({ aspectRatio: 16 / 9, isVideo: true });
      };
      vid.src = url;
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const ar = img.height > 0 ? img.width / img.height : 4 / 3;
        resolve({ aspectRatio: ar, isVideo: false });
      };
      img.onerror = () => resolve({ aspectRatio: 4 / 3, isVideo: false });
      img.src = String(reader.result);
    };
    reader.onerror = () => resolve({ aspectRatio: 4 / 3, isVideo: false });
    reader.readAsDataURL(file);
  });
}
