import { useEffect, useRef, useState } from 'react';
import type { CvTrackId, ProfileInfo } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';
import { QrCodeSvg } from './BehanceIcons';

interface CvModalProps {
  open: boolean;
  profile: ProfileInfo;
  soundEnabled: boolean;
  copy: UiCopy['cv'];
  onPrintCv: () => void;
  onClose: () => void;
}

const TRACK_ORDER: CvTrackId[] = ['kp', 'hybrid', 'web'];

export function CvModal({
  open,
  profile,
  soundEnabled,
  copy,
  onPrintCv,
  onClose
}: CvModalProps) {
  const [track, setTrack] = useState<CvTrackId>('kp');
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

        <article className="cv-sheet" data-cv-track={track} aria-label={copy.dialogLabel}>
          <header className="cv-header">
            <div className="cv-header-main">
              <h2 className="cv-name">Izzulfata Ahsan As Sidqy</h2>
              <p className="cv-sub">{copy.fullNameSub}</p>
              <p className="cv-role">{activeTrack.roleLine}</p>
            </div>
            <div className="cv-contact-col">
              <a href="mailto:izzulfata052@gmail.com">izzulfata052@gmail.com</a>
              <a href="https://wa.me/6288233790806" target="_blank" rel="noopener noreferrer">
                WhatsApp: 088233790806
              </a>
              <a href="https://instagram.com/izzulft" target="_blank" rel="noopener noreferrer">
                Instagram: @izzulft
              </a>
              <a href="https://github.com/izzulfata052-ui" target="_blank" rel="noopener noreferrer">
                github.com/izzulfata052-ui
              </a>
              <a href="https://dhanisproduction.vercel.app" target="_blank" rel="noopener noreferrer">
                dhanisproduction.vercel.app
              </a>
            </div>
          </header>

          <section className="cv-section">
            <h3 className="cv-h3">{copy.summaryHeading}</h3>
            <p className="cv-p">{activeTrack.summaryText}</p>
          </section>

          <div className="cv-grid">
            <div className="cv-col-main">
              <section className="cv-section">
                <h3 className="cv-h3">{copy.experienceHeading}</h3>
                <ul className="cv-list">
                  {activeTrack.experience.map((item) => (
                    <li key={`${item.org}-${item.title}`} className="cv-entry">
                      <div className="cv-entry-head">
                        <strong>{item.org}</strong>
                        <span className="cv-period">{item.period}</span>
                      </div>
                      <div className="cv-entry-role">{item.title}</div>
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
                <ul className="cv-list">
                  {profile.education.map((edu) => (
                    <li key={edu.id} className="cv-entry">
                      <strong>{edu.organization}</strong>
                      <div className="cv-entry-role">{edu.title}</div>
                      <span className="cv-period">{edu.period.replace(/\n/g, ' - ')}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="cv-section">
                <h3 className="cv-h3">{copy.toolsHeading}</h3>
                <div className="cv-chips">
                  {activeTrack.tools.map((tag) => (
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
                <QrCodeSvg value="https://wa.me/6288233790806" size={56} label={copy.qrCaption} />
                <span>{copy.qrCaption}</span>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </div>
  );
}
