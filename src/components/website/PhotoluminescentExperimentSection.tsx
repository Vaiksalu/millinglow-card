import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, LightbulbOff, RotateCcw } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { GLOW_ACCENTS, GlowAccent } from '../MillionGlowLogos';
import { MWStarSwatchIcon } from '../GeometricTypography';
import { MillionGlowIcon, MillionGlowIconId } from '../MillionGlowIcons';
import { useMillionGlowStore } from '../../context/MillionGlowStore';
import { REAL_PHOTOS } from '../../data/storeCatalog';
import {
  DOSAGE_PRESETS,
  DosageColorTone,
  RhombusDosageLegend,
  RhombusDosagePreset,
  RhombusRangeSlider,
  RhombusSectionDivider,
} from './Brand60Elements';
import { useBrandTheme, ViewportTier } from './useBrandTheme';

interface PhotoluminescentExperimentSectionProps {
  viewport?: ViewportTier;
}

interface PhosphorChip {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rotation: number;
  vx: number[];
  vy: number[];
  colorSlot: number;
  strength: number;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type ViewingDistance = '10cm' | '30cm' | '1m';

const VIEWING_DISTANCE_META: Record<
  ViewingDistance,
  {
    id: ViewingDistance;
    label: string;
    shortLabel: string;
    /** Exact count of visible glowing crystals at 30 g/kg MAX (15 g/kg = 50% of this, matching real 5g+5g+5g photos!) */
    maxChipsAt30g: number;
    minRxRatio: number;
    maxRxRatio: number;
    frameNote: string;
    detail: string;
  }
> = {
  '10cm': {
    id: '10cm',
    label: '10 cm · Macro',
    shortLabel: '10 cm',
    maxChipsAt30g: 840, // 15 g/kg (5g+5g+5g) = 420 sharp faceted chips matching real 10 cm macro photo
    minRxRatio: 0.0024,
    maxRxRatio: 0.0066,
    frameNote: '~15 × 10 cm stone surface · 10 cm macro',
    detail: 'Natural off-white 1.0–1.6 mm crystal chips by day; ~420 sharp faceted crystals in darkness at 15 g/kg',
  },
  '30cm': {
    id: '30cm',
    label: '30 cm · Close-up',
    shortLabel: '30 cm',
    maxChipsAt30g: 3200, // 15 g/kg (5g+5g+5g) = 1,600 fine chips matching real 30 cm photo
    minRxRatio: 0.0012,
    maxRxRatio: 0.0029,
    frameNote: '~30 × 20 cm stone surface · 30 cm distance',
    detail: 'Uniform matte mineral stone by day; dense ~1,600-grain 3-color starfield rhythm in darkness',
  },
  '1m': {
    id: '1m',
    label: '1 m · Room View',
    shortLabel: '1 m',
    maxChipsAt30g: 8400, // 15 g/kg (5g+5g+5g) = 4,200 fine pinpoints matching real 1 m photo
    minRxRatio: 0.00065,
    maxRxRatio: 0.0014,
    frameNote: '~65 × 40 cm stone surface · 1 m distance',
    detail: 'Calm architectural stone finish by day; ~4,200 crisp single-pixel starlight pinpoints with zero haze in darkness',
  },
};

function generatePhosphorChips(distance: ViewingDistance): PhosphorChip[] {
  const cfg = VIEWING_DISTANCE_META[distance];
  const seedOffset = distance === '10cm' ? 0 : distance === '30cm' ? 307 : 1009;
  const rand = mulberry32(20261215 + seedOffset);
  const chips: PhosphorChip[] = [];

  for (let i = 0; i < cfg.maxChipsAt30g; i++) {
    const x = 0.008 + rand() * 0.984;
    const y = 0.01 + rand() * 0.98;
    // Skewed natural mineral sieve distribution: more fine 0.8–1.2 mm chips, fewer chunky 1.4–1.6 mm facets
    const sizeCurve = Math.pow(rand(), 1.65);
    const rx = cfg.minRxRatio + sizeCurve * (cfg.maxRxRatio - cfg.minRxRatio);
    const aspect = 0.62 + rand() * 0.68;
    const ry = rx * aspect * 1.55; // compensate 16:10 aspect ratio so grains stay isotropic
    const rotation = rand() * Math.PI * 2;

    const vertexCount = distance === '1m' ? 4 : 5 + Math.floor(rand() * 3);
    const vx: number[] = [];
    const vy: number[] = [];
    for (let v = 0; v < vertexCount; v++) {
      const angle = rotation + (v / vertexCount) * Math.PI * 2 + (rand() - 0.5) * 0.44;
      const rScale = 0.66 + rand() * 0.48;
      vx.push(Math.cos(angle) * rScale);
      vy.push(Math.sin(angle) * rScale);
    }

    chips.push({
      x,
      y,
      rx,
      ry,
      rotation,
      vx,
      vy,
      colorSlot: i,
      // Authentic resin-depth luminance spread matching real dark-room photos
      strength: 0.34 + Math.pow(rand(), 1.2) * 0.66,
    });
  }

  return chips;
}

/** Pre-renders the realistic dense 1.0–1.6 mm dark basalt/charcoal granite stone bed once per distance & viewport size */
function renderDarkGraniteBedCanvas(
  distance: ViewingDistance,
  width: number,
  height: number
): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = width;
  off.height = height;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const seed = distance === '10cm' ? 911 : distance === '30cm' ? 2719 : 5507;
  const rand = mulberry32(seed);

  // Dark mineral resin binder base
  ctx.fillStyle = 'rgb(34, 33, 31)';
  ctx.fillRect(0, 0, width, height);

  if (distance === '1m') {
    // Ultra-fine matte architectural stone texture at 1 m distance
    const img = ctx.createImageData(width, height);
    const data = img.data;
    let s = 20261215;
    for (let i = 0; i < data.length; i += 4) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const n = ((s >>> 24) & 255) / 255;
      const speck = ((s >>> 16) & 255) > 236 ? 26 : 0;
      const base = 36 + n * 44 + speck;
      data[i] = Math.min(255, (base + 3) | 0);
      data[i + 1] = Math.min(255, (base + 1) | 0);
      data[i + 2] = Math.min(255, (base - 2) | 0);
      data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return off;
  }

