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
      renderer.toneMappingExposure = 1.05;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 2, 0.1, 30);
      camera.position.set(0, 0, 8.2);

      pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.05);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.9;
      roomEnv.dispose();

      const key = new THREE.DirectionalLight(0xffffff, 1.45);
      key.position.set(5, 6, 6);
      scene.add(key);

      const fill = new THREE.DirectionalLight(0xdfe8ff, 0.9);
      fill.position.set(-5, -3, 4);
      scene.add(fill);

      const cluster = new THREE.Group();
      scene.add(cluster);

      // 1. Frosted soft mint-teal sphere
      const mintGeo = new THREE.SphereGeometry(variant === 'hero' ? 0.56 : 0.44, 32, 32);
      const mintMat = new THREE.MeshStandardMaterial({
        color: 0x7ad8c5,
        roughness: 0.65,
        metalness: 0.02
      });
      const mintSphere = new THREE.Mesh(mintGeo, mintMat);
      mintSphere.position.set(variant === 'hero' ? -4.15 : -5.3, variant === 'hero' ? 1.1 : 0.25, variant === 'hero' ? -1.2 : -1.4);
      cluster.add(mintSphere);

      // 2. Slowly tumbling lime-green faceted octahedron prism
      const prismGeo = new THREE.OctahedronGeometry(variant === 'hero' ? 0.52 : 0.4, 0);
      const prismMat = new THREE.MeshPhysicalMaterial({
        color: 0x8cd93e,
        roughness: 0.28,
        metalness: 0.05,
        clearcoat: 0.72,
        clearcoatRoughness: 0.18
      });
      const limePrism = new THREE.Mesh(prismGeo, prismMat);
      limePrism.position.set(variant === 'hero' ? -3.65 : 5.3, variant === 'hero' ? -1.15 : -0.35, variant === 'hero' ? -1.6 : -1.5);
      cluster.add(limePrism);

      // 3. Translucent iridescent frosted-glass tile (single-pass r188 optical iridescence, zero transmission double render)
      const tileGeo = new THREE.BoxGeometry(variant === 'hero' ? 1.0 : 0.85, variant === 'hero' ? 1.0 : 0.85, 0.16);
      const tileMat = new THREE.MeshPhysicalMaterial({
        color: 0xe8f0ff,
        roughness: 0.14,
        metalness: 0.12,
        iridescence: 0.9,
        iridescenceIOR: 1.35,
        iridescenceThicknessMinimum: 140,
        iridescenceThicknessMaximum: 420,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.76
      });
      const glassTile = new THREE.Mesh(tileGeo, tileMat);
      glassTile.position.set(variant === 'hero' ? 4.35 : 4.4, variant === 'hero' ? -0.95 : 0.72, variant === 'hero' ? -1.8 : -1.9);
      glassTile.rotation.set(0.32, -0.44, 0.22);
      cluster.add(glassTile);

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
      const baseMintY = mintSphere.position.y;
      const basePrismY = limePrism.position.y;
      const baseTileY = glassTile.position.y;

      const renderFrame = (t: number, force = false) => {
        if (disposed || !renderer) return;
        const canAnimate = !pausedRef.current && !reduced;
        if (canAnimate || force) {
          cluster.rotation.y += (ptrX * 0.28 - cluster.rotation.y) * 0.04;
          cluster.rotation.x += (ptrY * 0.16 - cluster.rotation.x) * 0.04;

          mintSphere.position.y = baseMintY + Math.sin(t * 1.1) * 0.22;
          limePrism.position.y = basePrismY + Math.sin(t * 0.9 + 1.4) * 0.2;
          limePrism.rotation.x = 0.4 + t * 0.35;
          limePrism.rotation.y = 0.6 + t * 0.48;

          glassTile.position.y = baseTileY + Math.sin(t * 0.85 + 2.6) * 0.16;
          glassTile.rotation.z = 0.22 + Math.sin(t * 0.7) * 0.14;
          glassTile.rotation.y = -0.44 + Math.cos(t * 0.55) * 0.2;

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

  return <div ref={hostRef} className="three-accent-layer" aria-hidden="true" />;
}
