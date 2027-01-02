import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { ProfileInfo } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';
import type { TheaterVideoRequest } from './VideoTheaterModal';

interface BehanceHeroProps {
  profile: ProfileInfo;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['hero'];
  theaterLabel: string;
  onOpenTheater?: (video: TheaterVideoRequest) => void;
}

const SLIDE_INTERVAL_MS = 5200;

export function BehanceHero({
  profile,
  motionPaused,
  soundEnabled,
  copy,
  theaterLabel,
  onOpenTheater
}: BehanceHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingReel, setPlayingReel] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const frames = copy.frames;
  const activeFrame = frames[activeIndex] ?? frames[0];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (playingReel || motionPaused || reducedMotion || frames.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % frames.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [playingReel, motionPaused, reducedMotion, frames.length]);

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

  const handleToggleReel = () => {
    playRelayClick(soundEnabled);
    setPlayingReel((prev) => !prev);
  };

  return (
    <section className="bh-hero bh-hero--cinema theme-dark" aria-label="Portfolio cover">
      <div className="bh-hero-plate">
        <div className="bh-pgm-viewport bh-cinema-viewport">
          {playingReel && (
            <div className="bh-reel-toolbar print-hide">
              {onOpenTheater && (
                <button
                  type="button"
                  className="bh-reel-stop bh-reel-theater"
                  data-theater-trigger="hero"
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setPlayingReel(false);
                    onOpenTheater({
                      title: 'Master Showreel 2026',
                      subtitle: profile.displayName,
                      duration: '0:45',
                      videoSrc: '/media/reels/master-showreel-2026.mp4',
                      poster: activeFrame.src
                    });
                  }}
                >
                  {theaterLabel}
                </button>
              )}
              <button
                type="button"
                className="bh-reel-stop"
                onClick={handleToggleReel}
              >
                {copy.pauseReel}
              </button>
            </div>
          )}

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
            <div className="bh-hero-slides" aria-live="off">
              {frames.map((frame, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <img
                    key={frame.id}
                    src={frame.src}
                    alt={isActive ? frame.alt : ''}
                    aria-hidden={!isActive}
                    width={1280}
                    height={720}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    className={`bh-pgm-img bh-hero-slide ${isActive ? 'is-active' : ''}`}
                  />
                );
              })}
              {!playingReel && !motionPaused && !reducedMotion && frames.length > 1 && (
                <span key={activeIndex} className="bh-hero-progress" aria-hidden="true" />
              )}
            </div>
          )}

          {!playingReel && <span className="bh-cinema-scrim print-hide" aria-hidden="true" />}

          {!playingReel && (
            <div className="ed-container bh-cinema-overlay">
              <div className="bh-cinema-top">
                <span className="bh-cinema-folio">{copy.folioLeft}</span>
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
              </div>

              <div className="bh-cinema-stage">
                <div
                  className={`bh-portfolio-kinetic ${motionPaused || reducedMotion ? 'is-paused' : ''}`}
                  aria-label="Portfolio"
                >
                  <span className="bh-pf-seg" aria-hidden="true">P</span>
                  <span className="bh-pf-o bh-pf-o--first" aria-hidden="true" />
                  <span className="bh-pf-seg" aria-hidden="true">rtf</span>
                  <span className="bh-pf-o bh-pf-o--second" aria-hidden="true" />
                  <span className="bh-pf-seg" aria-hidden="true">li</span>
                  <span className="bh-pf-o bh-pf-o--third" aria-hidden="true" />
                </div>

                <div className="bh-hero-identity">
                  <h1 className="bh-morph-h1" aria-label={profile.displayName}>
                    {Array.from(profile.displayName).map((ch, idx) => (
                      <span key={`${ch}-${idx}`} className="bh-char-clip" aria-hidden="true">
                        <span
                          className="bh-char"
                          style={{ '--char-i': idx } as CSSProperties}
                        >
                          {ch === ' ' ? '\u00A0' : ch}
                        </span>
                      </span>
                    ))}
                  </h1>
                  <span className="bh-hero-id-sep" aria-hidden="true" />
                  <p className="bh-hero-role">{profile.roleLine}</p>
                </div>
              </div>

              <div className="bh-cinema-hud bh-cinema-hud--clean">
                <div className="bh-hud-lead">
                  <p className="bh-hud-tagline">{copy.tagline}</p>
                  <p className="bh-statement-copy">{copy.statement}</p>
                </div>

                <div className="bh-statement-actions bh-statement-actions--clean print-hide">
                  <button
                    type="button"
                    className="bh-stmt-btn bh-stmt-btn--primary"
                    data-magnetic="true"
                    aria-pressed={playingReel}
                    onClick={handleToggleReel}
                  >
                    <span className="bh-play-disc" aria-hidden="true">
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
                        <polygon points="3 1 11 6 3 11 3 1" />
                      </svg>
                    </span>
                    <span className="bh-reel-lbl-full">{playingReel ? copy.pauseReel : copy.playReel}</span>
                    <span className="bh-reel-lbl-short">{playingReel ? copy.pauseReel : copy.playReelShort}</span>
                  </button>
                  <a href="#selected-work" className="bh-stmt-link">
                    {copy.seeWork}
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