  // Dense fine 1.0–1.6 mm crushed basalt/granite grains matching real 10 cm daylight macro
  const cols = distance === '10cm' ? 116 : 184;
  const rows = distance === '10cm' ? 72 : 115;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cx = ((col + 0.5 + (rand() - 0.5) * 0.92) / cols) * width;
      const cy = ((row + 0.5 + (rand() - 0.5) * 0.92) / rows) * height;
      const sizeScale = 0.72 + rand() * 0.58;
      const rx = (0.64 / cols) * width * sizeScale;
      const ry = (0.64 / rows) * height * (0.74 + rand() * 0.48) * sizeScale;

      const t = rand();
      let l = 42;
      if (t < 0.48) l = 24 + Math.floor(rand() * 24);
      else if (t < 0.84) l = 50 + Math.floor(rand() * 34);
      else l = 88 + Math.floor(rand() * 48);

      ctx.fillStyle = `rgb(${l + 4}, ${l + 2}, ${l - 2})`;
      if (distance === '30cm') {
        ctx.fillRect(cx - rx * 0.8, cy - ry * 0.8, rx * 1.65, ry * 1.65);
      } else {
        const rot = rand() * Math.PI * 2;
        ctx.beginPath();
        for (let v = 0; v < 5; v++) {
          const a = rot + (v / 5) * Math.PI * 2 + (rand() - 0.5) * 0.35;
          const rMul = 0.72 + rand() * 0.4;
          const px = cx + Math.cos(a) * rx * rMul;
          const py = cy + Math.sin(a) * ry * rMul;
          if (v === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        // Crisp subtle mineral facet glint matching real 10 cm granite photo
        if (rand() > 0.78) {
          ctx.fillStyle = 'rgba(235, 232, 224, 0.24)';
          ctx.fillRect(cx - rx * 0.25, cy - ry * 0.25, Math.max(1, rx * 0.32), Math.max(1, ry * 0.28));
        }
      }
    }
  }

  return off;
}

// Calibrated directly to real 10 cm / 30 cm / 1 m dark-room photographs
const PHOSPHOR_RGB: Record<GlowAccent, [number, number, number]> = {
  green: [112, 245, 58], // Meadow (PYG) — electric lime-emerald
  cyan: [28, 206, 200], // Lagoon (PSB) — cool aqua-turquoise
  blue: [42, 126, 232], // Deep Blue (PBL) — rich mineral cobalt
};

// 12 radial ticks around the architectural geometric sun (30° intervals, aligned with 60° brand geometry)
const SUN_TICKS = Array.from({ length: 12 }, (_, idx) => {
  const angle = (idx * 30 * Math.PI) / 180;
  const inner = idx % 2 === 0 ? 15.5 : 16.5;
  const outer = idx % 2 === 0 ? 21.5 : 19.5;
  return {
    x1: 24 + Math.cos(angle) * inner,
    y1: 24 + Math.sin(angle) * inner,
    x2: 24 + Math.cos(angle) * outer,
    y2: 24 + Math.sin(angle) * outer,
  };
});

export const PhotoluminescentExperimentSection: React.FC<
  PhotoluminescentExperimentSectionProps
