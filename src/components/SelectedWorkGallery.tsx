import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { FilterId, PortfolioProject } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

interface SelectedWorkGalleryProps {
  projects: PortfolioProject[];
  filter: FilterId;
  soundEnabled: boolean;
  copy: UiCopy['gallery'];
  indexCopy: UiCopy['index'];
  onChangeFilter: (next: FilterId) => void;
  onSelectProject: (projectId: string) => void;
  onOpenDossier: (project: PortfolioProject) => void;
  onOpenStudies: () => void;
  onOpenArchive: () => void;
  onOpenPhotography: () => void;
}

const VERIFIED_FALLBACK_MEDIA: Record<string, string> = {
  'proj-01a': '/media/ingested/proj-01a/01-01-hero-onair-control.webp',
  'proj-01b': '/media/ingested/proj-01b/01-01-hero-podcast-host.webp',
  'proj-01c': '/media/ingested/proj-01c/01-01-hero-red-studio.webp',
  'proj-02a': '/media/ingested/proj-02a/01-01-hero-algoritma.webp',
  'proj-03a': '/media/photography/band/bd-09-axpo-halo-fullband.webp',
  'proj-03b': '/media/photography/stage/st-05-showklik-bandc-wide.webp',
  'proj-03c': '/media/photography/gigs/gg-08-gardens-neon-trio.webp',
  'proj-03d': '/media/ingested/proj-03d/01-hero-futsal-finish.webp',
  'proj-03e': '/media/photography/culture/cu-04-kirab-street-march.webp',
  'proj-03f': '/media/ingested/proj-03b/02-02-mockup-petakumpet.webp',
  'proj-03g': '/media/ingested/proj-03b/01-01-hero-upnext.webp',
  'proj-04a': '/media/ingested/proj-04a/01-01-dhanis-desktop.webp'
};

function resolveCover(project: PortfolioProject): string {
  if (project.coverImageUrl) return project.coverImageUrl;
  const slot =
    project.slotImages.hero ||
    project.slotImages.desktopMock ||
    project.slotImages.photo1 ||
    Object.values(project.slotImages).find(Boolean);
  if (slot) return slot;
  return (
    VERIFIED_FALLBACK_MEDIA[project.id] ||
    '/media/ingested/proj-01a/01-01-hero-onair-control.webp'
  );
}

