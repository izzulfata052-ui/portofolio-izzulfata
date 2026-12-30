import { useRef, useState, type RefObject } from 'react';
import type { PortfolioProject } from '../../data/types';
import type { UiCopy } from '../../i18n/translations';
import { sanitizeHref, sanitizeVideoEmbedUrl } from '../../utils/security';
import { playRelayClick } from '../../utils/studioSound';
import { SlotVisual } from '../SlotVisual';

export interface BoardRenderContext {
  project: PortfolioProject;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['boards'];
  stageRigCopy: UiCopy['stageRig'];
  slot: (key: string) => string | undefined;
  openZoom: (src: string, label: string) => void;
  onOpenDossier: (project: PortfolioProject) => void;
}

export const PHOTO_FRAMES = [
  { key: 'photo1', code: '01A', label: 'M4HAKAL LOTM Stage' },
  { key: 'photo2', code: '02A', label: 'M4HAKAL AXPO Bassist' },
  { key: 'photo3', code: '03A', label: 'M4HAKAL AXPO Drum Fisheye' },
  { key: 'photo4', code: '04A', label: 'Showklik 2025 Crimson Stage' },
  { key: 'photo5', code: '05A', label: 'Numinous Editorial Portrait' },
  { key: 'photo6', code: '06A', label: 'The Gardens Live LED' }
];

type BroadcastFeed = 'CAM 1' | 'PGM' | 'PVW';
type WebStageMode = 'preview' | 'wireframe' | 'grid';

