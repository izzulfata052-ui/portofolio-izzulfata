import { useRef, useState, type RefObject } from 'react';
import type { PhotographyCollectionSlug } from '../../data/photographyCatalog';
import type { PortfolioProject } from '../../data/types';
import type { UiCopy } from '../../i18n/translations';
import { sanitizeHref, sanitizeVideoEmbedUrl } from '../../utils/security';
import { playRelayClick } from '../../utils/studioSound';
import { SlotVisual } from '../SlotVisual';
import type { TheaterVideoRequest } from '../VideoTheaterModal';

export interface BoardRenderContext {
  project: PortfolioProject;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['boards'];
  slot: (key: string) => string | undefined;
  openZoom: (src: string, label: string) => void;
  onOpenDossier: (project: PortfolioProject) => void;
  onOpenPhotography?: (slug?: PhotographyCollectionSlug) => void;
  onOpenTheater?: (video: TheaterVideoRequest) => void;
}

export const PHOTO_FRAMES = [
  { key: 'photo1', code: '01A', label: 'M4HAKAL AXPO Full-Band Halo' },
  { key: 'photo2', code: '02A', label: 'M4HAKAL AXPO Bassist Portrait' },
  { key: 'photo3', code: '03A', label: 'M4HAKAL LOTM Guitar & Bass Duo' },
  { key: 'photo4', code: '04A', label: 'M4HAKAL AXPO Camera Monitor Crimson' },
  { key: 'photo5', code: '05A', label: 'The Lucy Chroma Red Stratocaster' },
  { key: 'photo6', code: '06A', label: 'The Lucy Behind-the-Kit Drum Fisheye' },
  { key: 'photo7', code: '07A', label: 'M4HAKAL LOTM Band & Crowd' }
];

type BroadcastFeed = 'CAM 1' | 'PGM' | 'PVW';

