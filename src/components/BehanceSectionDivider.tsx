import type { ReactElement } from 'react';
import type { PortfolioSectionMeta } from '../data/types';
import { useInView } from '../hooks/useInView';

interface BehanceSectionDividerProps {
  section: PortfolioSectionMeta;
}

const DIGIT_BITMAPS: Record<string, string[]> = {
  '0': ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010']
};

function PixelDigit({ char, offsetX }: { char: string; offsetX: number }) {
  const rows = DIGIT_BITMAPS[char] || DIGIT_BITMAPS['0'];
  const rects: ReactElement[] = [];
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '1') {
        rects.push(
          <rect
            key={`${char}-${r}-${c}`}
            x={offsetX + c * 10.5}
            y={r * 10.5}
            width="10.7"
            height="10.7"
            fill="#1C2227"
          />
        );
      }
    }
  });
  return <>{rects}</>;
}

function RetroLcdMonitor({ code, accent }: { code: string; accent: 'cyan' | 'coral' | 'yellow' | 'violet' }) {
  const gradMap = {
    cyan: { top: '#5CE3FC', mid: '#38D1F0', bot: '#20B3D5', edge: '#158FA9' },
    coral: { top: '#FC7665', mid: '#F05846', bot: '#D94130', edge: '#AE2C1E' },
    yellow: { top: '#FDE86B', mid: '#F5D849', bot: '#E4BD2B', edge: '#BC9717' },
    violet: { top: '#8D86FF', mid: '#6C63F0', bot: '#5248D8', edge: '#3C33B0' }
  };
  const g = gradMap[accent];
  const gradId = `lcdShell-${code}`;
  const d1 = code[0] ?? '0';
  const d2 = code[1] ?? '1';

  return (
    <div className="retro-lcd-wrap" aria-label={`Section ${code}`}>
      <svg
        width="192"
        height="208"
        viewBox="0 0 192 208"
        fill="none"
        className={`retro-lcd-svg retro-lcd--${accent}`}
        role="img"
        aria-label={`Retro LCD monitor showing ${code}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="8" x2="0" y2="198" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={g.top} />
            <stop offset="48%" stopColor={g.mid} />
            <stop offset="100%" stopColor={g.bot} />
          </linearGradient>
          <linearGradient id={`lcdBezel-${code}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2C343D" />
            <stop offset="100%" stopColor="#12161B" />
          </linearGradient>
          <linearGradient id={`lcdSheen-${code}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Left edge toggle switch bump */}
        <rect x="4" y="48" width="14" height="44" rx="6" fill={g.edge} />
        <rect x="6" y="54" width="6" height="32" rx="3" fill={g.top} opacity="0.52" />

        {/* Molded outer housing */}
        <rect x="12" y="8" width="170" height="190" rx="32" fill={`url(#${gradId})`} />
        <rect x="12" y="8" width="170" height="190" rx="32" stroke={g.edge} strokeWidth="3" />
        <path d="M44 15H150" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.6" />
        <rect x="22" y="19" width="150" height="14" rx="7" fill="#FFFFFF" opacity="0.16" />

        {/* Inner dark screen bezel */}
        <rect x="26" y="25" width="142" height="126" rx="16" fill={`url(#lcdBezel-${code})`} />
        {/* Sand-beige textured LCD panel */}
        <rect x="32" y="31" width="130" height="114" rx="11" fill="#D6D1BF" />
        <rect x="32" y="31" width="130" height="114" rx="11" fill={`url(#lcdSheen-${code})`} />
        <rect x="32" y="31" width="130" height="8" rx="4" fill="#1C2227" opacity="0.14" />

        {/* Chunky dark-charcoal 8-bit bitmap digits */}
        <g className="retro-lcd-digits-g" transform="translate(39, 51)">
          <PixelDigit char={d1} offsetX={0} />
          <PixelDigit char={d2} offsetX={62} />
        </g>

        {/* Larger left matte-black knob */}
        <circle cx="52" cy="175" r="14.5" fill="#171C21" />
        <circle cx="52" cy="175" r="11.2" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.6" />
        <circle cx="47.5" cy="170.5" r="3.5" fill="#FFFFFF" opacity="0.28" />

        {/* Two smaller right matte-black buttons */}
        <circle cx="124" cy="175" r="10.2" fill="#171C21" />
        <circle cx="121" cy="172" r="2.5" fill="#FFFFFF" opacity="0.26" />
        <circle cx="150" cy="175" r="10.2" fill="#171C21" />
        <circle cx="147" cy="172" r="2.5" fill="#FFFFFF" opacity="0.26" />
      </svg>
    </div>
  );
}

export function BehanceSectionDivider({ section }: BehanceSectionDividerProps) {
  const { ref, inView } = useInView(0.15);
  const stateCls = inView ? 'is-inview' : '';

  if (section.code === '01') {
    return (
      <div ref={ref} id="section-01" className={`bh-divider bh-divider--01 ${stateCls}`}>
        <div className="bh-div-mask">
          <div className="bh-div01-grid bh-div-reveal-r">
            <div className="bh-div01-left">
              <h2 className="bh-div-word">{section.headingLine1}</h2>
              <div className="bh-stack-pill bh-stack-pill--right">
                {section.pillItems.map((item) => (
                  <span key={item}>{item} &bull;</span>
                ))}
              </div>
            </div>
            <div className="bh-div01-mid">
              <span className="bh-div-word" aria-hidden="true">
                {section.headingLine2.split(' ')[0]}
              </span>
              <span className="bh-div-word" aria-hidden="true">
                {section.headingLine2.split(' ').slice(1).join(' ')}
              </span>
            </div>
          </div>
        </div>
        <RetroLcdMonitor code={section.code} accent={section.accent} />
      </div>
    );
  }

  if (section.code === '02' || section.code === '04') {
    return (
      <div ref={ref} id={`section-${section.code}`} className={`bh-divider bh-divider--${section.code} ${stateCls}`}>
        <RetroLcdMonitor code={section.code} accent={section.accent} />
        <div className="bh-div-mask">
          <div className="bh-div02-content bh-div-reveal-l">
            <h2 className="bh-div-word">{section.headingLine1}</h2>
            <div className="bh-div02-row">
              <span className="bh-div-word" aria-hidden="true">
                {section.headingLine2}
              </span>
              <div className="bh-stack-pill bh-stack-pill--left">
                {section.pillItems.map((item) => (
                  <span key={item}>&bull; {item}</span>
                ))}
              </div>
            </div>
            {section.subRoleNote && (
              <div className="bh-sub-role-pill">
                {section.subRoleNote}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} id="section-03" className={`bh-divider bh-divider--03 ${stateCls}`}>
      <div className="bh-div-mask">
        <div className="bh-div03-content bh-div-reveal-r">
          <h2 className="bh-div-word">{section.headingLine1}</h2>
          <div className="bh-div03-row">
            <div className="bh-stack-pill bh-stack-pill--right">
              {section.pillItems.map((item) => (
                <span key={item}>{item} &bull;</span>
              ))}
            </div>
            <span className="bh-div-word" aria-hidden="true">
              {section.headingLine2}
            </span>
          </div>
        </div>
      </div>
      <RetroLcdMonitor code={section.code} accent={section.accent} />
    </div>
  );
}
