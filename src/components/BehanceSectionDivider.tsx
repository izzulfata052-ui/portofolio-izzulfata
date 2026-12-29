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

function PixelDigit({ char, offsetX, color }: { char: string; offsetX: number; color: string }) {
  const rows = DIGIT_BITMAPS[char] || DIGIT_BITMAPS['0'];
  const rects: ReactElement[] = [];
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '1') {
        rects.push(
          <rect
            key={`${char}-${r}-${c}`}
            x={offsetX + c * 10}
            y={r * 10}
            width="8.6"
            height="8.6"
            rx="1.5"
            fill={color}
          />
        );
      }
    }
  });
  return <>{rects}</>;
}

const MONITOR_SPECS: Record<
  string,
  { color: string; spec: string; tallyLabel: string }
> = {
  '01': { color: '#E03A3E', spec: 'CH 01 // 1080p60', tallyLabel: 'PGM' },
  '02': { color: '#E5A93B', spec: 'CH 02 // 25FPS', tallyLabel: 'MTN' },
  '03': { color: '#EAE4D7', spec: 'CH 03 // 35MM', tallyLabel: 'STG' },
  '04': { color: '#56C2F0', spec: 'CH 04 // WEBGL', tallyLabel: 'LAB' }
};

function BroadcastFieldMonitor({ code }: { code: string }) {
  const info = MONITOR_SPECS[code] ?? MONITOR_SPECS['01'];
  const d1 = code[0] ?? '0';
  const d2 = code[1] ?? '1';

  return (
    <div className="retro-lcd-wrap field-monitor-wrap" aria-label={`Section ${code}`}>
      <svg
        width="206"
        height="168"
        viewBox="0 0 206 168"
        fill="none"
        className="retro-lcd-svg field-monitor-svg"
        role="img"
        aria-label={`Broadcast field monitor showing ${code}`}
      >
        <defs>
          <linearGradient id={`fmShell-${code}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A202D" />
            <stop offset="100%" stopColor="#0E1118" />
          </linearGradient>
        </defs>

        {/* Machined dark anodized aluminum chassis */}
        <rect
          x="6"
          y="8"
          width="194"
          height="152"
          rx="14"
          fill={`url(#fmShell-${code})`}
          stroke="#2E3648"
          strokeWidth="2"
        />

        {/* Corner hex screws */}
        {[
          [18, 20],
          [188, 20],
          [18, 148],
          [188, 148]
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="3.4" fill="#0B0E14" stroke="#3B455C" strokeWidth="1" />
            <line x1={cx - 1.8} y1={cy} x2={cx + 1.8} y2={cy} stroke="#505C78" strokeWidth="1" />
          </g>
        ))}

        {/* Top tally LED strip */}
        <rect x="68" y="16" width="70" height="5" rx="2.5" fill={info.color} />

        {/* Recessed OLED panel */}
        <rect
          x="22"
          y="30"
          width="162"
          height="94"
          rx="7"
          fill="#07090D"
          stroke="#262F42"
          strokeWidth="1.5"
        />

        {/* Subtle viewfinder corner hairlines */}
        <path d="M30 44V38H36M170 38H176V44M30 110V116H36M170 116H176V110" stroke="#3D465A" strokeWidth="1.2" />

        {/* OLED bitmap channel digits */}
        <g transform="translate(50, 42)">
          <PixelDigit char={d1} offsetX={0} color={info.color} />
          <PixelDigit char={d2} offsetX={58} color={info.color} />
        </g>

        {/* Bottom engraved technical strip & rotary control */}
        <circle cx="32" cy="140" r="4" fill={info.color} />
        <text
          x="44"
          y="144"
          fill="#A8B0BF"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.8"
        >
          {info.spec}
        </text>
        <text
          x="174"
          y="144"
          textAnchor="end"
          fill={info.color}
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          fontWeight="700"
          letterSpacing="0.8"
        >
          {info.tallyLabel}
        </text>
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
        <BroadcastFieldMonitor code={section.code} />
      </div>
    );
  }

  if (section.code === '02' || section.code === '04') {
    return (
      <div ref={ref} id={`section-${section.code}`} className={`bh-divider bh-divider--${section.code} ${stateCls}`}>
        <BroadcastFieldMonitor code={section.code} />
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
      <BroadcastFieldMonitor code={section.code} />
    </div>
  );
}
