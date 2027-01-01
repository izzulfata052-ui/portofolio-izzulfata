import { useEffect, useRef } from 'react';
import { OFFICIAL_TOOLKIT_LOGOS } from '../data/toolkitLogos';
import type { ProfileInfo } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { ContactIcon, QrCodeSvg } from './BehanceIcons';

interface CvModalProps {
  open: boolean;
  profile: ProfileInfo;
  soundEnabled: boolean;
  copy: UiCopy['cv'];
  onPrintCv: () => void;
  onClose: () => void;
}

const SHORT_TOOL_LABELS: Record<string, string> = {
  pr: 'Premiere Pro',
  ae: 'After Effects',
  vm: 'vMix Live',
  ps: 'Lightroom & Ps',
  vscode: 'VS Code',
  antigravity: 'Antigravity'
};

export function CvModal({
  open,
  profile,
  copy,
  onPrintCv,
  onClose
}: CvModalProps) {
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

  const cvData = copy.main;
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

        <div className="cv-pages" aria-label={copy.dialogLabel}>
          {/* PAGE 1: Executive Profile, Proof Strip, Experience, Education, Toolkit & Capabilities */}
          <article className="cv-sheet cv-page" data-cv-page="1" data-cv-style="profile">
            <header className="cv-header">
              <div className="cv-header-main">
                <h2 className="cv-name">Izzulfata Ahsan As Sidqy</h2>
                <p className="cv-sub">{copy.fullNameSub}</p>
                <p className="cv-role">{cvData.roleLine}</p>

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

            <section className="cv-proof-strip" aria-label="Career highlights">
              {cvData.proofHighlights.map((item) => (
                <div key={item.label} className="cv-proof-cell">
                  <strong className="cv-proof-metric">{item.metric}</strong>
                  <span className="cv-proof-label">{item.label}</span>
                  <span className="cv-proof-detail">{item.detail}</span>
                </div>
              ))}
            </section>

            <section className="cv-section cv-summary-section">
              <h3 className="cv-h3">{copy.summaryHeading}</h3>
              <p className="cv-p">{cvData.summaryText}</p>
            </section>

            <div className="cv-grid">
              <div className="cv-col-main">
                <section className="cv-section">
                  <h3 className="cv-h3">{copy.experienceHeading}</h3>
                  <ul className="cv-tl-list">
                    {cvData.experience.map((item) => (
                      <li key={`${item.org}-${item.title}`} className="cv-tl-row">
                        <span className="cv-tl-period">{item.period}</span>
                        <div className="cv-tl-body">
                          <div className="cv-tl-head">
                            <strong>{item.org}</strong>
                          </div>
                          <div className="cv-entry-role">{item.title}</div>
                          <ul className="cv-tl-bullets">
                            {item.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </div>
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
                      return (
                        <li key={edu.id} className="cv-tl-row cv-tl-row--edu">
                          <span className="cv-tl-period">
                            <span className="cv-tl-year-top">{lines[0]}</span>
                            {lines[1] && <span className="cv-tl-year-sub">{lines[1]}</span>}
                          </span>
                          <div className="cv-tl-body">
                            <div className="cv-tl-head">
                              <strong>{edu.organization}</strong>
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
                              padding: asset
                                ? tool.id === 'vm'
                                  ? '1px 2px'
                                  : tool.id === 'vscode' || tool.id === 'antigravity'
                                    ? '2.5px'
                                    : '0px'
                                : '0px'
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
                  <div className="cv-tool-groups">
                    {cvData.toolGroups.map((group) => (
                      <div key={group.label} className="cv-tool-group">
                        <span className="cv-tool-group-label">{group.label}</span>
                        <div className="cv-chips">
                          {group.items.map((tag) => (
                            <span key={tag} className="cv-chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="cv-section">
                  <h3 className="cv-h3">{copy.capabilitiesHeading}</h3>
                  <ul className="cv-caps">
                    {cvData.capabilities.map((cap) => (
                      <li key={cap}>{cap}</li>
                    ))}
                  </ul>
                </section>

                <section className="cv-section">
                  <h3 className="cv-h3">{copy.languagesHeading}</h3>
                  <ul className="cv-lang-list">
                    {cvData.languages.map((lang) => (
                      <li key={lang.name}>
                        <strong>{lang.name}</strong>
                        <span>{lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </aside>
            </div>

            <footer className="cv-page-foot">
              <span className="cv-page-num">{copy.page1Tag}</span>
            </footer>
          </article>

          {/* PAGE 2: Production Stills, Full 12-Project Breakdown, 12 Collaborator Logos & Direct Contact */}
          <article className="cv-sheet cv-page" data-cv-page="2" data-cv-style="profile">
            <header className="cv-p2-header">
              <div className="cv-p2-title-wrap">
                <strong className="cv-p2-name">Izzulfata Ahsan As Sidqy</strong>
                <span className="cv-p2-sep" aria-hidden="true">/</span>
                <span className="cv-p2-tag">{copy.pageTwoTitle}</span>
              </div>
              <span className="cv-page-num">{copy.page2Tag}</span>
            </header>

            <section className="cv-section cv-visual-section">
              <h3 className="cv-h3">{copy.visualStripHeading}</h3>
              <div className="cv-visual-strip">
                {cvData.visualStrip.map((still) => (
                  <figure key={still.code} className="cv-visual-item">
                    <div className="cv-visual-frame">
                      <img
                        src={still.src}
                        alt={still.alt}
                        width={320}
                        height={200}
                        className="cv-visual-img"
                      />
                    </div>
                    <figcaption className="cv-visual-cap">
                      <span className="cv-visual-code">{still.code}</span>
                      <span>{still.caption}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="cv-projects-grid" aria-label={copy.pageTwoTitle}>
              {cvData.projectGroups.map((group) => (
                <div key={group.code} className="cv-project-group">
                  <h3 className="cv-pg-heading">
                    <span className="cv-pg-code">{group.code}</span>
                    <span>{group.heading}</span>
                  </h3>
                  <ul className="cv-pg-list">
                    {group.items.map((proj) => (
                      <li key={proj.title} className="cv-entry">
                        <div className="cv-entry-head">
                          <strong>{proj.title}</strong>
                          <span className="cv-role-tag">{proj.role}</span>
                        </div>
                        <div className="cv-entry-note">{proj.note}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className="cv-section cv-partners-section">
              <h3 className="cv-h3">{copy.partnersHeading}</h3>
              <div className="cv-partners-grid">
                {profile.collaborators.map((col) => (
                  <div
                    key={col.id}
                    className={`cv-partner-tile ${col.logoSurface === 'dark' ? 'cv-partner-tile--dark' : ''}`}
                    title={col.name}
                  >
                    {col.logoUrl ? (
                      <img
                        src={col.logoUrl}
                        alt={col.name}
                        width={col.logoWidth ?? 160}
                        height={col.logoHeight ?? 64}
                        draggable={false}
                        className="cv-partner-logo"
                      />
                    ) : (
                      <span className="cv-partner-fallback">{col.name}</span>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <footer className="cv-p2-contact-bar">
              <div className="cv-p2-contact-qr">
                <QrCodeSvg value="https://wa.me/6288233790806" size={50} label={copy.qrCaption} />
                <div className="cv-qr-text">
                  <strong>{copy.directContactHeading}</strong>
                  <span>{copy.qrCaption} &middot; 088233790806</span>
                </div>
              </div>
              <div className="cv-p2-contact-links">
                <span>izzulfata052@gmail.com</span>
                <span>@izzulft</span>
                <span>github.com/izzulfata052-ui</span>
                <span>Yogyakarta, Indonesia</span>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </div>
  );
}
