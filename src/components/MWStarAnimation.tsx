import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  Download,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  GROUP6_GLO_PATHS,
  GROUP6_ILLION_PATHS,
  GROUP6_M_PATH,
  GROUP6_STAR_PATH,
  GROUP6_W_PATH,
  MWStarSwatchIcon,
  OPEN_HEX_M_PATH,
  OPEN_HEX_STAR_PATH,
  OPEN_HEX_W_PATH,
  PURE_MW_GLO_PATHS,
  PURE_MW_ILLION_PATHS,
  REFINED_GLOW_GLYPHS,
  REFINED_MILLION_GLYPHS,
  STANDALONE_M_PATH,
  STANDALONE_W_PATH,
} from './GeometricTypography';
import {
  getGlowHex,
  getLogoInkHex,
  getNightSurfaceHex,
  GLOW_ACCENTS,
  GlowAccent,
  LOGO_INK_TONES,
  LogoInkTone,
  NIGHT_SURFACES,
  NightSurface,
} from './MillionGlowLogos';
import { ResilientImage } from './MockupShowcase';

export type AnimationBackdrop = 'twilight' | 'night' | 'day' | 'mono' | 'plaster';
export type AnimationVariant =
  | 'open-hex-wordmark'
  | 'mw-glow'
  | 'pure-mw-glow'
  | 'day-star-to-mw';

type PlaybackSpeed = 0.75 | 1 | 1.25;

const ANIMATION_VARIANTS: {
  id: AnimationVariant;
  code: string;
  label: string;
  desc: string;
}[] = [
  {
    id: 'open-hex-wordmark',
    code: '01',
    label: 'Open Hex + MILLION GLOW',
    desc: 'Üleval lukustuv helesinine M ja W tähekujund ning all valge MILLION GLOW sõnamärk',
  },
  {
    id: 'mw-glow',
    code: '02',
    label: 'Astmeline GLO [★] ILLION',
    desc: 'GLO alt ja ILLION ülevalt tulevad kokku ning M ja W muutuvad helesiniseks',
  },
  {
    id: 'pure-mw-glow',
    code: '03',
    label: 'Puhas M + W',
    desc: 'Teravad 52×54 M ja W vektorid tulevad kokku ja värvuvad öösel helesiniseks',
  },
  {
    id: 'day-star-to-mw',
    code: '04',
    label: 'Päev (monokroom) → Öö M & W',
    desc: 'Päeval on logo puhtalt mustvalge avatud tähega, öösel värvuvad M ja W aktsenttooni',
  },
];

interface MWStarAnimationProps {
  glowAccent: GlowAccent;
  onChangeGlowAccent: (accent: GlowAccent) => void;
  nightSurface?: NightSurface;
  onChangeNightSurface?: (surface: NightSurface) => void;
  logoInk?: LogoInkTone;
  onChangeLogoInk?: (tone: LogoInkTone) => void;
}

// Open Hex + MILLION GLOW stacked composition anchored inside 680x340
// Emblem: 320x178 coords -> translate(124.64, 15.48) scale(1.36) -> centered in 680 at scale 1.48
const STACKED_OFFSET_X = 103.2;
const STACKED_OFFSET_Y = 20;
const STACKED_SCALE = 1.48;
const STACKED_SLIDE_LOCAL = 24;

// Group_6 (223x64) anchored inside 680x340 at scale 2.35
const STAGE_OFFSET_X = 78;
const STAGE_OFFSET_Y = 69;
const STAGE_SCALE = 2.35;
const SLIDE_OFFSET_LOCAL = 25;

// Pure M+W (253x41) anchored inside 680x340 at scale 2.0
const PURE_OFFSET_X = 87;
const PURE_OFFSET_Y = 104;
const PURE_SCALE = 2.0;
const PURE_SLIDE_LOCAL = 22;

// Exact M-W optical lock-seam centers in 680x340 stage coordinates
const SEAM_COORDS: Record<
  AnimationVariant,
  { x: number; y: number; width: number }
> = {
  'open-hex-wordmark': { x: 340, y: 107.32, width: 170 },
  'mw-glow': { x: 294.2, y: 144.2, width: 190 },
  'pure-mw-glow': { x: 340, y: 145, width: 220 },
  'day-star-to-mw': { x: 294.2, y: 144.2, width: 190 },
};

// 5-act cinema timeline (base 1x milliseconds)
const TOTAL_BASE_MS = 4000;
const LOOP_HOLD_BASE_MS = 6400;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// Exact cubic-bezier solver for studio easing curves
function cubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  t: number
): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  let u = t;
  for (let i = 0; i < 6; i++) {
    const x = ((ax * u + bx) * u + cx) * u - t;
    const dx = (3 * ax * u + 2 * bx) * u + cx;
    if (Math.abs(x) < 1e-5 || Math.abs(dx) < 1e-6) break;
    u = clamp(u - x / dx, 0, 1);
  }
  return ((ay * u + by) * u + cy) * u;
}

