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

function dimensionsFromRatio(ratio: string): { width: number; height: number } {
  const parts = ratio.split('/').map((s) => Number(s.trim()));
  if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
    const rw = parts[0];
    const rh = parts[1];
    if (rw >= rh) {
      const width = 960;
      return { width, height: Math.max(120, Math.round((width * rh) / rw)) };
    }
    const height = 800;
    return { width: Math.max(120, Math.round((height * rw) / rh)), height };
  }
  return { width: 960, height: 600 };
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
  const { width, height } = dimensionsFromRatio(ratio);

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
          <img src={safeSrc} alt={label} width={width} height={height} loading="lazy" />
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
