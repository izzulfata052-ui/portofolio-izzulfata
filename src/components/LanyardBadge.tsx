import type { ProfileInfo } from '../data/types';
import { QrCodeSvg } from './BehanceIcons';

interface LanyardBadgeProps {
  profile: ProfileInfo;
}

export function LanyardBadge({ profile }: LanyardBadgeProps) {
  return (
    <div className="ly-stage">
      <div className="ly-swing">
        <svg
          className="ly-ribbon-svg"
          viewBox="0 0 340 450"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="lyStrapObsidianA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#262C3B" />
              <stop offset="52%" stopColor="#171B24" />
              <stop offset="100%" stopColor="#0E1118" />
            </linearGradient>
            <linearGradient id="lyStrapObsidianB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#323A4D" />
              <stop offset="100%" stopColor="#141821" />
            </linearGradient>
            <linearGradient id="lyMetalGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6D7686" />
              <stop offset="38%" stopColor="#D7DCE4" />
              <stop offset="68%" stopColor="#586170" />
              <stop offset="100%" stopColor="#B8C0CC" />
            </linearGradient>
            <path id="lyLoopPathR" d="M268 -6C250 54 224 94 186 122" />
          </defs>

          {/* Matte obsidian woven crew straps */}
          <path
            d="M148 -14L194 -14C186 38 182 78 180 118L148 118C148 76 146 34 148 -14Z"
            fill="url(#lyStrapObsidianA)"
          />
          <path
            d="M246 -14L286 -14C268 58 238 96 192 122L176 96C216 76 234 40 246 -14Z"
            fill="url(#lyStrapObsidianB)"
          />

          <text
            fill="#E5A93B"
            fillOpacity="0.88"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.6"
          >
            <textPath href="#lyLoopPathR" startOffset="6%">
              CREW &bull; STMM MMTC
            </textPath>
          </text>

          {/* Brushed aluminum swivel clasp & ring */}
          <rect
            x="148"
            y="102"
            width="44"
            height="16"
            rx="4"
            fill="url(#lyMetalGrad)"
            stroke="#3C4454"
            strokeWidth="1"
          />
          <path d="M170 118V139" stroke="#5D6676" strokeWidth="7" strokeLinecap="round" />
          <path d="M170 118V139" stroke="#E5E8EE" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="170" cy="142" r="7" fill="none" stroke="#6E7788" strokeWidth="3.5" />
        </svg>

        {/* Architectural Production Crew Pass Card */}
        <div className="ly-card">
          <div className="ly-card-slot" aria-hidden="true" />

          <div className="ly-pass-head">
            <span>STMM MMTC // CREW</span>
            <span className="ly-pass-year">{profile.year}</span>
          </div>

          <div className="ly-card-photo-frame">
            <img
              src={profile.avatarUrl || '/assets/art/lanyard-avatar-alpha.webp'}
              alt={`${profile.displayName} portrait`}
              width={220}
              height={220}
              loading="lazy"
            />
          </div>

          <div className="ly-card-footer">
            <div className="ly-card-meta">
              <strong>{profile.displayName}</strong>
              <span>{profile.roleLine}</span>
              <span>{profile.birthLine}</span>
            </div>
            <QrCodeSvg value="https://wa.me/6288233790806" size={44} label="WhatsApp QR code" />
          </div>
        </div>
      </div>
    </div>
  );
}
