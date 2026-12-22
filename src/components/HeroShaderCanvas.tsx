"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HeroShaderCanvasProps {
  imageSrc: string;
}

export function HeroShaderCanvas({ imageSrc }: HeroShaderCanvasProps) {
  const [canMount, setCanMount] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const check = () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      setCanMount(!prefersReduced && finePointer && window.innerWidth >= 960);
    };
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!canMount) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    let isVisible = true;
    let disposed = false;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "low-power"
      });
    } catch {
      return;
    }

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const parent = canvas.parentElement;
    const resize = () => {
      if (!renderer || !parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = parent.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
    };
    resize();

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const currentMouse = new THREE.Vector2(0.5, 0.5);
    const targetStrength = { value: 0 };

    const uniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uMouse: { value: currentMouse },
      uStrength: { value: 0 },
      uTime: { value: 0 }
    };

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform sampler2D uTexture;
      uniform vec2 uMouse;
      uniform float uStrength;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        vec2 delta = vUv - uMouse;
        float dist = length(delta);
        float falloff = smoothstep(0.42, 0.0, dist);
        vec2 offset = delta * falloff * 0.018 * uStrength;
        float wave = sin(vUv.y * 12.0 + uTime * 1.1) * 0.0012 * uStrength * falloff;
        vec2 uv = clamp(vUv + offset + vec2(wave, 0.0), 0.001, 0.999);
        vec4 col = texture2D(uTexture, uv);
        float warmShift = falloff * 0.035 * uStrength;
        gl_FragColor = vec4(col.rgb + vec3(warmShift, warmShift * 0.65, 0.0), uStrength * 0.92);
      }
    `;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let loadedTexture: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();
    loader.load(imageSrc, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.colorSpace = THREE.SRGBColorSpace;
      loadedTexture = tex;
      uniforms.uTexture.value = tex;
    });

    const onContextLost = (e: Event) => {
      e.preventDefault();
      isVisible = false;
      window.cancelAnimationFrame(rafId);
    };

    const startTime = performance.now();
    const renderLoop = (now: number) => {
      if (disposed || !isVisible || !renderer || !loadedTexture) {
        rafId = 0;
        return;
      }

      currentMouse.lerp(targetMouse, 0.09);
      uniforms.uStrength.value += (targetStrength.value - uniforms.uStrength.value) * 0.08;
      if (uniforms.uStrength.value < 0.005 && targetStrength.value === 0) {
        rafId = 0;
        return;
      }

      uniforms.uTime.value = (now - startTime) * 0.001;
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const kickLoop = () => {
      if (!disposed && isVisible && !rafId) {
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      targetMouse.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetMouse.y = 1 - Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      targetStrength.value = 1;
      kickLoop();
    };

    const onPointerLeave = () => {
      targetStrength.value = 0;
      kickLoop();
    };

    canvas.addEventListener("webglcontextlost", onContextLost, false);
    parent?.addEventListener("pointermove", onPointerMove, { passive: true });
    parent?.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        isVisible = first ? first.isIntersecting : true;
        if (!isVisible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    if (parent) observer.observe(parent);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      material.dispose();
      loadedTexture?.dispose();
      renderer?.dispose();
    };
  }, [imageSrc, canMount]);

  if (!canMount) return null;
  return <canvas ref={canvasRef} className="hero-webgl-canvas" aria-hidden="true" />;
}
