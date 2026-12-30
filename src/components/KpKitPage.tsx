import { useEffect, useRef, useState } from 'react';
import type { ProfileInfo } from '../data/types';
import { KP_KIT_COPY, type KpKitInquiryOption } from '../i18n/kpKitCopy';
import type { Locale, UiCopy } from '../i18n/translations';
import { sanitizeHref } from '../utils/security';
import { playRelayClick } from '../utils/studioSound';
import { ContactIcon, QrCodeSvg } from './BehanceIcons';
import { BroadcastSignalFlow } from './BroadcastSignalFlow';

interface KpKitPageProps {
  profile: ProfileInfo;
  locale: Locale;
  soundEnabled: boolean;
  signalCopy: UiCopy['signalFlow'];
  closingCopy: UiCopy['closing'];
  onBackToMonograph: () => void;
  onOpenCv: () => void;
  onPrintDeck: () => void;
}

export default function KpKitPage({
  profile,
  locale,
  soundEnabled,
  signalCopy,
  closingCopy,
  onBackToMonograph,
  onOpenCv,
  onPrintDeck
}: KpKitPageProps) {
  const copy = KP_KIT_COPY[locale];
  const [playingReel, setPlayingReel] = useState(false);
  const [inquiryId, setInquiryId] = useState<KpKitInquiryOption['id']>('kp');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!playingReel) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = false;
    vid.play().catch(() => {
      vid.muted = true;
      vid.play().catch(() => undefined);
    });
  }, [playingReel]);

  const activeInquiry =
    copy.inquiries.find((item) => item.id === inquiryId) ?? copy.inquiries[0];
  const waHref = sanitizeHref(
    `https://wa.me/6288233790806?text=${encodeURIComponent(activeInquiry.message)}`
  );
  const mailHref = sanitizeHref(
    `mailto:izzulfata052@gmail.com?subject=${encodeURIComponent(activeInquiry.subject)}&body=${encodeURIComponent(activeInquiry.message)}`
  );

  const handleCopyEmail = async () => {
    playRelayClick(soundEnabled);
    try {
      await navigator.clipboard.writeText('izzulfata052@gmail.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <main id="main-content" className="kp-page">
      {/* Band 1: Cinema Darkroom Dossier Header (#0B0A09) */}
      <section className="kp-band kp-band--obsidian theme-dark kp-hero" aria-labelledby="kp-title">
        <div className="ed-container kp-hero-inner">
          <div className="bh-folio-bar bh-folio-bar--dark">
            <span>{copy.folioLeft}</span>
            <span>{copy.folioRight}</span>
          </div>

          <div className="kp-hero-top">
            <button
              type="button"
              className="kp-back-link kp-back-link--dark"
              onClick={() => {
                playRelayClick(soundEnabled);
                onBackToMonograph();
              }}
            >
              &larr; {copy.backLink}
            </button>
            <h1 id="kp-title" className="kp-h1 kp-h1--dark">
              {copy.title}
            </h1>
            <p className="kp-subtitle kp-subtitle--dark">{copy.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Band 2: Warm Archival Paper Quick Facts & 1-Click Recruiter Downloads (#F5F2EB) */}
      <section className="kp-band kp-band--paper" aria-labelledby="kp-dl-h">
        <div className="ed-container kp-pack-wrap">
          <dl className="kp-facts" aria-label={copy.factsAria}>
            {copy.facts.map((fact) => (
              <div key={fact.label} className="kp-fact-cell">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="kp-downloads-paper">
            <div className="kp-band-head">
              <h2 id="kp-dl-h" className="kp-h2">
                {copy.downloadsHeading}
              </h2>
              <p className="kp-lead">{copy.downloadsSub}</p>
            </div>

            <div className="kp-downloads-ledger kp-downloads-ledger--paper">
              <div className="kp-dl-row kp-dl-row--paper">
                <div className="kp-dl-info kp-dl-info--paper">
                  <strong>{copy.dlCvTitle}</strong>
                  <span>{copy.dlCvMeta}</span>
                </div>
                <div className="kp-dl-actions">
                  <a
                    href="/downloads/izzul-fata-cv-2026-kp.pdf"
                    download="izzul-fata-cv-2026-kp.pdf"
                    className="btn btn-dark kp-dl-btn"
                  >
                    {copy.dlCvBtn}
                  </a>
                  <button
                    type="button"
                    className="btn btn-light kp-dl-btn"
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      onOpenCv();
                    }}
                  >
                    {copy.dlCvInteractiveBtn}
                  </button>
                </div>
              </div>

              <div className="kp-dl-row kp-dl-row--paper">
                <div className="kp-dl-info kp-dl-info--paper">
                  <strong>{copy.dlDeckTitle}</strong>
                  <span>{copy.dlDeckMeta}</span>
                </div>
                <div className="kp-dl-actions">
                  <a
                    href="/downloads/izzul-fata-portfolio-deck-2026-email.pdf"
                    download="izzul-fata-portfolio-deck-2026-email.pdf"
                    className="btn btn-dark kp-dl-btn"
                  >
                    {copy.dlDeckBtn}
                  </a>
                </div>
              </div>

              <div className="kp-dl-row kp-dl-row--paper">
                <div className="kp-dl-info kp-dl-info--paper">
                  <strong>{copy.dlPrintTitle}</strong>
                  <span>{copy.dlPrintMeta}</span>
                </div>
                <div className="kp-dl-actions">
                  <a href="/?view=clean" className="btn btn-light kp-dl-btn">
                    {copy.dlPrintCleanLink}
                  </a>
                  <button
                    type="button"
                    className="kp-inline-link kp-inline-link--paper"
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      onPrintDeck();
                    }}
                  >
                    {copy.dlPrintBtn}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Obsidian Screening Room & Interactive Signal Flow (#0B0A09) */}
      <section className="kp-band kp-band--obsidian theme-dark" aria-labelledby="kp-screen-h">
        <div className="ed-container kp-roles-wrap">
          <div className="kp-screen-col">
            <div className="kp-band-head">
              <h2 id="kp-screen-h" className="kp-h2 kp-h2--dark">
                {copy.screeningHeading}
              </h2>
              <p className="kp-lead kp-lead--dark">{copy.screeningSub}</p>
            </div>

            <div className="kp-player-bay">
              {playingReel ? (
                <video
                  ref={videoRef}
                  src="/media/reels/master-showreel-2026.mp4"
                  poster="/media/ingested/proj-01a/01-01-hero-onair-control.webp"
                  controls
                  loop
                  playsInline
                  preload="metadata"
                  className="kp-video"
                />
              ) : (
                <button
                  type="button"
                  className="kp-poster-btn"
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setPlayingReel(true);
                  }}
                >
                  <img
                    src="/media/ingested/proj-01a/01-01-hero-onair-control.webp"
                    alt="Master Showreel 2026 preview frame from STMM ON AIR broadcast control room"
                    width={1280}
                    height={720}
                    className="kp-poster-img"
                  />
                  <span className="kp-poster-scrim" aria-hidden="true" />
                  <span className="kp-poster-cta">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                      <polygon points="2 1 11 6 2 11 2 1" />
                    </svg>
                    <span>{copy.playReel}</span>
                  </span>
                </button>
              )}
              <div className="kp-player-bar">
                <span className="kp-player-spec">{copy.reelSpec}</span>
                {playingReel && (
                  <button
                    type="button"
                    className="kp-player-stop"
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setPlayingReel(false);
                    }}
                  >
                    {copy.pauseReel}
                  </button>
                )}
              </div>
            </div>
          </div>

          <BroadcastSignalFlow mode="full" soundEnabled={soundEnabled} copy={signalCopy} />
        </div>
      </section>

      {/* Band 4: Warm Archival Paper Role Readiness Matrix (#F5F2EB) */}
      <section className="kp-band kp-band--paper" aria-labelledby="kp-roles-h">
        <div className="ed-container kp-roles-section">
          <div className="kp-band-head">
            <h2 id="kp-roles-h" className="kp-h2">
              {copy.rolesHeading}
            </h2>
            <p className="kp-lead">{copy.rolesSub}</p>
          </div>

          <div className="kp-roles-table-wrap">
            <table className="kp-roles-table">
              <thead>
                <tr>
                  <th scope="col">{copy.colTrack}</th>
                  <th scope="col">{copy.colRoles}</th>
                  <th scope="col">{copy.colProjects}</th>
                  <th scope="col">{copy.colTools}</th>
                </tr>
              </thead>
              <tbody>
                {copy.roles.map((row) => (
                  <tr key={row.code}>
                    <th scope="row" className="kp-role-track">
                      <span className="kp-role-code">{row.code}</span>
                      <span>{row.track}</span>
                    </th>
                    <td>{row.roles}</td>
                    <td>{row.projects}</td>
                    <td className="kp-role-tools">{row.tools}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Band 5: Obsidian Direct KP & Booking Inquiry Brief (#0B0A09) */}
      <section className="kp-band kp-band--obsidian theme-dark" aria-labelledby="kp-inquiry-h">
        <div className="ed-container kp-inquiry-grid">
          <div className="kp-inquiry-main">
            <div className="kp-band-head">
              <h2 id="kp-inquiry-h" className="kp-h2 kp-h2--dark">
                {copy.inquiryHeading}
              </h2>
              <p className="kp-lead kp-lead--dark">{copy.inquirySub}</p>
            </div>

            <div className="kp-inquiry-tabs" role="tablist" aria-label={copy.inquiryTabsAria}>
              {copy.inquiries.map((item) => {
                const isActive = item.id === activeInquiry.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`kp-inq-tab ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setInquiryId(item.id);
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="kp-inq-panel" role="tabpanel">
              <p className="kp-inq-summary">{activeInquiry.summary}</p>
              <p className="kp-inq-preview">{activeInquiry.message}</p>
              <div className="kp-inq-actions">
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-paper-ink kp-inq-wa"
                  >
                    <ContactIcon id="whatsapp" size={16} />
                    <span>{copy.inquiryWaBtn}</span>
                  </a>
                )}
                {mailHref && (
                  <a href={mailHref} className="btn btn-ghost-dark kp-inq-mail">
                    <ContactIcon id="email" size={16} />
                    <span>{copy.inquiryEmailBtn}</span>
                  </a>
                )}
                <button
                  type="button"
                  className="kp-copy-email-btn"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? copy.copiedEmailBtn : copy.copyEmailBtn}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copiedEmail ? copy.copiedAnnouncement : ''}
              </span>
            </div>
          </div>

          <div className="bh-slate-qr-card kp-qr-card">
            <div className="bh-slate-qr-frame">
              <QrCodeSvg value="https://wa.me/6288233790806" size={108} label={copy.qrCaption} />
            </div>
            <span className="bh-slate-qr-caption">{copy.qrCaption}</span>
            <span className="bh-slate-qr-num">088233790806</span>
          </div>
        </div>

        <footer className="ed-container kp-footer">
          <span>
            {profile.displayName} ({profile.year}) &middot; {copy.footerNote}
          </span>
          <div className="kp-footer-links">
            <button
              type="button"
              className="kp-footer-btn"
              onClick={() => {
                playRelayClick(soundEnabled);
                onBackToMonograph();
              }}
            >
              &larr; {copy.returnHome}
            </button>
            <a href="/?view=clean">{closingCopy.cleanView}</a>
          </div>
        </footer>
      </section>
    </main>
  );
}
