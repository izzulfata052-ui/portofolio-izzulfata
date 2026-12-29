import { lazy, Suspense, useState } from 'react';
import type { ProfileInfo } from '../data/types';
import { useSmpteTimecode } from '../hooks/useSmpteTimecode';
import type { UiCopy } from '../i18n/translations';

const ThreeHeroAccent = lazy(() => import('./three/ThreeHeroAccent'));

interface BehanceHeroProps {
  profile: ProfileInfo;
  motionPaused: boolean;
  copy: UiCopy['hero'];
  isCleanView: boolean;
  onOpenCv: () => void;
}

export function BehanceHero({
  profile,
  motionPaused,
  copy,
  isCleanView,
  onOpenCv
}: BehanceHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [switchNonce, setSwitchNonce] = useState(0);
  const timecode = useSmpteTimecode(motionPaused);

  const frames = copy.frames;
  const activeFrame = frames[activeIndex] ?? frames[0];

  const handleSelectFrame = (idx: number) => {
    setActiveIndex(idx);
    setSwitchNonce((n) => n + 1);
  };

  return (
    <section className="bh-hero" aria-label="Portfolio cover">
      <div className="hero-telemetry-bar print-hide">
        <span className="hero-rec-badge">
          <span className={`hero-rec-dot ${motionPaused ? 'is-hold' : ''}`} aria-hidden="true" />
          <span>{motionPaused ? copy.holdLabel : copy.recLabel}</span>
        </span>
        <span className="hero-tc-readout" data-smpte="true">
          {timecode}
        </span>
        <span className="hero-loc-readout">
          YOGYAKARTA // 25FPS // PGM {activeFrame.code}
        </span>
      </div>

      <header className="bh-hero-masthead">
        <div className="bh-hero-title-group">
          <h1 className="bh-morph-h1">
            <span>{profile.displayName}</span>
          </h1>
          <p className="bh-hero-role">{profile.roleLine}</p>
        </div>

        <div className="bh-odometer" aria-label={`Year ${profile.year}`}>
          <span>202</span>
          <span className="odo-window" aria-hidden="true">
            <span className="odo-strip">
              <span>4</span>
              <span>5</span>
              <span>6</span>
            </span>
          </span>
        </div>
      </header>

      <div className="bh-hero-stage">
        <Suspense fallback={null}>
          <ThreeHeroAccent variant="hero" paused={motionPaused} />
        </Suspense>

        <div className="bh-pgm-monitor">
          <div className="bh-pgm-viewport">
            <img
              key={activeFrame.id}
              src={activeFrame.src}
              alt={activeFrame.alt}
              width={1280}
              height={720}
              fetchPriority="high"
              className="bh-pgm-img"
            />
            {switchNonce > 0 && (
              <span key={switchNonce} className="bh-pgm-cut-flash" aria-hidden="true" />
            )}
            <div className="bh-pgm-scrim" aria-hidden="true" />

            <span className="bh-vf-corner bh-vf-corner--tl" aria-hidden="true" />
            <span className="bh-vf-corner bh-vf-corner--tr" aria-hidden="true" />
            <span className="bh-vf-corner bh-vf-corner--bl" aria-hidden="true" />
            <span className="bh-vf-corner bh-vf-corner--br" aria-hidden="true" />

            <div className="bh-pgm-overlay">
              <div className="bh-pgm-meta">
                <span className="bh-pgm-tag">
                  PGM {activeFrame.code} // {activeFrame.tag}
                </span>
                <strong className="bh-pgm-title">{activeFrame.title}</strong>
                <span className="bh-pgm-caption">{activeFrame.caption}</span>
              </div>
              <a href={activeFrame.href} className="bh-pgm-link print-hide">
                <span>{copy.inspectCase}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>

          <div className="bh-hero-thumbs" role="group" aria-label={copy.switcherAria}>
            {frames.map((frame, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={frame.id}
                  type="button"
                  className={`bh-hero-thumb ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => handleSelectFrame(idx)}
                >
                  <span className="bh-hero-thumb-media">
                    <img
                      src={frame.src}
                      alt=""
                      width={320}
                      height={180}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  </span>
                  <span className="bh-hero-thumb-meta">
                    <span className="bh-hero-thumb-code">
                      {frame.code} // {frame.tag}
                    </span>
                    <span className="bh-hero-thumb-label">{frame.title}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bh-hero-actions">
        <div className="bh-hero-cta-row">
          <a href="#section-01" className="btn btn-cobalt print-hide">
            <span>{copy.primaryCta}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
          {!isCleanView && (
            <button type="button" className="btn btn-ghost-dark print-hide" onClick={onOpenCv}>
              {copy.cvCta}
            </button>
          )}
        </div>

        <span className="bh-hero-avail">
          <span className="bh-avail-dot" aria-hidden="true" />
          <span>{copy.availabilityShort}</span>
        </span>
      </div>
    </section>
  );
}
