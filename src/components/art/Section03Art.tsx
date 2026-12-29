/* Pure-code editorial SVG artwork for Section 03-A (3D Product Visualization).
 * Original geometric timepiece renders with zero third-party brand names. */

export function Art03AHeroWatch() {
  return (
    <svg viewBox="0 0 380 340" preserveAspectRatio="xMidYMid meet" className="art-svg">
      <defs>
        <linearGradient id="wTi" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ECE6DC" />
          <stop offset="50%" stopColor="#B8AFA4" />
          <stop offset="100%" stopColor="#6D665F" />
        </linearGradient>
        <linearGradient id="wBand" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#72A499" />
          <stop offset="55%" stopColor="#9BC4BA" />
          <stop offset="100%" stopColor="#4F7870" />
        </linearGradient>
        <filter id="wShad" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#1A242B" floodOpacity="0.22" />
        </filter>
      </defs>
      <g filter="url(#wShad)">
        {/* Sculpted strap loop */}
        <path d="M168 88C252 60 330 100 326 176C322 252 246 286 168 256" fill="none" stroke="url(#wBand)" strokeWidth="36" strokeLinecap="round" />
        <path d="M168 88C252 60 330 100 326 176C322 252 246 286 168 256" fill="none" stroke="#FFFFFF" strokeOpacity="0.26" strokeWidth="6" strokeDasharray="8 16" />
        {/* Brushed titanium rounded case */}
        <rect x="64" y="84" width="128" height="172" rx="34" fill="url(#wTi)" stroke="#888078" strokeWidth="2" />
        {/* Orange side crown guard accent */}
        <rect x="188" y="132" width="12" height="32" rx="6" fill="#E57A35" />
        <rect x="188" y="176" width="10" height="22" rx="5" fill="#7D766F" />
        {/* Dark OLED face */}
        <rect x="76" y="96" width="104" height="148" rx="26" fill="#0F131A" />
        {/* Tactical dial rings */}
        <circle cx="128" cy="170" r="38" fill="none" stroke="#2D3746" strokeWidth="5" strokeDasharray="6 6" />
        <circle cx="128" cy="170" r="24" fill="none" stroke="#E57A35" strokeWidth="3" />
        <line x1="128" y1="170" x2="128" y2="146" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="128" y1="170" x2="146" y2="178" stroke="#E57A35" strokeWidth="3" strokeLinecap="round" />
        <circle cx="128" cy="120" r="6" fill="#57D3F5" />
        <circle cx="100" cy="220" r="5" fill="#F6CE46" />
        <circle cx="156" cy="220" r="5" fill="#3BD693" />
      </g>
    </svg>
  );
}

