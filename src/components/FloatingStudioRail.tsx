import type { FilterId, PortfolioSectionMeta } from '../data/types';

interface FloatingStudioRailProps {
  isCleanView: boolean;
  inlineEditMode: boolean;
  motionPaused: boolean;
  filterOpen: boolean;
  filter: FilterId;
  hasActiveFilter?: boolean;
  search: string;
  sections: PortfolioSectionMeta[];
  totalCount: number;
  visibleCount: number;
  onToggleFilter: () => void;
  onChangeFilter: (next: FilterId) => void;
  onChangeSearch: (q: string) => void;
  onToggleEditMode: () => void;
  onToggleMotion: () => void;
  onOpenStudio: (tab: 'profile' | 'projects' | 'clients' | 'export') => void;
}

export function FloatingStudioRail({
  isCleanView,
  inlineEditMode,
  motionPaused,
  filterOpen,
  filter,
  hasActiveFilter = false,
  search,
  sections,
  totalCount,
  visibleCount,
  onToggleFilter,
  onChangeFilter,
  onChangeSearch,
  onToggleEditMode,
  onToggleMotion,
  onOpenStudio
}: FloatingStudioRailProps) {
  if (isCleanView) return null;

  return (
    <>
      <aside className="rail-desktop print-hide" aria-label="Portfolio template controls">
        <div className="rail-node">
          <button
            type="button"
            className="rail-btn rail-btn--primary"
            aria-label="Open Template Studio to customize boards and profile"
            onClick={() => onOpenStudio('projects')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          <span className="rail-label">Studio</span>
        </div>

        <div className="rail-node">
          <button
            type="button"
            className={`rail-btn ${hasActiveFilter ? 'is-filtered' : ''}`}
            aria-expanded={filterOpen}
            aria-label="Open section filter and search"
            onClick={onToggleFilter}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
          </button>
          <span className="rail-label">Filter</span>
        </div>

        <div className="rail-node">
          <button
            type="button"
            className="rail-btn"
            aria-pressed={inlineEditMode}
            aria-label="Toggle inline edit and upload buttons on boards"
            onClick={onToggleEditMode}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </button>
          <span className="rail-label">Edit</span>
        </div>

        <div className="rail-node">
          <button
            type="button"
            className="rail-btn"
            aria-pressed={motionPaused}
            aria-label={motionPaused ? 'Resume animations' : 'Pause animations'}
            onClick={onToggleMotion}
          >
            {motionPaused ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            )}
          </button>
          <span className="rail-label">{motionPaused ? 'Play' : 'Pause'}</span>
        </div>

        <div className="rail-node">
          <button
            type="button"
            className="rail-btn"
            aria-label="Print or save PDF"
            onClick={() => window.print()}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
          </button>
          <span className="rail-label">PDF</span>
        </div>
      </aside>

      <div className="rail-mobile-fab print-hide">
        <button
          type="button"
          className="rail-fab-btn"
          aria-pressed={motionPaused}
          aria-label={motionPaused ? 'Resume animations' : 'Pause animations'}
          onClick={onToggleMotion}
        >
          {motionPaused ? 'Play' : 'Pause'}
        </button>
        <button
          type="button"
          className={`rail-fab-btn ${hasActiveFilter ? 'is-filtered' : ''}`}
          aria-expanded={filterOpen}
          onClick={onToggleFilter}
        >
          {hasActiveFilter ? `Filter (${visibleCount})` : 'Filter'}
        </button>
        <button
          type="button"
          className="rail-fab-btn rail-fab-btn--primary"
          onClick={() => onOpenStudio('projects')}
        >
          Studio ({totalCount})
        </button>
      </div>

      {filterOpen && (
        <div className="filter-popover print-hide" role="dialog" aria-label="Filter and search boards">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: 'var(--text-sm)' }}>Filter Boards</strong>
            <button type="button" className="btn btn-light" onClick={onToggleFilter}>
              Close
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            <button
              type="button"
              className="bh-pill-btn"
              aria-pressed={filter === 'all'}
              onClick={() => onChangeFilter('all')}
            >
              All ({totalCount})
            </button>
            {sections.map((sec) => (
              <button
                key={sec.code}
                type="button"
                className="bh-pill-btn"
                aria-pressed={filter === sec.code}
                onClick={() => onChangeFilter(sec.code)}
              >
                {sec.code} &bull; {sec.headingLine1}
              </button>
            ))}
          </div>

          <div className="studio-field">
            <label htmlFor="popover-search" className="studio-label">
              Search title, client, or role
            </label>
            <input
              id="popover-search"
              type="search"
              className="bh-input"
              placeholder="e.g. illustration, 3D, campaign"
              value={search}
              onChange={(e) => onChangeSearch(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 'var(--text-xs)', color: 'var(--ink-secondary)' }}>
            <span>{visibleCount} / {totalCount} visible</span>
            <button type="button" className="btn btn-light" onClick={() => onOpenStudio('export')}>
              Export JSON
            </button>
          </div>
        </div>
      )}
    </>
  );
}
