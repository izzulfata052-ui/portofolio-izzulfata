import { useMemo, useState } from 'react';
import type { FilterId, PortfolioProject } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

interface EditorialWorksIndexProps {
  projects: PortfolioProject[];
  filter: FilterId;
  soundEnabled: boolean;
  copy: UiCopy['index'];
  onChangeFilter: (next: FilterId) => void;
  onSelectProject: (projectId: string) => void;
  onOpenDossier: (project: PortfolioProject) => void;
}

const VERIFIED_FALLBACK_MEDIA: Record<string, string> = {
  'proj-01a': '/media/ingested/proj-01a/01-01-hero-onair-control.webp',
  'proj-01b': '/media/ingested/proj-01b/01-01-hero-podcast-host.webp',
  'proj-01c': '/media/ingested/proj-01c/01-01-hero-red-studio.webp',
  'proj-02a': '/media/ingested/proj-02a/01-01-hero-algoritma.webp',
  'proj-03a': '/media/ingested/proj-03a/01-01-stage-mahakal.webp',
  'proj-03b': '/media/ingested/proj-03b/01-01-hero-upnext.webp',
  'proj-04a': '/media/ingested/proj-04a/01-01-dhanis-desktop.webp',
  'proj-04b': '/media/ingested/proj-04b/01-01-stage-rig-preview.webp'
};

function resolvePreviewImage(project: PortfolioProject): string {
  const fromCover = project.coverImageUrl;
  if (fromCover) return fromCover;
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
  onChangeFilter,
  onSelectProject,
  onOpenDossier
}: EditorialWorksIndexProps) {
  const [activeId, setActiveId] = useState<string>(() => projects[0]?.id ?? 'proj-01a');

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

  const filterChips: Array<{ id: FilterId; label: string }> = [
    { id: 'all', label: copy.filterAll },
    { id: '01', label: copy.filterBroadcast },
    { id: '02', label: copy.filterMotion },
    { id: '03', label: copy.filterPhoto },
    { id: '04', label: copy.filterWeb }
  ];

  return (
    <section
      id="index"
      className="bh-works-index print-hide"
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

          <div className="bwi-filter-bar" role="group" aria-label="Filter production index">
            {filterChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                className={`bwi-filter-chip ${filter === chip.id ? 'is-active' : ''}`}
                aria-pressed={filter === chip.id}
                onClick={() => {
                  playRelayClick(soundEnabled);
                  onChangeFilter(chip.id);
                }}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bwi-grid">
          <ol className="bwi-list">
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
                    <span className="bwi-code">{project.code}</span>
                    <span className="bwi-meta">
                      <span className="bwi-title">{project.title}</span>
                      <span className="bwi-client">{project.clientLabel}</span>
                    </span>
                    <span className="bwi-format">{formatBadge}</span>
                    <span className="bwi-jump-text">{copy.jumpLabel}</span>
                  </a>
                  <button
                    type="button"
                    className="bwi-spec-btn"
                    aria-label={`${copy.specBtn} ${project.code} ${project.title}`}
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
    </section>
  );
}
