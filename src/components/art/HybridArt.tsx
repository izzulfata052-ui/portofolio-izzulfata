/* Pure-code editorial SVG artwork for v9 Hybrid Boards:
 * - showreel-broadcast (Reactive broadcast multiview & live tally feeds)
 * - photo-editorial (Native aspect ratio event, portrait, documentary & backstage frames)
 * - web-3d-showcase (Interactive Preview / Wireframe / Grid UI mockups) */

export type BroadcastFeed = 'CAM 1' | 'PGM' | 'PVW';
export type WebStageMode = 'preview' | 'wireframe' | 'grid';

interface ArtShowreelStageProps {
  activeChapter?: number;
  timecode?: string;
  activeFeed?: BroadcastFeed;
  paused?: boolean;
}

export function ArtShowreelStage({
  activeChapter = 0,
  timecode = '00:00',
  activeFeed = 'PGM',
  paused = false
}: ArtShowreelStageProps) {
  const camStroke = activeFeed === 'CAM 1' ? '#38D1F0' : '#0F6B46';
  const pgmStroke = activeFeed === 'PGM' ? '#F05846' : '#6D2420';
  const pvwStroke = activeFeed === 'PVW' ? '#F6CE46' : '#364665';
  const frameSuffix = String((activeChapter * 7 + 12) % 24).padStart(2, '0');
  const fullTc = `TC 00:${timecode}:${frameSuffix}`;

  return (
    <svg
      viewBox="0 0 960 540"
      preserveAspectRatio="xMidYMid slice"
      className={`art-svg ${paused ? 'is-paused' : ''}`}
      data-active-feed={activeFeed}
    >
      <defs>
        <linearGradient id="brBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D1322" />
          <stop offset="55%" stopColor="#121A2D" />
          <stop offset="100%" stopColor="#090D16" />
        </linearGradient>
        <linearGradient id="brBeamL" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#38D1F0" stopOpacity={activeFeed === 'CAM 1' ? '0.62' : '0.32'} />
          <stop offset="100%" stopColor="#38D1F0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="brBeamR" x1="1" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={activeFeed === 'PVW' ? '#F6CE46' : '#F05846'} stopOpacity={activeFeed === 'CAM 1' ? '0.26' : '0.48'} />
          <stop offset="100%" stopColor={activeFeed === 'PVW' ? '#F6CE46' : '#F05846'} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill="url(#brBg)" />
      {/* Subtle broadcast grid */}
      <g stroke="#24314D" strokeWidth="1" opacity="0.5">
        {[120, 240, 360, 480].map((y) => (
          <line key={y} x1="0" y1={y} x2="960" y2={y} />
        ))}
        {[160, 320, 480, 640, 800].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="540" />
        ))}
      </g>
      {/* Stage light cones */}
      <polygon points="180,0 320,0 520,420 20,420" fill="url(#brBeamL)" />
      <polygon points="640,0 780,0 940,420 440,420" fill="url(#brBeamR)" />

      {/* Live Timecode & Active Feed HUD */}
      <g>
        <rect x="74" y="34" width="112" height="24" rx="12" fill="#0B101C" stroke="#2C3A57" />
        <circle cx="92" cy="46" r="4" fill={activeFeed === 'PGM' ? '#F05846' : activeFeed === 'CAM 1' ? '#38D1F0' : '#F6CE46'} />
        <text x="104" y="50" fill="#E4ECF8" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="700">
          {activeFeed}
        </text>

        <rect x="724" y="34" width="160" height="24" rx="12" fill="#0B101C" stroke="#2C3A57" />
        <text x="804" y="50" textAnchor="middle" fill="#78D6FF" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="700">
          {fullTc}
        </text>
      </g>

      {/* Multiview console screens */}
      <g>
        {/* CAM 1 */}
        <rect
          x="76"
          y={activeFeed === 'CAM 1' ? 92 : 108}
          width="236"
          height={activeFeed === 'CAM 1' ? 156 : 140}
          rx="10"
          fill="#162036"
          stroke={camStroke}
          strokeWidth={activeFeed === 'CAM 1' ? 4 : 2.5}
        />
        <rect
          x="88"
          y={activeFeed === 'CAM 1' ? 104 : 120}
          width="212"
          height={activeFeed === 'CAM 1' ? 132 : 116}
          rx="6"
          fill="#0F182A"
        />
        <circle cx="194" cy="176" r={activeFeed === 'CAM 1' ? 40 : 32} fill="#38D1F0" opacity={activeFeed === 'CAM 1' ? 0.36 : 0.2} />
        <rect x="92" y={activeFeed === 'CAM 1' ? 108 : 124} width="46" height="18" rx="4" fill={activeFeed === 'CAM 1' ? '#0C7D9B' : '#0F6B46'} />
        <text x="115" y={activeFeed === 'CAM 1' ? 121 : 137} textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700">CAM 1</text>

        {/* PGM */}
        <rect
          x="362"
          y={activeFeed === 'PGM' ? 86 : 106}
          width="236"
          height={activeFeed === 'PGM' ? 162 : 142}
          rx="10"
          fill="#162036"
          stroke={pgmStroke}
          strokeWidth={activeFeed === 'PGM' ? 4 : 2.5}
        />
        <rect
          x="374"
          y={activeFeed === 'PGM' ? 98 : 118}
          width="212"
          height={activeFeed === 'PGM' ? 138 : 118}
          rx="6"
          fill="#1A1526"
        />
        <polygon points="480,126 534,198 426,198" fill="#F05846" opacity={activeFeed === 'PGM' ? 0.38 : 0.2} />
        <rect x="378" y={activeFeed === 'PGM' ? 102 : 122} width="46" height="18" rx="4" fill="#C8352D" />
        <text x="401" y={activeFeed === 'PGM' ? 115 : 135} textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700">PGM</text>

        {/* PVW */}
        <rect
          x="648"
          y={activeFeed === 'PVW' ? 92 : 108}
          width="236"
          height={activeFeed === 'PVW' ? 156 : 140}
          rx="10"
          fill="#162036"
          stroke={pvwStroke}
          strokeWidth={activeFeed === 'PVW' ? 4 : 2.5}
        />
        <rect
          x="660"
          y={activeFeed === 'PVW' ? 104 : 120}
          width="212"
          height={activeFeed === 'PVW' ? 132 : 116}
          rx="6"
          fill="#0F182A"
        />
        <rect x="694" y="160" width="144" height="32" rx="6" fill="#F6CE46" opacity={activeFeed === 'PVW' ? 0.4 : 0.24} />
        <rect x="664" y={activeFeed === 'PVW' ? 108 : 124} width="46" height="18" rx="4" fill={activeFeed === 'PVW' ? '#B2880F' : '#364665'} />
        <text x="687" y={activeFeed === 'PVW' ? 121 : 137} textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700">PVW</text>
      </g>

      {/* Active lower-third indicator reflecting chapter index */}
      <rect x="76" y="276" width="808" height="34" rx="8" fill="#131B2E" stroke="#283654" strokeWidth="1.5" />
      <rect x="86" y="284" width={160 + activeChapter * 190} height="18" rx="5" fill={activeFeed === 'CAM 1' ? '#38D1F0' : activeFeed === 'PVW' ? '#F6CE46' : '#5248D8'} opacity="0.86" />
      <text x="98" y="297" fill={activeFeed === 'PVW' ? '#131B2E' : '#FFFFFF'} fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="700">
        {`CH 0${activeChapter + 1} // ${timecode}`}
      </text>

      {/* Audio waveform / switcher deck bar */}
      <rect x="76" y="330" width="808" height="92" rx="14" fill="#131B2E" stroke="#283654" strokeWidth="2" />
      {Array.from({ length: 42 }).map((_, i) => {
        const h = 14 + Math.abs(Math.sin(i * 0.55 + activeChapter * 1.1) * 44);
        const col = i % 9 === 0 ? '#F05846' : i % 4 === 0 ? '#F6CE46' : '#38D1F0';
        return (
          <rect
            key={i}
            x={108 + i * 18}
            y={376 - h / 2}
            width="8"
            height={h}
            rx="4"
            fill={col}
            opacity="0.84"
            className="bbr-wave-bar"
            style={{ animationDelay: `${(i % 7) * 0.14}s` }}
          />
        );
      })}
      {/* Safe-area corner crop reticles */}
      <g stroke="#78D6FF" strokeOpacity="0.45" strokeWidth="2.5" fill="none">
        <path d="M36 68V36H68" />
        <path d="M924 68V36H892" />
        <path d="M36 472V504H68" />
        <path d="M924 472V504H892" />
      </g>
    </svg>
  );
}

