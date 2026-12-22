import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { MWStarSwatchIcon } from './GeometricTypography';

type SurfaceKind = 'mosaic' | 'sand';
type BaseStoneId = 'black' | 'white' | 'blue' | 'green';
type GlowMixId = 'pyg' | 'pbg' | 'psb' | 'mix';
type LightingMode = 'daylight' | 'after-dark';

interface BaseStoneSpec {
  id: BaseStoneId;
  label: string;
  swatchHex: string;
  dayBg: [number, number, number];
  darkBg: [number, number, number];
  chipDelta: number;
}

interface GlowSpec {
  id: GlowMixId;
  label: string;
  shortLabel: string;
  swatchHex: string;
  rgb: [number, number, number];
}

export interface LabComposerSelection {
  surfaceKind: SurfaceKind;
  baseStone: BaseStoneId;
  baseStoneLabel: string;
  glowMix: GlowMixId;
  glowLabel: string;
  grams: number;
}

export interface NightComposerLabProps {
  publicMode?: boolean;
  onSelectMatchingProduct?: (selection: LabComposerSelection) => void;
  onOpenSampleKit?: () => void;
  onRequestProject?: (selection: LabComposerSelection) => void;
}

const BASE_STONES: BaseStoneSpec[] = [
  {
    id: 'black',
    label: 'Black (Czarny 0)',
    swatchHex: '#1B1D20',
    dayBg: [30, 32, 36],
    darkBg: [18, 20, 24],
    chipDelta: 22,
  },
  {
    id: 'white',
    label: 'White (Biały 2)',
    swatchHex: '#F0ECE2',
    dayBg: [232, 228, 218],
    darkBg: [44, 47, 52],
    chipDelta: 26,
  },
  {
    id: 'blue',
    label: 'Slate Blue (Custom)',
    swatchHex: '#5C82A6',
    dayBg: [92, 130, 166],
    darkBg: [26, 39, 52],
    chipDelta: 24,
  },
  {
    id: 'green',
    label: 'Moss Green (Custom)',
    swatchHex: '#63997A',
    dayBg: [99, 153, 122],
    darkBg: [25, 42, 34],
    chipDelta: 24,
  },
];

const GLOW_OPTIONS: GlowSpec[] = [
  {
    id: 'pyg',
    label: 'Meadow (PYG)',
    shortLabel: 'Meadow (PYG)',
    swatchHex: '#3BFF8C',
    rgb: [59, 255, 140],
  },
  {
    id: 'pbg',
    label: 'Lagoon (PSB)',
    shortLabel: 'Lagoon (PSB)',
    swatchHex: '#38F2FF',
    rgb: [56, 242, 255],
  },
  {
    id: 'psb',
    label: 'Deep Blue (PBL)',
    shortLabel: 'Deep Blue (PBL)',
    swatchHex: '#6E8CFF',
    rgb: [110, 140, 255],
  },
  {
    id: 'mix',
    label: 'Million Glow Mix',
    shortLabel: 'Million Glow Mix',
    swatchHex: '#36E0EE',
    rgb: [54, 224, 238],
  },
];

const MIX_GLOW_RGBS: [number, number, number][] = [
  [166, 231, 106], // PYG yellow-green #A6E76A
  [54, 224, 238], // PBG blue-green #36E0EE
  [92, 142, 255], // PSB pure blue #5C8EFF
];

interface PolyParticle {
  x: number;
  y: number;
  radius: number;
  shadeOffset: number;
  sides: number;
  rotation: number;
  vertexScales: number[];
  glowRank: number; // 0..1 threshold for g / 1 kg slider (15 g = 1.5%, max 30 g = 3.0%)
  mixIdx: number;
  haloScale: number;
  phase: number;
}

function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildParticles(kind: SurfaceKind): PolyParticle[] {
  const rand = createRng(kind === 'mosaic' ? 40961 : 88213);
  const count = kind === 'mosaic' ? 2800 : 4200;
  const list: PolyParticle[] = [];

  for (let i = 0; i < count; i++) {
    const sides = kind === 'mosaic' ? 5 + Math.floor(rand() * 2) : 4 + Math.floor(rand() * 2);
    const vertexScales = Array.from({ length: sides }, () => 0.74 + rand() * 0.38);
    const baseRadius =
      kind === 'mosaic'
        ? 1.6 + rand() * 3.1
        : 0.75 + rand() * 1.35;

    list.push({
      x: rand(),
      y: rand(),
      radius: baseRadius,
      shadeOffset: (rand() - 0.5) * 2,
      sides,
      rotation: rand() * Math.PI * 2,
      vertexScales,
      glowRank: rand(),
      mixIdx: Math.floor(rand() * 3),
      haloScale: kind === 'mosaic' ? 1.7 + rand() * 1.35 : 1.75 + rand() * 1.4,
      phase: rand() * Math.PI * 2,
    });
  }
  return list;
}

