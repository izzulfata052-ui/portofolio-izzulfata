import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProfileInfo, ToolkitKeycap } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';
import { ContactIcon } from './BehanceIcons';
import { LanyardBadge } from './LanyardBadge';

gsap.registerPlugin(ScrollTrigger);

interface BehanceProfileBoardProps {
  profile: ProfileInfo;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['profile'];
  onOpenCv: () => void;
}

const KEY_LED_TOKENS = [
  'var(--accent-crimson)',
  'var(--accent-amber)',
  'var(--accent-steel)',
  'var(--accent-crimson)',
  'var(--accent-amber)',
  'var(--accent-steel)'
];

const OFFICIAL_TOOLKIT_LOGOS: Record<string, { src: string; width: number; height: number; surface: string; pad?: string }> = {
  pr: { src: '/media/logos/adobe-pr.svg', width: 60, height: 60, surface: '#00005B', pad: '0px' },
  ae: { src: '/media/logos/adobe-ae.svg', width: 60, height: 60, surface: '#00005B', pad: '0px' },
  vm: { src: '/media/logos/vmix-logo.png', width: 280, height: 106, surface: '#FFFFFF', pad: '6px' },
  ps: { src: '/media/logos/adobe-lr.svg', width: 60, height: 60, surface: '#001E36', pad: '0px' },
  d3: { src: '/media/logos/threejs.svg', width: 48, height: 48, surface: '#0B0A09', pad: '10px' },
  dev: { src: '/media/logos/react.svg', width: 48, height: 48, surface: '#0E1621', pad: '9px' }
};

function ToolkitGlyph({ tool }: { tool: ToolkitKeycap }) {
  const asset = OFFICIAL_TOOLKIT_LOGOS[tool.id];
  if (!asset) return <strong>{tool.code}</strong>;
  return (
    <img
      src={asset.src}
      alt={tool.name}
      width={asset.width}
      height={asset.height}
      loading="lazy"
      draggable={false}
      className={`tk-logo-img tk-logo-img--${tool.id}`}
    />
  );
}

