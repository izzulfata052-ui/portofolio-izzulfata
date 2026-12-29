import { useRef, useState, type RefObject } from 'react';
import type { PortfolioProject } from '../../data/types';
import type { UiCopy } from '../../i18n/translations';
import {
  ArtBroadcastFrame,
  ArtPhotoFrame,
  ArtShowreelStage,
  ArtWebDesktop,
  ArtWebMobile,
  type BroadcastFeed,
  type WebStageMode
} from '../art/HybridArt';
import { sanitizeHref, sanitizeVideoEmbedUrl } from '../../utils/security';
import { SlotVisual } from '../SlotVisual';

export interface BoardRenderContext {
  project: PortfolioProject;
  showEditControls: boolean;
  isCleanView: boolean;
  motionPaused: boolean;
  copy: UiCopy['boards'];
  slot: (key: string) => string | undefined;
  upload: (key: string) => (url: string) => void;
  openZoom: (src: string, label: string) => void;
  renderEditBar: (dark?: boolean) => React.ReactNode;
}

export const PHOTO_FRAMES = [
  { key: 'photo1', label: 'Stage Lights', n: 1 as const },
  { key: 'photo2', label: 'Portrait', n: 2 as const },
  { key: 'photo3', label: 'Documentary', n: 3 as const },
  { key: 'photo4', label: 'Backstage', n: 4 as const }
];

