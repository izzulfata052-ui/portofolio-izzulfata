import { useEffect, useRef, useState } from 'react';
import type { PortfolioProject } from '../data/types';
import type { UiCopy } from '../i18n/translations';
import {
  Art01ABanner,
  Art01AMockup,
  Art01ASketch,
  Art01BHero,
  Art01BPanorama,
  Art01BSpot,
  Art01CEmblem,
  Art01CEnvPhoto,
  Art01CLogo,
  Art01CMockFlag,
  Art01CMockLanyard,
  Art01CMockSign,
  Art01CMockTile,
  Art01CMockTote,
  Art01CPattern
} from './art/Section01Art';
import { CurvedArrowSvg } from './BehanceIcons';
import {
  PHOTO_FRAMES,
  PhotoEditorialBoard,
  PhotoGalleryLightbox,
  ShowreelBroadcastBoard,
  Web3DShowcaseBoard,
  type BoardRenderContext
} from './boards/HybridPillarBoards';
import {
  CreamOrangeBoard,
  CrimsonCampaignBoard,
  Ice3DVideoBoard,
  MidnightCgiBoard,
  MintProductBoard,
  SkyStoryboardBoard,
  SparkPipelineBoard
} from './boards/StudioShowcaseBoards';
import { SlotVisual } from './SlotVisual';

interface CaseStudyBoardProps {
  project: PortfolioProject;
  showEditControls: boolean;
  isCleanView: boolean;
  motionPaused: boolean;
  copy: UiCopy['boards'];
  onEditProject: (projectId: string) => void;
  onUpdateSlotImage: (projectId: string, slotKey: string, url?: string) => void;
}

