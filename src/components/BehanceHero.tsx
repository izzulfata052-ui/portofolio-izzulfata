import { lazy, Suspense, useState } from 'react';
import type { ProfileInfo } from '../data/types';
import { useSmpteTimecode } from '../hooks/useSmpteTimecode';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

const ThreeHeroAccent = lazy(() => import('./three/ThreeHeroAccent'));

interface BehanceHeroProps {
  profile: ProfileInfo;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['hero'];
  isCleanView: boolean;
  onOpenCv: () => void;
}

export function BehanceHero({
  profile,
  motionPaused,
  soundEnabled,
  copy,
  isCleanView,
  onOpenCv
}: BehanceHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [switchNonce, setSwitchNonce] = useState(0);
  const [playingReel, setPlayingReel] = useState(false);
  const timecode = useSmpteTimecode(motionPaused);

  const frames = copy.frames;
  const activeFrame = frames[activeIndex] ?? frames[0];

  const handleSelectFrame = (idx: number) => {
    playRelayClick(soundEnabled);
    setPlayingReel(false);
    setActiveIndex(idx);
    setSwitchNonce((n) => n + 1);
  };

  const handleToggleReel = () => {
    playRelayClick(soundEnabled);
    setPlayingReel((prev) => !prev);
  };

  return (
    <section className="bh-hero" aria-label="Portfolio cover">
      <div className="ed-container bh-hero-inner">
        <header className="bh-hero-masthead">
          <div className="bh-hero-title-group">
            <h1 className="bh-morph-h1">{profile.displayName}</h1>
            <p className="bh-hero-role">{profile.roleLine}</p>
          </div>

          <div className="bh-hero-year-col">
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
            <span className="hero-tc-readout print-hide" data-smpte="true">
              {timecode}
            </span>
          </div>
        </header>

        <div className="bh-hero-stage">
          <Suspense fallback={null}>
            <ThreeHeroAccent variant="hero" paused={motionPaused} />
          </Suspense>

          <div className="bh-pgm-monitor">
            <div className="bh-pgm-stage-wrap">
              <div className="bh-pgm-viewport">
                {playingReel ? (
                  <>
                    <video
                      src="/media/reels/master-showreel-2026.mp4"
                      poster={activeFrame.src}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="bh-pgm-video print-hide"
                    />
                    <img
                      src={activeFrame.src}
                      alt={activeFrame.alt}
                      width={1280}
                      height={720}
                      className="bh-pgm-img print-only-art"
                    />
                  </>
                ) : (
                  <img
                    key={activeFrame.id}
                    src={activeFrame.src}
                    alt={activeFrame.alt}
                    width={1280}
                    height={720}
                    fetchPriority="high"
                    className="bh-pgm-img"
                  />
                )}
                {!playingReel && switchNonce > 0 && (
                  <span key={switchNonce} className="bh-pgm-cut-flash" aria-hidden="true" />
                )}
                {!playingReel && <div className="bh-pgm-scrim" aria-hidden="true" />}
              </div>

              {!playingReel && (
                <div className="bh-pgm-overlay">
                  <div className="bh-pgm-meta">
                    <strong className="bh-pgm-title">
                      <span className="bh-pgm-num">{activeFrame.code}</span>
                      <span>{activeFrame.title}</span>
                    </strong>
                    <span className="bh-pgm-caption">{activeFrame.caption}</span>
                  </div>
                  <div className="bh-pgm-controls print-hide">
                    <button
                      type="button"
                      className="bh-reel-toggle"
                      aria-pressed={playingReel}
                      onClick={handleToggleReel}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                        <polygon points="2 1 11 6 2 11 2 1" />
                      </svg>
                      <span>{copy.playReel}</span>
                    </button>
                    <a href={activeFrame.href} className="bh-pgm-link">
                      {copy.inspectCase}
                    </a>
                  </div>
                </div>
              )}
              {playingReel && (
                <button
                  type="button"
                  className="bh-reel-stop print-hide"
                  onClick={handleToggleReel}
                >
                  {copy.pauseReel}
                </button>
              )}
            </div>

            <div className="bh-hero-thumbs" role="group" aria-label={copy.switcherAria}>
              {frames.map((frame, idx) => {
                const isActive = !playingReel && idx === activeIndex;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    className={`bh-hero-thumb bh-bus-key ${isActive ? 'is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => handleSelectFrame(idx)}
                  >
                    <span className="bh-bus-led" aria-hidden="true" />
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
                        {frame.code} {frame.tag}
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
            <a href="#index" className="btn btn-paper-ink print-hide">
              {copy.primaryCta}
            </a>
            {!isCleanView && (
              <button type="button" className="btn btn-ghost-dark print-hide" onClick={onOpenCv}>
                {copy.cvCta}
              </button>
            )}
          </div>

          <span className="bh-hero-avail">{copy.availabilityShort}</span>
        </div>
      </div>
    </section>
  );
}