export function ArtBroadcastFrame({ n, active = false }: { n: 1 | 2 | 3; active?: boolean }) {
  const accent = n === 1 ? '#38D1F0' : n === 2 ? '#C8352D' : '#F6CE46';
  const label = n === 1 ? 'CAM 01' : n === 2 ? 'VMIX GFX' : 'PLAYBACK';
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className="art-svg" aria-hidden="true">
      <rect width="320" height="180" fill={active ? '#162138' : '#121A2B'} />
      <circle cx={n === 2 ? 230 : 90} cy="88" r={active ? 86 : 74} fill={accent} opacity={active ? 0.28 : 0.14} />
      <rect
        x="20"
        y="128"
        width="210"
        height="28"
        rx="6"
        fill="#0B101C"
        stroke={accent}
        strokeWidth={active ? 2.6 : 1.8}
      />
      <rect x="20" y="128" width="12" height="28" rx="4" fill={accent} />
      <text x="44" y="147" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="12" fontWeight="700">
        {label}
      </text>
      <circle cx="290" cy="24" r={active ? 8 : 6} fill={active ? accent : n === 2 ? '#C8352D' : '#0F6B46'} />
      {' '}
      {active && (
        <text x="20" y="30" fill={accent} fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700">
          LIVE
        </text>
      )}
    </svg>
  );
}

