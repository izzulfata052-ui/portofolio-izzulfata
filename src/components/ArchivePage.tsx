import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ARCHIVE_COPY,
  ARCHIVE_ITEMS,
  DRIVE_FOLDER_GROUPS,
  DRIVE_ROOT_URL,
  type ArchiveCategoryId,
  type ArchiveMediaFilter
} from '../data/archiveCatalog';
import {
  PRODUCTION_PAGES,
  type ProductionSlug
} from '../data/productionPages';
import type { Locale, UiCopy } from '../i18n/translations';
import { sanitizeHref, sanitizeVideoEmbedUrl } from '../utils/security';
import { playRelayClick } from '../utils/studioSound';
import type { TheaterVideoRequest } from './VideoTheaterModal';

export interface ArchivePageProps {
  locale: Locale;
  soundEnabled: boolean;
  boardCopy: UiCopy['boards'];
  onNavigateHome: (hash?: string) => void;
  onNavigateStudies: () => void;
  onNavigatePhotography: () => void;
  onNavigateProduction: (slug: ProductionSlug) => void;
  onOpenCv: () => void;
  onOpenTheater?: (video: TheaterVideoRequest) => void;
}

function readInitialCategory(): ArchiveCategoryId {
  try {
    const raw = new URLSearchParams(window.location.search).get('cat');
    if (raw === 'broadcast' || raw === 'stage' || raw === 'culture' || raw === 'crew') return raw;
  } catch {
    // ignore URL errors
  }
  return 'all';
}

