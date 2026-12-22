import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Eraser,
  Flashlight,
  Lightbulb,
  LightbulbOff,
  Pencil,
  Volume2,
  VolumeX,
  Wand2,
} from 'lucide-react';
import { LabComposerSelection, NightComposerLab } from './NightComposerLab';
import { MosaicMaterialLab } from './MosaicMaterialLab';
import { MWStarSwatchIcon } from './GeometricTypography';
import { SunlightToStarlightSection } from './SunlightToStarlightSection';
import {
  getGlowHex,
  getNightSurfaceHex,
  GlowAccent,
  LogoConceptId,
  LogoInkTone,
  MillionGlowLogoSvg,
  NightSurface,
  SurfaceTheme,
} from './MillionGlowLogos';
import { NightSoundscape } from '../utils/nightSoundscape';
import { ResilientImage } from './MockupShowcase';
import { WebsiteGlowToneId } from '../data/storeCatalog';
import { PhotoluminescentSceneComposite } from './PhotoluminescentSceneComposite';
import {
  RhombusRangeSlider,
  RhombusSliderHandle,
} from './website/Brand60Elements';

interface ExperienceLabViewProps {
  concept: LogoConceptId;
  theme: SurfaceTheme;
  onChangeTheme: (theme: SurfaceTheme) => void;
  glowAccent: GlowAccent;
  nightSurface: NightSurface;
  logoInk: LogoInkTone;
  publicMode?: boolean;
  onOpenShop?: () => void;
  onOpenSampleKit?: () => void;
  onOpenProductWithTone?: (slug: string, variantId?: string) => void;
  onOpenProWithPrefill?: (materialNote: string, source: string) => void;
  onSyncGlowTone?: (tone: WebsiteGlowToneId) => void;
}

type StoneTool = 'torch' | 'draw';
type LabGlowColor = 'mix' | 'yellow-green' | 'blue-green' | 'pure-blue';

interface GlowColorOption {
  id: LabGlowColor;
  label: string;
  code: string;
  hex: string;
  rgb: [number, number, number];
}

const LAB_GLOW_OPTIONS: GlowColorOption[] = [
  {
    id: 'mix',
    label: 'Mix',
    code: 'MIX',
    hex: '#1CCEC8',
    rgb: [28, 206, 200],
  },
  {
    id: 'yellow-green',
    label: 'Meadow',
    code: 'PYG',
    hex: '#70F53A',
    rgb: [112, 245, 58],
  },
  {
    id: 'blue-green',
    label: 'Lagoon',
    code: 'PSB',
    hex: '#1CCEC8',
    rgb: [28, 206, 200],
  },
  {
    id: 'pure-blue',
    label: 'Deep Blue',
    code: 'PBL',
    hex: '#2A7EE8',
    rgb: [42, 126, 232],
  },
];

// Calibrated directly to real 10 cm / 30 cm / 1 m 3-color mix photographs
const MIX_RGBS: [number, number, number][] = [
  [112, 245, 58], // PYG Meadow (lime-emerald)
  [28, 206, 200], // PSB Lagoon (aqua-turquoise)
  [42, 126, 232], // PBL Deep Blue (cobalt)
];

interface MineralStone {
  x: number; // 0..1 normalized
  y: number; // 0..1 normalized
  r: number; // base radius px
  shade: number; // 0..1 stone gray lightness
  angle: number;
  aspect: number;
  phosphorRoll: number; // 0..1 deterministic roll compared against dosageGrams / 1000
  mixIdx: number;
  charge: number; // 0..1 current photoluminescence
  decayRate: number; // per second
}

interface DrawnStone {
  x: number; // 0..1 normalized
  y: number; // 0..1 normalized
  r: number;
  angle: number;
  aspect: number;
  rgb: [number, number, number];
  phase: number;
}

