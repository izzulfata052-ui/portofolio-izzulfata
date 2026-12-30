import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type StageCamId = 0 | 1 | 2 | 3;
export type StageLightPreset = 'tungsten' | 'crimson' | 'cool';

interface ThreeBroadcastStageRigProps {
  activeCam: StageCamId;
  lightPreset: StageLightPreset;
  paused: boolean;
  resetNonce?: number;
  hint?: string;
}

const CAMERA_PRESETS: Array<{ pos: [number, number, number]; target: [number, number, number] }> = [
  { pos: [0, 3.6, 10.6], target: [0, 1.5, -0.4] },   // CAM 1 WIDE
  { pos: [0, 2.0, 6.2], target: [0, 1.45, -1.2] },   // CAM 2 FOH
  { pos: [-5.8, 1.8, 3.6], target: [0.4, 1.4, -0.8] }, // CAM 3 STAGE L
  { pos: [4.6, 5.9, 6.8], target: [0, 1.15, -0.6] }  // CAM 4 CRANE
];

const LIGHT_PALETTES: Record<
  StageLightPreset,
  { key: number; fill: number; beam: number; wallBg: string; wallBar: string; wallPeak: string; rim: number }
> = {
  tungsten: {
    key: 0xe6a85c,
    fill: 0x5c3c22,
    beam: 0xe6a85c,
    wallBg: '#15110C',
    wallBar: '#D99A4E',
    wallPeak: '#F5E7CF',
    rim: 0xf2e3c6
  },
  crimson: {
    key: 0xd94330,
    fill: 0x3b1510,
    beam: 0xd94330,
    wallBg: '#170C0B',
    wallBar: '#C83E2B',
    wallPeak: '#F3C7BE',
    rim: 0xf0a699
  },
  cool: {
    key: 0x6ca8c8,
    fill: 0x162938,
    beam: 0x74b6d8,
    wallBg: '#0C1217',
    wallBar: '#6CA8C8',
    wallPeak: '#DDEFF8',
    rim: 0xc2e2f2
  }
};

