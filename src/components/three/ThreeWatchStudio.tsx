import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Art03AHeroWatch, Art03AVideoThumb } from '../art/Section03Art';
import {
  FINISH_PRESETS,
  createContactShadowMesh,
  createTitaniumWatchGroup,
  disposeObjectTree,
  type WatchFinish,
  type WatchRig
} from './watchGeometry';

export type { WatchFinish } from './watchGeometry';

export function ThreeWatchHero({
  paused,
  showHint = true,
  finish = 'titanium',
  resetNonce = 0,
  modelUrl
}: {
  paused: boolean;
  showHint?: boolean;
  finish?: WatchFinish;
  resetNonce?: number;
  modelUrl?: string;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  const finishRef = useRef(finish);
  finishRef.current = finish;
  const rigRef = useRef<WatchRig | null>(null);
  const resetHandlerRef = useRef<(() => void) | null>(null);
  const renderOnceRef = useRef<(() => void) | null>(null);
  const syncLoopRef = useRef<(() => void) | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    syncLoopRef.current?.();
  }, [paused]);

  useEffect(() => {
    const rig = rigRef.current;
    if (!rig) return;
    const preset = FINISH_PRESETS[finish];
    // Mutate PBR color uniforms directly without triggering shader recompilation
    rig.caseMat.color.setHex(preset.caseColor);
    rig.bandMat.color.setHex(preset.bandColor);
    rig.bandMat.sheenColor.setHex(preset.bandColor).lerp(new THREE.Color(0xffffff), 0.28);
    rig.accentMat.color.set(preset.accentColor);
    rig.setOpts({
      accentColor: preset.accentColor,
      dialRingColor: preset.dialRingColor,
      secondHandColor: preset.secondHandColor
    });
    renderOnceRef.current?.();
  }, [finish]);

  useEffect(() => {
    if (resetNonce > 0) {
      resetHandlerRef.current?.();
      renderOnceRef.current?.();
    }
  }, [resetNonce]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let pmrem: THREE.PMREMGenerator | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let rafId = 0;
    let disposed = false;
    let inView = true;

    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1.08, 0.1, 40);
      camera.position.set(0, 0.12, 6.25);

      pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.92;
      roomEnv.dispose();

      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(4, 5, 6);
      scene.add(key);

      const rimCool = new THREE.DirectionalLight(0x88d8ff, 1.35);
      rimCool.position.set(-5, 2, -3);
      scene.add(rimCool);

      const rimWarm = new THREE.DirectionalLight(0xffb580, 0.9);
      rimWarm.position.set(3, -4, 2);
      scene.add(rimWarm);

      const pivot = new THREE.Group();
      pivot.rotation.set(0.18, -0.58, 0.08);
      scene.add(pivot);

      const watch = createTitaniumWatchGroup(FINISH_PRESETS[finishRef.current]);
      rigRef.current = watch;
      pivot.add(watch.group);

      let loadedGltfRoot: THREE.Object3D | null = null;
      if (modelUrl) {
        void import('three/addons/loaders/GLTFLoader.js')
          .then(({ GLTFLoader }) => {
            if (disposed) return;
            const loader = new GLTFLoader();
            loader.load(
              modelUrl,
              (gltf) => {
                if (disposed) {
                  disposeObjectTree(gltf.scene);
                  return;
                }
                const box = new THREE.Box3().setFromObject(gltf.scene);
                const size = box.getSize(new THREE.Vector3());
                const center = box.getCenter(new THREE.Vector3());
                const maxDim = Math.max(size.x, size.y, size.z, 0.001);
                const scale = 2.65 / maxDim;
                gltf.scene.scale.setScalar(scale);
                gltf.scene.position.sub(center.multiplyScalar(scale));
                pivot.remove(watch.group);
                disposeObjectTree(watch.group);
                rigRef.current = null;
                loadedGltfRoot = gltf.scene;
                pivot.add(gltf.scene);
                void renderer?.compileAsync(scene, camera).catch(() => undefined);
                renderOnceRef.current?.();
              },
              undefined,
              () => undefined
            );
          })
          .catch(() => undefined);
      }

      const resize = () => {
        if (!renderer || !host) return;
        const w = Math.max(host.clientWidth, 120);
        const h = Math.max(host.clientHeight, 120);
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      };
      resize();

      const ro = new ResizeObserver(resize);
      ro.observe(host);

      let isDragging = false;
      let lastX = 0;
      let lastY = 0;
      let targetRotY = -0.58;
      let targetRotX = 0.18;
      let curRotY = -0.58;
      let curRotX = 0.18;
      let velY = 0;
      let hoverTilt = 0;

      const startMs = performance.now();
      let lastDialTick = -1;

      const renderFrame = (elapsed: number, force = false) => {
        if (disposed || !renderer) return;
        const canAnimate = !pausedRef.current && !reduced;
        if (canAnimate || force || isDragging) {
          if (canAnimate && !isDragging) {
            targetRotY += 0.0022 + velY;
            velY *= 0.94;
          }
          curRotY += (targetRotY + hoverTilt - curRotY) * 0.08;
          curRotX += (targetRotX - curRotX) * 0.08;
          pivot.rotation.y = curRotY;
          pivot.rotation.x = curRotX;
          pivot.position.y = canAnimate ? Math.sin(elapsed * 1.4) * 0.09 : 0;

          if (rigRef.current && (Math.floor(elapsed * 6) !== lastDialTick || force)) {
            lastDialTick = Math.floor(elapsed * 6);
            rigRef.current.drawDial(18 + elapsed);
          }
          renderer.render(scene, camera);
        }
      };

      const stopLoop = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      const tick = () => {
        const shouldRun = !disposed && inView && !document.hidden && (!pausedRef.current && !reduced || isDragging);
        if (!shouldRun) {
          rafId = 0;
          return;
        }
        renderFrame((performance.now() - startMs) / 1000);
        rafId = requestAnimationFrame(tick);
      };

      const syncLoop = () => {
        const shouldRun = !disposed && inView && !document.hidden && ((!pausedRef.current && !reduced) || isDragging);
        if (shouldRun && !rafId) {
          rafId = requestAnimationFrame(tick);
        } else if (!shouldRun && rafId) {
          stopLoop();
        }
      };
      syncLoopRef.current = syncLoop;

      const io = new IntersectionObserver(
        (entries) => {
          inView = entries.some((e) => e.isIntersecting);
          syncLoop();
        },
        { threshold: 0.04 }
      );
      io.observe(host);

      const onVisibilityChange = () => syncLoop();
      document.addEventListener('visibilitychange', onVisibilityChange);

      const onDown = (e: PointerEvent) => {
        isDragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        velY = 0;
        host.setPointerCapture?.(e.pointerId);
        syncLoop();
      };
      const onMove = (e: PointerEvent) => {
        const rect = host.getBoundingClientRect();
        if (isDragging) {
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          targetRotY += dx * 0.011;
          targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.008, -0.75, 0.75);
          velY = dx * 0.004;
        } else if (rect.width > 0) {
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          hoverTilt = nx * 0.24;
        }
      };
      const onUp = () => {
        isDragging = false;
        syncLoop();
      };

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setFailed(true);
      };

      host.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerup', onUp);
      renderer.domElement.addEventListener('webglcontextlost', onContextLost);

      resetHandlerRef.current = () => {
        targetRotY = -0.58;
        targetRotX = 0.18;
        velY = 0;
        hoverTilt = 0;
        curRotY = -0.58;
        curRotX = 0.18;
        pivot.rotation.y = curRotY;
        pivot.rotation.x = curRotX;
      };
      renderOnceRef.current = () => {
        if (!disposed && renderer) {
          renderer.render(scene, camera);
        }
      };

      renderFrame(0, true);
      void renderer.compileAsync(scene, camera).then(() => {
        if (!disposed) syncLoop();
      }).catch(() => undefined);
      syncLoop();

      return () => {
        disposed = true;
        stopLoop();
        syncLoopRef.current = null;
        ro.disconnect();
        io.disconnect();
        document.removeEventListener('visibilitychange', onVisibilityChange);
        host.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        if (renderer) {
          renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        }
        rigRef.current = null;
        resetHandlerRef.current = null;
        renderOnceRef.current = null;
        if (loadedGltfRoot) disposeObjectTree(loadedGltfRoot);
        disposeObjectTree(scene);
        envRT?.dispose();
        pmrem?.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === host) {
            host.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      setFailed(true);
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
      }
      envRT?.dispose();
      pmrem?.dispose();
      return undefined;
    }
  }, [modelUrl]);

  if (failed) return <Art03AHeroWatch />;

  return (
    <div ref={hostRef} className="three-watch-canvas-wrap" aria-label="Interactive 3D titanium smartwatch render">
      {showHint && <span className="three-watch-hint">Drag 360&deg;</span>}
    </div>
  );
}

