import type { PortfolioSectionMeta } from '../data/types';
import { useSmpteTimecode } from '../hooks/useSmpteTimecode';
import type { UiCopy } from '../i18n/translations';

interface FloatingChapterNavProps {
  isCleanView: boolean;
  showStudioTools: boolean;
  inlineEditMode: boolean;
  filterOpen: boolean;
  hasActiveFilter: boolean;
  sections: PortfolioSectionMeta[];
  activeId: string;
  motionPaused: boolean;
  copy: UiCopy['nav'];
  railCopy: UiCopy['rail'];
  onNavigate?: (hash: string) => void;
  onToggleFilter: () => void;
  onToggleEditMode: () => void;
  onToggleMotion: () => void;
  onToggleLocale: () => void;
  onOpenCv: () => void;
  onPrintPdf: () => void;
  onOpenStudio: (tab: 'profile' | 'projects' | 'clients' | 'export') => void;
}

export function FloatingChapterNav({
  isCleanView,
  showStudioTools,
  inlineEditMode,
  filterOpen,
  hasActiveFilter,
  sections,
  activeId,
  motionPaused,
  copy,
  railCopy,
  onNavigate,
  onToggleFilter,
  onToggleEditMode,
  onToggleMotion,
  onToggleLocale,
  onOpenCv,
  onPrintPdf,
  onOpenStudio
}: FloatingChapterNavProps) {
  const timecode = useSmpteTimecode(motionPaused);

  if (isCleanView) return null;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(hash);
  };

  return (
    <header className="studio-header print-hide">
      <div className="sh-inner">
        <div className="sh-left">
          <a
            href="#top"
            className="sh-brand"
            aria-label={`Izzul Fata, ${copy.backToTop}`}
            aria-current={activeId === 'top' ? 'location' : undefined}
            onClick={(e) => handleClick(e, '#top')}
          >
            Izzul Fata
          </a>
          <span className="sh-loc">Yogyakarta</span>
          <span className="sh-tc" data-smpte="true" aria-hidden="true">
            {timecode}
          </span>
        </div>

        <nav className="sh-nav" aria-label={copy.ariaLabel}>
          <a
            href="#index"
            className={`sh-link ${activeId === 'index' ? 'is-active' : ''}`}
            onClick={(e) => handleClick(e, '#index')}
          >
            {copy.indexLabel}
          </a>
          {sections.map((sec) => {
            const targetId = `section-${sec.code}`;
            const hash = `#${targetId}`;
            const isActive = activeId === targetId;
            const shortLabel = sec.headingLine1.replace(/\s*&\s*$/, '');
            return (
              <a
                key={sec.code}
                href={hash}
                className={`sh-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleClick(e, hash)}
              >
                {sec.code} {shortLabel}
              </a>
            );
          })}
          <a
            href="#behind-the-visuals"
            className={`sh-link ${activeId === 'behind-the-visuals' ? 'is-active' : ''}`}
            aria-current={activeId === 'behind-the-visuals' ? 'location' : undefined}
            onClick={(e) => handleClick(e, '#behind-the-visuals')}
          >
            {copy.profile}
          </a>
          <a
            href="#contact"
            className={`sh-link ${activeId === 'contact' ? 'is-active' : ''}`}
            aria-current={activeId === 'contact' ? 'location' : undefined}
            onClick={(e) => handleClick(e, '#contact')}
          >
            {copy.contact}
          </a>
        </nav>

        <div className="sh-tools rail-desktop" aria-label={railCopy.ariaLabel}>
          <button
            type="button"
            className={`sh-tool-btn rail-btn ${hasActiveFilter ? 'is-filtered' : ''}`}
            aria-expanded={filterOpen}
            aria-label={railCopy.filterAria}
            onClick={onToggleFilter}
          >
            {railCopy.filter}
          </button>
          <button
            type="button"
            className="sh-tool-btn rail-btn rail-btn--lang"
            aria-label={railCopy.langAria}
            onClick={onToggleLocale}
          >
            {railCopy.langButton}
          </button>
          <button
            type="button"
            className="sh-tool-btn rail-btn rail-btn--cv"
            aria-label={railCopy.cvAria}
            onClick={onOpenCv}
          >
            {railCopy.cv}
          </button>
          <button
            type="button"
            className="sh-tool-btn rail-btn"
            aria-label={railCopy.pdfAria}
            onClick={onPrintPdf}
          >
            {railCopy.pdf}
          </button>
          <button
            type="button"
            className="sh-tool-btn rail-btn"
            aria-pressed={motionPaused}
            aria-label={motionPaused ? railCopy.playAria : railCopy.pauseAria}
            onClick={onToggleMotion}
          >
            {motionPaused ? railCopy.play : railCopy.pause}
          </button>
          {showStudioTools && (
            <>
              <button
                type="button"
                className="sh-tool-btn rail-btn"
                aria-pressed={inlineEditMode}
                aria-label={railCopy.editAria}
                onClick={onToggleEditMode}
              >
                {railCopy.edit}
              </button>
              <button
                type="button"
                className="sh-tool-btn rail-btn rail-btn--primary"
                aria-label={railCopy.studioAria}
                onClick={() => onOpenStudio('projects')}
              >
                {railCopy.studio}
              </button>
            </>
          )}
        </div>
      </div>
      <span className="chapter-nav-progress" aria-hidden="true" />
    </header>
  );
}
