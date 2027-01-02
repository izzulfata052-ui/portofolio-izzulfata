import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { ArchiveCategoryId } from '../data/archiveCatalog';
import {
  PRODUCTION_STUDIES,
  STUDIES_COPY,
  type StudyFilterId,
  type StudyPlate
} from '../data/productionStudies';
import {
  PRODUCTION_PAGES,
  type ProductionSlug
} from '../data/productionPages';
import type { Locale, UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';
import type { TheaterVideoRequest } from './VideoTheaterModal';

export interface StudiesPageProps {
  locale: Locale;
  soundEnabled: boolean;
  boardCopy: UiCopy['boards'];
  onNavigateHome: (hash?: string) => void;
  onNavigateArchive: (cat?: ArchiveCategoryId) => void;
  onNavigatePhotography: () => void;
  onNavigateProduction: (slug: ProductionSlug) => void;
  onOpenCv: () => void;
  onOpenTheater?: (video: TheaterVideoRequest) => void;
}

export function StudiesPage({
  locale,
  soundEnabled,
  boardCopy,
  onNavigateHome,
  onNavigateArchive,
  onNavigatePhotography,
  onNavigateProduction,
  onOpenCv,
  onOpenTheater
}: StudiesPageProps) {
  const copy = STUDIES_COPY[locale];
  const [filter, setFilter] = useState<StudyFilterId>('all');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    plates: StudyPlate[];
    index: number;
    studyTitle: string;
  } | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleStudies =
    filter === 'all'
      ? PRODUCTION_STUDIES
      : PRODUCTION_STUDIES.filter((item) => item.code === filter);

  const tabs: Array<{ id: StudyFilterId; label: string }> = [
    { id: 'all', label: copy.filterAll },
    { id: '01', label: locale === 'id' ? '01 Broadcast' : '01 Broadcast' },
    { id: '02', label: locale === 'id' ? '02 Film & Dok' : '02 Film & Doc' },
    { id: '03', label: locale === 'id' ? '03 Fotografi' : '03 Photography' },
    { id: '04', label: '04 Web' }
  ];

  useEffect(() => {
    if (!lightboxState) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
        lastTriggerRef.current?.focus();
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.plates.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.plates.length) % prev.plates.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxState]);

  const handleHomeLink = (e: React.MouseEvent<HTMLAnchorElement>, hash?: string) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      playRelayClick(soundEnabled);
      onNavigateHome(hash);
    }
  };

  const handleArchiveLink = (e: React.MouseEvent<HTMLAnchorElement>, cat?: ArchiveCategoryId) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      playRelayClick(soundEnabled);
      onNavigateArchive(cat);
    }
  };

  const activePlate = lightboxState ? lightboxState.plates[lightboxState.index] : null;

  return (
    <main id="main-content" className="std-page">
      <section className="std-hero theme-dark" aria-labelledby="studies-heading">
        <div className="ed-container">
          <div className="arc-hero-top">
            <a href="/" className="arc-back-link" onClick={(e) => handleHomeLink(e)}>
              <span aria-hidden="true">&larr;</span>
              <span>{copy.backToMonograph}</span>
            </a>
            <span className="arc-folio">{copy.folioLine}</span>
          </div>

          <div className="arc-hero-body">
            <h1 id="studies-heading" className="std-h1">
              {copy.heading}
            </h1>
            <p className="arc-lead">{copy.lead}</p>
          </div>

          <dl className="arc-stats">
            <div className="arc-stat-cell">
              <dt>{copy.statStudiesLabel}</dt>
              <dd>04</dd>
            </div>
            <div className="arc-stat-cell">
              <dt>{copy.statCutsLabel}</dt>
              <dd>02</dd>
            </div>
            <div className="arc-stat-cell">
              <dt>{copy.statPartnersLabel}</dt>
              <dd>10+</dd>
            </div>
            <div className="arc-stat-cell">
              <dt>{copy.statPlatesLabel}</dt>
              <dd>17</dd>
            </div>
          </dl>
        </div>
      </section>

      <nav className="std-filter-bar" aria-label={copy.filterAria}>
        <div className="ed-container std-filter-inner">
          {tabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-std-filter={tab.id}
                aria-pressed={isActive}
                className={`std-filter-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => {
                  playRelayClick(soundEnabled);
                  setFilter(tab.id);
                  setPlayingId(null);
                  setLightboxState(null);
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      {visibleStudies.map((study, idx) => {
        const loc = locale === 'id' ? study.idText : study.en;
        const isDark = study.surface === 'dark';
        const isPlaying = playingId === study.id;
        return (
          <article
            key={study.id}
            id={study.id}
            className={`std-spread ${isDark ? 'std-spread--dark theme-dark' : 'std-spread--paper'}`}
            aria-labelledby={`${study.id}-title`}
          >
            <div className="ed-container">
              <header className="std-spread-head">
                <div className="std-head-left">
                  <span className="std-code-tag">
                    STUDY {study.code} &middot; {study.year}
                  </span>
                  <h2 id={`${study.id}-title`} className="std-spread-title">
                    {loc.title}
                  </h2>
                  <p className="std-spread-sub">{loc.subtitle}</p>
                </div>
                <div className="std-head-right">
                  <span className="std-partners-line">{loc.partners}</span>
                  <span className="std-role-line">{loc.role}</span>
                </div>
              </header>

              {study.videoSrc && study.videoPoster ? (
                <div className="std-media-asymmetric">
                  <div className="std-video-bay">
                    <div className="std-video-stage">
                      {isPlaying ? (
                        <video
                          key={study.videoSrc}
                          src={study.videoSrc}
                          poster={study.videoPoster}
                          controls
                          autoPlay
                          playsInline
                          preload="metadata"
                          className="std-video-el"
                        />
                      ) : (
                        <>
                          <img
                            src={study.videoPoster}
                            alt={loc.title}
                            width={960}
                            height={540}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            fetchPriority={idx === 0 ? 'high' : undefined}
                            className="std-poster-img"
                          />
                          <button
                            type="button"
                            className="reel-play-overlay"
                            aria-label={`${copy.playCutLabel} ${study.videoDuration ?? ''}, ${loc.title}`}
                            onClick={() => {
                              playRelayClick(soundEnabled);
                              setPlayingId(study.id);
                            }}
                          >
                            <span className="reel-play-circle" aria-hidden="true">
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                                <polygon points="8 5 19 12 8 19 8 5" />
                              </svg>
                            </span>
                            <span className="reel-play-label">
                              {copy.playCutLabel} &bull; {study.videoDuration}
                            </span>
                          </button>
                        </>
                      )}
                    </div>
                    <div className="arc-video-actions">
                      {onOpenTheater && (
                        <button
                          type="button"
                          className="btn-theater"
                          data-theater-trigger={`std-${study.id}`}
                          aria-label={`${boardCopy.theaterAria}: ${loc.title}`}
                          onClick={() => {
                            playRelayClick(soundEnabled);
                            setPlayingId(null);
                            onOpenTheater({
                              title: loc.title,
                              subtitle: loc.subtitle,
                              duration: study.videoDuration,
                              videoSrc: study.videoSrc,
                              poster: study.videoPoster
                            });
                          }}
                        >
                          {boardCopy.watchTheater}
                        </button>
                      )}
                      {isPlaying && (
                        <button
                          type="button"
                          className={`reel-close-btn ${isDark ? 'arc-close-btn' : 'std-close-paper'}`}
                          onClick={() => setPlayingId(null)}
                        >
                          {copy.closeCutLabel}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="std-plates-col">
                    {loc.plates.map((plate, pIdx) => (
                      <button
                        key={plate.src}
                        type="button"
                        className="std-plate-btn"
                        onClick={(e) => {
                          lastTriggerRef.current = e.currentTarget;
                          playRelayClick(soundEnabled);
                          setLightboxState({ plates: loc.plates, index: pIdx, studyTitle: loc.title });
                        }}
                      >
                        <span className="std-plate-media">
                          <img
                            src={plate.src}
                            alt={plate.alt}
                            width={plate.width}
                            height={plate.height}
                            loading="lazy"
                            style={{
                              objectFit: plate.fit ?? 'cover',
                              objectPosition: plate.objectPosition ?? 'center center',
                              background: plate.fit === 'contain' ? '#0B0A09' : undefined
                            }}
                          />
                          <span className="std-plate-tag">{plate.tag}</span>
                        </span>
                        <span className="std-plate-cap">{plate.caption}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="std-media-duo">
                  {loc.plates.map((plate, pIdx) => (
                    <button
                      key={plate.src}
                      type="button"
                      className="std-plate-btn std-plate-btn--large"
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget;
                        playRelayClick(soundEnabled);
                        setLightboxState({ plates: loc.plates, index: pIdx, studyTitle: loc.title });
                      }}
                    >
                      <span className="std-plate-media std-plate-media--wide">
                        <img
                          src={plate.src}
                          alt={plate.alt}
                          width={plate.width}
                          height={plate.height}
                          loading="lazy"
                          style={{
                            objectFit: plate.fit ?? 'cover',
                            objectPosition: plate.objectPosition ?? 'center center',
                            background: plate.fit === 'contain' ? '#0B0A09' : undefined
                          }}
                        />
                        <span className="std-plate-tag">{plate.tag}</span>
                      </span>
                      <span className="std-plate-cap">{plate.caption}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="std-body-grid">
                <section className="std-col" aria-label={loc.contextHeading}>
                  <h3 className="std-col-h">{loc.contextHeading}</h3>
                  <p className="std-col-p">{loc.contextBody}</p>
                </section>
                <section className="std-col" aria-label={loc.executionHeading}>
                  <h3 className="std-col-h">{loc.executionHeading}</h3>
                  <p className="std-col-p">{loc.executionBody}</p>
                </section>
                <section className="std-col" aria-label={loc.deliverablesHeading}>
                  <h3 className="std-col-h">{loc.deliverablesHeading}</h3>
                  <ul className="std-deliv-list">
                    {loc.deliverables.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="std-spread-foot">
                <ul className="std-gear-row" aria-label="Gear and stack">
                  {study.gear.map((item) => (
                    <li key={item} className="std-gear-chip">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="std-action-row">
                  {study.liveDemoUrl && (
                    <a
                      href={study.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-cobalt"
                    >
                      {copy.liveDemoLabel}
                    </a>
                  )}
                  {study.repoUrl && (
                    <a
                      href={study.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-light"
                    >
                      {copy.githubLabel}
                    </a>
                  )}
                  {study.archiveCat && (
                    <a
                      href={study.code === '03' ? '/photography' : `/archive?cat=${study.archiveCat}`}
                      className={`btn ${isDark ? 'btn-paper-ink' : 'btn-dark'}`}
                      data-std-archive-link={study.code === '03' ? 'photography' : study.archiveCat}
                      onClick={(e) => {
                        if (study.code === '03') {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                            e.preventDefault();
                            playRelayClick(soundEnabled);
                            onNavigatePhotography();
                          }
                        } else {
                          handleArchiveLink(e, study.archiveCat);
                        }
                      }}
                    >
                      {loc.actionLabel} &rarr;
                    </a>
                  )}
                  {study.homeHash && (
                    <a
                      href={`/${study.homeHash}`}
                      className="btn btn-dark"
                      onClick={(e) => handleHomeLink(e, study.homeHash)}
                    >
                      {loc.actionLabel} &rarr;
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}

      <section className="arc-closing theme-dark" aria-labelledby="std-closing-heading">
        <div className="ed-container arc-closing-inner">
          <div className="arc-closing-copy">
            <h2 id="std-closing-heading" className="arc-closing-h2">
              {copy.closingHeading}
            </h2>
            <p className="arc-closing-p">{copy.closingBody}</p>
          </div>
          <div className="arc-closing-actions">
            <a
              href="/archive"
              className="btn btn-paper-ink"
              onClick={(e) => handleArchiveLink(e)}
            >
              {copy.closingArchiveCta}
            </a>
            <a
              href="/"
              className="btn btn-ghost-dark"
              onClick={(e) => handleHomeLink(e)}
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
            <a href="https://wa.me/6288233790806" target="_blank" rel="noopener noreferrer">
              WhatsApp 088233790806
            </a>
            <a href="https://instagram.com/izzulft" target="_blank" rel="noopener noreferrer">
              @izzulft
            </a>
          </div>
        </footer>
      </section>

      {activePlate &&
        lightboxState &&
        createPortal(
          <div
            className="modal-backdrop"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setLightboxState(null);
                lastTriggerRef.current?.focus();
              }
            }}
          >
            <div
              className="lightbox-box lightbox-box--cinema"
              role="dialog"
              aria-modal="true"
              aria-labelledby="std-lb-title"
            >
              <div className="lightbox-head">
                <div>
                  <h4 id="std-lb-title" className="lightbox-title">
                    {activePlate.tag} ({lightboxState.index + 1} / {lightboxState.plates.length})
                  </h4>
                  <p className="lightbox-exif-line">{lightboxState.studyTitle}</p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  className="btn btn-ghost-dark"
                  onClick={() => {
                    setLightboxState(null);
                    lastTriggerRef.current?.focus();
                  }}
                >
                  {boardCopy.close}
                </button>
              </div>
              <div className="lightbox-media lightbox-media--cinema">
                <img
                  src={activePlate.src}
                  alt={activePlate.alt}
                  width={activePlate.width}
                  height={activePlate.height}
                  style={{ width: '100%', height: 'auto', maxHeight: '64dvh', objectFit: 'contain' }}
                />
              </div>
              <p className="arc-lb-caption">{activePlate.caption}</p>
              <div className="lightbox-nav">
                <button
                  type="button"
                  className="btn btn-ghost-dark"
                  onClick={() =>
                    setLightboxState((prev) =>
                      prev
                        ? { ...prev, index: (prev.index - 1 + prev.plates.length) % prev.plates.length }
                        : null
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
                    setLightboxState((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % prev.plates.length } : null
                    )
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

export default StudiesPage;