function parseTimecodeSeconds(tc: string): number {
  const parts = tc.split(':').map((n) => Number(n));
  if (parts.length === 2 && parts.every((n) => Number.isFinite(n))) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

function WebLayerDiagram({ mode, mobile = false }: { mode: WebStageMode; mobile?: boolean }) {
  const vb = mobile ? '0 0 180 360' : '0 0 640 400';
  const stroke = mode === 'wireframe' ? '#EFECE6' : '#6CA8C8';
  const bg = mode === 'wireframe' ? '#11100F' : '#14171A';
  return (
    <svg viewBox={vb} className="art-svg" role="img" aria-label={mobile ? 'Mobile layout blueprint' : 'Desktop layout blueprint'}>
      <rect width={mobile ? 180 : 640} height={mobile ? 360 : 400} fill={bg} />
      {mode === 'grid' && (
        <g stroke="rgba(108,168,200,0.28)" strokeWidth="1">
          {(mobile ? [18, 54, 90, 126, 162] : [40, 120, 200, 280, 360, 440, 520, 600]).map((x) => (
            <line key={x} x1={x} y1={0} x2={x} y2={mobile ? 360 : 400} />
          ))}
        </g>
      )}
      <rect x={mobile ? 16 : 32} y={mobile ? 20 : 26} width={mobile ? 148 : 576} height={mobile ? 32 : 42} fill="none" stroke={stroke} strokeWidth="1.5" />
      <rect x={mobile ? 16 : 32} y={mobile ? 68 : 88} width={mobile ? 148 : 340} height={mobile ? 132 : 168} fill="rgba(200,62,43,0.14)" stroke={stroke} strokeWidth="1.5" />
      {!mobile && (
        <rect x={392} y={88} width={216} height={168} fill="none" stroke={stroke} strokeWidth="1.5" strokeDasharray="5 4" />
      )}
      <rect x={mobile ? 16 : 32} y={mobile ? 220 : 278} width={mobile ? 68 : 178} height={mobile ? 96 : 88} fill="none" stroke={stroke} strokeWidth="1.2" />
      <rect x={mobile ? 96 : 231} y={mobile ? 220 : 278} width={mobile ? 68 : 178} height={mobile ? 96 : 88} fill="none" stroke={stroke} strokeWidth="1.2" />
      {!mobile && (
        <rect x={430} y={278} width={178} height={88} fill="none" stroke={stroke} strokeWidth="1.2" />
      )}
    </svg>
  );
}

export function ShowreelBroadcastBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, motionPaused, soundEnabled, copy, slot, openZoom, onOpenDossier } = ctx;
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeFeed, setActiveFeed] = useState<BroadcastFeed>('PGM');
  const [selectedMonitorKey, setSelectedMonitorKey] = useState<'hero' | 'frame1' | 'frame2' | 'frame3'>('hero');
  const [viewMode, setViewMode] = useState<'pgm' | 'quad' | 'bts'>('pgm');
  const [wipeKey, setWipeKey] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const chapters = project.chapters || [];
  const currentTimecode = chapters[activeChapter]?.time || '00:00';
  const safeEmbedUrl = sanitizeVideoEmbedUrl(project.videoEmbedUrl);
  const safeDeliverableUrl = sanitizeHref(project.deliverableUrl);
  const quadSources: Array<{
    key: 'hero' | 'frame1' | 'frame2' | 'frame3';
    code: string;
    label: string;
    src: string | undefined;
    chapterIdx: number;
    feed: BroadcastFeed;
  }> = [
    { key: 'hero', code: 'CAM 01', label: 'STMM ON AIR CTRL', src: project.coverImageUrl || slot('hero'), chapterIdx: 0, feed: 'PGM' },
    { key: 'frame1', code: 'CAM 02', label: 'FLOW MEDIA CAM', src: slot('frame1'), chapterIdx: 1, feed: 'CAM 1' },
    { key: 'frame2', code: 'CAM 03', label: 'ACE ONE PLAYBACK', src: slot('frame2'), chapterIdx: 2, feed: 'PGM' },
    { key: 'frame3', code: 'CAM 04', label: 'NATIVE RADIO ON AIR', src: slot('frame3'), chapterIdx: 3, feed: 'PVW' }
  ];
  const activeQuadIdx = Math.max(0, quadSources.findIndex((q) => q.key === selectedMonitorKey));
  const previewQuadIdx = (activeQuadIdx + 1) % quadSources.length;
  const feedOptions: Array<{
    id: BroadcastFeed;
    slotKey: 'frame1' | 'frame2' | 'frame3';
    label: string;
    shortLabel: string;
  }> = [
    { id: 'CAM 1', slotKey: 'frame1', label: 'camera feed', shortLabel: 'CAM 01' },
    { id: 'PGM', slotKey: 'frame2', label: 'playback feed', shortLabel: 'PLAYBACK' },
    { id: 'PVW', slotKey: 'frame3', label: 'native radio control feed', shortLabel: 'ON AIR' }
  ];

  const chapterKeys: Array<'hero' | 'frame1' | 'frame2' | 'frame3'> = ['hero', 'frame1', 'frame2', 'frame3'];
  const chapterFeeds: BroadcastFeed[] = ['PGM', 'CAM 1', 'PGM', 'PVW'];
  const activeMonitorSrc =
    selectedMonitorKey === 'hero'
      ? project.coverImageUrl || slot('hero')
      : slot(selectedMonitorKey) || project.coverImageUrl || slot('hero');
  const activeMonitorLabel =
    selectedMonitorKey === 'hero'
      ? 'Live Control Room (16:9)'
      : selectedMonitorKey === 'frame1'
        ? 'Flow Media Camera Feed'
        : selectedMonitorKey === 'frame2'
          ? 'Ace One Playback Feed'
          : 'Native Radio ON AIR Control';

  const handleSelectChapter = (idx: number, tc: string) => {
    playRelayClick(soundEnabled);
    setActiveChapter(idx);
    setSelectedMonitorKey(chapterKeys[idx] ?? 'hero');
    setActiveFeed(chapterFeeds[idx] ?? 'PGM');
    setWipeKey((k) => k + 1);
    if (videoRef.current) {
      videoRef.current.currentTime = parseTimecodeSeconds(tc);
    }
  };

  return (
    <article id={project.id} className="bh-board bh-board--broadcast" aria-labelledby={`${project.id}-h`}>
      <div className="bbr-header">
        <div className="bbr-meta">
          <div className="bbr-spec-bar">
            <span className="bbr-spec-readout">
              <span className="bbr-spec-live">{activeFeed}</span>
              <span> &middot; {currentTimecode} &middot; 1080p60</span>
            </span>
            {!safeEmbedUrl && !project.videoFileUrl && (
              <div className="bbr-mv-switch print-hide" role="group" aria-label={copy.multiviewAria}>
                <button
                  type="button"
                  className={`bbr-mv-btn ${viewMode === 'pgm' ? 'is-active' : ''}`}
                  aria-pressed={viewMode === 'pgm'}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setViewMode('pgm');
                  }}
                >
                  {copy.pgmView}
                </button>
                <button
                  type="button"
                  className={`bbr-mv-btn ${viewMode === 'quad' ? 'is-active' : ''}`}
                  aria-pressed={viewMode === 'quad'}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setViewMode('quad');
                  }}
                >
                  {copy.quadView}
                </button>
                <button
                  type="button"
                  className={`bbr-mv-btn ${viewMode === 'bts' ? 'is-active' : ''}`}
                  aria-pressed={viewMode === 'bts'}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setViewMode('bts');
                  }}
                >
                  {copy.liveBtsBtn}
                </button>
              </div>
            )}
          </div>
          <h3 id={`${project.id}-h`} className="bbr-title">{project.title}</h3>
          <p className="bbr-sub">{project.subtitle}</p>
          <div className="bh-kv-lines">
            <div><strong>{copy.client}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
          <p className="bh-copy-sm">{project.summary}</p>
        </div>

        <div className="bbr-player-wrap screening-room theme-dark">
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
              className="bbr-iframe"
            />
          ) : project.videoFileUrl ? (
            <video
              ref={videoRef}
              src={project.videoFileUrl}
              poster={project.coverImageUrl || slot('hero')}
              controls
              playsInline
              preload="metadata"
              className="bbr-video"
            />
          ) : viewMode === 'bts' ? (
            <video
              src="/media/reels/bts-evio-vmix-ops.mp4"
              poster="/media/bts/poster-evio-vmix.webp"
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="bbr-video print-hide"
            />
          ) : viewMode === 'quad' ? (
            <div className="bbr-quad-grid" role="group" aria-label={copy.multiviewAria}>
              {quadSources.map((q, qIdx) => {
                const isPgm = qIdx === activeQuadIdx;
                const isPvw = qIdx === previewQuadIdx;
                return (
                  <button
                    key={q.key}
                    type="button"
                    className={`bbr-quad-cell ${isPgm ? 'is-pgm' : isPvw ? 'is-pvw' : ''}`}
                    aria-pressed={isPgm}
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setSelectedMonitorKey(q.key);
                      setActiveChapter(q.chapterIdx);
                      setActiveFeed(q.feed);
                      setWipeKey((k) => k + 1);
                    }}
                  >
                    {q.src && <img src={q.src} alt={`${q.code} ${q.label}`} width={480} height={270} loading="lazy" />}
                    <span className="bbr-quad-scrim" aria-hidden="true" />
                    <span className="bbr-quad-umd">
                      <span className={`bbr-quad-tally ${isPgm ? 'is-pgm' : isPvw ? 'is-pvw' : ''}`}>
                        {isPgm ? 'PGM' : isPvw ? 'PVW' : q.code}
                      </span>
                      <span className="bbr-quad-label">{q.label}</span>
                    </span>
                    <span className={`bbr-vu-wrap ${motionPaused ? 'is-paused' : ''}`} aria-hidden="true">
                      <span className="bbr-vu-bar bbr-vu-bar--l" />
                      <span className="bbr-vu-bar bbr-vu-bar--r" />
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="bbr-stage-relative">
              <SlotVisual
                src={activeMonitorSrc}
                label={activeMonitorLabel}
                ratio="16 / 9"
                onZoom={openZoom}
                className="bh-round-none"
              />
              {wipeKey > 0 && <span key={wipeKey} className="bbr-wipe-flash" aria-hidden="true" />}
            </div>
          )}
        </div>
      </div>

      {chapters.length > 0 && (
        <div className="bbr-chapters" role="tablist" aria-label="Showreel chapter timestamps">
          {chapters.map((ch, idx) => (
            <button
              key={`${ch.time}-${ch.label}`}
              type="button"
              role="tab"
              aria-selected={activeChapter === idx}
              className={`bbr-ch-btn ${activeChapter === idx ? 'is-active' : ''}`}
              onClick={() => handleSelectChapter(idx, ch.time)}
            >
              <span className="bbr-ch-time">{ch.time}</span>
              <span>{ch.label}</span>
            </button>
          ))}
        </div>
      )}

      <div className="bbr-frames">
        {feedOptions.map((feed, fIdx) => {
          const isSelected = selectedMonitorKey === feed.slotKey;
          const feedSrc = slot(feed.slotKey);
          return (
            <div key={feed.id} className={`bbr-feed-cell ${isSelected ? 'is-active' : ''}`}>
              <button
                type="button"
                className="bbr-feed-btn"
                aria-pressed={isSelected}
                aria-label={
                  isSelected
                    ? `${feed.shortLabel}, active on program monitor`
                    : `${feed.shortLabel}, switch program monitor to ${feed.label}`
                }
                onClick={() => {
                  playRelayClick(soundEnabled);
                  setSelectedMonitorKey(feed.slotKey);
                  setActiveFeed(feed.id);
                  if (fIdx + 1 < chapters.length) setActiveChapter(fIdx + 1);
                  setWipeKey((k) => k + 1);
                }}
              >
                {feedSrc && (
                  <span className="bbr-feed-img-wrap">
                    <img src={feedSrc} alt={`${feed.shortLabel} ${feed.label}`} width={480} height={270} loading="lazy" />
                    <span className={`bbr-feed-tag ${isSelected ? 'is-live' : ''}`}>{feed.shortLabel}</span>
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="bbr-footer">
        <p className="bbr-stack-line">
          {(project.techStack || ['vMix Live', 'NDI / SDI', 'Multi-Cam']).join(' \u00b7 ')}
        </p>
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
          {safeDeliverableUrl && (
            <a href={safeDeliverableUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
              {copy.viewChannel}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function PhotoEditorialBoard({
  ctx,
  onOpenLightbox
}: {
  ctx: BoardRenderContext;
  onOpenLightbox: (idx: number) => void;
}) {
  const { project, soundEnabled, copy, slot, onOpenDossier } = ctx;
  const exif = project.exifMeta || ['35mm', 'f/2.2', '1/320s', 'ISO 1600'];
  const [playingConcert, setPlayingConcert] = useState(false);

  const renderPhotoCell = (idx: number, ratio: string, fill = false) => {
    const item = PHOTO_FRAMES[idx];
    const src = idx === 0 ? project.coverImageUrl || slot(item.key) || slot('hero') : slot(item.key);
    const dimMap: Record<string, { w: number; h: number }> = {
      '4 / 3': { w: 800, h: 600 },
      '3 / 4': { w: 600, h: 800 },
      '16 / 10': { w: 800, h: 500 },
      '4 / 5': { w: 640, h: 800 }
    };
    const dims = dimMap[ratio] ?? { w: 800, h: 600 };
    return (
      <button
        type="button"
        className={`bph-frame-btn bh-round-none ${fill ? 'bph-fill' : ''}`}
        style={{ aspectRatio: ratio }}
        aria-label={`${item.code} ${item.label}, open in 35mm contact sheet viewer`}
        onClick={() => {
          playRelayClick(soundEnabled);
          onOpenLightbox(idx);
        }}
      >
        <span className="bph-frame-media">
          {src && <img src={src} alt={`${item.label} photography frame`} width={dims.w} height={dims.h} loading="lazy" />}
          <span className="bph-frame-code" aria-hidden="true">{item.code}</span>
        </span>
      </button>
    );
  };

  return (
    <article id={project.id} className="bh-board bh-board--photo" aria-labelledby={`${project.id}-h`}>
      <div className="bph-top">
        <div className="bph-meta">
          <h3 id={`${project.id}-h`} className="bh-serif-title">{project.title}</h3>
          <p className="b01a-sub">{project.subtitle}</p>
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
        <div className="bph-exif-wrap">
          <strong className="bph-exif-head">{project.contributionHeading}</strong>
          <p className="bph-exif-line" aria-label="Camera EXIF settings">
            Sony ILCE-6300 &middot; {exif.join(' \u00b7 ')}
          </p>
          <p className="bh-copy-sm">{project.contributionText}</p>
        </div>
      </div>

      <div className="bph-grid">
        <div className="bph-main">{renderPhotoCell(0, '4 / 3', true)}</div>
        <div className="bph-side">{renderPhotoCell(1, '3 / 4', true)}</div>
        <div className="bph-sub">
          {renderPhotoCell(2, '16 / 10')}
          {renderPhotoCell(3, '16 / 10')}
        </div>
      </div>

      <div className="bph-sub-extra">
        {renderPhotoCell(4, '4 / 5', true)}
        {renderPhotoCell(5, '16 / 10', true)}
        <div className="bph-live-card screening-room theme-dark print-hide">
          {playingConcert ? (
            <>
              <video
                src="/media/reels/concert-mahakal-lotm.mp4"
                poster="/media/bts/poster-mahakal-live.webp"
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="reel-video-el"
              />
              <button
                type="button"
                className="bph-live-close"
                onClick={() => setPlayingConcert(false)}
              >
                {copy.closePlayer}
              </button>
            </>
          ) : (
            <>
              <img
                src="/media/bts/poster-mahakal-live.webp"
                alt="M4HAKAL LOTM live stage video capture"
                width={960}
                height={540}
                loading="lazy"
                className="art-img-cover"
              />
              <button
                type="button"
                className="reel-play-overlay"
                aria-label={`${copy.watchConcertReel} 0:14`}
                onClick={() => {
                  playRelayClick(soundEnabled);
                  setPlayingConcert(true);
                }}
              >
                <span className="reel-play-circle" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
                    <polygon points="8 5 19 12 8 19 8 5" />
                  </svg>
                </span>
                <span className="reel-play-label">
                  {copy.watchConcertReel} &bull; 0:14
                </span>
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export function Web3DShowcaseBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, soundEnabled, copy, slot, openZoom, onOpenDossier } = ctx;
  const [webStageMode, setWebStageMode] = useState<WebStageMode>('preview');
  const modeOptions: Array<{ id: WebStageMode; label: string }> = [
    { id: 'preview', label: copy.preview },
    { id: 'wireframe', label: copy.wireframe },
    { id: 'grid', label: copy.grid }
  ];
  const safeDemoUrl = sanitizeHref(project.deliverableUrl);
  const safeRepoUrl = sanitizeHref(project.repoUrl);

  return (
    <article id={project.id} className="bh-board bh-board--web3d" aria-labelledby={`${project.id}-h`}>
      <div className="bwb-top">
        <div className="bwb-meta">
          <h3 id={`${project.id}-h`} className="bwb-title">{project.title}</h3>
          <p className="bwb-sub">{project.subtitle}</p>
          <div className="bh-kv-lines">
            <div><strong>{copy.client}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
          <p className="bh-copy-sm">{project.summary}</p>
          <p className="bwb-stack-line">
            {(project.techStack || ['JavaScript', 'PostgreSQL', 'Dhanis AI', 'React 19']).join(' \u00b7 ')}
          </p>
          <div className="bwb-actions print-hide">
            {safeDemoUrl && (
              <a href={safeDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cobalt">
                {copy.liveDemo}
              </a>
            )}
            {safeRepoUrl && (
              <a href={safeRepoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                {copy.githubRepo}
              </a>
            )}
            <button
              type="button"
              className="btn btn-light"
              onClick={() => {
                playRelayClick(soundEnabled);
                onOpenDossier(project);
              }}
            >
              {copy.dossierBtn}
            </button>
          </div>
        </div>

        <div className="bwb-stage screening-room-open" data-depth-stage="web3d">
          <div className="bwb-mode-bar print-hide" role="group" aria-label={copy.viewportModeAria}>
            {modeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`bwb-mode-btn ${webStageMode === opt.id ? 'is-active' : ''}`}
                aria-pressed={webStageMode === opt.id}
                onClick={() => {
                  playRelayClick(soundEnabled);
                  setWebStageMode(opt.id);
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="bwb-browser theme-dark">
            <div className="bwb-browser-bar" aria-hidden="true">
              <span className="bwb-browser-url">dhanisproduction.vercel.app</span>
            </div>
            <SlotVisual
              src={webStageMode === 'preview' ? project.coverImageUrl || slot('desktopMock') || slot('hero') : undefined}
              label="Desktop Preview (16:10)"
              ratio="16 / 10"
              fallbackArt={<WebLayerDiagram mode={webStageMode} />}
              onZoom={openZoom}
              className="bh-round-none"
            />
          </div>
          <div className="bwb-mobile theme-dark">
            <SlotVisual
              src={webStageMode === 'preview' ? slot('mobileMock') : undefined}
              label="Mobile Preview (9:18)"
              ratio="9 / 18"
              fallbackArt={<WebLayerDiagram mode={webStageMode} mobile />}
              onZoom={openZoom}
              className="bh-round-none"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export function PhotoGalleryLightbox({
  project,
  index,
  slot,
  closeRef,
  onChangeIndex,
  copy,
  onClose
}: {
  project: PortfolioProject;
  index: number;
  slot: (key: string) => string | undefined;
  closeRef: RefObject<HTMLButtonElement | null>;
  onChangeIndex: (next: number) => void;
  copy: UiCopy['boards'];
  onClose: () => void;
}) {
  const current = PHOTO_FRAMES[index];
  const src = index === 0 ? project.coverImageUrl || slot(current.key) || slot('hero') : slot(current.key);
  const exif = project.exifMeta || ['35mm', 'f/2.2', '1/320s', 'ISO 1600'];

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-box lightbox-box--cinema" role="dialog" aria-modal="true" aria-labelledby="photo-lb-title">
        <div className="lightbox-head">
          <div>
            <h4 id="photo-lb-title" className="lightbox-title">
              {current.code} {current.label} ({index + 1} / {PHOTO_FRAMES.length})
            </h4>
            <p className="lightbox-exif-line">
              {copy.contactSheetLabel} &middot; {exif.join(' \u00b7 ')}
            </p>
          </div>
          <button ref={closeRef} type="button" className="btn btn-ghost-dark" onClick={onClose}>
            {copy.close}
          </button>
        </div>

        <div className="lightbox-media lightbox-media--cinema">
          {src && (
            <img
              src={src}
              alt={`${current.label} frame`}
              width={960}
              height={640}
              style={{ width: '100%', height: 'auto', maxHeight: '46dvh', objectFit: 'contain' }}
            />
          )}
        </div>

        <div className="cs-film-strip" role="group" aria-label={copy.contactSheetLabel}>
          {PHOTO_FRAMES.map((frame, fIdx) => {
            const thumbSrc = fIdx === 0 ? project.coverImageUrl || slot(frame.key) || slot('hero') : slot(frame.key);
            const active = fIdx === index;
            return (
              <button
                key={frame.key}
                type="button"
                className={`cs-thumb ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                onClick={() => onChangeIndex(fIdx)}
              >
                <span className="cs-sprockets" aria-hidden="true" />
                {thumbSrc && <img src={thumbSrc} alt={frame.label} width={160} height={100} />}
                <span className="cs-thumb-code">{frame.code}</span>
                <span className="cs-sprockets" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div className="lightbox-nav">
          <button
            type="button"
            className="btn btn-ghost-dark"
            onClick={() => onChangeIndex((index - 1 + PHOTO_FRAMES.length) % PHOTO_FRAMES.length)}
          >
            {copy.prevFrame}
          </button>
          <span className="mono-tag" style={{ color: 'var(--ink-on-dark-sec)' }}>
            {copy.arrowEscHint}
          </span>
          <button
            type="button"
            className="btn btn-paper-ink"
            onClick={() => onChangeIndex((index + 1) % PHOTO_FRAMES.length)}
          >
            {copy.nextFrame}
          </button>
        </div>
      </div>
    </div>
  );
}