function resolveGlowRgb(
  colorId: LabGlowColor,
  mixIndex: number
): [number, number, number] {
  if (colorId === 'mix') {
    return MIX_RGBS[mixIndex % MIX_RGBS.length];
  }
  const found = LAB_GLOW_OPTIONS.find((o) => o.id === colorId);
  return found ? found.rgb : [56, 242, 255];
}

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const ExperienceLabView: React.FC<ExperienceLabViewProps> = ({
  concept,
  theme,
  onChangeTheme,
  glowAccent,
  nightSurface,
  logoInk,
  publicMode = false,
  onOpenShop,
  onOpenSampleKit,
  onOpenProductWithTone,
  onOpenProWithPrefill,
  onSyncGlowTone,
}) => {
  // Global lab atmosphere states
  const [lightsOff, setLightsOff] = useState<boolean>(theme === 'night');
  const [soundOn, setSoundOn] = useState<boolean>(false);
  const [spaceIntent, setSpaceIntent] = useState<string>('Facade or plinth');

  // Interactive Stone Canvas (Torch / Draw / Sweep)
  const [tool, setTool] = useState<StoneTool>('torch');
  const [labGlowColor, setLabGlowColor] = useState<LabGlowColor>('mix');
  const [dosageGrams, setDosageGrams] = useState<15 | 30>(15);
  const [drawnCount, setDrawnCount] = useState<number>(0);
  const [isSweeping, setIsSweeping] = useState<boolean>(false);

  // Day / Night Reveal Slider
  const [splitPercent, setSplitPercent] = useState<number>(52);
  const [sliderScene, setSliderScene] = useState<'plaster' | 'facade'>('plaster');
  const sliderContainerRef = useRef<HTMLDivElement | null>(null);
  const draggingSliderRef = useRef<boolean>(false);

  // Refs for Torch/Draw Canvas
  const stoneCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const stonesRef = useRef<MineralStone[]>([]);
  const drawnStonesRef = useRef<DrawnStone[]>([]);
  const pointerOnStoneRef = useRef<{ x: number; y: number; active: boolean; down: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
    down: false,
  });
  const sweepRef = useRef<{ active: boolean; progress: number }>({
    active: false,
    progress: 0,
  });
  const toolRef = useRef<StoneTool>(tool);
  const labGlowRef = useRef<LabGlowColor>(labGlowColor);
  const dosageGramsRef = useRef<15 | 30>(dosageGrams);
  const lightsOffRef = useRef<boolean>(lightsOff);

  // Soundscape instance ref
  const soundscapeRef = useRef<NightSoundscape | null>(null);

  useEffect(() => {
    toolRef.current = tool;
  }, [tool]);

  useEffect(() => {
    labGlowRef.current = labGlowColor;
  }, [labGlowColor]);

  useEffect(() => {
    dosageGramsRef.current = dosageGrams;
  }, [dosageGrams]);

  useEffect(() => {
    lightsOffRef.current = lightsOff;
  }, [lightsOff]);

  // Teardown soundscape on unmount
  useEffect(() => {
    return () => {
      soundscapeRef.current?.stop();
    };
  }, []);

  // Toggle lights manually
  const handleToggleLights = () => {
    const nextOff = !lightsOff;
    setLightsOff(nextOff);
    onChangeTheme(nextOff ? 'night' : 'day');
    if (!nextOff && soundOn) {
      soundscapeRef.current?.stop();
      setSoundOn(false);
    }
  };

  // Listen to the night: starts ONLY on click AND turns lights off
  const handleToggleNightSound = () => {
    if (!soundOn) {
      if (!soundscapeRef.current) {
        soundscapeRef.current = new NightSoundscape();
      }
      soundscapeRef.current.start();
      setSoundOn(true);
      setLightsOff(true);
      onChangeTheme('night');
    } else {
      soundscapeRef.current?.stop();
      setSoundOn(false);
    }
  };

  // =========================================================================
  // 1. TORCH / DRAW / SWEEP INTERACTIVE STONE CANVAS
  // =========================================================================
  useEffect(() => {
    const canvas = stoneCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Generate authentic fine 1.0-1.6 mm mineral aggregate bed once
    if (stonesRef.current.length === 0) {
      const rand = seededRandom(20261129);
      const count = 3200;
      const list: MineralStone[] = [];
      for (let i = 0; i < count; i++) {
        const phosphorRoll = rand();
        list.push({
          x: rand(),
          y: rand(),
          r: 0.9 + rand() * 1.9,
          shade: 0.14 + rand() * 0.24,
          angle: rand() * Math.PI,
          aspect: 0.64 + rand() * 0.48,
          phosphorRoll,
          mixIdx: Math.floor(rand() * 3),
          charge: phosphorRoll < 0.03 ? rand() * 0.06 : 0,
          decayRate: 0.13 + rand() * 0.09, // ~5-7s slow natural fade
        });
      }
      stonesRef.current = list;
    }

    let width = 800;
    let height = 450;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(260, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTime = performance.now();

    const drawLoop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const ptr = pointerOnStoneRef.current;
      const sweep = sweepRef.current;

      // Advance automated sweep light beam
      let beamX = -1;
      let beamY = 0.5;
      let beamRadius = 0;
      let hasBeam = false;

      if (sweep.active) {
        sweep.progress += dt / 2.7; // 2.7s smooth sweep across surface
        if (sweep.progress >= 1.15) {
          sweep.active = false;
          sweep.progress = 0;
          setIsSweeping(false);
        } else {
          hasBeam = true;
          beamX = -0.08 + sweep.progress * 1.16;
          beamY = 0.5 + Math.sin(sweep.progress * Math.PI * 2) * 0.16;
          beamRadius = Math.max(width, height) * 0.19;
        }
      } else if (ptr.active && toolRef.current === 'torch') {
        hasBeam = true;
        beamX = ptr.x;
        beamY = ptr.y;
        beamRadius = Math.min(width, height) * 0.24;
      }

      const beamPxX = beamX * width;
      const beamPxY = beamY * height;

      // Base mineral plaster bed background (true pitch-black in dark mode matching real photos)
      const baseColor = lightsOffRef.current
        ? nightSurface === 'midnight'
          ? '#05080D'
          : '#020304'
        : '#181A1F';
      ctx.fillStyle = baseColor;
      ctx.fillRect(0, 0, width, height);

      // Subtle ambient radial depth
      const ambientGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        width * 0.1,
        width * 0.5,
        height * 0.5,
        width * 0.72
      );
      ambientGrad.addColorStop(0, 'rgba(255,255,255,0.03)');
      ambientGrad.addColorStop(1, 'rgba(0,0,0,0.35)');
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, width, height);

      // Render stone grains & update photoluminescent charge memory
      // Real-photo-calibrated ~25 cm stone frame: ~670 active glowing crystals at 15 g/kg (5g+5g+5g), ~1,340 at 30 g/kg MAX
      const stones = stonesRef.current;
      const glowMode = labGlowRef.current;
      const dosageThreshold = (dosageGramsRef.current / 30) * 0.42;
      const beamRadiusSq = beamRadius * beamRadius;

      for (let i = 0; i < stones.length; i++) {
        const st = stones[i];
        const sx = st.x * width;
        const sy = st.y * height;
        const isPhosphor = st.phosphorRoll < dosageThreshold;

        let directLight = 0;
        if (hasBeam) {
          const dx = sx - beamPxX;
          const dy = sy - beamPxY;
          const distSq = dx * dx + dy * dy;
          if (distSq < beamRadiusSq) {
            const falloff = 1 - Math.sqrt(distSq) / beamRadius;
            directLight = falloff * falloff;
            if (isPhosphor) {
              // Stone remembers where light touched!
              const target = Math.min(1, st.charge + directLight * dt * 7.2);
              st.charge = Math.max(st.charge, target);
            }
          }
        }

        // Slow natural exponential afterglow decay
        if (isPhosphor && st.charge > 0.004) {
          st.charge = Math.max(0, st.charge - st.charge * st.decayRate * dt - 0.028 * dt);
        }

        // Base matte stone chip shading (natural ivory phosphor grains in daylight)
        const baseLum = Math.round(
          (lightsOffRef.current ? 4 : 36) +
            st.shade * (lightsOffRef.current ? 12 : 52) +
            directLight * 78
        );
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(st.angle);
        ctx.fillStyle =
          !lightsOffRef.current && isPhosphor
            ? 'rgb(240, 236, 226)'
            : `rgb(${baseLum}, ${baseLum + 1}, ${baseLum + 3})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, st.r, st.r * st.aspect, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Render photoluminescent glow if stone is charged (crisp real-photo mineral chip, minimal micro-corona)
        if (isPhosphor && st.charge > 0.025) {
          const [r, g, b] = resolveGlowRgb(glowMode, st.mixIdx);
          const intensity = Math.pow(st.charge, 0.85);
          const glowR = st.r * (1.22 + intensity * 0.45);

          const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
          halo.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.28 * intensity})`);
          halo.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${0.06 * intensity})`);
          halo.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
          ctx.fill();

          // Crisp saturated mineral crystal chip
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(st.angle);
          ctx.fillStyle = `rgba(${Math.min(255, r + 28)}, ${Math.min(
            255,
            g + 28
          )}, ${Math.min(255, b + 28)}, ${0.96 * intensity})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, Math.max(0.95, st.r * 0.88), Math.max(0.85, st.r * st.aspect * 0.88), 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Render user-drawn glowing stones (persistent until Clear — crisp mineral crystal geometry)
      const drawn = drawnStonesRef.current;
      if (drawn.length > 0) {
        const tSec = now * 0.001;
        for (let i = 0; i < drawn.length; i++) {
          const d = drawn[i];
          const dx = d.x * width;
          const dy = d.y * height;
          const [r, g, b] = d.rgb;
          const shimmer = 0.88 + 0.12 * Math.sin(tSec * 1.45 + d.phase);
          const haloR = d.r * 1.65;

          const grad = ctx.createRadialGradient(dx, dy, 0, dx, dy, haloR);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.32 * shimmer})`);
          grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${0.08 * shimmer})`);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(dx, dy, haloR, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.translate(dx, dy);
          ctx.rotate(d.angle);
          ctx.fillStyle = `rgba(${Math.min(255, r + 32)}, ${Math.min(
            255,
            g + 32
          )}, ${Math.min(255, b + 32)}, ${0.96 * shimmer})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, d.r, d.r * d.aspect, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Render active Torch or Sweep beam light cone on top
      if (hasBeam) {
        const torchGrad = ctx.createRadialGradient(
          beamPxX,
          beamPxY,
          2,
          beamPxX,
          beamPxY,
          beamRadius
        );
        torchGrad.addColorStop(0, 'rgba(255, 250, 235, 0.24)');
        torchGrad.addColorStop(0.35, 'rgba(220, 242, 255, 0.11)');
        torchGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = torchGrad;
        ctx.beginPath();
        ctx.arc(beamPxX, beamPxY, beamRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(drawLoop);
    };

    rafId = window.requestAnimationFrame(drawLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [nightSurface]);

  const placeDrawnStonesAt = useCallback((normX: number, normY: number) => {
    const mode = labGlowRef.current;
    const count = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const spreadX = (Math.random() - 0.5) * 0.032;
      const spreadY = (Math.random() - 0.5) * 0.052;
      const nx = Math.min(0.99, Math.max(0.01, normX + spreadX));
      const ny = Math.min(0.99, Math.max(0.01, normY + spreadY));
      drawnStonesRef.current.push({
        x: nx,
        y: ny,
        r: 1.6 + Math.random() * 2.4,
        angle: Math.random() * Math.PI,
        aspect: 0.6 + Math.random() * 0.5,
        rgb: resolveGlowRgb(mode, Math.floor(Math.random() * 3)),
        phase: Math.random() * Math.PI * 2,
      });
    }
    if (drawnStonesRef.current.length > 900) {
      drawnStonesRef.current.splice(0, drawnStonesRef.current.length - 900);
    }
    setDrawnCount(drawnStonesRef.current.length);
  }, []);

  const getNormalizedStoneCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
    };
  };

  const handleStonePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = getNormalizedStoneCoords(e);
    pointerOnStoneRef.current = { x, y, active: true, down: true };
    if (tool === 'draw') {
      placeDrawnStonesAt(x, y);
    }
  };

  const handleStonePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const { x, y } = getNormalizedStoneCoords(e);
    const wasDown = pointerOnStoneRef.current.down;
    pointerOnStoneRef.current = { x, y, active: true, down: wasDown };
    if (tool === 'draw' && wasDown) {
      placeDrawnStonesAt(x, y);
    }
  };

  const handleStonePointerUp = () => {
    pointerOnStoneRef.current.down = false;
  };

  const handleStonePointerLeave = () => {
    pointerOnStoneRef.current.active = false;
    pointerOnStoneRef.current.down = false;
  };

  const handleSweepTheLight = () => {
    sweepRef.current = { active: true, progress: 0 };
    setIsSweeping(true);
  };

  const handleClearDrawnStones = () => {
    drawnStonesRef.current = [];
    setDrawnCount(0);
    // Also gently dim torch charge so canvas looks cleanly reset
    for (const st of stonesRef.current) {
      st.charge = 0;
    }
  };

  // =========================================================================
  // 2. DAY / NIGHT REVEAL SLIDER POINTER HANDLING
  // =========================================================================
  const updateSplitFromClientX = useCallback((clientX: number) => {
    const container = sliderContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.min(98, Math.max(2, Math.round(pct))));
  }, []);

  const handleSliderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingSliderRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handleSliderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingSliderRef.current) return;
    updateSplitFromClientX(e.clientX);
  };

  const handleSliderPointerUp = () => {
    draggingSliderRef.current = false;
  };

  const activeNightAccent = getGlowHex(glowAccent, 'night');
  const nightBgHex = getNightSurfaceHex(nightSurface);

  const mapLabColorToVariant = (
    color: LabGlowColor | 'pyg' | 'pbg' | 'psb',
    baseStone: 'black' | 'white' | 'blue' | 'green' = 'black'
  ): string | undefined => {
    if (baseStone === 'white' && (color === 'pbg' || color === 'blue-green')) {
      return 'm9-bialy-bg';
    }
    if (color === 'yellow-green' || color === 'pyg') return 'm9-czarny-yg';
    if (color === 'pure-blue' || color === 'psb') return 'm9-czarny-pb';
    if (color === 'blue-green' || color === 'pbg') return 'm9-czarny-bg';
    return 'm9-czarny-bg';
  };

  const handleComposerProduct = (sel: LabComposerSelection) => {
    const mappedTone: WebsiteGlowToneId =
      sel.glowMix === 'pyg'
        ? 'yellow-green'
        : sel.glowMix === 'psb'
        ? 'pure-blue'
        : sel.glowMix === 'pbg'
        ? 'blue-green'
        : 'mix';
    onSyncGlowTone?.(mappedTone);
    const variantId = mapLabColorToVariant(sel.glowMix, sel.baseStone);
    onOpenProductWithTone?.('dekoratiivne-mosaiikviimistlus-m9', variantId);
  };

  const handleComposerProject = (sel: LabComposerSelection) => {
    const surfaceName =
      sel.surfaceKind === 'mosaic' ? 'Mosaic Finish (1.0–1.6 mm)' : 'Luminous Sand (Prototype)';
    const note = `${spaceIntent} · ${surfaceName}, base stone: ${sel.baseStoneLabel}, tone: ${sel.glowLabel}, ratio: ${sel.grams} g / 1 kg (${((sel.grams / 1000) * 100).toFixed(1)}%)`;
    onOpenProWithPrefill?.(note, 'Million Glow Lab (Mix Composer)');
  };

  const handleTorchNextStep = () => {
    const selectedOpt =
      LAB_GLOW_OPTIONS.find((o) => o.id === labGlowColor) ?? LAB_GLOW_OPTIONS[0];
    onSyncGlowTone?.(labGlowColor);
    if (labGlowColor === 'mix') {
      onOpenSampleKit?.();
    } else {
      onOpenProductWithTone?.(
        'dekoratiivne-mosaiikviimistlus-m9',
        mapLabColorToVariant(labGlowColor, 'black')
      );
    }
    void selectedOpt;
  };

  const SPACE_INTENTS: {
    label: string;
    hint: string;
  }[] = [
    {
      label: 'Facade or plinth',
      hint: 'Suggested: Decorative Mosaic Finish M9 (1.00–1.60 mm) or Material Sample Kit.',
    },
    {
      label: 'Interior feature wall',
      hint: 'Suggested: Material Sample Kit for light testing or M9 Mosaic Finish.',
    },
    {
      label: 'Garden path or terrace',
      hint: 'Suggested: Firefly Stones luminous decorative stones (1 kg).',
    },
    {
      label: 'Large architectural project',
      hint: 'Suggested: M10 project quote and bespoke architectural sample boards.',
    },
  ];

  const activeIntentMeta =
    SPACE_INTENTS.find((s) => s.label === spaceIntent) ?? SPACE_INTENTS[0];

  return (
    <div className="py-10 lg:py-12 relative">
      {/* ===================================================================
          00. HYPER-REALISTIC MOSAIC & LUMINOUS SAND MATERIAL LAB
      =================================================================== */}
      <div className="mb-14 pb-12 border-b border-black/15 dark:border-white/15">
        <MosaicMaterialLab
          theme={theme}
          glowAccent={glowAccent}
          logoInk={logoInk}
          onRequestSampleQuote={onOpenProWithPrefill}
        />
      </div>

      {/* ===================================================================
          MILLION GLOW LAB HEADER — FIRST QUESTION
      =================================================================== */}
      <section className="mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-[#35393E] dark:text-[#C8D0DA]">
              Million Glow Lab · Light &amp; Material Experiments
            </p>
            <h1 className="mt-2 text-xl sm:text-[28px] lg:text-[32px] font-light leading-[1.18] text-[#050505] dark:text-[#F4F4F0] text-balance">
              What do you want to reveal in the dark?
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#2B2E31] dark:text-[#C8D0DA] max-w-2xl">
              Explore base stones, glow tones, and light charging. Every digital preview is clearly marked as a simulation alongside real material photography for reference.
            </p>
          </div>

          {/* Optional Atmosphere Controls — Sound OFF by default */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              aria-pressed={soundOn}
              onClick={handleToggleNightSound}
              className={`inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                soundOn
                  ? 'border-transparent text-[#050505]'
                  : 'border-black/30 dark:border-white/35 bg-white dark:bg-[#16212C] text-[#050505] dark:text-[#F4F4F0] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
              style={
                soundOn
                  ? { backgroundColor: '#38F2FF' }
                  : undefined
              }
            >
              {soundOn ? (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {soundOn ? 'Night Soundscape On · Stop' : 'Enable Night Soundscape'}
              </span>
            </button>

            <button
              type="button"
              aria-pressed={lightsOff}
              onClick={handleToggleLights}
              className={`inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lightsOff
                  ? 'border-white/35 bg-[#16212C] text-[#F4F4F0]'
                  : 'border-black/30 bg-white text-[#050505]'
              }`}
            >
              {lightsOff ? (
                <LightbulbOff className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{lightsOff ? 'Switch on the light' : 'Switch off the light'}</span>
            </button>
          </div>
        </div>

        {/* Space Intent Selector */}
        <div className="mt-6 pt-5 border-t border-black/15 dark:border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Select surface or space">
            {SPACE_INTENTS.map((item) => {
              const active = spaceIntent === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSpaceIntent(item.label)}
                  className={`inline-flex items-center gap-2 px-3.5 min-h-[44px] rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#050505] bg-[#050505] text-[#F4F4F0] dark:border-[#38F2FF] dark:bg-[#38F2FF] dark:text-[#050505] font-semibold'
                      : 'border-black/25 dark:border-white/25 text-[#2B2E31] dark:text-[#C8D0DA] hover:border-black/45 dark:hover:border-white/45'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#2B2E31] dark:text-[#C8D0DA]">
            <span>{activeIntentMeta.hint}</span>
            {spaceIntent === 'Garden path or terrace' && onOpenProductWithTone && (
              <button
                type="button"
                onClick={() => onOpenProductWithTone('firefly-stones-dekoratiivkivid')}
                className="inline-flex items-center min-h-[44px] font-semibold underline underline-offset-4 text-[#00515C] dark:text-[#38F2FF] cursor-pointer whitespace-nowrap"
              >
                View Firefly Stones
              </button>
            )}
            {spaceIntent === 'Large architectural project' && onOpenProWithPrefill && (
              <button
                type="button"
                onClick={() =>
                  onOpenProWithPrefill(
                    'Large architectural project · M10 facade system and bespoke sample boards',
                    'Million Glow Lab'
                  )
                }
                className="inline-flex items-center min-h-[44px] font-semibold underline underline-offset-4 text-[#00515C] dark:text-[#38F2FF] cursor-pointer whitespace-nowrap"
              >
                Request Project Quote
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================
          01. COMPOSE YOUR NOCTURNAL STONE SURFACE
      =================================================================== */}
      <NightComposerLab
        publicMode={publicMode}
        onSelectMatchingProduct={onOpenProductWithTone ? handleComposerProduct : undefined}
        onOpenSampleKit={onOpenSampleKit}
        onRequestProject={onOpenProWithPrefill ? handleComposerProject : undefined}
      />

      {/* ===================================================================
          02. TORCH, DRAW & LIGHT CHARGING SIMULATION (MIDNIGHT #101820 BAND)
      =================================================================== */}
      <section className="mb-16 rounded-3xl border border-black/10 dark:border-white/10 bg-[#ECECE6]/70 dark:bg-[#101820] px-5 py-10 sm:p-8 lg:p-10 transition-colors">
        <div className="mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-[#35393E] dark:text-[#C8D0DA]">
              02 · Light Charging Simulation · Torch &amp; Freehand Draw
            </p>
            <h2 className="mt-2 text-lg sm:text-[22px] font-light leading-[1.22] text-[#050505] dark:text-[#F4F4F0] text-balance">
              See how the stone remembers light
            </h2>
          </div>

          {(onOpenProductWithTone || onOpenSampleKit) && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleTorchNextStep}
                className="px-4 min-h-[44px] rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
              >
                {labGlowColor === 'mix'
                  ? 'View 4-Tone Sample Kit'
                  : 'Open Selected Tone Product'}
              </button>
              {onOpenProWithPrefill && (
                <button
                  type="button"
                  onClick={() => {
                    const opt =
                      LAB_GLOW_OPTIONS.find((o) => o.id === labGlowColor) ??
                      LAB_GLOW_OPTIONS[0];
                    onOpenProWithPrefill(
                      `${spaceIntent} · Light test tone: ${opt.label} (${opt.code})`,
                      'Million Glow Lab (Light Test)'
                    );
                  }}
                  className="px-4 min-h-[44px] rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Request Project Quote
                </button>
              )}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#0A1016] overflow-hidden shadow-sm">
          {/* Interactive Toolbar */}
          <div className="p-4 sm:px-6 border-b border-black/15 dark:border-white/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex items-center p-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15"
                role="group"
                aria-label="Stone surface tool"
              >
                <button
                  type="button"
                  aria-pressed={tool === 'torch'}
                  onClick={() => setTool('torch')}
                  className={`inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tool === 'torch'
                      ? 'bg-white dark:bg-[#0B1014] text-[#050505] dark:text-[#F4F4F0] font-semibold shadow-xs'
                      : 'text-[#2B2E31] dark:text-[#C8D0DA] hover:text-[#050505] dark:hover:text-white'
                  }`}
                >
                  <Flashlight className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Torch</span>
                </button>
                <button
                  type="button"
                  aria-pressed={tool === 'draw'}
                  onClick={() => setTool('draw')}
                  className={`inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tool === 'draw'
                      ? 'bg-white dark:bg-[#0B1014] text-[#050505] dark:text-[#F4F4F0] font-semibold shadow-xs'
                      : 'text-[#2B2E31] dark:text-[#C8D0DA] hover:text-[#050505] dark:hover:text-white'
                  }`}
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Draw Stones</span>
                </button>
              </div>

              {/* Glow Color Selector */}
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15"
                role="group"
                aria-label="Select glow color"
              >
                {LAB_GLOW_OPTIONS.map((opt) => {
                  const active = labGlowColor === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setLabGlowColor(opt.id);
                        onSyncGlowTone?.(opt.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-[#0B1014] text-[#050505] dark:text-[#F4F4F0] font-semibold shadow-xs'
                          : 'text-[#2B2E31] dark:text-[#C8D0DA] hover:text-[#050505] dark:hover:text-white'
                      }`}
                    >
                      <MWStarSwatchIcon
                        glowColor={opt.hex}
                        isMix={opt.id === 'mix'}
                        active={active}
                        size={16}
                      />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Glowsand Dosage Ratio Selector: 15 g/kg vs 30 g/kg MAX */}
              <div
                className="inline-flex items-center p-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15"
                role="group"
                aria-label="Glowsand dosage ratio"
              >
                <button
                  type="button"
                  aria-pressed={dosageGrams === 15}
                  onClick={() => setDosageGrams(15)}
                  className={`px-3 min-h-[44px] rounded-lg text-xs font-mono-spec transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    dosageGrams === 15
                      ? 'bg-white dark:bg-[#0B1014] text-[#050505] dark:text-[#F4F4F0] font-semibold shadow-xs'
                      : 'text-[#2B2E31] dark:text-[#C8D0DA] hover:text-[#050505] dark:hover:text-white'
                  }`}
                >
                  15 g/kg (1.5%)
                </button>
                <button
                  type="button"
                  aria-pressed={dosageGrams === 30}
                  onClick={() => setDosageGrams(30)}
                  className={`px-3 min-h-[44px] rounded-lg text-xs font-mono-spec transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    dosageGrams === 30
                      ? 'bg-white dark:bg-[#0B1014] text-[#050505] dark:text-[#F4F4F0] font-semibold shadow-xs'
                      : 'text-[#2B2E31] dark:text-[#C8D0DA] hover:text-[#050505] dark:hover:text-white'
                  }`}
                >
                  30 g/kg MAX (3.0%)
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSweepTheLight}
                className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer text-[#050505] hover:opacity-90"
                style={{ backgroundColor: '#38F2FF' }}
              >
                <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isSweeping ? 'Sweeping light...' : 'Sweep light across'}</span>
              </button>
              <button
                type="button"
                onClick={handleClearDrawnStones}
                className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-lg text-xs font-medium border border-black/30 dark:border-white/35 text-[#050505] dark:text-[#F4F4F0] hover:bg-black/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {/* Interactive Stone Bed Canvas */}
          <div className="relative select-none">
            <canvas
              ref={stoneCanvasRef}
              onPointerDown={handleStonePointerDown}
              onPointerMove={handleStonePointerMove}
              onPointerUp={handleStonePointerUp}
              onPointerCancel={handleStonePointerUp}
              onPointerLeave={handleStonePointerLeave}
              className={`w-full h-[360px] sm:h-[440px] block touch-none ${
                tool === 'draw' ? 'cursor-crosshair' : 'cursor-none sm:cursor-pointer'
              }`}
              aria-label="Interactive luminous mineral stone simulation"
            />

            <div className="pointer-events-none absolute top-4 left-5 w-28 opacity-80">
              <MillionGlowLogoSvg
                concept={concept}
                variant="horizontal"
                theme="night"
                glowAccent={glowAccent}
                logoInk={logoInk}
                digitalGlow={false}
                idSuffix="lab-stone-watermark"
                className="w-full h-auto"
              />
            </div>

            <div className="pointer-events-none absolute top-4 right-5 px-2.5 py-1 rounded bg-black/60 text-white font-mono-spec text-[11px]">
              Simulation · {dosageGrams} g/kg ({dosageGrams === 15 ? '1.5%' : '3.0% MAX'})
            </div>

            <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-spec text-zinc-200/90">
              <span>
                {tool === 'torch'
                  ? 'Move cursor or finger across the stone — charged grains glow and gradually fade'
                  : 'Drag across the surface to place luminous mineral stones'}
              </span>
              <span>Drawn stones: {drawnCount}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          03. DAY & NIGHT COMPARISON (REAL PHOTO VS CONCEPT)
      =================================================================== */}
      <section className="mb-16 pt-12 border-t border-black/10 dark:border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-[#35393E] dark:text-[#C8D0DA]">
              03 · Day &amp; Night Comparison
            </p>
            <h2 className="mt-2 text-lg sm:text-[22px] font-light leading-[1.22] text-[#050505] dark:text-[#F4F4F0] text-balance">
              Honest stone by day, quiet starlight after dark
            </h2>
          </div>

          <div className="inline-flex items-center p-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15 self-start sm:self-auto">
            <button
              type="button"
              aria-pressed={sliderScene === 'plaster'}
              onClick={() => setSliderScene('plaster')}
              className={`px-3 min-h-[44px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                sliderScene === 'plaster'
                  ? 'bg-white dark:bg-[#0B1014] text-[#050505] dark:text-[#F4F4F0] font-semibold shadow-xs'
                  : 'text-[#2B2E31] dark:text-[#C8D0DA]'
              }`}
            >
              Real Stone Plaster (Same Surface)
            </button>
            <button
              type="button"
              aria-pressed={sliderScene === 'facade'}
              onClick={() => setSliderScene('facade')}
              className={`px-3 min-h-[44px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                sliderScene === 'facade'
                  ? 'bg-white dark:bg-[#0B1014] text-[#050505] dark:text-[#F4F4F0] font-semibold shadow-xs'
                  : 'text-[#2B2E31] dark:text-[#C8D0DA]'
              }`}
            >
              Architectural Concept
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-black/10 dark:border-white/10 overflow-hidden bg-[#0B1014] shadow-sm">
          <div
            ref={sliderContainerRef}
            onPointerDown={handleSliderPointerDown}
            onPointerMove={handleSliderPointerMove}
            onPointerUp={handleSliderPointerUp}
            onPointerCancel={handleSliderPointerUp}
            className="relative aspect-[16/9] max-h-[520px] w-full select-none touch-none cursor-ew-resize overflow-hidden"
          >
            {/* Right / Background Layer: NIGHT */}
            {sliderScene === 'plaster' ? (
              <ResilientImage
                src="/assets/aistudio/PXL_20261215_134155428_23645f00.jpg"
                alt="Real 10 cm dark-room macro photograph of 3-color mix Million Glow stone plaster"
                fallbackTitle="Night View"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            ) : (
              <div className="absolute inset-0 w-full h-full pointer-events-none">
                <PhotoluminescentSceneComposite
                  scene="villa-night"
                  dosageGramsPerKg={15}
                  nightMode={true}
                  alt="Modern Nordic luxury villa at twilight with calibrated 15 g/kg 1.0–1.6 mm glowsand facade"
                />
              </div>
            )}

            {/* Left / Clipped Layer: DAY */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            >
              {sliderScene === 'plaster' ? (
                <ResilientImage
                  src="/assets/aistudio/PXL_20261215_134121435_4c46c82c.jpg"
                  alt="Same 10 cm macro view of Million Glow mineral stone plaster in daylight"
                  fallbackTitle="Day View"
                  className="w-full h-full object-cover"
                />
              ) : (
                <PhotoluminescentSceneComposite
                  scene="villa-day"
                  dosageGramsPerKg={15}
                  nightMode={false}
                  alt="Modern Nordic luxury villa in afternoon daylight"
                />
              )}
            </div>

            {/* Vertical Divider Hairline & Signature 60° Rhombus Handle */}
            <div
              className="absolute top-0 bottom-0 w-[1.5px] pointer-events-none z-20"
              style={{
                left: `${splitPercent}%`,
                background: `linear-gradient(to bottom, rgba(244,244,240,0.45), ${activeNightAccent}, rgba(244,244,240,0.45))`,
              }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2">
                <RhombusSliderHandle
                  accentColor={activeNightAccent}
                  variant="rhombus"
                  size="md"
                />
              </div>
            </div>

            <div className="pointer-events-none absolute top-4 left-4 z-10 px-2.5 py-1 rounded bg-black/80 backdrop-blur-xs font-mono-spec text-[11px] text-[#F4F4F0]">
              {sliderScene === 'plaster'
                ? 'Real Photo · 10 cm Macro (Daylight)'
                : 'Concept · Daytime Facade'}
            </div>
            <div className="pointer-events-none absolute top-4 right-4 z-10 px-2.5 py-1 rounded bg-black/80 backdrop-blur-xs font-mono-spec text-[11px] text-[#F4F4F0]">
              {sliderScene === 'plaster'
                ? 'Real Photo · 10 cm Macro (Full Darkness)'
                : 'Concept · Night Architecture'}
            </div>
          </div>

          <div className="px-5 py-4 bg-white dark:bg-[#16212C] border-t border-black/15 dark:border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <span className="font-mono-spec text-[11px] text-[#35393E] dark:text-[#C8D0DA] whitespace-nowrap">
                Day
              </span>
              <RhombusRangeSlider
                min={2}
                max={98}
                value={splitPercent}
                onChange={setSplitPercent}
                accentColor={theme === 'night' ? activeNightAccent : '#101820'}
                trackColor={
                  theme === 'night'
                    ? 'rgba(255,255,255,0.22)'
                    : 'rgba(16,24,32,0.22)'
                }
                thumbFill={theme === 'night' ? '#050505' : '#F4F4F0'}
                ariaLabel="Day and night comparison slider"
                className="flex-1"
              />
              <span className="font-mono-spec text-[11px] text-[#35393E] dark:text-[#C8D0DA] whitespace-nowrap">
                Night ({100 - splitPercent}%)
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {sliderScene === 'facade' && (
                <span className="text-[11px] text-[#35393E] dark:text-[#C8D0DA]">
                  Spatial Concept ·
                </span>
              )}
              {sliderScene === 'plaster' && onOpenSampleKit ? (
                <button
                  type="button"
                  onClick={onOpenSampleKit}
                  className="px-4 min-h-[44px] rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 cursor-pointer whitespace-nowrap"
                >
                  Order Sample
                </button>
              ) : (
                onOpenProWithPrefill && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenProWithPrefill(
                        `${spaceIntent} · Architectural facade concept (M9 / M10)`,
                        'Million Glow Lab (Facade Comparison)'
                      )
                    }
                    className="px-4 min-h-[44px] rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 cursor-pointer whitespace-nowrap"
                  >
                    Request Project Quote
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          04. SUNLIGHT TO STARLIGHT (WHEN VIEWED INSIDE LAB)
      =================================================================== */}
      <SunlightToStarlightSection
        locale="en"
        onExploreMaterials={onOpenShop}
      />
    </div>
  );
};
