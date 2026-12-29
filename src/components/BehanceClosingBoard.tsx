import { lazy, Suspense } from 'react';
import type { ProfileInfo } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { ContactIcon, SmileyIcon } from './BehanceIcons';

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
  const secondLeft =
    profile.contacts.find((c) => c.id === 'whatsapp') ||
    profile.contacts.find((c) => c.id === 'behance');
  const instagramContact = profile.contacts.find((c) => c.id === 'instagram');
  const secondRight =
    profile.contacts.find((c) => c.id === 'github') ||
    profile.contacts.find((c) => c.id === 'linkedin');

  const leftPills = [emailContact, secondLeft].filter(Boolean);
  const rightPills = [instagramContact, secondRight].filter(Boolean);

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

      <div className="bh-thankyou-stage">
        <span className="bh-typewriter">{copy.collaborate}</span>

        <div className="bh-ty-row">
          <h2 className="bh-ty-h2">{copy.thankYou}</h2>
          <span className="bh-smiley-link" style={{ width: 60, height: 60 }} aria-hidden="true">
            <SmileyIcon size={58} />
          </span>
        </div>

        <div className="bh-closing-composition">
          <div className="bh-flank-col bh-flank-col--left">
            {leftPills.map((c, idx) =>
              c ? (
                <a
                  key={c.id}
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noopener noreferrer' : undefined}
                  className={`bh-float-pill bh-pill-blur--l${idx}`}
                  data-magnetic="true"
                >
                  <ContactIcon id={c.id} size={18} />
                  <span>{c.value}</span>
                </a>
              ) : null
            )}
          </div>

          <div className="bh-flank-col bh-flank-col--right">
            {rightPills.map((c, idx) =>
              c ? (
                <a
                  key={c.id}
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noopener noreferrer' : undefined}
                  className={`bh-float-pill bh-pill-blur--r${idx}`}
                  data-magnetic="true"
                >
                  <ContactIcon id={c.id} size={18} />
                  <span>{c.value}</span>
                </a>
              ) : null
            )}
          </div>

          <div className="bh-closing-window">
            <Suspense fallback={null}>
              <ThreeHeroAccent variant="closing" paused={motionPaused} />
            </Suspense>
            <div className="bh-closing-parallax">
              <img
                src="/assets/art/layers/closing-layer-0.webp"
                alt="Stylized grainy risograph peace sign hand holding a digital stylus"
                width={753}
                height={671}
                loading="lazy"
                decoding="async"
                className="bh-px-base bh-px-close-0"
              />
              <img
                src="/assets/art/layers/closing-layer-1.webp"
                alt=""
                aria-hidden="true"
                width={753}
                height={671}
                loading="lazy"
                decoding="async"
                className="bh-px-abs bh-px-close-1"
              />
              <img
                src="/assets/art/layers/closing-layer-2.webp"
                alt=""
                aria-hidden="true"
                width={753}
                height={671}
                loading="lazy"
                decoding="async"
                className="bh-px-abs bh-px-close-2"
              />
              <img
                src="/assets/art/layers/closing-layer-3.webp"
                alt=""
                aria-hidden="true"
                width={753}
                height={671}
                loading="lazy"
                decoding="async"
                className="bh-px-abs bh-px-close-3"
              />
              <img
                src="/assets/art/layers/closing-layer-4.webp"
                alt=""
                aria-hidden="true"
                width={753}
                height={671}
                loading="lazy"
                decoding="async"
                className="bh-px-abs bh-px-close-4"
              />
            </div>
          </div>
        </div>
      </div>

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
