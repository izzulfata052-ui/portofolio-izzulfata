import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import type { FilterId, PortfolioProject } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

interface EditorialWorksIndexProps {
  projects: PortfolioProject[];
  filter: FilterId;
  soundEnabled: boolean;
  copy: UiCopy['index'];
  onSelectProject: (projectId: string) => void;
  onOpenDossier: (project: PortfolioProject) => void;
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

function resolvePreviewImage(project: PortfolioProject): string {
  if (project.coverImageUrl) return project.coverImageUrl;
  const fromSlots =
    project.slotImages.hero ||
    project.slotImages.desktopMock ||
    project.slotImages.photo1 ||
    Object.values(project.slotImages).find(Boolean);
  if (fromSlots) return fromSlots;
  return (
    VERIFIED_FALLBACK_MEDIA[project.id] ||
    '/media/ingested/proj-01a/01-01-hero-onair-control.webp'
  );
}

export function EditorialWorksIndex({
  projects,
  filter,
  soundEnabled,
  copy,
  onSelectProject,
  onOpenDossier
}: EditorialWorksIndexProps) {
  const [activeId, setActiveId] = useState<string>(() => projects[0]?.id ?? 'proj-01a');
  const [hoveringList, setHoveringList] = useState(false);
  const floatRef = useRef<HTMLDivElement | null>(null);
  const qXRef = useRef<gsap.QuickToFunc | null>(null);
  const qYRef = useRef<gsap.QuickToFunc | null>(null);
  const qRotRef = useRef<gsap.QuickToFunc | null>(null);
  const lastXRef = useRef<number | null>(null);
  const rotResetRef = useRef<number>(0);

  useEffect(() => {
    const el = floatRef.current;
    if (!el) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    qXRef.current = gsap.quickTo(el, 'x', { duration: 0.34, ease: 'power3.out' });
    qYRef.current = gsap.quickTo(el, 'y', { duration: 0.34, ease: 'power3.out' });
    qRotRef.current = gsap.quickTo(el, 'rotation', { duration: 0.42, ease: 'power3.out' });
    const hideOnScroll = () => setHoveringList(false);
    window.addEventListener('scroll', hideOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', hideOnScroll);
      window.clearTimeout(rotResetRef.current);
      qXRef.current = null;
      qYRef.current = null;
      qRotRef.current = null;
    };
  }, []);

  const filteredProjects = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.section === filter)),
    [projects, filter]
  );

  const activeProject = useMemo(
    () =>
      filteredProjects.find((p) => p.id === activeId) ??
      filteredProjects[0] ??
      projects[0],
    [filteredProjects, projects, activeId]
  );

  if (!activeProject) return null;

  const activePreviewSrc = resolvePreviewImage(activeProject);
  const activeFormat = copy.formatBadges[activeProject.id] ?? activeProject.section;

  const handleListPointerMove = (e: React.PointerEvent<HTMLOListElement>) => {
    if (!qXRef.current || !qYRef.current) return;
    const offsetX = Math.min(e.clientX + 26, window.innerWidth - 304);
    const offsetY = Math.max(72, Math.min(e.clientY - 88, window.innerHeight - 200));
    qXRef.current(offsetX);
    qYRef.current(offsetY);
    if (qRotRef.current) {
      const dx = lastXRef.current === null ? 0 : e.clientX - lastXRef.current;
      lastXRef.current = e.clientX;
      const tilt = Math.max(-5, Math.min(5, dx * 0.25));
      qRotRef.current(tilt);
      window.clearTimeout(rotResetRef.current);
      rotResetRef.current = window.setTimeout(() => {
        qRotRef.current?.(0);
      }, 140);
    }
  };

  return (
    <section
      id="index"
      className="bh-works-index bh-works-index--paper print-hide"
      aria-labelledby="works-index-heading"
    >
      <div className="ed-container">
        <div className="bwi-header">
          <div className="bwi-header-main">
            <h2 id="works-index-heading" className="bwi-heading">
              {copy.heading}{' '}
              <span className="bwi-count-inline">({filteredProjects.length})</span>
            </h2>
            <p className="bwi-sub">{copy.sub}</p>
          </div>
        </div>

        <div className="bwi-grid">
          <div className="bwi-table-wrap">
            <div className="bwi-col-head" aria-hidden="true">
              <span>{copy.colProject}</span>
              <span className="bwi-col-client">{copy.colClient}</span>
              <span className="bwi-col-format">{copy.colFormat}</span>
              <span className="bwi-col-action">{copy.colAction}</span>
            </div>

            <ol
              className="bwi-list"
              onPointerEnter={() => setHoveringList(true)}
              onPointerLeave={() => {
                setHoveringList(false);
                lastXRef.current = null;
                qRotRef.current?.(0);
              }}
              onPointerMove={handleListPointerMove}
            >
              {filteredProjects.map((project) => {
                const isActive = project.id === activeProject.id;
                const formatBadge = copy.formatBadges[project.id] ?? project.section;
                return (
                  <li key={project.id} className={`bwi-item ${isActive ? 'is-active' : ''}`}>
                    <a
                      href={`#${project.id}`}
                      className={`bwi-row ${isActive ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveId(project.id)}
                      onFocus={() => setActiveId(project.id)}
                      onClick={() => onSelectProject(project.id)}
                    >
                      <span className="bwi-project-cell">
                        <span className="bwi-code">{project.code}</span>
                        <span className="bwi-title">{project.title}</span>
                      </span>
                      <span className="bwi-client">{project.clientLabel}</span>
                      <span className="bwi-format">{formatBadge}</span>
                    </a>
                    <button
                      type="button"
                      className="bwi-spec-btn"
                      aria-label={`${copy.specBtn}, ${project.code} ${project.title}`}
                      onMouseEnter={() => setActiveId(project.id)}
                      onFocus={() => setActiveId(project.id)}
                      onClick={() => {
                        playRelayClick(soundEnabled);
                        onOpenDossier(project);
                      }}
                    >
                      {copy.specBtn}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <aside className="bwi-monitor" aria-label={copy.monitorLabel}>
            <div className="bwi-monitor-frame">
              <img
                key={activeProject.id}
                src={activePreviewSrc}
                alt={`${activeProject.title} (${activeProject.clientLabel})`}
                width={640}
                height={400}
                loading="eager"
                className="bwi-monitor-img"
              />
            </div>

            <div className="bwi-monitor-bar">
              <span className="bwi-monitor-role">{activeProject.role}</span>
              <span className="bwi-monitor-code">
                {activeProject.code} &middot; {activeFormat}
              </span>
            </div>
          </aside>
        </div>
      </div>

      <div
        ref={floatRef}
        className={`bwi-float-preview ${hoveringList ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        <img src={activePreviewSrc} alt="" width={320} height={200} className="bwi-float-img" />
        <span className="bwi-float-cap">{activeProject.code} \ {activeFormat}</span>
      </div>
    </section>
  );
}
