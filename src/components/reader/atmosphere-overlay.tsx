"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ActiveSceneState, SceneAtmosphere } from "@/lib/reader/immersive";
import type { AtmosphereIntensityChoice } from "@/lib/types/database";

interface AtmosphereOverlayProps {
  enabled: boolean;
  intensity: AtmosphereIntensityChoice;
  scene: ActiveSceneState;
}

const PARTICLE_ATMOSPHERES = new Set<SceneAtmosphere>([
  "rain",
  "thunderstorm",
  "snow",
  "petals",
  "sparkles",
  "overcast",
  "embers",
  "confetti",
  "sunlight",
]);

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  hueIndex: number;
}

function createParticle(
  width: number,
  height: number,
  atmosphere: SceneAtmosphere,
  randomY = true,
): Particle {
  const y = randomY ? Math.random() * height : -12;
  switch (atmosphere) {
    case "rain":
    case "thunderstorm":
      return {
        x: Math.random() * (width + 120) - 60,
        y,
        vx: atmosphere === "thunderstorm" ? -3.6 : -1.8,
        vy: atmosphere === "thunderstorm" ? 13 + Math.random() * 5 : 9.5 + Math.random() * 4,
        size: 12 + Math.random() * 14,
        alpha: 0.16 + Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
        hueIndex: 0,
      };
    case "overcast":
      return {
        x: Math.random() * width,
        y,
        vx: -0.45,
        vy: 3.4 + Math.random() * 2.2,
        size: 8 + Math.random() * 9,
        alpha: 0.12 + Math.random() * 0.14,
        phase: Math.random() * Math.PI * 2,
        hueIndex: 0,
      };
    case "snow":
      return {
        x: Math.random() * width,
        y,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 0.7 + Math.random() * 1.1,
        size: 1.6 + Math.random() * 2.4,
        alpha: 0.28 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        hueIndex: 0,
      };
    case "petals":
      return {
        x: Math.random() * width,
        y,
        vx: 0.35 + Math.random() * 0.5,
        vy: 0.8 + Math.random() * 0.9,
        size: 3.2 + Math.random() * 3,
        alpha: 0.28 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        hueIndex: Math.floor(Math.random() * 2),
      };
    case "embers":
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 10,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -(0.6 + Math.random() * 1.1),
        size: 1.4 + Math.random() * 2.2,
        alpha: 0.3 + Math.random() * 0.38,
        phase: Math.random() * Math.PI * 2,
        hueIndex: Math.floor(Math.random() * 3),
      };
    case "confetti":
      return {
        x: Math.random() * width,
        y,
        vx: (Math.random() - 0.5) * 0.8,
        vy: 0.9 + Math.random() * 1.2,
        size: 3 + Math.random() * 2.8,
        alpha: 0.34 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        hueIndex: Math.floor(Math.random() * 4),
      };
    case "sparkles":
    case "sunlight":
    default:
      return {
        x: Math.random() * width,
        y,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(0.18 + Math.random() * 0.35),
        size: 1.4 + Math.random() * 2.2,
        alpha: 0.22 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
        hueIndex: Math.floor(Math.random() * 2),
      };
  }
}

