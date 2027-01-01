import { useState } from 'react';
import type { FilterId } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

interface DisciplineSpotlightProps {
  soundEnabled: boolean;
  copy: UiCopy['spotlight'];
  onFilterDiscipline: (section: FilterId) => void;
}

export function DisciplineSpotlight({
  soundEnabled,
  copy,
  onFilterDiscipline
}: DisciplineSpotlightProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const items = copy.items;
  const active = items[activeIdx] ?? items[0];

  if (!active) return null;

  return (
    <section
      id="disciplines"
      className="ds-section print-hide"
      aria-labelledby="disciplines-heading"
    >
      <div className="ds-grid">
        <div className="ds-left">
          <div className="ds-rail" aria-hidden="true">
            <span className="ds-rail-label">{copy.railLabel}</span>
          </div>

          <div className="ds-selector-wrap">
            <h2 id="disciplines-heading" className="ds-heading">
              {copy.heading}
            </h2>

            <div
              className="ds-list"
              role="tablist"
              aria-orientation="vertical"
              aria-label={copy.tablistAria}
            >
              {items.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ds-btn ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setActiveIdx(idx);
                    }}
                  >
                    <span className="ds-btn-code">{item.code}</span>
                    <span className="ds-btn-title">{item.title}</span>
                    <span className="ds-btn-arrow" aria-hidden="true">&rarr;</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="ds-right theme-dark" role="tabpanel" aria-live="polite">
          <div className="ds-expand-stage" role="group" aria-label={copy.tablistAria}>
            {items.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.code}
                  type="button"
                  className={`ds-slice ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  aria-label={`${item.code} ${item.title}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setActiveIdx(idx);
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={960}
                    height={600}
                    loading="eager"
                    className={isActive ? 'ds-img' : 'ds-slice-img'}
                  />
                  <span className="ds-slice-scrim" aria-hidden="true" />
                  <span className="ds-slice-rail" aria-hidden="true">
                    {item.code} &middot; {item.title}
                  </span>
                  {isActive && <span className="ds-frame-tag">{item.formatTag}</span>}
                </button>
              );
            })}
          </div>

          <div className="ds-caption-bar">
            <div className="ds-meta">
              <strong className="ds-meta-credits">{active.credits}</strong>
              <p className="ds-meta-summary">{active.summary}</p>
            </div>
            <div className="ds-actions">
              <a href={active.href} className="btn btn-paper-ink ds-cta">
                {copy.exploreCta}
              </a>
              <button
                type="button"
                className="btn btn-ghost-dark ds-cta"
                onClick={() => {
                  playRelayClick(soundEnabled);
                  onFilterDiscipline(active.sectionCode);
                  document.getElementById('selected-work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                {copy.filterCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
