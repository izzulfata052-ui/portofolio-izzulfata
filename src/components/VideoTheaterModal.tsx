import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { UiCopy } from '../i18n/translations';
import { sanitizeHref, sanitizeVideoEmbedUrl } from '../utils/security';

export interface TheaterVideoRequest {
  title: string;
  subtitle?: string;
  duration?: string;
  videoSrc?: string;
  embedUrl?: string;
  driveUrl?: string;
  poster?: string;
  vertical?: boolean;
}

interface VideoTheaterModalProps {
  video: TheaterVideoRequest | null;
  copy: UiCopy['boards'];
  onClose: () => void;
}

export function VideoTheaterModal({ video, copy, onClose }: VideoTheaterModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!video) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
      previousFocusRef.current = null;
    };
  }, [video, onClose]);

  useEffect(() => {
    if (!video?.videoSrc) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = false;
    vid.play().catch(() => {
      vid.muted = true;
      vid.play().catch(() => undefined);
    });
  }, [video]);

  if (!video) return null;

  const safeEmbed = video.videoSrc ? undefined : sanitizeVideoEmbedUrl(video.embedUrl);
  const safeDrive = sanitizeHref(video.driveUrl);
  const metaLine = [video.subtitle, video.duration].filter(Boolean).join(' \u00b7 ');

  return createPortal(
    <div
      className="vt-backdrop print-hide"
      data-video-theater="true"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="vt-shell" role="dialog" aria-modal="true" aria-labelledby="vt-title">
        <header className="vt-header">
          <div className="vt-title-group">
            <h2 id="vt-title" className="vt-title">
              {video.title}
            </h2>
            {metaLine && <p className="vt-meta">{metaLine}</p>}
          </div>
          <button
            ref={closeRef}
            type="button"
            className="vt-close-btn"
            data-vt-close="true"
            aria-label={copy.close}
            onClick={onClose}
          >
            <span aria-hidden="true">&times;</span>
            <span>{copy.close}</span>
          </button>
        </header>

        <div className="vt-stage">
          {video.videoSrc ? (
            <video
              ref={videoRef}
              key={video.videoSrc}
              src={video.videoSrc}
              poster={video.poster}
              controls
              autoPlay
              playsInline
              preload="auto"
              className={`vt-video ${video.vertical ? 'is-vertical' : ''}`}
            />
          ) : safeEmbed ? (
            <iframe
              key={safeEmbed}
              src={safeEmbed}
              title={video.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              className={`vt-iframe ${video.vertical ? 'is-vertical' : ''}`}
            />
          ) : null}
        </div>

        <footer className="vt-footer">
          <span className="vt-hint">
            {video.videoSrc ? copy.theaterNativeHint : copy.theaterDriveHint}
          </span>
          {safeDrive && (
            <a
              href={safeDrive}
              target="_blank"
              rel="noopener noreferrer"
              className="vt-drive-link"
            >
              {copy.openDriveFull} &#8599;
            </a>
          )}
        </footer>
      </div>
    </div>,
    document.body
  );
}