export function ArtPhotoFrame({ n }: { n: 1 | 2 | 3 | 4 }) {
  const themes = [
    { bg1: '#192231', bg2: '#3B4F6B', orb: '#F6CE46', cap: 'STAGE LIGHTS' },
    { bg1: '#2D2428', bg2: '#7A4248', orb: '#F3B28C', cap: 'PORTRAIT' },
    { bg1: '#1B2C2E', bg2: '#467477', orb: '#9BE3D6', cap: 'DOCUMENTARY' },
    { bg1: '#23242B', bg2: '#555A68', orb: '#D2E2FB', cap: 'BACKSTAGE' }
  ];
  const t = themes[n - 1];
  if (n === 2) {
    return (
      <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" className="art-svg">
        <defs>
          <linearGradient id={`phGrad${n}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={t.bg1} />
            <stop offset="100%" stopColor={t.bg2} />
          </linearGradient>
        </defs>
        <rect width="300" height="400" fill={`url(#phGrad${n})`} />
        <circle cx="148" cy="156" r="88" fill={t.orb} opacity="0.22" />
        <circle cx="148" cy="156" r="44" fill={t.orb} opacity="0.34" />
        <path d="M0 322Q105 272 192 312T300 282V400H0Z" fill="#0F131A" opacity="0.62" />
        <rect x="20" y="20" width="94" height="26" rx="13" fill="#0F131A" fillOpacity="0.68" />
        <text x="67" y="37" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600">
          {t.cap}
        </text>
        <g stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" fill="none">
          <path d="M130 198H144M156 198H170M150 178V192M150 204V218" />
        </g>
      </svg>
    );
  }
  if (n === 3 || n === 4) {
    return (
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="art-svg">
        <defs>
          <linearGradient id={`phGrad${n}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={t.bg1} />
            <stop offset="100%" stopColor={t.bg2} />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill={`url(#phGrad${n})`} />
        <circle cx={n === 3 ? 270 : 140} cy="96" r="76" fill={t.orb} opacity="0.22" />
        <circle cx={n === 3 ? 270 : 140} cy="96" r="38" fill={t.orb} opacity="0.34" />
        <path d="M0 202Q140 160 250 194T400 172V250H0Z" fill="#0F131A" opacity="0.62" />
        <rect x="20" y="18" width="114" height="26" rx="13" fill="#0F131A" fillOpacity="0.68" />
        <text x="77" y="35" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600">
          {t.cap}
        </text>
        <g stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" fill="none">
          <path d="M180 114H194M206 114H220M200 94V108M200 120V134" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id={`phGrad${n}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={t.bg1} />
          <stop offset="100%" stopColor={t.bg2} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#phGrad${n})`} />
      <circle cx="270" cy="112" r="88" fill={t.orb} opacity="0.22" />
      <circle cx="270" cy="112" r="44" fill={t.orb} opacity="0.34" />
      <path d="M0 242Q140 190 250 232T400 202V300H0Z" fill="#0F131A" opacity="0.62" />
      <rect x="20" y="20" width="114" height="26" rx="13" fill="#0F131A" fillOpacity="0.68" />
      <text x="77" y="37" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600">
        {t.cap}
      </text>
      <g stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" fill="none">
        <path d="M180 130H194M206 130H220M200 110V124M200 136V150" />
      </g>
    </svg>
  );
}

export function ArtWebDesktop({ mode = 'preview' }: { mode?: WebStageMode }) {
  const isWire = mode === 'wireframe';
  const isGrid = mode === 'grid';
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="wdBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#121828" />
          <stop offset="100%" stopColor={isWire ? '#101522' : '#1F244A'} />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#wdBg)" />

      {!isWire && (
        <>
          <circle cx="480" cy="110" r="140" fill="#5248D8" opacity="0.28" />
          <circle cx="160" cy="320" r="120" fill="#78D6FF" opacity="0.16" />
        </>
      )}

      {isGrid && (
        <g opacity="0.22">
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x={36 + i * 48}
              y="0"
              width="36"
              height="400"
              fill="#78D6FF"
            />
          ))}
          {[96, 196, 292, 324, 370].map((y) => (
            <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#78D6FF" strokeDasharray="4 4" strokeWidth="1" />
          ))}
        </g>
      )}

      {/* Simulated hero UI blocks */}
      <rect x="44" y="42" width="110" height="16" rx="8" fill={isWire ? 'none' : '#78D6FF'} stroke={isWire ? '#78D6FF' : 'none'} strokeWidth="1.5" opacity="0.9" />
      <rect x="490" y="42" width="44" height="14" rx="7" fill={isWire ? 'none' : '#FFFFFF'} stroke={isWire ? '#78D6FF' : 'none'} strokeWidth="1.2" opacity={isWire ? 0.65 : 0.28} />
      <rect x="546" y="42" width="50" height="14" rx="7" fill={isWire ? 'none' : '#5248D8'} stroke={isWire ? '#8E87FF' : 'none'} strokeWidth="1.5" />
      <rect x="44" y="108" width="260" height="32" rx="8" fill={isWire ? 'none' : '#FFFFFF'} stroke={isWire ? '#78D6FF' : 'none'} strokeWidth="1.8" opacity="0.94" />
      <rect x="44" y="152" width="204" height="26" rx="8" fill={isWire ? 'none' : '#78D6FF'} stroke={isWire ? '#78D6FF' : 'none'} strokeWidth="1.5" opacity="0.82" />
      <rect x="44" y="196" width="248" height="12" rx="6" fill={isWire ? 'none' : '#C8D3E6'} stroke={isWire ? '#6C8AB0' : 'none'} strokeWidth="1" opacity="0.45" />
      <rect x="44" y="218" width="212" height="12" rx="6" fill={isWire ? 'none' : '#C8D3E6'} stroke={isWire ? '#6C8AB0' : 'none'} strokeWidth="1" opacity="0.35" />
      <rect x="44" y="256" width="128" height="36" rx="18" fill={isWire ? 'none' : '#5248D8'} stroke={isWire ? '#8E87FF' : 'none'} strokeWidth="1.8" />

      {/* 3D wireframe card */}
      <rect x="352" y="96" width="244" height="196" rx="18" fill={isWire ? 'none' : '#18213A'} stroke="#78D6FF" strokeOpacity={isWire ? 0.72 : 0.42} strokeWidth="2" strokeDasharray={isWire ? '6 4' : undefined} />
      <g className="bwb-iso-cube">
        <polygon points="474,132 536,168 474,204 412,168" fill={isWire ? 'none' : '#78D6FF'} opacity={isWire ? 0.95 : 0.24} stroke="#78D6FF" strokeWidth="2" />
        <polygon points="412,168 474,204 474,256 412,220" fill={isWire ? 'none' : '#5248D8'} opacity={isWire ? 0.95 : 0.36} stroke="#8E87FF" strokeWidth="2" />
        <polygon points="536,168 474,204 474,256 536,220" fill={isWire ? 'none' : '#38D1F0'} opacity={isWire ? 0.95 : 0.18} stroke="#78D6FF" strokeWidth="2" />
      </g>

      {/* Bottom feature tiles */}
      <rect x="44" y="324" width="172" height="46" rx="12" fill={isWire ? 'none' : '#1C2640'} stroke={isWire ? '#78D6FF' : '#2D3C5E'} strokeDasharray={isWire ? '4 4' : undefined} />
      <rect x="234" y="324" width="172" height="46" rx="12" fill={isWire ? 'none' : '#1C2640'} stroke={isWire ? '#78D6FF' : '#2D3C5E'} strokeDasharray={isWire ? '4 4' : undefined} />
      <rect x="424" y="324" width="172" height="46" rx="12" fill={isWire ? 'none' : '#1C2640'} stroke={isWire ? '#78D6FF' : '#2D3C5E'} strokeDasharray={isWire ? '4 4' : undefined} />

      {(isWire || isGrid) && (
        <text x="44" y="390" fill="#78D6FF" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700">
          {isWire ? 'MODE: WIREFRAME / 640x400' : 'MODE: 12-COL GRID / GAP 12px'}
        </text>
      )}
    </svg>
  );
}

export function ArtWebMobile({ mode = 'preview' }: { mode?: WebStageMode }) {
  const isWire = mode === 'wireframe';
  const isGrid = mode === 'grid';
  return (
    <svg viewBox="0 0 220 440" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="220" height="440" fill="#13192A" />
      {isGrid && (
        <g opacity="0.2">
          {[18, 66, 114, 162].map((x) => (
            <rect key={x} x={x} y="0" width="38" height="440" fill="#78D6FF" />
          ))}
        </g>
      )}
      <rect x="20" y="34" width="90" height="14" rx="7" fill={isWire ? 'none' : '#78D6FF'} stroke={isWire ? '#78D6FF' : 'none'} strokeWidth="1.5" opacity="0.9" />
      <rect x="20" y="68" width="180" height="132" rx="16" fill={isWire ? 'none' : '#1D2742'} stroke={isWire ? '#78D6FF' : '#5248D8'} strokeWidth="2" strokeDasharray={isWire ? '5 4' : undefined} />
      <circle cx="110" cy="134" r="36" fill={isWire ? 'none' : '#78D6FF'} opacity={isWire ? 0.9 : 0.24} stroke="#78D6FF" strokeWidth="2" />
      <rect x="20" y="220" width="150" height="18" rx="6" fill={isWire ? 'none' : '#FFFFFF'} stroke={isWire ? '#78D6FF' : 'none'} strokeWidth="1.4" opacity="0.9" />
      <rect x="20" y="248" width="176" height="10" rx="5" fill={isWire ? 'none' : '#C8D3E6'} stroke={isWire ? '#6C8AB0' : 'none'} strokeWidth="1" opacity="0.45" />
      <rect x="20" y="266" width="142" height="10" rx="5" fill={isWire ? 'none' : '#C8D3E6'} stroke={isWire ? '#6C8AB0' : 'none'} strokeWidth="1" opacity="0.35" />
      <rect x="20" y="298" width="180" height="42" rx="21" fill={isWire ? 'none' : '#5248D8'} stroke={isWire ? '#8E87FF' : 'none'} strokeWidth="1.8" />
      <rect x="20" y="362" width="84" height="52" rx="12" fill={isWire ? 'none' : '#1B253E'} stroke={isWire ? '#78D6FF' : 'none'} strokeDasharray={isWire ? '4 4' : undefined} />
      <rect x="116" y="362" width="84" height="52" rx="12" fill={isWire ? 'none' : '#1B253E'} stroke={isWire ? '#78D6FF' : 'none'} strokeDasharray={isWire ? '4 4' : undefined} />
    </svg>
  );
}
