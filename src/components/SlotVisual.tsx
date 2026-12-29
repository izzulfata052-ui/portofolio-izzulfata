import { useRef, type ReactNode } from 'react';
import { compressImageFile } from '../state/usePortfolioStore';
import { sanitizeMediaUrl } from '../utils/security';

interface SlotVisualProps {
  src?: string;
  label: string;
  ratio?: string;
  tone?: 'light' | 'dark' | 'tint' | 'sketch' | 'cream' | 'mint' | 'sky';
  pattern?: 'none' | 'editorial' | 'blueprint' | 'dark-sheen' | 'sketch-lines';
  fallbackArt?: ReactNode;
  frameless?: boolean;
  editMode: boolean;
  onUpload?: (dataUrl: string) => void;
  onZoom?: (src: string, label: string) => void;
  className?: string;
  children?: ReactNode;
}

export function SlotVisual({
  src,
  label,
  ratio = '16 / 10',
  tone = 'light',
  pattern = 'editorial',
  fallbackArt,
  frameless = false,
  editMode,
  onUpload,
  onZoom,
  className = '',
  children
}: SlotVisualProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFile = async (file?: File) => {
    if (!file || !onUpload) return;
    try {
      const dataUrl = await compressImageFile(file, 1280, 0.82);
      onUpload(dataUrl);
    } catch {
      // ignore invalid image silently
    }
  };

  const safeSrc = sanitizeMediaUrl(src);
  const hasArt = Boolean(safeSrc || fallbackArt);

  return (
    <div
      className={`slot-visual ${frameless ? 'slot-visual--frameless' : `slot-visual--${tone} slot-pattern--${pattern}`} ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {safeSrc ? (
        <button
          type="button"
          className="slot-img-btn"
          aria-label={`Inspect ${label}`}
          onClick={() => onZoom?.(safeSrc, label)}
        >
          <img src={safeSrc} alt={label} loading="lazy" />
        </button>
      ) : fallbackArt ? (
        <div className="slot-art-fill" aria-hidden="true">
          {fallbackArt}
        </div>
      ) : (
        <div className="slot-placeholder">
          <span className="slot-caption">{label}</span>
        </div>
      )}

      {children}

      {editMode && onUpload && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="sr-only"
            aria-label={`Upload image for ${label}`}
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            className="slot-upload-btn print-hide"
            onClick={() => inputRef.current?.click()}
          >
            {hasArt ? 'Replace' : 'Upload'}
          </button>
        </>
      )}
    </div>
  );
}
