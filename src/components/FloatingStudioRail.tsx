import type { FilterId, PortfolioSectionMeta } from '../data/types';
import type { UiCopy } from '../i18n/translations';

interface FloatingStudioRailProps {
  isCleanView: boolean;
  showStudioTools: boolean;
  inlineEditMode: boolean;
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
  onToggleEditMode: () => void;
  onToggleMotion: () => void;
  onToggleLocale: () => void;
  onOpenCv: () => void;
  onPrintPdf: () => void;
  onOpenStudio: (tab: 'profile' | 'projects' | 'clients' | 'export') => void;
}

export function FloatingStudioRail({
  isCleanView,
  showStudioTools,
  inlineEditMode,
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
  onToggleEditMode,
  onToggleMotion,
  onToggleLocale,
  onOpenCv,
  onPrintPdf,
  onOpenStudio
}: FloatingStudioRailProps) {
  if (isCleanView) return null;

  return (
    <>
      <aside className="rail-desktop print-hide" aria-label={copy.ariaLabel}>
        {showStudioTools && (
          <div className="rail-node">
            <button
              type="button"
              className="rail-btn rail-btn--primary"
              aria-label={copy.studioAria}
              onClick={() => onOpenStudio('projects')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
            <span className="rail-label">{copy.studio}</span>
          </div>
        )}

        <div className="rail-node">
          <button
            type="button"
            className={`rail-btn ${hasActiveFilter ? 'is-filtered' : ''}`}
            aria-expanded={filterOpen}
            aria-label={copy.filterAria}
            onClick={onToggleFilter}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
          </button>
          <span className="rail-label">{copy.filter}</span>
        </div>

        {showStudioTools && (
          <div className="rail-node">
            <button
              type="button"
              className="rail-btn"
              aria-pressed={inlineEditMode}
              aria-label={copy.editAria}
              onClick={onToggleEditMode}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </button>
            <span className="rail-label">{copy.edit}</span>
          </div>
        )}

        <div className="rail-node">
          <button
            type="button"
            className="rail-btn"
            aria-pressed={motionPaused}
            aria-label={motionPaused ? copy.playAria : copy.pauseAria}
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
          <span className="rail-label">{motionPaused ? copy.play : copy.pause}</span>
        </div>

        <div className="rail-node">
          <button
            type="button"
            className="rail-btn rail-btn--lang"
            aria-label={copy.langAria}
            onClick={onToggleLocale}
          >
            {copy.langButton}
          </button>
          <span className="rail-label">{copy.langCaption}</span>
        </div>

        <div className="rail-node">
          <button
            type="button"
            className="rail-btn rail-btn--cv"
            aria-label={copy.cvAria}
            onClick={onOpenCv}
          >
            {copy.cv}
          </button>
          <span className="rail-label">{copy.cv}</span>
        </div>

        <div className="rail-node">
          <button
            type="button"
            className="rail-btn"
            aria-label={copy.pdfAria}
            onClick={onPrintPdf}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
          </button>
          <span className="rail-label">{copy.pdf}</span>
        </div>
      </aside>

      <div className="rail-mobile-fab print-hide">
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
      </div>

      {filterOpen && (
        <div className="filter-popover print-hide" role="dialog" aria-label={copy.filterBoards}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: 'var(--text-sm)' }}>{copy.filterBoards}</strong>
            <button type="button" className="btn btn-light" onClick={onToggleFilter}>
              {copy.close}
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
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
                {sec.code} &bull; {sec.headingLine1}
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

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 'var(--text-xs)', color: 'var(--ink-secondary)' }}>
            <span>{visibleCount} / {totalCount} {copy.visibleSuffix}</span>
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
