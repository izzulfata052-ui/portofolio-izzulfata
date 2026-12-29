import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ThreeHeroAccentProps {
  variant: 'hero' | 'closing';
  paused: boolean;
}

export default function ThreeHeroAccent({ variant, paused }: ThreeHeroAccentProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  const syncLoopRef = useRef<(() => void) | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    syncLoopRef.current?.();
  }, [paused]);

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
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 2, 0.1, 30);
      camera.position.set(0, 0, 8.6);

      pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.05);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.72;
      roomEnv.dispose();

      const key = new THREE.DirectionalLight(0xffe9c2, 1.8);
      key.position.set(5, 6, 5);
      scene.add(key);

      const rim = new THREE.DirectionalLight(0xe03a3e, 1.15);
      rim.position.set(-5, -2, 3);
      scene.add(rim);

      const cluster = new THREE.Group();
      scene.add(cluster);

      // 1. Dark anodized obsidian aperture ring
      const ringGeo = new THREE.TorusGeometry(variant === 'hero' ? 0.92 : 0.72, 0.14, 24, 64);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0x262d3d,
        roughness: 0.24,
        metalness: 0.85
      });
      const apertureRing = new THREE.Mesh(ringGeo, ringMat);
      apertureRing.position.set(
        variant === 'hero' ? -4.8 : 4.8,
        variant === 'hero' ? 1.15 : 1.05,
        variant === 'hero' ? -1.8 : -2.2
      );
      apertureRing.rotation.set(0.55, 0.45, 0.15);
      cluster.add(apertureRing);

      // 2. Warm tungsten amber optical prism
      const prismGeo = new THREE.OctahedronGeometry(variant === 'hero' ? 0.48 : 0.34, 0);
      const prismMat = new THREE.MeshPhysicalMaterial({
        color: 0xe5a93b,
        roughness: 0.18,
        metalness: 0.22,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12
      });
      const amberPrism = new THREE.Mesh(prismGeo, prismMat);
      amberPrism.position.set(
        variant === 'hero' ? 4.95 : 2.35,
        variant === 'hero' ? 1.05 : 1.45,
        variant === 'hero' ? -1.7 : -2.4
      );
      cluster.add(amberPrism);

      // 3. Tally crimson anodized studio cube
      const cubeGeo = new THREE.BoxGeometry(
        variant === 'hero' ? 0.62 : 0.42,
        variant === 'hero' ? 0.62 : 0.42,
        variant === 'hero' ? 0.62 : 0.42
      );
      const cubeMat = new THREE.MeshStandardMaterial({
        color: 0xe03a3e,
        roughness: 0.28,
        metalness: 0.45
      });
      const crimsonCube = new THREE.Mesh(cubeGeo, cubeMat);
      crimsonCube.position.set(
        variant === 'hero' ? 4.6 : 5.35,
        variant === 'hero' ? -1.35 : -1.15,
        variant === 'hero' ? -2.0 : -2.2
      );
      crimsonCube.rotation.set(0.4, 0.65, 0.2);
      cluster.add(crimsonCube);

      const resize = () => {
        if (!renderer || !host) return;
        const w = Math.max(host.clientWidth, 120);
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

      let ptrX = 0;
      let ptrY = 0;
      const onMove = (e: PointerEvent) => {
        ptrX = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
        ptrY = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      };
      window.addEventListener('pointermove', onMove, { passive: true });

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setFailed(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', onContextLost);

      const startMs = performance.now();
      const baseRingY = apertureRing.position.y;
      const basePrismY = amberPrism.position.y;
      const baseCubeY = crimsonCube.position.y;

      const renderFrame = (t: number, force = false) => {
        if (disposed || !renderer) return;
        const canAnimate = !pausedRef.current && !reduced;
        if (canAnimate || force) {
          cluster.rotation.y += (ptrX * 0.24 - cluster.rotation.y) * 0.04;
          cluster.rotation.x += (ptrY * 0.14 - cluster.rotation.x) * 0.04;

          apertureRing.position.y = baseRingY + Math.sin(t * 0.8) * 0.16;
          apertureRing.rotation.z = 0.15 + t * 0.18;
          apertureRing.rotation.x = 0.55 + Math.sin(t * 0.55) * 0.14;

          amberPrism.position.y = basePrismY + Math.sin(t * 0.95 + 1.4) * 0.18;
          amberPrism.rotation.x = 0.4 + t * 0.3;
          amberPrism.rotation.y = 0.6 + t * 0.42;

          crimsonCube.position.y = baseCubeY + Math.sin(t * 0.72 + 2.6) * 0.14;
          crimsonCube.rotation.y = 0.65 + t * 0.24;
          crimsonCube.rotation.z = 0.2 + Math.cos(t * 0.6) * 0.15;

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
        if (disposed || !inView || document.hidden || pausedRef.current || reduced) {
          rafId = 0;
          return;
        }
        renderFrame((performance.now() - startMs) / 1000);
        rafId = requestAnimationFrame(tick);
      };

      const syncLoop = () => {
        const shouldRun = !disposed && inView && !document.hidden && !pausedRef.current && !reduced;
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
        { threshold: 0.02 }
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
        window.removeEventListener('pointermove', onMove);
        if (renderer) {
          renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        }
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => m.dispose());
          }
        });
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
  }, [variant]);

  if (failed) return null;

  return <div ref={hostRef} className="three-accent-layer three-accent-canvas" aria-hidden="true" />;
}
