import { lazy, Suspense, useState } from 'react';
import { QrCodeSvg } from '../BehanceIcons';
import { sanitizeHref } from '../../utils/security';
import { playRelayClick } from '../../utils/studioSound';
import { SlotVisual } from '../SlotVisual';
import type { StageCamId, StageLightPreset } from '../three/ThreeBroadcastStageRig';
import type { BoardRenderContext } from './HybridPillarBoards';

const ThreeBroadcastStageRig = lazy(() =>
  import('../three/ThreeBroadcastStageRig').then((m) => ({ default: m.ThreeBroadcastStageRig }))
);

export function MidnightCgiBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, soundEnabled, copy, slot, openZoom, onOpenDossier } = ctx;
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
    <article id={project.id} className="bh-board bh-board--navy" aria-labelledby={`${project.id}-h`}>
      <div className="b02a-split-head">
        <div className="b02a-split-copy">
          <h3 id={`${project.id}-h`} className="b02a-title">{project.title}</h3>
          <p className="b02a-sub">{project.subtitle}</p>
          <div className="bh-kv-lines">
            <div><strong>{copy.client}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
          <p className="bh-copy-sm">{project.summary}</p>
          <div className="b02a-contrib">
            <h4 className="b02a-h4">{project.contributionHeading}</h4>
            <p className="bh-copy-sm">{project.contributionText}</p>
            <div className="board-action-row print-hide">
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => {
                  playRelayClick(soundEnabled);
                  onOpenDossier(project);
                }}
              >
                {copy.dossierBtn}
              </button>
            </div>
            <div className="bh-qr-row">
              <QrCodeSvg value={safeDeliverableUrl || 'https://instagram.com/izzulft'} size={48} />
              <div>
                <div className="mono-tag bh-qr-caption">{copy.finalArtwork}</div>
                <a
                  href={safeDeliverableUrl || 'https://instagram.com/izzulft'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bh-qr-link"
                >
                  {safeDeliverableUrl || 'instagram.com/izzulft'}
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
                  playRelayClick(soundEnabled);
                  setActiveMotionIdx(idx);
                  setPlayingMotion(false);
                }}
              >
                <span className="reel-pill-code">{reel.code}</span>
                <span>{reel.label}</span>
              </button>
            ))}
          </div>

          <div className="b02a-monitor-frame screening-room theme-dark">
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
                <img src={activeMotion.poster} alt={activeMotion.label} width={960} height={540} className="print-only-art reel-print-poster" />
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
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setPlayingMotion(true);
                  }}
                >
                  <span className="reel-play-circle" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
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
          <SlotVisual src={slot('still1')} label="ILM 47.5% Data Graphic" ratio="16 / 10" onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('still3')} label="ILM Daily Limit Graphic" ratio="16 / 10" onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('still2')} label="Algoritma Scroll Frame" ratio="16 / 10" onZoom={openZoom} className="bh-round-none" />
        </div>
        <p className="b02a-credit-line">
          After Effects &middot; Premiere Pro &middot; EffectCraft &middot; 1080p25 / 16:9 Master
        </p>
      </div>
    </article>
  );
}

