import { lazy, Suspense } from 'react';
import type { ProfileInfo } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { ContactIcon, QrCodeSvg } from './BehanceIcons';

const ThreeHeroAccent = lazy(() => import('./three/ThreeHeroAccent'));

interface BehanceClosingBoardProps {
  profile: ProfileInfo;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['closing'];
  soundAria: string;
  onPrintPdf: () => void;
  onToggleMotion: () => void;
  onToggleSound: () => void;
  onOpenStudies: () => void;
  onOpenArchive: () => void;
}

const WORDMARK_CLASSES = [
  'wm-client--bold',
  'wm-client--tracked',
  'wm-client--serif',
  'wm-client--mono',
  'wm-client--italic',
  'wm-client--caps',
  'wm-client--bold',
  'wm-client--serif',
  'wm-client--tracked',
  'wm-client--mono'
];

export function BehanceClosingBoard({
  profile,
  motionPaused,
  soundEnabled,
  copy,
  soundAria,
  onPrintPdf,
  onToggleMotion,
  onToggleSound,
  onOpenStudies,
  onOpenArchive
}: BehanceClosingBoardProps) {
  const emailContact = profile.contacts.find((c) => c.id === 'email');
  const waContact = profile.contacts.find((c) => c.id === 'whatsapp');
  const instagramContact = profile.contacts.find((c) => c.id === 'instagram');
  const githubContact = profile.contacts.find((c) => c.id === 'github');
  const directContacts = [emailContact, waContact, instagramContact, githubContact].filter(
    (c): c is ProfileInfo['contacts'][number] => Boolean(c)
  );

  return (
    <section id="contact" className="bh-closing" aria-labelledby="clients-heading">
      <div className="ed-container">
        <div className="bh-clients-wrap">
          <h2 id="clients-heading" className="bh-clients-h2">
            {copy.clientsHeading}
          </h2>

          <div className="bh-clients-ledger">
            {profile.collaborators.map((item, idx) => (
              <div key={item.id} className="bh-client-cell">
                {item.logoUrl ? (
                  <img src={item.logoUrl} alt={item.name} width={120} height={54} loading="lazy" />
                ) : (
                  <span className={WORDMARK_CLASSES[idx % WORDMARK_CLASSES.length]}>
                    {item.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <article className="bh-closing-slate theme-dark">
          <Suspense fallback={null}>
            <ThreeHeroAccent variant="closing" paused={motionPaused} />
          </Suspense>

          <div className="bh-slate-body">
            <div className="bh-slate-meta-row">
              <span className="bh-slate-tag">{copy.slateTag}</span>
              <span className="bh-slate-role">{profile.roleLine}</span>
            </div>

            <div className="bh-slate-grid">
              <div className="bh-slate-main">
                <p className="bh-closing-lead">{copy.collaborate}</p>
                <h2 className="bh-ty-h2">{copy.thankYou}</h2>
                <p className="bh-slate-note">{copy.availabilityNote}</p>

                <ul className="bh-contact-ledger">
                  {directContacts.map((c) => (
                    <li key={c.id} className="bh-contact-ledger-row">
                      <a
                        href={c.href}
                        target={c.external ? '_blank' : undefined}
                        rel={c.external ? 'noopener noreferrer' : undefined}
                        className="bh-contact-ledger-link"
                      >
                        <span className="bh-contact-ledger-label">
                          <ContactIcon id={c.id} size={16} />
                          <span>{c.label}</span>
                        </span>
                        <span className="bh-contact-ledger-val">{c.value}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bh-slate-qr-card">
                <div className="bh-slate-qr-frame">
                  <QrCodeSvg value="https://wa.me/6288233790806" size={96} label={copy.scanQr} />
                </div>
                <span className="bh-slate-qr-caption">{copy.scanQr}</span>
                <span className="bh-slate-qr-num">088233790806</span>
              </div>
            </div>
          </div>
        </article>

        <footer className="bh-footer print-hide">
          <span>
            {profile.displayName} ({profile.year}) &middot; {profile.location}
          </span>
          <div className="bh-footer-links">
            <button
              type="button"
              className="bh-footer-util-btn"
              onClick={onPrintPdf}
            >
              {copy.pdfDeck}
            </button>
            <button
              type="button"
              className="bh-footer-util-btn"
              aria-pressed={motionPaused}
              onClick={onToggleMotion}
            >
              {motionPaused ? copy.resumeMotion : copy.pauseMotion}
            </button>
            <button
              type="button"
              className={`bh-footer-util-btn ${soundEnabled ? 'is-sound-on' : ''}`}
              aria-pressed={soundEnabled}
              aria-label={`${soundEnabled ? copy.soundOn : copy.soundOff}, ${soundAria}`}
              onClick={onToggleSound}
            >
              {soundEnabled ? copy.soundOn : copy.soundOff}
            </button>
            <a href="#selected-work">{copy.works}</a>
            <a
              href="/studies"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                  e.preventDefault();
                  onOpenStudies();
                }
              }}
            >
              {copy.studies}
            </a>
            <a
              href="/archive"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                  e.preventDefault();
                  onOpenArchive();
                }
              }}
            >
              {copy.archive}
            </a>
            <a href="#behind-the-visuals">{copy.profile}</a>
            <a href="#top">{copy.top}</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