function drawFacetedPoly(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  sides: number,
  rotation: number,
  vertexScales: number[]
) {
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const angle = rotation + (i / sides) * Math.PI * 2;
    const vr = r * vertexScales[i];
    const px = cx + Math.cos(angle) * vr;
    const py = cy + Math.sin(angle) * vr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function getGlowRgb(glowId: GlowMixId, mixIdx: number): [number, number, number] {
  if (glowId === 'mix') {
    return MIX_GLOW_RGBS[mixIdx % MIX_GLOW_RGBS.length];
  }
  const found = GLOW_OPTIONS.find((g) => g.id === glowId);
  return found ? found.rgb : [54, 224, 238];
}

export const NightComposerLab: React.FC<NightComposerLabProps> = ({
  publicMode = false,
  onSelectMatchingProduct,
  onOpenSampleKit,
  onRequestProject,
}) => {
  const [surfaceKind, setSurfaceKind] = useState<SurfaceKind>('mosaic');
  const [baseStone, setBaseStone] = useState<BaseStoneId>('black');
  const [glowMix, setGlowMix] = useState<GlowMixId>('pbg');
  const [grams, setGrams] = useState<number>(15); // g glowsand per 1 kg (standard 15 g/kg, max 30 g/kg)
  const [lighting, setLighting] = useState<LightingMode>('after-dark');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particles = useMemo(() => buildParticles(surfaceKind), [surfaceKind]);

  const activeBase =
    BASE_STONES.find((b) => b.id === baseStone) ?? BASE_STONES[0];
  const activeGlow =
    GLOW_OPTIONS.find((g) => g.id === glowMix) ?? GLOW_OPTIONS[1];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 720;
    let height = 380;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(280, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;

    const render = (now: number) => {
      const isDark = lighting === 'after-dark';
      const [br, bg, bb] = isDark ? activeBase.darkBg : activeBase.dayBg;

      // Base background coat
      ctx.fillStyle = `rgb(${br}, ${bg}, ${bb})`;
      ctx.fillRect(0, 0, width, height);

      // Subtle vignette for authentic depth
      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        width * 0.15,
        width * 0.5,
        height * 0.5,
        width * 0.72
      );
      vignette.addColorStop(0, 'rgba(255,255,255,0.04)');
      vignette.addColorStop(
        1,
        isDark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.12)'
      );
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      // Exact physical ratio: grams / 1000 g (15 g/kg = 1.5%, max 30 g/kg = 3.0%)
      const glowThreshold = grams / 1000;
      const tSec = now * 0.001;

      const glowingQueue: PolyParticle[] = [];

      // Pass 1: Draw all mineral base chips / sand grains
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const px = p.x * width;
        const py = p.y * height;

        const isGlowStone = p.glowRank < glowThreshold;
        if (isGlowStone) {
          glowingQueue.push(p);
        }

        const delta = p.shadeOffset * activeBase.chipDelta;
        const rCol = Math.min(255, Math.max(8, Math.round(br + delta)));
        const gCol = Math.min(255, Math.max(8, Math.round(bg + delta)));
        const bCol = Math.min(255, Math.max(8, Math.round(bb + delta)));

        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${
          surfaceKind === 'mosaic' ? 0.88 : 0.82
        })`;
        drawFacetedPoly(ctx, px, py, p.radius, p.sides, p.rotation, p.vertexScales);
        ctx.fill();

        // Crisp subtle facet edge on mosaic chips in daylight
        if (surfaceKind === 'mosaic' && !isDark) {
          ctx.strokeStyle = 'rgba(0,0,0,0.08)';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // Pass 2: Draw luminous crystals / sand grains
      for (let i = 0; i < glowingQueue.length; i++) {
        const p = glowingQueue[i];
        const px = p.x * width;
        const py = p.y * height;
        const [gr, gg, gb] = getGlowRgb(glowMix, p.mixIdx);

        if (!isDark) {
          // Daylight: realistic pale cream-sage photoluminescent mineral grain (matches real 15 g/kg photo)
          ctx.fillStyle = `rgba(${Math.round(218 + gr * 0.06)}, ${Math.round(
            224 + gg * 0.06
          )}, ${Math.round(212 + gb * 0.05)}, 0.92)`;
          drawFacetedPoly(
            ctx,
            px,
            py,
            p.radius * 0.88,
            p.sides,
            p.rotation,
            p.vertexScales
          );
          ctx.fill();
          ctx.strokeStyle = 'rgba(0,0,0,0.14)';
          ctx.lineWidth = 0.45;
          ctx.stroke();
        } else {
          // After dark: tight restrained mineral halo + sharp pinpoint luminous crystal core
          const breathe = 0.9 + 0.1 * Math.sin(tSec * 1.15 + p.phase);
          const haloR = p.radius * p.haloScale;

          const halo = ctx.createRadialGradient(px, py, 0, px, py, haloR);
          halo.addColorStop(0, `rgba(${gr}, ${gg}, ${gb}, ${0.46 * breathe})`);
          halo.addColorStop(0.45, `rgba(${gr}, ${gg}, ${gb}, ${0.16 * breathe})`);
          halo.addColorStop(0.82, `rgba(${gr}, ${gg}, ${gb}, ${0.04 * breathe})`);
          halo.addColorStop(1, 'rgba(0,0,0,0)');

          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, haloR, 0, Math.PI * 2);
          ctx.fill();

          // Sharp pinpoint faceted crystal core
          const coreR =
            surfaceKind === 'mosaic' ? Math.max(0.85, p.radius * 0.56) : Math.max(0.7, p.radius * 0.78);
          ctx.fillStyle = `rgba(${Math.min(255, gr + 75)}, ${Math.min(
            255,
            gg + 75
          )}, ${Math.min(255, gb + 75)}, ${0.96 * breathe})`;
          drawFacetedPoly(
            ctx,
            px,
            py,
            coreR,
            p.sides,
            p.rotation,
            p.vertexScales
          );
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [particles, activeBase, glowMix, grams, lighting, surfaceKind]);

  const materialNoun = surfaceKind === 'mosaic' ? 'luminous grains' : 'luminous sand';
  const surfaceLabel =
    surfaceKind === 'mosaic' ? 'Mosaic (1.0–1.6 mm)' : 'Luminous Sand (Prototype)';

  // Check if current selection maps directly to an available M9 variant or is a prototype/custom direction
  const isAvailableMosaicVariant =
    surfaceKind === 'mosaic' &&
    (baseStone === 'black' || (baseStone === 'white' && glowMix === 'pbg')) &&
    glowMix !== 'mix';

  const currentSelection: LabComposerSelection = {
    surfaceKind,
    baseStone,
    baseStoneLabel: activeBase.label,
    glowMix,
    glowLabel: activeGlow.shortLabel,
    grams,
  };

  return (
    <section className="mb-16 pt-12 border-t border-black/10 dark:border-white/10">
      <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-[#606468] dark:text-[#A6A7A2]">
            01 · Design Direction Simulator · Luminous Mosaic &amp; Sand
          </p>
          <h2 className="mt-2 text-lg sm:text-[22px] font-light leading-[1.22] text-[#0B1014] dark:text-[#F3F0E8] text-balance">
            {publicMode ? 'Compose your nocturnal stone surface' : 'Compose your own night.'}
          </h2>
          <p className="mt-2 text-sm text-[#4A4E52] dark:text-[#A6A7A2] max-w-2xl leading-relaxed">
            Choose a base stone, glow tone, and grain ratio. This preview is an illustrative design simulation rather than a photometric measurement—compare with the real material photograph below.
          </p>
        </div>

        {/* Surface Switcher: Mosaic vs Luminous Sand */}
        <div
          className="inline-flex items-center p-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 self-start sm:self-auto"
          role="group"
          aria-label="Select surface type"
        >
          <button
            type="button"
            onClick={() => setSurfaceKind('mosaic')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              surfaceKind === 'mosaic'
                ? 'bg-white dark:bg-[#19222A] text-[#0B1014] dark:text-[#F3F0E8] shadow-xs'
                : 'text-[#4A4E52] dark:text-[#A6A7A2] hover:text-[#0B1014] dark:hover:text-white'
            }`}
          >
            Mosaic (1.0–1.6 mm)
          </button>
          <button
            type="button"
            onClick={() => setSurfaceKind('sand')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              surfaceKind === 'sand'
                ? 'bg-white dark:bg-[#19222A] text-[#0B1014] dark:text-[#F3F0E8] shadow-xs'
                : 'text-[#4A4E52] dark:text-[#A6A7A2] hover:text-[#0B1014] dark:hover:text-white'
            }`}
          >
            Luminous Sand (Prototype)
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#11181E] overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left / Top: Live Faceted Mosaic & Sand Canvas */}
          <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[420px] bg-[#0B1014] flex flex-col">
            <div className="relative flex-1 min-h-[300px]">
              <canvas
                ref={canvasRef}
                className="w-full h-full block min-h-[300px]"
                aria-label="Live photoluminescent mosaic and sand simulation"
              />

              <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono-spec">
                <span className="px-2.5 py-1 rounded bg-black/65 text-white backdrop-blur-xs">
                  Simulation · {surfaceLabel}
                </span>
                <span className="px-2.5 py-1 rounded bg-black/65 text-white backdrop-blur-xs">
                  {lighting === 'after-dark' ? 'In the Dark' : 'Daylight'}
                </span>
              </div>
            </div>

            {/* Real Material Reference Photo Strip — clearly separated from simulation */}
            <div className="p-4 bg-[#0B1014] border-t border-white/10 flex items-center gap-4">
              <img
                src={
                  lighting === 'after-dark'
                    ? '/assets/aistudio/PXL_20261117_113916503_04162b83.jpg'
                    : '/assets/aistudio/PXL_20261121_101934820_aa3b4f52.jpg'
                }
                alt={
                  lighting === 'after-dark'
                    ? 'Real material photograph: 15 g/kg dark mosaic finish glowing in darkness'
                    : 'Real material photograph: 15 g/kg dark mosaic finish in daylight'
                }
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-lg object-cover shrink-0 border border-white/15"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-mono-spec text-[#36E0EE]">
                  Real Material Photograph · 15 g / 1 kg (1.5%)
                </div>
                <p className="mt-0.5 text-xs text-[#A6A7A2] leading-snug">
                  {lighting === 'after-dark'
                    ? 'Actual 15 g/kg M9 sample board in darkness—crisp pinpoint mineral sparkle across dark stone.'
                    : 'Actual 15 g/kg 1.0–1.6 mm stone surface in daylight—subtle pale glowsand granules in dark mineral.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right / Bottom: Composer Controls */}
          <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-black/10 dark:border-white/10">
            <div className="space-y-6">
              {/* Base stone */}
              <div>
                <p className="text-xs font-medium text-[#606468] dark:text-[#A6A7A2] mb-2.5">
                  Select Base Stone
                </p>
                <div className="flex flex-wrap gap-2">
                  {BASE_STONES.map((stone) => {
                    const active = baseStone === stone.id;
                    return (
                      <button
                        key={stone.id}
                        type="button"
                        onClick={() => setBaseStone(stone.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'border-[#0B1014] dark:border-[#36E0EE] bg-[#0B1014]/5 dark:bg-[#36E0EE]/10 text-[#0B1014] dark:text-white'
                            : 'border-black/15 dark:border-white/15 text-[#4A4E52] dark:text-[#A6A7A2] hover:border-black/35 dark:hover:border-white/35'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-black/20 dark:border-white/25 shrink-0"
                          style={{ backgroundColor: stone.swatchHex }}
                          aria-hidden="true"
                        />
                        <span>{stone.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Glow tone */}
              <div>
                <p className="text-xs font-medium text-[#606468] dark:text-[#A6A7A2] mb-2.5">
                  Select Glow Tone
                </p>
                <div className="flex flex-wrap gap-2">
                  {GLOW_OPTIONS.map((opt) => {
                    const active = glowMix === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGlowMix(opt.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'border-[#0B1014] dark:border-[#36E0EE] bg-[#0B1014]/5 dark:bg-[#36E0EE]/10 text-[#0B1014] dark:text-white'
                            : 'border-black/15 dark:border-white/15 text-[#4A4E52] dark:text-[#A6A7A2] hover:border-black/35 dark:hover:border-white/35'
                        }`}
                      >
                        <MWStarSwatchIcon
                          glowColor={opt.swatchHex}
                          isMix={opt.id === 'mix'}
                          active={active}
                          size={16}
                        />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Density slider */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="glow-grams-slider"
                    className="text-xs font-medium text-[#606468] dark:text-[#A6A7A2]"
                  >
                    Glowsand ratio · {grams} g / 1 kg
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setGrams(15)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono-spec border transition-colors cursor-pointer ${
                        grams === 15
                          ? 'border-[#0B1014] dark:border-[#36E0EE] bg-[#0B1014] dark:bg-[#36E0EE] text-white dark:text-[#0B1014] font-semibold'
                          : 'border-black/15 dark:border-white/15 text-[#4A4E52] dark:text-[#A6A7A2]'
                      }`}
                    >
                      15 g/kg
                    </button>
                    <button
                      type="button"
                      onClick={() => setGrams(30)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono-spec border transition-colors cursor-pointer ${
                        grams === 30
                          ? 'border-[#0B1014] dark:border-[#36E0EE] bg-[#0B1014] dark:bg-[#36E0EE] text-white dark:text-[#0B1014] font-semibold'
                          : 'border-black/15 dark:border-white/15 text-[#4A4E52] dark:text-[#A6A7A2]'
                      }`}
                    >
                      30 g/kg MAX
                    </button>
                    <span className="font-mono-spec text-xs font-semibold text-[#0B1014] dark:text-white tabular-nums ml-1">
                      {((grams / 1000) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
                <input
                  id="glow-grams-slider"
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={grams}
                  onChange={(e) => setGrams(Number(e.target.value))}
                  className="w-full accent-[#36E0EE] cursor-pointer"
                />
                <div className="mt-1 flex items-center justify-between font-mono-spec text-[10px] text-[#606468] dark:text-[#A6A7A2]">
                  <span>0 g (Stone only)</span>
                  <span>15 g/kg (Standard 1.5%)</span>
                  <span>30 g/kg (MAX 3.0%)</span>
                </div>
              </div>
            </div>

            {/* Dynamic Spec Line + Lighting Switch + Next-Step Handoff */}
            <div className="pt-5 border-t border-black/10 dark:border-white/10 space-y-4">
              <div>
                <p className="text-sm font-semibold text-[#0B1014] dark:text-[#F3F0E8]">
                  {activeBase.label} · {activeGlow.shortLabel} · {grams} g / 1 kg {materialNoun} ({((grams / 1000) * 100).toFixed(1)}%)
                </p>
                <p className="mt-1 text-xs text-[#606468] dark:text-[#A6A7A2]">
                  {isAvailableMosaicVariant
                    ? 'Standard production ratio is 15 g/kg (1.5%), extendable up to 30 g/kg max (3.0%) for high-intensity architectural zones.'
                    : 'Prototype or custom direction — available via project inquiry (15 g/kg standard, up to 30 g/kg max).'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  className="inline-flex items-center gap-2"
                  role="group"
                  aria-label="Lighting condition"
                >
                  <button
                    type="button"
                    onClick={() => setLighting('daylight')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lighting === 'daylight'
                        ? 'border-[#0B1014] dark:border-white bg-[#0B1014]/5 dark:bg-white/10 text-[#0B1014] dark:text-white'
                        : 'border-black/15 dark:border-white/15 text-[#4A4E52] dark:text-[#A6A7A2]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Daylight</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLighting('after-dark')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lighting === 'after-dark'
                        ? 'border-[#0B1014] dark:border-white bg-[#0B1014]/5 dark:bg-white/10 text-[#0B1014] dark:text-white'
                        : 'border-black/15 dark:border-white/15 text-[#4A4E52] dark:text-[#A6A7A2]'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>In the Dark</span>
                  </button>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={lighting === 'after-dark'}
                  aria-label="Toggle between daylight and after-dark view"
                  onClick={() =>
                    setLighting((prev) =>
                      prev === 'after-dark' ? 'daylight' : 'after-dark'
                    )
                  }
                  className="relative inline-flex h-8 w-14 items-center rounded-full border-2 transition-colors cursor-pointer shrink-0"
                  style={{
                    borderColor:
                      lighting === 'after-dark' ? '#36E0EE' : '#A6A7A2',
                    backgroundColor:
                      lighting === 'after-dark' ? '#36E0EE' : 'transparent',
                  }}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full transition-transform ${
                      lighting === 'after-dark'
                        ? 'translate-x-7 bg-[#0B1014]'
                        : 'translate-x-1 bg-[#606468]'
                    }`}
                  />
                </button>
              </div>

              {/* Lab -> Product / Sample / Project Inquiry Actions */}
              {(onSelectMatchingProduct || onOpenSampleKit || onRequestProject) && (
                <div className="pt-3 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-2">
                  {isAvailableMosaicVariant && onSelectMatchingProduct ? (
                    <button
                      type="button"
                      onClick={() => onSelectMatchingProduct(currentSelection)}
                      className="flex-1 px-4 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                    >
                      View Matching M9 Finish
                    </button>
                  ) : (
                    onRequestProject && (
                      <button
                        type="button"
                        onClick={() => onRequestProject(currentSelection)}
                        className="flex-1 px-4 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                      >
                        Request Project Quote
                      </button>
                    )
                  )}

                  {onOpenSampleKit && (
                    <button
                      type="button"
                      onClick={onOpenSampleKit}
                      className="px-4 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F3F0E8] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Order Sample
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