export function ThreeWatchTrio({ paused, interactive = false }: { paused: boolean; interactive?: boolean }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  const interactiveRef = useRef(interactive);
  const syncLoopRef = useRef<(() => void) | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    syncLoopRef.current?.();
  }, [paused]);

  useEffect(() => {
    interactiveRef.current = interactive;
    syncLoopRef.current?.();
  }, [interactive]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let pmrem: THREE.PMREMGenerator | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let rafId = 0;
    let disposed = false;
    let inView = true;

    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
      renderer.setClearColor(0x0f111a, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x0f111a, 9, 18);

      const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 40);
      camera.position.set(0, 0.35, 8.85);
      camera.lookAt(0, -0.04, 0);

      pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.85;
      roomEnv.dispose();

      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(24, 14),
        new THREE.MeshStandardMaterial({
          color: 0x0b0d15,
          metalness: 0.55,
          roughness: 0.34
        })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -2.02;
      floor.matrixAutoUpdate = false;
      floor.updateMatrix();
      scene.add(floor);

      // Grounded radial contact shadows (zero shadow-map pass cost)
      [-2.55, 0, 2.55].forEach((xPos, idx) => {
        const shadow = createContactShadowMesh(idx === 1 ? 2.8 : 2.5, 2.3, idx === 1 ? 0.62 : 0.48);
        shadow.position.set(xPos, -2.005, idx === 1 ? 0.2 : -0.45);
        shadow.matrixAutoUpdate = false;
        shadow.updateMatrix();
        scene.add(shadow);
      });

      const ambient = new THREE.AmbientLight(0x8899cc, 0.28);
      scene.add(ambient);

      // Calibrated physical SpotLight candela units (decay = 2)
      const sweepCool = new THREE.SpotLight(0x6bdcff, 120, 24, Math.PI / 4, 0.65);
      sweepCool.position.set(-4.5, 4.2, 4.2);
      scene.add(sweepCool);

      const sweepWarm = new THREE.SpotLight(0xff9f5c, 95, 24, Math.PI / 4, 0.65);
      sweepWarm.position.set(4.5, 3.6, 4.2);
      scene.add(sweepWarm);

      const leftW = createTitaniumWatchGroup({
        caseColor: 0x4b515c,
        bandColor: 0x262a31,
        accentColor: '#57D3F5',
        dialRingColor: '#57D3F5',
        secondHandColor: '#57D3F5'
      });
      leftW.group.position.set(-2.55, 0, -0.45);
      leftW.group.rotation.set(0.08, 0.42, -0.2);
      scene.add(leftW.group);

      const midW = createTitaniumWatchGroup({
        caseColor: 0xd8d2c8,
        bandColor: 0x9aa2ab,
        accentColor: '#E57A35',
        dialRingColor: '#E57A35'
      });
      midW.group.position.set(0, 0.08, 0.25);
      midW.group.rotation.set(0.04, 0, 0);
      scene.add(midW.group);

      const rightW = createTitaniumWatchGroup({
        caseColor: 0xbcb3a7,
        bandColor: 0x4e7c74,
        accentColor: '#F6CE46',
        dialRingColor: '#F6CE46',
        secondHandColor: '#F6CE46'
      });
      rightW.group.position.set(2.55, 0, -0.45);
      rightW.group.rotation.set(0.08, -0.42, 0.2);
      scene.add(rightW.group);

      const resize = () => {
        if (!renderer || !host) return;
        const w = Math.max(host.clientWidth, 160);
        const h = Math.max(host.clientHeight, 90);
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      };
      resize();

      const ro = new ResizeObserver(resize);
      ro.observe(host);

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setFailed(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', onContextLost);

      let ptrX = 0;
      let camX = 0;
      const onPointerMove = (e: PointerEvent) => {
        if (!interactiveRef.current) return;
        const r = host.getBoundingClientRect();
        if (r.width <= 0) return;
        ptrX = ((e.clientX - r.left) / r.width - 0.5) * 2.4;
      };
      const onPointerLeave = () => {
        ptrX = 0;
      };
      host.addEventListener('pointermove', onPointerMove, { passive: true });
      host.addEventListener('pointerleave', onPointerLeave);

      const startMs = performance.now();
      let lastDialTick = -1;

      const renderFrame = (t: number, force = false) => {
        if (disposed || !renderer) return;
        const canAnimate = !pausedRef.current && !reduced;
        if (canAnimate || force || interactiveRef.current) {
          const targetCamX = interactiveRef.current ? ptrX : 0;
          camX += (targetCamX - camX) * 0.06;
          camera.position.x = camX;
          camera.lookAt(0, -0.04, 0);

          if (canAnimate || force) {
            sweepCool.position.x = -4.2 + Math.sin(t * 0.65) * 2.2;
            sweepWarm.position.x = 4.2 + Math.cos(t * 0.55) * 2.2;

            leftW.group.position.y = Math.sin(t * 1.1) * 0.1;
            midW.group.position.y = 0.08 + Math.sin(t * 1.1 + 1.1) * 0.12;
            rightW.group.position.y = Math.sin(t * 1.1 + 2.2) * 0.1;

            leftW.group.rotation.y = 0.42 + Math.sin(t * 0.5) * 0.14;
            midW.group.rotation.y = Math.sin(t * 0.42) * 0.18;
            rightW.group.rotation.y = -0.42 + Math.sin(t * 0.5 + 1.5) * 0.14;

            if (Math.floor(t * 4) !== lastDialTick || force) {
              lastDialTick = Math.floor(t * 4);
              leftW.drawDial(12 + t);
              midW.drawDial(24 + t);
              rightW.drawDial(36 + t);
            }
          }

          renderer.render(scene, camera);
        }
      };

      const stopLoop = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      const tick = () => {
        const shouldRun = !disposed && inView && !document.hidden && ((!pausedRef.current && !reduced) || interactiveRef.current);
        if (!shouldRun) {
          rafId = 0;
          return;
        }
        renderFrame((performance.now() - startMs) / 1000);
        rafId = requestAnimationFrame(tick);
      };

      const syncLoop = () => {
        const shouldRun = !disposed && inView && !document.hidden && ((!pausedRef.current && !reduced) || interactiveRef.current);
        if (shouldRun && !rafId) {
          rafId = requestAnimationFrame(tick);
        } else if (!shouldRun && rafId) {
          stopLoop();
        }
      };
      syncLoopRef.current = syncLoop;

      const io = new IntersectionObserver(
        (entries) => {
          inView = entries.some((e) => e.isIntersecting);
          syncLoop();
        },
        { threshold: 0.04 }
      );
      io.observe(host);

      const onVisibilityChange = () => syncLoop();
      document.addEventListener('visibilitychange', onVisibilityChange);

      renderFrame(0, true);
      void renderer.compileAsync(scene, camera).then(() => {
        if (!disposed) syncLoop();
      }).catch(() => undefined);
      syncLoop();

      return () => {
        disposed = true;
        stopLoop();
        syncLoopRef.current = null;
        ro.disconnect();
        io.disconnect();
        document.removeEventListener('visibilitychange', onVisibilityChange);
        host.removeEventListener('pointermove', onPointerMove);
        host.removeEventListener('pointerleave', onPointerLeave);
        if (renderer) {
          renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        }
        disposeObjectTree(scene);
        envRT?.dispose();
        pmrem?.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === host) {
            host.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      setFailed(true);
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
      }
      envRT?.dispose();
      pmrem?.dispose();
      return undefined;
    }
  }, []);

  if (failed) return <Art03AVideoThumb />;

  return <div ref={hostRef} className="three-trio-canvas-wrap" aria-hidden="true" />;
}
