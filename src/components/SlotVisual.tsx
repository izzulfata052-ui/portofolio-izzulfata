import type { ReactNode } from 'react';
import { sanitizeMediaUrl } from '../utils/security';

interface SlotVisualProps {
  src?: string;
  label: string;
  ratio?: string;
  tone?: 'light' | 'dark' | 'tint' | 'sketch' | 'cream' | 'mint' | 'sky';
  pattern?: 'none' | 'editorial' | 'blueprint' | 'dark-sheen' | 'sketch-lines';
  fallbackArt?: ReactNode;
  frameless?: boolean;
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
  onZoom,
  className = '',
  children
}: SlotVisualProps) {
  const safeSrc = sanitizeMediaUrl(src);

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
    </div>
  );
}
