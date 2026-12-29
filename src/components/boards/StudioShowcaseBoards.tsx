import { lazy, Suspense, useState } from 'react';
import {
  Art02ABadgeStrip,
  Art02AStill,
  Art02BCompacts,
  Art02BTriptych,
  Art02CReel,
  Art02CStill,
  Art02DHero,
  Art02DPackCard,
  Art02DStrip,
  Art02EHero,
  Art02EStoryboard
} from '../art/Section02Art';
import {
  Art03ABlueprint,
  Art03AHeroWatch,
  Art03AMacro,
  Art03ATrayWatch,
  Art03AVideoThumb
} from '../art/Section03Art';
import { QrCodeSvg } from '../BehanceIcons';
import { sanitizeHref, sanitizeVideoEmbedUrl } from '../../utils/security';
import { SlotVisual } from '../SlotVisual';
import type { WatchFinish } from '../three/ThreeWatchStudio';
import type { BoardRenderContext } from './HybridPillarBoards';

const ThreeWatchHero = lazy(() =>
  import('../three/ThreeWatchStudio').then((m) => ({ default: m.ThreeWatchHero }))
);
const ThreeWatchTrio = lazy(() =>
  import('../three/ThreeWatchStudio').then((m) => ({ default: m.ThreeWatchTrio }))
);

function BillboardTrussSvg() {
  return (
    <div className="b02c-reel-strip" aria-hidden="true">
      <span className="b02c-reel-dot" />
      <span>9:16 VERTICAL MASTER // 1080&times;1920 // COLOR GRADED</span>
    </div>
  );
}

