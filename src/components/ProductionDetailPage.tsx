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
import type { TheaterVideoRequest } from './VideoTheaterModal';

export interface ProductionDetailPageProps {
  slug: ProductionSlug;
  locale: Locale;
  soundEnabled: boolean;
  boardCopy: UiCopy['boards'];
  onNavigateHome: (hash?: string) => void;
  onNavigateProduction: (slug: ProductionSlug) => void;
  onNavigateArchive: () => void;
  onNavigateStudies: () => void;
  onOpenCv: () => void;
  onOpenTheater?: (video: TheaterVideoRequest) => void;
}

export function ProductionDetailPage({
  slug,
  locale,
  soundEnabled,
  boardCopy,
  onNavigateHome,
  onNavigateProduction,
  onNavigateArchive,
  onNavigateStudies,
  onOpenCv,
  onOpenTheater
}: ProductionDetailPageProps) {
  const copy = PRODUCTION_PAGE_COPY[locale];
  const currentIdx = Math.max(
    0,
    PRODUCTION_PAGES.findIndex((p) => p.slug === slug)
  );
  const page = PRODUCTION_PAGES[currentIdx] ?? PRODUCTION_PAGES[0];
  const prevPage =
    PRODUCTION_PAGES[(currentIdx - 1 + PRODUCTION_PAGES.length) % PRODUCTION_PAGES.length];
  const nextPage = PRODUCTION_PAGES[(currentIdx + 1) % PRODUCTION_PAGES.length];
  const loc = locale === 'id' ? page.idText : page.en;

  const [playingId, setPlayingId] = useState<string | null>(null);
  const [playingOutput, setPlayingOutput] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setPlayingId(null);
    setPlayingOutput(false);
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
        lastTriggerRef.current?.focus();
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((idx) =>
          idx === null ? 0 : (idx + 1) % page.photos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((idx) =>
          idx === null ? 0 : (idx - 1 + page.photos.length) % page.photos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, page.photos.length]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      playRelayClick(soundEnabled);
      fn();
    }
  };

  const totalAssets = page.photos.length + page.videos.length;
  const activePhoto = lightboxIdx !== null ? page.photos[lightboxIdx] : null;
  const activePhotoLoc = activePhoto
    ? locale === 'id'
      ? activePhoto.idText
      : activePhoto.en
    : null;

  return (
    <main id="main-content" className="prd-page">
      <section className="prd-hero theme-dark" aria-labelledby="prd-heading">
        <div className="ed-container">
          <div className="arc-hero-top">
            <a
              href="/"
              className="arc-back-link"
              onClick={(e) => handleLink(e, () => onNavigateHome())}
            >
              <span aria-hidden="true">&larr;</span>
              <span>{copy.backToMonograph}</span>
            </a>
            <span className="arc-folio">
              {loc.folderSource} &middot; {page.code} / 05
            </span>
          </div>

          <div className="prd-hero-grid">
            <div className="prd-hero-copy">
              {page.brandLogo && (
                <div
                  className={`prd-brand-mark${page.brandLogo.surface === 'paper' ? ' prd-brand-mark--paper' : ''}`}
                >
                  <img
                    src={page.brandLogo.src}
                    alt={page.brandLogo.alt}
                    width={page.brandLogo.width}
                    height={page.brandLogo.height}
                    loading="eager"
                    data-brand-logo={`prd-${page.slug}`}
                  />
                </div>
              )}
              <span className="prd-role-tag">{loc.role}</span>
              <h1 id="prd-heading" className="prd-h1">
                {loc.title}
              </h1>
              <p className="prd-sub">{loc.subtitle}</p>
              <p className="arc-lead">{loc.summary}</p>
              <p className="prd-field-note">
                <strong>{copy.fieldNoteLabel}:</strong> {loc.fieldNote}
              </p>
              <ul className="std-gear-row" aria-label="Gear and workflow">
                {page.gear.map((item) => (
                  <li key={item} className="std-gear-chip">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="prd-drive-row">
                <a
                  href={page.drivePhotoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-prd-drive="photo"
                  className="btn btn-paper-ink"
                >
                  {copy.drivePhotoBtn} &#8599;
                </a>
                {page.driveVideoUrl && (
                  <a
                    href={page.driveVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-prd-drive="video"
                    className="btn btn-ghost-dark"
                  >
                    {copy.driveVideoBtn} &#8599;
                  </a>
                )}
              </div>
            </div>

            <div className="prd-hero-media">
              <img
                src={page.heroSrc}
                alt={loc.title}
                width={page.heroWidth}
                height={page.heroHeight}
                loading="eager"
                fetchPriority="high"
                className="prd-hero-img"
              />
            </div>
          </div>

          <dl className="arc-stats">
            <div className="arc-stat-cell">
              <dt>{copy.statAssets}</dt>
              <dd>{String(totalAssets).padStart(2, '0')}</dd>
            </div>
            <div className="arc-stat-cell">
              <dt>{copy.statPhotos}</dt>
              <dd>{String(page.photos.length).padStart(2, '0')}</dd>
            </div>
            <div className="arc-stat-cell">
              <dt>{copy.statVideos}</dt>
              <dd>{String(page.videos.length).padStart(2, '0')}</dd>
            </div>
            <div className="arc-stat-cell">
              <dt>{copy.statYear}</dt>
              <dd>{page.year}</dd>
            </div>
          </dl>
        </div>
      </section>

      <nav className="prd-switcher" aria-label={copy.switcherAria}>
        <div className="ed-container prd-switcher-inner">
          {PRODUCTION_PAGES.map((item) => {
            const isCurrent = item.slug === page.slug;
            const itemTitle = locale === 'id' ? item.idText.title : item.en.title;
            return (
              <a
                key={item.slug}
                href={`/production/${item.slug}`}
                data-prd-switch={item.slug}
                aria-current={isCurrent ? 'page' : undefined}
                className={`prd-switch-link ${isCurrent ? 'is-active' : ''}`}
                onClick={(e) =>
                  handleLink(e, () => onNavigateProduction(item.slug))
                }
              >
                <span className="prd-switch-code">{item.code}</span>
                <span>{itemTitle}</span>
              </a>
            );
          })}
        </div>
      </nav>

      {page.programOutput && (() => {
        const out = page.programOutput;
        const outLoc = locale === 'id' ? out.idText : out.en;
        const safeEmbed = sanitizeVideoEmbedUrl(out.embedUrl);
        const safeDrive = sanitizeHref(out.driveUrl);
        return (
          <section
            className="prd-output theme-dark"
            data-prd-output="true"
            aria-labelledby="prd-output-heading"
          >
            <div className="ed-container">
              <div className="arc-sec-head">
                <h2 id="prd-output-heading" className="arc-sec-h2">
                  {copy.outputHeading}{' '}
                  <span className="arc-count-tag">({copy.outputBadgeLabel})</span>
                </h2>
                <p className="arc-sec-sub">{copy.outputSub}</p>
              </div>

              <article className="prd-output-card">
                <div className="prd-output-stage">
                  {playingOutput && out.videoSrc ? (
                    <video
                      key={out.videoSrc}
                      src={out.videoSrc}
                      poster={out.poster}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="prd-output-video"
                    />
                  ) : playingOutput && safeEmbed ? (
                    <iframe
                      key={safeEmbed}
                      src={safeEmbed}
                      title={outLoc.title}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      className="prd-embed-iframe"
                    />
                  ) : (
                    <>
                      <img
                        src={out.poster}
                        alt={outLoc.alt}
                        width={out.width}
                        height={out.height}
                        loading="lazy"
                        className="prd-output-poster"
                        style={out.height > out.width ? { objectFit: 'contain', background: '#070706' } : undefined}
                      />
                      <button
                        type="button"
                        className="reel-play-overlay"
                        data-prd-output-play="true"
                        aria-label={`${copy.watchFullLabel} ${out.duration}, ${outLoc.title}`}
                        onClick={() => {
                          playRelayClick(soundEnabled);
                          setPlayingId(null);
                          const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
                          if (!out.videoSrc && isMobileViewport && onOpenTheater && safeEmbed) {
                            onOpenTheater({
                              title: outLoc.title,
                              subtitle: loc.title,
                              duration: out.duration,
                              embedUrl: out.embedUrl,
                              driveUrl: out.driveUrl,
                              poster: out.poster,
                              vertical: false
                            });
                            return;
                          }
                          setPlayingOutput(true);
                        }}
                      >
                        <span className="reel-play-circle" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                            <polygon points="8 5 19 12 8 19 8 5" />
                          </svg>
                        </span>
                        <span className="reel-play-label">
                          {copy.watchFullLabel} &bull; {out.duration}
                        </span>
                      </button>
                    </>
                  )}
                </div>

                <div className="arc-card-meta">
                  <div className="arc-card-top">
                    <span className="arc-card-code">{page.code}-OUT</span>
                    <span className="arc-card-tag">
                      {outLoc.tag} &middot; {out.duration}
                    </span>
                  </div>
                  <h3 className="arc-card-title">{outLoc.title}</h3>
                  <p className="arc-card-credit">{outLoc.role}</p>
                  <p className="arc-card-cap">{outLoc.caption}</p>
                  <div className="prd-output-actions">
                    {onOpenTheater && (
                      <button
                        type="button"
                        className="btn-theater"
                        data-theater-trigger={`prd-out-${out.id}`}
                        aria-label={`${boardCopy.theaterAria}: ${outLoc.title}`}
                        onClick={() => {
                          playRelayClick(soundEnabled);
                          setPlayingOutput(false);
                          onOpenTheater({
                            title: outLoc.title,
                            subtitle: loc.title,
                            duration: out.duration,
                            videoSrc: out.videoSrc,
                            embedUrl: out.videoSrc ? undefined : out.embedUrl,
                            driveUrl: out.driveUrl,
                            poster: out.poster,
                            vertical: false
                          });
                        }}
                      >
                        {boardCopy.watchTheater}
                      </button>
                    )}
                    {safeDrive && (
                      <a
                        href={safeDrive}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-prd-output-drive={out.id}
                        className="btn btn-paper-ink"
                      >
                        {copy.openDriveFullLabel} &#8599;
                      </a>
                    )}
                    {playingOutput && (
                      <button
                        type="button"
                        className="reel-close-btn arc-close-btn"
                        data-prd-output-close="true"
                        onClick={() => setPlayingOutput(false)}
                      >
                        {copy.closeVideo}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </div>
          </section>
        );
      })()}

      {page.videos.length > 0 && (
        <section className="prd-videos theme-dark" aria-labelledby="prd-videos-heading">
          <div className="ed-container">
            <div className="arc-sec-head">
              <h2 id="prd-videos-heading" className="arc-sec-h2">
                {copy.videosHeading}{' '}
                <span className="arc-count-tag">({page.videos.length})</span>
              </h2>
              <p className="arc-sec-sub">
                {page.videos.length === 1 ? copy.videosSubSingle : copy.videosSubMulti}
              </p>
            </div>

            <div
              className={
                page.videos.length === 1
                  ? 'prd-video-grid prd-video-grid--single'
                  : 'prd-video-grid'
              }
            >
              {page.videos.map((vid) => {
                const vloc = locale === 'id' ? vid.idText : vid.en;
                const isPlaying = playingId === vid.id;
                return (
                  <article
                    key={vid.id}
                    className="arc-video-card"
                    data-prd-video={vid.id}
                  >
                    <div className="arc-video-stage">
                      {isPlaying ? (
                        <video
                          key={vid.videoSrc}
                          src={vid.videoSrc}
                          poster={vid.poster}
                          controls
                          autoPlay
                          playsInline
                          preload="metadata"
                          className={`arc-video-el ${vid.vertical ? 'is-vertical' : ''}`}
                        />
                      ) : (
                        <>
                          <img
                            src={vid.poster}
                            alt={vloc.alt}
                            width={vid.width}
                            height={vid.height}
                            loading="lazy"
                            className={`arc-video-poster ${vid.vertical ? 'is-vertical' : ''}`}
                          />
                          <button
                            type="button"
                            className="reel-play-overlay"
                            aria-label={`${copy.playVideo} ${vid.duration}, ${vloc.title}`}
                            onClick={() => {
                              playRelayClick(soundEnabled);
                              setPlayingOutput(false);
                              setPlayingId(vid.id);
                            }}
                          >
                            <span className="reel-play-circle" aria-hidden="true">
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                                <polygon points="8 5 19 12 8 19 8 5" />
                              </svg>
                            </span>
                            <span className="reel-play-label">
                              {copy.playVideo} &bull; {vid.duration}
                            </span>
                          </button>
                        </>
                      )}
                    </div>

                    <div className="arc-card-meta">
                      <div className="arc-card-top">
                        <span className="arc-card-code">{vid.code}</span>
                        <span className="arc-card-tag">
                          {vloc.tag} &middot; {vid.duration}
                        </span>
                      </div>
                      <h3 className="arc-card-title">{vloc.title}</h3>
                      <p className="arc-card-cap">{vloc.caption}</p>
                      <div className="arc-video-actions">
                        {onOpenTheater && (
                          <button
                            type="button"
                            className="btn-theater"
                            data-theater-trigger={`prd-vid-${vid.id}`}
                            aria-label={`${boardCopy.theaterAria}: ${vloc.title}`}
                            onClick={() => {
                              playRelayClick(soundEnabled);
                              setPlayingId(null);
                              onOpenTheater({
                                title: vloc.title,
                                subtitle: loc.title,
                                duration: vid.duration,
                                videoSrc: vid.videoSrc,
                                poster: vid.poster,
                                vertical: vid.vertical
                              });
                            }}
                          >
                            {boardCopy.watchTheater}
                          </button>
                        )}
                        {isPlaying && (
                          <button
                            type="button"
                            className="reel-close-btn arc-close-btn"
                            onClick={() => setPlayingId(null)}
                          >
                            {copy.closeVideo}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="prd-photos" aria-labelledby="prd-photos-heading">
        <div className="ed-container">
          <div className="arc-sec-head arc-sec-head--paper">
            <h2 id="prd-photos-heading" className="arc-sec-h2 arc-sec-h2--paper">
              {copy.photosHeading}{' '}
              <span className="arc-count-tag arc-count-tag--paper">
                ({page.photos.length})
              </span>
            </h2>
            <p className="arc-sec-sub arc-sec-sub--paper">{copy.photosSub}</p>
          </div>

          <div className="arc-photo-grid">
            {page.photos.map((photo, idx) => {
              const ploc = locale === 'id' ? photo.idText : photo.en;
              return (
                <button
                  key={photo.id}
                  type="button"
                  data-prd-photo={photo.id}
                  className="arc-photo-card"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    playRelayClick(soundEnabled);
                    setLightboxIdx(idx);
                  }}
                >
                  <span className="arc-photo-media">
                    <img
                      src={photo.src}
                      alt={ploc.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      style={{
                        objectFit: photo.fit ?? 'cover',
                        objectPosition: photo.objectPosition ?? 'center center'
                      }}
                    />
                    <span className="arc-photo-badge">
                      {photo.code} &middot; {ploc.tag}
                    </span>
                  </span>
                  <span className="arc-photo-copy">
                    <strong>{ploc.title}</strong>
                    <span className="arc-photo-cap">{ploc.caption}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="prd-closing theme-dark" aria-labelledby="prd-closing-heading">
        <div className="ed-container">
          <div className="prd-pager">
            <a
              href={`/production/${prevPage.slug}`}
              className="prd-pager-card"
              onClick={(e) =>
                handleLink(e, () => onNavigateProduction(prevPage.slug))
              }
            >
              <span className="prd-pager-dir">&larr; {copy.prevProdLabel}</span>
              <strong>
                {prevPage.code} {locale === 'id' ? prevPage.idText.title : prevPage.en.title}
              </strong>
            </a>
            <a
              href={`/production/${nextPage.slug}`}
              className="prd-pager-card prd-pager-card--next"
              onClick={(e) =>
                handleLink(e, () => onNavigateProduction(nextPage.slug))
              }
            >
              <span className="prd-pager-dir">{copy.nextProdLabel} &rarr;</span>
              <strong>
                {nextPage.code} {locale === 'id' ? nextPage.idText.title : nextPage.en.title}
              </strong>
            </a>
          </div>

          <div className="arc-closing-inner">
            <div className="arc-closing-copy">
              <h2 id="prd-closing-heading" className="arc-closing-h2">
                {copy.closingHeading}
              </h2>
              <p className="arc-closing-p">{copy.closingBody}</p>
            </div>
            <div className="arc-closing-actions">
              <a
                href="/archive"
                className="btn btn-paper-ink"
                onClick={(e) => handleLink(e, onNavigateArchive)}
              >
                {copy.closingArchive}
              </a>
              <a
                href="/studies"
                className="btn btn-ghost-dark"
                onClick={(e) => handleLink(e, onNavigateStudies)}
              >
                {copy.closingStudies}
              </a>
              <button
                type="button"
                className="btn btn-ghost-dark"
                onClick={() => {
                  playRelayClick(soundEnabled);
                  onOpenCv();
                }}
              >
                {copy.closingCv}
              </button>
              <a
                href="/"
                className="btn btn-ghost-dark"
                onClick={(e) => handleLink(e, () => onNavigateHome())}
              >
                {copy.closingHome}
              </a>
            </div>
          </div>
        </div>
        <footer className="ed-container arc-footer">
          <span>Izzulfata (2026) &middot; Yogyakarta, Indonesia</span>
          <div className="arc-footer-links">
            <a href="mailto:izzulfata052@gmail.com">izzulfata052@gmail.com</a>
            <a href="https://wa.me/6288233790806" target="_blank" rel="noopener noreferrer">
              WhatsApp 088233790806
            </a>
            <a href="https://instagram.com/izzulft" target="_blank" rel="noopener noreferrer">
              @izzulft
            </a>
          </div>
        </footer>
      </section>

      {activePhoto &&
        activePhotoLoc &&
        lightboxIdx !== null &&
        createPortal(
          <div
            className="modal-backdrop"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setLightboxIdx(null);
                lastTriggerRef.current?.focus();
              }
            }}
          >
            <div
              className="lightbox-box lightbox-box--cinema"
              role="dialog"
              aria-modal="true"
              aria-labelledby="prd-lb-title"
            >
              <div className="lightbox-head">
                <div>
                  <h4 id="prd-lb-title" className="lightbox-title">
                    {activePhotoLoc.title} ({lightboxIdx + 1} / {page.photos.length})
                  </h4>
                  <p className="lightbox-exif-line">
                    {loc.title} &middot; {activePhotoLoc.tag} &middot; {page.year}
                  </p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  className="btn btn-ghost-dark"
                  onClick={() => {
                    setLightboxIdx(null);
                    lastTriggerRef.current?.focus();
                  }}
                >
                  {boardCopy.close}
                </button>
              </div>
              <div className="lightbox-media lightbox-media--cinema">
                <img
                  src={activePhoto.src}
                  alt={activePhotoLoc.alt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '64dvh',
                    objectFit: 'contain'
                  }}
                />
              </div>
              <p className="arc-lb-caption">{activePhotoLoc.caption}</p>
              <div className="lightbox-nav">
                <button
                  type="button"
                  className="btn btn-ghost-dark"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + page.photos.length) % page.photos.length
                    )
                  }
                >
                  {boardCopy.prevFrame}
                </button>
                <span className="mono-tag" style={{ color: 'var(--ink-on-dark-sec)' }}>
                  {boardCopy.arrowEscHint}
                </span>
                <button
                  type="button"
                  className="btn btn-paper-ink"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % page.photos.length)
                  }
                >
                  {boardCopy.nextFrame}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </main>
  );
}

export default ProductionDetailPage;
