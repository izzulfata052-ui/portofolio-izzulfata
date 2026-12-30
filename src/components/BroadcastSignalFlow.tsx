import { useState } from 'react';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

interface BroadcastSignalFlowProps {
  mode?: 'compact' | 'full';
  soundEnabled: boolean;
  copy: UiCopy['signalFlow'];
}

const NODE_COORDS = [
  { x: 18, y: 38, w: 162, h: 86 },
  { x: 208, y: 38, w: 162, h: 86 },
  { x: 398, y: 38, w: 162, h: 86 },
  { x: 588, y: 38, w: 162, h: 86 },
  { x: 778, y: 38, w: 164, h: 86 }
];

const BUS_COLORS: Record<'pgm' | 'audio' | 'ip', string> = {
  pgm: 'var(--accent-crimson)',
  audio: 'var(--accent-amber)',
  ip: 'var(--accent-steel)'
};

export function BroadcastSignalFlow({
  mode = 'full',
  soundEnabled,
  copy
}: BroadcastSignalFlowProps) {
  const [activeIdx, setActiveIdx] = useState(1);
  const stages = copy.stages;
  const activeStage = stages[activeIdx] ?? stages[0];

  const handleSelect = (idx: number) => {
    playRelayClick(soundEnabled);
    setActiveIdx(idx);
  };

  const getSegmentStroke = (idx: number): string => {
    if (idx === activeIdx || idx + 1 === activeIdx) {
      return BUS_COLORS[activeStage.bus];
    }
    return 'var(--border-dark-strong)';
  };

  const HeadingTag = mode === 'full' ? 'h2' : 'h4';

  return (
    <div className={`sf-bay theme-dark sf-bay--${mode}`}>
      <div className="sf-head">
        <div className="sf-head-copy">
          <HeadingTag className="sf-heading">{copy.heading}</HeadingTag>
          {mode === 'full' && <p className="sf-sub">{copy.sub}</p>}
        </div>
        <div className="sf-legend" aria-hidden="true">
          <span className="sf-legend-item">
            <span className="sf-swatch sf-swatch--pgm" />
            {copy.legendPgm}
          </span>
          <span className="sf-legend-item">
            <span className="sf-swatch sf-swatch--audio" />
            {copy.legendAudio}
          </span>
          <span className="sf-legend-item">
            <span className="sf-swatch sf-swatch--ip" />
            {copy.legendIp}
          </span>
        </div>
      </div>

      <div className="sf-svg-wrap">
        <svg
          viewBox="0 0 960 162"
          className="sf-svg"
          role="img"
          aria-label={copy.svgAria}
        >
          <rect x="1" y="1" width="958" height="160" fill="var(--screening-bg)" stroke="var(--border-dark)" strokeWidth="1" />

          {/* Lower return reference bus for audio & IP telemetry */}
          <line x1="99" y1="124" x2="99" y2="144" stroke="var(--accent-amber)" strokeOpacity="0.5" strokeWidth="1.2" />
          <line x1="669" y1="124" x2="669" y2="144" stroke="var(--accent-amber)" strokeOpacity="0.6" strokeWidth="1.2" />
          <line x1="99" y1="144" x2="669" y2="144" stroke="var(--accent-amber)" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="5 4" />
          <line x1="289" y1="16" x2="860" y2="16" stroke="var(--accent-steel)" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="289" y1="16" x2="289" y2="38" stroke="var(--accent-steel)" strokeOpacity="0.55" strokeWidth="1.2" />
          <line x1="860" y1="16" x2="860" y2="38" stroke="var(--accent-steel)" strokeOpacity="0.55" strokeWidth="1.2" />

          {/* Main directional interconnects */}
          {[0, 1, 2, 3].map((segIdx) => {
            const left = NODE_COORDS[segIdx];
            const right = NODE_COORDS[segIdx + 1];
            const x1 = left.x + left.w;
            const x2 = right.x - 5;
            const y = 81;
            const stroke = getSegmentStroke(segIdx);
            const active = segIdx === activeIdx || segIdx + 1 === activeIdx;
            return (
              <g key={segIdx}>
                <line
                  x1={x1}
                  y1={y}
                  x2={x2}
                  y2={y}
                  stroke={stroke}
                  strokeWidth={active ? '2.2' : '1.4'}
                />
                <polygon
                  points={`${x2 + 5},${y} ${x2 - 2},${y - 4} ${x2 - 2},${y + 4}`}
                  fill={stroke}
                />
              </g>
            );
          })}

          {/* 5 Verified Signal Nodes */}
          {stages.map((stage, idx) => {
            const box = NODE_COORDS[idx];
            if (!box) return null;
            const isActive = idx === activeIdx;
            const accent = BUS_COLORS[stage.bus];
            return (
              <g
                key={stage.code}
                role="button"
                tabIndex={-1}
                style={{ cursor: 'pointer' }}
                onClick={() => handleSelect(idx)}
              >
                <rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  fill={isActive ? 'var(--surface-panel-2)' : 'var(--surface-panel)'}
                  stroke={isActive ? 'var(--ink-on-dark)' : 'var(--border-dark)'}
                  strokeWidth={isActive ? '1.8' : '1'}
                />
                <rect x={box.x} y={box.y} width={box.w} height="4" fill={isActive ? accent : 'var(--border-dark)'} />
                <text
                  x={box.x + 12}
                  y={box.y + 24}
                  fill={isActive ? 'var(--accent-crimson-text)' : 'var(--ink-on-dark-sec)'}
                  fontFamily="var(--font-mono)"
                  fontSize="11"
                  fontWeight="600"
                >
                  {stage.code}
                </text>
                <text
                  x={box.x + 12}
                  y={box.y + 49}
                  fill="var(--ink-on-dark)"
                  fontFamily="var(--font-display)"
                  fontSize="13.5"
                  fontWeight="700"
                >
                  {stage.svgLine1}
                </text>
                <text
                  x={box.x + 12}
                  y={box.y + 68}
                  fill={isActive ? 'var(--ink-on-dark)' : 'var(--ink-on-dark-sec)'}
                  fontFamily="var(--font-body)"
                  fontSize="11.5"
                >
                  {stage.svgLine2}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="sf-tabs" role="tablist" aria-label={copy.tablistAria}>
        {stages.map((stage, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={stage.code}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`sf-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => handleSelect(idx)}
            >
              <span className="sf-tab-code">{stage.code}</span>
              <span className="sf-tab-label">{stage.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="sf-detail" role="tabpanel" aria-live="polite">
        <div className="sf-detail-title-row">
          <span className="sf-detail-code">{activeStage.code}</span>
          <strong className="sf-detail-title">{activeStage.title}</strong>
        </div>
        <dl className="sf-detail-grid">
          <div className="sf-detail-cell">
            <dt>{copy.stationsLabel}</dt>
            <dd>{activeStage.stations}</dd>
          </div>
          <div className="sf-detail-cell">
            <dt>{copy.protocolLabel}</dt>
            <dd>{activeStage.protocol}</dd>
          </div>
          <div className="sf-detail-cell">
            <dt>{copy.dutyLabel}</dt>
            <dd>{activeStage.responsibility}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
