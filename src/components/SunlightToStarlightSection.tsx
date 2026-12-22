import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface PhaseSpec {
  id: 'sunrise' | 'daylight' | 'twilight' | 'midnight';
  num: string;
  label: string;
  upperLabel: string;
  headline: string;
  subtitle: string;
  observation: string;
  targetProgress: number;
}

export interface SunlightToStarlightProps {
  locale?: 'et' | 'en';
  onExploreMaterials?: () => void;
  onOpenLab?: () => void;
}

const PHASES_EN: PhaseSpec[] = [
  {
    id: 'sunrise',
    num: '01',
    label: 'Sunrise',
    upperLabel: 'SUNRISE',
    headline: 'Nature provides the light.',
    subtitle: 'The day begins quietly. Surfaces warm and shadows stretch.',
    observation: 'In daylight, the natural matte texture of real crushed stone takes the lead.',
    targetProgress: 0.04,
  },
  {
    id: 'daylight',
    num: '02',
    label: 'Daylight',
    upperLabel: 'DAYLIGHT',
    headline: 'The material absorbs light.',
    subtitle:
      'The brightest hours are not wasted. The stone is quietly absorbing energy from the sky.',
    observation: 'During the day, mineral grains store ambient light with zero electricity.',
    targetProgress: 0.32,
  },
  {
    id: 'twilight',
    num: '03',
    label: 'Twilight',
    upperLabel: 'TWILIGHT',
    headline: 'The transformation begins.',
    subtitle: 'As the light leaves, something stays. Look at the surface.',
    observation: 'At dusk, the first luminous mineral grains emerge across the stone.',
    targetProgress: 0.56,
  },
  {
    id: 'midnight',
    num: '04',
    label: 'Midnight',
    upperLabel: 'MIDNIGHT',
    headline: 'A million lights come alive.',
    subtitle: 'The night did not go dark. It began to glow.',
    observation: 'In darkness, the surface forms a calm, glare-free nocturnal horizon.',
    targetProgress: 0.94,
  },
];

const PHASES_ET: PhaseSpec[] = [
  {
    id: 'sunrise',
    num: '01',
    label: 'Päikesetõus',
    upperLabel: 'PÄIKESETÕUS',
    headline: 'Päeval näed ausat kivi.',
    subtitle: 'Mineraalne 1,0–1,6 mm mosaiikpind sulandub rahulikult ümbritsevasse arhitektuuri.',
    observation: 'Päeval pööra tähelepanu materjali tekstuurile — kivi näeb välja naturaalne ja matt.',
    targetProgress: 0.04,
  },
  {
    id: 'daylight',
    num: '02',
    label: 'Päevavalgus',
    upperLabel: 'PÄEVAVALGUS',
    headline: 'Pind kogub valgust.',
    subtitle: 'Kiviterad salvestavad päevavalgust märkamatult, ilma ühegi kaabli või vooluallikata.',
    observation: 'Päeval loeb ehtne kivipind ja terade tasakaal, helendus jääb täielikult peitu.',
    targetProgress: 0.32,
  },
  {
    id: 'twilight',
    num: '03',
    label: 'Hämarus',
    upperLabel: 'HÄMARUS',
    headline: 'Esimesed täpid ärkavad.',
    subtitle: 'Kui välisvalgus taandub, hakkavad pinnal eristuma üksikud heledad kiviterad.',
    observation: 'Hämaruses märkad esimesi helendavaid detaile enne, kui pind täielikult pimedusse kaob.',
    targetProgress: 0.56,
  },
  {
    id: 'midnight',
    num: '04',
    label: 'Öö',
    upperLabel: 'ÖÖ',
    headline: 'Pinna teine ilme pimedas.',
    subtitle: 'Pimeduses avaneb kogu pinnal vaikne tähistaevas — dekoratiivne valgus kooskõlas ööga.',
    observation: 'Öösel loeb pinna üldmulje: rahulik rütm ilma pimestava valgusreostuseta.',
    targetProgress: 0.94,
  },
];

type RGB = [number, number, number];