export function ShowreelBroadcastBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, soundEnabled, copy, slot, openZoom, onOpenDossier } = ctx;
  const [activeChapter, setActiveChapter] = useState(0);
  const [selectedMonitorKey, setSelectedMonitorKey] = useState<'hero' | 'frame1' | 'frame2' | 'frame3'>('hero');
  const [wipeKey, setWipeKey] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const chapters = project.chapters || [];
  const safeEmbedUrl = sanitizeVideoEmbedUrl(project.videoEmbedUrl);
  const safeDeliverableUrl = sanitizeHref(project.deliverableUrl);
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
  const activeMonitorSrc =
    selectedMonitorKey === 'hero'
      ? '/media/bts/poster-evio-vmix.webp'
      : slot(selectedMonitorKey) || '/media/bts/poster-evio-vmix.webp';
  const activeMonitorLabel =
    selectedMonitorKey === 'hero'
      ? 'Evio Multimedia Batch #4 Live (vMix & Multiview)'
      : selectedMonitorKey === 'frame1'
        ? 'Flow Media Camera Feed'
        : selectedMonitorKey === 'frame2'
          ? 'Ace One Playback Feed'
          : 'Native Radio vMix Playback (Izzul in Frame)';

  const handleSelectChapter = (idx: number) => {
    playRelayClick(soundEnabled);
    setActiveChapter(idx);
    setSelectedMonitorKey(chapterKeys[idx] ?? 'hero');
    setWipeKey((k) => k + 1);
  };

  return (
    <article id={project.id} className="bh-board bh-board--broadcast" aria-labelledby={`${project.id}-h`}>
      <div className="bbr-header">
        <div className="bbr-meta">
          <h3 id={`${project.id}-h`} className="bbr-title">{project.title}</h3>
          <p className="bbr-sub">{project.subtitle}</p>
          <div className="board-brand-strip print-hide" role="group" aria-label="Broadcast station logos">
            <button
              type="button"
              className={`board-brand-btn board-brand-btn--paper${selectedMonitorKey === 'hero' ? ' is-active' : ''}`}
              aria-label="Switch monitor to Evio Multimedia live feed"
              aria-pressed={selectedMonitorKey === 'hero'}
              onClick={() => handleSelectChapter(0)}
            >
              <img
                src="/media/logos/brands/evio-multimedia-dark.webp"
                alt="Evio Multimedia"
                width={560}
                height={225}
                loading="eager"
                className="board-brand-img"
                data-brand-logo="01a-evio"
              />
            </button>
            <button
              type="button"
              className={`board-brand-btn${selectedMonitorKey === 'frame1' ? ' is-active' : ''}`}
              aria-label="Switch monitor to Flow Media camera feed"
              aria-pressed={selectedMonitorKey === 'frame1'}
              onClick={() => handleSelectChapter(1)}
            >
              <img
                src="/media/logos/brands/flow-media-light.webp"
                alt="Flow Media"
                width={560}
                height={196}
                loading="eager"
                className="board-brand-img"
                data-brand-logo="01a-flow"
              />
            </button>
            <button
              type="button"
              className={`board-brand-btn${selectedMonitorKey === 'frame2' ? ' is-active' : ''}`}
              aria-label="Switch monitor to Ace One Radio playback feed"
              aria-pressed={selectedMonitorKey === 'frame2'}
              onClick={() => handleSelectChapter(2)}
            >
              <img
                src="/media/logos/brands/ace-one-radio.webp"
                alt="Ace One Radio"
                width={560}
                height={310}
                loading="eager"
                className="board-brand-img board-brand-img--tall"
                data-brand-logo="01a-aceone"
              />
            </button>
            <button
              type="button"
              className={`board-brand-btn${selectedMonitorKey === 'frame3' ? ' is-active' : ''}`}
              aria-label="Switch monitor to Native Radio vMix feed"
              aria-pressed={selectedMonitorKey === 'frame3'}
              onClick={() => handleSelectChapter(3)}
            >
              <img
                src="/media/logos/brands/native-radio.webp"
                alt="Native Radio"
                width={560}
                height={234}
                loading="eager"
                className="board-brand-img"
                data-brand-logo="01a-native"
              />
            </button>
          </div>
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
              onClick={() => handleSelectChapter(idx)}
            >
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
  const { project, soundEnabled, copy, slot, onOpenDossier, onOpenPhotography } = ctx;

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
          <div>
            <h3 id={`${project.id}-h`} className="bh-serif-title">{project.title}</h3>
            <p className="b01a-sub">{project.subtitle}</p>
            <div className="board-brand-strip board-brand-strip--static">
              <img
                src="/media/logos/brands/mahakal-light.webp"
                alt="M4HAKAL"
                width={560}
                height={196}
                loading="eager"
                className="board-brand-img"
                data-brand-logo="03a-mahakal"
              />
              <img
                src="/media/logos/brands/the-lucy.webp"
                alt="The Lucy"
                width={560}
                height={258}
                loading="eager"
                className="board-brand-img board-brand-img--tall"
                data-brand-logo="03a-thelucy"
              />
              <img
                src="/media/logos/brands/bukanofficial-light.webp"
                alt="Bukanofficial"
                width={521}
                height={320}
                loading="eager"
                className="board-brand-img board-brand-img--tall"
                data-brand-logo="03a-bukanofficial"
              />
            </div>
          </div>
          <div className="bh-kv-lines">
            <div><strong>{copy.eventLabel}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
        </div>
        <div className="bph-lead">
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
            {project.photographySlug && (
              <a
                href={`/photography/${project.photographySlug}`}
                className="btn btn-ghost-dark"
                data-board-photo-link={project.photographySlug}
                onClick={(e) => {
                  if (onOpenPhotography && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                    e.preventDefault();
                    playRelayClick(soundEnabled);
                    onOpenPhotography(project.photographySlug);
                  }
                }}
              >
                {copy.openPhotoCategory} &rarr;
              </a>
            )}
          </div>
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
        {renderPhotoCell(4, '16 / 10', true)}
        {renderPhotoCell(5, '16 / 10', true)}
        {renderPhotoCell(6, '16 / 10', true)}
      </div>
    </article>
  );
}

