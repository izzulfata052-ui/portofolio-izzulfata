import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  PRODUCTION_PAGE_COPY,
  PRODUCTION_PAGES,
  type ProductionSlug
} from '../data/productionPages';
import type { Locale, UiCopy } from '../i18n/translations';
import { sanitizeHref, sanitizeVideoEmbedUrl } from '../utils/security';
import { playRelayClick } from '../utils/studioSound';

interface ProductionInActionSectionProps {
  locale: Locale;
  soundEnabled: boolean;
  copy: UiCopy['inProduction'];
  boardCopy: UiCopy['boards'];
  onOpenProduction: (slug: ProductionSlug) => void;
}

export function ProductionInActionSection({
  locale,
  soundEnabled,
  copy,
  boardCopy,
  onOpenProduction
}: ProductionInActionSectionProps) {
  const prodCopy = PRODUCTION_PAGE_COPY[locale];
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const reels = copy.reels;
  const photos = copy.photos;
  const activeReel = reels[activeReelIdx] ?? reels[0];

  useEffect(() => {
    if (lightboxIdx === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((idx) => (idx === null ? 0 : (idx + 1) % photos.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((idx) => (idx === null ? 0 : (idx - 1 + photos.length) % photos.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, photos.length]);

  if (!activeReel) return null;

  return (
    <section
      id="in-production"
      className="pia-section theme-dark print-hide"
      aria-labelledby="in-production-heading"
    >
      <div className="ed-container">
        <div className="pia-head">
          <div className="pia-head-copy">
            <span className="pia-kicker">{copy.kicker}</span>
            <h2 id="in-production-heading" className="pia-heading">
              {copy.heading}
            </h2>
          </div>
          <p className="pia-sub">{copy.sub}</p>
        </div>

        <div className="pia-video-bay">
          <div className="pia-reel-selector" role="tablist" aria-label={copy.reelTablistAria}>
            {reels.map((reel, idx) => {
              const isActive = idx === activeReelIdx;
              return (
                <button
                  key={reel.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`pia-reel-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setActiveReelIdx(idx);
                    setIsPlaying(false);
                  }}
                >
                  <span className="pia-reel-tab-top">
                    <span className="pia-reel-code">{reel.code}</span>
                    <span className="pia-reel-dur">{reel.duration}</span>
                  </span>
                  <span className="pia-reel-title">{reel.label}</span>
                  <span className="pia-reel-role">{reel.role}</span>
                </button>
              );
            })}
          </div>

          <div className="pia-monitor-wrap">
            <div className="pia-monitor screening-room theme-dark">
              {isPlaying && activeReel.embedUrl ? (() => {
                const safeEmbed = sanitizeVideoEmbedUrl(activeReel.embedUrl);
                return safeEmbed ? (
                  <iframe
                    key={safeEmbed}
                    src={safeEmbed}
                    title={activeReel.label}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    className={`pia-embed-iframe ${activeReel.vertical ? 'is-vertical' : ''}`}
                  />
                ) : null;
              })() : isPlaying ? (
                <video
                  key={activeReel.videoSrc}
                  src={activeReel.videoSrc}
                  poster={activeReel.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className={`pia-video-el ${activeReel.vertical ? 'is-vertical' : ''}`}
                />
              ) : (
                <>
                  <img
                    src={activeReel.poster}
                    alt={activeReel.alt}
                    width={960}
                    height={540}
                    loading="lazy"
                    className={`pia-poster-img ${activeReel.vertical ? 'is-vertical' : ''}`}
                  />
                  <button
                    type="button"
                    className="reel-play-overlay"
                    aria-label={`${boardCopy.watchReel} ${activeReel.duration}, ${activeReel.label}`}
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setIsPlaying(true);
                    }}
                  >
                    <span className="reel-play-circle" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                        <polygon points="8 5 19 12 8 19 8 5" />
                      </svg>
                    </span>
                    <span className="reel-play-label">
                      {boardCopy.watchReel} &bull; {activeReel.duration}
                    </span>
                  </button>
                </>
              )}
            </div>

            <div className="pia-monitor-bar">
              <div className="pia-monitor-copy">
                <strong className="pia-monitor-title">{activeReel.label}</strong>
                <span className="pia-monitor-note">{activeReel.note}</span>
              </div>
              <div className="pia-monitor-actions">
                {activeReel.driveUrl && (() => {
                  const safeDrive = sanitizeHref(activeReel.driveUrl);
                  return safeDrive ? (
                    <a
                      href={safeDrive}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost-dark pia-drive-btn"
                    >
                      {boardCopy.openDriveFull} &#8599;
                    </a>
                  ) : null;
                })()}
                {isPlaying && (
                  <button
                    type="button"
                    className="reel-close-btn pia-close-btn"
                    onClick={() => setIsPlaying(false)}
                  >
                    {boardCopy.closePlayer}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="pia-photo-block">
          <div className="pia-photo-head">
            <h3 className="pia-photo-heading">{copy.photoHeading}</h3>
            <span className="pia-photo-hint">{copy.photoHint}</span>
          </div>

          <div className="pia-photo-grid">
            {photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                className="pia-photo-card"
                onClick={() => {
                  playRelayClick(soundEnabled);
                  setLightboxIdx(idx);
                }}
              >
                <span className="pia-photo-media">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={640}
                    height={400}
                    loading="lazy"
                  />
                  <span className="pia-photo-tag">{photo.tag}</span>
                </span>
                <span className="pia-photo-meta">
                  <strong>{photo.title}</strong>
                  <span>{photo.caption}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="pia-pages-block">
          <div className="pia-pages-head">
            <div className="pia-pages-title-group">
              <span className="pia-kicker">{prodCopy.directoryKicker}</span>
              <h3 className="pia-pages-heading">{prodCopy.directoryHeading}</h3>
            </div>
            <p className="pia-pages-sub">{prodCopy.directorySub}</p>
          </div>

          <div className="pia-pages-grid">
            {PRODUCTION_PAGES.map((item) => {
              const itemLoc = locale === 'id' ? item.idText : item.en;
              const outPart = item.programOutput ? `1 ${prodCopy.outputUnit} \u00b7 ` : '';
              const countsLabel =
                item.videos.length > 0
                  ? `${outPart}${item.photos.length} ${prodCopy.photosUnit} \u00b7 ${item.videos.length} BTS`
                  : `${outPart}${item.photos.length} ${prodCopy.photosUnit}`;
              return (
                <a
                  key={item.slug}
                  href={`/production/${item.slug}`}
                  data-pia-page={item.slug}
                  className="pia-page-card"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      playRelayClick(soundEnabled);
                      onOpenProduction(item.slug);
                    }
                  }}
                >
                  <span className="pia-page-thumb">
                    <img
                      src={item.heroSrc}
                      alt={itemLoc.title}
                      width={item.heroWidth}
                      height={item.heroHeight}
                      loading="lazy"
                    />
                  </span>
                  <span className="pia-page-top">
                    <span className="pia-page-code">{item.code}</span>
                    <span>{item.year}</span>
                  </span>
                  <strong className="pia-page-title">{itemLoc.title}</strong>
                  <span className="pia-page-counts">{countsLabel}</span>
                  <span className="pia-page-cta">{prodCopy.openPageLabel} &rarr;</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {lightboxIdx !== null &&
        createPortal((() => {
          const activePhoto = photos[lightboxIdx] ?? photos[0];
          return (
            <div
              className="modal-backdrop"
              role="presentation"
              onClick={(e) => {
                if (e.target === e.currentTarget) setLightboxIdx(null);
              }}
            >
              <div
                className="lightbox-box lightbox-box--cinema"
                role="dialog"
                aria-modal="true"
                aria-labelledby="pia-lb-title"
              >
                <div className="lightbox-head">
                  <div>
                    <h4 id="pia-lb-title" className="lightbox-title">
                      {activePhoto.title} ({lightboxIdx + 1} / {photos.length})
                    </h4>
                    <p className="lightbox-exif-line">
                      {activePhoto.tag} &middot; {activePhoto.caption}
                    </p>
                  </div>
                  <button
                    ref={closeRef}
                    type="button"
                    className="btn btn-ghost-dark"
                    onClick={() => setLightboxIdx(null)}
                  >
                    {boardCopy.close}
                  </button>
                </div>
                <div className="lightbox-media lightbox-media--cinema">
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    style={{ width: '100%', height: 'auto', maxHeight: '64dvh', objectFit: 'contain' }}
                  />
                </div>
                <div className="lightbox-nav">
                  <button
                    type="button"
                    className="btn btn-ghost-dark"
                    onClick={() => setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)}
                  >
                    {boardCopy.prevFrame}
                  </button>
                  <span className="mono-tag" style={{ color: 'var(--ink-on-dark-sec)' }}>
                    {boardCopy.arrowEscHint}
                  </span>
                  <button
                    type="button"
                    className="btn btn-paper-ink"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
                  >
                    {boardCopy.nextFrame}
                  </button>
                </div>
              </div>
            </div>
          );
        })(), document.body)}
    </section>
  );
}
