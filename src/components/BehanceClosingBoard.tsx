import { lazy, Suspense, useState } from 'react';
import type { ArchiveCategoryId } from '../data/archiveCatalog';
import type { ProductionSlug } from '../data/productionPages';
import type { ProfileInfo } from '../data/types';
import type { Locale, UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';
import { ContactIcon, QrCodeSvg } from './BehanceIcons';

const ThreeHeroAccent = lazy(() => import('./three/ThreeHeroAccent'));

interface RoleScopeItem {
  id: string;
  code: string;
  titleEn: string;
  titleId: string;
  metaEn: string;
  metaId: string;
  bodyEn: string;
  bodyId: string;
  gear: string[];
  linkLabelEn: string;
  linkLabelId: string;
  target:
    | { kind: 'production'; slug: ProductionSlug }
    | { kind: 'archive'; cat: ArchiveCategoryId }
    | { kind: 'studies' }
    | { kind: 'photography' };
}

const ROLE_SCOPES: RoleScopeItem[] = [
  {
    id: 'broadcast',
    code: '01',
    titleEn: 'Broadcast & Live Streaming',
    titleId: 'Broadcast & Siaran Langsung',
    metaEn: 'vMix / Playback / Comms',
    metaId: 'vMix / Playback / Intercom',
    bodyEn:
      'Live multi-camera switching, quad multiview monitoring, bumper/VT playback cueing, and RTMP/SRT stream checks for campus broadcasts, radio, and stage events.',
    bodyId:
      'Operasi switching multi-kamera live, pemantauan quad multiview, cueing bumper/VT playback, serta verifikasi stream RTMP/SRT untuk siaran studio, radio, dan acara panggung.',
    gear: ['vMix Switcher', 'Playback Laptop', 'Hollyland Comms', 'Audio Console'],
    linkLabelEn: 'Open Evio Multimedia BTS',
    linkLabelId: 'Buka BTS Evio Multimedia',
    target: { kind: 'production', slug: 'evio-multimedia' }
  },
  {
    id: 'camera',
    code: '02',
    titleEn: 'Film & Camera Department',
    titleId: 'Departemen Film & Kamera',
    metaEn: 'Pedestal / AC / Slate',
    metaId: 'Pedestal / AC / Slate',
    bodyEn:
      'Studio pedestal camera operation for variety broadcasts alongside assistant-camera rigging, wireless transmitter mounting, focus support, and Roll/Take slating on short films.',
    bodyId:
      'Pengoperasian kamera pedestal studio untuk program siaran langsung serta tugas asisten kamera meliputi perakitan rig, pemancar video nirkabel, fokus, dan pencatatan slate film pendek.',
    gear: ['Grass Valley Pedestal', 'Cinema Rig', 'Wireless TX', 'Clapperboard'],
    linkLabelEn: "Open How's It Going to End",
    linkLabelId: "Buka How's It Going to End",
    target: { kind: 'production', slug: 'hows-it-going-to-end' }
  },
  {
    id: 'photo',
    code: '03',
    titleEn: 'Stage, Sports & Editorial Stills',
    titleId: 'Foto Panggung, Olahraga & Editorial',
    metaEn: 'Sony ILCE-6300 / Bukanofficial',
    metaId: 'Sony ILCE-6300 / Bukanofficial',
    bodyEn:
      'Concert lighting documentation, live music sets, indoor sports action, backstage load-ins, and editorial stills delivered clean with natural color grading.',
    bodyId:
      'Dokumentasi pencahayaan konser, panggung musik live, aksi olahraga indoor, persiapan backstage, dan foto editorial dengan warna natural yang siap pakai.',
    gear: ['Sony ILCE-6300', 'Concert Stills', 'Sports Action', 'Lightroom Grade'],
    linkLabelEn: 'Open Bukanofficial Photograph',
    linkLabelId: 'Buka Bukanofficial Photograph',
    target: { kind: 'photography' }
  },
  {
    id: 'web',
    code: '04',
    titleEn: 'Creative Web',
    titleId: 'Web Kreatif',
    metaEn: 'React / TypeScript / PostgreSQL',
    metaId: 'React / TypeScript / PostgreSQL',
    bodyEn:
      'Full-stack event rental catalogs, AI package advisors, and responsive production websites built cleanly for fast desktop and mobile loading.',
    bodyId:
      'Pembuatan katalog sewa alat event full-stack, asisten paket AI, dan situs web produksi responsif yang cepat dibuka di desktop maupun ponsel.',
    gear: ['React + Vite', 'TypeScript', 'PostgreSQL', 'GSAP Motion'],
    linkLabelEn: 'Read 4 Production Studies',
    linkLabelId: 'Baca 4 Studi Produksi',
    target: { kind: 'studies' }
  }
];

interface BehanceClosingBoardProps {
  locale: Locale;
  profile: ProfileInfo;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['closing'];
  onPrintPdf: () => void;
  onOpenStudies: () => void;
  onOpenArchive: (cat?: ArchiveCategoryId) => void;
  onOpenPhotography: () => void;
  onOpenProduction: (slug: ProductionSlug) => void;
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
  locale,
  profile,
  motionPaused,
  soundEnabled,
  copy,
  onPrintPdf,
  onOpenStudies,
  onOpenArchive,
  onOpenPhotography,
  onOpenProduction
}: BehanceClosingBoardProps) {
  const [openScopeId, setOpenScopeId] = useState<string>('broadcast');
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
                  <span
                    className={`bh-client-logo-plate${item.logoSurface === 'dark' ? ' bh-client-logo-plate--dark' : ''}`}
                    title={item.name}
                  >
                    <img
                      src={item.logoUrl}
                      alt={item.name}
                      width={item.logoWidth ?? 160}
                      height={item.logoHeight ?? 64}
                      loading="eager"
                      data-brand-logo={item.id}
                    />
                  </span>
                ) : (
                  <span className={WORDMARK_CLASSES[idx % WORDMARK_CLASSES.length]}>
                    {item.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bh-scope-wrap" aria-labelledby="bh-scope-heading">
          <div className="bh-scope-head">
            <h2 id="bh-scope-heading" className="bh-scope-h2">
              {locale === 'id' ? 'Cakupan Peran & Layanan' : 'Production Role Scope'}
            </h2>
            <p className="bh-scope-sub">
              {locale === 'id'
                ? 'Pilih salah satu bidang untuk melihat tugas lapangan, perangkat kerja, dan tautan dokumentasi terkait.'
                : 'Select any discipline to review field responsibilities, gear, and direct documentation links.'}
            </p>
          </div>

          <div className="bh-scope-list">
            {ROLE_SCOPES.map((scope) => {
              const isOpen = openScopeId === scope.id;
              const targetHref =
                scope.target.kind === 'production'
                  ? `/production/${scope.target.slug}`
                  : scope.target.kind === 'archive'
                    ? `/archive?cat=${scope.target.cat}`
                    : scope.target.kind === 'photography'
                      ? '/photography'
                      : '/studies';
              return (
                <div key={scope.id} className={`bh-scope-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`scope-panel-${scope.id}`}
                    data-scope-toggle={scope.id}
                    className="bh-scope-trigger"
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setOpenScopeId(scope.id);
                    }}
                  >
                    <span className="bh-scope-left">
                      <span className="bh-scope-code">{scope.code}</span>
                      <span className="bh-scope-title">
                        {locale === 'id' ? scope.titleId : scope.titleEn}
                      </span>
                    </span>
                    <span className="bh-scope-right">
                      <span className="bh-scope-meta">
                        {locale === 'id' ? scope.metaId : scope.metaEn}
                      </span>
                      <span className="bh-scope-sign" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </span>
                  </button>

                  <div
                    id={`scope-panel-${scope.id}`}
                    hidden={!isOpen}
                    className="bh-scope-panel"
                  >
                    <p className="bh-scope-body">
                      {locale === 'id' ? scope.bodyId : scope.bodyEn}
                    </p>
                    <div className="bh-scope-foot">
                      <ul className="bh-scope-gear">
                        {scope.gear.map((g) => (
                          <li key={g}>{g}</li>
                        ))}
                      </ul>
                      <a
                        href={targetHref}
                        className="bh-scope-link"
                        onClick={(e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                            e.preventDefault();
                            playRelayClick(soundEnabled);
                            if (scope.target.kind === 'production') {
                              onOpenProduction(scope.target.slug);
                            } else if (scope.target.kind === 'archive') {
                              onOpenArchive(scope.target.cat);
                            } else if (scope.target.kind === 'photography') {
                              onOpenPhotography();
                            } else {
                              onOpenStudies();
                            }
                          }
                        }}
                      >
                        {locale === 'id' ? scope.linkLabelId : scope.linkLabelEn} &rarr;
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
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
            <a href="#selected-work">{copy.works}</a>
            <a
              href="/photography"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                  e.preventDefault();
                  onOpenPhotography();
                }
              }}
            >
              {copy.photo}
            </a>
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

      <div className="bh-halftone-band print-hide" aria-hidden="true">
        <div className="ed-container bh-halftone-meta">
          <span>IZZULFATA &middot; MATEKSTOSI STMM MMTC</span>
          <span>YOGYAKARTA &middot; 2026</span>
        </div>
        <svg
          className="bh-halftone-svg"
          viewBox="0 0 1200 185"
          preserveAspectRatio="xMidYMax slice"
          focusable="false"
        >
          <defs>
            <pattern
              id="if-halftone-dots"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="4" cy="4" r="2.6" fill="currentColor" />
            </pattern>
            <mask id="if-halftone-mask">
              <text
                x="600"
                y="174"
                textAnchor="middle"
                fontFamily="Bricolage Grotesque, sans-serif"
                fontWeight="800"
                fontSize="204"
                letterSpacing="-8"
                fill="#FFFFFF"
              >
                IZZULFATA
              </text>
            </mask>
          </defs>
          <rect
            width="1200"
            height="185"
            fill="url(#if-halftone-dots)"
            mask="url(#if-halftone-mask)"
          />
        </svg>
      </div>
    </section>
  );
}