const easeCinema = (t: number) => cubicBezier(0.16, 1, 0.3, 1, t);
const easeSmooth = (t: number) => cubicBezier(0.22, 1, 0.36, 1, t);
const easeInOut = (t: number) => cubicBezier(0.4, 0, 0.2, 1, t);

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function lerpHex(fromHex: string, toHex: string, t: number): string {
  const p = clamp(t, 0, 1);
  if (p <= 0) return fromHex;
  if (p >= 1) return toHex;
  const [r1, g1, b1] = parseHex(fromHex);
  const [r2, g2, b2] = parseHex(toHex);
  const r = Math.round(lerp(r1, r2, p));
  const g = Math.round(lerp(g1, g2, p));
  const b = Math.round(lerp(b1, b2, p));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function buildStandaloneAnimatedSvg(
  glowHex: string,
  mode: AnimationBackdrop,
  variant: AnimationVariant,
  glowIntensity: number,
  nightBgHex = '#050505',
  logoInkHex = '#050505'
): string {
  const isDayOnly = mode === 'day';
  const isMonoOnly = mode === 'mono';
  const isNightStatic = mode === 'night' || mode === 'plaster';
  const isPureVariant = variant === 'pure-mw-glow';
  const isStackedVariant = variant === 'open-hex-wordmark';
  const clampedGlow = Math.max(0, Math.min(100, glowIntensity));
  const glowRatio = clampedGlow / 100;
  const hasGlow = !isMonoOnly && clampedGlow > 0;
  const outerBlur = (glowRatio * 8.5).toFixed(2);
  const innerBlur = (glowRatio * 2.4).toFixed(2);
  const haloTargetOpacityNum = glowRatio * 0.95;
  const haloTargetOpacity = haloTargetOpacityNum.toFixed(2);
  const haloMinOpacity = (haloTargetOpacityNum * 0.68).toFixed(2);

  const seam = SEAM_COORDS[variant];
  const seamHalf = seam.width / 2;

  const startBg = isNightStatic
    ? nightBgHex
    : isMonoOnly
    ? '#FFFFFF'
    : '#F3F2EE';
  const endBg = isMonoOnly ? '#FFFFFF' : isDayOnly ? '#F3F2EE' : nightBgHex;

  const startInk = isNightStatic ? '#F4F4F0' : logoInkHex;
  const endInk = isMonoOnly || isDayOnly ? logoInkHex : '#F4F4F0';

  const startHexInk = isMonoOnly
    ? logoInkHex
    : mode === 'night'
    ? '#F4F4F0'
    : isNightStatic
    ? '#1C242E'
    : logoInkHex;
  const endHexInk = isMonoOnly || isDayOnly ? logoInkHex : glowHex;

  const taglineEndColor = isMonoOnly || isDayOnly ? logoInkHex : glowHex;

  const seamLineColor = isMonoOnly || isDayOnly ? logoInkHex : glowHex;

  const usesCenterStarInDay = false;
  const showsDayStarToNightFlip = false;

  const stageTransform = isStackedVariant
    ? `translate(${STACKED_OFFSET_X}, ${STACKED_OFFSET_Y}) scale(${STACKED_SCALE})`
    : isPureVariant
    ? `translate(${PURE_OFFSET_X}, ${PURE_OFFSET_Y}) scale(${PURE_SCALE})`
    : `translate(${STAGE_OFFSET_X}, ${STAGE_OFFSET_Y}) scale(${STAGE_SCALE})`;

  const slideDist = isStackedVariant
    ? STACKED_SLIDE_LOCAL
    : isPureVariant
    ? PURE_SLIDE_LOCAL
    : SLIDE_OFFSET_LOCAL;

  const dayStarCss = usesCenterStarInDay
    ? `.star-glow { opacity: 0; animation: starIgnite 1.15s 1.75s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      ${
        hasGlow
          ? `.star-glow-halo { opacity: 0; animation: haloIgnite 1.15s 1.75s cubic-bezier(0.22, 1, 0.36, 1) forwards, haloBreath 3.6s 2.9s ease-in-out infinite; }`
          : `.star-glow-halo { opacity: 0; }`
      }`
    : showsDayStarToNightFlip
    ? `.star-glow { opacity: 0; animation: starExchange 2.2s 0.4s ease-in-out forwards; }
      .star-glow-halo { opacity: 0; }`
    : `.star-glow, .star-glow-halo { opacity: 0; }`;

  const shapeGlowCss =
    hasGlow && !isDayOnly
      ? `.mw-glow-halo { opacity: 0; animation: haloIgnite 1.15s 1.75s cubic-bezier(0.22, 1, 0.36, 1) forwards, haloBreath 3.6s 2.9s ease-in-out infinite; }`
      : `.mw-glow-halo { opacity: 0; }`;

  const starFilterAttr = hasGlow ? ' filter="url(#mw-star-glow)"' : '';
  const haloFilterAttr = hasGlow ? ' filter="url(#mw-star-glow)"' : '';

  let bodySvg = '';
  if (isStackedVariant) {
    const millionPaths = REFINED_MILLION_GLYPHS.map((g) =>
      g.transform
        ? `<path d="${g.d}" transform="${g.transform}" />`
        : `<path d="${g.d}" />`
    ).join('\n          ');
    const glowPaths = REFINED_GLOW_GLYPHS.map((g) =>
      g.transform
        ? `<path d="${g.d}" transform="${g.transform}" />`
        : `<path d="${g.d}" />`
    ).join('\n          ');
    bodySvg = `
    ${
      usesCenterStarInDay || showsDayStarToNightFlip
        ? `<g transform="translate(124.64, 15.48) scale(1.36)">${
            hasGlow
              ? `<path class="star-glow-halo" d="${OPEN_HEX_STAR_PATH}" fill="${glowHex}"${starFilterAttr} />`
              : ''
          }<path class="star-glow" d="${OPEN_HEX_STAR_PATH}" fill="${glowHex}" /></g>`
        : ''
    }
    <g class="million-group">
      <g transform="translate(124.64, 15.48) scale(1.36)">
        <path class="mw-glow-halo" d="${OPEN_HEX_M_PATH}" fill="${glowHex}"${haloFilterAttr} />
        <path class="hex-fill" d="${OPEN_HEX_M_PATH}" fill="${startHexInk}" />
      </g>
      <g class="ink-fill" transform="translate(32.65, 124) scale(0.90)" fill="${startInk}">
        ${millionPaths}
      </g>
    </g>
    <g class="glow-group">
      <g transform="translate(124.64, 15.48) scale(1.36)">
        <path class="mw-glow-halo" d="${OPEN_HEX_W_PATH}" fill="${glowHex}"${haloFilterAttr} />
        <path class="hex-fill" d="${OPEN_HEX_W_PATH}" fill="${startHexInk}" />
      </g>
      <g class="ink-fill" transform="translate(32.65, 124) scale(0.90)" fill="${startInk}">
        ${glowPaths}
      </g>
    </g>`;
  } else if (isPureVariant) {
    const illionPaths = PURE_MW_ILLION_PATHS.map((d) => `<path d="${d}" />`).join(
      '\n        '
    );
    const gloPaths = PURE_MW_GLO_PATHS.map((d) => `<path d="${d}" />`).join(
      '\n        '
    );
    bodySvg = `
    <g class="million-group">
      <path class="mw-glow-halo" d="${STANDALONE_M_PATH}" transform="translate(0, 5.92) scale(0.54)" fill="${glowHex}"${haloFilterAttr} />
      <path class="hex-fill" d="${STANDALONE_M_PATH}" transform="translate(0, 5.92) scale(0.54)" fill="${startHexInk}" />
      <g class="ink-fill" transform="translate(-22.5, 0)" fill="${startInk}">
        ${illionPaths}
      </g>
    </g>
    <g class="glow-group">
      <g class="ink-fill" transform="translate(-23.5, 0)" fill="${startInk}">
        ${gloPaths}
      </g>
      <path class="mw-glow-halo" d="${STANDALONE_W_PATH}" transform="translate(225, 5.92) scale(0.54)" fill="${glowHex}"${haloFilterAttr} />
      <path class="hex-fill" d="${STANDALONE_W_PATH}" transform="translate(225, 5.92) scale(0.54)" fill="${startHexInk}" />
    </g>`;
  } else {
    const illionPaths = GROUP6_ILLION_PATHS.map((d) => `<path d="${d}" />`).join(
      '\n        '
    );
    const gloPaths = GROUP6_GLO_PATHS.map((d) => `<path d="${d}" />`).join(
      '\n        '
    );
    bodySvg = `
    ${
      usesCenterStarInDay || showsDayStarToNightFlip
        ? `${
            hasGlow
              ? `<path class="star-glow-halo" d="${GROUP6_STAR_PATH}" fill="${glowHex}"${starFilterAttr} />`
              : ''
          }<path class="star-glow" d="${GROUP6_STAR_PATH}" fill="${glowHex}" />`
        : ''
    }
    <g class="million-group">
      <path class="mw-glow-halo" d="${GROUP6_M_PATH}" fill="${glowHex}"${haloFilterAttr} />
      <path class="hex-fill" d="${GROUP6_M_PATH}" fill="${startHexInk}" />
      <g class="ink-fill" fill="${startInk}">
        ${illionPaths}
      </g>
    </g>
    <g class="glow-group">
      <g class="ink-fill" fill="${startInk}">
        ${gloPaths}
      </g>
      <path class="mw-glow-halo" d="${GROUP6_W_PATH}" fill="${glowHex}"${haloFilterAttr} />
      <path class="hex-fill" d="${GROUP6_W_PATH}" fill="${startHexInk}" />
    </g>`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 340" width="1360" height="680" role="img" aria-label="Million Glow filmilik animatsioon (${variant})">
  <defs>
    ${
      hasGlow
        ? `<filter id="mw-star-glow" x="-120%" y="-120%" width="340%" height="340%">
      <feGaussianBlur stdDeviation="${outerBlur}" result="outerGlow" />
      <feGaussianBlur stdDeviation="${innerBlur}" result="innerGlow" />
      <feMerge>
        <feMergeNode in="outerGlow" />
        <feMergeNode in="innerGlow" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>`
        : ''
    }
    <linearGradient id="mw-seam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${seamLineColor}" stop-opacity="0" />
      <stop offset="50%" stop-color="${seamLineColor}" stop-opacity="1" />
      <stop offset="100%" stop-color="${seamLineColor}" stop-opacity="0" />
    </linearGradient>
    <style>
      .bg { animation: bgShift 2.95s ease-in-out forwards; }
      .camera-rig { transform-origin: 340px 160px; animation: cameraPull 2.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      .ink-fill { animation: inkShift 2.95s ease-in-out forwards; }
      .hex-fill { animation: hexShift 2.95s ease-in-out forwards; }
      .million-group { opacity: 0; animation: millionFromTop 1.4s 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      .glow-group { opacity: 0; animation: glowFromBottom 1.4s 0.34s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      .seam-beam { transform-origin: ${seam.x}px ${seam.y}px; opacity: 0; animation: seamPulse 2.4s 0.12s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      ${dayStarCss}
      ${shapeGlowCss}
      .tagline { opacity: 0; animation: taglineReveal 1.4s 2.38s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      .tagline-text { animation: taglineTrack 1.4s 2.38s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      @keyframes cameraPull {
        0% { transform: scale(1.068); }
        100% { transform: scale(1); }
      }
      @keyframes bgShift {
        0%, 56% { fill: ${startBg}; }
        100% { fill: ${endBg}; }
      }
      @keyframes inkShift {
        0%, 56% { fill: ${startInk}; }
        100% { fill: ${endInk}; }
      }
      @keyframes hexShift {
        0%, 56% { fill: ${startHexInk}; }
        100% { fill: ${endHexInk}; }
      }
      @keyframes millionFromTop {
        0% { opacity: 0; transform: translate(0px, -${slideDist}px); }
        100% { opacity: 1; transform: translate(0px, 0px); }
      }
      @keyframes glowFromBottom {
        0% { opacity: 0; transform: translate(0px, ${slideDist}px); }
        100% { opacity: 1; transform: translate(0px, 0px); }
      }
      @keyframes seamPulse {
        0% { opacity: 0; transform: scaleX(0.12); }
        25% { opacity: 0.38; transform: scaleX(0.95); }
        68% { opacity: 0.9; transform: scaleX(1.16); }
        100% { opacity: 0; transform: scaleX(0.25); }
      }
      @keyframes starIgnite {
        0% { opacity: 0; }
        100% { opacity: 1; }
      }
      @keyframes starExchange {
        0% { opacity: 0; }
        25%, 55% { opacity: 1; }
        100% { opacity: 0; }
      }
      @keyframes haloIgnite {
        0% { opacity: 0; }
        100% { opacity: ${haloTargetOpacity}; }
      }
      @keyframes haloBreath {
        0%, 100% { opacity: ${haloTargetOpacity}; }
        50% { opacity: ${haloMinOpacity}; }
      }
      @keyframes taglineReveal {
        0% { opacity: 0; transform: translate(0px, 7px); }
        100% { opacity: 1; transform: translate(0px, 0px); }
      }
      @keyframes taglineTrack {
        0% { letter-spacing: 11px; }
        100% { letter-spacing: 6.5px; }
      }
    </style>
  </defs>
  <rect class="bg" width="680" height="340" fill="${startBg}" />
  <g class="camera-rig">
    <line class="seam-beam" x1="${seam.x - seamHalf}" y1="${seam.y}" x2="${seam.x + seamHalf}" y2="${seam.y}" stroke="url(#mw-seam-grad)" stroke-width="1.25" />
    <g transform="${stageTransform}">
      ${bodySvg}
    </g>
    <g class="tagline">
      <text class="tagline-text" x="340" y="290" text-anchor="middle" fill="${taglineEndColor}" font-family="Montserrat, Arial, sans-serif" font-size="14.5" font-weight="700" letter-spacing="6.5">AWAKE THE NIGHT</text>
    </g>
  </g>
</svg>`;
}

export const MWStarAnimation: React.FC<MWStarAnimationProps> = ({
  glowAccent,
  onChangeGlowAccent,
  nightSurface,
  onChangeNightSurface,
  logoInk,
  onChangeLogoInk,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [animVariant, setAnimVariant] =
    useState<AnimationVariant>('open-hex-wordmark');
  const [backdrop, setBackdrop] = useState<AnimationBackdrop>('twilight');
  const [localNightSurface, setLocalNightSurface] =
    useState<NightSurface>('black');
  const [localLogoInk, setLocalLogoInk] = useState<LogoInkTone>('black');
  const [glowIntensity, setGlowIntensity] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<PlaybackSpeed>(1);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [autoLoop, setAutoLoop] = useState<boolean>(false);
  const [cycleKey, setCycleKey] = useState<number>(0);
  // Base timeline time in 1x milliseconds (0 .. TOTAL_BASE_MS or LOOP_HOLD_BASE_MS)
  const [baseTimeMs, setBaseTimeMs] = useState<number>(0);
  // Continuous ambient clock for subtle stone/facet glow pulse in animation stage only
  const [pulseClockMs, setPulseClockMs] = useState<number>(0);

  const baseTimeRef = useRef<number>(0);
  const pulseClockRef = useRef<number>(0);

  const activeVariantMeta =
    ANIMATION_VARIANTS.find((v) => v.id === animVariant) ?? ANIMATION_VARIANTS[0];

  const hasCustomGlow = backdrop !== 'mono' && glowIntensity > 0;
  const needsAmbientPulse =
    !prefersReducedMotion && (hasCustomGlow || backdrop === 'plaster');

  // Reset timeline on variant/backdrop/replay change
  useEffect(() => {
    baseTimeRef.current = 0;
    setBaseTimeMs(0);
    setIsPaused(false);
  }, [cycleKey, backdrop, animVariant]);

  // 60fps requestAnimationFrame timeline + ambient pulse driver
  useEffect(() => {
    if (isPaused) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const rawDt = Math.min(now - lastTs, 60);
      const dt = rawDt * playbackSpeed;
      lastTs = now;
      const next = baseTimeRef.current + dt;

      if (autoLoop && next >= LOOP_HOLD_BASE_MS) {
        baseTimeRef.current = 0;
        setBaseTimeMs(0);
        setCycleKey((k) => k + 1);
        return;
      }

      const capped = autoLoop ? next : Math.min(next, TOTAL_BASE_MS);
      if (capped !== baseTimeRef.current) {
        baseTimeRef.current = capped;
        setBaseTimeMs(capped);
      }

      if (needsAmbientPulse) {
        pulseClockRef.current += rawDt;
        setPulseClockMs(pulseClockRef.current);
      }

      if (autoLoop || capped < TOTAL_BASE_MS || needsAmbientPulse) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    isPaused,
    autoLoop,
    playbackSpeed,
    cycleKey,
    backdrop,
    animVariant,
    needsAmbientPulse,
  ]);

  const handleReplay = () => {
    baseTimeRef.current = 0;
    setBaseTimeMs(0);
    setIsPaused(false);
    setCycleKey((k) => k + 1);
  };

  const handleScrub = (pct: number) => {
    const target = clamp(pct, 0, 1) * TOTAL_BASE_MS;
    baseTimeRef.current = target;
    setBaseTimeMs(target);
  };

  const effectiveNightSurface = nightSurface ?? localNightSurface;
  const handleSelectNightSurface = (next: NightSurface) => {
    if (onChangeNightSurface) {
      onChangeNightSurface(next);
    } else {
      setLocalNightSurface(next);
    }
  };
  const effectiveLogoInk = logoInk ?? localLogoInk;
  const handleSelectLogoInk = (next: LogoInkTone) => {
    if (onChangeLogoInk) {
      onChangeLogoInk(next);
    } else {
      setLocalLogoInk(next);
    }
  };
  const nightBgHex = getNightSurfaceHex(effectiveNightSurface);
  const logoInkHex = getLogoInkHex(effectiveLogoInk);
  const glowHex = getGlowHex(glowAccent, 'night');

  const handleDownloadAnimatedSvg = () => {
    const svgContent = buildStandaloneAnimatedSvg(
      glowHex,
      backdrop,
      animVariant,
      glowIntensity,
      nightBgHex,
      logoInkHex
    );
    const blob = new Blob([svgContent], {
      type: 'image/svg+xml;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `million-glow-${animVariant}-${glowAccent}-${backdrop}-${effectiveNightSurface}-${effectiveLogoInk}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // --- Continuous 5-Act Cinema Kinematics ---
  const t = baseTimeMs;

  // Act I-III Camera rig pull-back (1.068 -> 1.0) + magnetic lock impact pulse
  const cameraP = easeCinema(clamp(t / 2800, 0, 1));
  const lockImpactWave =
    t >= 1580 && t <= 2060
      ? Math.sin(((t - 1580) / 480) * Math.PI) * 0.0065
      : 0;
  const cameraScale = prefersReducedMotion
    ? 1
    : lerp(1.068, 1.0, cameraP) + lockImpactWave;

  // Act I-II Horizon guide & precision lock beam at M-W seam
  const seamDrawP = easeCinema(clamp(t / 420, 0, 1));
  const seamFlashP =
    t >= 1520 && t <= 1860 ? Math.sin(((t - 1520) / 340) * Math.PI) : 0;
  const seamFadeOutP = easeInOut(clamp((t - 1860) / 680, 0, 1));
  const seamOpacity = prefersReducedMotion
    ? 0
    : t < 1520
    ? lerp(0, 0.36, seamDrawP)
    : lerp(0.36 + seamFlashP * (backdrop === 'mono' ? 0.15 : 0.56), 0, seamFadeOutP);
  const seamScaleX =
    t < 1520
      ? lerp(0.08, 0.94, seamDrawP)
      : lerp(0.94 + seamFlashP * 0.24, 0.25, seamFadeOutP);

  // Staggered M & W counter-drift arrival
  const topApproachP = easeCinema(clamp((t - 240) / 1400, 0, 1));
  const bottomApproachP = easeCinema(clamp((t - 340) / 1400, 0, 1));
  const topOpacity = clamp((t - 180) / 380, 0, 1);
  const bottomOpacity = clamp((t - 280) / 380, 0, 1);

  const stackedTopY = prefersReducedMotion
    ? 0
    : lerp(-STACKED_SLIDE_LOCAL, 0, topApproachP);
  const stackedBottomY = prefersReducedMotion
    ? 0
    : lerp(STACKED_SLIDE_LOCAL, 0, bottomApproachP);

  const stageTopY = prefersReducedMotion
    ? 0
    : lerp(-SLIDE_OFFSET_LOCAL, 0, topApproachP);
  const stageBottomY = prefersReducedMotion
    ? 0
    : lerp(SLIDE_OFFSET_LOCAL, 0, bottomApproachP);

  const pureTopY = prefersReducedMotion
    ? 0
    : lerp(-PURE_SLIDE_LOCAL, 0, topApproachP);
  const pureBottomY = prefersReducedMotion
    ? 0
    : lerp(PURE_SLIDE_LOCAL, 0, bottomApproachP);

  // Act IV Night transition & accent ignition (1700ms .. 2950ms)
  const colorShiftP = easeInOut(clamp((t - 1700) / 1250, 0, 1));

  // Act V Title-card tracking reveal (2380ms .. 3780ms)
  const titleP = easeSmooth(clamp((t - 2380) / 1400, 0, 1));
  const titleY = prefersReducedMotion ? 0 : lerp(7, 0, titleP);
  const titleLetterSpacing = prefersReducedMotion
    ? 6.5
    : lerp(11.0, 6.5, titleP);

  const isStackedVariant = animVariant === 'open-hex-wordmark';
  const isPureVariant = animVariant === 'pure-mw-glow';

  // Light/daylight backgrounds stay strictly monochrome with open negative-space star (no colored center star)
  const centerStarOpacity = 0;

  const isDarkPhase =
    backdrop === 'night' ||
    backdrop === 'plaster' ||
    (backdrop === 'twilight' && colorShiftP >= 0.48);

  const stageBg =
    backdrop === 'mono'
      ? '#FFFFFF'
      : backdrop === 'day'
      ? '#F3F2EE'
      : backdrop === 'night' || backdrop === 'plaster'
      ? nightBgHex
      : lerpHex('#F3F2EE', nightBgHex, colorShiftP);

  const wordInkColor =
    backdrop === 'mono' || backdrop === 'day'
      ? logoInkHex
      : backdrop === 'night' || backdrop === 'plaster'
      ? '#F4F4F0'
      : lerpHex(logoInkHex, '#F4F4F0', colorShiftP);

  const hexFacetFill =
    backdrop === 'mono' || backdrop === 'day'
      ? logoInkHex
      : backdrop === 'night'
      ? lerpHex('#F4F4F0', glowHex, colorShiftP)
      : backdrop === 'plaster'
      ? lerpHex('#1C242E', glowHex, colorShiftP)
      : lerpHex(logoInkHex, glowHex, colorShiftP);

  const taglineColor =
    backdrop === 'mono' || backdrop === 'day' ? logoInkHex : glowHex;

  const seamBeamColor =
    backdrop === 'mono' || backdrop === 'day' ? logoInkHex : glowHex;

  // Custom glow slider controls with gentle breathing pulse (animation stage only)
  const glowRatio = glowIntensity / 100;
  const breathFactor = prefersReducedMotion
    ? 0.5
    : 0.5 - 0.5 * Math.cos((pulseClockMs / 3600) * Math.PI * 2);
  const plasterBreath = prefersReducedMotion
    ? 0.5
    : 0.5 - 0.5 * Math.cos((pulseClockMs / 4200) * Math.PI * 2);

  const pulseOpacityMul = hasCustomGlow ? lerp(0.7, 1.08, breathFactor) : 1;
  const pulseBlurMul = hasCustomGlow ? lerp(0.84, 1.14, breathFactor) : 1;

  const isMWAccentPhase = backdrop !== 'mono' && backdrop !== 'day';
  const shapeGlowOpacity = isMWAccentPhase
    ? clamp(glowRatio * 0.95 * colorShiftP * pulseOpacityMul, 0, 1)
    : 0;
  const starGlowHaloOpacity = hasCustomGlow
    ? clamp(glowRatio * 0.95 * centerStarOpacity * pulseOpacityMul, 0, 1)
    : 0;
  const showShapeGlowHalo = hasCustomGlow && shapeGlowOpacity > 0.005;
  const showDayStarGlowHalo = hasCustomGlow && starGlowHaloOpacity > 0.005;
  const outerBlurStd = glowRatio * 8.5 * pulseBlurMul;
  const innerBlurStd = glowRatio * 2.4 * pulseBlurMul;

  const seam = SEAM_COORDS[animVariant];
  const progressPct = clamp((baseTimeMs / TOTAL_BASE_MS) * 100, 0, 100);
  const displayElapsedSec = (
    Math.min(baseTimeMs, TOTAL_BASE_MS) /
    playbackSpeed /
    1000
  ).toFixed(1);
  const displayTotalSec = (TOTAL_BASE_MS / playbackSpeed / 1000).toFixed(1);

  const actLabel =
    baseTimeMs < 240
      ? '01 · Optiline avamine'
      : baseTimeMs < 1580
      ? backdrop === 'night'
        ? '02 · Valged M ja W lähenevad'
        : '02 · M ja W lähenevad horisondile'
      : baseTimeMs < 1920
      ? '03 · Täpne geomeetriline lukustus'
      : baseTimeMs < 3750
      ? backdrop === 'day'
        ? '04 · Päevane monokroomne kinnitumine'
        : backdrop === 'mono'
        ? '04 · Monokroomne kinnitumine'
        : '04 · Aktsenttoon ja tiiter avanevad'
      : '05 · Lõppkaader';

  return (
    <section
      id="animatsioon"
      className="py-10 lg:py-12 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
        <div>
          <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            MILLION (ÜLEVALT) + GLOW (ALT) · {activeVariantMeta.desc}
          </p>
          <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white">
            Päev muutub ööks: M ja W tähekujutised muutuvad helesiniseks
          </h2>
        </div>

        {/* Cinema Transport & Export Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Korda</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (baseTimeMs >= TOTAL_BASE_MS && !autoLoop) {
                handleReplay();
                return;
              }
              setIsPaused((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Jätka</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Paus</span>
              </>
            )}
          </button>

          {/* Playback Speed */}
          <div
            className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60"
            role="group"
            aria-label="Animatsiooni kiirus"
          >
            {([0.75, 1, 1.25] as const).map((speed) => (
              <button
                key={speed}
                type="button"
                onClick={() => setPlaybackSpeed(speed)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono-spec tabular-nums transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  playbackSpeed === speed
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {speed}×
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setAutoLoop((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              autoLoop
                ? 'border-zinc-900 bg-zinc-900/10 text-zinc-950 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{autoLoop ? 'Kordub' : 'Jääb kaadrisse'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadAnimatedSvg}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/50 dark:hover:bg-zinc-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Laadi animeeritud SVG</span>
          </button>
        </div>
      </div>

      {/* 4 Animation Variants Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
        {ANIMATION_VARIANTS.map((v) => {
          const active = animVariant === v.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => setAnimVariant(v.id)}
              className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? 'border-zinc-900 bg-white dark:border-zinc-600 dark:bg-[#0B0C0E] shadow-sm'
                  : 'border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/60 dark:bg-zinc-900/40 hover:bg-white dark:hover:bg-[#0B0C0E]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono-spec text-[11px] tabular-nums"
                  style={
                    active
                      ? { color: backdrop === 'mono' ? undefined : glowHex }
                      : undefined
                  }
                >
                  Variant {v.code}
                </span>
                {active && (
                  <span className="text-[10px] font-mono-spec text-zinc-500 dark:text-zinc-400">
                    Valitud
                  </span>
                )}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-zinc-950 dark:text-white">
                {v.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Animation Stage */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
        {/* Stage Top Settings Strip */}
        <div className="px-5 py-3 bg-white dark:bg-[#0B0C0E] border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          {/* Backdrop Mode */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'twilight', label: 'Päev → Öö', icon: Sparkles },
                { id: 'night', label: 'Öö', icon: Moon },
                { id: 'day', label: 'Päev', icon: Sun },
                { id: 'mono', label: 'Mono', icon: null },
                { id: 'plaster', label: 'Krohvitaust', icon: Sparkles },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = backdrop === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBackdrop(opt.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Logo & Font Color (#050505 Must vs #101820 Öösinine) */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-zinc-500 dark:text-zinc-400 hidden sm:inline whitespace-nowrap">
                Logo &amp; font:
              </span>
              <div
                className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60"
                role="group"
                aria-label="Logo ja fondi värv"
              >
                {LOGO_INK_TONES.map((tone) => {
                  const active = effectiveLogoInk === tone.id;
                  return (
                    <button
                      key={tone.id}
                      type="button"
                      onClick={() => handleSelectLogoInk(tone.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0"
                        style={{ backgroundColor: tone.hex }}
                        aria-hidden="true"
                      />
                      <span>{tone.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Night Surface Tone (#050505 Must vs #101820 Öösinine) */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-zinc-500 dark:text-zinc-400 hidden sm:inline whitespace-nowrap">
                Öötaust:
              </span>
              <div
                className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60"
                role="group"
                aria-label="Öötausta värv"
              >
                {NIGHT_SURFACES.map((surface) => {
                  const active = effectiveNightSurface === surface.id;
                  return (
                    <button
                      key={surface.id}
                      type="button"
                      onClick={() => handleSelectNightSurface(surface.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0"
                        style={{ backgroundColor: surface.hex }}
                        aria-hidden="true"
                      />
                      <span>{surface.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Glow Accent Swatches */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500 dark:text-zinc-400 hidden sm:inline whitespace-nowrap">
                Aktsenttoon:
              </span>
              <div className="flex items-center gap-1.5">
                {GLOW_ACCENTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeGlowAccent(item.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      glowAccent === item.id
                        ? 'border-zinc-900 bg-zinc-100 text-zinc-950 dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    <MWStarSwatchIcon
                      glowColor={item.nightHex}
                      active={glowAccent === item.id}
                      size={15}
                    />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Animation-Only Glow Intensity Scroll Bar */}
        <div className="px-5 py-2.5 bg-zinc-50/80 dark:bg-[#08090B] border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
          <label
            htmlFor="animation-glow-scroll"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 shrink-0"
          >
            <Sparkles
              className="w-3.5 h-3.5"
              style={{ color: glowHex }}
              aria-hidden="true"
            />
            <span>Helenduse tugevus (öine kujutis)</span>
          </label>
          <div className="flex items-center gap-3 flex-1 min-w-[220px] max-w-md">
            <input
              id="animation-glow-scroll"
              type="range"
              min={0}
              max={100}
              step={1}
              value={glowIntensity}
              onChange={(e) => setGlowIntensity(Number(e.target.value))}
              className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-zinc-200 dark:bg-zinc-800"
              style={{ accentColor: glowHex }}
              aria-label="Helenduse tugevus animatsioonis öise kujutise ümber"
            />
            <span className="font-mono-spec text-xs font-semibold text-zinc-800 dark:text-zinc-200 w-10 text-right tabular-nums">
              {glowIntensity}%
            </span>
            {glowIntensity > 0 && (
              <button
                type="button"
                onClick={() => setGlowIntensity(0)}
                className="text-[11px] text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer shrink-0"
              >
                Nulli
              </button>
            )}
          </div>
        </div>

        {/* Canvas Stage */}
        <div
          className="relative w-full aspect-[2/1] min-h-[300px] sm:min-h-[390px] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: stageBg }}
        >
          {/* Optional real plaster texture backdrop (gentle bioluminescent stone pulse in animation only) */}
          {backdrop === 'plaster' && (
            <>
              <div
                className="absolute inset-0"
                style={{
                  opacity: lerp(0.74, 0.94, plasterBreath),
                  filter: `brightness(${lerp(0.92, 1.2, plasterBreath)})`,
                }}
              >
                <ResilientImage
                  src="/assets/aistudio/PXL_20261117_113916503_d450fb3d.jpg"
                  alt="Helendav tume mineraalkrohv"
                  fallbackTitle="Mineraalkrohvi taust"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-black/45" />
            </>
          )}

          {/* Subtle Viewfinder Corner Framing Marks */}
          <div
            className="pointer-events-none absolute inset-4 sm:inset-5 z-10"
            aria-hidden="true"
          >
            <span
              className={`absolute top-0 left-0 w-3 h-3 border-t border-l transition-colors duration-300 ${
                isDarkPhase ? 'border-white/20' : 'border-black/15'
              }`}
            />
            <span
              className={`absolute top-0 right-0 w-3 h-3 border-t border-r transition-colors duration-300 ${
                isDarkPhase ? 'border-white/20' : 'border-black/15'
              }`}
            />
            <span
              className={`absolute bottom-7 left-0 w-3 h-3 border-b border-l transition-colors duration-300 ${
                isDarkPhase ? 'border-white/20' : 'border-black/15'
              }`}
            />
            <span
              className={`absolute bottom-7 right-0 w-3 h-3 border-b border-r transition-colors duration-300 ${
                isDarkPhase ? 'border-white/20' : 'border-black/15'
              }`}
            />
          </div>

          {/* Main SVG Animation Canvas */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 680 340"
            className="relative z-10 w-full max-w-[820px] h-auto select-none"
            role="img"
            aria-label="Filmilik animatsioon: päev muutub ööks ning M ja W tähekujutised värvuvad helesiniseks"
            shapeRendering="geometricPrecision"
          >
            <defs>
              <filter
                id="mw-anim-custom-glow"
                x="-120%"
                y="-120%"
                width="340%"
                height="340%"
              >
                <feGaussianBlur stdDeviation={outerBlurStd} result="outerBlur" />
                <feGaussianBlur stdDeviation={innerBlurStd} result="innerBlur" />
                <feMerge>
                  <feMergeNode in="outerBlur" />
                  <feMergeNode in="innerBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <linearGradient
                id="mw-horizon-seam-grad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor={seamBeamColor} stopOpacity="0" />
                <stop offset="50%" stopColor={seamBeamColor} stopOpacity="1" />
                <stop offset="100%" stopColor={seamBeamColor} stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Cinematic Camera Rig: optical pull-back + lock micro-breath around (340, 160) */}
            <g
              transform={`translate(340, 160) scale(${cameraScale}) translate(-340, -160)`}
            >
              {/* Transient Anamorphic Horizon Seam Line */}
              {seamOpacity > 0.004 && (
                <g
                  transform={`translate(${seam.x}, ${seam.y}) scale(${seamScaleX}, 1) translate(${-seam.x}, ${-seam.y})`}
                  opacity={seamOpacity}
                >
                  <line
                    x1={seam.x - seam.width / 2}
                    y1={seam.y}
                    x2={seam.x + seam.width / 2}
                    y2={seam.y}
                    stroke="url(#mw-horizon-seam-grad)"
                    strokeWidth={1.35}
                    strokeLinecap="round"
                  />
                </g>
              )}

              {isStackedVariant ? (
                /* VARIANT 01: Open Hex M+W on top + MILLION GLOW wordmark below (crisp stacked visual) */
                <g
                  transform={`translate(${STACKED_OFFSET_X}, ${STACKED_OFFSET_Y}) scale(${STACKED_SCALE})`}
                >
                  {/* Day center star: pulsing halo underlay + crisp vector core */}
                  <g transform="translate(124.64, 15.48) scale(1.36)">
                    {showDayStarGlowHalo && (
                      <path
                        d={OPEN_HEX_STAR_PATH}
                        fill={glowHex}
                        opacity={starGlowHaloOpacity}
                        filter="url(#mw-anim-custom-glow)"
                      />
                    )}
                    <path
                      d={OPEN_HEX_STAR_PATH}
                      fill={glowHex}
                      opacity={centerStarOpacity}
                    />
                  </g>

                  {/* TOP GROUP: Open Hex M + MILLION descending from top */}
                  <g
                    transform={`translate(0, ${stackedTopY})`}
                    opacity={topOpacity}
                  >
                    <g transform="translate(124.64, 15.48) scale(1.36)">
                      {showShapeGlowHalo && (
                        <path
                          d={OPEN_HEX_M_PATH}
                          fill={glowHex}
                          opacity={shapeGlowOpacity}
                          filter="url(#mw-anim-custom-glow)"
                        />
                      )}
                      <path
                        d={OPEN_HEX_M_PATH}
                        stroke="none"
                        fill={hexFacetFill}
                      />
                    </g>
                    <g
                      transform="translate(32.65, 124) scale(0.90)"
                      fill={wordInkColor}
                    >
                      {REFINED_MILLION_GLYPHS.map((glyph, idx) => (
                        <path
                          key={idx}
                          d={glyph.d}
                          transform={glyph.transform}
                        />
                      ))}
                    </g>
                  </g>

                  {/* BOTTOM GROUP: Open Hex W + GLOW rising from bottom */}
                  <g
                    transform={`translate(0, ${stackedBottomY})`}
                    opacity={bottomOpacity}
                  >
                    <g transform="translate(124.64, 15.48) scale(1.36)">
                      {showShapeGlowHalo && (
                        <path
                          d={OPEN_HEX_W_PATH}
                          fill={glowHex}
                          opacity={shapeGlowOpacity}
                          filter="url(#mw-anim-custom-glow)"
                        />
                      )}
                      <path
                        d={OPEN_HEX_W_PATH}
                        stroke="none"
                        fill={hexFacetFill}
                      />
                    </g>
                    <g
                      transform="translate(32.65, 124) scale(0.90)"
                      fill={wordInkColor}
                    >
                      {REFINED_GLOW_GLYPHS.map((glyph, idx) => (
                        <path
                          key={idx}
                          d={glyph.d}
                          transform={glyph.transform}
                        />
                      ))}
                    </g>
                  </g>
                </g>
              ) : isPureVariant ? (
                /* VARIANT 03: Pure 52x54 M & W letters with ILLION and GLO */
                <g
                  transform={`translate(${PURE_OFFSET_X}, ${PURE_OFFSET_Y}) scale(${PURE_SCALE})`}
                >
                  {/* MILLION from top */}
                  <g transform={`translate(0, ${pureTopY})`} opacity={topOpacity}>
                    {showShapeGlowHalo && (
                      <path
                        d={STANDALONE_M_PATH}
                        transform="translate(0, 5.92) scale(0.54)"
                        fill={glowHex}
                        opacity={shapeGlowOpacity}
                        filter="url(#mw-anim-custom-glow)"
                      />
                    )}
                    <path
                      d={STANDALONE_M_PATH}
                      transform="translate(0, 5.92) scale(0.54)"
                      stroke="none"
                      fill={hexFacetFill}
                    />
                    <g transform="translate(-22.5, 0)" fill={wordInkColor}>
                      {PURE_MW_ILLION_PATHS.map((d, idx) => (
                        <path key={idx} d={d} />
                      ))}
                    </g>
                  </g>

                  {/* GLOW from bottom */}
                  <g
                    transform={`translate(0, ${pureBottomY})`}
                    opacity={bottomOpacity}
                  >
                    <g transform="translate(-23.5, 0)" fill={wordInkColor}>
                      {PURE_MW_GLO_PATHS.map((d, idx) => (
                        <path key={idx} d={d} />
                      ))}
                    </g>
                    {showShapeGlowHalo && (
                      <path
                        d={STANDALONE_W_PATH}
                        transform="translate(225, 5.92) scale(0.54)"
                        fill={glowHex}
                        opacity={shapeGlowOpacity}
                        filter="url(#mw-anim-custom-glow)"
                      />
                    )}
                    <path
                      d={STANDALONE_W_PATH}
                      transform="translate(225, 5.92) scale(0.54)"
                      stroke="none"
                      fill={hexFacetFill}
                    />
                  </g>
                </g>
              ) : (
                /* VARIANTS 02 & 04: Exact Group_6 (223x64) composition */
                <g
                  transform={`translate(${STAGE_OFFSET_X}, ${STAGE_OFFSET_Y}) scale(${STAGE_SCALE})`}
                >
                  {/* Optional center star: pulsing halo underlay + crisp core */}
                  {showDayStarGlowHalo && (
                    <path
                      d={GROUP6_STAR_PATH}
                      fill={glowHex}
                      opacity={starGlowHaloOpacity}
                      filter="url(#mw-anim-custom-glow)"
                    />
                  )}
                  <path
                    d={GROUP6_STAR_PATH}
                    fill={glowHex}
                    opacity={centerStarOpacity}
                  />

                  {/* TOP WORD: MILLION (M + ILLION) coming down from top */}
                  <g
                    transform={`translate(0, ${stageTopY})`}
                    opacity={topOpacity}
                  >
                    {showShapeGlowHalo && (
                      <path
                        d={GROUP6_M_PATH}
                        fill={glowHex}
                        opacity={shapeGlowOpacity}
                        filter="url(#mw-anim-custom-glow)"
                      />
                    )}
                    <path
                      d={GROUP6_M_PATH}
                      stroke="none"
                      fill={hexFacetFill}
                    />
                    <g fill={wordInkColor}>
                      {GROUP6_ILLION_PATHS.map((d, idx) => (
                        <path key={idx} d={d} />
                      ))}
                    </g>
                  </g>

                  {/* BOTTOM WORD: GLOW (GLO + W) coming up from bottom */}
                  <g
                    transform={`translate(0, ${stageBottomY})`}
                    opacity={bottomOpacity}
                  >
                    <g fill={wordInkColor}>
                      {GROUP6_GLO_PATHS.map((d, idx) => (
                        <path key={idx} d={d} />
                      ))}
                    </g>
                    {showShapeGlowHalo && (
                      <path
                        d={GROUP6_W_PATH}
                        fill={glowHex}
                        opacity={shapeGlowOpacity}
                        filter="url(#mw-anim-custom-glow)"
                      />
                    )}
                    <path
                      d={GROUP6_W_PATH}
                      stroke="none"
                      fill={hexFacetFill}
                    />
                  </g>
                </g>
              )}

              {/* TAGLINE BELOW LOGO: AWAKE THE NIGHT with cinematic letter-spacing settle */}
              <g transform={`translate(0, ${titleY})`} opacity={titleP}>
                <text
                  x="340"
                  y="290"
                  textAnchor="middle"
                  fontFamily="Montserrat, -apple-system, BlinkMacSystemFont, sans-serif"
                  fontSize="14.5"
                  fontWeight="700"
                  letterSpacing={`${titleLetterSpacing}px`}
                  fill={taglineColor}
                >
                  AWAKE THE NIGHT
                </text>
              </g>
            </g>
          </svg>

          {/* Interactive Cinema Timeline Scrubber & Timecode */}
          <div className="absolute bottom-0 left-0 right-0 z-20">
            <div
              className={`pointer-events-none px-5 pb-2 flex items-center justify-between text-[11px] font-mono-spec transition-colors duration-300 ${
                isDarkPhase ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              <span>{actLabel}</span>
              <div className="flex items-center gap-3 tabular-nums">
                <span>
                  {displayElapsedSec}s / {displayTotalSec}s
                </span>
                <span
                  style={
                    isMWAccentPhase && colorShiftP > 0.5
                      ? { color: glowHex }
                      : undefined
                  }
                  className="hidden sm:inline"
                >
                  {activeVariantMeta.code} · {activeVariantMeta.label}
                </span>
              </div>
            </div>
            <div className="px-5 pb-3">
              <input
                type="range"
                min={0}
                max={1000}
                step={1}
                value={Math.round((progressPct / 100) * 1000)}
                onChange={(e) => {
                  setIsPaused(true);
                  handleScrub(Number(e.target.value) / 1000);
                }}
                aria-label="Animatsiooni ajatelg"
                className="w-full h-1 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, ${
                    backdrop === 'mono' || backdrop === 'day'
                      ? logoInkHex
                      : glowHex
                  } ${progressPct}%, ${
                    isDarkPhase
                      ? 'rgba(255,255,255,0.14)'
                      : 'rgba(0,0,0,0.12)'
                  } ${progressPct}%)`,
                  accentColor:
                    backdrop === 'mono' || backdrop === 'day'
                      ? logoInkHex
                      : glowHex,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


