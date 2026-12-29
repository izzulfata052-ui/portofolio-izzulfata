import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ThreeHeroAccentProps {
  variant: 'hero' | 'closing';
  paused: boolean;
}

const OPTICAL_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Domain-warped darkroom tungsten & tally-crimson optical glow with hash12 35mm grain
// (avoids sine hashes and guards smoothstep ramp direction per shader-art-coding rules).
const OPTICAL_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uVariant;

  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += amp * valueNoise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 centered = (vUv - 0.5) * vec2(aspect, 1.0);
    vec2 mouseShift = uMouse * vec2(0.32, 0.22);

    float t = uTime * 0.16;
    vec2 warp = vec2(
      fbm(centered * 1.45 + vec2(t, uVariant * 3.1)),
      fbm(centered * 1.45 + vec2(-t * 0.8, 4.3))
    );
    vec2 warpedUv = centered + (warp - 0.5) * 0.34 - mouseShift * 0.35;

    // Anamorphic tungsten amber beam & tally crimson side leak
    vec2 amberCenter = mix(vec2(0.55 * aspect * 0.42, 0.18), vec2(0.45 * aspect * 0.38, -0.10), uVariant) + mouseShift * 0.45;
    vec2 crimsonCenter = mix(vec2(-0.55 * aspect * 0.44, -0.14), vec2(-0.36 * aspect * 0.36, 0.22), uVariant) - mouseShift * 0.3;

    vec2 dAmber = (warpedUv - amberCenter) * vec2(0.72, 1.35);
    vec2 dCrimson = (warpedUv - crimsonCenter) * vec2(0.78, 1.28);

    float amberGlow = exp(-dot(dAmber, dAmber) * 2.8);
    float crimsonGlow = exp(-dot(dCrimson, dCrimson) * 3.2);

    // Subtle horizontal anamorphic lens flare streak
    float streakY = abs(warpedUv.y - amberCenter.y * 0.4);
    float anamorphic = (1.0 - smoothstep(0.0, 0.14, streakY)) * exp(-abs(warpedUv.x) * 1.1) * 0.32;

    // Subtle radial optical vignette keeping corners pure darkroom obsidian
    float vig = 1.0 - smoothstep(0.35, 1.35, length(centered * vec2(0.82, 1.0)));

    vec3 amberCol = vec3(0.898, 0.663, 0.231);
    vec3 crimsonCol = vec3(0.878, 0.227, 0.243);
    vec3 coolRim = vec3(0.22, 0.34, 0.48);

    vec3 col = amberCol * (amberGlow * 0.72 + anamorphic)
             + crimsonCol * (crimsonGlow * 0.68)
             + coolRim * (warp.x * 0.12 * vig);

    // 35mm optical film grain using integer-cell hash12
    float grainFrame = floor(uTime * 12.0);
    float grain = (hash12(gl_FragCoord.xy + grainFrame * vec2(17.13, 31.71)) - 0.5) * 0.045;

    float baseAlpha = clamp((amberGlow * 0.20 + crimsonGlow * 0.18 + anamorphic * 0.10) * vig + grain * 0.55, 0.0, 0.24);
    col = max(col + vec3(grain), vec3(0.0));

    gl_FragColor = vec4(col, baseAlpha);
  }
`;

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

      // 0. Custom GLSL optical darkroom shader backdrop (zero extra WebGL context)
      const backdropGeo = new THREE.PlaneGeometry(1, 1);
      const backdropUniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uVariant: { value: variant === 'hero' ? 0.0 : 1.0 }
      };
      const backdropMat = new THREE.ShaderMaterial({
        vertexShader: OPTICAL_VERTEX_SHADER,
        fragmentShader: OPTICAL_FRAGMENT_SHADER,
        uniforms: backdropUniforms,
        transparent: true,
        depthWrite: false
      });
      const backdropPlane = new THREE.Mesh(backdropGeo, backdropMat);
      backdropPlane.position.set(0, 0, -5.5);
      backdropPlane.renderOrder = -1;
      scene.add(backdropPlane);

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
        const dist = camera.position.z - backdropPlane.position.z;
        const planeH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * dist;
        backdropPlane.scale.set(planeH * camera.aspect, planeH, 1);
        backdropUniforms.uResolution.value.set(w, h);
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
          backdropUniforms.uTime.value = t;
          backdropUniforms.uMouse.value.x += (ptrX - backdropUniforms.uMouse.value.x) * 0.05;
          backdropUniforms.uMouse.value.y += (-ptrY - backdropUniforms.uMouse.value.y) * 0.05;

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

  return (
    <div
      ref={hostRef}
      className="three-accent-layer three-accent-canvas"
      data-shader="optical-glsl"
      aria-hidden="true"
    />
  );
}
