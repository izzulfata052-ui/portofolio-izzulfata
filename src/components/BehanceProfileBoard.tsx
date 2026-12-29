import { useState } from 'react';
import type { ProfileInfo, ToolkitKeycap } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { ContactIcon } from './BehanceIcons';

interface BehanceProfileBoardProps {
  profile: ProfileInfo;
  isCleanView: boolean;
  copy: UiCopy['profile'];
  onOpenCv: () => void;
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
      className="bh-profile-wrap paper-band"
      aria-labelledby="profile-heading"
    >
      <div className="ed-container">
        <article className="bh-profile-board">
          <div className="bh-profile-top">
            <div className="bh-profile-lead">
              <div className="bh-avail-row">
                <p className="bh-avail-note">{copy.availability}</p>
                {!isCleanView && (
                  <button type="button" className="btn btn-dark bh-cv-trigger print-hide" onClick={onOpenCv}>
                    {copy.openCv}
                  </button>
                )}
              </div>

              <h2 id="profile-heading" className="bh-ed-h2">
                {copy.behindVisuals}
              </h2>

              <div className="bh-profile-bio">
                {profile.bio.map((line) => (
                  <p key={line} className="bh-ed-copy">
                    {line}
                  </p>
                ))}
              </div>

              <div className="bh-connect-block">
                <h3 className="bh-ledger-h3">{copy.letsConnect}</h3>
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
                          <ContactIcon id={contact.id} size={17} />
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
                          {copiedEmail ? copy.copied : 'Copy'}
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

            <figure className="bh-portrait-figure">
              <div className="bh-portrait-frame">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={`${profile.displayName}, ${profile.location}`}
                    width={480}
                    height={600}
                    loading="lazy"
                    className="bh-portrait-img"
                  />
                ) : (
                  <div className="bh-portrait-fallback">{profile.displayName}</div>
                )}
              </div>
              <figcaption className="bh-portrait-caption">
                <span>{profile.displayName}</span>
                <span>{profile.location} &middot; {profile.year}</span>
              </figcaption>
            </figure>
          </div>

          <div className="bh-profile-bottom">
            <div className="bh-ledger-col">
              <div className="bh-ledger-group">
                <h3 className="bh-ledger-h3">{copy.education}</h3>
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

              <div className="bh-ledger-group">
                <h3 className="bh-ledger-h3">{copy.toolkit}</h3>
                <div className="bh-toolkit-grid">
                  {profile.toolkit.map((tool) => (
                    <button
                      key={tool.id}
                      type="button"
                      className={`bh-tool-cell ${activeTool?.id === tool.id ? 'is-active' : ''}`}
                      title={tool.name}
                      aria-pressed={activeTool?.id === tool.id}
                      onMouseEnter={() => setActiveTool(tool)}
                      onFocus={() => setActiveTool(tool)}
                      onClick={() => setActiveTool(tool)}
                    >
                      <span className="bh-tool-code" aria-hidden="true">{tool.code}</span>
                      <span className="bh-tool-name">{tool.name}</span>
                    </button>
                  ))}
                </div>
                <p className="bh-toolkit-readout" aria-live="polite">
                  {activeTool ? `${activeTool.name}: ${activeTool.note}` : copy.toolkitHint}
                </p>
              </div>
            </div>

            <div className="bh-ledger-col">
              <div className="bh-ledger-group">
                <h3 className="bh-ledger-h3">{copy.career}</h3>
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

              <div className="bh-ledger-group">
                <h3 className="bh-ledger-h3">{copy.capabilities}</h3>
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