function parseTimecodeSeconds(tc: string): number {
  const parts = tc.split(':').map((n) => Number(n));
  if (parts.length === 2 && parts.every((n) => Number.isFinite(n))) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

export function ShowreelBroadcastBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, showEditControls, isCleanView, motionPaused, copy, slot, upload, openZoom, renderEditBar } = ctx;
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeFeed, setActiveFeed] = useState<BroadcastFeed>('PGM');
  const [selectedMonitorKey, setSelectedMonitorKey] = useState<'hero' | 'frame1' | 'frame2' | 'frame3'>('hero');
  const [viewMode, setViewMode] = useState<'pgm' | 'quad'>('pgm');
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
    { key: 'frame3', code: 'CAM 04', label: 'EVIO MULTIMEDIA VMIX', src: slot('frame3'), chapterIdx: 3, feed: 'PVW' }
  ];
  const activeQuadIdx = Math.max(0, quadSources.findIndex((q) => q.key === selectedMonitorKey));
  const previewQuadIdx = (activeQuadIdx + 1) % quadSources.length;
  const feedOptions: Array<{
    id: BroadcastFeed;
    n: 1 | 2 | 3;
    slotKey: 'frame1' | 'frame2' | 'frame3';
    label: string;
    shortLabel: string;
  }> = [
    { id: 'CAM 1', n: 1, slotKey: 'frame1', label: 'camera feed', shortLabel: 'CAM 01' },
    { id: 'PGM', n: 2, slotKey: 'frame2', label: 'playback feed', shortLabel: 'PLAYBACK' },
    { id: 'PVW', n: 3, slotKey: 'frame3', label: 'vmix live feed', shortLabel: 'VMIX LIVE' }
  ];

  const chapterKeys: Array<'hero' | 'frame1' | 'frame2' | 'frame3'> = ['hero', 'frame1', 'frame2', 'frame3'];
  const chapterFeeds: BroadcastFeed[] = ['PGM', 'CAM 1', 'PGM', 'PVW'];
  const activeMonitorSrc =
    selectedMonitorKey === 'hero'
      ? project.coverImageUrl || slot('hero')
      : slot(selectedMonitorKey) || project.coverImageUrl || slot('hero');
  const activeMonitorLabel =
    selectedMonitorKey === 'hero'
      ? 'Showreel Cover (16:9)'
      : selectedMonitorKey === 'frame1'
        ? 'Flow Media Camera Feed'
        : selectedMonitorKey === 'frame2'
          ? 'Ace One Playback Feed'
          : 'Evio Multimedia vMix Live';

  const handleSelectChapter = (idx: number, tc: string) => {
    setActiveChapter(idx);
    setSelectedMonitorKey(chapterKeys[idx] ?? 'hero');
    setActiveFeed(chapterFeeds[idx] ?? 'PGM');
    setWipeKey((k) => k + 1);
    if (videoRef.current) {
      videoRef.current.currentTime = parseTimecodeSeconds(tc);
    }
  };

  return (
    <article id={project.id} className="bh-board bh-board--broadcast theme-dark matted-card" aria-labelledby={`${project.id}-h`}>
      {renderEditBar(true)}
      <div className="bbr-header">
        <div className="bbr-meta">
          <div className="bbr-badges">
            <span className="bbr-pill bbr-pill--onair">ON AIR</span>
            <span className="bbr-pill bbr-pill--pgm">{activeFeed}</span>
            <span className="bbr-pill">{currentTimecode}</span>
            <span className="bbr-pill">1080p60</span>
            {!isCleanView && !safeEmbedUrl && !project.videoFileUrl && (
              <div className="bbr-mv-switch print-hide" role="group" aria-label={copy.multiviewAria}>
                <button
                  type="button"
                  className={`bbr-mv-btn ${viewMode === 'pgm' ? 'is-active' : ''}`}
                  aria-pressed={viewMode === 'pgm'}
                  onClick={() => setViewMode('pgm')}
                >
                  {copy.pgmView}
                </button>
                <button
                  type="button"
                  className={`bbr-mv-btn ${viewMode === 'quad' ? 'is-active' : ''}`}
                  aria-pressed={viewMode === 'quad'}
                  onClick={() => setViewMode('quad')}
                >
                  {copy.quadView}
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
          <p className="bh-copy-sm" style={{ color: 'var(--ink-on-dark-sec)' }}>{project.summary}</p>
        </div>

        <div className="bbr-player-wrap">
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
                      setSelectedMonitorKey(q.key);
                      setActiveChapter(q.chapterIdx);
                      setActiveFeed(q.feed);
                      setWipeKey((k) => k + 1);
                    }}
                  >
                    {q.src ? (
                      <img src={q.src} alt={`${q.code} ${q.label}`} loading="lazy" />
                    ) : (
                      <ArtBroadcastFrame n={((qIdx % 3) + 1) as 1 | 2 | 3} active={isPgm} />
                    )}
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
                fallbackArt={
                  <ArtShowreelStage
                    activeChapter={activeChapter}
                    timecode={currentTimecode}
                    activeFeed={activeFeed}
                    paused={motionPaused}
                  />
                }
                editMode={showEditControls}
                onUpload={upload('hero')}
                onZoom={openZoom}
                className="bh-round-md"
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
          const isSelected = selectedMonitorKey === feed.slotKey || (!slot(feed.slotKey) && activeFeed === feed.id);
          const feedSrc = slot(feed.slotKey);
          return (
            <div key={feed.id} className={`bbr-feed-cell ${isSelected ? 'is-active' : ''}`}>
              {!showEditControls ? (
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
                    setSelectedMonitorKey(feed.slotKey);
                    setActiveFeed(feed.id);
                    if (fIdx + 1 < chapters.length) setActiveChapter(fIdx + 1);
                    setWipeKey((k) => k + 1);
                  }}
                >
                  {feedSrc ? (
                    <span className="bbr-feed-img-wrap">
                      <img src={feedSrc} alt={`${feed.shortLabel} ${feed.label}`} loading="lazy" />
                      <span className={`bbr-feed-tag ${isSelected ? 'is-live' : ''}`}>{feed.shortLabel}</span>
                    </span>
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
                      setSelectedMonitorKey(q.key);
                      setActiveChapter(q.chapterIdx);
                      setActiveFeed(q.feed);
                      setWipeKey((k) => k + 1);
                    }}
                  >
                    {q.src ? (
                      <img src={q.src} alt={`${q.code} ${q.label}`} loading="lazy" />
                    ) : (
                      <ArtBroadcastFrame n={((qIdx % 3) + 1) as 1 | 2 | 3} active={isPgm} />
                    )}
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
                    <ArtBroadcastFrame n={feed.n} active={isSelected} />
                  )}
                </button>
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
                      setSelectedMonitorKey(q.key);
                      setActiveChapter(q.chapterIdx);
                      setActiveFeed(q.feed);
                      setWipeKey((k) => k + 1);
                    }}
                  >
                    {q.src ? (
                      <img src={q.src} alt={`${q.code} ${q.label}`} loading="lazy" />
                    ) : (
                      <ArtBroadcastFrame n={((qIdx % 3) + 1) as 1 | 2 | 3} active={isPgm} />
                    )}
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
                <SlotVisual
                  src={feedSrc}
                  label={feed.label}
                  ratio="16 / 9"
                  fallbackArt={<ArtBroadcastFrame n={feed.n} active={isSelected} />}
                  editMode={showEditControls}
                  onUpload={upload(feed.slotKey)}
                  onZoom={openZoom}
                  className="bh-round-sm"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="bbr-footer">
        <div className="bbr-stack">
          {(project.techStack || ['vMix', 'OBS Studio', 'Multi-Cam']).map((item) => (
            <span key={item} className="bbr-tag">{item}</span>
          ))}
        </div>
        {safeDeliverableUrl && (
          <a href={safeDeliverableUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
            {copy.viewChannel}
          </a>
        )}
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
  const { project, showEditControls, copy, slot, upload, openZoom, renderEditBar } = ctx;
  const exif = project.exifMeta || ['35mm', 'f/1.8', '1/250s', 'ISO 400'];

  const renderPhotoCell = (idx: number, ratio: string, fill = false) => {
    const item = PHOTO_FRAMES[idx];
    const src = idx === 0 ? project.coverImageUrl || slot(item.key) || slot('hero') : slot(item.key);
    if (showEditControls) {
      return (
        <SlotVisual
          src={src}
          label={`${item.label} Frame`}
          ratio={ratio}
          fallbackArt={<ArtPhotoFrame n={item.n} />}
          editMode={showEditControls}
          onUpload={upload(item.key)}
          onZoom={openZoom}
          className={fill ? 'bh-round-md bph-fill' : 'bh-round-md'}
        />
      );
    }
    return (
      <button
        type="button"
        className={`bph-frame-btn bh-round-md ${fill ? 'bph-fill' : ''}`}
        style={{ aspectRatio: ratio }}
        aria-label={`Open ${item.label} frame in gallery lightbox`}
        onClick={() => onOpenLightbox(idx)}
      >
        <span className="bph-frame-media">
          {src ? (
            <img src={src} alt={`${item.label} photography frame`} loading="lazy" />
          ) : (
            <ArtPhotoFrame n={item.n} />
          )}
        </span>
      </button>
    );
  };

  return (
    <article id={project.id} className="bh-board bh-board--photo matted-card" aria-labelledby={`${project.id}-h`}>
      {renderEditBar()}
      <div className="bph-top">
        <div className="bph-meta">
          <h3 id={`${project.id}-h`} className="bh-serif-title">{project.title}</h3>
          <p className="b01a-sub">{project.subtitle}</p>
          <div className="bh-kv-lines">
            <div><strong>{copy.client}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
          <p className="bh-copy-sm">{project.summary}</p>
        </div>
        <div className="bph-exif-wrap">
          <strong className="bph-exif-head">{project.contributionHeading}</strong>
          <div className="bph-exif-pills" aria-label="Camera EXIF settings">
            {exif.map((tag) => (
              <span key={tag} className="bph-exif-pill">{tag}</span>
            ))}
          </div>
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
    </article>
  );
}

