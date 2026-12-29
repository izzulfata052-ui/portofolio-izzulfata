import type { ProfileInfo } from '../data/types';
import { PointerCursorSvg, QrCodeSvg } from './BehanceIcons';

interface LanyardBadgeProps {
  profile: ProfileInfo;
}

export function LanyardBadge({ profile }: LanyardBadgeProps) {
  return (
    <div className="ly-stage">
      <div className="ly-swing">
        <svg
          className="ly-ribbon-svg"
          viewBox="0 0 340 470"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="lyStrapGradA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#736FF4" />
              <stop offset="52%" stopColor="#524CE0" />
              <stop offset="100%" stopColor="#3E36B8" />
            </linearGradient>
            <linearGradient id="lyStrapGradB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8A86FA" />
              <stop offset="100%" stopColor="#463EC8" />
            </linearGradient>
            <linearGradient id="lyMetalGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B3BBC6" />
              <stop offset="35%" stopColor="#F5F7FA" />
              <stop offset="68%" stopColor="#8892A2" />
              <stop offset="100%" stopColor="#D7DCE3" />
            </linearGradient>
            <path id="lyLoopPathR" d="M294 -6C278 62 246 106 192 134" />
            <path id="lyLoopTail" d="M56 392C34 364 114 316 218 322C302 328 318 282 292 244" />
            <path id="lyLoopFront" d="M18 424C64 454 156 444 236 400" />
          </defs>

          {/* Back wide folded straps entering from top edge */}
          <path
            d="M174 -14L226 -14C212 42 204 88 202 130L168 128C170 80 170 32 174 -14Z"
            fill="url(#lyStrapGradA)"
          />
          <path
            d="M282 -14L324 -14C306 66 268 110 212 134L192 108C242 86 270 46 282 -14Z"
            fill="url(#lyStrapGradB)"
          />

          {/* Bold 3D curling lower ribbon loop wrapping behind & below card */}
          <path
            d="M274 224C318 252 326 308 284 340C236 376 140 360 70 380C22 394 14 432 54 446C96 460 172 440 240 400"
            stroke="url(#lyStrapGradA)"
            strokeWidth="30"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M274 224C318 252 326 308 284 340C236 376 140 360 70 380C22 394 14 432 54 446C96 460 172 440 240 400"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="2.4"
            strokeDasharray="12 16"
            fill="none"
          />

          <text fill="#ECEBFF" fillOpacity="0.92" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">
            <textPath href="#lyLoopPathR" startOffset="6%">
              PROFILE &bull; PROFILE
            </textPath>
          </text>
          <text fill="#ECEBFF" fillOpacity="0.9" fontSize="10.8" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">
            <textPath href="#lyLoopTail" startOffset="5%">
              PROFILE &bull; PROFILE &bull; PROFILE
            </textPath>
          </text>
          <text fill="#ECEBFF" fillOpacity="0.86" fontSize="10.6" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2.2">
            <textPath href="#lyLoopFront" startOffset="12%">
              PROFILE &bull; PROFILE
            </textPath>
          </text>

          {/* Larger bright yellow 7-point starburst peeking top-left */}
          <g transform="translate(86, 152) rotate(-12)">
            <path
              d="M0 -44L11 -16L40 -24L24 0L43 22L15 23L13 51L-5 28L-32 40L-23 14L-48 0L-22 -12L-29 -38L-5 -22Z"
              fill="#F6D448"
            />
          </g>

          {/* Brushed metallic clasp & swivel ring */}
          <rect x="172" y="108" width="42" height="17" rx="5" fill="url(#lyMetalGrad)" stroke="#707B8B" strokeWidth="1" />
          <path d="M193 125V148" stroke="#788290" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M193 125V148" stroke="#F6F8FA" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="193" cy="151" r="7.5" fill="none" stroke="#858F9E" strokeWidth="4" />
        </svg>

        {/* Rounded Coral 2.5D ID Card with reactive cursor tap-bounce */}
        <div className="ly-card">
          <div className="ly-card-slot" aria-hidden="true" />

          <div className="ly-card-blob-wrap">
            <svg viewBox="0 0 200 190" className="ly-cloud-svg" aria-hidden="true">
              <defs>
                <clipPath id="lyCloudPortraitClip">
                  <path d="M-4 -20H204V118C188 148 158 164 134 166C116 184 82 184 62 164C34 166 12 146 6 116V-20Z" />
                </clipPath>
              </defs>
              <path
                d="M46 42C68 18 112 22 132 42C162 36 188 58 184 90C198 118 180 154 148 160C132 182 92 184 68 166C34 172 10 148 14 114C2 88 16 54 46 42Z"
                fill="#CFD4DC"
              />
              <image
                href={profile.avatarUrl || '/assets/art/lanyard-avatar-alpha.webp'}
                x="14"
                y="6"
                width="172"
                height="172"
                preserveAspectRatio="xMidYMax slice"
                clipPath="url(#lyCloudPortraitClip)"
                style={{ filter: 'grayscale(100%) contrast(1.06)' }}
              />
            </svg>
          </div>

          <div className="ly-card-footer">
            <div className="ly-card-meta">
              <strong>{profile.displayName}</strong>
              <span>{profile.roleLine}</span>
              <span>{profile.birthLine}</span>
            </div>
            <QrCodeSvg value="https://wa.me/6288233790806" size={42} label="WhatsApp QR code" />
          </div>
        </div>

        {/* Coordinated hovering pointer cursor */}
        <div className="ly-cursor" aria-hidden="true">
          <PointerCursorSvg size={38} />
        </div>
      </div>
    </div>
  );
}
