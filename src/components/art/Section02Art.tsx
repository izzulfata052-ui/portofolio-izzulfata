/* Pure-code editorial SVG artwork for Section 02 (02-A through 02-E).
 * Original compositions with zero third-party brands or copyrighted logos. */

export function Art02AHero() {
  return (
    <svg viewBox="0 0 880 500" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="a02aSky" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#120E36" />
          <stop offset="34%" stopColor="#431E6D" />
          <stop offset="62%" stopColor="#C83E88" />
          <stop offset="100%" stopColor="#FF7A3D" />
        </linearGradient>
        <radialGradient id="a02aSun" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="48%" stopColor="#FF9E44" />
          <stop offset="100%" stopColor="#FF3B7F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="a02aRoad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1C1440" />
          <stop offset="100%" stopColor="#09071A" />
        </linearGradient>
        <linearGradient id="a02aBody" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#F0FAFF" />
          <stop offset="42%" stopColor="#A6E4FF" />
          <stop offset="78%" stopColor="#4096F0" />
          <stop offset="100%" stopColor="#1B3A9C" />
        </linearGradient>
        <linearGradient id="a02aGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0E1433" />
          <stop offset="55%" stopColor="#264C96" />
          <stop offset="100%" stopColor="#72E2FF" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="a02aBeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D6F8FF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#5ECBFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="a02aTower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#221D54" />
          <stop offset="100%" stopColor="#0D0B26" />
        </linearGradient>
        <filter id="a02aGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="a02aSunClip">
          <circle cx="292" cy="236" r="112" />
        </clipPath>
      </defs>

      <rect width="880" height="500" fill="url(#a02aSky)" />

      {/* Glowing retro-futuristic sunset disc */}
      <circle cx="292" cy="236" r="168" fill="url(#a02aSun)" opacity="0.62" />
      <g clipPath="url(#a02aSunClip)">
        <circle cx="292" cy="236" r="112" fill="url(#a02aSun)" />
        {[218, 240, 260, 278, 294, 308].map((y, idx) => (
          <rect key={y} x="160" y={y} width="264" height={3 + idx * 1.4} fill="#5E2370" opacity="0.72" />
        ))}
      </g>

      {/* Distant atmospheric skyline */}
      <g fill="#2C1A59" opacity="0.7">
        <rect x="0" y="186" width="44" height="146" />
        <rect x="52" y="148" width="52" height="184" />
        <rect x="114" y="176" width="38" height="156" />
        <rect x="424" y="138" width="56" height="194" />
        <rect x="492" y="168" width="48" height="164" />
        <rect x="556" y="116" width="64" height="216" />
        <rect x="634" y="154" width="58" height="178" />
        <rect x="708" y="96" width="74" height="236" />
        <rect x="798" y="140" width="82" height="192" />
      </g>

      {/* Midground cyberpunk glass towers with rim light */}
      <g>
        <polygon points="18,332 18,166 78,144 78,332" fill="url(#a02aTower)" />
        <line x1="78" y1="144" x2="78" y2="332" stroke="#78D6FF" strokeWidth="1.5" opacity="0.7" />
        <polygon points="88,332 88,118 148,118 148,332" fill="url(#a02aTower)" />
        <line x1="148" y1="118" x2="148" y2="332" stroke="#FF6B9E" strokeWidth="1.5" opacity="0.65" />
        <polygon points="462,332 462,150 526,130 526,332" fill="url(#a02aTower)" />
        <line x1="462" y1="150" x2="462" y2="332" stroke="#78D6FF" strokeWidth="1.6" opacity="0.7" />
        <polygon points="592,332 592,88 660,110 660,332" fill="url(#a02aTower)" />
        <line x1="592" y1="88" x2="592" y2="332" stroke="#F6CE46" strokeWidth="1.2" opacity="0.45" />
        {/* Window accent strips */}
        {[178, 198, 218, 238, 258, 278].map((y) => (
          <g key={y} opacity="0.48">
            <rect x="28" y={y} width="38" height="2.5" fill="#78D6FF" />
            <rect x="98" y={y - 26} width="36" height="2.5" fill="#FF8DB5" />
            <rect x="476" y={y - 12} width="34" height="2.5" fill="#78D6FF" />
          </g>
        ))}
      </g>

      {/* Horizon glow line */}
      <rect x="0" y="328" width="880" height="4" fill="#FF80B5" filter="url(#a02aGlow)" />

      {/* Perspective neon road grid */}
      <rect x="0" y="330" width="880" height="170" fill="url(#a02aRoad)" />
      <g stroke="#78D6FF" strokeOpacity="0.34" strokeWidth="1.2">
        {[344, 362, 384, 412, 448, 488].map((y) => (
          <line key={y} x1="0" y1={y} x2="880" y2={y} />
        ))}
        {[-220, -60, 100, 260, 420, 580, 740, 900, 1060].map((x) => (
          <line key={x} x1="292" y1="330" x2={x} y2="500" strokeOpacity="0.28" />
        ))}
      </g>

      {/* Under-car neon reflection */}
      <ellipse cx="290" cy="422" rx="224" ry="26" fill="#46B8FF" opacity="0.36" filter="url(#a02aGlow)" />
      <ellipse cx="290" cy="426" rx="196" ry="12" fill="#09071A" opacity="0.86" />

      {/* Headlight volumetric flare beam */}
      <polygon points="448,370 676,348 690,418 446,392" fill="url(#a02aBeam)" opacity="0.52" />

      {/* Magenta / cyan motion speed streaks */}
      <g strokeLinecap="round">
        <line x1="0" y1="358" x2="112" y2="352" stroke="#FF4E98" strokeWidth="4" opacity="0.72" />
        <line x1="12" y1="382" x2="96" y2="378" stroke="#78D6FF" strokeWidth="3" opacity="0.82" />
        <line x1="0" y1="406" x2="78" y2="404" stroke="#FF4E98" strokeWidth="2.5" opacity="0.58" />
        <line x1="468" y1="342" x2="640" y2="334" stroke="#78D6FF" strokeWidth="2" opacity="0.45" />
      </g>

      {/* Sleek aerodynamic sports crossover coupe */}
      <g transform="translate(46, 8)">
        {/* Rear spoiler & shadow line */}
        <path d="M52 332L86 322L92 336L54 342Z" fill="#1E2C66" />
        {/* Main sculpted body shell */}
        <path
          d="M52 384L64 340C78 328 118 302 152 292C206 276 286 276 346 296C386 310 426 326 456 346C468 354 472 368 468 386L448 398L64 402Z"
          fill="url(#a02aBody)"
        />
        {/* Lower dark aero skirt */}
        <path d="M62 388L452 384L448 400L68 404Z" fill="#0E1230" />
        <path d="M126 376L368 370" stroke="#78D6FF" strokeWidth="3" opacity="0.85" />
        {/* Sculpted character crease */}
        <path d="M88 352C176 342 308 338 440 356" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.72" fill="none" />
        <path d="M110 364C198 356 312 354 416 368" stroke="#1F4BB8" strokeWidth="2" opacity="0.6" fill="none" />
        {/* Panoramic cabin glasshouse */}
        <path
          d="M122 326C150 302 204 288 264 288C316 288 358 302 392 324L344 334L134 336Z"
          fill="url(#a02aGlass)"
        />
        <line x1="258" y1="288" x2="246" y2="334" stroke="#0F183D" strokeWidth="5" />
        <path d="M170 302C214 292 262 292 304 300" stroke="#FFFFFF" strokeWidth="2" opacity="0.5" fill="none" />
        {/* Rear glowing tail bar */}
        <rect x="60" y="346" width="38" height="8" rx="4" fill="#FF3864" filter="url(#a02aGlow)" />
        {/* Front LED headlight signature */}
        <path d="M402 346L458 352L448 362L404 358Z" fill="#FFFFFF" filter="url(#a02aGlow)" />
        <path d="M412 356L452 360" stroke="#78E8FF" strokeWidth="2.5" />
        {/* Wheel arches & alloy turbine rims */}
        {[144, 376].map((cx) => (
          <g key={cx} transform={`translate(${cx}, 394)`}>
            <circle r="40" fill="#090B1C" />
            <circle r="35" fill="#141936" stroke="#78D6FF" strokeWidth="3" />
            <circle r="24" fill="#1E2852" stroke="#D2F4FF" strokeWidth="1.6" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="0"
                x2="21"
                y2="0"
                transform={`rotate(${deg})`}
                stroke="#B8ECFF"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ))}
            <circle r="7" fill="#78D6FF" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Art02ASceneMain() {
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="a02aCity" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B1648" />
          <stop offset="55%" stopColor="#7C2C5E" />
          <stop offset="100%" stopColor="#E66A36" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#a02aCity)" />
      {/* Towers */}
      <g fill="#121130">
        <rect x="44" y="96" width="54" height="200" />
        <rect x="116" y="64" width="66" height="232" />
        <rect x="202" y="114" width="52" height="182" />
        <rect x="404" y="84" width="64" height="212" />
        <rect x="488" y="54" width="70" height="242" />
      </g>
      {/* Glowing plaza ring */}
      <ellipse cx="320" cy="274" rx="236" ry="52" fill="none" stroke="#F6CE46" strokeWidth="6" />
      <ellipse cx="320" cy="274" rx="164" ry="34" fill="none" stroke="#78D6FF" strokeWidth="4" />
      <circle cx="320" cy="252" r="24" fill="#FF6B9E" opacity="0.85" />
      <path d="M0 320Q320 260 640 320V360H0Z" fill="#0B0920" />
    </svg>
  );
}

export function Art02AStill({ n }: { n: 1 | 2 | 3 }) {
  const bg = n === 1 ? 'linear-gradient(135deg,#243B8A,#69C5F5)' : n === 2 ? 'linear-gradient(135deg,#191542,#A32B78)' : 'linear-gradient(135deg,#1B3452,#65B88E)';
  return (
    <div style={{ width: '100%', height: '100%', background: bg, position: 'relative', overflow: 'hidden' }}>
      <svg viewBox="0 0 320 200" className="art-svg">
        <circle cx={n === 2 ? 230 : 90} cy="72" r="34" fill="#FFFFFF" opacity="0.18" />
        <path d="M0 146C90 104 200 176 320 118V200H0Z" fill="#100E2B" opacity="0.65" />
        <rect x="38" y="128" width="120" height="16" rx="8" fill="#78D6FF" opacity="0.85" />
      </svg>
    </div>
  );
}

export function Art02ABadgeStrip() {
  return (
    <svg viewBox="0 0 920 104" preserveAspectRatio="xMidYMid meet" className="art-svg">
      <circle cx="62" cy="52" r="34" fill="none" stroke="#F6CE46" strokeWidth="4" />
      <line x1="34" y1="52" x2="90" y2="52" stroke="#FF6B9E" strokeWidth="5" />
      <line x1="40" y1="64" x2="84" y2="64" stroke="#F6CE46" strokeWidth="4" />
      <g fill="#E63946">
        <polygon points="132,26 154,52 132,78 150,78 172,52 150,26" />
        <polygon points="168,26 190,52 168,78 186,78 208,52 186,26" />
      </g>
      <text x="272" y="64" textAnchor="middle" fill="#78D6FF" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="26" fontWeight="800" fontStyle="italic">
        TURBO
      </text>
      <g transform="translate(348, 30)">
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={(i % 6) * 20} y={Math.floor(i / 6) * 22} width="18" height="18" fill={(i + Math.floor(i / 6)) % 2 === 0 ? '#78D6FF' : '#252B5C'} />
        ))}
      </g>
      <polygon points="512,30 546,52 512,74 532,52" fill="#F6CE46" />
      <polygon points="582,30 548,52 582,74 562,52" fill="#F6CE46" />
      <g stroke="#78D6FF" strokeWidth="5" strokeLinecap="round">
        <line x1="636" y1="74" x2="660" y2="30" />
        <line x1="658" y1="74" x2="682" y2="30" />
        <line x1="680" y1="74" x2="704" y2="30" />
      </g>
      <rect x="742" y="24" width="60" height="56" rx="8" fill="none" stroke="#78D6FF" strokeWidth="3" />
      <line x1="742" y1="42" x2="802" y2="42" stroke="#78D6FF" strokeWidth="2" />
      <line x1="742" y1="60" x2="802" y2="60" stroke="#78D6FF" strokeWidth="2" />
      <circle cx="862" cy="52" r="30" fill="#1E285A" stroke="#78D6FF" strokeWidth="4" />
      <circle cx="862" cy="52" r="12" fill="#FF6B9E" />
    </svg>
  );
}