export function SelectedWorkGallery({
  projects,
  filter,
  soundEnabled,
  copy,
  indexCopy,
  onChangeFilter,
  onSelectProject,
  onOpenDossier,
  onOpenStudies,
  onOpenArchive,
  onOpenPhotography
}: SelectedWorkGalleryProps) {
  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.section === filter)),
    [projects, filter]
  );

  const barRef = useRef<HTMLDivElement | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0
  });

  const filterTabs: Array<{ id: FilterId; label: string }> = [
    { id: 'all', label: indexCopy.filterAll },
    { id: '01', label: indexCopy.filterBroadcast },
    { id: '02', label: indexCopy.filterMotion },
    { id: '03', label: indexCopy.filterPhoto },
    { id: '04', label: indexCopy.filterWeb }
  ];

  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const measure = () => {
      const activeBtn = bar.querySelector('.sw-filter-tab.is-active') as HTMLElement | null;
      if (!activeBtn || activeBtn.offsetWidth === 0) {
        setIndicatorStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
        return;
      }
      setIndicatorStyle({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
        opacity: 1
      });
    };
    measure();
    window.addEventListener('resize', measure);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(bar);
    }
    return () => {
      window.removeEventListener('resize', measure);
      ro?.disconnect();
    };
  }, [filter, indexCopy]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
    e.currentTarget.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
  };

  return (
    <section
      id="selected-work"
      className="sw-section sw-section--darkroom theme-dark print-hide"
      aria-labelledby="selected-work-heading"
    >
      <div className="ed-container">
        <div className="sw-head">
          <h2 id="selected-work-heading" className="sw-heading">
            {copy.heading}
          </h2>
          <p className="sw-sub">{copy.sub}</p>
        </div>

        <div ref={barRef} className="sw-filter-bar" role="group" aria-label={copy.filterAria}>
          <span
            className="sw-filter-indicator"
            aria-hidden="true"
            style={{
              transform: `translateX(${indicatorStyle.left}px)`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.opacity
            }}
          />
          {filterTabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`sw-filter-tab ${isActive ? 'is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => {
                  playRelayClick(soundEnabled);
                  onChangeFilter(tab.id);
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          className={
            filter === 'all'
              ? 'sw-grid sw-grid--editorial'
              : filtered.length === 7
                ? 'sw-grid sw-grid--filtered sw-grid--filtered-7'
                : filtered.length === 4
                  ? 'sw-grid sw-grid--filtered sw-grid--filtered-4'
                  : 'sw-grid sw-grid--filtered'
          }
        >
          {filtered.map((project, idx) => {
            const src = resolveCover(project);
            const fmt = indexCopy.formatBadges[project.id] ?? project.section;
            const folioCode = `${String(idx + 1).padStart(2, '0')} / ${String(filtered.length).padStart(2, '0')}`;
            const isFeatureSplit = filter === 'all' && project.code === '04A';
            return (
              <article
                key={project.id}
                className={`sw-item sw-item--${project.code.toLowerCase()}${isFeatureSplit ? ' sw-item--split' : ''}`}
                onPointerMove={handleCardPointerMove}
              >
                <a
                  href={`#${project.id}`}
                  className="sw-media-link"
                  onClick={() => onSelectProject(project.id)}
                >
                  <div className="sw-media">
                    <img
                      src={src}
                      alt={`${project.title} (${project.clientLabel})`}
                      width={640}
                      height={480}
                      loading="lazy"
                      className="sw-img"
                    />
                    <span className="sw-hover-pill" aria-hidden="true">
                      {copy.viewBoard} &rarr;
                    </span>
                  </div>
                </a>

                <div className="sw-meta">
                  <div className="sw-meta-top">
                    <span className="sw-num">{folioCode}</span>
                    <span className="sw-fmt">{project.code} \ {fmt}</span>
                  </div>
                  <h3 className="sw-title">
                    <a
                      href={`#${project.id}`}
                      onClick={() => onSelectProject(project.id)}
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p className="sw-client">{project.clientLabel}</p>
                  {isFeatureSplit && (
                    <p className="sw-role-note">{project.role}</p>
                  )}
                  <div className="sw-actions">
                    <a
                      href={`#${project.id}`}
                      className="sw-text-link"
                      onClick={() => onSelectProject(project.id)}
                    >
                      {copy.viewBoard}
                    </a>
                    <button
                      type="button"
                      className="sw-dossier-btn"
                      aria-label={`${copy.openDossier}, ${project.code} ${project.title}`}
                      onClick={() => {
                        playRelayClick(soundEnabled);
                        onOpenDossier(project);
                      }}
                    >
                      {copy.openDossier}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="sw-archive-banner print-hide">
          <p className="sw-archive-note">{copy.openArchiveNote}</p>
          <div className="sw-archive-actions">
            <a
              href="/photography"
              className="sw-studies-btn"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                  e.preventDefault();
                  playRelayClick(soundEnabled);
                  onOpenPhotography();
                }
              }}
            >
              <span>Bukanofficial Photograph</span>
            </a>
            <a
              href="/studies"
              className="sw-studies-btn"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                  e.preventDefault();
                  playRelayClick(soundEnabled);
                  onOpenStudies();
                }
              }}
            >
              <span>{copy.openStudiesCta}</span>
            </a>
            <a
              href="/archive"
              className="sw-archive-btn"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                  e.preventDefault();
                  playRelayClick(soundEnabled);
                  onOpenArchive();
                }
              }}
            >
              <span>{copy.openArchiveCta}</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