function drawLedWallCanvas(
  ctx: CanvasRenderingContext2D,
  palette: (typeof LIGHT_PALETTES)[StageLightPreset],
  t: number
) {
  const { width, height } = ctx.canvas;
  ctx.fillStyle = palette.wallBg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(242, 236, 225, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const barCount = 32;
  const gap = 4;
  const padX = 24;
  const barW = (width - padX * 2 - gap * (barCount - 1)) / barCount;
  for (let i = 0; i < barCount; i++) {
    const wave =
      0.24 +
      0.42 * Math.abs(Math.sin(t * 2.1 + i * 0.36)) +
      0.22 * Math.abs(Math.cos(t * 1.4 - i * 0.21));
    const bh = Math.min(height * 0.68, wave * height * 0.72);
    const bx = padX + i * (barW + gap);
    const by = height * 0.84 - bh;
    ctx.fillStyle = palette.wallBar;
    ctx.globalAlpha = 0.86;
    ctx.fillRect(bx, by, barW, bh);
    ctx.fillStyle = palette.wallPeak;
    ctx.globalAlpha = 0.95;
    ctx.fillRect(bx, by - 4, barW, 3);
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'rgba(242, 236, 225, 0.78)';
  ctx.font = '600 13px monospace';
  ctx.fillText('LIVE PGM OUTPUT', 24, 28);
  ctx.fillText('1080p60  25FPS', width - 134, 28);
}

export function ThreeBroadcastStageRig({
  activeCam,
  lightPreset,
  paused,
  resetNonce = 0,
  hint
}: ThreeBroadcastStageRigProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const camRef = useRef<StageCamId>(activeCam);
  const lightRef = useRef<StageLightPreset>(lightPreset);
  const pausedRef = useRef<boolean>(paused);
  const orbitRef = useRef<{ yaw: number; pitch: number }>({ yaw: 0, pitch: 0 });

  useEffect(() => {
    camRef.current = activeCam;
  }, [activeCam]);

  useEffect(() => {
    lightRef.current = lightPreset;
  }, [lightPreset]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    orbitRef.current = { yaw: 0, pitch: 0 };
  }, [resetNonce, activeCam]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'default'
      });
    } catch {
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x090908, 1);

    const canvas = renderer.domElement;
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-label', 'Interactive 3D broadcast and concert stage lighting rig');
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090908, 0.042);

    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS[camRef.current].pos);
    const lookTarget = new THREE.Vector3(...CAMERA_PRESETS[camRef.current].target);
    camera.lookAt(lookTarget);

    // Track geometries & materials for deterministic cleanup
    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Floor & Concert Stage Deck
    const venueFloor = new THREE.Mesh(
      track(new THREE.PlaneGeometry(36, 36)),
      track(new THREE.MeshStandardMaterial({ color: 0x0f0e0d, roughness: 0.92, metalness: 0.08 }))
    );
    venueFloor.rotation.x = -Math.PI / 2;
    venueFloor.position.y = -0.02;
    scene.add(venueFloor);

    const stageDeck = new THREE.Mesh(
      track(new THREE.BoxGeometry(8.6, 0.56, 5.2)),
      track(new THREE.MeshStandardMaterial({ color: 0x1c1a18, roughness: 0.72, metalness: 0.18 }))
    );
    stageDeck.position.set(0, 0.28, -0.8);
    scene.add(stageDeck);

    const deckTrim = new THREE.Mesh(
      track(new THREE.BoxGeometry(8.66, 0.05, 5.26)),
      track(new THREE.MeshStandardMaterial({ color: 0xc69c53, roughness: 0.36, metalness: 0.78 }))
    );
    deckTrim.position.set(0, 0.55, -0.8);
    scene.add(deckTrim);

    const grid = new THREE.GridHelper(16, 16, 0x3a362f, 0x1e1d1a);
    grid.position.y = 0.005;
    scene.add(grid);

    // Backstage LED Wall with animated CanvasTexture
    const wallCanvas = document.createElement('canvas');
    wallCanvas.width = 512;
    wallCanvas.height = 256;
    const wallCtx = wallCanvas.getContext('2d');
    const wallTexture = track(new THREE.CanvasTexture(wallCanvas));
    wallTexture.colorSpace = THREE.SRGBColorSpace;
    if (wallCtx) {
      drawLedWallCanvas(wallCtx, LIGHT_PALETTES[lightRef.current], 0);
      wallTexture.needsUpdate = true;
    }

    const ledWall = new THREE.Mesh(
      track(new THREE.PlaneGeometry(7.2, 3.0)),
      track(new THREE.MeshBasicMaterial({ map: wallTexture }))
    );
    ledWall.position.set(0, 2.35, -3.15);
    scene.add(ledWall);

    const ledFrame = new THREE.Mesh(
      track(new THREE.BoxGeometry(7.44, 3.22, 0.18)),
      track(new THREE.MeshStandardMaterial({ color: 0x141312, roughness: 0.6, metalness: 0.55 }))
    );
    ledFrame.position.set(0, 2.35, -3.26);
    scene.add(ledFrame);

    // Overhead Aluminum Truss & Vertical Towers
    const trussMat = track(
      new THREE.MeshStandardMaterial({ color: 0x76726a, roughness: 0.42, metalness: 0.82 })
    );
    const towerGeo = track(new THREE.BoxGeometry(0.18, 4.9, 0.18));
    [
      [-4.1, 2.45, -2.95],
      [4.1, 2.45, -2.95],
      [-4.1, 2.45, 1.55],
      [4.1, 2.45, 1.55]
    ].forEach(([x, y, z]) => {
      const m = new THREE.Mesh(towerGeo, trussMat);
      m.position.set(x, y, z);
      scene.add(m);
    });

    const frontBeam = new THREE.Mesh(track(new THREE.BoxGeometry(8.5, 0.2, 0.2)), trussMat);
    frontBeam.position.set(0, 4.82, 1.55);
    scene.add(frontBeam);

    const backBeam = new THREE.Mesh(track(new THREE.BoxGeometry(8.5, 0.2, 0.2)), trussMat);
    backBeam.position.set(0, 4.82, -2.95);
    scene.add(backBeam);

    const sideBeamGeo = track(new THREE.BoxGeometry(0.18, 0.18, 4.6));
    [-4.1, 4.1].forEach((x) => {
      const s = new THREE.Mesh(sideBeamGeo, trussMat);
      s.position.set(x, 4.82, -0.7);
      scene.add(s);
    });

    // Center Performer Riser, Mic Stand & Stage Wedge Monitors
    const riser = new THREE.Mesh(
      track(new THREE.CylinderGeometry(1.1, 1.18, 0.24, 24)),
      track(new THREE.MeshStandardMaterial({ color: 0x262420, roughness: 0.65, metalness: 0.25 }))
    );
    riser.position.set(0, 0.68, -0.6);
    scene.add(riser);

    const darkMetal = track(
      new THREE.MeshStandardMaterial({ color: 0x161514, roughness: 0.45, metalness: 0.72 })
    );
    const micBase = new THREE.Mesh(track(new THREE.CylinderGeometry(0.18, 0.2, 0.04, 16)), darkMetal);
    micBase.position.set(0, 0.82, -0.35);
    scene.add(micBase);
    const micPole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.02, 0.02, 1.45, 8)), darkMetal);
    micPole.position.set(0, 1.55, -0.35);
    scene.add(micPole);
    const micHead = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.055, 12, 12)),
      track(new THREE.MeshStandardMaterial({ color: 0x999389, roughness: 0.3, metalness: 0.85 }))
    );
    micHead.position.set(0, 2.3, -0.35);
    scene.add(micHead);

    const wedgeGeo = track(new THREE.BoxGeometry(0.76, 0.28, 0.44));
    [-1.85, 0, 1.85].forEach((x) => {
      const w = new THREE.Mesh(wedgeGeo, darkMetal);
      w.position.set(x, 0.68, 1.2);
      w.rotation.x = 0.28;
      scene.add(w);
    });

    // Moving-head Fixtures + Volumetric Cone Beams
    const beamMat = track(
      new THREE.MeshBasicMaterial({
        color: LIGHT_PALETTES[lightRef.current].beam,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    const headLensMat = track(
      new THREE.MeshBasicMaterial({ color: LIGHT_PALETTES[lightRef.current].key })
    );

    const beamGeo = track(new THREE.ConeGeometry(1.18, 5.1, 20, 1, true));
    beamGeo.translate(0, -2.55, 0);
    const fixturePivots: THREE.Group[] = [];
    const fixtureGeo = track(new THREE.BoxGeometry(0.32, 0.24, 0.32));
    const lensGeo = track(new THREE.CircleGeometry(0.11, 14));

    [-3.1, -1.55, 0, 1.55, 3.1].forEach((x) => {
      const pivot = new THREE.Group();
      pivot.position.set(x, 4.66, 1.48);

      const housing = new THREE.Mesh(fixtureGeo, darkMetal);
      pivot.add(housing);

      const lens = new THREE.Mesh(lensGeo, headLensMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.y = -0.13;
      pivot.add(lens);

      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.y = -0.12;
      pivot.add(beam);

      fixturePivots.push(pivot);
      scene.add(pivot);
    });

    // 4 Broadcast Camera Tripod Rigs with Tally LED Spheres
    const camPositions: Array<[number, number, number]> = [
      [0, 0, 6.2],
      [-0.05, 0, 4.4],
      [-4.9, 0, 2.2],
      [4.2, 0, 4.2]
    ];
    const tallyMats: THREE.MeshBasicMaterial[] = [];
    const legGeo = track(new THREE.CylinderGeometry(0.03, 0.03, 1.35, 8));
    const camBodyGeo = track(new THREE.BoxGeometry(0.36, 0.26, 0.52));
    const tallyGeo = track(new THREE.SphereGeometry(0.065, 10, 10));

    camPositions.forEach(([x, y, z], idx) => {
      const rig = new THREE.Group();
      const standY = idx === 3 ? 2.6 : 1.35;
      rig.position.set(x, y, z);

      const pole = new THREE.Mesh(legGeo, darkMetal);
      pole.scale.y = standY / 1.35;
      pole.position.y = standY / 2;
      rig.add(pole);

      const head = new THREE.Mesh(camBodyGeo, darkMetal);
      head.position.y = standY + 0.14;
      rig.add(head);

      const tMat = track(
        new THREE.MeshBasicMaterial({ color: idx === camRef.current ? 0xe54835 : 0x3b3833 })
      );
      tallyMats.push(tMat);
      const tally = new THREE.Mesh(tallyGeo, tMat);
      tally.position.set(0, standY + 0.34, 0.12);
      rig.add(tally);

      rig.lookAt(0, standY, -0.8);
      scene.add(rig);
    });

    // Lighting
    const ambient = new THREE.AmbientLight(0x2a2723, 1.25);
    scene.add(ambient);

    const keyLight = new THREE.SpotLight(LIGHT_PALETTES[lightRef.current].key, 38, 22, 0.62, 0.55, 1.3);
    keyLight.position.set(0, 5.2, 2.8);
    keyLight.target.position.set(0, 0.8, -0.8);
    scene.add(keyLight);
    scene.add(keyLight.target);

    const rimLight = new THREE.DirectionalLight(LIGHT_PALETTES[lightRef.current].rim, 1.2);
    rimLight.position.set(-4.5, 4.0, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(LIGHT_PALETTES[lightRef.current].fill, 14, 18);
    fillLight.position.set(3.5, 3.2, 4.2);
    scene.add(fillLight);

    // Resize strictly inside fixed aspect-ratio wrapper (no ResizeObserver growth loop)
    const syncSize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (canvas.width !== Math.round(w * renderer.getPixelRatio()) || canvas.height !== Math.round(h * renderer.getPixelRatio())) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(host);

    // Subtle pointer drag orbit offset
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      orbitRef.current.yaw = THREE.MathUtils.clamp(orbitRef.current.yaw - dx * 0.0055, -0.75, 0.75);
      orbitRef.current.pitch = THREE.MathUtils.clamp(orbitRef.current.pitch + dy * 0.0035, -0.35, 0.45);
    };
    const onUp = () => {
      dragging = false;
    };
    host.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { rootMargin: '120px' }
    );
    io.observe(host);

    const desiredPos = new THREE.Vector3();
    const desiredTarget = new THREE.Vector3();
    let rafId = 0;
    let elapsed = 0;
    let lastWallDraw = 0;
    let lastTs = performance.now();

    const animate = (ts: number) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      if (!inView) return;

      const pal = LIGHT_PALETTES[lightRef.current];
      keyLight.color.setHex(pal.key);
      fillLight.color.setHex(pal.fill);
      rimLight.color.setHex(pal.rim);
      beamMat.color.setHex(pal.beam);
      headLensMat.color.setHex(pal.key);

      tallyMats.forEach((mat, idx) => {
        mat.color.setHex(idx === camRef.current ? 0xe54835 : 0x3b3833);
      });

      if (!pausedRef.current && !prefersReduced) {
        elapsed += dt;
      }

      fixturePivots.forEach((pivot, idx) => {
        const phase = elapsed * 0.85 + idx * 0.72;
        pivot.rotation.z = Math.sin(phase) * 0.24;
        pivot.rotation.x = 0.28 + Math.cos(phase * 0.7) * 0.1;
      });

      if (wallCtx && (ts - lastWallDraw > 65 || lastWallDraw === 0)) {
        drawLedWallCanvas(wallCtx, pal, elapsed);
        wallTexture.needsUpdate = true;
        lastWallDraw = ts;
      }

      const preset = CAMERA_PRESETS[camRef.current];
      const basePos = new THREE.Vector3(...preset.pos);
      const tgt = new THREE.Vector3(...preset.target);
      const rel = basePos.sub(tgt);
      const cosY = Math.cos(orbitRef.current.yaw);
      const sinY = Math.sin(orbitRef.current.yaw);
      const rx = rel.x * cosY + rel.z * sinY;
      const rz = -rel.x * sinY + rel.z * cosY;
      const ry = Math.max(0.9, rel.y + orbitRef.current.pitch * 3.2);
      desiredPos.set(tgt.x + rx, tgt.y + ry, tgt.z + rz);
      desiredTarget.copy(tgt);

      const damp = pausedRef.current || prefersReduced ? 1 : Math.min(1, dt * 6.5);
      camera.position.lerp(desiredPos, damp);
      lookTarget.lerp(desiredTarget, damp);
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentNode === host) {
        host.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div ref={hostRef} className="stage-rig-canvas-wrap" data-stage-rig="three-r188">
      {hint && <span className="three-watch-hint print-hide">{hint}</span>}
    </div>
  );
}
