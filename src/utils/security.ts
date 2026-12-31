import type { GalleryImageItem, PortfolioProject, PortfolioState } from '../data/types';

const MAX_URL_LENGTH = 2048;
export const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
export const MAX_IMPORT_JSON_BYTES = 5 * 1024 * 1024;

const ALLOWED_IMAGE_MIME = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const ALLOWED_IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const RASTER_DATA_URL_RE = /^data:image\/(webp|png|jpeg|gif);base64,[A-Za-z0-9+/=]+$/i;
const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const YOUTUBE_EMBED_HOSTS = new Set([
  'www.youtube.com',
  'youtube.com',
  'www.youtube-nocookie.com',
  'youtube-nocookie.com'
]);

/**
 * Strips prototype-pollution keys recursively from parsed JSON objects.
 */
export function stripDangerousKeys<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripDangerousKeys(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (DANGEROUS_KEYS.has(k)) continue;
      out[k] = stripDangerousKeys(v);
    }
    return out as T;
  }
  return value;
}

/**
 * Allows only https:, http:, mailto:, tel:, single-slash relative paths, and #anchors.
 * Blocks javascript:, vbscript:, data:, and protocol-relative // URLs.
 */
export function sanitizeHref(raw?: string): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_URL_LENGTH) return undefined;
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) return undefined;
  if (trimmed.startsWith('//')) return undefined;
  if (trimmed.startsWith('#') || trimmed.startsWith('/')) return trimmed;

  try {
    const parsed = new URL(trimmed);
    const proto = parsed.protocol.toLowerCase();
    if (proto === 'https:' || proto === 'http:' || proto === 'mailto:' || proto === 'tel:') {
      return trimmed;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

/**
 * Allows only https:, http:, single-slash local paths, blob:, and raster base64 data URLs.
 * Blocks data:image/svg+xml and executable schemes.
 */
export function sanitizeMediaUrl(raw?: string): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) return undefined;
  if (trimmed.startsWith('//')) return undefined;
  if (trimmed.startsWith('data:')) {
    return RASTER_DATA_URL_RE.test(trimmed) ? trimmed : undefined;
  }
  if (trimmed.length > MAX_URL_LENGTH) return undefined;
  if (trimmed.startsWith('/')) return trimmed;
  if (trimmed.startsWith('blob:')) return trimmed;

  try {
    const parsed = new URL(trimmed);
    const proto = parsed.protocol.toLowerCase();
    if (proto === 'https:' || proto === 'http:') return trimmed;
    return undefined;
  } catch {
    return undefined;
  }
}

/**
 * Strictly allowlists trusted HTTPS video embed origins for iframe rendering.
 */
export function sanitizeVideoEmbedUrl(raw?: string): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_URL_LENGTH) return undefined;
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) return undefined;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol.toLowerCase() !== 'https:') return undefined;
    const host = parsed.hostname.toLowerCase();
    if (YOUTUBE_EMBED_HOSTS.has(host) && parsed.pathname.startsWith('/embed/')) {
      return parsed.toString();
    }
    if (host === 'player.vimeo.com' && parsed.pathname.startsWith('/video/')) {
      return parsed.toString();
    }
    if (
      host === 'drive.google.com' &&
      /^\/file\/d\/[A-Za-z0-9_-]{10,}\/preview$/.test(parsed.pathname)
    ) {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

/**
 * Validates raster image uploads before reading/compressing them in the browser.
 */
export function validateImageUpload(file: File): void {
  if (!file || typeof file.size !== 'number') {
    throw new Error('Invalid image file selected.');
  }
  if (file.size <= 0) {
    throw new Error('Selected file is empty.');
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error('Image is too large (maximum 15 MB).');
  }
  const mime = (file.type || '').toLowerCase();
  if (!ALLOWED_IMAGE_MIME.has(mime)) {
    throw new Error('Unsupported image format. Use JPG, PNG, WebP, or GIF.');
  }
  const match = file.name.toLowerCase().match(/(\.[^.]+)$/);
  const ext = match ? match[1] : '';
  if (!ext || !ALLOWED_IMAGE_EXT.has(ext)) {
    throw new Error('Unsupported file extension. Use .jpg, .jpeg, .png, .webp, or .gif.');
  }
}

export function sanitizeProject(project: PortfolioProject): PortfolioProject {
  const safeSlots: Record<string, string> = {};
  if (project.slotImages && typeof project.slotImages === 'object') {
    for (const [key, val] of Object.entries(project.slotImages)) {
      if (DANGEROUS_KEYS.has(key)) continue;
      const safe = sanitizeMediaUrl(val);
      if (safe) safeSlots[key] = safe;
    }
  }

  const safeGallery: GalleryImageItem[] = Array.isArray(project.galleryImages)
    ? project.galleryImages
        .map((item) => {
          if (!item || typeof item !== 'object') return null;
          const safeUrl = sanitizeMediaUrl(item.url);
          if (!safeUrl) return null;
          return {
            id: String(item.id ?? ''),
            url: safeUrl,
            caption: String(item.caption ?? '')
          };
        })
        .filter((item): item is GalleryImageItem => Boolean(item))
    : [];

  return {
    ...project,
    coverImageUrl: sanitizeMediaUrl(project.coverImageUrl),
    videoEmbedUrl: sanitizeVideoEmbedUrl(project.videoEmbedUrl),
    videoFileUrl: sanitizeMediaUrl(project.videoFileUrl),
    deliverableUrl: sanitizeHref(project.deliverableUrl),
    repoUrl: sanitizeHref(project.repoUrl),
    slotImages: safeSlots,
    galleryImages: safeGallery
  };
}

export function sanitizePortfolioState(
  raw: Partial<PortfolioState>,
  fallback: PortfolioState
): PortfolioState {
  const clean = stripDangerousKeys(raw);
  const profileSource = clean.profile ?? fallback.profile;
  const contacts = Array.isArray(profileSource.contacts)
    ? profileSource.contacts.map((c) => ({
        ...c,
        href: sanitizeHref(c.href) ?? '#'
      }))
    : fallback.profile.contacts;

  const collaborators = Array.isArray(profileSource.collaborators)
    ? profileSource.collaborators.map((col) => ({
        ...col,
        logoUrl: sanitizeMediaUrl(col.logoUrl)
      }))
    : fallback.profile.collaborators;

  const sections =
    Array.isArray(clean.sections) && clean.sections.length > 0
      ? clean.sections
      : fallback.sections;

  const projects = Array.isArray(clean.projects)
    ? clean.projects.map((p) => sanitizeProject(p))
    : fallback.projects;

  return {
    version: 6,
    profile: {
      ...fallback.profile,
      ...profileSource,
      avatarUrl: sanitizeMediaUrl(profileSource.avatarUrl),
      contacts,
      collaborators
    },
    sections,
    projects
  };
}