export function Art02BHero() {
  return (
    <svg viewBox="0 0 460 390" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="a02bBackdrop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF5F7" />
          <stop offset="52%" stopColor="#FDE4EA" />
          <stop offset="100%" stopColor="#E6FAF7" />
        </linearGradient>
        <linearGradient id="a02bSilk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F7A8BE" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#8CE2DA" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="a02bGlass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F8C4CE" stopOpacity="0.88" />
          <stop offset="28%" stopColor="#FFF2F5" stopOpacity="0.96" />
          <stop offset="68%" stopColor="#F49CAE" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#DC6F89" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="a02bGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B87A6A" />
          <stop offset="35%" stopColor="#F8DFD4" />
          <stop offset="70%" stopColor="#D69B89" />
          <stop offset="100%" stopColor="#9E6254" />
        </linearGradient>
        <radialGradient id="a02bSphereA" cx="34%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#F6B8C8" />
          <stop offset="100%" stopColor="#C95978" />
        </radialGradient>
        <radialGradient id="a02bSphereB" cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#CBEFEB" />
          <stop offset="100%" stopColor="#5AAFA7" />
        </radialGradient>
        <linearGradient id="a02bTubeBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C2CBD4" />
          <stop offset="34%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#E9EEF2" />
          <stop offset="100%" stopColor="#A9B5C2" />
        </linearGradient>
        <filter id="a02bDrop" x="-25%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#7A2E44" floodOpacity="0.2" />
        </filter>
      </defs>

      <rect width="460" height="390" fill="url(#a02bBackdrop)" />

      {/* Translucent pastel silk arcs */}
      <path d="M-24 276C86 154 246 312 484 128L484 214C254 366 96 226 -24 334Z" fill="url(#a02bSilk)" />
      <path d="M-16 112C120 26 264 166 476 32L476 78C268 202 126 68 -16 154Z" fill="#FFFFFF" opacity="0.48" />

      {/* Studio spheres */}
      <circle cx="88" cy="112" r="34" fill="url(#a02bSphereA)" opacity="0.92" filter="url(#a02bDrop)" />
      <circle cx="388" cy="94" r="24" fill="url(#a02bSphereB)" opacity="0.9" filter="url(#a02bDrop)" />
      <circle cx="372" cy="316" r="40" fill="url(#a02bSphereA)" opacity="0.58" />

      {/* Studio plinth */}
      <ellipse cx="228" cy="326" rx="184" ry="26" fill="#FFFFFF" opacity="0.92" />
      <ellipse cx="228" cy="332" rx="164" ry="18" fill="#D59BAA" opacity="0.24" />

      {/* Frosted glass serum bottle with rose-gold dropper cap */}
      <g transform="translate(154, 212)" filter="url(#a02bDrop)">
        {/* Dropper bulb */}
        <path d="M-18 -134C-18 -154 18 -154 18 -134V-112H-18Z" fill="#FFF7F8" stroke="#E0C3C8" strokeWidth="1.5" />
        {/* Rose-gold collar */}
        <rect x="-24" y="-114" width="48" height="24" rx="5" fill="url(#a02bGold)" />
        <line x1="-18" y1="-102" x2="18" y2="-102" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
        {/* Shoulders */}
        <path d="M-24 -90L-50 -56L-50 86C-50 100 -38 110 -24 110H24C38 110 50 100 50 86V-56L24 -90Z" fill="url(#a02bGlass)" />
        {/* Frosted liquid meniscus */}
        <path d="M-46 -32Q0 -22 46 -32V84C46 95 36 104 24 104H-24C-36 104 -46 95 -46 84Z" fill="#D94E72" opacity="0.32" />
        {/* Minimalist frosted label */}
        <rect x="-36" y="-8" width="72" height="72" rx="6" fill="#FFFFFF" opacity="0.88" />
        <line x1="-22" y1="16" x2="22" y2="16" stroke="#B52357" strokeWidth="2.5" />
        <line x1="-16" y1="30" x2="16" y2="30" stroke="#7A8694" strokeWidth="2" />
        <line x1="-20" y1="42" x2="20" y2="42" stroke="#C5CDD6" strokeWidth="1.5" />
        {/* Glass specular strips */}
        <rect x="-38" y="-52" width="7" height="140" rx="3.5" fill="#FFFFFF" opacity="0.62" />
        <rect x="30" y="-44" width="4" height="118" rx="2" fill="#FFFFFF" opacity="0.42" />
      </g>

      {/* Three angled glossy coral / magenta lip-gloss tubes */}
      {[
        { x: 258, y: 214, rot: -11, cap: '#B52357', sheen: '#E86894', band: '#F7D2C8' },
        { x: 304, y: 204, rot: 4, cap: '#DF3F38', sheen: '#FF857D', band: '#FBE0D4' },
        { x: 350, y: 218, rot: 19, cap: '#D42868', sheen: '#F56AA0', band: '#F5C4D4' }
      ].map((t) => (
        <g key={t.x} transform={`translate(${t.x}, ${t.y}) rotate(${t.rot})`} filter="url(#a02bDrop)">
          {/* Lacquered cap */}
          <rect x="-15" y="-96" width="30" height="62" rx="7" fill={t.cap} />
          <rect x="-9" y="-90" width="5" height="48" rx="2.5" fill={t.sheen} opacity="0.72" />
          {/* Metallic collar ring */}
          <rect x="-15" y="-36" width="30" height="9" fill={t.band} />
          {/* Translucent tube body */}
          <rect x="-15" y="-27" width="30" height="106" rx="7" fill="url(#a02bTubeBody)" />
          <rect x="-11" y="4" width="22" height="68" rx="4" fill={t.cap} opacity="0.88" />
          <rect x="-8" y="-20" width="4.5" height="90" rx="2.2" fill="#FFFFFF" opacity="0.78" />
          <rect x="6" y="-12" width="2.5" height="72" rx="1.2" fill="#FFFFFF" opacity="0.45" />
        </g>
      ))}
    </svg>
  );
}

