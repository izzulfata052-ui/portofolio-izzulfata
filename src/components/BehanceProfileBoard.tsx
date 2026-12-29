import { useState } from 'react';
import type { ProfileInfo, ToolkitKeycap } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { ContactIcon } from './BehanceIcons';
import { LanyardBadge } from './LanyardBadge';

interface BehanceProfileBoardProps {
  profile: ProfileInfo;
  isCleanView: boolean;
  copy: UiCopy['profile'];
  onOpenCv: () => void;
}

const CLAY_TILTS = ['-5deg', '6deg', '11deg', '-4deg', '4deg', '7deg'];

function ToolkitGlyph({ tool }: { tool: ToolkitKeycap }) {
  if (tool.id === 'd3') {
    return (
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
        <circle cx="23" cy="23" r="6.2" fill="currentColor" />
        <ellipse cx="23" cy="23" rx="16.5" ry="7.6" transform="rotate(-24 23 23)" stroke="currentColor" strokeWidth="3.2" />
        <ellipse cx="23" cy="23" rx="16.5" ry="7.6" transform="rotate(36 23 23)" stroke="currentColor" strokeWidth="3.2" strokeOpacity="0.9" />
      </svg>
    );
  }
  if (tool.id === 'br') {
    return (
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="brStrokeGrad" x1="8" y1="34" x2="38" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3BF0FF" />
            <stop offset="48%" stopColor="#C46CFF" />
            <stop offset="100%" stopColor="#FFB84D" />
          </linearGradient>
        </defs>
        <path d="M9 33C12 20 22 11 37 10C31 18 28 26 22 31C16.5 35.5 11.5 36.2 9 33Z" fill="url(#brStrokeGrad)" />
        <path d="M12 29C17 24 24 19 32 14" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (tool.id === 'dev') {
    return (
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
        <path d="M16 14L8 23L16 32" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 14L38 23L30 32" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M25.5 11L20.5 35" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    );
  }
  return <strong>{tool.code}</strong>;
}

export function BehanceProfileBoard({ profile, isCleanView, copy, onOpenCv }: BehanceProfileBoardProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeTool, setActiveTool] = useState<ToolkitKeycap | null>(null);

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
      <article className="bh-profile-board matted-card">
        <div className="bh-profile-top">
          <div className="stack-grid" style={{ gap: 16 }}>
            <div className="bh-avail-row">
              <span className="bh-avail-pill">
                <span className="bh-avail-dot" aria-hidden="true" />
                <span>{copy.availability}</span>
              </span>
              {!isCleanView && (
                <button type="button" className="btn btn-dark bh-cv-trigger print-hide" onClick={onOpenCv}>
                  {copy.openCv}
                </button>
              )}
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
                    {contact.id === 'email' && !isCleanView && (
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
              <div className="bh-toolkit-grid">
                {profile.toolkit.map((tool, idx) => (
                  <button
                    key={tool.id}
                    type="button"
                    className={`bh-keycap-3d ${activeTool?.id === tool.id ? 'is-active' : ''}`}
                    style={{
                      background: tool.bg,
                      color: tool.fg,
                      ['--clay-rot' as string]: CLAY_TILTS[idx % CLAY_TILTS.length]
                    }}
                    title={tool.name}
                    aria-label={tool.id === 'd3' || tool.id === 'br' || tool.id === 'dev' ? tool.name : `${tool.code} ${tool.name}`}
                    aria-pressed={activeTool?.id === tool.id}
                    onMouseEnter={() => setActiveTool(tool)}
                    onFocus={() => setActiveTool(tool)}
                    onClick={() => setActiveTool(tool)}
                  >
                    <span className="bh-keycap-inner" aria-hidden="true">
                      <ToolkitGlyph tool={tool} />
                    </span>
                    <span className="bh-keycap-tip" aria-hidden="true">
                      {tool.name}
                    </span>
                  </button>
                ))}
              </div>
              <p className="bh-toolkit-readout" aria-live="polite">
                {activeTool ? activeTool.name : copy.toolkitHint}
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
    </section>
  );
}
