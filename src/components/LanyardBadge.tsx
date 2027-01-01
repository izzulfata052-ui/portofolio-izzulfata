import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { ProfileInfo } from '../data/types';
import { QrCodeSvg } from './BehanceIcons';

interface LanyardBadgeProps {
  profile: ProfileInfo;
}

export function LanyardBadge({ profile }: LanyardBadgeProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const photoSrc = profile.avatarUrl || '/media/ingested/profile-avatar.webp';

  useEffect(() => {
    if (!zoomOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen]);

  return (
    <div className="ly-stage">
      <div className="ly-swing">
        <svg
          className="ly-ribbon-svg"
          viewBox="0 0 340 450"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="lyStrapMmtcA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0066CC" />
              <stop offset="52%" stopColor="#004799" />
              <stop offset="100%" stopColor="#002D66" />
            </linearGradient>
            <linearGradient id="lyStrapMmtcB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0A5CB8" />
              <stop offset="100%" stopColor="#003575" />
            </linearGradient>
            <linearGradient id="lyMetalGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A9B7C8" />
              <stop offset="38%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#8596AB" />
              <stop offset="100%" stopColor="#E6EDF5" />
            </linearGradient>
            <path id="lyLoopPathR" d="M268 -6C250 54 224 94 186 122" />
          </defs>

          {/* White-accented STMM MMTC top mounting bar */}
          <rect x="116" y="1" width="192" height="10" rx="5" fill="#003B7A" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="128" cy="6" r="2.2" fill="#FFFFFF" />
          <circle cx="296" cy="6" r="2.2" fill="#FFFFFF" />

          {/* Woven STMM MMTC royal blue straps with crisp white edge piping */}
          <path
            d="M148 8L194 8C186 48 182 82 180 118L148 118C148 80 146 44 148 8Z"
            fill="url(#lyStrapMmtcA)"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />
          <path
            d="M246 8L286 8C268 64 238 98 192 122L176 96C216 76 234 46 246 8Z"
            fill="url(#lyStrapMmtcB)"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />

          <text
            fill="#FFFFFF"
            fillOpacity="0.96"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="1.6"
          >
            <textPath href="#lyLoopPathR" startOffset="6%">
              CREW &bull; STMM MMTC
            </textPath>
          </text>

          {/* Brushed chrome swivel clasp & ring */}
          <rect
            x="148"
            y="102"
            width="44"
            height="16"
            rx="4"
            fill="url(#lyMetalGrad)"
            stroke="#003575"
            strokeWidth="1"
          />
          <path d="M170 118V139" stroke="#7A8EA6" strokeWidth="7" strokeLinecap="round" />
          <path d="M170 118V139" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="170" cy="142" r="7" fill="none" stroke="#8FA4BD" strokeWidth="3.5" />
        </svg>

        {/* Architectural Production Crew Pass Card */}
        <div className="ly-card">
          <div className="ly-card-slot" aria-hidden="true" />

          <div className="ly-pass-head">
            <span>STMM MMTC &middot; CREW</span>
            <span className="ly-pass-year">{profile.year}</span>
          </div>

          <div className="ly-card-photo-frame">
            <button
              type="button"
              className="ly-card-photo-btn"
              aria-label={`View ${profile.displayName} portrait fullscreen`}
              onClick={() => setZoomOpen(true)}
            >
              <img
                src={photoSrc}
                alt={`${profile.displayName} portrait`}
                width={220}
                height={220}
                loading="lazy"
              />
            </button>
          </div>

          <div className="ly-card-footer">
            <div className="ly-card-meta">
              <strong>{profile.displayName}</strong>
              <span>{profile.roleLine}</span>
              <span>{profile.birthLine}</span>
            </div>
            <QrCodeSvg value="https://wa.me/6288233790806" size={44} label="WhatsApp QR code" />
          </div>
        </div>
      </div>

      {zoomOpen &&
        createPortal(
          <div
            className="modal-backdrop"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setZoomOpen(false);
            }}
          >
            <div
              className="lightbox-box lightbox-box--cinema"
              role="dialog"
              aria-modal="true"
              aria-labelledby="ly-lb-title"
            >
              <div className="lightbox-head">
                <div>
                  <h4 id="ly-lb-title" className="lightbox-title">{profile.displayName}</h4>
                  <p className="lightbox-exif-line">STMM MMTC &middot; {profile.roleLine}</p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  className="btn btn-ghost-dark"
                  onClick={() => setZoomOpen(false)}
                >
                  Close
                </button>
              </div>
              <div className="lightbox-media lightbox-media--cinema">
                <img
                  src={photoSrc}
                  alt={`${profile.displayName} portrait`}
                  style={{ width: '100%', height: 'auto', maxHeight: '72dvh', objectFit: 'contain' }}
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