export function Art02BCompacts() {
  return (
    <svg viewBox="0 0 420 220" preserveAspectRatio="xMidYMid meet" className="art-svg">
      <defs>
        <filter id="a02bShad" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#184C48" floodOpacity="0.22" />
        </filter>
      </defs>
      {/* Open peach compact */}
      <g transform="translate(132, 114) rotate(-14)" filter="url(#a02bShad)">
        <circle r="76" fill="#21262B" />
        <circle r="60" fill="#DE885B" />
        <path d="M-40 -26A56 56 0 0 1 38 -30Z" fill="#FFFFFF" opacity="0.25" />
      </g>
      {/* Closed obsidian compact */}
      <g transform="translate(292, 118) rotate(12)" filter="url(#a02bShad)">
        <circle r="72" fill="#181C21" />
        <circle r="54" fill="none" stroke="#F5C98E" strokeWidth="2.5" opacity="0.6" />
        <text y="6" textAnchor="middle" fill="#F5C98E" fontFamily="DM Serif Display, Georgia, serif" fontSize="18" fontStyle="italic">
          Luxe
        </text>
      </g>
    </svg>
  );
}

export function Art02BTriptych({ n }: { n: 1 | 2 | 3 }) {
  if (n === 1) {
    return (
      <svg viewBox="0 0 280 210" preserveAspectRatio="xMidYMid slice" className="art-svg">
        <rect width="280" height="210" fill="#EFEFF2" />
        {[64, 108, 152, 196].map((x, i) => (
          <g key={x} transform={`rotate(${(i - 1.5) * 4} ${x} 160)`}>
            <rect x={x - 14} y="46" width="28" height="62" rx="6" fill={i % 2 === 0 ? '#B52357' : '#E35B5B'} />
            <rect x={x - 14} y="106" width="28" height="84" rx="6" fill="#FFFFFF" stroke="#CFD6DE" />
          </g>
        ))}
      </svg>
    );
  }
  if (n === 2) {
    return (
      <svg viewBox="0 0 280 210" preserveAspectRatio="xMidYMid slice" className="art-svg">
        <rect width="280" height="210" fill="#F5E9D8" />
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <rect key={deg} x="131" y="18" width="18" height="174" rx="9" transform={`rotate(${deg} 140 105)`} fill={deg % 60 === 0 ? '#C99B68' : '#25292E'} />
        ))}
        <circle cx="140" cy="105" r="24" fill="#F5E9D8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 210" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="280" height="210" fill="#68DCE0" />
      {[56, 104, 156, 208].map((x, i) => (
        <g key={x}>
          <rect x={x - 12} y="62" width="24" height="16" rx="4" fill="#FFFFFF" />
          <rect x={x - 20} y="76" width="40" height="92" rx="14" fill={['#F5E8C8', '#9AE3BE', '#F7B7C5', '#8EC7F5'][i]} />
        </g>
      ))}
    </svg>
  );
}