export function MidnightCgiBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, showEditControls, copy, slot, upload, openZoom, renderEditBar } = ctx;
  const safeDeliverableUrl = sanitizeHref(project.deliverableUrl);
  const motionReels = [
    {
      id: 'ilm',
      code: '01',
      label: 'ILM Balik Botolnya (1080p25)',
      duration: '0:20',
      poster: slot('sceneMain') || '/media/ingested/proj-02a/02-02-scene-ilm-sajian.webp',
      videoSrc: '/media/reels/motion-ilm-balik-botol.mp4'
    },
    {
      id: 'algo',
      code: '02',
      label: 'Algoritma Scroll (16:9)',
      duration: '0:20',
      poster: project.coverImageUrl || slot('hero') || '/media/ingested/proj-02a/01-01-hero-algoritma.webp',
      videoSrc: '/media/reels/motion-algoritma-scroll.mp4'
    }
  ];
  const [activeMotionIdx, setActiveMotionIdx] = useState(0);
  const [playingMotion, setPlayingMotion] = useState(false);
  const activeMotion = motionReels[activeMotionIdx] ?? motionReels[0];

  return (
    <article id={project.id} className="bh-board bh-board--navy theme-dark matted-card" aria-labelledby={`${project.id}-h`}>
      {renderEditBar(true)}
      <div className="b02a-split-head">
        <div className="b02a-split-copy">
          <div className="b02a-meta-badges">
            <span className="b02a-badge-pill">STMM MMTC // MOTION</span>
            <span className="bbr-pill">1080p25</span>
          </div>
          <h3 id={`${project.id}-h`} className="b02a-title">{project.title}</h3>
          <p className="b02a-sub">{project.subtitle}</p>
          <div className="bh-kv-lines">
            <div><strong>{copy.client}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
          <p className="bh-copy-sm" style={{ color: 'var(--theme-navy-sec)' }}>{project.summary}</p>
          <div className="b02a-contrib">
            <h4 className="b02a-h4">{project.contributionHeading}</h4>
            <p className="bh-copy-sm" style={{ color: 'var(--theme-navy-sec)' }}>{project.contributionText}</p>
            <div className="bh-qr-row">
              <QrCodeSvg value={safeDeliverableUrl || 'https://instagram.com/izzulft'} size={48} />
              <div>
                <div className="mono-tag" style={{ color: '#FFFFFF', fontWeight: 700 }}>{copy.finalArtwork}</div>
                <a
                  href={safeDeliverableUrl || '#'}
                  target={safeDeliverableUrl ? '_blank' : undefined}
                  rel={safeDeliverableUrl ? 'noopener noreferrer' : undefined}
                  className="bh-qr-link"
                  style={{ color: 'var(--theme-navy-accent)' }}
                >
                  {safeDeliverableUrl || copy.setLink}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="b02a-player-shell">
          <div className="reel-pill-row print-hide" role="group" aria-label={copy.selectReelAria}>
            {motionReels.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                className={`reel-pill-btn ${idx === activeMotionIdx ? 'is-active' : ''}`}
                aria-pressed={idx === activeMotionIdx}
                onClick={() => {
                  setActiveMotionIdx(idx);
                  setPlayingMotion(false);
                }}
              >
                <span className="reel-pill-code">{reel.code}</span>
                <span>{reel.label}</span>
              </button>
            ))}
          </div>

          <div className="b02a-monitor-frame">
            {playingMotion ? (
              <>
                <video
                  key={activeMotion.videoSrc}
                  src={activeMotion.videoSrc}
                  poster={activeMotion.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="reel-video-el print-hide"
                />
                <img src={activeMotion.poster} alt={activeMotion.label} className="print-only-art reel-print-poster" />
              </>
            ) : (
              <>
                <img
                  src={activeMotion.poster}
                  alt={activeMotion.label}
                  width={960}
                  height={540}
                  loading="lazy"
                  className="art-img-cover"
                />
                <button
                  type="button"
                  className="reel-play-overlay print-hide"
                  aria-label={`${copy.watchReel} \u2022 ${activeMotion.duration}, ${activeMotion.label}`}
                  onClick={() => setPlayingMotion(true)}
                >
                  <span className="reel-play-circle" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
                      <polygon points="8 5 19 12 8 19 8 5" />
                    </svg>
                  </span>
                  <span className="reel-play-label">
                    {copy.watchReel} &bull; {activeMotion.duration}
                  </span>
                </button>
              </>
            )}
          </div>
          {playingMotion && (
            <button
              type="button"
              className="reel-close-btn print-hide"
              onClick={() => setPlayingMotion(false)}
            >
              {copy.closePlayer}
            </button>
          )}
        </div>
      </div>

      <div className="b02a-bottom">
        <div className="b02a-filmstrip">
          <SlotVisual src={slot('still1')} label="ILM 47.5% Data Graphic" ratio="16 / 10" fallbackArt={<Art02AStill n={1} />} editMode={showEditControls} onUpload={upload('still1')} onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('still3')} label="ILM Daily Limit Graphic" ratio="16 / 10" fallbackArt={<Art02AStill n={3} />} editMode={showEditControls} onUpload={upload('still3')} onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('still2')} label="Algoritma Scroll Frame" ratio="16 / 10" fallbackArt={<Art02AStill n={2} />} editMode={showEditControls} onUpload={upload('still2')} onZoom={openZoom} className="bh-round-none" />
        </div>
        <SlotVisual src={slot('badgeStrip')} label="2D Graphic Assets Strip" ratio="9.2 / 1" fallbackArt={<Art02ABadgeStrip />} frameless editMode={showEditControls} onUpload={upload('badgeStrip')} onZoom={openZoom} />
      </div>
    </article>
  );
}

