import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { PhotographyCollectionSlug } from '../data/photographyCatalog';
import type { PortfolioProject } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import { playRelayClick } from '../utils/studioSound';
import {
  PHOTO_FRAMES,
  PhotoEditorialBoard,
  PhotoGalleryLightbox,
  PhotoSeriesBoard,
  ShowreelBroadcastBoard,
  Web3DShowcaseBoard,
  type BoardRenderContext
} from './boards/HybridPillarBoards';
import {
  CreamOrangeBoard,
  CrimsonCampaignBoard,
  MidnightCgiBoard
} from './boards/StudioShowcaseBoards';
import { SlotVisual } from './SlotVisual';
import type { TheaterVideoRequest } from './VideoTheaterModal';

interface CaseStudyBoardProps {
  project: PortfolioProject;
  motionPaused: boolean;
  soundEnabled: boolean;
  copy: UiCopy['boards'];
  onOpenDossier: (project: PortfolioProject) => void;
  onOpenPhotography?: (slug?: PhotographyCollectionSlug) => void;
  onOpenTheater?: (video: TheaterVideoRequest) => void;
}

function getBoardCarouselFrames(project: PortfolioProject): Array<{ src: string; label: string }> {
  const orderedLabels: Array<[string, string]> = [
    ['hero', 'Hero Frame'],
    ['frame1', 'Flow Media Camera Feed'],
    ['frame2', 'Ace One Playback Feed'],
    ['frame3', 'Evio Multimedia vMix Live'],
    ['reelVertical', 'Vertical Reel (9:16)'],
    ['keyPack', 'Production Frame'],
    ['sceneMain', 'Main Sequence Frame'],
    ['mockup', 'Coverage Feature'],
    ['bannerTop', 'Stage Banner Top'],
    ['bannerBottom', 'Stage Banner Bottom'],
    ['sketchA', 'Production Frame A'],
    ['sketchB', 'Production Frame B'],
    ['sketchC', 'Production Frame C'],
    ['strip1', 'Sequence Strip 01'],
    ['strip2', 'Sequence Strip 02'],
    ['strip3', 'Sequence Strip 03'],
    ['still1', 'Still 01'],
    ['still2', 'Still 02'],
    ['still3', 'Still 03'],
    ['desktopMock', 'Desktop View (16:10)'],
    ['mobileMock', 'Mobile View (9:18)']
  ];

  const seen = new Set<string>();
  const frames: Array<{ src: string; label: string }> = [];
  const push = (src: string | undefined, label: string) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    frames.push({ src, label });
  };

  if (project.galleryImages && project.galleryImages.length > 0) {
    for (const item of project.galleryImages) {
      push(item.url, item.caption);
    }
  }
  if (project.coverImageUrl) {
    push(project.coverImageUrl, `${project.title} Cover`);
  }
  for (const [key, fallbackLabel] of orderedLabels) {
    push(project.slotImages?.[key], fallbackLabel);
  }
  for (const [key, val] of Object.entries(project.slotImages || {})) {
    push(val, key);
  }
  return frames;
}

