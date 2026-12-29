import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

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

// Quiet monochrome 35mm darkroom grain & subtle bone-charcoal optical falloff
// (no saturated neon orbs, no sine hashes, strictly increasing smoothstep edges).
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
    vec2 mouseShift = uMouse * vec2(0.24, 0.16);

    float t = uTime * 0.11;
    vec2 warp = vec2(
      fbm(centered * 1.25 + vec2(t, uVariant * 2.7)),
      fbm(centered * 1.25 + vec2(-t * 0.7, 4.1))
    );
    vec2 warpedUv = centered + (warp - 0.5) * 0.28 - mouseShift * 0.25;

    vec2 keyCenter = mix(vec2(0.28 * aspect, 0.12), vec2(-0.18 * aspect, 0.16), uVariant) + mouseShift * 0.35;
    float keyLight = exp(-dot(warpedUv - keyCenter, warpedUv - keyCenter) * 2.4);
    float vig = 1.0 - smoothstep(0.32, 1.38, length(centered * vec2(0.85, 1.0)));

    vec3 boneTone = vec3(0.937, 0.925, 0.902);
    vec3 warmUmber = vec3(0.38, 0.34, 0.29);

    vec3 col = mix(warmUmber, boneTone, keyLight * 0.42);
    float grainFrame = floor(uTime * 10.0);
    float grain = (hash12(gl_FragCoord.xy + grainFrame * vec2(17.13, 31.71)) - 0.5) * 0.055;

    float alpha = clamp((keyLight * 0.09 + warp.x * 0.03) * vig + abs(grain) * 0.35, 0.0, 0.14);
    col = max(col + vec3(grain), vec3(0.0));

    gl_FragColor = vec4(col, alpha);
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
    let rafId = 0;
    let disposed = false;
    let inView = true;

    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'low-power'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 2, 0.1, 30);
      camera.position.set(0, 0, 6);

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
      backdropPlane.position.set(0, 0, -2);
      scene.add(backdropPlane);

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

      const renderFrame = (t: number, force = false) => {
        if (disposed || !renderer) return;
        const canAnimate = !pausedRef.current && !reduced;
        if (canAnimate || force) {
          backdropUniforms.uTime.value = t;
          backdropUniforms.uMouse.value.x += (ptrX - backdropUniforms.uMouse.value.x) * 0.04;
          backdropUniforms.uMouse.value.y += (-ptrY - backdropUniforms.uMouse.value.y) * 0.04;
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
        backdropGeo.dispose();
        backdropMat.dispose();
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