function tintHex(hex: string, mixWhite = 0.62): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#E8ECEF';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const nr = Math.round(r + (255 - r) * mixWhite);
  const ng = Math.round(g + (255 - g) * mixWhite);
  const nb = Math.round(b + (255 - b) * mixWhite);
  return `rgb(${nr}, ${ng}, ${nb})`;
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
  showEditControls,
  isCleanView,
  motionPaused,
  copy,
  onEditProject,
  onUpdateSlotImage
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
  const upload = (key: string) => (url: string) => onUpdateSlotImage(project.id, key, url);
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

  const renderEditBar = (dark = false) =>
    showEditControls ? (
      <div className="bh-board-editbar print-hide">
        <span className={dark ? 'template-badge template-badge--dark' : 'template-badge'}>
          {project.code} &bull; {project.layout}
        </span>
        <button
          type="button"
          className={dark ? 'btn btn-ghost-dark' : 'btn btn-light'}
          onClick={() => onEditProject(project.id)}
        >
          {copy.editBoard}
        </button>
      </div>
    ) : null;

  const ctx: BoardRenderContext = {
    project,
    showEditControls,
    isCleanView,
    motionPaused,
    copy,
    slot,
    upload,
    openZoom,
    renderEditBar
  };

  const renderBoard = () => {
    switch (project.layout) {
      case 'showreel-broadcast':
        return <ShowreelBroadcastBoard ctx={ctx} />;
      case 'photo-editorial':
        return <PhotoEditorialBoard ctx={ctx} onOpenLightbox={setPhotoLightboxIdx} />;
      case 'web-3d-showcase':
        return <Web3DShowcaseBoard ctx={ctx} />;
      case 'midnight-cgi':
        return <MidnightCgiBoard ctx={ctx} />;
      case 'mint-product':
        return <MintProductBoard ctx={ctx} />;
      case 'crimson-campaign':
        return <CrimsonCampaignBoard ctx={ctx} />;
      case 'cream-orange':
        return <CreamOrangeBoard ctx={ctx} />;
      case 'sky-storyboard':
        return <SkyStoryboardBoard ctx={ctx} />;
      case 'ice-3d-video':
        return <Ice3DVideoBoard ctx={ctx} />;
      case 'key-visual':
        return (
          <article id={project.id} className="bh-board bh-board--kv matted-card" aria-labelledby={`${project.id}-h`}>
            {renderEditBar()}
            <div className="b01a-top">
              <div className="b01a-left">
                <SlotVisual
                  src={project.coverImageUrl || slot('hero')}
                  label="Hero Artwork (16:10)"
                  ratio="16 / 10"
                  fallbackArt={<img src="/assets/boards/b01a-hero.webp" alt="Three joyful graduates leaping beneath a cerulean sky with sweeping vermilion ribbon" width={1344} height={756} loading="lazy" decoding="async" className="art-img-cover" />}
                  editMode={showEditControls}
                  onUpload={upload('hero')}
                  onZoom={openZoom}
                  className="bh-round-md"
                />
                <SlotVisual
                  src={slot('bannerTop')}
                  label="Campaign Banner (5:1)"
                  ratio="5 / 1"
                  fallbackArt={<Art01ABanner />}
                  editMode={showEditControls}
                  onUpload={upload('bannerTop')}
                  onZoom={openZoom}
                  className="bh-round-sm"
                />
              </div>

              <div className="b01a-meta">
                <div>
                  <h3 id={`${project.id}-h`} className="bh-serif-title">{project.title}</h3>
                  <p className="b01a-sub">{project.subtitle}</p>
                </div>
                <div className="bh-kv-lines b01a-client-gap">
                  <div><strong>{copy.client}</strong> {project.clientLabel}</div>
                  <div><strong>{copy.role}</strong> {project.role}</div>
                </div>
                <p className="bh-copy-sm">{project.summary}</p>
                {project.paletteHexes.length > 0 && (
                  <div className="bh-dot-swatches" aria-label="Color palette">
                    {project.paletteHexes.slice(0, 8).map((hex, i) => (
                      <span key={`${hex}-${i}`} style={{ background: hex }} title={hex} />
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="b01a-mosaic">
              <div className="b01a-mosaic-intro">
                <div className="b01a-breakdown-head">
                  <div>
                    <h4 className="bh-serif-sub">{project.contributionHeading}</h4>
                    <p className="bh-copy-sm">{project.contributionText}</p>
                  </div>
                  <div className="b01a-arrow-to-b" aria-hidden="true">
                    <svg width="46" height="44" viewBox="0 0 46 44" fill="none">
                      <path d="M8 4C22 8 32 18 32 36" stroke="#212A2F" strokeWidth="2" strokeLinecap="round" />
                      <path d="M25 30L32 38L39 30" stroke="#212A2F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
                <div className="b01a-ab-row">
                  <SlotVisual src={slot('sketchA')} label="Sketch A" ratio="4 / 3" fallbackArt={<Art01ASketch variant="A" />} editMode={showEditControls} onUpload={upload('sketchA')} onZoom={openZoom} className="bh-round-sm">
                    <span className="sketch-letter">A</span>
                  </SlotVisual>
                  <SlotVisual src={slot('sketchB')} label="Sketch B" ratio="4 / 3" fallbackArt={<Art01ASketch variant="B" />} editMode={showEditControls} onUpload={upload('sketchB')} onZoom={openZoom} className="bh-round-sm">
                    <span className="sketch-letter sketch-letter--active">B</span>
                  </SlotVisual>
                </div>
              </div>

              <div className="b01a-mosaic-mockup">
                <SlotVisual src={slot('mockup')} label="Print / Booklet Mockup" ratio="16 / 11" fallbackArt={<Art01AMockup />} editMode={showEditControls} onUpload={upload('mockup')} onZoom={openZoom} className="bh-round-md" />
              </div>

              <div className="b01a-mosaic-c">
                <SlotVisual src={slot('sketchC')} label="Sketch C" ratio="4 / 3" fallbackArt={<Art01ASketch variant="C" />} editMode={showEditControls} onUpload={upload('sketchC')} onZoom={openZoom} className="bh-round-sm">
                  <span className="sketch-letter">C</span>
                </SlotVisual>
              </div>

              <div className="b01a-mosaic-banner">
                <SlotVisual src={slot('bannerBottom')} label="Application Banner (6:1)" ratio="6 / 1.35" fallbackArt={<Art01ABanner />} editMode={showEditControls} onUpload={upload('bannerBottom')} onZoom={openZoom} className="bh-round-sm" />
              </div>
            </div>
          </article>
        );
      case 'swatch-gallery':
        return (
          <article id={project.id} className="bh-board bh-board--white matted-card" aria-labelledby={`${project.id}-h`}>
            {renderEditBar()}
            <div className="b01b-top">
              <SlotVisual
                src={project.coverImageUrl || slot('hero')}
                label="Lead Illustration (4:3)"
                ratio="4 / 3"
                fallbackArt={<Art01BHero />}
                frameless
                editMode={showEditControls}
                onUpload={upload('hero')}
                onZoom={openZoom}
                className="bh-round-md"
              />
              <div className="b01b-meta">
                <h3 id={`${project.id}-h`} className="bh-sans-title">{project.title}</h3>
                <div className="bh-kv-lines">
                  <div><strong>{copy.client}</strong> {project.clientLabel}</div>
                  <div><strong>{copy.role}</strong> {project.role}</div>
                </div>
                <p className="bh-copy-sm">{project.summary}</p>
              </div>
            </div>

            <div className="b01b-swatches-inset" aria-label="Dual row color palette">
              <div className="b01b-swatch-row b01b-swatch-row--top">
                {project.paletteHexes.slice(0, 10).map((hex, i) => (
                  <span key={`top-${hex}-${i}`} style={{ background: hex }} title={hex} />
                ))}
              </div>
              <div className="b01b-swatch-row b01b-swatch-row--bot">
                {project.paletteHexes.slice(0, 10).map((hex, i) => (
                  <span key={`tint-${hex}-${i}`} style={{ background: tintHex(hex, 0.58) }} title={`Tint of ${hex}`} />
                ))}
              </div>
            </div>

            {project.paletteCaption && <p className="b01b-caption">{project.paletteCaption}</p>}

            <div className="b01b-gallery">
              <SlotVisual src={slot('panorama')} label="Panoramic Lineup (16:5)" ratio="16 / 5.5" fallbackArt={<Art01BPanorama />} frameless editMode={showEditControls} onUpload={upload('panorama')} onZoom={openZoom} className="bh-round-md" />
              <div className="bh-grid-3">
                <SlotVisual src={slot('feat1')} label="Spot Illustration 01" ratio="4 / 3" fallbackArt={<Art01BSpot n={1} />} editMode={showEditControls} onUpload={upload('feat1')} onZoom={openZoom} className="bh-round-md" />
                <SlotVisual src={slot('feat2')} label="Spot Illustration 02" ratio="4 / 3" fallbackArt={<Art01BSpot n={2} />} editMode={showEditControls} onUpload={upload('feat2')} onZoom={openZoom} className="bh-round-md" />
                <SlotVisual src={slot('feat3')} label="Spot Illustration 03" ratio="4 / 3" fallbackArt={<Art01BSpot n={3} />} editMode={showEditControls} onUpload={upload('feat3')} onZoom={openZoom} className="bh-round-md" />
              </div>
            </div>
          </article>
        );
      case 'brand-identity': {
        const callouts = project.anatomyCallouts || [
          { title: 'Concept Pillar 01', text: 'Primary emblem symbolism.' },
          { title: 'Concept Pillar 02', text: 'Supporting visual structure.' },
          { title: 'Concept Pillar 03', text: 'Movement and continuity.' }
        ];
        return (
          <article id={project.id} className="bh-board bh-board--white matted-card" aria-labelledby={`${project.id}-h`}>
            {renderEditBar()}
            <div className="b01c-top">
              <div className="b01c-meta">
                <div>
                  <h3 id={`${project.id}-h`} className="bh-sans-title">{project.title}</h3>
                  <p className="b01c-sub">{project.subtitle}</p>
                </div>
                <div className="bh-kv-lines">
                  <div><strong>{copy.client}</strong> {project.clientLabel}</div>
                  <div><strong>{copy.role}</strong> {project.role}</div>
                </div>
                <p className="bh-copy-sm">{project.summary}</p>
              </div>
              <SlotVisual
                src={project.coverImageUrl || slot('logoLockup')}
                label="Primary Logo Lockup"
                ratio="4 / 3.4"
                fallbackArt={<Art01CLogo />}
                frameless
                editMode={showEditControls}
                onUpload={upload('logoLockup')}
                onZoom={openZoom}
                className="bh-round-md"
              />
            </div>

            <div className="b01c-anatomy">
              <div className="b01c-callouts">
                <div className="b01c-callout b01c-callout--tl">
                  <strong>&bull; {callouts[0]?.title}</strong>
                  <p>{callouts[0]?.text}</p>
                  <div className="b01c-arrow-svg" aria-hidden="true">
                    <CurvedArrowSvg color="#64707D" />
                  </div>
                </div>
                <div className="b01c-emblem">
                  <SlotVisual src={slot('emblem')} label="Logo Symbol" ratio="1 / 0.9" fallbackArt={<Art01CEmblem />} frameless editMode={showEditControls} onUpload={upload('emblem')} onZoom={openZoom} />
                </div>
                <div className="b01c-callout b01c-callout--tr">
                  <div className="b01c-arrow-svg" aria-hidden="true">
                    <CurvedArrowSvg flip color="#64707D" />
                  </div>
                  <strong>&bull; {callouts[1]?.title}</strong>
                  <p>{callouts[1]?.text}</p>
                </div>
              </div>
              <div className="b01c-callout b01c-callout--br">
                <svg width="36" height="28" viewBox="0 0 36 28" fill="none" className="b01c-arrow-svg" aria-hidden="true">
                  <path d="M4 4C8 18 18 22 30 20" stroke="#64707D" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M25 16L31 20L26 25" stroke="#64707D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <strong>&bull; {callouts[2]?.title}</strong>
                  <p>{callouts[2]?.text}</p>
                </div>
              </div>

              <div className="b01c-env-fade-wrap">
                <div className="b01c-env-fade-mask" aria-hidden="true" />
                <SlotVisual src={slot('envPhoto')} label="Environment Signage Photo" ratio="16 / 6.2" fallbackArt={<Art01CEnvPhoto />} editMode={showEditControls} onUpload={upload('envPhoto')} onZoom={openZoom} className="bh-round-none" />
              </div>
            </div>

            <div className="b01c-bento-wrap">
              <h4 className="bh-sans-sub">{project.contributionHeading}</h4>
              <div className="b01c-bento">
                <div className="b01c-bento-strips">
                  <SlotVisual src={slot('strip1')} label="Pattern Color" ratio="auto" fallbackArt={<Art01CPattern />} editMode={showEditControls} onUpload={upload('strip1')} onZoom={openZoom} className="bh-round-sm b01c-fill" />
                  <SlotVisual src={slot('strip2')} label="Pattern Mono" ratio="auto" fallbackArt={<Art01CPattern mono />} editMode={showEditControls} onUpload={upload('strip2')} onZoom={openZoom} className="bh-round-sm b01c-fill" />
                </div>
                <div className="b01c-bento-mid">
                  <div className="bh-grid-2">
                    <SlotVisual src={slot('mockSign')} label="Wayfinding Sign" ratio="1 / 1" fallbackArt={<Art01CMockSign />} editMode={showEditControls} onUpload={upload('mockSign')} onZoom={openZoom} className="bh-round-sm" />
                    <SlotVisual src={slot('mockTote')} label="Merchandise Tote" ratio="1 / 1" fallbackArt={<Art01CMockTote />} editMode={showEditControls} onUpload={upload('mockTote')} onZoom={openZoom} className="bh-round-sm" />
                  </div>
                  <div className="b01c-bento-sub">
                    <SlotVisual src={slot('mockLanyard')} label="Lanyard Strap" ratio="16 / 5.5" fallbackArt={<Art01CMockLanyard />} editMode={showEditControls} onUpload={upload('mockLanyard')} onZoom={openZoom} className="bh-round-sm" />
                    <SlotVisual src={slot('mockTile')} label="Supergraphic Crop" ratio="16 / 9" fallbackArt={<Art01CMockTile />} editMode={showEditControls} onUpload={upload('mockTile')} onZoom={openZoom} className="bh-round-sm" />
                  </div>
                </div>
                <div className="b01c-bento-tall b01c-flag-breakout">
                  <SlotVisual src={slot('mockFlag')} label="Vertical Flag Banner" ratio="auto" fallbackArt={<Art01CMockFlag />} editMode={showEditControls} onUpload={upload('mockFlag')} onZoom={openZoom} className="bh-round-sm b01c-fill" />
                </div>
              </div>
            </div>
          </article>
        );
      }
      case 'spark-pipeline':
      default:
        return <SparkPipelineBoard ctx={ctx} />;
    }
  };

  return (
    <>
      {renderBoard()}
      {lightboxState && (() => {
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
                    <div className="lightbox-exif">
                      {exif.map((tag) => (
                        <span key={tag} className="bph-exif-pill bph-exif-pill--dark">{tag}</span>
                      ))}
                    </div>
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
                  style={{ width: '100%', height: 'auto', maxHeight: '66dvh', objectFit: 'contain', borderRadius: 10 }}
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
                    className="btn btn-cobalt"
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
      })()}
      {photoLightboxIdx !== null && (
        <PhotoGalleryLightbox
          project={project}
          index={photoLightboxIdx}
          slot={slot}
          closeRef={closeRef}
          onChangeIndex={setPhotoLightboxIdx}
          copy={copy}
          onClose={() => setPhotoLightboxIdx(null)}
        />
      )}
    </>
  );
}
