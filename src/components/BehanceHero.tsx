import { useEffect, useRef, useState } from 'react';
import type { ProfileInfo } from '../data/types';
import { useSmpteTimecode } from '../hooks/useSmpteTimecode';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';

interface BehanceHeroProps {
  profile: ProfileInfo;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['hero'];
  isCleanView: boolean;
  onOpenCv: () => void;
  onOpenKpKit: () => void;
}

const EV_MARKS = ['-2', '-1', '0', '+1', '+2'];

export function BehanceHero({
  profile,
  motionPaused,
  soundEnabled,
  copy,
  isCleanView,
  onOpenCv,
  onOpenKpKit
}: BehanceHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [switchNonce, setSwitchNonce] = useState(0);
  const [playingReel, setPlayingReel] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timecode = useSmpteTimecode(motionPaused);

  useEffect(() => {
    if (!playingReel) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = false;
    vid.play().catch(() => {
      vid.muted = true;
      vid.play().catch(() => undefined);
    });
  }, [playingReel]);

  const frames = copy.frames;
  const activeFrame = frames[activeIndex] ?? frames[0];
  const evPercent = Math.min(100, Math.max(0, ((activeFrame.evStep + 2) / 4) * 100));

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
    <section className="bh-hero bh-hero--cinema theme-dark" aria-label="Portfolio cover">
      <div className="bh-hero-plate">
        <div className="bh-pgm-viewport bh-cinema-viewport">
          {playingReel ? (
            <>
              <video
                ref={videoRef}
                src="/media/reels/master-showreel-2026.mp4"
                poster={activeFrame.src}
                controls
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

          {!playingReel && <span className="bh-cinema-scrim print-hide" aria-hidden="true" />}

          {!playingReel && switchNonce > 0 && (
            <span key={switchNonce} className="bh-pgm-cut-flash" aria-hidden="true" />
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

          {!playingReel && (
            <div className="ed-container bh-cinema-overlay">
              <div className="bh-cinema-top">
                <span className="bh-cinema-folio">{copy.folioLeft}</span>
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
              </div>

              <div className="bh-cinema-stage">
                <h1 className="bh-morph-h1">{profile.displayName}</h1>
                <p className="bh-hero-role">{profile.roleLine}</p>
              </div>

              <div className="bh-cinema-hud">
                <div className="bh-hud-meter">
                  <div className="bh-ev-meter print-hide" aria-hidden="true">
                    <div className="bh-ev-ticks">
                      {EV_MARKS.map((mark) => (
                        <span key={mark} className="bh-ev-mark">
                          <span className="bh-ev-tick" />
                          <span>{mark}</span>
                        </span>
                      ))}
                      <span className="bh-ev-needle" style={{ left: `${evPercent}%` }} />
                    </div>
                  </div>

                  <p className="bh-hud-exif">{activeFrame.exif}</p>

                  <a href={activeFrame.href} className="bh-sillage-tag">
                    <span className="bh-tag-num">{activeFrame.code}</span>
                    <span className="bh-tag-text">
                      <strong>{activeFrame.title}</strong>
                      <span className="bh-tag-sub">{activeFrame.caption}</span>
                    </span>
                  </a>

                  <div
                    className="bh-frame-ruler print-hide"
                    role="group"
                    aria-label={copy.switcherAria}
                  >
                    {frames.map((frame, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={frame.id}
                          type="button"
                          className={`bh-ruler-key ${isActive ? 'is-active' : ''}`}
                          aria-pressed={isActive}
                          aria-label={`${frame.code} ${frame.title}`}
                          onClick={() => handleSelectFrame(idx)}
                        >
                          {frame.code}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bh-hud-editorial">
                  <p className="bh-hud-tagline">{copy.tagline}</p>
                  <p className="bh-statement-copy">{copy.statement}</p>
                  <div className="bh-statement-actions print-hide">
                    <button
                      type="button"
                      className="bh-stmt-btn bh-stmt-btn--primary"
                      aria-pressed={playingReel}
                      onClick={handleToggleReel}
                    >
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                        <polygon points="2 1 11 6 2 11 2 1" />
                      </svg>
                      <span className="bh-reel-lbl-full">{playingReel ? copy.pauseReel : copy.playReel}</span>
                      <span className="bh-reel-lbl-short">{playingReel ? copy.pauseReel : copy.playReelShort}</span>
                    </button>
                    <a href="#selected-work" className="bh-stmt-link">
                      {copy.seeWork}
                    </a>
                    {!isCleanView && (
                      <>
                        <button type="button" className="bh-stmt-link-btn" onClick={onOpenKpKit}>
                          {copy.kpKitCta}
                        </button>
                        <button type="button" className="bh-stmt-link-btn" onClick={onOpenCv}>
                          {copy.cvCta}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