export function MintProductBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, showEditControls, copy, slot, upload, openZoom, renderEditBar } = ctx;
  return (
    <article id={project.id} className="bh-board bh-board--mint matted-card" aria-labelledby={`${project.id}-h`}>
      {renderEditBar()}
      <div className="b02b-top">
        <div className="b02b-hero-flush">
          <SlotVisual
            src={project.coverImageUrl || slot('hero')}
            label="Talent & Product Visual"
            ratio="4 / 3.4"
            fallbackArt={<img src="/assets/boards/b02b-hero.webp" alt="Frosted rose-glass skincare serum bottle beside three glossy floating lip-gloss tubes and pastel silk ribbons" className="art-img-cover" loading="lazy" />}
            frameless
            editMode={showEditControls}
            onUpload={upload('hero')}
            onZoom={openZoom}
            className="bh-round-none"
          />
        </div>
        <div className="b02b-meta">
          <span className="b02b-emblem" aria-hidden="true">LOGO</span>
          <h3 id={`${project.id}-h`} className="b02b-title">{project.title}</h3>
          <p className="b02b-sub">{project.subtitle}</p>
          <div className="bh-kv-lines bh-kv-lines--end">
            <div><strong>{copy.client}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
          <p className="bh-copy-sm" style={{ color: 'var(--theme-mint-sec)' }}>{project.summary}</p>
        </div>
      </div>

      <div className="b02b-bottom">
        <div className="b02b-mid">
          <div className="stack-grid" style={{ gap: 10 }}>
            <h4 style={{ color: 'var(--theme-magenta)', fontSize: '1.25rem', fontWeight: 800 }}>
              {project.contributionHeading}
            </h4>
            <p className="bh-copy-sm" style={{ color: 'var(--theme-mint-sec)' }}>{project.contributionText}</p>
          </div>
          <SlotVisual src={slot('productCutout')} label="Product Render Cutout" ratio="16 / 8.8" fallbackArt={<Art02BCompacts />} frameless editMode={showEditControls} onUpload={upload('productCutout')} onZoom={openZoom} />
        </div>

        <div className="b02b-triptych">
          <SlotVisual src={slot('tri1')} label="Frame 01" ratio="4 / 3" fallbackArt={<Art02BTriptych n={1} />} editMode={showEditControls} onUpload={upload('tri1')} onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('tri2')} label="Frame 02" ratio="4 / 3" fallbackArt={<Art02BTriptych n={2} />} editMode={showEditControls} onUpload={upload('tri2')} onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('tri3')} label="Frame 03" ratio="4 / 3" fallbackArt={<Art02BTriptych n={3} />} editMode={showEditControls} onUpload={upload('tri3')} onZoom={openZoom} className="bh-round-none" />
        </div>
      </div>
    </article>
  );
}

