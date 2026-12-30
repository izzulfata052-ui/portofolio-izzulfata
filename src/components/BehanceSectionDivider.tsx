import type { PortfolioSectionMeta } from '../data/types';
import { useInView } from '../hooks/useInView';

interface BehanceSectionDividerProps {
  section: PortfolioSectionMeta;
}

export function BehanceSectionDivider({ section }: BehanceSectionDividerProps) {
  const { ref, inView } = useInView(0.12);
  const stateCls = inView ? 'is-inview' : '';

  return (
    <header
      ref={ref}
      id={`section-${section.code}`}
      className={`bh-divider bh-divider--${section.code} ${stateCls}`}
    >
      <div className="bh-div-folio" aria-hidden="true">
        <span>{section.code} / 04</span>
      </div>

      <div className="bh-div-left">
        <span className="bh-div-num" aria-hidden="true">
          {section.code}
        </span>
        <h2 className="bh-div-word">
          <span>{section.headingLine1}</span>{' '}
          <span>{section.headingLine2}</span>
        </h2>
      </div>

      <div className="bh-div-right">
        <p className="bh-div-disciplines">
          {section.pillItems.join(' \\ ')}
        </p>
        {section.subRoleNote && (
          <p className="bh-div-note">{section.subRoleNote}</p>
        )}
      </div>
    </header>
  );
}