export function CaseStudyBoard({
  project,
  motionPaused,
  soundEnabled,
  copy,
  onOpenDossier,
  onOpenPhotography,
  onOpenTheater
}: CaseStudyBoardProps) {
  const [lightboxState, setLightboxState] = useState<{
    frames: Array<{ src: string; label: string }>;
    index: number;
  } | null>(null);
  const [photoLightboxIdx, setPhotoLightboxIdx] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!lightboxState && photoLightboxIdx === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
        setPhotoLightboxIdx(null);
      } else if (photoLightboxIdx !== null && e.key === 'ArrowRight') {
        setPhotoLightboxIdx((idx) => (idx === null ? 0 : (idx + 1) % PHOTO_FRAMES.length));
      } else if (photoLightboxIdx !== null && e.key === 'ArrowLeft') {
        setPhotoLightboxIdx((idx) => (idx === null ? 0 : (idx - 1 + PHOTO_FRAMES.length) % PHOTO_FRAMES.length));
      } else if (lightboxState && lightboxState.frames.length > 1 && e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.frames.length } : null
        );
      } else if (lightboxState && lightboxState.frames.length > 1 && e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.frames.length) % prev.frames.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxState, photoLightboxIdx]);

  const slot = (key: string) => project.slotImages?.[key];
  const openZoom = (src: string, label: string) => {
    const frames = getBoardCarouselFrames(project);
    const foundIdx = frames.findIndex((f) => f.src === src);
    if (foundIdx >= 0) {
      const nextFrames = frames.map((f, i) => (i === foundIdx ? { ...f, label } : f));
      setLightboxState({ frames: nextFrames, index: foundIdx });
    } else {
      setLightboxState({ frames: [{ src, label }], index: 0 });
    }
  };

  const ctx: BoardRenderContext = {
    project,
    motionPaused,
    soundEnabled,
    copy,
    slot,
    openZoom,
    onOpenDossier,
    onOpenPhotography,
    onOpenTheater
  };

  const renderBoard = () => {
    switch (project.layout) {
      case 'showreel-broadcast':
        return <ShowreelBroadcastBoard ctx={ctx} />;
      case 'crimson-campaign':
        return <CrimsonCampaignBoard ctx={ctx} />;
      case 'cream-orange':
        return <CreamOrangeBoard ctx={ctx} />;
      case 'midnight-cgi':
        return <MidnightCgiBoard ctx={ctx} />;
      case 'photo-editorial':
        return <PhotoEditorialBoard ctx={ctx} onOpenLightbox={setPhotoLightboxIdx} />;
      case 'photo-series':
        return <PhotoSeriesBoard ctx={ctx} />;
      case 'web-3d-showcase':
        return <Web3DShowcaseBoard ctx={ctx} />;
      case 'key-visual':
      default:
        return (
          <article id={project.id} className="bh-board bh-board--kv" aria-labelledby={`${project.id}-h`}>
            <div className="b01a-top">
              <div className="b01a-left">
                <SlotVisual
                  src={project.coverImageUrl || slot('hero')}
                  label="Hero Artwork (16:10)"
                  ratio="16 / 10"
                  onZoom={openZoom}
                  className="bh-round-none"
                />
                <SlotVisual
                  src={slot('bannerTop')}
                  label="Stage Banner (5:1)"
                  ratio="5 / 1"
                  onZoom={openZoom}
                  className="bh-round-none"
                />
              </div>

              <div className="b01a-meta">
                <div>
                  <h3 id={`${project.id}-h`} className="bh-serif-title">{project.title}</h3>
                  <p className="b01a-sub">{project.subtitle}</p>
                </div>
                <div className="bh-kv-lines b01a-client-gap">
                  <div><strong>{copy.eventLabel}</strong> {project.clientLabel}</div>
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

            <div className="b01a-mosaic">
              <div className="b01a-mosaic-intro">
                <div className="b01a-breakdown-head">
                  <h4 className="bh-serif-sub">{project.contributionHeading}</h4>
                  <p className="bh-copy-sm">{project.contributionText}</p>
                </div>
                <div className="b01a-ab-row">
                  <SlotVisual src={slot('sketchA')} label="Production Frame A" ratio="4 / 3" onZoom={openZoom} className="bh-round-none" />
                  <SlotVisual src={slot('sketchB')} label="Production Frame B" ratio="4 / 3" onZoom={openZoom} className="bh-round-none" />
                </div>
              </div>

              <div className="b01a-mosaic-mockup">
                <SlotVisual src={slot('mockup')} label="Coverage Feature" ratio="16 / 11" onZoom={openZoom} className="bh-round-none" />
              </div>

              <div className="b01a-mosaic-c">
                <SlotVisual src={slot('sketchC')} label="Production Frame C" ratio="4 / 3" onZoom={openZoom} className="bh-round-none" />
              </div>

              <div className="b01a-mosaic-banner">
                <SlotVisual src={slot('bannerBottom')} label="Stage Banner Wide (6:1)" ratio="6 / 1.35" onZoom={openZoom} className="bh-round-none" />
              </div>
            </div>
          </article>
        );
    }
  };

  return (
    <>
      {renderBoard()}
      {lightboxState && createPortal((() => {
        const active = lightboxState.frames[lightboxState.index] ?? lightboxState.frames[0];
        const total = lightboxState.frames.length;
        const exif = project.exifMeta || [];
        return (
          <div
            className="modal-backdrop"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxState(null);
            }}
          >
            <div className="lightbox-box lightbox-box--cinema" role="dialog" aria-modal="true" aria-labelledby="zoom-title">
              <div className="lightbox-head">
                <div>
                  <h4 id="zoom-title" className="lightbox-title">
                    {active.label} {total > 1 ? `(${lightboxState.index + 1} / ${total})` : ''}
                  </h4>
                  {exif.length > 0 && (
                    <p className="lightbox-exif-line">{exif.join(' \u00b7 ')}</p>
                  )}
                </div>
                <button ref={closeRef} type="button" className="btn btn-ghost-dark" onClick={() => setLightboxState(null)}>
                  {copy.close}
                </button>
              </div>
              <div className="lightbox-media lightbox-media--cinema">
                <img
                  src={active.src}
                  alt={active.label}
                  style={{ width: '100%', height: 'auto', maxHeight: '66dvh', objectFit: 'contain' }}
                />
              </div>
              {total > 1 && (
                <div className="lightbox-nav">
                  <button
                    type="button"
                    className="btn btn-ghost-dark"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? { ...prev, index: (prev.index - 1 + prev.frames.length) % prev.frames.length }
                          : null
                      )
                    }
                  >
                    {copy.prevFrame}
                  </button>
                  <span className="mono-tag" style={{ color: 'var(--ink-on-dark-sec)' }}>
                    {copy.arrowEscHint}
                  </span>
                  <button
                    type="button"
                    className="btn btn-paper-ink"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.frames.length } : null
                      )
                    }
                  >
                    {copy.nextFrame}
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })(), document.body)}
      {photoLightboxIdx !== null &&
        createPortal(
          <PhotoGalleryLightbox
            project={project}
            index={photoLightboxIdx}
            slot={slot}
            closeRef={closeRef}
            onChangeIndex={setPhotoLightboxIdx}
            copy={copy}
            onClose={() => setPhotoLightboxIdx(null)}
          />,
          document.body
        )}
    </>
  );
}