export function Web3DShowcaseBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, showEditControls, isCleanView, copy, slot, upload, openZoom, renderEditBar } = ctx;
  const [webStageMode, setWebStageMode] = useState<WebStageMode>('preview');
  const modeOptions: Array<{ id: WebStageMode; label: string }> = [
    { id: 'preview', label: copy.preview },
    { id: 'wireframe', label: copy.wireframe },
    { id: 'grid', label: copy.grid }
  ];
  const safeDemoUrl = sanitizeHref(project.deliverableUrl);
  const safeRepoUrl = sanitizeHref(project.repoUrl);

  return (
    <article id={project.id} className="bh-board bh-board--web3d theme-dark matted-card" aria-labelledby={`${project.id}-h`}>
      {renderEditBar(true)}
      <div className="bwb-top">
        <div className="bwb-meta">
          <span className="bwb-badge">WEB &bull; INTERACTIVE</span>
          <h3 id={`${project.id}-h`} className="bwb-title">{project.title}</h3>
          <p className="bwb-sub">{project.subtitle}</p>
          <div className="bh-kv-lines">
            <div><strong>{copy.client}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
          <p className="bh-copy-sm" style={{ color: 'var(--ink-on-dark-sec)' }}>{project.summary}</p>
          <div className="bwb-stack">
            {(project.techStack || ['React 19', 'TypeScript', 'GSAP', 'Three.js']).map((item) => (
              <span key={item} className="bwb-chip">{item}</span>
            ))}
          </div>
          <div className="bwb-actions">
            {safeDemoUrl && (
              <a href={safeDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cobalt">
                {copy.liveDemo}
              </a>
            )}
            {safeRepoUrl && (
              <a href={safeRepoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
                {copy.githubRepo}
              </a>
            )}
          </div>
        </div>

        <div className="bwb-stage" data-depth-stage="web3d">
          {!isCleanView && (
            <div className="bwb-mode-bar print-hide" role="group" aria-label={copy.viewportModeAria}>
              {modeOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`bwb-mode-btn ${webStageMode === opt.id ? 'is-active' : ''}`}
                  aria-pressed={webStageMode === opt.id}
                  onClick={() => setWebStageMode(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
          <div className="bwb-browser">
            <div className="bwb-browser-bar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <SlotVisual
              src={webStageMode === 'preview' ? project.coverImageUrl || slot('desktopMock') || slot('hero') : undefined}
              label="Desktop Preview (16:10)"
              ratio="16 / 10"
              fallbackArt={<ArtWebDesktop mode={webStageMode} />}
              editMode={showEditControls}
              onUpload={upload('desktopMock')}
              onZoom={openZoom}
              className="bh-round-none"
            />
          </div>
          <div className="bwb-mobile">
            <SlotVisual
              src={webStageMode === 'preview' ? slot('mobileMock') : undefined}
              label="Mobile Preview (9:18)"
              ratio="9 / 18"
              fallbackArt={<ArtWebMobile mode={webStageMode} />}
              editMode={showEditControls}
              onUpload={upload('mobileMock')}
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
  const exif = project.exifMeta || ['35mm', 'f/1.8', '1/250s', 'ISO 400'];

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
              {current.label} ({index + 1} / {PHOTO_FRAMES.length})
            </h4>
            <div className="lightbox-exif">
              {exif.map((tag) => (
                <span key={tag} className="bph-exif-pill bph-exif-pill--dark">{tag}</span>
              ))}
            </div>
          </div>
          <button ref={closeRef} type="button" className="btn btn-ghost-dark" onClick={onClose}>
            {copy.close}
          </button>
        </div>
        <div className="lightbox-media lightbox-media--cinema">
          {src ? (
            <img
              src={src}
              alt={`${current.label} frame`}
              style={{ width: '100%', height: 'auto', maxHeight: '62dvh', objectFit: 'contain', borderRadius: 12 }}
            />
          ) : (
            <div
              style={{
                height: current.n === 2 ? 'min(58dvh, 480px)' : 'auto',
                width: current.n === 2 ? 'auto' : '100%',
                maxWidth: '100%',
                aspectRatio: current.n === 2 ? '3 / 4' : current.n === 1 ? '4 / 3' : '16 / 10',
                borderRadius: 12,
                overflow: 'hidden',
                margin: '0 auto'
              }}
            >
              <ArtPhotoFrame n={current.n} />
            </div>
          )}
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
            className="btn btn-cobalt"
            onClick={() => onChangeIndex((index + 1) % PHOTO_FRAMES.length)}
          >
            {copy.nextFrame}
          </button>
        </div>
      </div>
    </div>
  );
}
