import { useEffect, useRef, useState } from 'react';
import { OFFICIAL_TOOLKIT_LOGOS } from '../data/toolkitLogos';
import type { CvTrackId, ProfileInfo } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';
import { ContactIcon, QrCodeSvg } from './BehanceIcons';

interface CvModalProps {
  open: boolean;
  profile: ProfileInfo;
  soundEnabled: boolean;
  copy: UiCopy['cv'];
  onPrintCv: () => void;
  onClose: () => void;
}

const TRACK_ORDER: CvTrackId[] = ['kp', 'hybrid', 'web'];

const SHORT_TOOL_LABELS: Record<string, string> = {
  pr: 'Premiere Pro',
  ae: 'After Effects',
  vm: 'vMix Live',
  ps: 'Lightroom & Ps',
  vscode: 'VS Code',
  antigravity: 'Antigravity'
};

const PROFILE_LOGO_TOOL_NAMES = new Set([
  'vMix Live',
  'Premiere Pro',
  'After Effects',
  'Lightroom',
  'VS Code',
  'Visual Studio Code',
  'Antigravity'
]);

export function CvModal({
  open,
  profile,
  soundEnabled,
  copy,
  onPrintCv,
  onClose
}: CvModalProps) {
  const [track, setTrack] = useState<CvTrackId>('kp');
  const [styleMode, setStyleMode] = useState<'profile' | 'ats'>('profile');
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeTrack = copy.tracks[track];
  const photoSrc = profile.avatarUrl || '/media/ingested/profile-avatar.webp';

  return (
    <div
      className="cv-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="cv-modal-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-modal-title"
      >
        <div className="cv-modal-toolbar print-hide">
          <div className="cv-toolbar-left">
            <strong id="cv-modal-title" className="cv-toolbar-title">
              {copy.dialogLabel}
            </strong>
            <div className="cv-toolbar-controls">
              <div className="cv-track-tabs" role="tablist" aria-label={copy.trackSwitcherAria}>
                {TRACK_ORDER.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={track === id}
                    className={`cv-track-btn ${track === id ? 'is-active' : ''}`}
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setTrack(id);
                    }}
                  >
                    {copy.tracks[id].label}
                  </button>
                ))}
              </div>
              <div className="cv-style-tabs" role="group" aria-label={copy.styleSwitcherAria}>
                <button
                  type="button"
                  data-style="profile"
                  aria-pressed={styleMode === 'profile'}
                  className={`cv-style-btn ${styleMode === 'profile' ? 'is-active' : ''}`}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setStyleMode('profile');
                  }}
                >
                  {copy.styleProfile}
                </button>
                <button
                  type="button"
                  data-style="ats"
                  aria-pressed={styleMode === 'ats'}
                  className={`cv-style-btn ${styleMode === 'ats' ? 'is-active' : ''}`}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setStyleMode('ats');
                  }}
                >
                  {copy.styleAts}
                </button>
              </div>
            </div>
          </div>
          <div className="cv-toolbar-actions">
            <button type="button" className="btn btn-cobalt" onClick={onPrintCv}>
              {copy.printBtn}
            </button>
            <button ref={closeRef} type="button" className="btn btn-light" onClick={onClose}>
              {copy.close}
            </button>
          </div>
        </div>

        <article
          className="cv-sheet"
          data-cv-track={track}
          data-cv-style={styleMode}
          aria-label={copy.dialogLabel}
        >
          <header className="cv-header">
            <div className="cv-header-main">
              <h2 className="cv-name">Izzulfata Ahsan As Sidqy</h2>
              <p className="cv-sub">{copy.fullNameSub}</p>
              <p className="cv-role">{activeTrack.roleLine}</p>

              <div className="cv-contact-grid">
                <a className="cv-contact-item" href="mailto:izzulfata052@gmail.com">
                  <span className="cv-contact-icon" aria-hidden="true">
                    <ContactIcon id="email" size={13} />
                  </span>
                  <span>izzulfata052@gmail.com</span>
                </a>
                <a
                  className="cv-contact-item"
                  href="https://wa.me/6288233790806"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="cv-contact-icon" aria-hidden="true">
                    <ContactIcon id="whatsapp" size={13} />
                  </span>
                  <span>088233790806</span>
                </a>
                <a
                  className="cv-contact-item"
                  href="https://instagram.com/izzulft"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="cv-contact-icon" aria-hidden="true">
                    <ContactIcon id="instagram" size={13} />
                  </span>
                  <span>@izzulft</span>
                </a>
                <a
                  className="cv-contact-item"
                  href="https://github.com/izzulfata052-ui"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="cv-contact-icon" aria-hidden="true">
                    <ContactIcon id="github" size={13} />
                  </span>
                  <span>github.com/izzulfata052-ui</span>
                </a>
              </div>
            </div>

            <div className="cv-id-card">
              <div className="cv-id-head">
                <span>STMM MMTC</span>
                <span className="cv-id-year">{profile.year}</span>
              </div>
              <div className="cv-id-photo">
                <img
                  src={photoSrc}
                  alt={`${profile.displayName} portrait`}
                  width={96}
                  height={106}
                />
              </div>
              <div className="cv-id-foot">
                <strong>{profile.displayName}</strong>
              </div>
            </div>
          </header>

          <section className="cv-section cv-summary-section">
            <h3 className="cv-h3">{copy.summaryHeading}</h3>
            <p className="cv-p">{activeTrack.summaryText}</p>
          </section>

          <div className="cv-grid">
            <div className="cv-col-main">
              <section className="cv-section">
                <h3 className="cv-h3">{copy.experienceHeading}</h3>
                <ul className="cv-tl-list">
                  {activeTrack.experience.map((item) => (
                    <li key={`${item.org}-${item.title}`} className="cv-tl-row">
                      <span className="cv-tl-period">{item.period}</span>
                      <div className="cv-tl-body">
                        <div className="cv-tl-head">
                          <strong>{item.org}</strong>
                          <span className="cv-tl-inline-period">{item.period}</span>
                        </div>
                        <div className="cv-entry-role">{item.title}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="cv-section">
                <h3 className="cv-h3">{copy.projectsHeading}</h3>
                <ul className="cv-list">
                  {activeTrack.projects.map((proj) => (
                    <li key={proj.title} className="cv-entry">
                      <div className="cv-entry-head">
                        <strong>{proj.title}</strong>
                        <span className="cv-role-tag">{proj.role}</span>
                      </div>
                      <div className="cv-entry-note">{proj.note}</div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="cv-col-side">
              <section className="cv-section">
                <h3 className="cv-h3">{copy.educationHeading}</h3>
                <ul className="cv-tl-list">
                  {profile.education.map((edu) => {
                    const lines = edu.period.split('\n');
                    const flatPeriod = lines.join(' - ');
                    return (
                      <li key={edu.id} className="cv-tl-row">
                        <span className="cv-tl-period">
                          <span className="cv-tl-year-top">{lines[0]}</span>
                          {lines[1] && <span className="cv-tl-year-sub">{lines[1]}</span>}
                        </span>
                        <div className="cv-tl-body">
                          <div className="cv-tl-head">
                            <strong>{edu.organization}</strong>
                            <span className="cv-tl-inline-period">{flatPeriod}</span>
                          </div>
                          <div className="cv-entry-role">{edu.title}</div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>

              <section className="cv-section">
                <h3 className="cv-h3">{copy.toolsHeading}</h3>
                <div className="cv-toolkit-logos">
                  {profile.toolkit.map((tool) => {
                    const asset = OFFICIAL_TOOLKIT_LOGOS[tool.id];
                    return (
                      <div key={tool.id} className="cv-tk-item">
                        <span
                          className={`cv-tk-icon cv-tk-icon--${tool.id}`}
                          style={{
                            background: asset?.surface ?? '#0E1014',
                            padding: asset ? (tool.id === 'vm' ? '1px 2px' : tool.id === 'vscode' || tool.id === 'antigravity' ? '2.5px' : '0px') : '0px'
                          }}
                          aria-hidden="true"
                        >
                          {asset ? (
                            <img
                              src={asset.src}
                              alt=""
                              width={asset.width}
                              height={asset.height}
                              draggable={false}
                              className="cv-tk-logo-img"
                            />
                          ) : (
                            <strong>{tool.code}</strong>
                          )}
                        </span>
                        <span className="cv-tk-label">{SHORT_TOOL_LABELS[tool.id] ?? tool.name}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="cv-chips">
                  {(styleMode === 'profile'
                    ? activeTrack.tools.filter((tag) => !PROFILE_LOGO_TOOL_NAMES.has(tag))
                    : activeTrack.tools
                  ).map((tag) => (
                    <span key={tag} className="cv-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </section>

              <section className="cv-section">
                <h3 className="cv-h3">{copy.capabilitiesHeading}</h3>
                <ul className="cv-caps">
                  {activeTrack.capabilities.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>
              </section>

              <div className="cv-qr-box">
                <QrCodeSvg value="https://wa.me/6288233790806" size={48} label={copy.qrCaption} />
                <div className="cv-qr-text">
                  <strong>{copy.qrCaption}</strong>
                  <span>088233790806</span>
                </div>
              </div>
            </aside>
          </div>

          <footer className="cv-sheet-footer">
            <span>Izzulfata Ahsan As Sidqy &middot; STMM &quot;MMTC&quot; Yogyakarta</span>
            <span>{copy.availabilityNote}</span>
          </footer>
        </article>
      </div>
    </div>
  );
}
