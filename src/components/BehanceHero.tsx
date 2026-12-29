import { lazy, Suspense } from 'react';
import type { ProfileInfo } from '../data/types';
import { SmileyIcon } from './BehanceIcons';

const ThreeHeroAccent = lazy(() => import('./three/ThreeHeroAccent'));

interface BehanceHeroProps {
  profile: ProfileInfo;
  motionPaused: boolean;
}

export function BehanceHero({ profile, motionPaused }: BehanceHeroProps) {
  return (
    <section className="bh-hero" aria-label="Portfolio cover">
      <h1 className="bh-morph-h1">
        <span className="sr-only">
          Portfolio {profile.year}: {profile.displayName}, {profile.roleLine}
        </span>
        <svg
          className="wm-svg"
          viewBox="0 0 820 132"
          fill="currentColor"
          aria-hidden="true"
          role="presentation"
        >
          <text
            x="24"
            y="105"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="118"
            letterSpacing="-4.5"
          >
            P
          </text>

          {/* Pill 1: anchored left at x=146, cy=68 */}
          <g transform="translate(146, 68)">
            <path d="M 1 -37 A 37 37 0 0 0 1 37 L 1 17 A 17 17 0 0 1 1 -17 Z" />
            <g className="wm-p1-bar">
              <rect x="0" y="-37" width="100" height="20" />
              <rect x="0" y="17" width="100" height="20" />
            </g>
            <g className="wm-p1-r">
              <path d="M -1 -37 A 37 37 0 0 1 -1 37 L -1 17 A 17 17 0 0 0 -1 -17 Z" />
            </g>
          </g>

          {/* Middle glyph group: translates horizontally with GPU transform */}
          <g transform="translate(414, 105)">
            <g className="wm-rtf">
              <text
                x="0"
                y="0"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="118"
                letterSpacing="-4.5"
              >
                rtf
              </text>
            </g>
          </g>

          {/* Pill 2: anchored right at x=617, cy=68 */}
          <g transform="translate(617, 68)">
            <g className="wm-p2-l">
              <path d="M 1 -37 A 37 37 0 0 0 1 37 L 1 17 A 17 17 0 0 1 1 -17 Z" />
            </g>
            <g className="wm-p2-bar">
              <rect x="-100" y="-37" width="100" height="20" />
              <rect x="-100" y="17" width="100" height="20" />
            </g>
            <path d="M -1 -37 A 37 37 0 0 1 -1 37 L -1 17 A 17 17 0 0 0 -1 -17 Z" />
          </g>

          <text
            x="666"
            y="105"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="118"
            letterSpacing="-4.5"
          >
            lio
          </text>
        </svg>
      </h1>

      <div className="bh-hero-stage">
        <Suspense fallback={null}>
          <ThreeHeroAccent variant="hero" paused={motionPaused} />
        </Suspense>
        <div className="bh-hero-parallax">
          <img
            src="/assets/art/layers/hero-layer-0.webp"
            alt="Stylized grainy risograph hand holding a digital stylus surrounded by floating creative props"
            width={643}
            height={648}
            fetchPriority="high"
            className="bh-px-base bh-px-hero-0"
          />
          <img
            src="/assets/art/layers/hero-layer-1.webp"
            alt=""
            aria-hidden="true"
            width={643}
            height={648}
            decoding="async"
            className="bh-px-abs bh-px-hero-1"
          />
          <img
            src="/assets/art/layers/hero-layer-2.webp"
            alt=""
            aria-hidden="true"
            width={643}
            height={648}
            decoding="async"
            className="bh-px-abs bh-px-hero-2"
          />
          <img
            src="/assets/art/layers/hero-layer-3.webp"
            alt=""
            aria-hidden="true"
            width={643}
            height={648}
            decoding="async"
            className="bh-px-abs bh-px-hero-3"
          />
          <img
            src="/assets/art/layers/hero-layer-4.webp"
            alt=""
            aria-hidden="true"
            width={643}
            height={648}
            fetchPriority="high"
            decoding="async"
            className="bh-px-abs bh-px-hero-4"
          />
        </div>
      </div>

      <div className="bh-hero-meta bh-hero-meta--end">
        <div className="bh-name-pill-morph">
          <div className="bh-name-pill-inner">
            <strong>{profile.displayName}</strong>
            <span>{profile.roleLine}</span>
          </div>
        </div>

        <div className="bh-hero-right">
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

          <a
            href="#behind-the-visuals"
            className="bh-smiley-link"
            data-magnetic="true"
            aria-label="Scroll to Behind the Visuals profile section"
          >
            <SmileyIcon size={46} />
          </a>
        </div>
      </div>
    </section>
  );
}