interface SkyKeyframe {
  p: number;
  top: RGB;
  mid: RGB;
  bot: RGB;
}

const SKY_KEYFRAMES: SkyKeyframe[] = [
  {
    p: 0.0, // Sunrise: warm blush taupe & pale cream
    top: [189, 168, 158],
    mid: [215, 200, 190],
    bot: [228, 217, 206],
  },
  {
    p: 0.28, // Daylight: crisp pale azure sky
    top: [148, 178, 209],
    mid: [181, 203, 224],
    bot: [211, 224, 234],
  },
  {
    p: 0.54, // Twilight: warm apricot & terracotta sunset
    top: [222, 132, 74],
    mid: [238, 162, 98],
    bot: [243, 189, 126],
  },
  {
    p: 0.74, // Deep dusk: royal plum & dusky magenta
    top: [40, 32, 74],
    mid: [94, 58, 108],
    bot: [140, 74, 114],
  },
  {
    p: 0.88, // Early midnight: deep cosmic indigo
    top: [11, 15, 38],
    mid: [20, 25, 56],
    bot: [29, 34, 66],
  },
  {
    p: 1.0, // Full midnight: obsidian starlight blue
    top: [4, 7, 18],
    mid: [8, 13, 30],
    bot: [14, 21, 44],
  },
];

