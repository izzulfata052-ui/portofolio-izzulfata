import type { PortfolioSectionMeta } from '../data/types';
import { useSmpteTimecode } from '../hooks/useSmpteTimecode';
import type { UiCopy } from '../i18n/translations';

interface FloatingChapterNavProps {
  isCleanView: boolean;
  sections: PortfolioSectionMeta[];
  activeId: string;
  visible: boolean;
  motionPaused: boolean;
  copy: UiCopy['nav'];
  onNavigate?: (hash: string) => void;
}

export function FloatingChapterNav({
  isCleanView,
  sections,
  activeId,
  visible,
  motionPaused,
  copy,
  onNavigate
}: FloatingChapterNavProps) {
  const timecode = useSmpteTimecode(motionPaused);

  if (isCleanView) return null;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(hash);
  };

  let chapterTag = copy.coverLabel;
  if (activeId === 'behind-the-visuals') {
    chapterTag = copy.profileTelemetry;
  } else if (activeId === 'contact') {
    chapterTag = copy.endSlateTelemetry;
  } else if (activeId.startsWith('section-')) {
    const code = activeId.replace('section-', '');
    const found = sections.find((s) => s.code === code);
    if (found) {
      chapterTag = `CH ${code} // ${found.headingLine1.replace(/\s*&\s*$/, '').toUpperCase()}`;
    }
  }

  return (
    <nav
      className={`chapter-nav print-hide ${visible ? 'is-visible' : ''}`}
      aria-label={copy.ariaLabel}
    >
      <div className="chapter-nav-inner">
        <a
          href="#top"
          className="chapter-nav-link chapter-nav-mono"
          aria-label={copy.backToTop}
          aria-current={activeId === 'top' ? 'location' : undefined}
          onClick={(e) => handleClick(e, '#top')}
        >
          IF
        </a>

        <span className="chapter-nav-telemetry" aria-hidden="true">
          <span className={`hero-rec-dot ${motionPaused ? 'is-hold' : ''}`} />
          <span className="chapter-nav-tc">{timecode}</span>
          <span className="chapter-nav-ch">{chapterTag}</span>
        </span>

        <a
          href="#behind-the-visuals"
          className={`chapter-nav-link ${activeId === 'behind-the-visuals' ? 'is-active' : ''}`}
          aria-current={activeId === 'behind-the-visuals' ? 'location' : undefined}
          onClick={(e) => handleClick(e, '#behind-the-visuals')}
        >
          {copy.profile}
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
              className={`chapter-nav-link chapter-nav-code ${isActive ? 'is-active' : ''}`}
              aria-label={`${sec.code} ${shortLabel}`}
              aria-current={isActive ? 'location' : undefined}
              onClick={(e) => handleClick(e, hash)}
            >
              <span>{sec.code}</span>
              <span className="chapter-nav-title">{shortLabel}</span>
            </a>
          );
        })}

        <a
          href="#contact"
          className={`chapter-nav-link ${activeId === 'contact' ? 'is-active' : ''}`}
          aria-current={activeId === 'contact' ? 'location' : undefined}
          onClick={(e) => handleClick(e, '#contact')}
        >
          {copy.contact}
        </a>
      </div>
      <span className="chapter-nav-progress" aria-hidden="true" />
    </nav>
  );
}