export function Art02CHero() {
  return (
    <svg viewBox="0 0 460 390" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="a02cSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1486D4" />
          <stop offset="56%" stopColor="#52C0F7" />
          <stop offset="100%" stopColor="#BEEEFF" />
        </linearGradient>
        <linearGradient id="a02cBoxFront" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D8292F" />
          <stop offset="65%" stopColor="#A61920" />
          <stop offset="100%" stopColor="#7C1116" />
        </linearGradient>
        <linearGradient id="a02cBoxSide" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8E151B" />
          <stop offset="100%" stopColor="#560B0F" />
        </linearGradient>
        <linearGradient id="a02cBoxTop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F04744" />
          <stop offset="100%" stopColor="#C92228" />
        </linearGradient>
        <linearGradient id="a02cGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0A8" />
          <stop offset="45%" stopColor="#F6C53B" />
          <stop offset="100%" stopColor="#C78A18" />
        </linearGradient>
        <filter id="a02cShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="22" stdDeviation="16" floodColor="#1A3C58" floodOpacity="0.34" />
        </filter>
      </defs>

      <rect width="460" height="390" fill="url(#a02cSky)" />

      {/* Sunburst volumetric rays */}
      <g fill="#FFFFFF" opacity="0.16" transform="translate(230, 198)">
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <polygon key={deg} points="0,0 -20,-320 20,-320" transform={`rotate(${deg})`} />
        ))}
      </g>

      {/* Soft sunlit clouds */}
      <g fill="#FFFFFF" opacity="0.86">
        <ellipse cx="66" cy="322" rx="84" ry="28" />
        <ellipse cx="128" cy="312" rx="46" ry="22" />
        <ellipse cx="386" cy="330" rx="88" ry="30" />
        <ellipse cx="330" cy="318" rx="44" ry="22" />
        <ellipse cx="392" cy="96" rx="56" ry="18" opacity="0.6" />
        <ellipse cx="62" cy="116" rx="48" ry="16" opacity="0.55" />
      </g>

      {/* Twin steel suspension cables */}
      <g stroke="#24303B" strokeWidth="3.5">
        <line x1="164" y1="0" x2="188" y2="112" />
        <line x1="296" y1="0" x2="274" y2="112" />
      </g>
      <circle cx="188" cy="112" r="5" fill="#D5DFE8" stroke="#24303B" strokeWidth="2" />
      <circle cx="274" cy="112" r="5" fill="#D5DFE8" stroke="#24303B" strokeWidth="2" />

      {/* 3D-shaded floating crimson-and-gold hero campaign pack */}
      <g transform="translate(230, 212) rotate(-7)" filter="url(#a02cShadow)">
        {/* Top isometric flap */}
        <polygon points="-86,-86 42,-102 102,-68 -28,-52" fill="url(#a02cBoxTop)" />
        <polygon points="-58,-89 -8,-95 48,-62 -2,-55" fill="url(#a02cGold)" opacity="0.92" />
        {/* Right shaded side panel */}
        <polygon points="42,-102 102,-68 102,94 42,66" fill="url(#a02cBoxSide)" />
        <polygon points="56,-62 88,-44 88,52 56,38" fill="#F6C53B" opacity="0.16" />
        {/* Front hero face */}
        <polygon points="-86,-86 42,-102 42,66 -86,84" fill="url(#a02cBoxFront)" />
        {/* Gold ribbon frame & seal */}
        <polygon points="-74,-72 30,-86 30,52 -74,66" fill="none" stroke="url(#a02cGold)" strokeWidth="4" />
        <polygon points="-86,2 42,-14 42,10 -86,26" fill="url(#a02cGold)" />
        <circle cx="-22" cy="-22" r="34" fill="#FFF7DE" opacity="0.96" />
        <circle cx="-22" cy="-22" r="28" fill="none" stroke="#C78A18" strokeWidth="3" />
        <polygon points="-22,-42 -15,-27 -29,-27" fill="#C4242B" />
        <rect x="-40" y="-18" width="36" height="8" rx="4" fill="#A61920" />
        <rect x="-32" y="-5" width="20" height="5" rx="2.5" fill="#C78A18" />
        {/* Specular highlight edge */}
        <line x1="42" y1="-102" x2="42" y2="66" stroke="#FFE9A3" strokeWidth="2.5" opacity="0.88" />
        <polygon points="-74,-72 -32,-78 -74,-18" fill="#FFFFFF" opacity="0.12" />
      </g>

      {/* Dynamic floating golden ribbons & sparks */}
      <path d="M52 248C94 218 118 286 154 268" stroke="url(#a02cGold)" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.88" />
      <path d="M322 146C358 118 386 176 418 152" stroke="url(#a02cGold)" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.88" />
      <g fill="#FFF2A8">
        <polygon points="108,136 112,148 124,152 112,156 108,168 104,156 92,152 104,148" />
        <polygon points="364,232 367,241 376,244 367,247 364,256 361,247 352,244 361,241" />
        <circle cx="144" cy="296" r="4" />
        <circle cx="332" cy="96" r="3.5" />
      </g>
    </svg>
  );
}