export function ArchivePage({
  locale,
  soundEnabled,
  boardCopy,
  onNavigateHome,
  onNavigateStudies,
  onNavigatePhotography,
  onNavigateProduction,
  onOpenCv,
  onOpenTheater
}: ArchivePageProps) {
  const copy = ARCHIVE_COPY[locale];
  const [category, setCategory] = useState<ArchiveCategoryId>(readInitialCategory);
  const [mediaFilter, setMediaFilter] = useState<ArchiveMediaFilter>('all');
  const [plateView, setPlateView] = useState<'grid' | 'index'>('grid');
  const [indexActiveIdx, setIndexActiveIdx] = useState<number>(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastPhotoTriggerRef = useRef<HTMLButtonElement | null>(null);

  const categoryPool = useMemo(
    () =>
      category === 'all'
        ? ARCHIVE_ITEMS
        : ARCHIVE_ITEMS.filter((item) => item.category === category),
    [category]
  );

  const poolVideoCount = useMemo(
    () => categoryPool.filter((i) => i.mediaType === 'video').length,
    [categoryPool]
  );
  const poolPhotoCount = useMemo(
    () => categoryPool.filter((i) => i.mediaType === 'photo').length,
    [categoryPool]
  );

  const filteredVideos = useMemo(() => {
    if (mediaFilter === 'photo') return [];
    return categoryPool.filter((item) => item.mediaType === 'video');
  }, [categoryPool, mediaFilter]);

  const filteredPhotos = useMemo(() => {
    if (mediaFilter === 'video') return [];
    return categoryPool.filter((item) => item.mediaType === 'photo');
  }, [categoryPool, mediaFilter]);

  const totalVideos = useMemo(
    () => ARCHIVE_ITEMS.filter((i) => i.mediaType === 'video').length,
    []
  );
  const totalPhotos = useMemo(
    () => ARCHIVE_ITEMS.filter((i) => i.mediaType === 'photo').length,
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<ArchiveCategoryId, number> = {
      all: ARCHIVE_ITEMS.length,
      broadcast: 0,
      stage: 0,
      culture: 0,
      crew: 0
    };
    for (const item of ARCHIVE_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const handleSelectCategory = (next: ArchiveCategoryId) => {
    playRelayClick(soundEnabled);
    setCategory(next);
    setIndexActiveIdx(0);
    setPlayingId(null);
    setLightboxIdx(null);

    const nextPool =
      next === 'all' ? ARCHIVE_ITEMS : ARCHIVE_ITEMS.filter((i) => i.category === next);
    if (
      (mediaFilter === 'video' && !nextPool.some((i) => i.mediaType === 'video')) ||
      (mediaFilter === 'photo' && !nextPool.some((i) => i.mediaType === 'photo'))
    ) {
      setMediaFilter('all');
    }

    try {
      const url = new URL(window.location.href);
      if (next === 'all') {
        url.searchParams.delete('cat');
      } else {
        url.searchParams.set('cat', next);
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore history errors
    }
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
        lastPhotoTriggerRef.current?.focus();
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((idx) =>
          idx === null || filteredPhotos.length === 0 ? 0 : (idx + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((idx) =>
          idx === null || filteredPhotos.length === 0
            ? 0
            : (idx - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, filteredPhotos.length]);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>, hash?: string) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      playRelayClick(soundEnabled);
      onNavigateHome(hash);
    }
  };

  const getLocalized = (item: (typeof ARCHIVE_ITEMS)[number]) =>
    locale === 'id' ? item.idText : item.en;

  const activePhoto =
    lightboxIdx !== null ? filteredPhotos[lightboxIdx] ?? filteredPhotos[0] : null;
  const activePhotoLoc = activePhoto ? getLocalized(activePhoto) : null;

  return (
    <main id="main-content" className="arc-page">
      <section className="arc-hero theme-dark" aria-labelledby="archive-heading">
        <div className="ed-container">
          <div className="arc-hero-top">
            <a
              href="/"
              className="arc-back-link"
              onClick={(e) => handleHomeClick(e)}
            >
              <span aria-hidden="true">&larr;</span>
              <span>{copy.backToMonograph}</span>
            </a>
            <span className="arc-folio">{copy.folioLine}</span>
          </div>

          <div className="arc-hero-body">
            <h1 id="archive-heading" className="arc-h1">
              {copy.heading}
            </h1>
            <p className="arc-lead">{copy.lead}</p>
          </div>

          <dl className="arc-stats">
            <div className="arc-stat-cell">
              <dt>{copy.statTotalLabel}</dt>
              <dd>{String(ARCHIVE_ITEMS.length).padStart(2, '0')}</dd>
            </div>
            <div className="arc-stat-cell">
              <dt>{copy.statVideoLabel}</dt>
              <dd>{String(totalVideos).padStart(2, '0')}</dd>
            </div>
            <div className="arc-stat-cell">
              <dt>{copy.statPhotoLabel}</dt>
              <dd>{String(totalPhotos).padStart(2, '0')}</dd>
            </div>
            <div className="arc-stat-cell">
              <dt>{copy.statCatLabel}</dt>
              <dd>04</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="arc-controls" aria-label={copy.categoryAria}>
        <div className="ed-container arc-controls-inner">
          <div className="arc-cat-bar" role="group" aria-label={copy.categoryAria}>
            {copy.categories.map((cat) => {
              const isActive = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  data-arc-cat={cat.id}
                  aria-pressed={isActive}
                  className={`arc-cat-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectCategory(cat.id)}
                >
                  {cat.id !== 'all' && <span className="arc-cat-code">{cat.code}</span>}
                  <span>
                    {cat.label} ({categoryCounts[cat.id]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="arc-media-bar" role="group" aria-label={copy.mediaAria}>
            <button
              type="button"
              data-arc-media="all"
              aria-pressed={mediaFilter === 'all'}
              className={`arc-media-pill ${mediaFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => {
                playRelayClick(soundEnabled);
                setMediaFilter('all');
                setPlayingId(null);
              }}
            >
              {copy.mediaAll} ({categoryPool.length})
            </button>
            <button
              type="button"
              data-arc-media="video"
              aria-pressed={mediaFilter === 'video'}
              disabled={poolVideoCount === 0}
              className={`arc-media-pill ${mediaFilter === 'video' ? 'is-active' : ''}`}
              onClick={() => {
                playRelayClick(soundEnabled);
                setMediaFilter('video');
                setLightboxIdx(null);
              }}
            >
              {copy.mediaVideo} ({poolVideoCount})
            </button>
            <button
              type="button"
              data-arc-media="photo"
              aria-pressed={mediaFilter === 'photo'}
              disabled={poolPhotoCount === 0}
              className={`arc-media-pill ${mediaFilter === 'photo' ? 'is-active' : ''}`}
              onClick={() => {
                playRelayClick(soundEnabled);
                setMediaFilter('photo');
                setPlayingId(null);
              }}
            >
              {copy.mediaPhoto} ({poolPhotoCount})
            </button>
          </div>
        </div>
      </section>

      {filteredVideos.length > 0 && (
        <section
          className="arc-videos theme-dark"
          aria-labelledby="arc-videos-heading"
        >
          <div className="ed-container">
            <div className="arc-sec-head">
              <div className="arc-sec-title-wrap">
                <h2 id="arc-videos-heading" className="arc-sec-h2">
                  {copy.screeningHeading}{' '}
                  <span className="arc-count-tag">({filteredVideos.length})</span>
                </h2>
              </div>
              <p className="arc-sec-sub">{copy.screeningSub}</p>
            </div>

            <div className="arc-video-grid">
              {filteredVideos.map((item, idx) => {
                const loc = getLocalized(item);
                const isPlaying = playingId === item.id;
                const safeEmbed = sanitizeVideoEmbedUrl(item.embedUrl);
                const safeDrive = sanitizeHref(item.driveUrl);
                return (
                  <article key={item.id} className="arc-video-card" data-arc-item="video">
                    <div className="arc-video-stage">
                      {isPlaying && safeEmbed ? (
                        <iframe
                          key={safeEmbed}
                          src={safeEmbed}
                          title={loc.title}
                          allow="autoplay; fullscreen"
                          allowFullScreen
                          className="arc-embed-iframe"
                        />
                      ) : isPlaying && item.videoSrc ? (
                        <video
                          key={item.videoSrc}
                          src={item.videoSrc}
                          poster={item.src}
                          controls
                          autoPlay
                          playsInline
                          preload="metadata"
                          className={`arc-video-el ${item.vertical ? 'is-vertical' : ''}`}
                        />
                      ) : (
                        <>
                          <img
                            src={item.src}
                            alt={loc.alt}
                            width={item.vertical ? 540 : 960}
                            height={item.vertical ? 960 : 540}
                            loading={idx < 2 ? 'eager' : 'lazy'}
                            fetchPriority={idx === 1 ? 'high' : undefined}
                            className={`arc-video-poster ${item.vertical ? 'is-vertical' : ''}`}
                          />
                          <button
                            type="button"
                            className="reel-play-overlay"
                            aria-label={`${copy.playVideoLabel} ${item.duration ?? ''}, ${loc.title}`}
                            onClick={() => {
                              playRelayClick(soundEnabled);
                              const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
                              if (safeEmbed && isMobileViewport && onOpenTheater) {
                                onOpenTheater({
                                  title: loc.title,
                                  subtitle: `${loc.project} \u00b7 ${loc.role}`,
                                  duration: item.duration,
                                  embedUrl: item.embedUrl,
                                  driveUrl: item.driveUrl,
                                  poster: item.src,
                                  vertical: item.vertical
                                });
                                return;
                              }
                              setPlayingId(item.id);
                            }}
                          >
                            <span className="reel-play-circle" aria-hidden="true">
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                                <polygon points="8 5 19 12 8 19 8 5" />
                              </svg>
                            </span>
                            <span className="reel-play-label">
                              {copy.playVideoLabel} &bull; {item.duration}
                            </span>
                          </button>
                        </>
                      )}
                    </div>

                    <div className="arc-card-meta">
                      <div className="arc-card-top">
                        <span className="arc-card-code">{item.code}</span>
                        <span className="arc-card-tag">
                          {loc.tag} &middot; {item.aspectLabel} &middot; {item.duration}
                        </span>
                      </div>
                      <h3 className="arc-card-title">{loc.title}</h3>
                      <p className="arc-card-credit">
                        {loc.project} &middot; {loc.role}
                      </p>
                      <p className="arc-card-cap">{loc.caption}</p>
                      {(safeDrive || isPlaying || onOpenTheater) && (
                        <div className="arc-video-actions">
                          {onOpenTheater && (
                            <button
                              type="button"
                              className="btn-theater"
                              data-theater-trigger={`arc-${item.id}`}
                              aria-label={`${boardCopy.theaterAria}: ${loc.title}`}
                              onClick={() => {
                                playRelayClick(soundEnabled);
                                setPlayingId(null);
                                onOpenTheater({
                                  title: loc.title,
                                  subtitle: `${loc.project} \u00b7 ${loc.role}`,
                                  duration: item.duration,
                                  videoSrc: safeEmbed ? undefined : item.videoSrc,
                                  embedUrl: safeEmbed ? item.embedUrl : undefined,
                                  driveUrl: item.driveUrl,
                                  poster: item.src,
                                  vertical: item.vertical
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
                              className="arc-drive-inline"
                            >
                              {boardCopy.openDriveFull} &#8599;
                            </a>
                          )}
                          {isPlaying && (
                            <button
                              type="button"
                              className="reel-close-btn arc-close-btn"
                              onClick={() => setPlayingId(null)}
                            >
                              {copy.closeVideoLabel}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {filteredPhotos.length > 0 && (
        <section className="arc-photos" aria-labelledby="arc-photos-heading">
          <div className="ed-container">
            <div className="arc-sec-head arc-sec-head--paper">
              <div>
                <h2 id="arc-photos-heading" className="arc-sec-h2 arc-sec-h2--paper">
                  {copy.platesHeading}{' '}
                  <span className="arc-count-tag arc-count-tag--paper">
                    ({filteredPhotos.length})
                  </span>
                </h2>
                <p className="arc-sec-sub arc-sec-sub--paper">{copy.platesSub}</p>
                <a
                  href="/photography"
                  className="arc-vault-photo-link"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      playRelayClick(soundEnabled);
                      onNavigatePhotography();
                    }
                  }}
                >
                  {locale === 'id'
                    ? 'Buka Bukanofficial Photograph (65 Foto) \u2192'
                    : 'Open Bukanofficial Photograph (65 Frames) \u2192'}
                </a>
              </div>
              <div
                className="arc-view-toggle"
                role="group"
                aria-label={locale === 'id' ? 'Mode tampilan foto' : 'Photo layout mode'}
              >
                <button
                  type="button"
                  data-arc-view="grid"
                  aria-pressed={plateView === 'grid'}
                  className={`arc-view-btn ${plateView === 'grid' ? 'is-active' : ''}`}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setPlateView('grid');
                  }}
                >
                  Grid
                </button>
                <button
                  type="button"
                  data-arc-view="index"
                  aria-pressed={plateView === 'index'}
                  className={`arc-view-btn ${plateView === 'index' ? 'is-active' : ''}`}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setPlateView('index');
                    setIndexActiveIdx(0);
                  }}
                >
                  Index
                </button>
              </div>
            </div>

            {plateView === 'grid' ? (
              <div className="arc-photo-grid">
                {filteredPhotos.map((item, idx) => {
                  const loc = getLocalized(item);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-arc-item="photo"
                      className="arc-photo-card"
                      onClick={(e) => {
                        lastPhotoTriggerRef.current = e.currentTarget;
                        playRelayClick(soundEnabled);
                        setLightboxIdx(idx);
                      }}
                    >
                      <span className="arc-photo-media">
                        <img
                          src={item.src}
                          alt={loc.alt}
                          width={640}
                          height={480}
                          loading="lazy"
                          style={{
                            objectFit: item.fit ?? 'cover',
                            objectPosition: item.objectPosition ?? 'center center'
                          }}
                        />
                        <span className="arc-photo-badge">{item.code} &middot; {loc.tag}</span>
                      </span>
                      <span className="arc-photo-copy">
                        <strong>{loc.title}</strong>
                        <span className="arc-photo-credit">{loc.project}</span>
                        <span className="arc-photo-cap">{loc.caption}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              (() => {
                const safeIdx = Math.min(indexActiveIdx, Math.max(0, filteredPhotos.length - 1));
                const previewItem = filteredPhotos[safeIdx] ?? filteredPhotos[0];
                const previewLoc = getLocalized(previewItem);
                return (
                  <div className="arc-idx-layout" data-arc-index-layout="true">
                    <ol className="arc-idx-list">
                      {filteredPhotos.map((item, idx) => {
                        const loc = getLocalized(item);
                        const isActive = idx === safeIdx;
                        return (
                          <li key={item.id} className={isActive ? 'is-active' : ''}>
                            <button
                              type="button"
                              data-arc-item="photo"
                              className={`arc-idx-row ${isActive ? 'is-active' : ''}`}
                              onMouseEnter={() => setIndexActiveIdx(idx)}
                              onFocus={() => setIndexActiveIdx(idx)}
                              onClick={(e) => {
                                lastPhotoTriggerRef.current = e.currentTarget;
                                playRelayClick(soundEnabled);
                                setLightboxIdx(idx);
                              }}
                            >
                              <span className="arc-idx-code">{item.code}</span>
                              <span className="arc-idx-title">{loc.title}</span>
                              <span className="arc-idx-project">{loc.project}</span>
                              <span className="arc-idx-year">{item.year}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                    <aside className="arc-idx-preview" aria-label={previewLoc.title}>
                      <div className="arc-idx-frame">
                        <img
                          key={previewItem.id}
                          src={previewItem.src}
                          alt={previewLoc.alt}
                          width={640}
                          height={400}
                          loading="eager"
                          style={{
                            objectFit: previewItem.fit ?? 'cover',
                            objectPosition: previewItem.objectPosition ?? 'center center'
                          }}
                        />
                      </div>
                      <div className="arc-idx-meta">
                        <span className="arc-idx-counter">
                          {previewItem.code} &middot; {String(safeIdx + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
                        </span>
                        <strong>{previewLoc.title}</strong>
                        <p>{previewLoc.caption}</p>
                      </div>
                    </aside>
                  </div>
                );
              })()
            )}
          </div>
        </section>
      )}

      <section className="arc-drive-section" aria-labelledby="arc-drive-heading">
        <div className="ed-container">
          <div className="arc-sec-head arc-sec-head--paper">
            <div>
              <h2 id="arc-drive-heading" className="arc-sec-h2 arc-sec-h2--paper">
                {locale === 'id' ? 'Daftar Folder Google Drive' : 'Google Drive Source Folders'}
              </h2>
              <p className="arc-sec-sub arc-sec-sub--paper">
                {locale === 'id'
                  ? 'Halaman utama cuma naruh foto dan video pilihan supaya enak discroll. Kalau mau cek file mentah, RAW, atau hasil satu acara utuh, langsung buka tautan foldernya di bawah.'
                  : 'The main page sticks to the strongest selects so it stays quick to scan. Raw files, full folders, and extra shots are all right here on Google Drive.'}
              </p>
            </div>
            <a
              href={DRIVE_ROOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-arc-drive-root="true"
              className="btn btn-dark"
            >
              {locale === 'id' ? 'Buka Drive Induk PORTOFOLIO' : 'Open Root PORTOFOLIO Drive'} &#8599;
            </a>
          </div>

          <div className="arc-drive-grid">
            {DRIVE_FOLDER_GROUPS.map((group) => (
              <div key={group.id} className="arc-drive-group">
                <h3 className="arc-drive-group-h">
                  <span className="arc-drive-code">{group.code}</span>{' '}
                  {locale === 'id' ? group.titleId : group.titleEn}
                </h3>
                <ul className="arc-drive-list">
                  {group.folders.map((folder) => (
                    <li key={folder.url}>
                      <a
                        href={folder.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="arc-drive-link"
                      >
                        <span className="arc-drive-name">{folder.name}</span>
                        <span className="arc-drive-note">
                          {locale === 'id' ? folder.noteId : folder.noteEn} &#8599;
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="arc-drive-group arc-drive-group--summary">
              <h3 className="arc-drive-group-h">
                <span className="arc-drive-code">05</span>{' '}
                {locale === 'id' ? 'Drive Induk & Pintasan' : 'Master Drive & Shortcuts'}
              </h3>
              <ul className="arc-drive-list">
                <li>
                  <a
                    href={DRIVE_ROOT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arc-drive-link"
                  >
                    <span className="arc-drive-name">PORTOFOLIO (ROOT DRIVE)</span>
                    <span className="arc-drive-note">
                      {locale === 'id' ? 'Seluruh folder sumber utama' : 'Complete source folder tree'} &#8599;
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="/studies"
                    className="arc-drive-link"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                        e.preventDefault();
                        playRelayClick(soundEnabled);
                        onNavigateStudies();
                      }
                    }}
                  >
                    <span className="arc-drive-name">
                      {locale === 'id' ? '04 Studi Produksi' : '04 Production Case Studies'}
                    </span>
                    <span className="arc-drive-note">
                      {locale === 'id' ? 'Alur kerja & kredit lengkap' : 'Full workflow & production credits'} &rarr;
                    </span>
                  </a>
                </li>
                {PRODUCTION_PAGES.slice(0, 2).map((p) => (
                  <li key={p.slug}>
                    <a
                      href={`/production/${p.slug}`}
                      className="arc-drive-link"
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                          e.preventDefault();
                          playRelayClick(soundEnabled);
                          onNavigateProduction(p.slug);
                        }
                      }}
                    >
                      <span className="arc-drive-name">
                        {p.code} {locale === 'id' ? p.idText.title : p.en.title}
                      </span>
                      <span className="arc-drive-note">
                        {p.photos.length + p.videos.length}{' '}
                        {locale === 'id' ? 'aset di balik layar' : 'behind-the-scenes assets'} &rarr;
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="arc-closing theme-dark" aria-labelledby="arc-closing-heading">
        <div className="ed-container arc-closing-inner">
          <div className="arc-closing-copy">
            <h2 id="arc-closing-heading" className="arc-closing-h2">
              {copy.closingHeading}
            </h2>
            <p className="arc-closing-p">{copy.closingBody}</p>
          </div>
          <div className="arc-closing-actions">
            <a
              href="/studies"
              className="btn btn-paper-ink"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                  e.preventDefault();
                  playRelayClick(soundEnabled);
                  onNavigateStudies();
                }
              }}
            >
              {locale === 'id' ? 'Baca Studi Produksi' : 'Read Production Studies'}
            </a>
            <a
              href="/"
              className="btn btn-ghost-dark"
              onClick={(e) => handleHomeClick(e)}
            >
              {copy.closingHomeCta}
            </a>
            <button
              type="button"
              className="btn btn-ghost-dark"
              onClick={() => {
                playRelayClick(soundEnabled);
                onOpenCv();
              }}
            >
              {copy.closingCvCta}
            </button>
          </div>
          <div className="arc-bts-strip">
            <span className="arc-bts-label">
              {locale === 'id' ? 'Halaman Khusus Di Balik Layar' : 'Dedicated Behind-the-Scenes Pages'}
            </span>
            <div className="arc-bts-pills">
              {PRODUCTION_PAGES.map((p) => (
                <a
                  key={p.slug}
                  href={`/production/${p.slug}`}
                  className="arc-bts-pill"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      playRelayClick(soundEnabled);
                      onNavigateProduction(p.slug);
                    }
                  }}
                >
                  {p.code} {locale === 'id' ? p.idText.title : p.en.title}
                </a>
              ))}
            </div>
          </div>
        </div>
        <footer className="ed-container arc-footer">
          <span>Izzulfata (2026) &middot; Yogyakarta, Indonesia</span>
          <div className="arc-footer-links">
            <a href="mailto:izzulfata052@gmail.com">izzulfata052@gmail.com</a>
            <a
              href="https://wa.me/6288233790806"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp 088233790806
            </a>
            <a
              href="https://instagram.com/izzulft"
              target="_blank"
              rel="noopener noreferrer"
            >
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
                lastPhotoTriggerRef.current?.focus();
              }
            }}
          >
            <div
              className="lightbox-box lightbox-box--cinema"
              role="dialog"
              aria-modal="true"
              aria-labelledby="arc-lb-title"
            >
              <div className="lightbox-head">
                <div>
                  <h4 id="arc-lb-title" className="lightbox-title">
                    {activePhotoLoc.title} ({lightboxIdx + 1} / {filteredPhotos.length})
                  </h4>
                  <p className="lightbox-exif-line">
                    {activePhoto.code} &middot; {activePhotoLoc.tag} &middot; {activePhoto.year}{' '}
                    &middot; {activePhotoLoc.role}
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="btn btn-ghost-dark"
                  onClick={() => {
                    setLightboxIdx(null);
                    lastPhotoTriggerRef.current?.focus();
                  }}
                >
                  {boardCopy.close}
                </button>
              </div>
              <div className="lightbox-media lightbox-media--cinema">
                <img
                  src={activePhoto.src}
                  alt={activePhotoLoc.alt}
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
                      (lightboxIdx - 1 + filteredPhotos.length) % filteredPhotos.length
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
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredPhotos.length)}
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

export default ArchivePage;
