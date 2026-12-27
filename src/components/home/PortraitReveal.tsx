"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type PortraitLayer = "photo" | "aura";

type PortraitRevealProps = {
  layer: PortraitLayer;
  photoSrc: string;
  auraSrc: string;
  alt: string;
  onReady?: () => void;
};

type PortraitRenderer = {
  show(layer: PortraitLayer, immediate?: boolean): void;
  destroy(): void;
};

const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
uniform sampler2D uPhoto;
uniform sampler2D uAura;
uniform sampler2D uTrail;
uniform float uProgress;
uniform vec3 uGlow;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec4 photo = texture2D(uPhoto, vUv);
  vec4 alt = texture2D(uAura, vUv);

  // Burn front: a noise threshold sweeps across the frame as uProgress moves.
  float n = fbm(vUv * vec2(4.2, 4.0) + 1.7);
  float edge = 0.07;
  float threshold = uProgress * (1.0 + edge * 2.0) - edge;
  float revealed = 1.0 - smoothstep(threshold - edge * 0.35, threshold + edge * 0.35, n);
  float burnGlow = 1.0 - smoothstep(0.0, edge, abs(n - threshold));

  // Cursor trail flips to the other layer with a ragged edge and a thin rim.
  float trail = texture2D(uTrail, vUv).a + (n - 0.5) * 0.35;
  float trailMask = smoothstep(0.28, 0.55, trail);
  float trailGlow = pow(4.0 * trailMask * (1.0 - trailMask), 4.0) * 0.8;

  // Only flip where the other cutout has pixels, so it never punches holes.
  float coverage = mix(photo.a, alt.a, revealed);
  float showPhoto = mix(revealed, 1.0 - revealed, trailMask * coverage);

  vec4 color = mix(vec4(alt.rgb * alt.a, alt.a), vec4(photo.rgb * photo.a, photo.a), showPhoto);
  float glow = clamp(burnGlow + trailGlow, 0.0, 1.0) * max(photo.a, alt.a);
  color.rgb += uGlow * glow;
  color.a = max(color.a, glow);

  gl_FragColor = color;
}
`;

const SHOW_DURATION = 1.3;

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16);
  return [
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  ];
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function mountPortraitReveal(
  canvas: HTMLCanvasElement,
  photo: HTMLImageElement,
  aura: HTMLImageElement,
  { reducedMotion = false, glow = "#ffd43b" }: { reducedMotion?: boolean; glow?: string } = {},
): PortraitRenderer | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  gl.clearColor(0, 0, 0, 0);

  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  if (!vertexShader || !fragmentShader || !program || !buffer) return null;

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  gl.uniform1i(gl.getUniformLocation(program, "uPhoto"), 0);
  gl.uniform1i(gl.getUniformLocation(program, "uAura"), 1);
  gl.uniform1i(gl.getUniformLocation(program, "uTrail"), 2);
  const uProgress = gl.getUniformLocation(program, "uProgress");
  const uGlow = gl.getUniformLocation(program, "uGlow");
  const [glowR, glowG, glowB] = hexToRgb(glow);
  gl.uniform3f(uGlow, glowR, glowG, glowB);

  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
  const createTexture = (source: TexImageSource) => {
    const texture = gl.createTexture();
    if (!texture) return null;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    return texture;
  };

  const trailCanvas = document.createElement("canvas");
  trailCanvas.width = 192;
  trailCanvas.height = Math.max(1, Math.round((192 * photo.naturalHeight) / photo.naturalWidth));
  const trailCtx = trailCanvas.getContext("2d");

  const photoTexture = createTexture(photo);
  const auraTexture = createTexture(aura);
  const trailTexture = trailCtx ? createTexture(trailCanvas) : null;
  if (!photoTexture || !auraTexture || !trailTexture || !trailCtx) return null;

  let progress = 1;
  let target = 1;
  let destroyed = false;
  let visible = true;
  let raf = 0;
  let lastTime = performance.now();
  let trailLife = 0;
  let nextPoint: { x: number; y: number } | null = null;
  let prevPoint: { x: number; y: number } | null = null;

  const render = () => {
    if (!canvas.width || !canvas.height) return;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, photoTexture);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, auraTexture);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, trailTexture);
    gl.uniform1f(uProgress, progress);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const uploadTrail = () => {
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, trailTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, trailCanvas);
  };

  const fadeTrail = (dt: number) => {
    // 0.045 per 60 Hz frame, independent of display refresh rate.
    const fade = 1 - Math.pow(1 - 0.045, dt * 60);
    trailCtx.globalCompositeOperation = "destination-out";
    trailCtx.fillStyle = `rgba(0, 0, 0, ${fade.toFixed(4)})`;
    trailCtx.fillRect(0, 0, trailCanvas.width, trailCanvas.height);
  };

  const paintTrail = () => {
    if (!nextPoint) return;
    const from = prevPoint ?? nextPoint;
    const { width, height } = trailCanvas;
    const radius = Math.max(
      1,
      (90 / Math.max(canvas.getBoundingClientRect().width, 1)) * width,
    );
    const distance = Math.hypot(
      (nextPoint.x - from.x) * width,
      (nextPoint.y - from.y) * height,
    );
    const steps = Math.max(1, Math.ceil(distance / (radius * 0.35)));
    trailCtx.globalCompositeOperation = "lighter";
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const x = (from.x + (nextPoint.x - from.x) * t) * width;
      const y = (from.y + (nextPoint.y - from.y) * t) * height;
      const gradient = trailCtx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, "rgba(255, 255, 255, 0.35)");
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
      trailCtx.fillStyle = gradient;
      trailCtx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    prevPoint = nextPoint;
    nextPoint = null;
    trailLife = 150;
  };

  const step = (now: number) => {
    raf = 0;
    if (destroyed) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (progress !== target) {
      const delta = dt / SHOW_DURATION;
      progress =
        target > progress
          ? Math.min(target, progress + delta)
          : Math.max(target, progress - delta);
    }

    if (trailLife > 0 || nextPoint) {
      fadeTrail(dt);
      paintTrail();
      uploadTrail();
      if (trailLife > 0) trailLife = Math.max(0, trailLife - dt * 60);
    }

    render();

    if (progress !== target || trailLife > 0) {
      raf = requestAnimationFrame(step);
    }
  };

  const wake = () => {
    if (destroyed || raf || !visible) return;
    lastTime = performance.now();
    raf = requestAnimationFrame(step);
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(rect.width * dpr);
    const height = Math.round(rect.height * dpr);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    if (!raf) render();
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    if (x < -0.1 || x > 1.1 || y < -0.1 || y > 1.1) {
      prevPoint = null;
      return;
    }
    nextPoint = { x, y };
    wake();
  };

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      resize();
      wake();
    } else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  });
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  visibilityObserver.observe(canvas);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  resize();

  return {
    show(layer, immediate = false) {
      const next = layer === "aura" ? 0 : 1;
      if (reducedMotion || immediate) {
        target = next;
        progress = next;
        if (!raf) render();
        return;
      }
      if (next === target && progress === target) return;
      target = next;
      wake();
    },
    destroy() {
      destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteTexture(photoTexture);
      gl.deleteTexture(auraTexture);
      gl.deleteTexture(trailTexture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

export function PortraitReveal({
  layer,
  photoSrc,
  auraSrc,
  alt,
  onReady,
}: PortraitRevealProps) {
  const photoRef = useRef<HTMLImageElement>(null);
  const auraRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<PortraitRenderer | null>(null);
  const onReadyRef = useRef(onReady);
  const layerRef = useRef(layer);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    layerRef.current = layer;
  }, [layer]);

  useEffect(() => {
    let cancelled = false;
    const photo = photoRef.current;
    const aura = auraRef.current;
    const canvas = canvasRef.current;
    if (!photo || !aura || !canvas) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const decode = (image: HTMLImageElement) =>
      image.decode ? image.decode().catch(() => undefined) : Promise.resolve();

    void Promise.all([decode(photo), decode(aura)]).then(() => {
      if (cancelled || !photo.naturalWidth || !aura.naturalWidth) return;
      const renderer = mountPortraitReveal(canvas, photo, aura, {
        reducedMotion,
        glow: "#ffd43b",
      });
      if (renderer) {
        rendererRef.current = renderer;
        renderer.show(layerRef.current, true);
        setReady(true);
      }
      onReadyRef.current?.();
    });

    return () => {
      cancelled = true;
      rendererRef.current?.destroy();
      rendererRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (ready) rendererRef.current?.show(layer);
  }, [layer, ready]);

  return (
    <div
      className={`portrait-reveal ${ready ? "is-webgl" : "is-static"}`}
      data-layer={layer}
      role="img"
      aria-label={alt}
    >
      <Image
        ref={photoRef}
        src={photoSrc}
        alt=""
        aria-hidden="true"
        fill
        sizes="(min-width: 1100px) 1088px, (min-width: 769px) 720px, 420px"
        priority
        draggable={false}
        className="reveal-photo"
      />
      <Image
        ref={auraRef}
        src={auraSrc}
        alt=""
        aria-hidden="true"
        fill
        sizes="(min-width: 1100px) 1088px, (min-width: 769px) 720px, 420px"
        draggable={false}
        className="reveal-aura"
      />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