export function Art02CReel() {
  return (
    <svg viewBox="0 0 260 440" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="a02cReelBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B1316" />
          <stop offset="56%" stopColor="#3B1A1F" />
          <stop offset="100%" stopColor="#140D0E" />
        </linearGradient>
        <linearGradient id="a02cBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE9A3" stopOpacity="0.48" />
          <stop offset="72%" stopColor="#F6C53B" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F6C53B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="a02cPedTop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F5EFE6" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D7CFC4" />
        </linearGradient>
        <linearGradient id="a02cPedBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7A151B" />
          <stop offset="48%" stopColor="#B8232A" />
          <stop offset="100%" stopColor="#5C0E13" />
        </linearGradient>
      </defs>

      <rect width="260" height="440" fill="url(#a02cReelBg)" />

      {/* Warm out-of-focus retail shelves */}
      <g opacity="0.28">
        <rect x="0" y="76" width="54" height="270" fill="#593B32" />
        <rect x="206" y="76" width="54" height="270" fill="#593B32" />
        {[114, 174, 234, 294].map((y) => (
          <g key={y}>
            <rect x="8" y={y} width="38" height="32" rx="4" fill="#F6C53B" />
            <rect x="214" y={y} width="38" height="32" rx="4" fill="#E35B52" />
          </g>
        ))}
      </g>

      {/* Volumetric overhead studio spotlight */}
      <polygon points="88,0 172,0 242,368 18,368" fill="url(#a02cBeam)" />
      <ellipse cx="130" cy="364" rx="108" ry="24" fill="#F6C53B" opacity="0.18" />

      {/* Glossy retail pedestal */}
      <rect x="52" y="294" width="156" height="146" fill="url(#a02cPedBody)" />
      <rect x="52" y="294" width="156" height="8" fill="#F6C53B" />
      <ellipse cx="130" cy="294" rx="78" ry="18" fill="url(#a02cPedTop)" />
      <ellipse cx="130" cy="294" rx="48" ry="10" fill="#8E151B" opacity="0.28" />

      {/* Spotlighted hero crimson-and-gold retail pack */}
      <g transform="translate(130, 212)">
        <polygon points="-50,-62 28,-74 62,-54 -16,-42" fill="#EE4B47" />
        <polygon points="28,-74 62,-54 62,68 28,50" fill="#7C1116" />
        <polygon points="-50,-62 28,-74 28,50 -50,64" fill="#C4242B" />
        <polygon points="-40,-50 18,-60 18,40 -40,50" fill="none" stroke="#F6C53B" strokeWidth="3" />
        <polygon points="-50,4 28,-8 28,12 -50,24" fill="#F6C53B" />
        <circle cx="-11" cy="-14" r="24" fill="#FFF8E2" />
        <circle cx="-11" cy="-14" r="19" fill="none" stroke="#C78A18" strokeWidth="2.5" />
        <rect x="-24" y="-18" width="26" height="6" rx="3" fill="#A61920" />
        <rect x="-18" y="-8" width="14" height="4" rx="2" fill="#C78A18" />
        <line x1="28" y1="-74" x2="28" y2="50" stroke="#FFE9A3" strokeWidth="2" />
      </g>

      {/* Studio floor sparks */}
      <g fill="#FFF2A8" opacity="0.88">
        <circle cx="64" cy="148" r="3" />
        <circle cx="198" cy="176" r="2.5" />
        <circle cx="182" cy="116" r="2" />
      </g>
    </svg>
  );
}