export function CrimsonCampaignBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, showEditControls, copy, slot, upload, openZoom, renderEditBar } = ctx;
  const safeDeliverableUrl = sanitizeHref(project.deliverableUrl);
  const reels = [
    {
      id: 'fomo',
      code: '01',
      badge: '01 FOMO',
      shortLabel: 'Fomo Gelisah',
      title: 'Fomo Bikin Gelisah (9:16)',
      duration: '0:16',
      posterKey: 'reelVertical',
      videoSrc: '/media/reels/ningkost-01-fomo.mp4'
    },
    {
      id: 'klitih',
      code: '02',
      badge: '02 KLITIH',
      shortLabel: 'Remaja Klitih',
      title: 'Remaja Ikut Klitih (9:16)',
      duration: '0:16',
      posterKey: 'still1',
      videoSrc: '/media/reels/ningkost-02-klitih.mp4'
    },
    {
      id: 'zul',
      code: '03',
      badge: '03 ZUL',
      shortLabel: 'Fomo Zul',
      title: 'Fomo Bukan Salah Zul (9:16)',
      duration: '0:16',
      posterKey: 'still3',
      videoSrc: '/media/reels/ningkost-03-zul.mp4'
    }
  ];
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const activeReel = reels[activeReelIdx] ?? reels[0];
  const activePoster = slot(activeReel.posterKey) || slot('reelVertical') || project.coverImageUrl;

  return (
    <article id={project.id} className="bh-board bh-board--crimson theme-dark matted-card" aria-labelledby={`${project.id}-h`}>
      {renderEditBar(true)}
      <div className="b02c-top">
        <div className="b02c-left">
          <div className="b02c-copy-pad">
            <h3 id={`${project.id}-h`} className="b02c-title">{project.title}</h3>
            <div className="bh-kv-lines">
              <div><strong>{copy.client}</strong> {project.clientLabel}</div>
              <div><strong>{copy.role}</strong> {project.role}</div>
            </div>
            <p className="bh-copy-sm" style={{ color: '#D0D6E2' }}>{project.summary}</p>
          </div>
          <BillboardTrussSvg />
        </div>
        <div className="b02c-right b02c-strip-bay">
          <div className="b02c-strip-3up" role="group" aria-label={copy.selectReelAria}>
            {reels.map((r, idx) => {
              const posterUrl = slot(r.posterKey);
              const isSelected = idx === activeReelIdx;
              return showEditControls ? (
                <SlotVisual
                  key={r.id}
                  src={posterUrl}
                  label={r.title}
                  ratio="9 / 16"
                  fallbackArt={<Art02CStill n={(idx + 1) as 1 | 2 | 3} />}
                  editMode={showEditControls}
                  onUpload={upload(r.posterKey)}
                  onZoom={openZoom}
                  className="bh-round-sm"
                />
              ) : (
                <button
                  key={r.id}
                  type="button"
                  className={`b02c-strip-tile ${isSelected ? 'is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setActiveReelIdx(idx);
                    setIsPlaying(false);
                  }}
                >
                  {posterUrl ? (
                    <img src={posterUrl} alt={r.title} width={270} height={480} loading="lazy" />
                  ) : (
                    <Art02CStill n={(idx + 1) as 1 | 2 | 3} />
                  )}
                  <span className="b02c-strip-tag">{r.badge}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="b02c-bottom">
        <div className="b02c-reel-player-wrap">
          <div className="b02c-reel-player bh-round-md b02c-reel-rim">
            {isPlaying ? (
              <>
                <video
                  key={activeReel.videoSrc}
                  src={activeReel.videoSrc}
                  poster={activePoster}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="reel-video-el print-hide"
                />
                {activePoster && (
                  <img src={activePoster} alt={activeReel.title} className="print-only-art reel-print-poster" />
                )}
              </>
            ) : activePoster ? (
              <>
                <img src={activePoster} alt={activeReel.title} loading="lazy" className="art-img-cover" />
                <button
                  type="button"
                  className="reel-play-overlay print-hide"
                  aria-label={`${copy.watchReel} \u2022 ${activeReel.duration}, ${activeReel.title}`}
                  onClick={() => setIsPlaying(true)}
                >
                  <span className="reel-play-circle" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
                      <polygon points="8 5 19 12 8 19 8 5" />
                    </svg>
                  </span>
                  <span className="reel-play-label">
                    {copy.watchReel} &bull; {activeReel.duration}
                  </span>
                </button>
              </>
            ) : (
              <Art02CReel />
            )}
          </div>
          {isPlaying && (
            <button
              type="button"
              className="reel-close-btn print-hide"
              onClick={() => setIsPlaying(false)}
            >
              {copy.closePlayer}
            </button>
          )}
        </div>

        <div className="b02c-bot-right">
          <div className="stack-grid" style={{ gap: 10, textAlign: 'right' }}>
            <h4 style={{ color: 'var(--theme-gold-ink)', fontSize: '1.25rem', fontWeight: 800 }}>
              {project.contributionHeading}
            </h4>
            <p className="bh-copy-sm" style={{ color: '#D0D6E2' }}>{project.contributionText}</p>
          </div>
          <div className="reel-pill-row reel-pill-row--end print-hide" role="group" aria-label={copy.selectReelAria}>
            {reels.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                className={`reel-pill-btn ${idx === activeReelIdx ? 'is-active' : ''}`}
                aria-pressed={idx === activeReelIdx}
                onClick={() => {
                  setActiveReelIdx(idx);
                  setIsPlaying(false);
                }}
              >
                <span className="reel-pill-code">{r.code}</span>
                <span>{r.shortLabel}</span>
              </button>
            ))}
          </div>
          <div className="bh-qr-row bh-qr-row--end">
            <div style={{ textAlign: 'right' }}>
              <div className="mono-tag" style={{ color: '#FFFFFF', fontWeight: 700 }}>{copy.finalArtwork}</div>
              <a
                href={safeDeliverableUrl || '#'}
                target={safeDeliverableUrl ? '_blank' : undefined}
                rel={safeDeliverableUrl ? 'noopener noreferrer' : undefined}
                className="bh-qr-link"
                style={{ color: 'var(--theme-gold-ink)' }}
              >
                {safeDeliverableUrl || copy.setLink}
              </a>
            </div>
            <QrCodeSvg value={safeDeliverableUrl || 'https://instagram.com/izzulft'} size={48} />
          </div>
          <div className="bh-grid-3 b02c-stills">
            <SlotVisual src={slot('still1')} label="Reel 01" ratio="3 / 4" fallbackArt={<Art02CStill n={1} />} editMode={showEditControls} onUpload={upload('still1')} onZoom={openZoom} className="bh-round-sm" />
            <SlotVisual src={slot('still2')} label="Reel 02" ratio="3 / 4" fallbackArt={<Art02CStill n={2} />} editMode={showEditControls} onUpload={upload('still2')} onZoom={openZoom} className="bh-round-sm" />
            <SlotVisual src={slot('still3')} label="Reel 03" ratio="3 / 4" fallbackArt={<Art02CStill n={3} />} editMode={showEditControls} onUpload={upload('still3')} onZoom={openZoom} className="bh-round-sm" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function CreamOrangeBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, showEditControls, copy, slot, upload, openZoom, renderEditBar } = ctx;
  const safeDeliverableUrl = sanitizeHref(project.deliverableUrl);
  return (
    <article id={project.id} className="bh-board bh-board--cream theme-dark matted-card" aria-labelledby={`${project.id}-h`}>
      {renderEditBar(true)}
      <div className="b02d-top">
        <div className="b02d-hero-flush">
          <SlotVisual
            src={project.coverImageUrl || slot('hero')}
            label="Campaign Hero Shot"
            ratio="4 / 3.4"
            fallbackArt={<Art02DHero />}
            frameless
            editMode={showEditControls}
            onUpload={upload('hero')}
            onZoom={openZoom}
            className="bh-round-none"
          />
        </div>
        <div className="b02d-meta">
          <h3 id={`${project.id}-h`} className="b02d-title">{project.title}</h3>
          <p className="b02d-sub">{project.subtitle}</p>
          <div className="bh-kv-lines bh-kv-lines--end">
            <div><strong>{copy.client}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
          <p className="bh-copy-sm" style={{ color: '#C5CDD9' }}>{project.summary}</p>
        </div>
      </div>

      <div className="b02d-bottom theme-dark">
        <div className="b02d-mid">
          <div className="stack-grid" style={{ gap: 12 }}>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F3F0EA' }}>
              {project.contributionHeading}
            </h4>
            <p className="bh-copy-sm" style={{ color: '#C5CDD9' }}>{project.contributionText}</p>
            <div className="bh-qr-row">
              <QrCodeSvg value={safeDeliverableUrl || 'https://instagram.com/izzulft'} size={48} />
              <div>
                <div className="mono-tag" style={{ color: '#F3F0EA', fontWeight: 700 }}>{copy.finalArtwork}</div>
                <a
                  href={safeDeliverableUrl || '#'}
                  target={safeDeliverableUrl ? '_blank' : undefined}
                  rel={safeDeliverableUrl ? 'noopener noreferrer' : undefined}
                  className="bh-qr-link"
                  style={{ color: '#E5A93B' }}
                >
                  {safeDeliverableUrl || copy.setLink}
                </a>
              </div>
            </div>
          </div>
          <SlotVisual src={slot('keyPack')} label="Product Packaging Card" ratio="16 / 9.5" fallbackArt={<Art02DPackCard />} editMode={showEditControls} onUpload={upload('keyPack')} onZoom={openZoom} className="bh-round-md" />
        </div>

        <div className="b02d-strip-bleed">
          <SlotVisual src={slot('strip1')} label="Ad Frame 01" ratio="4 / 3" fallbackArt={<Art02DStrip n={1} />} editMode={showEditControls} onUpload={upload('strip1')} onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('strip2')} label="Ad Frame 02" ratio="4 / 3" fallbackArt={<Art02DStrip n={2} />} editMode={showEditControls} onUpload={upload('strip2')} onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('strip3')} label="Ad Frame 03" ratio="4 / 3" fallbackArt={<Art02DStrip n={3} />} editMode={showEditControls} onUpload={upload('strip3')} onZoom={openZoom} className="bh-round-none" />
        </div>
      </div>
    </article>
  );
}

export function SkyStoryboardBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, showEditControls, copy, slot, upload, openZoom, renderEditBar } = ctx;
  return (
    <article id={project.id} className="bh-board bh-board--sky matted-card" aria-labelledby={`${project.id}-h`}>
      {renderEditBar()}
      <div className="b02e-hero-full">
        <SlotVisual
          src={project.coverImageUrl || slot('hero')}
          label="Explainer Scene Hero"
          ratio="16 / 6.7"
          fallbackArt={<Art02EHero />}
          frameless
          editMode={showEditControls}
          onUpload={upload('hero')}
          onZoom={openZoom}
          className="bh-round-none b02e-scene-bg"
        />
        <div className="b02e-overlay-copy">
          <h3 id={`${project.id}-h`} className="b02e-title">{project.title}</h3>
          <p className="b02e-sub">{project.subtitle}</p>
          <div className="b02e-glass">
            <div className="bh-kv-lines">
              <div><strong>{copy.client}</strong> {project.clientLabel}</div>
              <div><strong>{copy.role}</strong> {project.role}</div>
            </div>
            <p className="bh-copy-sm" style={{ color: 'var(--theme-sky-ink)' }}>{project.summary}</p>
          </div>
        </div>
      </div>

      <div className="b02e-bottom">
        <div className="b02e-head">
          <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--theme-sky-ink)' }}>
            {project.contributionHeading}
          </h4>
          <p className="bh-copy-sm" style={{ color: 'var(--theme-sky-ink)', maxWidth: '58ch' }}>
            {project.contributionText}
          </p>
        </div>
        <div className="b02e-storyboard">
          <div className="b02e-sb-row">
            <SlotVisual src={slot('final1')} label="Final Frame 01" ratio="16 / 10" fallbackArt={<Art02EStoryboard index={1} sketch={false} />} editMode={showEditControls} onUpload={upload('final1')} onZoom={openZoom} className="bh-round-sm" />
            <SlotVisual src={slot('final2')} label="Final Frame 02" ratio="16 / 10" fallbackArt={<Art02EStoryboard index={2} sketch={false} />} editMode={showEditControls} onUpload={upload('final2')} onZoom={openZoom} className="bh-round-sm" />
            <SlotVisual src={slot('final3')} label="Final Frame 03" ratio="16 / 10" fallbackArt={<Art02EStoryboard index={3} sketch={false} />} editMode={showEditControls} onUpload={upload('final3')} onZoom={openZoom} className="bh-round-sm" />
          </div>
          <div className="b02e-sb-row">
            <SlotVisual src={slot('sk1')} label="Line Sketch 01" ratio="16 / 10" fallbackArt={<Art02EStoryboard index={1} sketch />} editMode={showEditControls} onUpload={upload('sk1')} onZoom={openZoom} className="bh-round-sm b02e-sketch-card" />
            <SlotVisual src={slot('sk2')} label="Line Sketch 02" ratio="16 / 10" fallbackArt={<Art02EStoryboard index={2} sketch />} editMode={showEditControls} onUpload={upload('sk2')} onZoom={openZoom} className="bh-round-sm b02e-sketch-card" />
            <SlotVisual src={slot('sk3')} label="Line Sketch 03" ratio="16 / 10" fallbackArt={<Art02EStoryboard index={3} sketch />} editMode={showEditControls} onUpload={upload('sk3')} onZoom={openZoom} className="bh-round-sm b02e-sketch-card" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function Ice3DVideoBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, showEditControls, isCleanView, motionPaused, copy, slot, upload, openZoom, renderEditBar } = ctx;
  const [watchFinish, setWatchFinish] = useState<WatchFinish>('titanium');
  const [watchResetNonce, setWatchResetNonce] = useState(0);
  const [trioCinemaMode, setTrioCinemaMode] = useState(false);
  const safeEmbedUrl = sanitizeVideoEmbedUrl(project.videoEmbedUrl);

  return (
    <article id={project.id} className="bh-board bh-board--ice theme-dark matted-card" aria-labelledby={`${project.id}-h`}>
      {renderEditBar(true)}
      <div className="b03a-top">
        <div className="b03a-meta">
          <h3 id={`${project.id}-h`} className="b03a-title">{project.title}</h3>
          <p className="b03a-sub">{project.subtitle}</p>
          <p className="b03a-pipeline">{project.contributionHeading}</p>
          <p className="bh-copy-sm" style={{ color: 'var(--theme-ice-sec)' }}>{project.summary}</p>
        </div>
        <div className="b03a-render-wrap">
          <SlotVisual
            src={project.coverImageUrl || slot('hero')}
            label="3D Product Render"
            ratio="1.08 / 1"
            fallbackArt={
              <>
                <Suspense fallback={<Art03AHeroWatch />}>
                  <ThreeWatchHero
                    paused={motionPaused}
                    showHint={!isCleanView}
                    finish={watchFinish}
                    resetNonce={watchResetNonce}
                  />
                </Suspense>
                <div className="print-only-art" aria-hidden="true">
                  <Art03AHeroWatch />
                </div>
              </>
            }
            frameless
            editMode={showEditControls}
            onUpload={upload('hero')}
            onZoom={openZoom}
          />
          <span className="b03a-guide-top" aria-hidden="true" />
          <span className="b03a-guide-bot" aria-hidden="true" />
          {!isCleanView && !project.coverImageUrl && !slot('hero') && (
            <div className="b03a-finish-bar print-hide" role="group" aria-label={copy.watchFinishAria}>
              {(['titanium', 'obsidian', 'alpine'] as WatchFinish[]).map((fin) => (
                <button
                  key={fin}
                  type="button"
                  className={`b03a-finish-btn ${watchFinish === fin ? 'is-active' : ''}`}
                  aria-pressed={watchFinish === fin}
                  onClick={() => setWatchFinish(fin)}
                >
                  <span className={`b03a-swatch-dot b03a-swatch-dot--${fin}`} aria-hidden="true" />
                  <span>{fin.charAt(0).toUpperCase() + fin.slice(1)}</span>
                </button>
              ))}
              <button
                type="button"
                className="b03a-finish-btn"
                onClick={() => setWatchResetNonce((n) => n + 1)}
              >
                {copy.resetWatch}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="b03a-video-breakout">
        {safeEmbedUrl ? (
          <iframe
            src={safeEmbedUrl}
            title={project.title}
            width={960}
            height={540}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className={`b03a-video-thumb-wrap ${trioCinemaMode ? 'is-cinema' : ''}`}>
            <Suspense fallback={<Art03AVideoThumb />}>
              <ThreeWatchTrio paused={motionPaused} interactive={trioCinemaMode} />
            </Suspense>
            <div className="print-only-art" aria-hidden="true">
              <Art03AVideoThumb />
            </div>
            {!trioCinemaMode ? (
              <button
                type="button"
                className="b03a-play-trigger"
                onClick={() => setTrioCinemaMode(true)}
              >
                <span className="b03a-play-circle" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="#FFFFFF">
                    <polygon points="8 5 19 12 8 19 8 5" />
                  </svg>
                </span>
                <strong className="b03a-vid-label">{copy.inspectTurntable}</strong>
              </button>
            ) : (
              <button
                type="button"
                className="b03a-exit-cinema print-hide"
                onClick={() => setTrioCinemaMode(false)}
              >
                {copy.exit3d}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="b03a-bottom">
        <div className="b03a-dark-strip">
          <SlotVisual src={slot('render1')} label="Macro Still 01" ratio="16 / 9" fallbackArt={<Art03AMacro n={1} />} editMode={showEditControls} onUpload={upload('render1')} onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('render2')} label="Macro Still 02" ratio="16 / 9" fallbackArt={<Art03AMacro n={2} />} editMode={showEditControls} onUpload={upload('render2')} onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('render3')} label="Macro Still 03" ratio="16 / 9" fallbackArt={<Art03AMacro n={3} />} editMode={showEditControls} onUpload={upload('render3')} onZoom={openZoom} className="bh-round-none" />
        </div>

        <div className="b03a-wire-row">
          <SlotVisual src={slot('wireS5')} label="Top View" ratio="16 / 10" fallbackArt={<Art03ABlueprint code="S5" />} editMode={showEditControls} onUpload={upload('wireS5')} onZoom={openZoom} className="bh-round-sm">
            <span className="bp-tag">S5</span>
          </SlotVisual>
          <SlotVisual src={slot('wireS4')} label="Surface Map" ratio="16 / 10" fallbackArt={<Art03ABlueprint code="S4" />} editMode={showEditControls} onUpload={upload('wireS4')} onZoom={openZoom} className="bh-round-sm">
            <span className="bp-tag">S4</span>
          </SlotVisual>
          <SlotVisual src={slot('wireS3')} label="Side Profile" ratio="16 / 10" fallbackArt={<Art03ABlueprint code="S3" />} editMode={showEditControls} onUpload={upload('wireS3')} onZoom={openZoom} className="bh-round-sm">
            <span className="bp-tag">S3</span>
          </SlotVisual>
        </div>

        <div className="bh-grid-2">
          <div className="b03a-tray">
            <SlotVisual src={slot('clay1')} label="Clay 01" ratio="1 / 1.15" fallbackArt={<Art03ATrayWatch mode="clay" variant={1} />} frameless editMode={showEditControls} onUpload={upload('clay1')} onZoom={openZoom} />
            <SlotVisual src={slot('clay2')} label="Clay 02" ratio="1 / 1.15" fallbackArt={<Art03ATrayWatch mode="clay" variant={2} />} frameless editMode={showEditControls} onUpload={upload('clay2')} onZoom={openZoom} />
            <SlotVisual src={slot('clay3')} label="Clay 03" ratio="1 / 1.15" fallbackArt={<Art03ATrayWatch mode="clay" variant={3} />} frameless editMode={showEditControls} onUpload={upload('clay3')} onZoom={openZoom} />
          </div>
          <div className="b03a-tray">
            <SlotVisual src={slot('var1')} label="Variant 01" ratio="1 / 1.15" fallbackArt={<Art03ATrayWatch mode="final" variant={1} />} frameless editMode={showEditControls} onUpload={upload('var1')} onZoom={openZoom} />
            <SlotVisual src={slot('var2')} label="Variant 02" ratio="1 / 1.15" fallbackArt={<Art03ATrayWatch mode="final" variant={2} />} frameless editMode={showEditControls} onUpload={upload('var2')} onZoom={openZoom} />
            <SlotVisual src={slot('var3')} label="Variant 03" ratio="1 / 1.15" fallbackArt={<Art03ATrayWatch mode="final" variant={3} />} frameless editMode={showEditControls} onUpload={upload('var3')} onZoom={openZoom} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function SparkPipelineBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, slot, renderEditBar } = ctx;
  return (
    <article id={project.id} className="bh-board bh-board--spark matted-card" aria-labelledby={`${project.id}-h`}>
      {renderEditBar()}
      <div className="b03b-top">
        <div className="b03b-meta">
          <h3 id={`${project.id}-h`} className="b03b-title">{project.title}</h3>
          <p className="b03b-sub">{project.subtitle}</p>
          <p className="bh-copy-sm" style={{ color: 'var(--ink-secondary)' }}>{project.summary}</p>
        </div>
        <div className="b03b-art">
          <img
            src={project.coverImageUrl || '/assets/art/spark-hand-alpha.webp'}
            alt="Stylized hand holding a stylus sketching a glowing spark and lightbulb"
            width={1000}
            height={592}
            loading="lazy"
            className="b03b-cutout"
          />
        </div>
      </div>

      <div className="b03b-bottom">
        <p className="b03b-caption">{project.contributionHeading}</p>

        <div className="b03b-prog-grid">
          <div className="b03b-prog-card b03b-prog-card--gray">
            <div className="b03b-inner-bg b03b-inner-bg--gray" aria-hidden="true" />
            <img src={slot('p1a') || '/assets/art/hero-riso-alpha.webp'} alt="Stage 1 hero grayscale blockout" loading="lazy" />
          </div>
          <div className="b03b-prog-card b03b-prog-card--block">
            <div className="b03b-inner-bg b03b-inner-bg--sky" aria-hidden="true" />
            <img src={slot('p1b') || '/assets/art/hero-riso-alpha.webp'} alt="Stage 2 hero flat color block" loading="lazy" />
          </div>
          <div className="b03b-prog-card">
            <div className="b03b-inner-bg b03b-inner-bg--sky" aria-hidden="true" />
            <img src={slot('p1c') || '/assets/art/hero-riso-alpha.webp'} alt="Stage 3 hero final grainy risograph render" loading="lazy" />
          </div>

          <div className="b03b-prog-card b03b-prog-card--gray">
            <div className="b03b-inner-bg b03b-inner-bg--gray" aria-hidden="true" />
            <img src={slot('p2a') || '/assets/art/closing-riso-alpha.webp'} alt="Stage 1 closing grayscale blockout" loading="lazy" />
          </div>
          <div className="b03b-prog-card b03b-prog-card--block">
            <div className="b03b-inner-bg b03b-inner-bg--sky" aria-hidden="true" />
            <img src={slot('p2b') || '/assets/art/closing-riso-alpha.webp'} alt="Stage 2 closing flat color block" loading="lazy" />
          </div>
          <div className="b03b-prog-card">
            <div className="b03b-inner-bg b03b-inner-bg--sky" aria-hidden="true" />
            <img src={slot('p2c') || '/assets/art/closing-riso-alpha.webp'} alt="Stage 3 closing final grainy risograph render" loading="lazy" />
          </div>
        </div>
      </div>
    </article>
  );
}