> = ({ viewport = 'desktop' }) => {
  const {
    glowAccent,
    setGlowAccent,
    products,
    openProductPage,
    openProWithPrefill,
  } = useMillionGlowStore();

  const bt = useBrandTheme();
  const prefersReducedMotion = useReducedMotion();
  const isMobile = viewport === 'mobile';
  const isTablet = viewport === 'tablet';

  const [lightOn, setLightOn] = useState<boolean>(true);
  const [viewingDistance, setViewingDistance] = useState<ViewingDistance>('10cm');
  const [dosageGrams, setDosageGrams] = useState<5 | 10 | 15 | 30>(15);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('3-15');
  const [customMixColors, setCustomMixColors] = useState<DosageColorTone[] | null>(
    ['green', 'cyan', 'blue']
  );
  const [surroundingLight, setSurroundingLight] = useState<number>(0);
  const [timeAfterSwitchOff, setTimeAfterSwitchOff] = useState<number>(0);
  const [hasTestedBrightening, setHasTestedBrightening] =
    useState<boolean>(false);

  // Animated light-source illumination factor (1 = sun/light on, 0 = light off)
  const [lampBlend, setLampBlend] = useState<number>(1);
  const lampBlendRef = useRef<number>(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stoneBedCacheRef = useRef<{
    key: string;
    canvas: HTMLCanvasElement;
  } | null>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 960, height: 500 });

  const phosphorChips = useMemo(
    () => generatePhosphorChips(viewingDistance),
    [viewingDistance]
  );
  const distanceMeta = VIEWING_DISTANCE_META[viewingDistance];

  const sampleProduct = useMemo(
    () =>
      products.find((p) => p.slug === 'naidiskomplekt-mosaiikviimistlus') ??
      products.find((p) => p.status === 'sample-for-sale'),
    [products]
  );

  const isSamplePurchasable = Boolean(
    sampleProduct &&
      (sampleProduct.status === 'sample-for-sale' ||
        sampleProduct.status === 'for-sale') &&
      sampleProduct.stock > 0
  );

  const activeGlowMeta =
    GLOW_ACCENTS.find((g) => g.id === glowAccent) ?? GLOW_ACCENTS[0];

  // Observe container size for sharp HiDPI canvas across Desktop / Tablet / Mobile
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setCanvasSize({
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth transition when switching light on/off (instant when prefersReducedMotion is enabled)
  useEffect(() => {
    const target = lightOn ? 1 : 0;
    if (prefersReducedMotion) {
      lampBlendRef.current = target;
      setLampBlend(target);
      return;
    }

    let rafId = 0;
    const startValue = lampBlendRef.current;
    const startTime = performance.now();
    const duration = 420;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = startValue + (target - startValue) * eased;
      lampBlendRef.current = next;
      setLampBlend(next);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [lightOn, prefersReducedMotion]);

  // Render fixed-frame mosaic stone surface with physically additive emitted glow
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = canvasSize;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Reflected ambient illumination: at 0% surrounding light, true pitch black (#000000) matching real photos!
    const offAmbient = (surroundingLight / 100) * 0.94;
    const ambientFactor = offAmbient + (1 - offAmbient) * lampBlend;

    // Emitted photoluminescent glow: depends ONLY on timeAfterSwitchOff (never on surroundingLight!)
    const tNorm = timeAfterSwitchOff / 100;
    const decayCurve = Math.pow(1 - tNorm * 0.85, 2.05);
    const emissionFactor = (1 - lampBlend) * decayCurve;

    // 1. Pure pitch-black base
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    // 2. Cached realistic dense dark basalt/granite stone bed (fades smoothly with ambientFactor)
    if (ambientFactor > 0.015) {
      const bedKey = `${viewingDistance}-${width}x${height}`;
      if (!stoneBedCacheRef.current || stoneBedCacheRef.current.key !== bedKey) {
        stoneBedCacheRef.current = {
          key: bedKey,
          canvas: renderDarkGraniteBedCanvas(viewingDistance, width, height),
        };
      }
      ctx.save();
      ctx.globalAlpha = Math.min(1, ambientFactor * 1.05);
      ctx.drawImage(stoneBedCacheRef.current.canvas, 0, 0, width, height);
      ctx.restore();

      // Subtle directional daylight wash when light is on
      if (ambientFactor > 0.14) {
        const wash = ctx.createRadialGradient(
          width * 0.22,
          -height * 0.08,
          width * 0.04,
          width * 0.45,
          height * 0.45,
          width * 0.95
        );
        wash.addColorStop(
          0,
          `rgba(247, 228, 185, ${(0.14 * lampBlend + 0.05 * ambientFactor).toFixed(3)})`
        );
        wash.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, width, height);
      }
    }

    // Active crystal count scales linearly with dosage: 5 / 10 / 15 / 30 g/kg (15 g/kg = exact 5g+5g+5g real photo density!)
    const activeChipCount = Math.round((dosageGrams / 30) * phosphorChips.length);
    const isFine1m = viewingDistance === '1m';
    const isClose30cm = viewingDistance === '30cm';

    // 3. Daylight natural matte ivory/off-white quartz chips (exact same positions that glow in darkness!)
    if (ambientFactor > 0.04) {
      ctx.save();
      const ivoryLum = Math.min(248, Math.round(244 * ambientFactor));
      const ivoryG = Math.min(244, Math.round(240 * ambientFactor));
      const ivoryB = Math.min(234, Math.round(230 * ambientFactor));
      ctx.fillStyle = `rgb(${ivoryLum}, ${ivoryG}, ${ivoryB})`;

      for (let i = 0; i < activeChipCount; i++) {
        const c = phosphorChips[i];
        const cx = c.x * width;
        const cy = c.y * height;
        const rx = Math.max(0.7, c.rx * width);
        const ry = Math.max(0.7, c.ry * height);

        if (isFine1m) {
          // At 1 m in daylight, white chips look ultra-subtle just like real 1 m view
          if (i % 2 !== 0) continue;
          const sz = Math.max(0.9, rx * 1.35);
          ctx.globalAlpha = Math.min(0.65, ambientFactor * 0.55 * c.strength);
          ctx.fillRect(cx - sz * 0.5, cy - sz * 0.5, sz, sz);
        } else if (isClose30cm) {
          const szW = Math.max(1.2, rx * 1.5);
          const szH = Math.max(1.2, ry * 1.45);
          ctx.globalAlpha = Math.min(0.88, ambientFactor * (0.62 + c.strength * 0.32));
          ctx.fillRect(cx - szW * 0.5, cy - szH * 0.5, szW, szH);
        } else {
          ctx.globalAlpha = Math.min(0.96, ambientFactor * (0.72 + c.strength * 0.28));
          ctx.beginPath();
          ctx.moveTo(cx + c.vx[0] * rx, cy + c.vy[0] * ry);
          for (let v = 1; v < c.vx.length; v++) {
            ctx.lineTo(cx + c.vx[v] * rx, cy + c.vy[v] * ry);
          }
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // 4. Physically additive emitted photoluminescence on the EXACT same calibrated chips
    // Matches real 10 cm, 30 cm & 1 m 5g+5g+5g photos: pitch-black void, crisp angular crystals, zero hazy halo!
    if (emissionFactor > 0.008) {
      const palette: GlowAccent[] =
        customMixColors && customMixColors.length > 0
          ? customMixColors
          : [glowAccent];
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < activeChipCount; i++) {
        const c = phosphorChips[i];
        const grainTone = palette[c.colorSlot % palette.length];
        const [pr, pg, pb] = PHOSPHOR_RGB[grainTone];

        const cx = c.x * width;
        const cy = c.y * height;
        const rx = Math.max(0.75, c.rx * width);
        const ry = Math.max(0.75, c.ry * height);
        const grainEmission = emissionFactor * c.strength;

        if (isFine1m) {
          // 1 m real photo: razor-sharp 1–2 px micro-pinpoints across pitch black
          const sz = Math.max(0.95, Math.min(2.0, rx * 1.55));
          ctx.fillStyle = `rgba(${Math.min(255, pr + 22)}, ${Math.min(
            255,
            pg + 22
          )}, ${Math.min(255, pb + 22)}, ${(0.96 * grainEmission).toFixed(3)})`;
          ctx.fillRect(cx - sz * 0.5, cy - sz * 0.5, sz, sz);
        } else if (isClose30cm) {
          // 30 cm real photo: dense crisp angular specks with tiny edge crispness
          ctx.beginPath();
          ctx.moveTo(cx + c.vx[0] * rx, cy + c.vy[0] * ry);
          for (let v = 1; v < c.vx.length; v++) {
            ctx.lineTo(cx + c.vx[v] * rx, cy + c.vy[v] * ry);
          }
          ctx.closePath();
          ctx.fillStyle = `rgba(${Math.min(255, pr + 24)}, ${Math.min(
            255,
            pg + 24
          )}, ${Math.min(255, pb + 24)}, ${(0.96 * grainEmission).toFixed(3)})`;
          ctx.fill();
        } else {
          // 10 cm real macro photo: sharp faceted chips with minimal 1.15× edge micro-bloom
          const haloRadius = Math.max(rx, ry) * (1.16 + grainEmission * 0.14);
          const halo = ctx.createRadialGradient(
            cx,
            cy,
            Math.min(rx, ry) * 0.15,
            cx,
            cy,
            haloRadius
          );
          halo.addColorStop(
            0,
            `rgba(${pr}, ${pg}, ${pb}, ${(0.2 * grainEmission).toFixed(3)})`
          );
          halo.addColorStop(
            0.55,
            `rgba(${pr}, ${pg}, ${pb}, ${(0.04 * grainEmission).toFixed(3)})`
          );
          halo.addColorStop(1, `rgba(${pr}, ${pg}, ${pb}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(cx, cy, haloRadius, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(cx + c.vx[0] * rx, cy + c.vy[0] * ry);
          for (let v = 1; v < c.vx.length; v++) {
            ctx.lineTo(cx + c.vx[v] * rx, cy + c.vy[v] * ry);
          }
          ctx.closePath();
          ctx.fillStyle = `rgba(${Math.min(255, pr + 28)}, ${Math.min(
            255,
            pg + 28
          )}, ${Math.min(255, pb + 28)}, ${(0.97 * grainEmission).toFixed(3)})`;
          ctx.fill();
        }
      }

      ctx.restore();
    }

    // Subtle edge framing vignette (only when lit so pitch-black stays clean #000000)
    if (ambientFactor > 0.08) {
      const edgeShade = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.4,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.74
      );
      edgeShade.addColorStop(0, 'rgba(0,0,0,0)');
      edgeShade.addColorStop(
        1,
        `rgba(6, 8, 12, ${(0.22 * ambientFactor).toFixed(3)})`
      );
      ctx.fillStyle = edgeShade;
      ctx.fillRect(0, 0, width, height);
    }
  }, [
    canvasSize,
    phosphorChips,
    viewingDistance,
    lampBlend,
    surroundingLight,
    timeAfterSwitchOff,
    glowAccent,
    customMixColors,
    dosageGrams,
  ]);

  const handleSwitchOffLight = () => {
    setLightOn(false);
    setSurroundingLight(0);
    setTimeAfterSwitchOff(0);
    setHasTestedBrightening(false);
  };

  const handleRestartExperiment = () => {
    setLightOn(true);
    setSurroundingLight(0);
    setTimeAfterSwitchOff(0);
    setHasTestedBrightening(false);
  };

  const handleSelectDosagePreset = (preset: RhombusDosagePreset) => {
    setSelectedPresetId(preset.id);
    setDosageGrams(preset.dosageGrams);
    if (preset.colors.length > 1) {
      setCustomMixColors(preset.colors);
    } else {
      setCustomMixColors(null);
      setGlowAccent(preset.colors[0]);
    }
    // Automatically turn off the light if currently in daylight so the chosen recipe is immediately visible
    if (lightOn) {
      setLightOn(false);
      setSurroundingLight(0);
      setTimeAfterSwitchOff(0);
      setHasTestedBrightening(false);
    }
  };

  const handleSyncToRealPhoto = (
    dist: ViewingDistance,
    mode: 'day' | 'night'
  ) => {
    setViewingDistance(dist);
    setSelectedPresetId('3-15');
    setDosageGrams(15);
    setCustomMixColors(['green', 'cyan', 'blue']);
    setLightOn(mode === 'day');
    setSurroundingLight(0);
    setTimeAfterSwitchOff(0);
    setHasTestedBrightening(false);
    containerRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  const activePresetMeta =
    DOSAGE_PRESETS.find((p) => p.id === selectedPresetId) ?? DOSAGE_PRESETS[0];

  const handleSurroundingChange = (val: number) => {
    setSurroundingLight(val);
    if (!lightOn && val >= 55) {
      setHasTestedBrightening(true);
    }
  };

  const handleProductCta = () => {
    if (isSamplePurchasable && sampleProduct) {
      openProductPage(sampleProduct.slug);
    } else {
      openProWithPrefill({
        materialNote: `Material sample request (${activeGlowMeta.label} · ${activeGlowMeta.code})`,
        projectHint: 'Material sample',
        source: 'Photoluminescent Technology experiment',
      });
    }
  };

  // Sky aperture ambiance above the mosaic slab responds to lampBlend & surroundingLight
  const skyLightness = lightOn
    ? 1
    : 0.06 + (surroundingLight / 100) * 0.72;

  return (
    <section
      aria-labelledby="photoluminescent-tech-heading"
      className="border-t transition-colors duration-300"
      style={{
        backgroundColor: bt.bandObsidian,
        borderColor: bt.border,
        color: bt.text,
      }}
    >
      <div
        className={`max-w-[1200px] mx-auto ${
          isMobile ? 'px-4 py-14' : 'px-5 sm:px-8 py-20 sm:py-28'
        }`}
      >
        {/* =================================================================
            HEADER — Quiet Architectural Typography & Live Accent
        ================================================================= */}
        <div className="max-w-2xl">
          <p
            className="font-brand-tag text-[10.5px] tracking-[0.18em]"
            style={{ color: bt.accent }}
          >
            Photoluminescent Technology
          </p>

          <h2
            id="photoluminescent-tech-heading"
            className={`mt-2.5 font-semibold tracking-tight leading-[1.14] text-balance ${
              isMobile ? 'text-2xl' : 'text-2xl sm:text-3xl lg:text-[34px]'
            }`}
          >
            <span>Inspired by stars. </span>
            <span style={{ color: bt.accent }}>
              Designed for Earth.
            </span>
          </h2>

          <p
            className="mt-4 text-sm sm:text-[15px] leading-[1.7] max-w-xl"
            style={{ color: bt.muted }}
          >
            Photoluminescent grains absorb energy from suitable light and
            continue to emit a soft glow after the light source is switched off,
            with no wiring or power supply.
          </p>
        </div>

        {/* =================================================================
            INTERACTIVE EXPERIMENT STAGE (Architectural Sun + Fixed Mosaic Slab)
        ================================================================= */}
        <div
          className={`mt-10 sm:mt-12 grid gap-6 lg:gap-8 items-start ${
            isMobile || isTablet
              ? 'grid-cols-1'
              : 'grid-cols-1 lg:grid-cols-12'
          }`}
        >
          {/* Left 7 cols: Integrated Sun Aperture + Fixed-Frame Mosaic Surface */}
          <div
            className={
              viewport === 'desktop' ? 'lg:col-span-7 space-y-3' : 'space-y-3'
            }
          >
            <div
              className="rounded-xl overflow-hidden border"
              style={{
                borderColor: bt.border,
                backgroundColor: bt.nightBgHex,
              }}
            >
              {/* Architectural Sun / Light-Source Aperture directly above the stone */}
              <div
                className="relative px-4 sm:px-5 py-3.5 border-b overflow-hidden transition-colors duration-500"
                style={{
                  borderColor: 'rgba(255,255,255,0.16)',
                  background: `linear-gradient(135deg, rgba(${Math.round(
                    14 + skyLightness * 22
                  )}, ${Math.round(20 + skyLightness * 24)}, ${Math.round(
                    28 + skyLightness * 26
                  )}, 1) 0%, rgba(${Math.round(
                    10 + skyLightness * 14
                  )}, ${Math.round(15 + skyLightness * 16)}, ${Math.round(
                    22 + skyLightness * 18
                  )}, 1) 100%)`,
                }}
              >
                {/* Soft directional solar beam rays falling toward the mosaic surface */}
                <svg
                  viewBox="0 0 600 84"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                  style={{
                    opacity: lampBlend,
                    transition: prefersReducedMotion
                      ? 'none'
                      : 'opacity 380ms ease-out',
                  }}
                >
                  <defs>
                    <linearGradient
                      id="mg-sun-beam-grad"
                      x1="0%"
                      y1="0%"
                      x2="45%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#F8DB8F" stopOpacity="0.32" />
                      <stop offset="65%" stopColor="#F8DB8F" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#F8DB8F" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="38,34 155,84 480,84 82,12"
                    fill="url(#mg-sun-beam-grad)"
                  />
                  <line
                    x1="58"
                    y1="40"
                    x2="195"
                    y2="84"
                    stroke="#F8DB8F"
                    strokeOpacity="0.32"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <line
                    x1="66"
                    y1="32"
                    x2="295"
                    y2="84"
                    stroke="#F8DB8F"
                    strokeOpacity="0.24"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <line
                    x1="74"
                    y1="24"
                    x2="405"
                    y2="84"
                    stroke="#F8DB8F"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                </svg>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  {/* Clickable Geometric Architectural Sun (Matches Million Glow 60° Precision) */}
                  <button
                    type="button"
                    onClick={
                      lightOn ? handleSwitchOffLight : handleRestartExperiment
                    }
                    aria-label={
                      lightOn
                        ? 'Switch off the light source'
                        : 'Restart experiment and turn light source back on'
                    }
                    className="inline-flex items-center gap-3 text-left cursor-pointer group"
                  >
                    <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                      <svg
                        viewBox="0 0 48 48"
                        className="w-11 h-11 overflow-visible"
                        aria-hidden="true"
                      >
                        {/* Outer soft halo when sun is on */}
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          fill="#F8DB8F"
                          style={{
                            opacity: lampBlend * 0.2,
                            transition: prefersReducedMotion
                              ? 'none'
                              : 'opacity 380ms ease-out',
                          }}
                        />
                        {/* 12 crisp 30°/60° radial architectural rays */}
                        <g
                          style={{
                            opacity: lampBlend * 0.9,
                            transition: prefersReducedMotion
                              ? 'none'
                              : 'opacity 340ms ease-out',
                          }}
                        >
                          {SUN_TICKS.map((tick, idx) => (
                            <line
                              key={idx}
                              x1={tick.x1}
                              y1={tick.y1}
                              x2={tick.x2}
                              y2={tick.y2}
                              stroke="#F8DB8F"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                            />
                          ))}
                        </g>
                        {/* Solar core (solid warm champagne when on, minimal dark outline ring when off) */}
                        <circle
                          cx="24"
                          cy="24"
                          r="10.5"
                          fill={lightOn ? '#F8DB8F' : 'rgba(255,255,255,0.04)'}
                          stroke={
                            lightOn ? '#FFF3D1' : 'rgba(244,244,240,0.38)'
                          }
                          strokeWidth="1.25"
                          style={{
                            transition: prefersReducedMotion
                              ? 'none'
                              : 'fill 360ms ease-out, stroke 360ms ease-out',
                          }}
                        />
                      </svg>
                    </div>

                    <div>
                      <div className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#F4F4F0]">
                        {lightOn
                          ? 'LIGHT IN · SUN / LIGHT SOURCE ON'
                          : 'LIGHT SOURCE OFF'}
                      </div>
                      <div className="text-xs text-[#D5DCE6] mt-0.5">
                        {lightOn
                          ? 'Suitable light energises the photoluminescent grains'
                          : 'Same stone surface · Scattered grains emit afterglow'}
                      </div>
                    </div>
                  </button>

                  {/* Live Brand Spectrum Switcher (Meadow / Lagoon / Deep Blue) */}
                  <div
                    className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-black/70 border border-white/20"
                    role="group"
                    aria-label="Glow spectrum"
                  >
                    {GLOW_ACCENTS.map((item) => {
                      const active = !customMixColors && glowAccent === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setCustomMixColors(null);
                            setGlowAccent(item.id);
                            setSelectedPresetId(
                              dosageGrams === 30
                                ? '1-30'
                                : dosageGrams === 10
                                ? '1-10'
                                : dosageGrams === 5
                                ? '1-5'
                                : '1-15'
                            );
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 min-h-[44px] rounded-md text-xs font-medium cursor-pointer transition-colors whitespace-nowrap"
                          style={{
                            backgroundColor: active
                              ? 'rgba(255,255,255,0.18)'
                              : 'transparent',
                            color: active ? '#F4F4F0' : '#CFD7E2',
                          }}
                        >
                          <MWStarSwatchIcon
                            glowColor={item.nightHex}
                            active={active}
                            frameColor={active ? '#F4F4F0' : '#CFD7E2'}
                            size={16}
                          />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Fixed-Frame Irregular Mosaic Stone Surface Canvas */}
              <div
                ref={containerRef}
                className={`relative w-full overflow-hidden ${
                  isMobile ? 'aspect-[4/3]' : 'aspect-[16/10]'
                }`}
                style={{ backgroundColor: '#020304' }}
              >
                <canvas
                  ref={canvasRef}
                  role="img"
                  aria-label={
                    lightOn
                      ? `Interactive mosaic stone surface illuminated by sunlight (${distanceMeta.label})`
                      : `Same mosaic stone surface in darkness at ${distanceMeta.label}, showing sharp photoluminescent grains`
                  }
                  className="block w-full h-full"
                />

                {/* Viewing distance & optical scale badge */}
                <div className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded bg-black/80 border border-white/15 font-mono-spec text-[10px] sm:text-[11px] text-[#E2E8F0]">
                  {distanceMeta.frameNote} · {dosageGrams} g/kg
                </div>
              </div>
            </div>

            {/* Mandatory Simulation Disclosure */}
            <p
              className="font-mono-spec text-[11px] leading-relaxed"
              style={{ color: bt.subtle }}
            >
              Calibrated from unedited 10 cm, 30 cm, and 1 m photographs ({distanceMeta.label} · {dosageGrams} g/kg · {activePresetMeta.sub}). {distanceMeta.detail}.
            </p>
          </div>

          {/* Right 5 cols: Million Glow Brand Controls Card */}
          <div
            className={`${
              viewport === 'desktop' ? 'lg:col-span-5' : ''
            } rounded-2xl border p-5 sm:p-7 space-y-6`}
            style={{
              backgroundColor: bt.surface,
              borderColor: bt.border,
            }}
          >
            {/* Primary Action Buttons */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSwitchOffLight}
                  disabled={!lightOn}
                  className="flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-lg text-sm font-semibold cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-45 disabled:cursor-default whitespace-nowrap"
                  style={{
                    backgroundColor: bt.ctaBg,
                    color: bt.ctaText,
                  }}
                >
                  <LightbulbOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Switch off the light</span>
                </button>

                <button
                  type="button"
                  onClick={handleRestartExperiment}
                  disabled={lightOn}
                  className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-lg text-xs sm:text-sm font-medium border cursor-pointer transition-opacity hover:opacity-85 disabled:opacity-40 disabled:cursor-default whitespace-nowrap"
                  style={{
                    borderColor: bt.borderStrong,
                    color: bt.text,
                    backgroundColor: 'transparent',
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Restart experiment</span>
                </button>
              </div>

              {/* Immediate Discovery Prompt after switching off the light */}
              {!lightOn && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border px-4 py-3 text-xs sm:text-sm leading-relaxed"
                  style={{
                    backgroundColor: bt.isNight
                      ? `${bt.nightAccent}14`
                      : `${bt.dayAccent}10`,
                    borderColor: bt.isNight
                      ? `${bt.nightAccent}45`
                      : `${bt.dayAccent}38`,
                    color: bt.text,
                  }}
                >
                  {hasTestedBrightening ? (
                    <span>
                      The simulated glow emission stayed unchanged — brightening
                      the surroundings only reduced its contrast against the
                      stone.
                    </span>
                  ) : (
                    <span className="font-medium">
                      Now brighten the surroundings. Can you still see the glow?
                    </span>
                  )}
                </div>
              )}
              {/* Viewing Distance Switcher: 10 cm / 30 cm / 1 m */}
              <div
                className="pt-4 border-t space-y-2"
                style={{ borderColor: bt.border }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold">Viewing distance</span>
                  <span
                    className="font-mono-spec text-[11px]"
                    style={{ color: bt.subtle }}
                  >
                    {distanceMeta.label}
                  </span>
                </div>
                <div
                  className="grid grid-cols-3 gap-2"
                  role="group"
                  aria-label="Viewing distance"
                >
                  {(['10cm', '30cm', '1m'] as ViewingDistance[]).map((dist) => {
                    const meta = VIEWING_DISTANCE_META[dist];
                    const active = viewingDistance === dist;
                    return (
                      <button
                        key={dist}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setViewingDistance(dist)}
                        className="min-h-[42px] px-2.5 rounded-lg text-xs font-mono-spec border transition-colors cursor-pointer"
                        style={{
                          borderColor: active ? bt.accent : bt.borderStrong,
                          backgroundColor: active
                            ? bt.isNight
                              ? `${bt.nightAccent}1A`
                              : `${bt.dayAccent}12`
                            : 'transparent',
                          color: bt.text,
                          fontWeight: active ? 600 : 500,
                        }}
                      >
                        {meta.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Glowsand Dosage Ratio Selector (15 g/kg Standard vs 30 g/kg MAX) */}
            <div
              className="pt-5 border-t space-y-2.5"
              style={{ borderColor: bt.border }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold">Glowsand ratio</span>
                <span
                  className="font-mono-spec text-[11px]"
                  style={{ color: bt.subtle }}
                >
                  {dosageGrams} g / 1 kg ({(dosageGrams / 10).toFixed(1)}%)
                </span>
              </div>
              <div
                className="grid grid-cols-2 gap-2"
                role="group"
                aria-label="Glowsand dosage ratio"
              >
                <button
                  type="button"
                  aria-pressed={dosageGrams === 15}
                  onClick={() => {
                    setDosageGrams(15);
                    if (selectedPresetId === '1-30') setSelectedPresetId('1-15');
                    if (selectedPresetId === 'mix-30') setSelectedPresetId('3-15');
                    if (selectedPresetId === '1-5' || selectedPresetId === '1-10') {
                      setSelectedPresetId('1-15');
                    }
                  }}
                  className="min-h-[44px] px-3 rounded-lg text-xs font-mono-spec border transition-colors cursor-pointer"
                  style={{
                    borderColor: dosageGrams === 15 ? bt.accent : bt.borderStrong,
                    backgroundColor:
                      dosageGrams === 15
                        ? bt.isNight
                          ? `${bt.nightAccent}1A`
                          : `${bt.dayAccent}12`
                        : 'transparent',
                    color: bt.text,
                    fontWeight: dosageGrams === 15 ? 600 : 500,
                  }}
                >
                  15 g/kg · Standard (1.5%)
                </button>
                <button
                  type="button"
                  aria-pressed={dosageGrams === 30}
                  onClick={() => {
                    setDosageGrams(30);
                    setSelectedPresetId(customMixColors ? 'mix-30' : '1-30');
                  }}
                  className="min-h-[44px] px-3 rounded-lg text-xs font-mono-spec border transition-colors cursor-pointer"
                  style={{
                    borderColor: dosageGrams === 30 ? bt.accent : bt.borderStrong,
                    backgroundColor:
                      dosageGrams === 30
                        ? bt.isNight
                          ? `${bt.nightAccent}1A`
                          : `${bt.dayAccent}12`
                        : 'transparent',
                    color: bt.text,
                    fontWeight: dosageGrams === 30 ? 600 : 500,
                  }}
                >
                  30 g/kg · MAX (3.0%)
                </button>
              </div>
            </div>

            {/* Surrounding Light Slider (Contrast Only, Same Emission) */}
            <div
              className="pt-5 border-t space-y-2.5"
              style={{ borderColor: bt.border }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="exp-surrounding-light"
                  className="text-sm font-semibold"
                >
                  Surrounding light
                </label>
                <span
                  className="font-mono-spec text-[11px]"
                  style={{ color: bt.subtle }}
                >
                  {lightOn
                    ? 'Switch off light first'
                    : surroundingLight < 35
                    ? 'Dark surroundings'
                    : surroundingLight < 70
                    ? 'Dim surroundings'
                    : 'Bright surroundings'}
                </span>
              </div>

              <RhombusRangeSlider
                id="exp-surrounding-light"
                min={0}
                max={100}
                step={1}
                disabled={lightOn}
                value={surroundingLight}
                onChange={handleSurroundingChange}
                accentColor={bt.isNight ? bt.accent : bt.text}
                trackColor={bt.borderStrong}
                thumbFill={bt.isNight ? '#050505' : '#F4F4F0'}
                ariaValueText={
                  surroundingLight < 35
                    ? 'Dark surroundings'
                    : surroundingLight < 70
                    ? 'Medium surrounding light'
                    : 'Bright surroundings'
                }
              />

              <div
                className="flex items-center justify-between font-mono-spec text-[11px]"
                style={{ color: bt.subtle }}
              >
                <span>Dark</span>
                <span>Bright</span>
              </div>

              <p
                className="text-xs sm:text-[13px] leading-relaxed pt-1"
                style={{ color: bt.muted }}
              >
                Darker surroundings make the same glow easier to see.
              </p>
            </div>

            {/* Time After Switch-Off Slider (Just switched off -> Later) */}
            <div
              className="pt-5 border-t space-y-2.5"
              style={{ borderColor: bt.border }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="exp-time-after"
                  className="text-sm font-semibold"
                >
                  Time after switch-off
                </label>
                <span
                  className="font-mono-spec text-[11px]"
                  style={{ color: bt.subtle }}
                >
                  {lightOn
                    ? 'Waiting for switch-off'
                    : timeAfterSwitchOff < 20
                    ? 'Just switched off'
                    : timeAfterSwitchOff < 70
                    ? 'Gradually fading'
                    : 'Later'}
                </span>
              </div>

              <RhombusRangeSlider
                id="exp-time-after"
                min={0}
                max={100}
                step={1}
                disabled={lightOn}
                value={timeAfterSwitchOff}
                onChange={setTimeAfterSwitchOff}
                accentColor={bt.isNight ? bt.accent : bt.text}
                trackColor={bt.borderStrong}
                thumbFill={bt.isNight ? '#050505' : '#F4F4F0'}
                ariaValueText={
                  timeAfterSwitchOff < 20
                    ? 'Just switched off'
                    : timeAfterSwitchOff < 70
                    ? 'Fading'
                    : 'Later'
                }
              />

              <div
                className="flex items-center justify-between font-mono-spec text-[11px]"
                style={{ color: bt.subtle }}
              >
                <span>Just switched off</span>
                <span>Later</span>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================
            INTERACTIVE 7-CARD ROMBI DOSEERIMIS- JA VÄRVISEGU VALIJA (VARIANT B)
        ================================================================= */}
        <RhombusSectionDivider
          lineColor={bt.border}
          accentColor={bt.isNight ? bt.accent : bt.text}
          className="mt-10 sm:mt-14"
        />

        <div className="mt-7 sm:mt-9">
          <RhombusDosageLegend
            isNight={bt.isNight}
            surfaceBg={bt.isNight ? '#090B0E' : bt.surfaceAlt}
            cardBg={bt.isNight ? '#10141A' : bt.surface}
            borderColor={bt.border}
            textColor={bt.text}
            mutedColor={bt.muted}
            accentColor={bt.isNight ? bt.accent : bt.text}
            selectedId={selectedPresetId}
            onSelectPreset={handleSelectDosagePreset}
            helperHint="Click any recipe — the stone surface above updates crystal density and color blend live"
          />
        </div>

        {/* =================================================================
            SCIENTIFIC 3-STEP EXPLANATION (Brand Hairline Grid)
        ================================================================= */}
        <div
          className={`mt-10 sm:mt-12 grid gap-6 sm:gap-8 ${
            isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {[
            {
              num: '01',
              icon: 'zero-electricity' as MillionGlowIconId,
              title: 'Absorb',
              body: 'The photoluminescent grains absorb energy from suitable light.',
            },
            {
              num: '02',
              icon: 'mineral-grain' as MillionGlowIconId,
              title: 'Store',
              body: 'Some of that energy is temporarily stored in the material.',
            },
            {
              num: '03',
              icon: 'glow-technology' as MillionGlowIconId,
              title: 'Glow & fade',
              body: 'After the light source is switched off, the grains continue to emit light. The glow gradually fades.',
            },
          ].map((step) => (
            <div
              key={step.num}
              className="pt-5 border-t transition-colors"
              style={{
                borderColor: bt.border,
              }}
            >
              <div className="flex items-center gap-2.5">
                <MillionGlowIcon
                  name={step.icon}
                  size={24}
                  strokeWidth={1.3}
                  color={bt.text}
                  accentColor={bt.accent}
                />
                <span
                  className="font-mono-spec text-xs tracking-[0.14em]"
                  style={{ color: bt.subtle }}
                >
                  {step.num}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em]">
                {step.title}
              </h3>
              <p
                className="mt-2 text-sm leading-[1.65]"
                style={{ color: bt.muted }}
              >
                {step.body}
              </p>
            </div>
          ))}
        </div>

        {/* =================================================================
            REAL DISTANCE PHOTOGRAPHY PROOF (10 cm · 30 cm · 1 m) + SAMPLE CTA
        ================================================================= */}
        <div
          className="mt-10 sm:mt-12 rounded-xl border p-5 sm:p-6 space-y-5"
          style={{
            backgroundColor: bt.surface,
            borderColor: bt.border,
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div
                className="font-brand-tag text-[10.5px] tracking-[0.14em]"
                style={{ color: bt.accent }}
              >
                Real photographs at three distances · 10 cm · 30 cm · 1 m (5 g + 5 g + 5 g mix = 15 g/kg)
              </div>
              <p className="mt-1 text-sm sm:text-base font-medium">
                How 1.0–1.6 mm photoluminescent stone (15 g/kg · 3-color mix) looks in real life across viewing distances
              </p>
            </div>
            <span
              className="font-mono-spec text-[11px]"
              style={{ color: bt.subtle }}
            >
              Click any photo to match the live simulation 1:1 above
            </span>
          </div>

          <div
            className={`grid gap-3.5 ${
              isMobile ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {[
              {
                id: 'real-10cm-day',
                dist: '10cm' as ViewingDistance,
                mode: 'day' as const,
                badge: '10 cm · Daylight',
                caption: '5g+5g+5g · natural off-white crystals in dark stone',
                src: REAL_PHOTOS.macro10cmDay,
                imgClass: 'w-full h-full object-cover',
                alt: 'Real macro photograph at 10 cm in daylight: 15 g/kg (5g+5g+5g) dark mineral plaster with off-white crystal grains',
              },
              {
                id: 'real-10cm-night',
                dist: '10cm' as ViewingDistance,
                mode: 'night' as const,
                badge: '10 cm · Full Darkness',
                caption: '5g+5g+5g · sharp faceted crystals',
                src: REAL_PHOTOS.macro10cmNight,
                imgClass: 'w-full h-full object-cover',
                alt: 'Real macro photograph at 10 cm in complete darkness: 5g PYG + 5g PSB + 5g PBL crystal chips on pitch-black background',
              },
              {
                id: 'real-30cm-night',
                dist: '30cm' as ViewingDistance,
                mode: 'night' as const,
                badge: '30 cm · Full Darkness',
                caption: '5g+5g+5g · dense starfield rhythm',
                src: REAL_PHOTOS.distance30cmNight,
                imgClass:
                  'w-full h-full object-cover object-[50%_49%] scale-[1.52]',
                alt: 'Real photograph at 30 cm in complete darkness: 15 g/kg 3-color mix crystal density on sample panel',
              },
              {
                id: 'real-1m-night',
                dist: '1m' as ViewingDistance,
                mode: 'night' as const,
                badge: '1 m · Full Darkness',
                caption: '5g+5g+5g · fine starlight pinpoints',
                src: REAL_PHOTOS.distance1mNight,
                imgClass:
                  'w-full h-full object-cover object-[51%_48%] scale-[3.18]',
                alt: 'Real photograph at 1 m in complete darkness: fine single-pixel 15 g/kg glowing starlight points on dark plaster',
              },
            ].map((photo) => {
              const isMatched =
                viewingDistance === photo.dist &&
                (photo.mode === 'day' ? lightOn : !lightOn);
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => handleSyncToRealPhoto(photo.dist, photo.mode)}
                  className="text-left group rounded-lg border overflow-hidden cursor-pointer transition-colors"
                  style={{
                    borderColor: isMatched ? bt.accent : bt.border,
                    backgroundColor: '#020304',
                  }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-black">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      className={`${photo.imgClass} transition-transform duration-300 group-hover:brightness-110`}
                    />
                    <div className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 font-mono-spec text-[10px] text-[#F4F4F0]">
                      {photo.badge}
                    </div>
                  </div>
                  <div
                    className="px-3 py-2 text-[11px] leading-snug"
                    style={{
                      backgroundColor: bt.surfaceAlt,
                      color: bt.muted,
                    }}
                  >
                    {photo.caption}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className={`pt-4 border-t flex gap-4 ${
              isMobile
                ? 'flex-col items-start'
                : 'flex-col md:flex-row md:items-center justify-between'
            }`}
            style={{ borderColor: bt.border }}
          >
            <div className="min-w-0">
              <div
                className="font-mono-spec text-[11px]"
                style={{ color: bt.subtle }}
              >
                Unedited real material photographs · 3-color mix (PYG + PSB + PBL)
              </div>
              <p className="mt-1 text-sm sm:text-base font-medium">
                See real photoluminescent stone in your own light.
              </p>
            </div>

            <button
              type="button"
              onClick={handleProductCta}
              className={`inline-flex items-center justify-center gap-2 px-6 min-h-[44px] rounded-md text-sm font-semibold cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 ${
                isMobile ? 'w-full' : ''
              }`}
              style={{
                backgroundColor: bt.ctaBg,
                color: bt.ctaText,
              }}
            >
              <span>
                {isSamplePurchasable
                  ? 'Shop material samples'
                  : 'Request a material sample'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