export function Art02CStill({ n }: { n: 1 | 2 | 3 }) {
  return (
    <svg viewBox="0 0 180 240" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="180" height="240" fill={n === 2 ? '#1A2B3C' : '#6A1419'} />
      <circle cx="90" cy="100" r="56" fill={n === 2 ? '#C4242B' : '#F6CE46'} opacity="0.22" />
      <rect x="48" y="64" width="84" height="118" rx="12" fill="#E32B24" stroke="#F6CE46" strokeWidth="4" />
      <text x="90" y="128" textAnchor="middle" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800">
        0{n}
      </text>
    </svg>
  );
}

export function Art02DHero() {
  return (
    <svg viewBox="0 0 460 390" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <radialGradient id="a02dFilmBg" cx="56%" cy="38%" r="72%">
          <stop offset="0%" stopColor="#FFF4E6" />
          <stop offset="58%" stopColor="#F5D5B2" />
          <stop offset="100%" stopColor="#E4A86E" />
        </radialGradient>
        <linearGradient id="a02dSlate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#26201D" />
          <stop offset="100%" stopColor="#120E0D" />
        </linearGradient>
        <radialGradient id="a02dGlass" cx="38%" cy="36%" r="65%">
          <stop offset="0%" stopColor="#FFD28E" />
          <stop offset="46%" stopColor="#C23D0A" />
          <stop offset="100%" stopColor="#211815" />
        </radialGradient>
        <filter id="a02dFilmShad" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#5C280C" floodOpacity="0.26" />
        </filter>
      </defs>

      <rect width="460" height="390" fill="url(#a02dFilmBg)" />

      {/* Warm aperture ring accents */}
      <circle cx="230" cy="198" r="142" fill="none" stroke="#C23D0A" strokeWidth="2.5" opacity="0.18" />
      <circle cx="230" cy="198" r="108" fill="none" stroke="#DF5118" strokeWidth="4" opacity="0.16" />

      {/* Cinema viewfinder frame reticles */}
      <g stroke="#7A2108" strokeWidth="2.5" fill="none" opacity="0.45">
        <path d="M36 62V36H62" />
        <path d="M424 62V36H398" />
        <path d="M36 328V354H62" />
        <path d="M424 328V354H398" />
      </g>

      {/* Stylized 35mm cinema lens assembly */}
      <g transform="translate(230, 198)" filter="url(#a02dFilmShad)">
        <circle r="92" fill="url(#a02dSlate)" />
        <circle r="80" fill="none" stroke="#E3972B" strokeWidth="2" strokeDasharray="8 6" opacity="0.7" />
        <circle r="68" fill="#1B1614" stroke="#3F332D" strokeWidth="4" />
        <circle r="54" fill="url(#a02dGlass)" />
        <circle r="24" fill="#120E0D" opacity="0.82" />
        <circle cx="-18" cy="-18" r="11" fill="#FFF4E6" opacity="0.48" />
        <circle cx="20" cy="22" r="5" fill="#FFD28E" opacity="0.42" />
      </g>

      {/* Tilted production slate badge */}
      <g transform="translate(116, 294) rotate(-8)" filter="url(#a02dFilmShad)">
        <rect x="-56" y="-26" width="112" height="52" rx="8" fill="#1B1614" />
        <rect x="-56" y="-26" width="112" height="14" rx="4" fill="#C23D0A" />
        <path d="M-40 -26L-28 -12M-14 -26L-2 -12M12 -26L24 -12M38 -26L50 -12" stroke="#FFF4E6" strokeWidth="5" />
        <text x="0" y="13" textAnchor="middle" fill="#FFF4E6" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" letterSpacing="1.4">
          24FPS • RAW
        </text>
      </g>

      {/* Ratio tag */}
      <g transform="translate(342, 92)">
        <rect x="-46" y="-15" width="92" height="30" rx="15" fill="#C23D0A" />
        <text x="0" y="4" textAnchor="middle" fill="#FFF4E6" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="700">
          DOP • EDIT
        </text>
      </g>
    </svg>
  );
}

