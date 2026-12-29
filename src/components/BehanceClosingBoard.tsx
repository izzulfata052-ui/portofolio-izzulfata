import { lazy, Suspense } from 'react';
import type { ProfileInfo } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { ContactIcon, QrCodeSvg } from './BehanceIcons';

const ThreeHeroAccent = lazy(() => import('./three/ThreeHeroAccent'));

interface BehanceClosingBoardProps {
  profile: ProfileInfo;
  isCleanView: boolean;
  motionPaused: boolean;
  copy: UiCopy['closing'];
  onUnlockStudio: () => void;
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
  isCleanView,
  motionPaused,
  copy,
  onUnlockStudio
}: BehanceClosingBoardProps) {
  const emailContact = profile.contacts.find((c) => c.id === 'email');
  const waContact = profile.contacts.find((c) => c.id === 'whatsapp');
  const instagramContact = profile.contacts.find((c) => c.id === 'instagram');
  const githubContact = profile.contacts.find((c) => c.id === 'github');
  const directContacts = [emailContact, waContact, instagramContact, githubContact].filter(
    (c): c is ProfileInfo['contacts'][number] => Boolean(c)
  );

  const renderClientSlot = (item: ProfileInfo['collaborators'][number], idx: number) => (
    <div key={item.id} className="bh-client-wordmark">
      {item.logoUrl ? (
        <img src={item.logoUrl} alt={item.name} width={120} height={54} loading="lazy" />
      ) : (
        <span className={WORDMARK_CLASSES[idx % WORDMARK_CLASSES.length]}>
          {item.name}
        </span>
      )}
    </div>
  );

  return (
    <section id="contact" className="bh-closing" aria-labelledby="clients-heading">
      <div className="bh-clients-wrap">
        <h2 id="clients-heading" className="bh-clients-h2">
          {copy.clientsHeading}
        </h2>

        <div className="bh-clients-card matted-card">
          <div className="bh-clients-row bh-clients-row--4">
            {profile.collaborators.slice(0, 4).map((item, i) => renderClientSlot(item, i))}
          </div>
          <div className="bh-clients-row bh-clients-row--4">
            {profile.collaborators.slice(4, 8).map((item, i) => renderClientSlot(item, i + 4))}
          </div>
          {profile.collaborators.length > 8 && (
            <div className="bh-clients-row bh-clients-row--2">
              {profile.collaborators.slice(8).map((item, i) => renderClientSlot(item, i + 8))}
            </div>
          )}
        </div>
      </div>

      <article className="bh-closing-slate theme-dark matted-card">
        <div className="bh-slate-clap" aria-hidden="true">
          <div className="bh-slate-stripes" />
        </div>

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
              <span className="bh-typewriter">{copy.collaborate}</span>
              <h2 className="bh-ty-h2">{copy.thankYou}</h2>
              <p className="bh-slate-note">{copy.availabilityNote}</p>

              <div className="bh-slate-pills">
                {directContacts.map((c) => (
                  <a
                    key={c.id}
                    href={c.href}
                    target={c.external ? '_blank' : undefined}
                    rel={c.external ? 'noopener noreferrer' : undefined}
                    className="bh-float-pill"
                    data-magnetic="true"
                  >
                    <ContactIcon id={c.id} size={18} />
                    <span>{c.value}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="bh-slate-qr-card">
              <div className="bh-slate-qr-frame">
                <QrCodeSvg value="https://wa.me/6288233790806" size={92} label={copy.scanQr} />
              </div>
              <span className="bh-slate-qr-caption">{copy.scanQr}</span>
              <span className="bh-slate-qr-num">088233790806</span>
            </div>
          </div>
        </div>
      </article>

      {!isCleanView && (
        <footer className="bh-footer print-hide">
          <span>
            {profile.displayName} ({profile.year}) &bull; {profile.location}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href="#top">{copy.top}</a>
            <a href="#behind-the-visuals">{copy.profile}</a>
            <a href="#works">{copy.works}</a>
            <a href="?view=clean">{copy.cleanView}</a>
            <button type="button" className="bh-footer-studio-btn" onClick={onUnlockStudio}>
              {copy.studioMode}
            </button>
          </div>
        </footer>
      )}
    </section>
  );
}
