import { useCallback, useEffect, useState } from 'react';
import { defaultPortfolioState } from '../data/defaultState';
import type {
  CollaboratorItem,
  ContactChannel,
  PortfolioProject,
  PortfolioState,
  ProfileInfo,
  TimelineEntry
} from '../data/types';

import {
  MAX_IMPORT_JSON_BYTES,
  sanitizeHref,
  sanitizeMediaUrl,
  sanitizePortfolioState,
  sanitizeProject,
  validateImageUpload
} from '../utils/security';

const STORAGE_KEY = 'izzul_fata_portfolio_2026_v11';

const DEFAULT_EXIF_PLACEHOLDER = '35mm|f/1.8|1/250s|ISO 400';

function mergeIngestedDefaults(saved: PortfolioState): PortfolioState {
  const defaultMap = new Map(defaultPortfolioState.projects.map((p) => [p.id, p]));
  const mergedProjects = saved.projects.map((p) => {
    const def = defaultMap.get(p.id);
    if (!def) return p;
    const savedExifKey = (p.exifMeta || []).join('|');
    const defExifKey = (def.exifMeta || []).join('|');
    const nextExif =
      def.exifMeta &&
      def.exifMeta.length > 0 &&
      defExifKey !== DEFAULT_EXIF_PLACEHOLDER &&
      savedExifKey === DEFAULT_EXIF_PLACEHOLDER
        ? def.exifMeta
        : p.exifMeta;

    return {
      ...p,
      slotImages: {
        ...def.slotImages,
        ...p.slotImages
      },
      coverImageUrl: p.coverImageUrl || def.coverImageUrl,
      videoEmbedUrl: p.videoEmbedUrl || def.videoEmbedUrl,
      videoFileUrl: p.videoFileUrl || def.videoFileUrl,
      exifMeta: nextExif
    };
  });

  return {
    ...saved,
    profile: {
      ...saved.profile,
      avatarUrl: saved.profile.avatarUrl || defaultPortfolioState.profile.avatarUrl
    },
    projects: mergedProjects
  };
}

function loadInitialState(): PortfolioState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPortfolioState;
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    if (
      parsed &&
      parsed.version === 6 &&
      parsed.profile &&
      Array.isArray(parsed.sections) &&
      Array.isArray(parsed.projects)
    ) {
      return mergeIngestedDefaults(sanitizePortfolioState(parsed, defaultPortfolioState));
    }
    return defaultPortfolioState;
  } catch {
    return defaultPortfolioState;
  }
}

/**
 * Compresses a user-selected image file to a WebP/JPEG data URL so uploaded
 * portfolio assets stay sharp while fitting comfortably in browser storage.
 */
