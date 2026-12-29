import type { ReactElement } from 'react';

export function MailIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </svg>
  );
}

export function PinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-6.5-5.8-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.2-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

export function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="currentColor" />
      <circle cx="7.8" cy="8.2" r="1.4" fill="#FFFFFF" />
      <rect x="6.5" y="10.8" width="2.6" height="6.8" rx="0.4" fill="#FFFFFF" />
      <path d="M11.2 10.8h2.5v1c.5-.8 1.5-1.3 2.7-1.3 2.1 0 3.2 1.3 3.2 3.5v3.6H17v-3.2c0-1.1-.4-1.7-1.3-1.7-1 0-1.5.7-1.5 1.7v3.2h-2.6v-6.8z" fill="#FFFFFF" />
    </svg>
  );
}

export function BehanceIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="currentColor" />
      <text x="12" y="15.8" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800" fontFamily="system-ui, sans-serif">
        Bē
      </text>
    </svg>
  );
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.4 9.2c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .5.4.8 1.2 1.6 2 2 .2.1.4.1.5 0l.6-.5c.2-.1.4-.2.6-.1l1.5.7c.2.1.4.3.4.5v.5c0 .3-.2.6-.5.8-.5.3-1.3.4-2.4 0-1.6-.6-3.2-2.2-3.9-3.9-.4-1-.3-1.9 0-2.4Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function ContactIcon({ id, size = 18 }: { id: 'email' | 'location' | 'instagram' | 'whatsapp' | 'github' | 'linkedin' | 'behance'; size?: number }) {
  switch (id) {
    case 'email':
      return <MailIcon size={size} />;
    case 'location':
      return <PinIcon size={size} />;
    case 'instagram':
      return <InstagramIcon size={size} />;
    case 'whatsapp':
      return <WhatsAppIcon size={size} />;
    case 'github':
      return <GitHubIcon size={size} />;
    case 'linkedin':
      return <LinkedInIcon size={size} />;
    case 'behance':
      return <BehanceIcon size={size} />;
  }
}

export function SmileyIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="20" stroke="#212A2F" strokeWidth="3.4" />
      <circle cx="17.5" cy="19" r="2.6" fill="#212A2F" />
      <circle cx="30.5" cy="19" r="2.6" fill="#212A2F" />
      <path
        d="M15.5 27.5C17.4 31.8 20.5 34 24 34C27.5 34 30.6 31.8 32.5 27.5"
        stroke="#212A2F"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PointerCursorSvg({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M8 6L32 16.5L21 20.5L17 31.5L8 6Z"
        fill="#FFFFFF"
        stroke="#212A2F"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CurvedArrowSvg({ flip = false, color = '#212A2F' }: { flip?: boolean; color?: string }) {
  return (
    <svg
      width="62"
      height="36"
      viewBox="0 0 62 36"
      fill="none"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <path d="M4 8C20 4 42 12 52 28" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M45 27L53 29L54 20" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function QrCodeSvg({ seed = 1, size = 46 }: { seed?: number; size?: number }) {
  const cells: ReactElement[] = [];
  const n = 9;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const inTL = r < 3 && c < 3;
      const inTR = r < 3 && c >= n - 3;
      const inBL = r >= n - 3 && c < 3;
      let filled = false;
      if (inTL || inTR || inBL) {
        const lr = inBL ? r - (n - 3) : r;
        const lc = inTR ? c - (n - 3) : c;
        filled = lr === 0 || lr === 2 || lc === 0 || lc === 2 || (lr === 1 && lc === 1);
      } else {
        filled = ((r * 13 + c * 7 + seed * 17) % 5) < 2;
      }
      if (filled) {
        cells.push(<rect key={`${r}-${c}`} x={2 + c * 4} y={2 + r * 4} width="3.6" height="3.6" rx="0.5" fill="#212A2F" />);
      }
    }
  }
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" style={{ background: '#FFFFFF', borderRadius: 6, padding: 2, flexShrink: 0 }} aria-hidden="true">
      {cells}
    </svg>
  );
}
