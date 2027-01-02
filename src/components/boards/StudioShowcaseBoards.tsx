import { useState } from 'react';
import { sanitizeHref, sanitizeVideoEmbedUrl } from '../../utils/security';
import { playRelayClick } from '../../utils/studioSound';
import { SlotVisual } from '../SlotVisual';
import type { BoardRenderContext } from './HybridPillarBoards';

export function MidnightCgiBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, soundEnabled, copy, slot, openZoom, onOpenDossier, onOpenTheater } = ctx;
  const motionReels = [
    {
      id: 'ilm',
      code: '01',
      label: 'ILM Balik Botolnya (1080p25)',
      duration: '01:35 FULL',
      poster: slot('sceneMain') || '/media/ingested/proj-02a/02-02-scene-ilm-sajian.webp',
      videoSrc: '/media/reels/motion-ilm-balik-botol.mp4',
      driveUrl: 'https://drive.google.com/file/d/1i2c1JZXxVsY8hv-8Myw4fBciIENc-a2l/view'
    },
    {
      id: 'algo',
      code: '02',
      label: 'Algoritma Scroll (16:9)',
      duration: '01:09 FULL',
      poster: project.coverImageUrl || slot('hero') || '/media/ingested/proj-02a/01-01-hero-algoritma.webp',
      videoSrc: '/media/reels/motion-algoritma-scroll.mp4',
      driveUrl: 'https://drive.google.com/file/d/1nOiXnP8gOYmiUlwiY2SChXx_C77X_-6P/view'
    }
  ];
  const [activeMotionIdx, setActiveMotionIdx] = useState(0);
  const [playingMotion, setPlayingMotion] = useState(false);
  const activeMotion = motionReels[activeMotionIdx] ?? motionReels[0];
  const safeMotionDrive = sanitizeHref(activeMotion.driveUrl);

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
          <div className="b02a-drive-row print-hide">
            {safeMotionDrive && (
              <a
                href={safeMotionDrive}
                target="_blank"
                rel="noopener noreferrer"
                className="b02d-drive-inline b02a-drive-link"
              >
                {copy.openDriveFull} &#8599;
              </a>
            )}
            <div className="reel-ctrl-group">
              {onOpenTheater && (
                <button
                  type="button"
                  className="btn-theater"
                  data-theater-trigger="02a"
                  aria-label={`${copy.theaterAria}: ${activeMotion.label}`}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setPlayingMotion(false);
                    onOpenTheater({
                      title: activeMotion.label,
                      subtitle: project.title,
                      duration: activeMotion.duration,
                      videoSrc: activeMotion.videoSrc,
                      driveUrl: activeMotion.driveUrl,
                      poster: activeMotion.poster
                    });
                  }}
                >
                  {copy.watchTheater}
                </button>
              )}
              {playingMotion && (
                <button
                  type="button"
                  className="reel-close-btn"
                  onClick={() => setPlayingMotion(false)}
                >
                  {copy.closePlayer}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="b02a-bottom">
        <div className="b02a-filmstrip">
          <SlotVisual src={slot('still1')} label="ILM 47.5% Data Graphic" ratio="16 / 10" onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('still3')} label="ILM Daily Limit Graphic" ratio="16 / 10" onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('still2')} label="Algoritma Scroll Frame" ratio="16 / 10" onZoom={openZoom} className="bh-round-none" />
        </div>
      </div>
    </article>
  );
}