const GLOW_PALETTE: RGB[] = [
  [190, 255, 61], // PYG yellow-green
  [37, 243, 200], // PBG blue-green
  [70, 136, 255], // PSB pure blue
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

function sampleSky(p: number): { top: RGB; mid: RGB; bot: RGB } {
  const clamped = Math.min(1, Math.max(0, p));
  for (let i = 0; i < SKY_KEYFRAMES.length - 1; i++) {
    const k0 = SKY_KEYFRAMES[i];
    const k1 = SKY_KEYFRAMES[i + 1];
    if (clamped >= k0.p && clamped <= k1.p) {
      const localT = (clamped - k0.p) / Math.max(0.0001, k1.p - k0.p);
      // Smoothstep for silkier sky transitions
      const s = localT * localT * (3 - 2 * localT);
      return {
        top: lerpRgb(k0.top, k1.top, s),
        mid: lerpRgb(k0.mid, k1.mid, s),
        bot: lerpRgb(k0.bot, k1.bot, s),
      };
    }
  }
  const last = SKY_KEYFRAMES[SKY_KEYFRAMES.length - 1];
  return { top: last.top, mid: last.mid, bot: last.bot };
}

function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

interface StarSeed {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
}

interface FloatingMote {
  x: number;
  yBase: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  colorIdx: number;
}

interface GroundParticle {
  x: number;
  y: number; // 0..1 within ground strip
  r: number;
  shade: number;
  isQuartz: boolean;
  phosphorRoll: number; // 0..1 deterministic roll compared against dosageGrams / 1000
  wakeThreshold: number; // 0..1 when glow awakens
  colorIdx: number;
  haloMult: number;
  phase: number;
}

function getPhaseIndex(p: number): number {
  if (p < 0.2) return 0;
  if (p < 0.45) return 1;
  if (p < 0.7) return 2;
  return 3;
}

export const SunlightToStarlightSection: React.FC<SunlightToStarlightProps> = ({
  locale = 'en',
  onExploreMaterials,
  onOpenLab,
}) => {
  const isEt = locale === 'et';
  const phases = isEt ? PHASES_ET : PHASES_EN;
  const runwayRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const targetProgressRef = useRef<number>(0.04);
  const smoothProgressRef = useRef<number>(0.04);

  const [uiProgress, setUiProgress] = useState<number>(0.04);
  const [glowBoost, setGlowBoost] = useState<boolean>(true);
  const [dosageGrams, setDosageGrams] = useState<15 | 30>(15);
  const glowBoostRef = useRef<boolean>(glowBoost);
  const dosageGramsRef = useRef<15 | 30>(dosageGrams);

  useEffect(() => {
    glowBoostRef.current = glowBoost;
  }, [glowBoost]);

  useEffect(() => {
    dosageGramsRef.current = dosageGrams;
  }, [dosageGrams]);

  // Pre-generate deterministic stars, rising motes, and calibrated stone bed particles
  const sceneData = useMemo(() => {
    const rand = createRng(20261130);

    const stars: StarSeed[] = Array.from({ length: 130 }, () => ({
      x: rand(),
      y: rand() * 0.94,
      r: 0.5 + rand() * 1.25,
      alpha: 0.25 + rand() * 0.75,
      phase: rand() * Math.PI * 2,
    }));

    const motes: FloatingMote[] = Array.from({ length: 34 }, () => ({
      x: rand(),
      yBase: rand(),
      r: 3 + rand() * 7.5,
      speed: 0.015 + rand() * 0.028,
      drift: (rand() - 0.5) * 24,
      phase: rand() * Math.PI * 2,
      colorIdx: Math.floor(rand() * 3),
    }));

    const ground: GroundParticle[] = Array.from({ length: 2800 }, () => {
      const phosphorRoll = rand();
      const isQuartz = rand() < 0.24;
      return {
        x: rand(),
        y: rand(),
        r: 0.75 + rand() * 1.55,
        shade: rand(),
        isQuartz,
        phosphorRoll,
        wakeThreshold: rand(),
        colorIdx: Math.floor(rand() * 3),
        haloMult: 1.8 + rand() * 1.35,
        phase: rand() * Math.PI * 2,
      };
    });

    return { stars, motes, ground };
  }, []);

  // Track vertical scroll through the tall sticky runway
  useEffect(() => {
    let lastUiSync = 0;

    const updateFromScroll = () => {
      const runway = runwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      const stickyOffset = 76;
      const scrollableDistance = Math.max(
        1,
        rect.height - (window.innerHeight - stickyOffset)
      );
      const raw = (stickyOffset - rect.top) / scrollableDistance;
      const clamped = Math.min(1, Math.max(0, raw));
      targetProgressRef.current = clamped;

      const now = performance.now();
      if (now - lastUiSync > 32) {
        lastUiSync = now;
        setUiProgress(clamped);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateFromScroll);
      window.removeEventListener('resize', updateFromScroll);
    };
  }, []);

  // Scroll smoothly to a clicked phase pill (respecting reduced-motion)
  const scrollToPhase = useCallback((targetP: number) => {
    const runway = runwayRef.current;
    if (!runway) return;
    const rect = runway.getBoundingClientRect();
    const stickyOffset = 76;
    const runwayAbsTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(
      1,
      rect.height - (window.innerHeight - stickyOffset)
    );
    const destY = runwayAbsTop - stickyOffset + targetP * scrollableDistance;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: Math.max(0, destY),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, []);

  // 60fps Canvas renderer for sky, parabolic sun->moon arc, rising motes, and stone bed
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 800;
    let height = 640;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(280, Math.floor(rect.width));
      height = Math.max(420, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastNow = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      const tSec = now * 0.001;

      const diff = targetProgressRef.current - smoothProgressRef.current;
      smoothProgressRef.current += diff * Math.min(1, dt * 8.5);
      const p = smoothProgressRef.current;

      if (Math.abs(diff) > 0.002) {
        setUiProgress(p);
      }

      const horizonY = Math.round(height * 0.635);
      const groundH = height - horizonY;

      const sky = sampleSky(p);
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, `rgb(${sky.top[0]}, ${sky.top[1]}, ${sky.top[2]})`);
      skyGrad.addColorStop(0.55, `rgb(${sky.mid[0]}, ${sky.mid[1]}, ${sky.mid[2]})`);
      skyGrad.addColorStop(1, `rgb(${sky.bot[0]}, ${sky.bot[1]}, ${sky.bot[2]})`);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, horizonY + 1);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, horizonY);
      ctx.clip();

      const starOpacity = Math.max(0, (p - 0.62) / 0.34);
      if (starOpacity > 0.01) {
        for (let i = 0; i < sceneData.stars.length; i++) {
          const st = sceneData.stars[i];
          const twinkle = 0.65 + 0.35 * Math.sin(tSec * 1.4 + st.phase);
          ctx.fillStyle = `rgba(235, 244, 255, ${
            starOpacity * st.alpha * twinkle
          })`;
          ctx.beginPath();
          ctx.arc(st.x * width, st.y * horizonY, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const orbX = width * (0.14 + 0.72 * p);
      const arcPhase = p / 0.94;
      const archElevation = Math.sin(Math.min(1.12, arcPhase) * Math.PI);
      const orbY = horizonY * (0.87 - archElevation * 0.60);
      const orbR = Math.min(width, height) * 0.095;

      const moonBlend = Math.min(1, Math.max(0, (p - 0.60) / 0.22));
      const orbCore = lerpRgb([255, 224, 136], [238, 245, 255], moonBlend);
      const orbGlow = lerpRgb([255, 205, 118], [186, 212, 255], moonBlend);

      const haloR = orbR * (2.2 + moonBlend * 0.5);
      const orbHalo = ctx.createRadialGradient(
        orbX,
        orbY,
        orbR * 0.45,
        orbX,
        orbY,
        haloR
      );
      orbHalo.addColorStop(
        0,
        `rgba(${orbGlow[0]}, ${orbGlow[1]}, ${orbGlow[2]}, ${
          0.34 - moonBlend * 0.08
        })`
      );
      orbHalo.addColorStop(
        0.55,
        `rgba(${orbGlow[0]}, ${orbGlow[1]}, ${orbGlow[2]}, 0.10)`
      );
      orbHalo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = orbHalo;
      ctx.beginPath();
      ctx.arc(orbX, orbY, haloR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgb(${orbCore[0]}, ${orbCore[1]}, ${orbCore[2]})`;
      ctx.beginPath();
      ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
      ctx.fill();

      const moteIntensity = glowBoostRef.current
        ? 0.22 + 0.78 * Math.max(0, (p - 0.25) / 0.75)
        : Math.max(0, (p - 0.48) / 0.52);

      if (moteIntensity > 0.02) {
        for (let i = 0; i < sceneData.motes.length; i++) {
          const m = sceneData.motes[i];
          const progressY = (m.yBase - tSec * m.speed) % 1;
          const wrappedY = progressY < 0 ? progressY + 1 : progressY;
          const mx =
            m.x * width + Math.sin(tSec * 0.7 + m.phase) * m.drift;
          const my = wrappedY * horizonY;
          const edgeFade = Math.sin(wrappedY * Math.PI);
          const alpha = moteIntensity * edgeFade * 0.55;
          if (alpha < 0.015) continue;

          const [mr, mg, mb] = GLOW_PALETTE[m.colorIdx];
          const mGrad = ctx.createRadialGradient(mx, my, 0, mx, my, m.r * 2.2);
          mGrad.addColorStop(0, `rgba(${mr}, ${mg}, ${mb}, ${alpha})`);
          mGrad.addColorStop(0.45, `rgba(${mr}, ${mg}, ${mb}, ${alpha * 0.35})`);
          mGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = mGrad;
          ctx.beginPath();
          ctx.arc(mx, my, m.r * 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${Math.min(255, mr + 80)}, ${Math.min(
            255,
            mg + 80
          )}, ${Math.min(255, mb + 80)}, ${alpha * 1.15})`;
          ctx.beginPath();
          ctx.arc(mx, my, Math.max(1.2, m.r * 0.28), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      const nightFactor = Math.min(1, Math.max(0, (p - 0.36) / 0.58));
      const baseStoneRgb = lerpRgb([58, 63, 66], [11, 16, 20], nightFactor);
      const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      groundGrad.addColorStop(
        0,
        `rgb(${baseStoneRgb[0]}, ${baseStoneRgb[1]}, ${baseStoneRgb[2]})`
      );
      groundGrad.addColorStop(
        1,
        `rgb(${Math.max(4, baseStoneRgb[0] - 10)}, ${Math.max(
          6,
          baseStoneRgb[1] - 10
        )}, ${Math.max(8, baseStoneRgb[2] - 8)})`
      );
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, horizonY, width, groundH);

      const seamGrad = ctx.createLinearGradient(0, horizonY, 0, horizonY + 18);
      seamGrad.addColorStop(0, 'rgba(0,0,0,0.32)');
      seamGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = seamGrad;
      ctx.fillRect(0, horizonY, width, 18);

      const naturalGlow = Math.pow(
        Math.min(1, Math.max(0, (p - 0.16) / 0.78)),
        1.25
      );
      const effectiveGlow = glowBoostRef.current
        ? Math.max(0.28, naturalGlow)
        : naturalGlow;

      const dosageThreshold = dosageGramsRef.current / 1000; // 15 g/kg = 1.5%, 30 g/kg MAX = 3.0%

      for (let i = 0; i < sceneData.ground.length; i++) {
        const g = sceneData.ground[i];
        const gx = g.x * width;
        const gy = horizonY + g.y * groundH;
        const isPhosphor = g.phosphorRoll < dosageThreshold;

        if (isPhosphor && nightFactor < 0.65) {
          const dayAlpha = lerp(0.82, 0.12, nightFactor / 0.65);
          ctx.fillStyle = `rgba(218, 224, 212, ${dayAlpha})`;
          ctx.beginPath();
          ctx.arc(gx, gy, g.r * 0.9, 0, Math.PI * 2);
          ctx.fill();
        } else if (g.isQuartz && !isPhosphor) {
          const qAlpha = lerp(0.32, 0.06, nightFactor);
          ctx.fillStyle = `rgba(206, 212, 214, ${qAlpha * (0.4 + g.shade * 0.6)})`;
          ctx.beginPath();
          ctx.arc(gx, gy, g.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        } else if (!isPhosphor) {
          const v = Math.round(
            lerp(40, 13, nightFactor) + g.shade * lerp(44, 20, nightFactor)
          );
          ctx.fillStyle = `rgb(${v}, ${v + 2}, ${v + 4})`;
          ctx.beginPath();
          ctx.arc(gx, gy, g.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < sceneData.ground.length; i++) {
        const g = sceneData.ground[i];
        if (g.phosphorRoll >= dosageThreshold) continue;

        const activeFraction = 0.22 + effectiveGlow * 0.78;
        if (g.wakeThreshold > activeFraction) continue;

        const gx = g.x * width;
        const gy = horizonY + g.y * groundH;
        const [gr, gg, gb] = GLOW_PALETTE[g.colorIdx];
        const breathe = 0.88 + 0.12 * Math.sin(tSec * 1.35 + g.phase);
        const strength = (0.35 + 0.65 * effectiveGlow) * breathe;
        const haloR = g.r * g.haloMult * (0.75 + 0.3 * effectiveGlow);

        const halo = ctx.createRadialGradient(gx, gy, 0, gx, gy, haloR);
        halo.addColorStop(0, `rgba(${gr}, ${gg}, ${gb}, ${0.55 * strength})`);
        halo.addColorStop(0.45, `rgba(${gr}, ${gg}, ${gb}, ${0.18 * strength})`);
        halo.addColorStop(0.84, `rgba(${gr}, ${gg}, ${gb}, ${0.04 * strength})`);
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(gx, gy, haloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${Math.min(255, gr + 80)}, ${Math.min(
          255,
          gg + 80
        )}, ${Math.min(255, gb + 80)}, ${0.96 * strength})`;
        ctx.beginPath();
        ctx.arc(gx, gy, Math.max(0.85, g.r * 0.56), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [sceneData]);

  const activeIndex = getPhaseIndex(uiProgress);
  const activePhase = phases[activeIndex];
  const isDarkSky = uiProgress >= 0.60;

  return (
    <div className="mb-14">
      <section
        ref={runwayRef}
        aria-label={
          isEt
            ? 'Sunlight to Starlight — päevast hämarusse ja öösse'
            : 'Sunlight to Starlight — from daylight to dusk and midnight'
        }
        className="relative h-[260vh] sm:h-[290vh]"
      >
        <div className="sticky top-[74px] sm:top-[82px] h-[calc(100svh-88px)] min-h-[520px] max-h-[780px] rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 shadow-xl">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block"
            aria-hidden="true"
          />

          <div className="relative z-10 h-full flex flex-col justify-between pointer-events-none">
            <div className="relative h-[63.5%] px-5 sm:px-9 pt-6 sm:pt-9 pb-4 sm:pb-5 flex flex-col justify-between">
              {/* Protective AAA scrim guaranteeing >= 7:1 across all sky keyframes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[72%] transition-colors duration-500"
                style={{
                  background: isDarkSky
                    ? 'linear-gradient(180deg, rgba(4,7,18,0.88) 0%, rgba(4,7,18,0.68) 65%, rgba(4,7,18,0) 100%)'
                    : 'linear-gradient(180deg, rgba(244,244,240,0.92) 0%, rgba(244,244,240,0.78) 65%, rgba(244,244,240,0) 100%)',
                }}
              />
              <div className="relative z-10">
                <div
                  className={`flex items-center justify-between gap-4 text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-500 ${
                    isDarkSky ? 'text-[#E6ECF4]' : 'text-[#101820]'
                  }`}
                >
                  <span>
                    {isEt
                      ? 'Sunlight to Starlight · Simulatsioon'
                      : 'Sunlight to Starlight · Simulation'}
                  </span>
                  <span className="font-mono-spec font-semibold tracking-[0.18em]">
                    {activePhase.upperLabel}
                  </span>
                </div>

                <h2
                  className={`mt-3 sm:mt-4 text-xl sm:text-3xl font-light leading-[1.18] transition-colors duration-500 text-balance ${
                    isDarkSky ? 'text-[#F4F4F0]' : 'text-[#050505]'
                  }`}
                >
                  {activePhase.headline}
                </h2>

                <p
                  className={`mt-2.5 sm:mt-3 text-sm sm:text-base max-w-xl leading-relaxed transition-colors duration-500 ${
                    isDarkSky ? 'text-[#E2E8F0]' : 'text-[#1C2126]'
                  }`}
                >
                  {activePhase.subtitle}
                </p>

                {/* Single quiet material observation guiding the eye */}
                <p
                  className={`mt-3 text-xs sm:text-[13px] font-semibold max-w-xl transition-colors duration-500 ${
                    isDarkSky ? 'text-[#38F2FF]' : 'text-[#00515C]'
                  }`}
                >
                  {isEt ? 'Tähelepanek: ' : 'Observation: '}
                  {activePhase.observation}
                </p>
              </div>

              <div className="relative z-10 pointer-events-auto grid grid-cols-4 gap-2 sm:gap-3">
                {phases.map((phase, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => scrollToPhase(phase.targetProgress)}
                      className={`group text-left min-h-[44px] rounded-xl px-2.5 py-2 sm:px-4 sm:py-2.5 backdrop-blur-md border transition-all duration-300 cursor-pointer ${
                        isActive
                          ? phase.id === 'midnight'
                            ? 'bg-[#0B1014]/95 border-[#3BFF8C] text-[#F4F4F0] shadow-lg'
                            : phase.id === 'twilight'
                            ? 'bg-[#101820]/95 border-white/50 text-[#F4F4F0] shadow-lg'
                            : 'bg-[#FFFFFF]/95 border-[#050505] text-[#050505] shadow-md'
                          : isDarkSky
                          ? 'bg-[#0B1014]/82 border-white/30 text-[#E6ECF4] hover:bg-[#0B1014]/95'
                          : 'bg-[#FFFFFF]/88 border-[#101820]/30 text-[#101820] hover:bg-white'
                      }`}
                    >
                      <div
                        className={`font-mono-spec text-[10px] sm:text-[11px] leading-none font-semibold ${
                          isActive && phase.id === 'midnight'
                            ? 'text-[#3BFF8C]'
                            : ''
                        }`}
                      >
                        {phase.num}
                      </div>
                      <div
                        className={`mt-1 text-[11px] sm:text-xs font-semibold truncate ${
                          isActive && phase.id === 'midnight'
                            ? 'text-[#3BFF8C]'
                            : ''
                        }`}
                      >
                        {phase.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-[36.5%] px-5 sm:px-9 pb-5 sm:pb-6 flex items-end justify-between gap-4">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/25 text-[11px] font-mono-spec text-[#F4F4F0]">
                <ChevronDown
                  className="w-3.5 h-3.5 text-[#38F2FF]"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">
                  {uiProgress < 0.92
                    ? isEt
                      ? 'Keri alla · Päevast öösse'
                      : 'Scroll down · Day to night'
                    : isEt
                    ? 'Öövaade · 0 W helendus'
                    : 'Night view · 0 W glow'}
                </span>
                <span className="hidden sm:inline text-[#D5DCE6]">
                  {Math.round(uiProgress * 100)}%
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-2.5">
                <div
                  className="inline-flex items-center p-1 rounded-xl bg-black/80 backdrop-blur-md border border-white/25"
                  role="group"
                  aria-label={isEt ? 'Helendusterade suhe' : 'Glowsand ratio'}
                >
                  <button
                    type="button"
                    aria-pressed={dosageGrams === 15}
                    onClick={() => setDosageGrams(15)}
                    className={`px-2.5 min-h-[34px] rounded-lg font-mono-spec text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                      dosageGrams === 15
                        ? 'bg-[#38F2FF] text-[#050505] font-semibold'
                        : 'text-[#E6ECF4] hover:text-white'
                    }`}
                  >
                    15 g/kg
                  </button>
                  <button
                    type="button"
                    aria-pressed={dosageGrams === 30}
                    onClick={() => setDosageGrams(30)}
                    className={`px-2.5 min-h-[34px] rounded-lg font-mono-spec text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                      dosageGrams === 30
                        ? 'bg-[#38F2FF] text-[#050505] font-semibold'
                        : 'text-[#E6ECF4] hover:text-white'
                    }`}
                  >
                    30 g/kg MAX
                  </button>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={glowBoost}
                  aria-label={
                    isEt
                      ? 'Lülita kivipinna ööhelenduse eelvaade'
                      : 'Toggle nocturnal stone glow preview'
                  }
                  onClick={() => setGlowBoost((prev) => !prev)}
                  className="relative inline-flex h-11 w-[72px] items-center rounded-full border-2 transition-colors cursor-pointer shrink-0 shadow-lg"
                  style={{
                    borderColor: glowBoost ? '#38F2FF' : 'rgba(255,255,255,0.65)',
                    backgroundColor: glowBoost ? '#38F2FF' : 'rgba(11,16,20,0.88)',
                  }}
                >
                  <span
                    className={`inline-block h-7 w-7 rounded-full transition-transform duration-300 ${
                      glowBoost
                        ? 'translate-x-9 bg-[#050505]'
                        : 'translate-x-1.5 bg-[#F4F4F0]'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* End-of-journey actions when rendered in public website flow */}
      {(onExploreMaterials || onOpenLab) && (
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-black/15 dark:border-white/20">
          <p className="text-sm text-[#2B2E31] dark:text-[#C8D0DA] max-w-xl">
            {isEt
              ? 'Ülaltoodud vaade illustreerib valguse muutumist ööpäeva jooksul. Materjali tegelikku kivipinda näed päris fotodel poes ja näidiskomplektis.'
              : 'This view illustrates the daylight-to-night transition schematically. Inspect real mineral surfaces in our shop photographs and Material Sample Kit.'}
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onExploreMaterials && (
              <button
                type="button"
                onClick={onExploreMaterials}
                className="px-5 min-h-[44px] rounded-lg text-sm font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
              >
                {isEt ? 'Vaata materjale' : 'Explore Materials'}
              </button>
            )}
            {onOpenLab && (
              <button
                type="button"
                onClick={onOpenLab}
                className="px-5 min-h-[44px] rounded-lg text-sm font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer whitespace-nowrap"
              >
                {isEt ? 'Katseta Labis' : 'Explore in Lab'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