export function AtmosphereOverlay({
  enabled,
  intensity,
  scene,
}: AtmosphereOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const effectiveAtmosphere = scene.atmosphere;
  const shouldRenderParticles =
    enabled &&
    intensity !== "off" &&
    !reducedMotion &&
    PARTICLE_ATMOSPHERES.has(effectiveAtmosphere);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !shouldRenderParticles) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const isSubtle = intensity === "subtle";
    const baseCount =
      effectiveAtmosphere === "thunderstorm"
        ? 58
        : effectiveAtmosphere === "rain"
          ? 42
          : effectiveAtmosphere === "overcast"
            ? 24
            : effectiveAtmosphere === "snow"
              ? 34
              : effectiveAtmosphere === "sunlight"
                ? 16
                : 26;
    const count = Math.max(8, Math.round(baseCount * (isSubtle ? 0.5 : 1)));
    const particles: Particle[] = Array.from({ length: count }, () =>
      createParticle(width, height, effectiveAtmosphere, true),
    );

    let lightningAlpha = 0;
    let nextLightningAt = performance.now() + 3800 + Math.random() * 5200;
    let rafId = 0;
    let lastTime = performance.now();

    const CONFETTI_COLORS = [
      "rgba(232, 118, 110, ",
      "rgba(244, 180, 78, ",
      "rgba(96, 178, 168, ",
      "rgba(148, 134, 218, ",
    ];
    const EMBER_COLORS = [
      "rgba(244, 146, 68, ",
      "rgba(236, 98, 52, ",
      "rgba(252, 204, 118, ",
    ];

    const renderFrame = (now: number) => {
      const dt = Math.min(2.2, Math.max(0.4, (now - lastTime) / 16.67));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (effectiveAtmosphere === "thunderstorm" && !isSubtle) {
        if (now >= nextLightningAt) {
          lightningAlpha = 0.22;
          nextLightningAt = now + 4500 + Math.random() * 7500;
        }
        if (lightningAlpha > 0.005) {
          ctx.fillStyle = `rgba(216, 232, 255, ${lightningAlpha.toFixed(3)})`;
          ctx.fillRect(0, 0, width, height);
          lightningAlpha *= Math.pow(0.86, dt);
        }
      }

      const centerLeft = width * 0.24;
      const centerRight = width * 0.76;
      const intensityAlphaScale = isSubtle ? 0.55 : 1;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.025 * dt;

        if (
          effectiveAtmosphere === "snow" ||
          effectiveAtmosphere === "petals" ||
          effectiveAtmosphere === "confetti"
        ) {
          p.x += (p.vx + Math.sin(p.phase) * 0.35) * dt;
        } else {
          p.x += p.vx * dt;
        }
        p.y += p.vy * dt;

        if (p.vy > 0 && p.y > height + 20) {
          particles[i] = createParticle(width, height, effectiveAtmosphere, false);
          continue;
        }
        if (p.vy < 0 && p.y < -20) {
          particles[i] = createParticle(width, height, effectiveAtmosphere, false);
          particles[i].y = height + 14;
          continue;
        }
        if (p.x < -80) p.x = width + 40;
        if (p.x > width + 80) p.x = -40;

        // Softly attenuate particles across the middle reading column so prose stays crisp.
        const inCenterColumn = width >= 720 && p.x > centerLeft && p.x < centerRight;
        const columnFade = inCenterColumn ? 0.32 : 1;
        const alpha = p.alpha * intensityAlphaScale * columnFade;

        if (
          effectiveAtmosphere === "rain" ||
          effectiveAtmosphere === "thunderstorm" ||
          effectiveAtmosphere === "overcast"
        ) {
          ctx.strokeStyle =
            effectiveAtmosphere === "overcast"
              ? `rgba(148, 170, 198, ${alpha.toFixed(3)})`
              : `rgba(164, 194, 218, ${alpha.toFixed(3)})`;
          ctx.lineWidth = effectiveAtmosphere === "thunderstorm" ? 1.35 : 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.4, p.y + p.size);
          ctx.stroke();
        } else if (effectiveAtmosphere === "petals") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.phase);
          ctx.fillStyle =
            p.hueIndex === 0
              ? `rgba(244, 182, 196, ${alpha.toFixed(3)})`
              : `rgba(250, 210, 218, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (effectiveAtmosphere === "confetti") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.phase * 1.4);
          ctx.fillStyle = `${CONFETTI_COLORS[p.hueIndex % CONFETTI_COLORS.length]}${alpha.toFixed(3)})`;
          ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
          ctx.restore();
        } else if (effectiveAtmosphere === "embers") {
          ctx.fillStyle = `${EMBER_COLORS[p.hueIndex % EMBER_COLORS.length]}${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (effectiveAtmosphere === "sparkles" || effectiveAtmosphere === "sunlight") {
          const twinkle = 0.65 + 0.35 * Math.sin(p.phase * 2);
          ctx.fillStyle = `rgba(246, 208, 126, ${(alpha * twinkle).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(228, 236, 245, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [effectiveAtmosphere, intensity, shouldRenderParticles]);

  const vignetteStrength = useMemo(() => {
    if (!enabled || intensity === "off") {
      return 0;
    }
    const base =
      effectiveAtmosphere === "vignette" ||
      scene.mood === "eerie" ||
      scene.mood === "dread" ||
      scene.mood === "tension"
        ? 0.24
        : scene.tension > 0
          ? 0.1
          : 0;
    const extra = scene.tension * 0.09;
    const raw = Math.min(0.5, base + extra);
    return intensity === "subtle" ? raw * 0.55 : raw;
  }, [enabled, intensity, effectiveAtmosphere, scene.mood, scene.tension]);

  if (!enabled || intensity === "off") {
    return null;
  }

  const scale = intensity === "subtle" ? 0.55 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {/* Dynamic edge vignette driven by horror/tension cues */}
      {vignetteStrength > 0 ? (
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: `radial-gradient(circle at 50% 45%, transparent 48%, rgba(8, 10, 14, ${vignetteStrength.toFixed(3)}) 100%)`,
          }}
        />
      ) : null}

      {/* Sunlight rays */}
      {effectiveAtmosphere === "sunlight" || scene.mood === "dawn" ? (
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: scale,
            background:
              "radial-gradient(ellipse 65% 50% at 88% 4%, rgba(252, 212, 132, 0.22), rgba(248, 198, 106, 0.07) 45%, transparent 78%)",
          }}
        />
      ) : null}

      {/* Fog drifting edge bands */}
      {effectiveAtmosphere === "fog" ? (
        <div
          className="reader-fog-layer absolute inset-x-[-8%] bottom-0 h-[36vh]"
          style={{
            opacity: scale,
            background:
              "linear-gradient(0deg, rgba(164, 178, 188, 0.2) 0%, rgba(164, 178, 188, 0.08) 45%, transparent 100%)",
          }}
        />
      ) : null}

      {/* Maritime waterline ripple along bottom edge */}
      {effectiveAtmosphere === "waterline" ? (
        <div
          className="reader-waterline-layer absolute inset-x-[-8%] bottom-0 h-24"
          style={{
            opacity: scale,
            background:
              "linear-gradient(0deg, rgba(44, 114, 142, 0.22) 0%, rgba(72, 146, 172, 0.08) 55%, transparent 100%)",
            borderTop: "1px solid rgba(112, 186, 212, 0.16)",
          }}
        />
      ) : null}

      {/* Ambient electrical flicker edge layer */}
      {effectiveAtmosphere === "flicker" && !reducedMotion ? (
        <div
          className="reader-ambient-flicker-layer absolute inset-0"
          style={{
            background: "rgba(10, 14, 18, 0.34)",
          }}
        />
      ) : null}

      {/* Particle canvas for rain, thunderstorm, snow, petals, sparkles, embers, confetti */}
      {shouldRenderParticles ? (
        <canvas ref={canvasRef} className="absolute inset-0 block" />
      ) : null}
    </div>
  );
}