export function CrimsonCampaignBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, soundEnabled, copy, slot, openZoom, onOpenDossier } = ctx;
  const safeDeliverableUrl = sanitizeHref(project.deliverableUrl);
  const reels: Array<{
    id: string;
    code: string;
    badge: string;
    shortLabel: string;
    title: string;
    duration: string;
    posterKey?: string;
    posterUrl?: string;
    videoSrc: string;
  }> = [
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
  const activePoster = activeReel.posterUrl || (activeReel.posterKey ? slot(activeReel.posterKey) : undefined) || slot('reelVertical') || project.coverImageUrl;

  return (
    <article id={project.id} className="bh-board bh-board--crimson" aria-labelledby={`${project.id}-h`}>
      <div className="b02c-top">
        <div className="b02c-left">
          <div className="b02c-copy-pad">
            <h3 id={`${project.id}-h`} className="b02c-title">{project.title}</h3>
            <p className="b02c-sub">1080&times;1920 Vertical Series &middot; Color Graded</p>
            <div className="bh-kv-lines">
              <div><strong>{copy.client}</strong> {project.clientLabel}</div>
              <div><strong>{copy.role}</strong> {project.role}</div>
            </div>
            <p className="bh-copy-sm">{project.summary}</p>
            <div className="board-action-row print-hide">
              <button
                type="button"
                className="btn btn-paper-ink"
                onClick={() => {
                  playRelayClick(soundEnabled);
                  onOpenDossier(project);
                }}
              >
                {copy.dossierBtn}
              </button>
            </div>
          </div>
        </div>
        <div className="b02c-right b02c-strip-bay screening-room-strip">
          <div className="b02c-strip-3up" role="group" aria-label={copy.selectReelAria}>
            {reels.map((r, idx) => {
              const posterUrl = r.posterUrl || (r.posterKey ? slot(r.posterKey) : undefined);
              const isSelected = idx === activeReelIdx;
              return (
                <button
                  key={r.id}
                  type="button"
                  className={`b02c-strip-tile ${isSelected ? 'is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setActiveReelIdx(idx);
                    setIsPlaying(false);
                  }}
                >
                  {posterUrl && <img src={posterUrl} alt={r.title} width={270} height={480} loading="lazy" />}
                  <span className="b02c-strip-tag">{r.badge}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="b02c-bottom">
        <div className="b02c-reel-player-wrap">
          <div className="b02c-reel-player screening-room theme-dark">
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
                  <img src={activePoster} alt={activeReel.title} width={540} height={960} className="print-only-art reel-print-poster" />
                )}
              </>
            ) : activePoster ? (
              <>
                <img src={activePoster} alt={activeReel.title} width={540} height={960} loading="lazy" className="art-img-cover" />
                <button
                  type="button"
                  className="reel-play-overlay print-hide"
                  aria-label={`${copy.watchReel} \u2022 ${activeReel.duration}, ${activeReel.title}`}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setIsPlaying(true);
                  }}
                >
                  <span className="reel-play-circle" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                      <polygon points="8 5 19 12 8 19 8 5" />
                    </svg>
                  </span>
                  <span className="reel-play-label">
                    {copy.watchReel} &bull; {activeReel.duration}
                  </span>
                </button>
              </>
            ) : null}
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
          <div className="stack-grid" style={{ gap: 10 }}>
            <h4 className="b02c-h4">{project.contributionHeading}</h4>
            <p className="bh-copy-sm">{project.contributionText}</p>
          </div>
          <div className="reel-pill-row print-hide" role="group" aria-label={copy.selectReelAria}>
            {reels.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                className={`reel-pill-btn ${idx === activeReelIdx ? 'is-active' : ''}`}
                aria-pressed={idx === activeReelIdx}
                onClick={() => {
                  playRelayClick(soundEnabled);
                  setActiveReelIdx(idx);
                  setIsPlaying(false);
                }}
              >
                <span className="reel-pill-code">{r.code}</span>
                <span>{r.shortLabel}</span>
              </button>
            ))}
          </div>
          <div className="bh-qr-row">
            <QrCodeSvg value={safeDeliverableUrl || 'https://instagram.com/izzulft'} size={48} />
            <div>
              <div className="mono-tag bh-qr-caption">{copy.finalArtwork}</div>
              <a
                href={safeDeliverableUrl || 'https://instagram.com/izzulft'}
                target="_blank"
                rel="noopener noreferrer"
                className="bh-qr-link"
              >
                {safeDeliverableUrl || 'instagram.com/izzulft'}
              </a>
            </div>
          </div>
          <div className="bh-grid-3 b02c-stills">
            <SlotVisual src={slot('still1')} label="Reel 01" ratio="3 / 4" onZoom={openZoom} className="bh-round-none" />
            <SlotVisual src={slot('still2')} label="Reel 02" ratio="3 / 4" onZoom={openZoom} className="bh-round-none" />
            <SlotVisual src={slot('still3')} label="Reel 03" ratio="3 / 4" onZoom={openZoom} className="bh-round-none" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function CreamOrangeBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, soundEnabled, copy, slot, openZoom, onOpenDossier } = ctx;
  const safeDeliverableUrl = sanitizeHref(project.deliverableUrl);
  const films: Array<{
    id: string;
    code: string;
    shortLabel: string;
    title: string;
    duration: string;
    poster: string;
    videoSrc: string;
    vertical?: boolean;
  }> = [
    {
      id: 'pengrajin',
      code: '01',
      shortLabel: 'Garis Tangan',
      title: 'Dokumenter Garis Tangan Pengrajin (16:9)',
      duration: '0:18',
      poster: '/media/bts/poster-doc-pengrajin.webp',
      videoSrc: '/media/reels/doc-garis-tangan-pengrajin.mp4'
    },
    {
      id: 'wrap',
      code: '02',
      shortLabel: 'Wrap Lagi',
      title: 'Kenapa Wrap Lagi (9:16 DOP)',
      duration: '0:16',
      poster: '/media/bts/poster-wrap-lagi.webp',
      videoSrc: '/media/reels/film-kenapa-wrap-lagi.mp4',
      vertical: true
    }
  ];
  const [activeFilmIdx, setActiveFilmIdx] = useState(0);
  const [playingDoc, setPlayingDoc] = useState(false);
  const activeFilm = films[activeFilmIdx] ?? films[0];
  return (
    <article id={project.id} className="bh-board bh-board--cream" aria-labelledby={`${project.id}-h`}>
      <div className="b02d-top">
        <div className="b02d-hero-flush">
          <SlotVisual
            src={project.coverImageUrl || slot('hero')}
            label="Narrative Production Frame"
            ratio="4 / 3.4"
            frameless
            onZoom={openZoom}
            className="bh-round-none"
          />
        </div>
        <div className="b02d-meta">
          <h3 id={`${project.id}-h`} className="b02d-title">{project.title}</h3>
          <p className="b02d-sub">{project.subtitle}</p>
          <div className="bh-kv-lines">
            <div><strong>{copy.client}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
          <p className="bh-copy-sm">{project.summary}</p>
          <div className="board-action-row print-hide">
            <button
              type="button"
              className="btn btn-paper-ink"
              onClick={() => {
                playRelayClick(soundEnabled);
                onOpenDossier(project);
              }}
            >
              {copy.dossierBtn}
            </button>
          </div>
        </div>
      </div>

      <div className="b02d-bottom">
        <div className="b02d-mid">
          <div className="stack-grid" style={{ gap: 12 }}>
            <h4 className="b02d-h4">{project.contributionHeading}</h4>
            <p className="bh-copy-sm">{project.contributionText}</p>
            <div className="bh-qr-row">
              <QrCodeSvg value={safeDeliverableUrl || 'https://instagram.com/izzulft'} size={48} />
              <div>
                <div className="mono-tag bh-qr-caption">{copy.finalArtwork}</div>
                <a
                  href={safeDeliverableUrl || 'https://instagram.com/izzulft'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bh-qr-link"
                >
                  {safeDeliverableUrl || 'instagram.com/izzulft'}
                </a>
              </div>
            </div>
          </div>
          <SlotVisual src={slot('keyPack')} label="On-Set Cinema Rig & Boom" ratio="16 / 9.5" onZoom={openZoom} className="bh-round-none" />
        </div>

        <div className="b02d-doc-bay screening-room theme-dark print-hide">
          <div className="b02d-film-pills reel-pill-row" role="group" aria-label={copy.selectReelAria}>
            {films.map((film, idx) => (
              <button
                key={film.id}
                type="button"
                className={`reel-pill-btn ${idx === activeFilmIdx ? 'is-active' : ''}`}
                aria-pressed={idx === activeFilmIdx}
                onClick={() => {
                  playRelayClick(soundEnabled);
                  setActiveFilmIdx(idx);
                  setPlayingDoc(false);
                }}
              >
                <span className="reel-pill-code">{film.code}</span>
                <span>{film.shortLabel}</span>
              </button>
            ))}
          </div>
          {playingDoc ? (
            <div className="b02d-doc-playing">
              <video
                key={activeFilm.videoSrc}
                src={activeFilm.videoSrc}
                poster={activeFilm.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className={`reel-video-el ${activeFilm.vertical ? 'is-vertical' : ''}`}
              />
              <button
                type="button"
                className="reel-close-btn b02d-doc-close"
                onClick={() => setPlayingDoc(false)}
              >
                {copy.closePlayer}
              </button>
            </div>
          ) : (
            <div className="b02d-doc-poster">
              <img
                src={activeFilm.poster}
                alt={activeFilm.title}
                width={activeFilm.vertical ? 540 : 960}
                height={activeFilm.vertical ? 960 : 540}
                loading="lazy"
                className={activeFilm.vertical ? 'art-img-contain' : 'art-img-cover'}
              />
              <button
                type="button"
                className="reel-play-overlay"
                aria-label={`${copy.watchDocReel} ${activeFilm.duration}, ${activeFilm.title}`}
                onClick={() => {
                  playRelayClick(soundEnabled);
                  setPlayingDoc(true);
                }}
              >
                <span className="reel-play-circle" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                    <polygon points="8 5 19 12 8 19 8 5" />
                  </svg>
                </span>
                <span className="reel-play-label">
                  {copy.watchDocReel} &bull; {activeFilm.duration}
                </span>
              </button>
            </div>
          )}
        </div>

        <div className="b02d-strip-bleed">
          <SlotVisual src={slot('strip1')} label="Production Monitor Frame" ratio="4 / 3" onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('strip2')} label="Rigging & Camera Support" ratio="4 / 3" onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('strip3')} label="Sebab Akibat Poster" ratio="4 / 3" onZoom={openZoom} className="bh-round-none" />
        </div>
      </div>
    </article>
  );
}

const LIGHT_IDS: StageLightPreset[] = ['tungsten', 'crimson', 'cool'];

export function BroadcastStageRigBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, motionPaused, soundEnabled, copy, stageRigCopy, onOpenDossier } = ctx;
  const [activeCam, setActiveCam] = useState<StageCamId>(0);
  const [lightPreset, setLightPreset] = useState<StageLightPreset>('tungsten');
  const [resetNonce, setResetNonce] = useState(0);

  return (
    <article id={project.id} className="bh-board bh-board--stagerig" aria-labelledby={`${project.id}-h`}>
      <div className="sr-header">
        <div className="sr-meta">
          <h3 id={`${project.id}-h`} className="b03a-title">{project.title}</h3>
          <p className="b03a-sub">{project.subtitle}</p>
          <p className="b03a-pipeline">{project.contributionHeading}</p>
          <p className="bh-copy-sm">{project.summary}</p>
          <div className="board-action-row print-hide">
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => {
                playRelayClick(soundEnabled);
                onOpenDossier(project);
              }}
            >
              {copy.dossierBtn}
            </button>
          </div>
        </div>

        <div className="sr-console-note">
          <span className="sr-status-dot" aria-hidden="true" />
          <span>
            {stageRigCopy.cams[activeCam]} &middot; {stageRigCopy.lights[lightPreset]}
          </span>
        </div>
      </div>

      <div className="screening-room-bay theme-dark">
        <div className="stage-rig-viewport">
          <Suspense
            fallback={
              <img
                src="/media/ingested/proj-04b/01-01-stage-rig-preview.webp"
                alt={project.title}
                width={960}
                height={540}
                className="art-img-cover"
              />
            }
          >
            <ThreeBroadcastStageRig
              activeCam={activeCam}
              lightPreset={lightPreset}
              paused={motionPaused}
              resetNonce={resetNonce}
              hint={stageRigCopy.orbitHint}
            />
          </Suspense>
          <img
            src="/media/ingested/proj-04b/01-01-stage-rig-preview.webp"
            alt={project.title}
            width={960}
            height={540}
            className="print-only-art art-img-cover"
          />
        </div>

        <div className="rig-control-bar print-hide">
            <div className="rig-ctrl-group">
              <span className="rig-ctrl-lbl">{stageRigCopy.camLabel}</span>
              <div className="rig-btn-row" role="group" aria-label={stageRigCopy.camAria}>
                {stageRigCopy.cams.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    className={`rig-btn rig-btn--cam ${activeCam === idx ? 'is-active' : ''}`}
                    aria-pressed={activeCam === idx}
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setActiveCam(idx as StageCamId);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rig-ctrl-group">
              <span className="rig-ctrl-lbl">{stageRigCopy.lightLabel}</span>
              <div className="rig-btn-row" role="group" aria-label={stageRigCopy.lightAria}>
                {LIGHT_IDS.map((lid) => (
                  <button
                    key={lid}
                    type="button"
                    className={`rig-btn rig-btn--light ${lightPreset === lid ? 'is-active' : ''}`}
                    aria-pressed={lightPreset === lid}
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setLightPreset(lid);
                    }}
                  >
                    <span className={`rig-swatch rig-swatch--${lid}`} aria-hidden="true" />
                    <span>{stageRigCopy.lights[lid]}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="rig-btn"
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setResetNonce((n) => n + 1);
                  }}
                >
                  {stageRigCopy.resetView}
                </button>
              </div>
            </div>
          </div>
      </div>

      <dl className="b03a-spec-grid">
        <div className="b03a-spec-cell">
          <dt>{stageRigCopy.specRigLabel}</dt>
          <dd>{stageRigCopy.specRigVal}</dd>
        </div>
        <div className="b03a-spec-cell">
          <dt>{stageRigCopy.specLightLabel}</dt>
          <dd>{stageRigCopy.specLightVal}</dd>
        </div>
        <div className="b03a-spec-cell">
          <dt>{stageRigCopy.specRenderLabel}</dt>
          <dd>{stageRigCopy.specRenderVal}</dd>
        </div>
      </dl>
    </article>
  );
}