export function PhotoSeriesBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, soundEnabled, copy, slot, openZoom, onOpenDossier, onOpenPhotography } = ctx;
  const fallbackFrames = [
    { id: 'f1', url: project.coverImageUrl || slot('hero') || '', caption: `${project.title} 01` },
    { id: 'f2', url: slot('portrait') || '', caption: `${project.title} 02` },
    { id: 'f3', url: slot('sub1') || '', caption: `${project.title} 03` },
    { id: 'f4', url: slot('sub2') || '', caption: `${project.title} 04` },
    { id: 'f5', url: slot('sub3') || '', caption: `${project.title} 05` },
    { id: 'f6', url: slot('sub4') || '', caption: `${project.title} 06` }
  ].filter((f) => Boolean(f.url));
  const frames = project.galleryImages.length > 0 ? project.galleryImages : fallbackFrames;
  const heroFrame = frames[0];
  const portraitFrame = frames[1];
  const subFrames = frames.slice(2);
  const isLandscapeSeries = project.photographySlug === 'sports' || project.photographySlug === 'documentation';
  const isPortraitSeries = project.photographySlug === 'portraits';
  const subColsClass = isPortraitSeries
    ? 'bphs-sub-grid--portraits'
    : subFrames.length === 4
      ? 'bphs-sub-grid--4'
      : 'bphs-sub-grid--3';

  return (
    <article id={project.id} className="bh-board bh-board--photo-series" aria-labelledby={`${project.id}-h`}>
      <div className="bph-top">
        <div className="bph-meta">
          <div>
            <h3 id={`${project.id}-h`} className="bh-serif-title">{project.title}</h3>
            <p className="b01a-sub">{project.subtitle}</p>
            {project.photographySlug === 'stage' && (
              <div className="board-brand-strip board-brand-strip--static">
                <img
                  src="/media/logos/brands/showklik-light.webp"
                  alt="Showklik"
                  width={560}
                  height={130}
                  loading="eager"
                  className="board-brand-img"
                  data-brand-logo="03b-showklik"
                />
                <img
                  src="/media/logos/brands/mahakal-light.webp"
                  alt="M4HAKAL"
                  width={560}
                  height={196}
                  loading="eager"
                  className="board-brand-img"
                  data-brand-logo="03b-mahakal"
                />
              </div>
            )}
            {project.photographySlug === 'gigs' && (
              <div className="board-brand-strip board-brand-strip--static">
                <img
                  src="/media/logos/brands/the-gardens-light.webp"
                  alt="The Gardens"
                  width={342}
                  height={320}
                  loading="eager"
                  className="board-brand-img board-brand-img--crest"
                  data-brand-logo="03c-thegardens"
                />
                <img
                  src="/media/logos/brands/the-lucy.webp"
                  alt="The Lucy"
                  width={560}
                  height={258}
                  loading="eager"
                  className="board-brand-img board-brand-img--tall"
                  data-brand-logo="03c-thelucy"
                />
              </div>
            )}
            {project.photographySlug === 'portraits' && (
              <div className="board-brand-strip board-brand-strip--static">
                <img
                  src="/media/logos/brands/numinous-production.webp"
                  alt="Numinous Production"
                  width={560}
                  height={171}
                  loading="eager"
                  className="board-brand-img"
                  data-brand-logo="03f-numinous"
                />
              </div>
            )}
            {project.photographySlug === 'documentation' && (
              <div className="board-brand-strip board-brand-strip--static">
                <img
                  src="/media/logos/brands/showklik-light.webp"
                  alt="Showklik"
                  width={560}
                  height={130}
                  loading="eager"
                  className="board-brand-img"
                  data-brand-logo="03g-showklik"
                />
              </div>
            )}
          </div>
          <div className="bh-kv-lines">
            <div><strong>{copy.eventLabel}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
        </div>
        <div className="bph-lead">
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
            {project.photographySlug && (
              <a
                href={`/photography/${project.photographySlug}`}
                className="btn btn-ghost-dark"
                data-board-photo-link={project.photographySlug}
                onClick={(e) => {
                  if (onOpenPhotography && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                    e.preventDefault();
                    playRelayClick(soundEnabled);
                    onOpenPhotography(project.photographySlug);
                  }
                }}
              >
                {copy.openPhotoCategory} &rarr;
              </a>
            )}
          </div>
        </div>
      </div>

      <div className={`bphs-top-grid${isLandscapeSeries ? ' bphs-top-grid--landscape' : ''}`}>
        {heroFrame && (
          <button
            type="button"
            className="bph-frame-btn bphs-frame bphs-hero bh-round-none"
            aria-label={`01 ${heroFrame.caption}, open fullscreen viewer`}
            onClick={() => {
              playRelayClick(soundEnabled);
              openZoom(heroFrame.url, heroFrame.caption);
            }}
          >
            <span className={`bph-frame-media ${isLandscapeSeries ? 'bphs-media-top-wide' : 'bphs-media-hero'}`}>
              <img src={heroFrame.url} alt={heroFrame.caption} width={1400} height={933} loading="lazy" />
              <span className="bph-frame-code" aria-hidden="true">01</span>
            </span>
          </button>
        )}
        {portraitFrame && (
          <button
            type="button"
            className="bph-frame-btn bphs-frame bphs-portrait bh-round-none"
            aria-label={`02 ${portraitFrame.caption}, open fullscreen viewer`}
            onClick={() => {
              playRelayClick(soundEnabled);
              openZoom(portraitFrame.url, portraitFrame.caption);
            }}
          >
            <span className={`bph-frame-media ${isLandscapeSeries ? 'bphs-media-top-wide' : 'bphs-media-portrait'}`}>
              <img
                src={portraitFrame.url}
                alt={portraitFrame.caption}
                width={isLandscapeSeries ? 1400 : 787}
                height={isLandscapeSeries ? 933 : 1400}
                loading="lazy"
              />
              <span className="bph-frame-code" aria-hidden="true">02</span>
            </span>
          </button>
        )}
      </div>

      {subFrames.length > 0 && (
        <div className={`bphs-sub-grid ${subColsClass}`}>
          {subFrames.map((frame, i) => {
            const num = String(i + 3).padStart(2, '0');
            return (
              <button
                key={frame.id}
                type="button"
                className="bph-frame-btn bphs-frame bh-round-none"
                aria-label={`${num} ${frame.caption}, open fullscreen viewer`}
                onClick={() => {
                  playRelayClick(soundEnabled);
                  openZoom(frame.url, frame.caption);
                }}
              >
                <span className={`bph-frame-media ${isPortraitSeries ? 'bphs-media-portrait-sub' : 'bphs-media-sub'}`}>
                  <img
                    src={frame.url}
                    alt={frame.caption}
                    width={isPortraitSeries ? 933 : 1400}
                    height={isPortraitSeries ? 1400 : 933}
                    loading="lazy"
                  />
                  <span className="bph-frame-code" aria-hidden="true">{num}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </article>
  );
}

export function Web3DShowcaseBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, soundEnabled, copy, slot, openZoom, onOpenDossier } = ctx;
  const safeDemoUrl = sanitizeHref(project.deliverableUrl);
  const safeRepoUrl = sanitizeHref(project.repoUrl);

  return (
    <article id={project.id} className="bh-board bh-board--web3d" aria-labelledby={`${project.id}-h`}>
      <div className="bwb-top">
        <div className="bwb-meta">
          <img
            src="/media/logos/brands/dhanis-production-dark.webp"
            alt="Dhanis Production"
            width={560}
            height={198}
            loading="eager"
            className="bwb-brand-logo"
            data-brand-logo="04a-dhanis"
          />
          <h3 id={`${project.id}-h`} className="bwb-title">{project.title}</h3>
          <p className="bwb-sub">{project.subtitle}</p>
          <div className="bh-kv-lines">
            <div><strong>{copy.partnerLabel}</strong> {project.clientLabel}</div>
            <div><strong>{copy.role}</strong> {project.role}</div>
          </div>
          <p className="bh-copy-sm">{project.summary}</p>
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

        <div className="bwb-stage" data-depth-stage="web-mockups">
          <figure className="bwb-device-laptop" aria-label="Desktop mockup preview">
            <div className="bwb-laptop-lid">
              <div className="bwb-laptop-cam" aria-hidden="true" />
              <div className="bwb-laptop-screen theme-dark">
                <div className="bwb-browser-bar" aria-hidden="true">
                  <span className="bwb-win-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="bwb-browser-url">dhanisproduction.vercel.app</span>
                </div>
                <SlotVisual
                  src={project.coverImageUrl || slot('desktopMock') || slot('hero')}
                  label="Desktop Preview (16:10)"
                  ratio="16 / 10"
                  onZoom={openZoom}
                  className="bh-round-none"
                />
              </div>
            </div>
            <div className="bwb-laptop-base" aria-hidden="true">
              <div className="bwb-laptop-lip" />
            </div>
          </figure>

          <figure className="bwb-device-phone" aria-label="Mobile mockup preview">
            <div className="bwb-phone-frame theme-dark">
              <div className="bwb-phone-island" aria-hidden="true" />
              <div className="bwb-phone-screen">
                <SlotVisual
                  src={slot('mobileMock')}
                  label="Mobile Preview (9:18)"
                  ratio="9 / 18"
                  onZoom={openZoom}
                  className="bh-round-none"
                />
              </div>
              <div className="bwb-phone-home" aria-hidden="true" />
            </div>
          </figure>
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