export function Art02DPackCard() {
  return (
    <svg viewBox="0 0 440 260" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="440" height="260" fill="#F8E7D4" />
      <g transform="translate(132, 130) rotate(-5)">
        <rect x="-86" y="-64" width="172" height="128" rx="12" fill="#211815" />
        <rect x="-86" y="-64" width="172" height="26" rx="6" fill="#C23D0A" />
        <path d="M-64 -64L-44 -38M-22 -64L-2 -38M20 -64L40 -38M62 -64L82 -38" stroke="#FFF4E6" strokeWidth="8" />
        <line x1="-68" y1="6" x2="68" y2="6" stroke="#F5DFCC" strokeOpacity="0.28" strokeWidth="2" />
        <line x1="-68" y1="30" x2="68" y2="30" stroke="#F5DFCC" strokeOpacity="0.28" strokeWidth="2" />
        <text x="0" y="-4" textAnchor="middle" fill="#FFF4E6" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700">
          SCENE 01 • TAKE 03
        </text>
        <text x="0" y="23" textAnchor="middle" fill="#E3972B" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700">
          CAM A • 35MM
        </text>
        <text x="0" y="48" textAnchor="middle" fill="#F5DFCC" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600">
          STMM MMTC
        </text>
      </g>
      <text x="326" y="106" textAnchor="middle" fill="#C23D0A" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="26" fontWeight="800">
        SHORT
      </text>
      <text x="326" y="138" textAnchor="middle" fill="#9F310A" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="26" fontWeight="800">
        FILM
      </text>
      <text x="326" y="170" textAnchor="middle" fill="#3D2014" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="700" letterSpacing="1.6">
        &amp; DOCU
      </text>
    </svg>
  );
}

export function Art02DStrip({ n }: { n: 1 | 2 | 3 }) {
  const cards = [
    { label: 'SEBAB AKIBAT', role: 'DOP', bg: '#211815', accent: '#E3972B' },
    { label: 'HOW IT ENDS', role: 'ASST CAM', bg: '#3A1D12', accent: '#C23D0A' },
    { label: 'PENGRAJIN', role: 'CAM & EDIT', bg: '#2A211C', accent: '#F5BE58' }
  ];
  const c = cards[n - 1];
  return (
    <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="300" height="220" fill={c.bg} />
      <g fill="#F5DFCC" opacity="0.16">
        {[18, 62, 106, 150, 194, 238].map((x) => (
          <g key={x}>
            <rect x={x} y="14" width="22" height="14" rx="3" />
            <rect x={x} y="192" width="22" height="14" rx="3" />
          </g>
        ))}
      </g>
      <rect x="26" y="42" width="248" height="136" rx="10" fill="none" stroke={c.accent} strokeWidth="2.5" opacity="0.7" />
      <circle cx="150" cy="100" r="34" fill={c.accent} opacity="0.22" />
      <text x="150" y="100" textAnchor="middle" fill="#FFF4E6" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" letterSpacing="1">
        {c.label}
      </text>
      <text x="150" y="128" textAnchor="middle" fill={c.accent} fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="700" letterSpacing="1.6">
        {c.role}
      </text>
    </svg>
  );
}

