import { useEffect, useRef } from 'react';
import type { ProfileInfo } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { QrCodeSvg } from './BehanceIcons';

interface CvModalProps {
  open: boolean;
  profile: ProfileInfo;
  copy: UiCopy['cv'];
  onPrintCv: () => void;
  onClose: () => void;
}

const SELECTED_PROJECTS = [
  {
    title: 'SEBAB AKIBAT (Short Film)',
    role: 'Director of Photography',
    note: 'Narrative lighting and camera framing (STMM MMTC Yogyakarta)'
  },
  {
    title: "HOW'S IT GOING TO END (Short Film)",
    role: 'Assistant Camera',
    note: 'Cinema rig build, wireless monitor, and on-set camera support'
  },
  {
    title: 'Dokumenter Garis Tangan Pengrajin',
    role: 'Camera Person & Online Editor',
    note: 'Field camera capture and documentary online assembly'
  },
  {
    title: 'Podcast Ningkost Eps 1 "Gacoan" & 3 Shorts',
    role: 'Video Editor, Colorist & Shorts Editor',
    note: 'Full episode grade plus 1080x1920 vertical social reels'
  },
  {
    title: 'ILM Balik Botolnya & Algoritma Scroll',
    role: 'Motion Designer & Animator',
    note: '1080p25 subtitled PSA & 16:9 kinetic explainer animations'
  },
  {
    title: 'Bukanofficial Archive',
    role: 'Stage & Editorial Photographer',
    note: 'M4HAKAL, The Lucy, Numinous Crew, Showklik 2025, Petak Umpet, Inaugurasi 2026'
  },
  {
    title: 'Dhanis Production & Unit Studio M4hakal',
    role: 'Web Developer',
    note: 'dhanisproduction.vercel.app (1,000+ events, catalog, Dhanis AI, PostgreSQL)'
  }
];

const TOOL_TAGS = [
  'vMix Live',
  'OBS Studio',
  'Multi-Cam',
  'Premiere Pro',
  'After Effects',
  'EffectCraft',
  'Photoshop',
  'Sony ILCE-6300',
  'JavaScript',
  'PostgreSQL',
  'React 19',
  'TypeScript',
  'GSAP',
  'Three.js'
];

export function CvModal({ open, profile, copy, onPrintCv, onClose }: CvModalProps) {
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
          <strong id="cv-modal-title" className="cv-toolbar-title">
            {copy.dialogLabel}
          </strong>
          <div className="cv-toolbar-actions">
            <button type="button" className="btn btn-cobalt" onClick={onPrintCv}>
              {copy.printBtn}
            </button>
            <button ref={closeRef} type="button" className="btn btn-light" onClick={onClose}>
              {copy.close}
            </button>
          </div>
        </div>

        <article className="cv-sheet" aria-label={copy.dialogLabel}>
          <header className="cv-header">
            <div className="cv-header-main">
              <h2 className="cv-name">Izzulfata Ahsan As Sidqy</h2>
              <p className="cv-sub">{copy.fullNameSub}</p>
              <p className="cv-role">{profile.roleLine}</p>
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
            <p className="cv-p">{copy.summaryText}</p>
          </section>

          <div className="cv-grid">
            <div className="cv-col-main">
              <section className="cv-section">
                <h3 className="cv-h3">{copy.experienceHeading}</h3>
                <ul className="cv-list">
                  {profile.career.map((item) => (
                    <li key={item.id} className="cv-entry">
                      <div className="cv-entry-head">
                        <strong>{item.organization}</strong>
                        <span className="cv-period">{item.period.replace(/\n/g, ' - ')}</span>
                      </div>
                      <div className="cv-entry-role">{item.title}</div>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="cv-section">
                <h3 className="cv-h3">{copy.projectsHeading}</h3>
                <ul className="cv-list">
                  {SELECTED_PROJECTS.map((proj) => (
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
                  {TOOL_TAGS.map((tag) => (
                    <span key={tag} className="cv-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </section>

              <section className="cv-section">
                <h3 className="cv-h3">{copy.capabilitiesHeading}</h3>
                <ul className="cv-caps">
                  {profile.capabilities.map((cap) => (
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