export function compressImageFile(
  file: File,
  maxWidth = 1280,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      validateImageUpload(file);
    } catch (err) {
      reject(err instanceof Error ? err : new Error('Unsupported image file.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas is unavailable in this browser.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const out = canvas.toDataURL('image/webp', quality);
        resolve(out.startsWith('data:image/webp') ? out : canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function usePortfolioStore() {
  const [state, setState] = useState<PortfolioState>(loadInitialState);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setStorageWarning(null);
    } catch {
      setStorageWarning(
        'Browser storage is nearly full. Remove large images or export a JSON backup first.'
      );
    }
  }, [state]);

  const updateProfile = useCallback((patch: Partial<ProfileInfo>) => {
    const safePatch: Partial<ProfileInfo> =
      'avatarUrl' in patch ? { ...patch, avatarUrl: sanitizeMediaUrl(patch.avatarUrl) } : patch;
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...safePatch }
    }));
  }, []);

  const updateContact = useCallback(
    (id: ContactChannel['id'], patch: Partial<ContactChannel>) => {
      const safePatch: Partial<ContactChannel> =
        'href' in patch ? { ...patch, href: sanitizeHref(patch.href) ?? '#' } : patch;
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          contacts: prev.profile.contacts.map((c) =>
            c.id === id ? { ...c, ...safePatch } : c
          )
        }
      }));
    },
    []
  );

  const addProject = useCallback((project: Omit<PortfolioProject, 'id' | 'createdAt'>) => {
    const newProject: PortfolioProject = sanitizeProject({
      ...project,
      id: `proj-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString().slice(0, 10)
    });
    setState((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject]
    }));
    return newProject.id;
  }, []);

  const updateProject = useCallback((id: string, patch: Partial<PortfolioProject>) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id
          ? {
              ...p,
              ...patch,
              coverImageUrl: 'coverImageUrl' in patch ? sanitizeMediaUrl(patch.coverImageUrl) : p.coverImageUrl,
              videoFileUrl: 'videoFileUrl' in patch ? sanitizeMediaUrl(patch.videoFileUrl) : p.videoFileUrl
            }
          : p
      )
    }));
  }, []);

  const updateProjectSlotImage = useCallback(
    (projectId: string, slotKey: string, url?: string) => {
      const safeUrl = sanitizeMediaUrl(url);
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => {
          if (p.id !== projectId) return p;
          const nextSlots = { ...(p.slotImages || {}) };
          if (safeUrl) {
            nextSlots[slotKey] = safeUrl;
          } else {
            delete nextSlots[slotKey];
          }
          return { ...p, slotImages: nextSlots, isTemplateSlot: safeUrl ? false : p.isTemplateSlot };
        })
      }));
    },
    []
  );

  const deleteProject = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id)
    }));
  }, []);

  const moveProject = useCallback((id: string, direction: 'up' | 'down') => {
    setState((prev) => {
      const idx = prev.projects.findIndex((p) => p.id === id);
      if (idx === -1) return prev;
      const target = direction === 'up' ? idx - 1 : idx + 1;
      if (target < 0 || target >= prev.projects.length) return prev;
      const copy = [...prev.projects];
      const [moved] = copy.splice(idx, 1);
      copy.splice(target, 0, moved);
      return { ...prev, projects: copy };
    });
  }, []);

  const upsertTimelineItem = useCallback(
    (listKey: 'education' | 'career', item: TimelineEntry) => {
      setState((prev) => {
        const list = prev.profile[listKey];
        const exists = list.some((entry) => entry.id === item.id);
        const nextList = exists
          ? list.map((entry) => (entry.id === item.id ? item : entry))
          : [...list, item];
        return {
          ...prev,
          profile: { ...prev.profile, [listKey]: nextList }
        };
      });
    },
    []
  );

  const deleteTimelineItem = useCallback((listKey: 'education' | 'career', id: string) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [listKey]: prev.profile[listKey].filter((entry) => entry.id !== id)
      }
    }));
  }, []);

  const upsertCollaborator = useCallback((item: CollaboratorItem) => {
    const safeItem: CollaboratorItem = {
      ...item,
      logoUrl: sanitizeMediaUrl(item.logoUrl)
    };
    setState((prev) => {
      const list = prev.profile.collaborators;
      const exists = list.some((c) => c.id === safeItem.id);
      const next = exists ? list.map((c) => (c.id === safeItem.id ? safeItem : c)) : [...list, safeItem];
      return {
        ...prev,
        profile: { ...prev.profile, collaborators: next }
      };
    });
  }, []);

  const deleteCollaborator = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        collaborators: prev.profile.collaborators.filter((c) => c.id !== id)
      }
    }));
  }, []);

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-template-${state.profile.year}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importJson = useCallback((jsonText: string): { ok: boolean; message: string } => {
    try {
      if (jsonText.length > MAX_IMPORT_JSON_BYTES) {
        return { ok: false, message: 'JSON file is too large (maximum 5 MB).' };
      }
      const parsed = JSON.parse(jsonText) as Partial<PortfolioState>;
      if (
        !parsed ||
        !parsed.profile ||
        !Array.isArray(parsed.sections) ||
        !Array.isArray(parsed.projects)
      ) {
        return { ok: false, message: 'Invalid JSON structure. Use a file exported from this template.' };
      }
      const clean = sanitizePortfolioState(parsed, defaultPortfolioState);
      setState(clean);
      return { ok: true, message: `Imported ${clean.projects.length} boards and profile settings.` };
    } catch {
      return { ok: false, message: 'Selected file could not be parsed as valid JSON.' };
    }
  }, []);

  const generateTsExport = useCallback(() => {
    return `import type { PortfolioState } from './types';\n\nexport const defaultPortfolioState: PortfolioState = ${JSON.stringify(state, null, 2)};\n`;
  }, [state]);

  const resetToDefault = useCallback(() => {
    setState(defaultPortfolioState);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  return {
    state,
    storageWarning,
    updateProfile,
    updateContact,
    addProject,
    updateProject,
    updateProjectSlotImage,
    deleteProject,
    moveProject,
    upsertTimelineItem,
    deleteTimelineItem,
    upsertCollaborator,
    deleteCollaborator,
    exportJson,
    importJson,
    generateTsExport,
    resetToDefault
  };
}