export function BehanceProfileBoard({
  profile,
  motionPaused,
  soundEnabled,
  copy,
  onOpenCv
}: BehanceProfileBoardProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeTool, setActiveTool] = useState<ToolkitKeycap | null>(null);
  const toolkitGridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = toolkitGridRef.current;
    if (!grid) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || motionPaused) return;
    const cards = Array.from(grid.querySelectorAll<HTMLButtonElement>('.bh-keycap-3d'));
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0.25, y: 24, rotateX: -34, scale: 0.9, transformPerspective: 760 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.68,
          stagger: 0.065,
          ease: 'back.out(1.45)',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: grid,
            start: 'top 88%',
            once: true
          }
        }
      );
    }, grid);
    return () => ctx.revert();
  }, [motionPaused]);

  const handleKeycapMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (motionPaused || !window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const rY = (px - 0.5) * 26;
    const rX = (0.5 - py) * 26;
    el.style.setProperty('--spot-x', `${Math.round(px * 100)}%`);
    el.style.setProperty('--spot-y', `${Math.round(py * 100)}%`);
    gsap.to(el, {
      rotateX: rX,
      rotateY: rY,
      y: -5,
      scale: 1.06,
      transformPerspective: 760,
      duration: 0.22,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  };

  const handleKeycapLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    gsap.to(el, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      scale: 1,
      duration: 0.55,
      ease: 'elastic.out(1, 0.45)',
      overwrite: 'auto'
    });
  };

  const handleKeycapClick = (e: React.MouseEvent<HTMLButtonElement>, tool: ToolkitKeycap) => {
    playRelayClick(soundEnabled);
    setActiveTool(tool);
    if (!motionPaused && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        e.currentTarget,
        { scale: 0.92, y: 1 },
        { scale: 1.04, y: -4, duration: 0.45, ease: 'elastic.out(1, 0.42)', overwrite: 'auto' }
      );
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2600);
  };

  return (
    <section
      id="behind-the-visuals"
      className="bh-profile-wrap"
      aria-labelledby="profile-heading"
    >
      <div className="ed-container">
        <article className="bh-profile-board matted-card">
          <div className="bh-profile-top">
            <div className="stack-grid" style={{ gap: 16 }}>
              <div className="bh-avail-row">
                <span className="bh-avail-pill">
                  <span className="bh-avail-dot" aria-hidden="true" />
                  <span>{copy.availability}</span>
                </span>
                <button type="button" className="btn btn-dark bh-cv-trigger print-hide" onClick={onOpenCv}>
                  {copy.openCv}
                </button>
              </div>

              <h2 id="profile-heading" className="bh-ed-h2">
                {copy.behindVisuals}
              </h2>

              {profile.bio.map((line) => (
                <p key={line} className="bh-ed-copy">
                  {line}
                </p>
              ))}

              <div className="stack-grid" style={{ gap: 6, marginTop: 14 }}>
                <h3 className="bh-ed-h2" style={{ fontSize: 'clamp(1.35rem, 1.15rem + 0.7vw, 1.8rem)', marginBottom: 4 }}>
                  {copy.letsConnect}
                </h3>

                <div className="bh-bare-connect">
                  {profile.contacts.map((contact) => (
                    <div key={contact.id} className="bh-bare-row">
                      <a
                        href={contact.href}
                        className="bh-bare-link"
                        target={contact.external ? '_blank' : undefined}
                        rel={contact.external ? 'noopener noreferrer' : undefined}
                      >
                        <span className="bh-bare-icon-svg" aria-hidden="true">
                          <ContactIcon id={contact.id} size={20} />
                        </span>
                        <span>
                          <span className="sr-only">{contact.label}: </span>
                          {contact.value}
                        </span>
                      </a>
                      {contact.id === 'email' && (
                        <button
                          type="button"
                          className="bh-bare-copy-icon print-hide"
                          aria-label={copiedEmail ? copy.copied : copy.copyEmail}
                          title={copiedEmail ? copy.copied : copy.copyEmail}
                          onClick={() => handleCopy(contact.value)}
                        >
                          {copiedEmail ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--state-ok)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="9" y="9" width="13" height="13" rx="2" />
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <p className="sr-only" aria-live="polite">
                  {copiedEmail ? copy.copiedAnnouncement : ''}
                </p>
              </div>
            </div>

            <div className="bh-lanyard-stage">
              <LanyardBadge profile={profile} />
            </div>
          </div>

          <div className="bh-profile-bottom">
            <div className="stack-grid" style={{ gap: 30 }}>
              <div>
                <h3 className="bh-ed-h2" style={{ fontSize: 'clamp(1.35rem, 1.15rem + 0.65vw, 1.75rem)', marginBottom: 16 }}>
                  {copy.education}
                </h3>
                <ul className="bh-tl-list">
                  {profile.education.map((edu) => {
                    const lines = edu.period.split('\n');
                    return (
                      <li key={edu.id} className="bh-tl-row">
                        <span className="bh-tl-dates">
                          <span className="bh-tl-year-top">{lines[0]}</span>
                          {lines[1] && <span className="bh-tl-year-sub">{lines[1]}</span>}
                        </span>
                        <div className="bh-tl-content">
                          <span className="bh-tl-org">{edu.organization}</span>
                          <span className="bh-tl-role">{edu.title}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h3 className="bh-ed-h2" style={{ fontSize: 'clamp(1.35rem, 1.15rem + 0.65vw, 1.75rem)', marginBottom: 16 }}>
                  {copy.toolkit}
                </h3>
                <div ref={toolkitGridRef} className="bh-toolkit-grid">
                  {profile.toolkit.map((tool, idx) => {
                    const asset = OFFICIAL_TOOLKIT_LOGOS[tool.id];
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        className={`bh-keycap-3d ${activeTool?.id === tool.id ? 'is-active' : ''}`}
                        style={{
                          ['--key-led' as string]: KEY_LED_TOKENS[idx % KEY_LED_TOKENS.length]
                        }}
                        title={tool.name}
                        aria-label={tool.id === 'd3' || tool.id === 'dev' ? tool.name : `${tool.code} ${tool.name}`}
                        aria-pressed={activeTool?.id === tool.id}
                        onPointerMove={handleKeycapMove}
                        onPointerLeave={handleKeycapLeave}
                        onMouseEnter={() => setActiveTool(tool)}
                        onFocus={() => setActiveTool(tool)}
                        onClick={(e) => handleKeycapClick(e, tool)}
                      >
                        <span
                          className="bh-keycap-inner bh-keycap-inner--logo"
                          style={{
                            background: asset?.surface ?? '#0E1014',
                            padding: asset?.pad ?? '4px'
                          }}
                          aria-hidden="true"
                        >
                          <ToolkitGlyph tool={tool} />
                        </span>
                        <span className="bh-keycap-sheen" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
                <p className="bh-toolkit-readout" aria-live="polite">
                  {activeTool ? `${activeTool.name} \u00b7 ${activeTool.note}` : copy.toolkitHint}
                </p>
              </div>
            </div>

            <div className="stack-grid" style={{ gap: 30 }}>
              <div>
                <h3 className="bh-ed-h2" style={{ fontSize: 'clamp(1.35rem, 1.15rem + 0.65vw, 1.75rem)', marginBottom: 16 }}>
                  {copy.career}
                </h3>
                <ul className="bh-tl-list">
                  {profile.career.map((item) => {
                    const lines = item.period.split('\n');
                    return (
                      <li key={item.id} className="bh-tl-row">
                        <span className="bh-tl-dates">
                          <span className="bh-tl-year-top">{lines[0]}</span>
                          {lines[1] && <span className="bh-tl-year-sub">{lines[1]}</span>}
                        </span>
                        <div className="bh-tl-content">
                          <span className="bh-tl-org">{item.organization}</span>
                          <span className="bh-tl-role">{item.title}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h3 className="bh-ed-h2" style={{ fontSize: 'clamp(1.35rem, 1.15rem + 0.65vw, 1.75rem)', marginBottom: 16 }}>
                  {copy.capabilities}
                </h3>
                <div className="bh-caps-split">
                  <ul className="bh-bare-caps-col">
                    {profile.capabilities.slice(0, 4).map((cap) => (
                      <li key={cap}>{cap}</li>
                    ))}
                  </ul>
                  <ul className="bh-bare-caps-col">
                    {profile.capabilities.slice(4).map((cap) => (
                      <li key={cap}>{cap}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