export function CrimsonCampaignBoard({ ctx }: { ctx: BoardRenderContext }) {
  const { project, soundEnabled, copy, slot, openZoom, onOpenDossier, onOpenTheater } = ctx;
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
    driveUrl: string;
  }> = [
    {
      id: 'fomo',
      code: '01',
      badge: '01 FOMO',
      shortLabel: 'Fomo Gelisah',
      title: 'Fomo Bikin Gelisah (9:16)',
      duration: '01:26 FULL',
      posterKey: 'reelVertical',
      videoSrc: '/media/reels/ningkost-01-fomo.mp4',
      driveUrl: 'https://drive.google.com/file/d/1dK2PgKGY-qNeicOC1QR3gisWgn4VtZB2/view'
    },
    {
      id: 'klitih',
      code: '02',
      badge: '02 KLITIH',
      shortLabel: 'Remaja Klitih',
      title: 'Remaja Ikut Klitih (9:16)',
      duration: '01:40 FULL',
      posterKey: 'still1',
      videoSrc: '/media/reels/ningkost-02-klitih.mp4',
      driveUrl: 'https://drive.google.com/file/d/1jVBmmWecIx3sNRqfVsAYjMqAJFQcTyJM/view'
    },
    {
      id: 'zul',
      code: '03',
      badge: '03 ZUL',
      shortLabel: 'Fomo Zul',
      title: 'Fomo Bukan Salah Zul (9:16)',
      duration: '00:55 FULL',
      posterKey: 'still3',
      videoSrc: '/media/reels/ningkost-03-zul.mp4',
      driveUrl: 'https://drive.google.com/file/d/1M-M-JgiKSbL7Hk2d-Sh6rHgaOo9Ipehd/view'
    }
  ];
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const activeReel = reels[activeReelIdx] ?? reels[0];
  const activePoster = activeReel.posterUrl || (activeReel.posterKey ? slot(activeReel.posterKey) : undefined) || slot('reelVertical') || project.coverImageUrl;
  const safeReelDrive = sanitizeHref(activeReel.driveUrl);

  return (
    <article id={project.id} className="bh-board bh-board--crimson" aria-labelledby={`${project.id}-h`}>
      <div className="b02c-top">
        <div className="b02c-left">
          <div className="b02c-copy-pad">
            <div className="board-brand-plate board-brand-plate--paper">
              <img
                src="/media/logos/brands/ningkost-podcast.webp"
                alt="Podcast Ningkost"
                width={301}
                height={320}
                loading="eager"
                className="board-brand-plate-img"
                data-brand-logo="01b-ningkost"
              />
            </div>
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
                  className="reel-video-el is-vertical print-hide"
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
          <div className="b02c-drive-row print-hide">
            {safeReelDrive && (
              <a
                href={safeReelDrive}
                target="_blank"
                rel="noopener noreferrer"
                className="b02d-drive-inline b02c-drive-link"
              >
                {copy.openDriveFull} &#8599;
              </a>
            )}
            <div className="reel-ctrl-group">
              {onOpenTheater && (
                <button
                  type="button"
                  className="btn-theater"
                  data-theater-trigger="01b"
                  aria-label={`${copy.theaterAria}: ${activeReel.title}`}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setIsPlaying(false);
                    onOpenTheater({
                      title: activeReel.title,
                      subtitle: project.title,
                      duration: activeReel.duration,
                      videoSrc: activeReel.videoSrc,
                      driveUrl: activeReel.driveUrl,
                      poster: activePoster,
                      vertical: true
                    });
                  }}
                >
                  {copy.watchTheater}
                </button>
              )}
              {isPlaying && (
                <button
                  type="button"
                  className="reel-close-btn"
                  onClick={() => setIsPlaying(false)}
                >
                  {copy.closePlayer}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="b02c-bot-right">
          <div className="stack-grid" style={{ gap: 14 }}>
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
  const { project, soundEnabled, copy, slot, openZoom, onOpenDossier, onOpenTheater } = ctx;
  const films: Array<{
    id: string;
    code: string;
    shortLabel: string;
    title: string;
    duration: string;
    poster: string;
    videoSrc?: string;
    embedUrl: string;
    driveUrl: string;
    vertical?: boolean;
    posterContain?: boolean;
  }> = [
    {
      id: 'pengrajin',
      code: '01',
      shortLabel: 'Garis Tangan',
      title: 'Dokumenter Garis Tangan Pengrajin (Full Uncut)',
      duration: '08:39 FULL',
      poster: '/media/bts/poster-doc-pengrajin.webp',
      embedUrl: 'https://drive.google.com/file/d/1AcY7AEQ98I9yBSXsaQUaoEpDd2MDCzzt/preview',
      driveUrl: 'https://drive.google.com/file/d/1AcY7AEQ98I9yBSXsaQUaoEpDd2MDCzzt/view'
    },
    {
      id: 'wrap',
      code: '02',
      shortLabel: 'Short Movie: Kenapa?',
      title: 'Short Movie: Kenapa? (9:16 DOP Full)',
      duration: '03:31 FULL',
      poster: '/media/ingested/proj-01c/08-poster-kenapa.webp',
      videoSrc: '/media/reels/film-kenapa-wrap-lagi.mp4',
      embedUrl: 'https://drive.google.com/file/d/1coMd5ya_ffDyRUCeWHRBfsR-K0WkEQGs/preview',
      driveUrl: 'https://drive.google.com/file/d/1coMd5ya_ffDyRUCeWHRBfsR-K0WkEQGs/view',
      vertical: true,
      posterContain: true
    },
    {
      id: 'sebab-akibat',
      code: '03',
      shortLabel: 'Sebab Akibat',
      title: 'Sebab Akibat (Short Film · DOP Full)',
      duration: 'FULL FILM',
      poster: '/media/ingested/proj-01c/05-05-strip3-sebab-akibat-poster.webp',
      embedUrl: 'https://drive.google.com/file/d/17JBy9qSQWYGUp5NrcedygsZCsVbFXaG-/preview',
      driveUrl: 'https://drive.google.com/file/d/17JBy9qSQWYGUp5NrcedygsZCsVbFXaG-/view',
      posterContain: true
    },
    {
      id: 'harga-mimpi',
      code: '04',
      shortLabel: 'Harga Sebuah Mimpi',
      title: 'Harga Sebuah Mimpi (Silent Short Film Full)',
      duration: 'FULL FILM',
      poster: '/media/ingested/proj-01c/06-poster-harga-sebuah-mimpi.webp',
      embedUrl: 'https://drive.google.com/file/d/18LuoUdMWQHgLxKnYjnLktLuTidE4gb1a/preview',
      driveUrl: 'https://drive.google.com/file/d/18LuoUdMWQHgLxKnYjnLktLuTidE4gb1a/view',
      posterContain: true
    },
    {
      id: 'higte',
      code: '05',
      shortLabel: "How's It Going to End",
      title: "How's It Going to End: Finale (AC Full)",
      duration: 'FULL FILM',
      poster: '/media/ingested/proj-01c/07-poster-hows-it-going-to-end.webp',
      embedUrl: 'https://drive.google.com/file/d/1dSq01w1knCzz1xFfTJ-LYViaWsNuhxJ4/preview',
      driveUrl: 'https://drive.google.com/file/d/1dSq01w1knCzz1xFfTJ-LYViaWsNuhxJ4/view',
      posterContain: true
    }
  ];
  const [activeFilmIdx, setActiveFilmIdx] = useState(0);
  const [playingDoc, setPlayingDoc] = useState(false);
  const activeFilm = films[activeFilmIdx] ?? films[0];
  const safeFilmEmbed = sanitizeVideoEmbedUrl(activeFilm.embedUrl);
  const safeFilmDrive = sanitizeHref(activeFilm.driveUrl);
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
          <div className="stack-grid" style={{ gap: 18, paddingTop: 6 }}>
            <h4 className="b02d-h4">{project.contributionHeading}</h4>
            <p className="bh-copy-sm">{project.contributionText}</p>
          </div>
          <SlotVisual src={slot('keyPack')} label="On-Set Cinema Rig & Boom" ratio="16 / 9.5" onZoom={openZoom} className="bh-round-none" />
        </div>

        <div className="b02d-doc-bay screening-room theme-dark print-hide">
          <div className="b02d-film-grid" role="group" aria-label={copy.selectReelAria}>
            {films.map((film, idx) => {
              const isActive = idx === activeFilmIdx;
              return (
                <button
                  key={film.id}
                  type="button"
                  className={`b02d-film-card reel-pill-btn ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => {
                    playRelayClick(soundEnabled);
                    setActiveFilmIdx(idx);
                    setPlayingDoc(false);
                  }}
                >
                  <span className="b02d-film-thumb">
                    <img
                      src={film.poster}
                      alt={film.title}
                      width={film.vertical || film.posterContain ? 360 : 480}
                      height={film.vertical || film.posterContain ? 540 : 270}
                      loading="lazy"
                      className={film.vertical || film.posterContain ? 'art-img-contain' : 'art-img-cover'}
                    />
                    <span className="b02d-film-code">{film.code}</span>
                  </span>
                  <span className="b02d-film-label">{film.shortLabel}</span>
                </button>
              );
            })}
          </div>
          {playingDoc && (activeFilm.videoSrc || safeFilmEmbed) ? (
            <div className="b02d-doc-playing">
              {activeFilm.videoSrc ? (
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
              ) : safeFilmEmbed ? (
                <iframe
                  key={safeFilmEmbed}
                  src={safeFilmEmbed}
                  title={activeFilm.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className={`b02d-embed-iframe ${activeFilm.vertical ? 'is-vertical' : ''}`}
                />
              ) : null}
              <div className="b02d-doc-actions">
                {safeFilmDrive && (
                  <a
                    href={safeFilmDrive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost-dark b02d-drive-link"
                  >
                    {copy.openDriveFull} &#8599;
                  </a>
                )}
                {onOpenTheater && (
                  <button
                    type="button"
                    className="btn-theater"
                    data-theater-trigger="01c"
                    aria-label={`${copy.theaterAria}: ${activeFilm.title}`}
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setPlayingDoc(false);
                      onOpenTheater({
                        title: activeFilm.title,
                        subtitle: project.title,
                        duration: activeFilm.duration,
                        videoSrc: activeFilm.videoSrc,
                        embedUrl: activeFilm.videoSrc ? undefined : activeFilm.embedUrl,
                        driveUrl: activeFilm.driveUrl,
                        poster: activeFilm.poster,
                        vertical: activeFilm.vertical
                      });
                    }}
                  >
                    {copy.watchTheater}
                  </button>
                )}
                <button
                  type="button"
                  className="reel-close-btn b02d-doc-close"
                  onClick={() => setPlayingDoc(false)}
                >
                  {copy.closePlayer}
                </button>
              </div>
            </div>
          ) : (
            <div className={`b02d-doc-poster ${activeFilm.vertical ? 'is-vertical' : ''}`}>
              <img
                src={activeFilm.poster}
                alt={activeFilm.title}
                width={activeFilm.vertical || activeFilm.posterContain ? 640 : 960}
                height={activeFilm.vertical || activeFilm.posterContain ? 960 : 540}
                loading="lazy"
                className={activeFilm.vertical || activeFilm.posterContain ? 'art-img-contain' : 'art-img-cover'}
              />
              <button
                type="button"
                className="reel-play-overlay"
                aria-label={`${copy.watchDocReel} ${activeFilm.duration}, ${activeFilm.title}`}
                onClick={() => {
                  playRelayClick(soundEnabled);
                  const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
                  if (!activeFilm.videoSrc && isMobileViewport && onOpenTheater) {
                    onOpenTheater({
                      title: activeFilm.title,
                      subtitle: project.title,
                      duration: activeFilm.duration,
                      embedUrl: activeFilm.embedUrl,
                      driveUrl: activeFilm.driveUrl,
                      poster: activeFilm.poster,
                      vertical: activeFilm.vertical
                    });
                    return;
                  }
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
          {!playingDoc && (safeFilmDrive || onOpenTheater) && (
            <div className="b02d-doc-footer">
              <span className="b02d-doc-caption">{activeFilm.title}</span>
              <div className="b02d-doc-footer-actions">
                {onOpenTheater && (
                  <button
                    type="button"
                    className="btn-theater"
                    data-theater-trigger="01c"
                    aria-label={`${copy.theaterAria}: ${activeFilm.title}`}
                    onClick={() => {
                      playRelayClick(soundEnabled);
                      setPlayingDoc(false);
                      onOpenTheater({
                        title: activeFilm.title,
                        subtitle: project.title,
                        duration: activeFilm.duration,
                        videoSrc: activeFilm.videoSrc,
                        embedUrl: activeFilm.videoSrc ? undefined : activeFilm.embedUrl,
                        driveUrl: activeFilm.driveUrl,
                        poster: activeFilm.poster,
                        vertical: activeFilm.vertical
                      });
                    }}
                  >
                    {copy.watchTheater}
                  </button>
                )}
                {safeFilmDrive && (
                  <a
                    href={safeFilmDrive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="b02d-drive-inline"
                  >
                    {copy.openDriveFull} &#8599;
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="b02d-strip-bleed">
          <SlotVisual src={slot('strip1')} label="Production Monitor Frame" ratio="4 / 3" onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('strip2')} label="Rigging & Camera Support" ratio="4 / 3" onZoom={openZoom} className="bh-round-none" />
          <SlotVisual src={slot('strip3')} label="Cinema Rig Operation" ratio="4 / 3" onZoom={openZoom} className="bh-round-none" />
        </div>
      </div>
    </article>
  );
}