export function Art02EHero() {
  return (
    <svg viewBox="0 0 960 400" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="960" height="400" fill="#BAE9FC" />
      <g fill="#FFFFFF" opacity="0.7">
        <ellipse cx="180" cy="70" rx="68" ry="22" />
        <ellipse cx="780" cy="60" rx="76" ry="24" />
      </g>
      {/* Background pastel city */}
      <g fill="#8FD0EF">
        <rect x="44" y="150" width="90" height="250" />
        <rect x="150" y="190" width="76" height="210" />
        <rect x="760" y="140" width="110" height="260" />
        <rect x="884" y="180" width="64" height="220" />
      </g>
      {/* Schoolhouse */}
      <polygon points="500,196 710,96 920,196" fill="#465D75" />
      <rect x="528" y="196" width="364" height="204" fill="#F2E2BA" />
      <circle cx="710" cy="184" r="34" fill="#FFFFFF" stroke="#465D75" strokeWidth="6" />
      <path d="M710 184V164M710 184L724 192" stroke="#465D75" strokeWidth="4" strokeLinecap="round" />
      {/* Flagpole */}
      <line x1="710" y1="96" x2="710" y2="28" stroke="#465D75" strokeWidth="5" />
      <rect x="712" y="30" width="54" height="32" fill="#E63946" />
      <rect x="712" y="46" width="54" height="16" fill="#FFFFFF" />
      {/* Two joyful stylized students */}
      <g>
        <circle cx="614" cy="248" r="38" fill="#4F3242" />
        <circle cx="614" cy="252" r="28" fill="#F4CCAC" />
        <rect x="580" y="294" width="68" height="106" rx="14" fill="#FFFFFF" />
        <polygon points="604,294 624,294 614,344" fill="#4E6F9E" />
        <circle cx="792" cy="248" r="34" fill="#2A1F28" />
        <circle cx="792" cy="252" r="28" fill="#BA825B" />
        <rect x="758" y="294" width="68" height="106" rx="14" fill="#FFFFFF" />
        <polygon points="782,294 802,294 792,344" fill="#4E6F9E" />
      </g>
    </svg>
  );
}

export function Art02EStoryboard({ index, sketch }: { index: 1 | 2 | 3; sketch: boolean }) {
  const stroke = sketch ? '#2B3138' : 'none';
  const fillA = sketch ? '#FFFFFF' : index === 1 ? '#6EC3F0' : index === 2 ? '#98E0CE' : '#B8E5F8';
  const fillB = sketch ? '#FFFFFF' : index === 1 ? '#F2B84B' : index === 2 ? '#E8738A' : '#357CB5';
  const fillC = sketch ? '#FFFFFF' : index === 1 ? '#57A668' : index === 2 ? '#F6D448' : '#7BC47F';
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="320" height="200" fill={fillA} />
      {index === 1 && (
        <g stroke={stroke} strokeWidth={sketch ? 2.4 : 0}>
          <path d="M0 142Q100 94 210 142T320 124V200H0Z" fill={fillC} />
          <circle cx="88" cy="112" r="14" fill={fillB} />
          <rect x="74" y="128" width="28" height="44" rx="8" fill={sketch ? '#FFFFFF' : '#2D4F85'} />
          <circle cx="222" cy="108" r="14" fill={fillB} />
          <rect x="208" y="124" width="28" height="48" rx="8" fill={sketch ? '#FFFFFF' : '#D9534F'} />
          <circle cx="268" cy="54" r="24" fill={sketch ? '#FFFFFF' : '#F6CE46'} />
        </g>
      )}
      {index === 2 && (
        <g stroke={stroke} strokeWidth={sketch ? 2.4 : 0}>
          <rect x="52" y="42" width="216" height="158" rx="8" fill={sketch ? '#FFFFFF' : '#F7FAFB'} />
          <circle cx="160" cy="68" r="18" fill={sketch ? '#FFFFFF' : '#3DA37D'} />
          <path d="M150 68H170M160 58V78" stroke="#FFFFFF" strokeWidth="5" />
          {[102, 160, 218].map((x) => (
            <g key={x}>
              <circle cx={x} cy="120" r="14" fill={sketch ? '#FFFFFF' : '#F0C09B'} />
              <rect x={x - 16} y="136" width="32" height="58" rx="8" fill={fillB} />
            </g>
          ))}
        </g>
      )}
      {index === 3 && (
        <g stroke={stroke} strokeWidth={sketch ? 2.4 : 0}>
          <rect x="34" y="124" width="252" height="30" rx="14" fill={fillB} />
          <rect x="56" y="76" width="44" height="48" rx="6" fill={fillC} />
          <rect x="132" y="88" width="56" height="36" rx="6" fill={sketch ? '#FFFFFF' : '#F2AE30'} />
          <circle cx="238" cy="100" r="22" fill={sketch ? '#FFFFFF' : '#D84839'} />
          <text x="160" y="112" textAnchor="middle" fill={sketch ? '#2B3138' : '#FFFFFF'} fontFamily="IBM Plex Mono, monospace" fontSize="14" fontWeight="700" stroke="none">
            FLOW
          </text>
        </g>
      )}
    </svg>
  );
}
