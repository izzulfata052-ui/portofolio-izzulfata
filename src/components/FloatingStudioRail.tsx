import type { FilterId, PortfolioSectionMeta } from '../data/types';
import type { UiCopy } from '../i18n/translations';

interface FloatingStudioRailProps {
  isCleanView: boolean;
  showStudioTools: boolean;
  motionPaused: boolean;
  filterOpen: boolean;
  filter: FilterId;
  hasActiveFilter?: boolean;
  search: string;
  sections: PortfolioSectionMeta[];
  totalCount: number;
  visibleCount: number;
  copy: UiCopy['rail'];
  onToggleFilter: () => void;
  onChangeFilter: (next: FilterId) => void;
  onChangeSearch: (q: string) => void;
  onToggleMotion: () => void;
  onToggleLocale: () => void;
  onOpenCv: () => void;
  onOpenStudio: (tab: 'profile' | 'projects' | 'clients' | 'export') => void;
}

export function FloatingStudioRail({
  isCleanView,
  showStudioTools,
  motionPaused,
  filterOpen,
  filter,
  hasActiveFilter = false,
  search,
  sections,
  totalCount,
  visibleCount,
  copy,
  onToggleFilter,
  onChangeFilter,
  onChangeSearch,
  onToggleMotion,
  onToggleLocale,
  onOpenCv,
  onOpenStudio
}: FloatingStudioRailProps) {
  if (isCleanView) return null;

  return (
    <>
      <nav className="rail-mobile-fab print-hide" aria-label={copy.ariaLabel}>
        <button
          type="button"
          className="rail-fab-btn rail-fab-btn--lang"
          aria-label={copy.langAria}
          onClick={onToggleLocale}
        >
          {copy.langButton}
        </button>
        <button
          type="button"
          className="rail-fab-btn"
          aria-pressed={motionPaused}
          aria-label={motionPaused ? `${copy.play}, ${copy.playAria}` : `${copy.pause}, ${copy.pauseAria}`}
          onClick={onToggleMotion}
        >
          {motionPaused ? copy.play : copy.pause}
        </button>
        <button
          type="button"
          className={`rail-fab-btn ${hasActiveFilter ? 'is-filtered' : ''}`}
          aria-expanded={filterOpen}
          onClick={onToggleFilter}
        >
          {hasActiveFilter ? `${copy.filter} (${visibleCount})` : copy.filter}
        </button>
        <button
          type="button"
          className="rail-fab-btn rail-fab-btn--primary"
          aria-label={copy.cvAria}
          onClick={onOpenCv}
        >
          {copy.cv}
        </button>
        {showStudioTools && (
          <button
            type="button"
            className="rail-fab-btn"
            onClick={() => onOpenStudio('projects')}
          >
            {copy.studio}
          </button>
        )}
      </nav>

      {filterOpen && (
        <div className="filter-popover print-hide" role="dialog" aria-label={copy.filterBoards}>
          <div className="fp-head">
            <strong>{copy.filterBoards}</strong>
            <button type="button" className="btn btn-light fp-close" onClick={onToggleFilter}>
              {copy.close}
            </button>
          </div>

          <div className="fp-chips">
            <button
              type="button"
              className="bh-pill-btn"
              aria-pressed={filter === 'all'}
              onClick={() => onChangeFilter('all')}
            >
              {copy.all} ({totalCount})
            </button>
            {sections.map((sec) => (
              <button
                key={sec.code}
                type="button"
                className="bh-pill-btn"
                aria-pressed={filter === sec.code}
                onClick={() => onChangeFilter(sec.code)}
              >
                {sec.code} {sec.headingLine1}
              </button>
            ))}
          </div>

          <div className="studio-field">
            <label htmlFor="popover-search" className="studio-label">
              {copy.searchLabel}
            </label>
            <input
              id="popover-search"
              type="search"
              className="bh-input"
              placeholder={copy.searchPlaceholder}
              value={search}
              onChange={(e) => onChangeSearch(e.target.value)}
            />
          </div>

          <div className="fp-foot">
            <span>
              {visibleCount} / {totalCount} {copy.visibleSuffix}
            </span>
            {showStudioTools && (
              <button type="button" className="btn btn-light" onClick={() => onOpenStudio('export')}>
                {copy.exportJson}
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