export function Art03AVideoThumb() {
  const watches = [
    { x: 240, band: '#282C33', caseC: '#3F444E', rot: -12, accent: '#57D3F5' },
    { x: 480, band: '#B8C0C8', caseC: '#CFD6DE', rot: 0, accent: '#FFFFFF' },
    { x: 720, band: '#538E85', caseC: '#B8AEA2', rot: 12, accent: '#E57A35' }
  ];
  return (
    <svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <defs>
        <linearGradient id="vBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B1932" />
          <stop offset="70%" stopColor="#262A3E" />
          <stop offset="100%" stopColor="#0E1117" />
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill="url(#vBg)" />
      <path d="M0 426L140 398L320 420L520 390L760 418L960 396V540H0Z" fill="#171A21" />
      {watches.map((w) => (
        <g key={w.x} transform={`translate(${w.x}, 270) rotate(${w.rot})`}>
          <rect x="-46" y="-176" width="92" height="352" rx="18" fill={w.band} />
          <rect x="-78" y="-98" width="156" height="196" rx="38" fill={w.caseC} />
          <rect x="-64" y="-84" width="128" height="168" rx="28" fill="#0A0D12" />
          <circle r="44" fill="none" stroke={w.accent} strokeWidth="4" strokeDasharray="10 8" />
          <line x1="0" y1="0" x2="0" y2="-30" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <line x1="0" y1="0" x2="24" y2="12" stroke="#E57A35" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

export function Art03AMacro({ n }: { n: 1 | 2 | 3 }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="320" height="180" fill="#0D1016" />
      {n === 1 && (
        <g transform="translate(160, 90)">
          <rect x="-54" y="-68" width="108" height="136" rx="26" fill="#2A303B" stroke="#7E8999" strokeWidth="2" />
          <circle r="32" fill="none" stroke="#E57A35" strokeWidth="3" />
          <line x1="0" y1="0" x2="0" y2="-22" stroke="#FFFFFF" strokeWidth="3" />
        </g>
      )}
      {n === 2 && (
        <g transform="translate(160, 90)">
          <rect x="-130" y="-58" width="260" height="116" rx="28" fill="none" stroke="#8C96A5" strokeWidth="3" />
          <text y="6" textAnchor="middle" fill="#AEB7C4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" letterSpacing="4">
            TITANIUM
          </text>
        </g>
      )}
      {n === 3 && (
        <g transform="translate(160, 90)">
          <path d="M-120 -70C-40 -80 60 -30 90 60L-120 80Z" fill="#323846" />
          <rect x="-24" y="-18" width="74" height="36" rx="14" fill="#E57A35" />
          <line x1="-10" y1="-12" x2="-10" y2="12" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}

export function Art03ABlueprint({ code }: { code: 'S5' | 'S4' | 'S3' }) {
  return (
    <svg viewBox="0 0 280 175" preserveAspectRatio="xMidYMid slice" className="art-svg">
      <rect width="280" height="175" fill="#FFFFFF" />
      {code === 'S5' && (
        <g fill="none" stroke="#7E8999" strokeWidth="1.6">
          <rect x="44" y="68" width="192" height="40" rx="8" />
          <rect x="104" y="34" width="72" height="106" rx="18" fill="#F2F4F7" />
          <circle cx="140" cy="87" r="24" />
          <path d="M74 44C82 28 100 22 114 28" stroke="#C23D0A" strokeWidth="2.2" />
          <path d="M206 132C198 148 180 154 166 148" stroke="#C23D0A" strokeWidth="2.2" />
        </g>
      )}
      {code === 'S4' && (
        <g fill="none" stroke="#7E8999" strokeWidth="1.5">
          <path d="M40 132C60 40 220 40 240 132Z" fill="#F4F6F9" />
          <line x1="58" y1="90" x2="222" y2="90" stroke="#C23D0A" strokeDasharray="4 4" />
          <line x1="90" y1="54" x2="90" y2="132" stroke="#C23D0A" strokeDasharray="4 4" />
          <line x1="190" y1="54" x2="190" y2="132" stroke="#C23D0A" strokeDasharray="4 4" />
          <path d="M24 96C26 68 38 48 54 38" stroke="#C23D0A" strokeWidth="2.2" />
        </g>
      )}
      {code === 'S3' && (
        <g fill="none" stroke="#7E8999" strokeWidth="1.6">
          <rect x="92" y="44" width="110" height="86" rx="28" fill="#F2F4F7" />
          <circle cx="146" cy="88" r="18" />
          <path d="M188 128L230 156" stroke="#7E8999" strokeWidth="8" strokeLinecap="round" />
          <path d="M62 128C76 146 98 152 120 148" stroke="#C23D0A" strokeWidth="2.2" />
        </g>
      )}
    </svg>
  );
}

export function Art03ATrayWatch({ mode, variant }: { mode: 'clay' | 'final'; variant: 1 | 2 | 3 }) {
  const bands = mode === 'clay' ? ['#7C8591', '#8A9684', '#6E7A89'] : ['#2D323A', '#5D6E52', '#C96D34'];
  const cases = mode === 'clay' ? ['#9EA6B0', '#A4AE9E', '#97A2B0'] : ['#3B414D', '#B8AEA2', '#D8CEC2'];
  const face = mode === 'clay' ? '#58606B' : '#0E1218';
  const accent = mode === 'clay' ? '#CBD2DC' : variant === 1 ? '#57D3F5' : variant === 2 ? '#F6CE46' : '#E57A35';
  return (
    <svg viewBox="0 0 120 140" preserveAspectRatio="xMidYMid meet" className="art-svg">
      <rect x="44" y="10" width="32" height="120" rx="10" fill={bands[variant - 1]} />
      <rect x="26" y="34" width="68" height="72" rx="18" fill={cases[variant - 1]} />
      <rect x="33" y="41" width="54" height="58" rx="14" fill={face} />
      <circle cx="60" cy="70" r="18" fill="none" stroke={accent} strokeWidth="3" strokeDasharray="5 5" />
    </svg>
  );
}
