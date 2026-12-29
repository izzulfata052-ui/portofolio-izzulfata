/* Pure-code editorial SVG artwork for Section 01 (01-A, 01-B, 01-C).
 * Original compositions with zero third-party logos or names. */

export function Art01AHero() {
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="a01aSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#69C4EB" />
          <stop offset="60%" stopColor="#B8E7FA" />
          <stop offset="100%" stopColor="#E6F5E4" />
        </linearGradient>
        <linearGradient id="a01aRib" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F16A36" />
          <stop offset="100%" stopColor="#DF3E29" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#a01aSky)" />
      {/* Soft clouds */}
      <g fill="#FFFFFF" opacity="0.82">
        <ellipse cx="120" cy="72" rx="64" ry="20" />
        <ellipse cx="164" cy="60" rx="38" ry="18" />
        <ellipse cx="470" cy="66" rx="74" ry="22" />
        <ellipse cx="520" cy="54" rx="40" ry="16" />
      </g>
      {/* Campus & landmark silhouettes */}
      <path d="M0 320Q160 265 330 302T640 278V400H0Z" fill="#9BD3C8" />
      <rect x="44" y="218" width="26" height="122" rx="3" fill="#DDEBF2" />
      <polygon points="57,178 40,218 74,218" fill="#5D8BA1" />
      <circle cx="57" cy="176" r="6" fill="#F2AE30" />
      <rect x="488" y="228" width="112" height="118" rx="4" fill="#CBE1EC" />
      <path d="M478 228L544 190L610 228Z" fill="#467E96" />
      <rect x="514" y="256" width="18" height="22" rx="2" fill="#89BDD3" />
      <rect x="556" y="256" width="18" height="22" rx="2" fill="#89BDD3" />
      {/* Floating creative geometric badges */}
      <circle cx="212" cy="138" r="24" fill="#2A84B8" opacity="0.92" />
      <path d="M202 138L212 126L222 138L212 150Z" fill="#F7C927" />
      <rect x="410" y="102" width="42" height="42" rx="10" transform="rotate(14 431 123)" fill="#F37A1F" />
      <circle cx="431" cy="123" r="10" fill="#FFFFFF" opacity="0.9" />
      <circle cx="148" cy="240" r="18" fill="#EBC538" />
      <path d="M366 64L388 76L368 88Z" fill="#209E8C" />
      {/* Sweeping orange finish ribbon */}
      <path d="M-10 278C130 228 242 296 346 218C430 156 544 202 652 146L652 168C544 226 436 184 352 246C244 326 128 256 -10 302Z" fill="url(#a01aRib)" />
      {/* Three joyful stylized leaping figures */}
      <g>
        {/* Left figure */}
        <circle cx="164" cy="192" r="16" fill="#F1C29B" />
        <path d="M148 184L180 184L168 168Z" fill="#1D2A3A" />
        <path d="M150 212C158 206 174 206 184 218L192 262L152 268Z" fill="#243B55" />
        <path d="M150 218L124 196" stroke="#F1C29B" strokeWidth="10" strokeLinecap="round" />
        <path d="M180 216L208 192" stroke="#F1C29B" strokeWidth="10" strokeLinecap="round" />
        <path d="M156 266L138 308" stroke="#1F3044" strokeWidth="12" strokeLinecap="round" />
        <path d="M182 264L202 302" stroke="#1F3044" strokeWidth="12" strokeLinecap="round" />
        {/* Center leaping hero figure */}
        <circle cx="326" cy="134" r="20" fill="#EBB489" />
        <path d="M306 124L348 118L326 98Z" fill="#182230" />
        <rect x="304" y="156" width="44" height="58" rx="14" transform="rotate(-14 326 185)" fill="#1C2C3E" />
        <path d="M306 164L268 142" stroke="#EBB489" strokeWidth="12" strokeLinecap="round" />
        <path d="M344 162L382 126" stroke="#EBB489" strokeWidth="12" strokeLinecap="round" />
        <path d="M312 212L264 252" stroke="#1C2C3E" strokeWidth="14" strokeLinecap="round" />
        <path d="M338 210L390 250" stroke="#1C2C3E" strokeWidth="14" strokeLinecap="round" />
        {/* Right figure */}
        <circle cx="468" cy="204" r="15" fill="#F1C29B" />
        <path d="M454 196L482 194L468 178Z" fill="#1D2A3A" />
        <path d="M456 222L486 222L492 268L452 272Z" fill="#2A4663" />
        <path d="M456 228L434 202" stroke="#F1C29B" strokeWidth="9" strokeLinecap="round" />
        <path d="M484 226L508 198" stroke="#F1C29B" strokeWidth="9" strokeLinecap="round" />
        <path d="M460 270L446 312" stroke="#1F3044" strokeWidth="11" strokeLinecap="round" />
        <path d="M482 268L498 306" stroke="#1F3044" strokeWidth="11" strokeLinecap="round" />
      </g>
      {/* Floating confetti */}
      <g>
        <rect x="256" y="76" width="12" height="6" rx="2" transform="rotate(30 262 79)" fill="#F7C927" />
        <rect x="404" y="180" width="14" height="6" rx="2" transform="rotate(-24 411 183)" fill="#DC3522" />
        <circle cx="290" cy="282" r="5" fill="#1B9A8B" />
        <circle cx="388" cy="286" r="4" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function Art01ABanner() {
  return (
    <svg viewBox="0 0 640 128" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="a01aBan" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1B6FA8" />
          <stop offset="50%" stopColor="#26A9D4" />
          <stop offset="100%" stopColor="#0E7B73" />
        </linearGradient>
      </defs>
      <rect width="640" height="128" fill="url(#a01aBan)" />
      <path d="M0 98C120 44 260 126 420 64C510 30 580 58 640 42V128H0Z" fill="#FFFFFF" opacity="0.14" />
      <circle cx="72" cy="64" r="34" fill="#F7C927" opacity="0.92" />
      <path d="M58 76L72 44L86 76Z" fill="#14314A" />
      <text x="320" y="60" textAnchor="middle" fill="#FFFFFF" fontFamily="DM Serif Display, Georgia, serif" fontSize="34" fontStyle="italic">
        Annual Campaign
      </text>
      <text x="320" y="88" textAnchor="middle" fill="#DDF5FF" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700" letterSpacing="4">
        KEY VISUAL SERIES &bull; 2026
      </text>
      <circle cx="568" cy="64" r="28" fill="#F37A1F" />
      <circle cx="568" cy="64" r="11" fill="#FFFFFF" opacity="0.88" />
    </svg>
  );
}

export function Art01ASketch({ variant }: { variant: 'A' | 'B' | 'C' }) {
  return (
    <svg viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id={`a01aSkBg${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F3F5F8" />
          <stop offset="100%" stopColor="#E1E5EC" />
        </linearGradient>
        <linearGradient id={`a01aSkRib${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6D7684" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#3B4452" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#8C95A4" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <rect width="240" height="180" fill={`url(#a01aSkBg${variant})`} />
      {/* Subtle sketchbook layout guides */}
      <g stroke="#C6CDD8" strokeWidth="0.7" strokeDasharray="3 3" fill="none">
        <line x1="0" y1="60" x2="240" y2="60" />
        <line x1="0" y1="120" x2="240" y2="120" />
        <line x1="80" y1="0" x2="80" y2="180" />
        <line x1="160" y1="0" x2="160" y2="180" />
      </g>
      {/* Horizon wash */}
      <path d="M0 134Q120 102 240 124V180H0Z" fill="#CED4DE" opacity="0.75" />
      <path d="M0 148Q120 126 240 142V180H0Z" fill="#BFC7D3" opacity="0.55" />

      {variant === 'A' && (
        <g>
          {/* Soft graphite architectural wash */}
          <rect x="20" y="76" width="20" height="58" rx="2" fill="#B5BDC9" opacity="0.55" />
          <rect x="192" y="84" width="32" height="50" rx="2" fill="#B5BDC9" opacity="0.55" />
          <path d="M18 128C72 98 158 144 228 84" stroke="#9AA3B2" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.38" />
          {/* Left editorial gesture silhouette */}
          <path d="M62 146C66 122 68 106 74 92L88 94C90 108 92 124 102 144L90 146L82 118L72 146Z" fill="#5A6372" opacity="0.78" />
          <path d="M74 92C64 90 54 96 46 108L54 114C62 104 70 100 76 100Z" fill="#6E7888" opacity="0.75" />
          <path d="M84 94C94 86 104 82 114 78L118 86C106 90 96 96 86 102Z" fill="#6E7888" opacity="0.75" />
          <ellipse cx="82" cy="74" rx="10" ry="11.5" fill="#7D8696" />
          <path d="M72 72C76 62 88 60 92 70C86 67 78 68 72 72Z" fill="#3B4452" />
          {/* Right editorial gesture silhouette */}
          <path d="M142 142C146 118 148 100 152 84L168 86C172 102 174 122 184 142L172 144L160 112L152 144Z" fill="#46505E" opacity="0.82" />
          <path d="M152 84C140 78 128 74 118 68L122 60C134 66 146 72 156 76Z" fill="#5A6372" opacity="0.75" />
          <path d="M166 86C178 78 188 70 198 62L204 70C192 78 182 86 168 94Z" fill="#5A6372" opacity="0.75" />
          <ellipse cx="160" cy="64" rx="10" ry="11.5" fill="#7D8696" />
          <path d="M150 62C156 52 168 52 170 64C164 59 156 59 150 62Z" fill="#2F3744" />
          {/* Loose pencil gesture arcs */}
          <path d="M44 106C76 66 126 52 198 62" stroke="#36404F" strokeWidth="1.2" strokeDasharray="5 4" fill="none" opacity="0.6" />
        </g>
      )}

      {variant === 'B' && (
        <g>
          {/* Broad graphite sky wash */}
          <path d="M22 46Q86 24 146 42T222 36" stroke="#C0C7D2" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.45" />
          {/* Sweeping main composition ribbon */}
          <path d="M-8 124C48 92 94 128 138 78C170 42 204 68 248 48L248 64C202 84 172 60 142 96C96 148 46 112 -8 140Z" fill={`url(#a01aSkRib${variant})`} />
          <path d="M-8 124C48 92 94 128 138 78C170 42 204 68 248 48" stroke="#2D3542" strokeWidth="1.8" fill="none" />
          {/* Background flanking silhouettes */}
          <g opacity="0.52" fill="#6D7787">
            <ellipse cx="56" cy="96" rx="7.5" ry="8.5" />
            <path d="M46 128L50 106L62 106L68 128L60 130L56 118L52 130Z" />
            <ellipse cx="186" cy="98" rx="7.5" ry="8.5" />
            <path d="M176 130L180 108L192 108L198 130L190 132L186 120L182 132Z" />
          </g>
          {/* Hero center leaping figure in shaded pencil wash */}
          <ellipse cx="122" cy="144" rx="34" ry="6" fill="#9AA3B2" opacity="0.55" />
          <path d="M104 68L134 62C140 76 136 92 132 102L102 106C100 92 100 80 104 68Z" fill="#3B4452" />
          <path d="M104 70C88 64 74 58 64 48L70 42C82 50 96 58 108 62Z" fill="#646E7D" />
          <path d="M132 64C148 54 162 42 174 34L180 42C166 52 152 64 136 74Z" fill="#646E7D" />
          <path d="M104 104L74 128L82 136L114 114Z" fill="#2F3744" />
          <path d="M126 100L160 124L154 134L118 110Z" fill="#2F3744" />
          <ellipse cx="116" cy="48" rx="10" ry="11.5" fill="#7D8696" />
          <path d="M106 46C110 34 124 34 127 46C120 42 112 42 106 46Z" fill="#262E3A" />
          {/* Loose speed & callout ticks */}
          <g stroke="#2F3744" strokeWidth="1.2" strokeLinecap="round" opacity="0.7">
            <path d="M84 34L94 40" />
            <path d="M148 28L142 36" />
            <path d="M162 112L176 106" />
          </g>
        </g>
      )}

      {variant === 'C' && (
        <g>
          {/* Architectural pyramid & landmark wash */}
          <rect x="46" y="102" width="148" height="44" rx="3" fill="#B6BFC9" />
          <rect x="46" y="102" width="148" height="10" rx="2" fill="#8C96A4" />
          <path d="M74 102L120 42L166 102Z" fill="#DCE1E8" stroke="#5A6372" strokeWidth="1.6" />
          <path d="M120 42L166 102H120Z" fill="#BFC7D3" opacity="0.72" />
          <path d="M26 118C74 94 148 126 214 78" stroke="#46505E" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.65" />
          <circle cx="120" cy="36" r="10" fill="#8892A1" stroke="#3B4452" strokeWidth="1.4" />
          <g stroke="#46505E" strokeWidth="1.4" strokeLinecap="round" opacity="0.75">
            <line x1="30" y1="68" x2="62" y2="56" />
            <line x1="178" y1="56" x2="210" y2="68" />
            <line x1="88" y1="122" x2="104" y2="122" />
            <line x1="136" y1="122" x2="152" y2="122" />
          </g>
        </g>
      )}
    </svg>
  );
}

export function Art01AMockup() {
  return (
    <svg viewBox="0 0 480 330" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="a01aBookL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6DC4EB" />
          <stop offset="100%" stopColor="#2679A8" />
        </linearGradient>
        <linearGradient id="a01aBookR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A6E2FA" />
          <stop offset="100%" stopColor="#46A8CE" />
        </linearGradient>
        <filter id="a01aShad" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#182230" floodOpacity="0.28" />
        </filter>
      </defs>
      <rect width="480" height="330" fill="#C9CED5" />
      <g transform="translate(240, 166) rotate(-14)" filter="url(#a01aShad)">
        <rect x="-176" y="-114" width="176" height="228" rx="4" fill="url(#a01aBookL)" />
        <rect x="0" y="-114" width="176" height="228" rx="4" fill="url(#a01aBookR)" />
        <line x1="0" y1="-114" x2="0" y2="114" stroke="#182230" strokeOpacity="0.35" strokeWidth="4" />
        {/* Spread art details */}
        <path d="M-160 66C-60 -10 40 90 160 -20" stroke="#F16A36" strokeWidth="14" fill="none" strokeLinecap="round" />
        <circle cx="-86" cy="-22" r="24" fill="#F7C927" />
        <circle cx="88" cy="-42" r="18" fill="#FFFFFF" opacity="0.88" />
        <text x="88" y="34" textAnchor="middle" fill="#10344E" fontFamily="DM Serif Display, Georgia, serif" fontSize="22" fontStyle="italic">
          Campaign
        </text>
        <text x="88" y="58" textAnchor="middle" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800" letterSpacing="2">
          EDITION 2026
        </text>
      </g>
    </svg>
  );
}

export function Art01BHero() {
  return (
    <svg viewBox="0 0 560 420" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="560" height="420" fill="#F4F7FA" />
      {/* Dynamic background strokes */}
      <path d="M-20 358C120 260 220 330 380 218C470 156 540 164 580 124" stroke="#D84839" strokeWidth="16" strokeLinecap="round" fill="none" opacity="0.88" />
      <path d="M-20 388C136 286 248 352 414 236" stroke="#68B4DE" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.7" />
      <circle cx="430" cy="86" r="46" fill="#E3F2FA" />
      <circle cx="110" cy="96" r="30" fill="#FBEAC7" />
      {/* Tandem bicycle wheels & frame */}
      <g stroke="#212A2F" strokeWidth="6" fill="none">
        <circle cx="142" cy="306" r="52" stroke="#F2AE30" strokeWidth="8" />
        <circle cx="412" cy="306" r="52" stroke="#F2AE30" strokeWidth="8" />
        <path d="M142 306L238 242L356 242L412 306M238 242L272 306L356 242M396 226L412 306M142 306L272 306" stroke="#3776B5" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* 3 stylized flat-editorial riders */}
      <g>
        {/* Rider 1 */}
        <circle cx="176" cy="148" r="20" fill="#212A2F" />
        <circle cx="180" cy="152" r="15" fill="#F0C09B" />
        <path d="M150 182C168 172 192 174 202 194L194 246L156 242Z" fill="#4A9E7D" />
        <rect x="196" y="138" width="22" height="16" rx="4" fill="#212A2F" />
        {/* Rider 2 */}
        <circle cx="268" cy="138" r="20" fill="#5E3524" />
        <circle cx="272" cy="142" r="15" fill="#F1C5A0" />
        <path d="M242 172C260 162 284 166 296 186L288 242L248 238Z" fill="#D84839" />
        {/* Rider 3 */}
        <circle cx="362" cy="128" r="20" fill="#1D2631" />
        <circle cx="366" cy="132" r="15" fill="#EBB68D" />
        <path d="M336 162C354 152 378 156 390 176L382 234L342 230Z" fill="#3776B5" />
        <path d="M388 176L432 152" stroke="#EBB68D" strokeWidth="11" strokeLinecap="round" />
      </g>
      {/* Floating chat bubbles */}
      <rect x="206" y="64" width="46" height="28" rx="8" fill="#4A9E7D" />
      <rect x="302" y="54" width="52" height="24" rx="8" fill="#D84839" />
      <circle cx="496" cy="186" r="12" fill="#C4C93B" />
    </svg>
  );
}

export function Art01BPanorama() {
  const figures = [
    { x: 96, shirt: '#F2AE30', pants: '#4A9E7D', hair: '#212A2F', prop: '#3776B5' },
    { x: 196, shirt: '#D84839', pants: '#212A2F', hair: '#212A2F', prop: '#68B4DE' },
    { x: 296, shirt: '#3776B5', pants: '#C4C93B', hair: '#5A3A28', prop: '#D84839' },
    { x: 396, shirt: '#C4C93B', pants: '#3776B5', hair: '#212A2F', prop: '#F2AE30' },
    { x: 496, shirt: '#4A9E7D', pants: '#D84839', hair: '#3B2820', prop: '#3776B5' },
    { x: 596, shirt: '#68B4DE', pants: '#212A2F', hair: '#212A2F', prop: '#D84839' }
  ];
  return (
    <svg viewBox="0 0 700 240" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="700" height="240" fill="#FFFFFF" />
      {/* Horizontal shared pencil/banner */}
      <rect x="74" y="56" width="160" height="16" rx="4" fill="#3776B5" />
      <polygon points="234,56 256,64 234,72" fill="#F2AE30" />
      <rect x="330" y="34" width="64" height="40" rx="2" fill="#D84839" />
      <rect x="330" y="54" width="64" height="20" rx="1" fill="#F6F6F6" stroke="#D5DCE4" />
      {figures.map((f) => (
        <g key={f.x}>
          <circle cx={f.x} cy="96" r="14" fill={f.hair} />
          <circle cx={f.x + 2} cy="100" r="11" fill="#F1C29B" />
          <rect x={f.x - 16} y="114" width="32" height="52" rx="10" fill={f.shirt} />
          <path d={`M${f.x - 8} 166L${f.x - 24} 206`} stroke={f.pants} strokeWidth="11" strokeLinecap="round" />
          <path d={`M${f.x + 8} 166L${f.x + 24} 202`} stroke={f.pants} strokeWidth="11" strokeLinecap="round" />
          <circle cx={f.x + 34} cy="146" r="8" fill={f.prop} opacity="0.88" />
        </g>
      ))}
      <line x1="40" y1="212" x2="660" y2="212" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Art01BSpot({ n }: { n: 1 | 2 | 3 }) {
  const palette = n === 1 ? '#D84839' : n === 2 ? '#4A9E7D' : '#F2AE30';
  const accent = n === 1 ? '#3776B5' : n === 2 ? '#D84839' : '#68B4DE';
  return (
    <svg viewBox="0 0 280 210" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="280" height="210" fill="#F5F7FA" />
      {/* Mini web window graphic */}
      <rect x="34" y="34" width="166" height="118" rx="10" fill="#FFFFFF" stroke="#3776B5" strokeWidth="3" />
      <rect x="34" y="34" width="166" height="24" rx="8" fill="#3776B5" />
      <circle cx="50" cy="46" r="3.5" fill="#FFFFFF" />
      <circle cx="62" cy="46" r="3.5" fill="#F2AE30" />
      <rect x="52" y="74" width="68" height="58" rx="6" fill="#DCECF7" />
      <rect x="132" y="78" width="52" height="10" rx="4" fill="#68B4DE" />
      <rect x="132" y="96" width="44" height="8" rx="4" fill="#C6D4E1" />
      <rect x="132" y="112" width="36" height="8" rx="4" fill="#C6D4E1" />
      {/* Stylized creator seated beside UI */}
      <circle cx="204" cy="96" r="16" fill="#212A2F" />
      <circle cx="202" cy="100" r="12" fill="#F0C29D" />
      <path d="M180 120C196 112 220 116 226 138L222 180L184 176Z" fill={palette} />
      <circle cx="238" cy="54" r="11" fill={accent} />
      <rect x="160" y="176" width="90" height="10" rx="5" fill="#D5DEE7" />
    </svg>
  );
}

function EmblemPaths() {
  return (
    <g>
      <path d="M36 92C28 42 74 18 118 28C162 38 176 76 164 114L38 114Z" fill="#7AC68E" />
      <ellipse cx="78" cy="98" rx="34" ry="26" fill="#8D6E3F" />
      <ellipse cx="122" cy="94" rx="28" ry="30" fill="#B68B44" />
      <path d="M32 118C74 106 116 128 168 114L168 134C116 150 74 128 32 140Z" fill="#35A3C6" />
      <circle cx="144" cy="56" r="10" fill="#F2D04E" />
    </g>
  );
}

export function Art01CEmblem() {
  return (
    <svg viewBox="0 0 200 180" className="art-svg">
      <rect width="200" height="180" fill="transparent" />
      <EmblemPaths />
    </svg>
  );
}

export function Art01CLogo() {
  return (
    <svg viewBox="0 0 420 356" preserveAspectRatio="xMidYMid meet" className="art-svg">
      <rect width="420" height="356" fill="#F6F8F7" />
      <g transform="translate(122, 46) scale(0.88)">
        <EmblemPaths />
      </g>
      <text x="210" y="250" textAnchor="middle" fill="#212A2F" fontFamily="DM Serif Display, Georgia, serif" fontSize="48" fontStyle="italic">
        Terra Valley
      </text>
      <text x="210" y="284" textAnchor="middle" fill="#4E9E52" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" letterSpacing="4">
        NATURE &amp; HERITAGE
      </text>
    </svg>
  );
}

export function Art01CEnvPhoto() {
  return (
    <svg viewBox="0 0 960 372" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="a01cEnvSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DCECE3" />
          <stop offset="100%" stopColor="#9BC4AA" />
        </linearGradient>
      </defs>
      <rect width="960" height="372" fill="url(#a01cEnvSky)" />
      <path d="M0 190Q220 76 460 156T960 120V372H0Z" fill="#63966F" />
      <path d="M0 248Q180 144 370 218T790 192L960 220V372H0Z" fill="#3D6B49" />
      <path d="M120 260C160 170 290 160 340 264Z" fill="#2F3B36" />
      <path d="M240 280C280 206 390 210 430 292Z" fill="#3D4C44" />
      {/* Pavilion */}
      <polygon points="736,246 804,218 872,246" fill="#5A4030" />
      <rect x="756" y="246" width="8" height="44" fill="#4A3426" />
      <rect x="844" y="246" width="8" height="44" fill="#4A3426" />
      <path d="M0 296Q280 268 540 304T960 282V372H0Z" fill="#294D33" />
      <text x="480" y="330" textAnchor="middle" fill="#E8F5DF" fontFamily="DM Serif Display, Georgia, serif" fontSize="34" fontStyle="italic">
        Terra Valley
      </text>
    </svg>
  );
}

export function Art01CPattern({ mono = false }: { mono?: boolean }) {
  const c1 = mono ? '#A8B0B8' : '#4E9E52';
  const c2 = mono ? '#CBD1D6' : '#8AD44D';
  const c3 = mono ? '#8F98A3' : '#35A3C6';
  const c4 = mono ? '#DDE1E6' : '#F29F3D';
  return (
    <svg viewBox="0 0 120 420" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="120" height="420" fill={mono ? '#F1F3F5' : '#EEF6EF'} />
      <circle cx="24" cy="48" r="46" fill={c1} />
      <circle cx="102" cy="116" r="54" fill={c2} />
      <circle cx="18" cy="186" r="52" fill={c3} />
      <circle cx="96" cy="256" r="46" fill={c4} />
      <circle cx="28" cy="336" r="58" fill={c1} />
      <circle cx="104" cy="396" r="48" fill={c3} />
    </svg>
  );
}

export function Art01CMockSign() {
  return (
    <svg viewBox="0 0 260 260" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="260" height="260" fill="#DDE2E6" />
      <rect x="124" y="160" width="12" height="100" fill="#212A2F" />
      <rect x="44" y="54" width="172" height="122" rx="18" fill="#1D262C" />
      <rect x="52" y="62" width="156" height="106" rx="12" fill="#4E9E52" />
      <circle cx="180" cy="82" r="34" fill="#8AD44D" opacity="0.8" />
      <circle cx="72" cy="150" r="28" fill="#35A3C6" opacity="0.75" />
      <text x="130" y="114" textAnchor="middle" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800">
        AREA MAP
      </text>
      <path d="M98 136H158M146 124L159 136L146 148" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

export function Art01CMockTote() {
  return (
    <svg viewBox="0 0 260 260" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="260" height="260" fill="#D5DADE" />
      <path d="M94 82C94 34 166 34 166 82" stroke="#EDEAE3" strokeWidth="12" fill="none" strokeLinecap="round" />
      <rect x="64" y="82" width="132" height="148" rx="6" fill="#F3F0E8" />
      <path d="M64 176Q130 144 196 176V230H64Z" fill="#4E9E52" />
      <circle cx="164" cy="204" r="32" fill="#F29F3D" opacity="0.9" />
      <circle cx="94" cy="212" r="28" fill="#35A3C6" opacity="0.9" />
      <g transform="translate(96, 90) scale(0.34)">
        <EmblemPaths />
      </g>
    </svg>
  );
}

export function Art01CMockLanyard() {
  return (
    <svg viewBox="0 0 380 120" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="380" height="120" fill="#DFE3E7" />
      <rect x="18" y="38" width="290" height="44" rx="8" fill="#FFFFFF" />
      <circle cx="74" cy="52" r="26" fill="#4E9E52" opacity="0.88" />
      <circle cx="122" cy="70" r="22" fill="#8AD44D" opacity="0.82" />
      <circle cx="248" cy="56" r="28" fill="#35A3C6" opacity="0.82" />
      <text x="182" y="66" textAnchor="middle" fill="#212A2F" fontFamily="DM Serif Display, Georgia, serif" fontSize="22" fontStyle="italic">
        Terra Valley
      </text>
      <rect x="308" y="46" width="54" height="28" rx="6" fill="#9AA3AE" />
    </svg>
  );
}

export function Art01CMockTile() {
  return (
    <svg viewBox="0 0 280 160" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="280" height="160" fill="#EEF6EF" />
      <circle cx="52" cy="40" r="78" fill="#35A3C6" />
      <circle cx="204" cy="24" r="82" fill="#8AD44D" />
      <circle cx="118" cy="148" r="86" fill="#4E9E52" />
      <circle cx="246" cy="138" r="64" fill="#F29F3D" />
    </svg>
  );
}

export function Art01CMockFlag() {
  return (
    <svg viewBox="0 0 180 420" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="180" height="420" fill="#E3E7EB" />
      <path d="M52 388V36" stroke="#212A2F" strokeWidth="7" strokeLinecap="round" />
      <path d="M55 34C138 36 146 116 144 216C142 292 132 332 56 340Z" fill="#FFFFFF" />
      <path d="M56 36C128 38 142 106 142 178C104 166 78 146 56 112Z" fill="#8AD44D" />
      <path d="M56 140C98 158 134 196 142 238C102 248 74 232 56 206Z" fill="#35A3C6" />
      <path d="M56 238C98 250 132 280 124 328L56 338Z" fill="#4E9E52" />
      <circle cx="96" cy="288" r="18" fill="#F29F3D" />
    </svg>
  );
}
