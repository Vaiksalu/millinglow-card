import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Equal,
  Eye,
  Lock,
  Minus,
  MoveHorizontal,
  Plus,
  RefreshCw,
  Send,
  Sliders,
  Trash2,
  Unlock,
} from 'lucide-react';
import {
  GlowAccent,
  LogoInkTone,
  SurfaceTheme,
  getLogoInkHex,
} from './MillionGlowLogos';
import {
  OPEN_HEX_M_PATH,
  OPEN_HEX_STAR_PATH,
  OPEN_HEX_W_PATH,
  GeometricWordmarkGroup,
} from './GeometricTypography';
import labBucket15kgImg from '../assets/images/lab_bucket_15kg_black_1796144885641.jpg';
import labLuminousSandImg from '../assets/images/lab_luminous_sand_macro_1796144889686.jpg';
import labSampleBoardsImg from '../assets/images/lab_sample_boards_studio_1796144890715.jpg';
import {
  DEFAULT_MILLION_GLOW_PALETTE,
  PhotoluminescentSceneComposite,
} from './PhotoluminescentSceneComposite';

const HEX_RHOMBUS_H = 'M26 0L52 16L26 32L0 16Z';

export type LabSeriesId = 'M10' | 'M9' | 'M7' | 'M12' | 'FS' | 'P1' | 'S1' | 'G2';
export type PackWeightKg = 15 | 25 | 1;
export type PigmentSlot = GlowAccent | 'none';
export type PigmentSlots = [
  PigmentSlot,
  PigmentSlot,
  PigmentSlot,
  PigmentSlot,
  PigmentSlot,
  PigmentSlot,
];
export const STANDARD_GLOW_G_PER_KG = 15;
export const MAX_GLOW_G_PER_KG = 30;
const REAL_15G_DAY_PHOTO = '/assets/aistudio/PXL_20261215_134121435_4c46c82c.jpg';
const REAL_15G_NIGHT_PHOTO = '/assets/aistudio/PXL_20261215_134155428_23645f00.jpg';
type PreviewLightingMode = 'split' | 'day' | 'dusk' | 'night';
type PreviewScaleMode = 'macro' | 'detail' | 'facade';
type BalanceMode = 'auto' | 'manual';

interface SeriesSpec {
  id: LabSeriesId;
  name: string;
  fraction: string;
  grainPxScale: number;
  binderRatio: number; // fraction of wet mass that is clear resin/binder (0 for dry stone/sand)
  coveragePer15kg: string;
  recommendedPack: PackWeightKg;
  note: string;
}

const LAB_SERIES: SeriesSpec[] = [
  {
    id: 'M10',
    name: 'M10 Fassaad',
    fraction: '1,00–1,60 mm',
    grainPxScale: 1.0,
    binderRatio: 0.22,
    coveragePer15kg: '3,8–4,2 m²',
    recommendedPack: 15,
    note: 'Lipulaev arhitektuursetele fassaadidele ja soklitele',
  },
  {
    id: 'M9',
    name: 'M9 Mineraal',
    fraction: '1,00–1,60 mm',
    grainPxScale: 1.02,
    binderRatio: 0.22,
    coveragePer15kg: '3,8–4,2 m²',
    recommendedPack: 15,
    note: 'Klassikaline sise- ja välispinna mosaiikkrohv',
  },
  {
    id: 'M7',
    name: 'M7 Peentera',
    fraction: '0,50–1,00 mm',
    grainPxScale: 0.76,
    binderRatio: 0.24,
    coveragePer15kg: '4,8–5,4 m²',
    recommendedPack: 15,
    note: 'Tihe peeneteraline siseviimistlus ja aktsentseinad',
  },
  {
    id: 'M12',
    name: 'M12 Sokkel XL',
    fraction: '1,20–2,00 mm',
    grainPxScale: 1.24,
    binderRatio: 0.2,
    coveragePer15kg: '3,1–3,5 m²',
    recommendedPack: 25,
    note: 'Tugev jämedam fraktsioon soklitele ja tugimüüridele',
  },
  {
    id: 'FS',
    name: 'FS Firefly Stones',
    fraction: '4,0–12,0 mm',
    grainPxScale: 1.65,
    binderRatio: 0,
    coveragePer15kg: '0,8–1,2 m² / 15 kg',
    recommendedPack: 1,
    note: 'Kuivsegu: helendavad aiakivid ja maastiku rajamärgistus',
  },
  {
    id: 'P1',
    name: 'P1 Kvartskrunt',
    fraction: '0,20–0,50 mm',
    grainPxScale: 0.68,
    binderRatio: 0.45,
    coveragePer15kg: '45–55 m²',
    recommendedPack: 15,
    note: 'Toonitud nakkekrunt mosaiikkrohvi aluspinnale',
  },
  {
    id: 'S1',
    name: 'S1 Hüdrokaitse',
    fraction: 'Matt siloksaan',
    grainPxScale: 0.96,
    binderRatio: 0.22,
    coveragePer15kg: '75–90 m²',
    recommendedPack: 15,
    note: 'Läbipaistev UV- ja ilmastikukindel lõppkaitse mosaiigile',
  },
  {
    id: 'G2',
    name: 'G2 Tähevuuk',
    fraction: '0,30–0,80 mm',
    grainPxScale: 0.72,
    binderRatio: 0.28,
    coveragePer15kg: '12–16 m²',
    recommendedPack: 15,
    note: 'Fotoluminestseeruv epoksiid- ja polümeervuugisegu',
  },
];

interface AggregateChannel {
  code: number;
  id: string;
  labelEt: string;
  labelEn: string;
  barHex: string;
  baseRgb: [number, number, number];
  darkRgb: [number, number, number];
  lightRgb: [number, number, number];
}

const AGGREGATE_CHANNELS: AggregateChannel[] = [
  {
    code: 0,
    id: 'black',
    labelEt: 'Must basalt',
    labelEn: 'BLACK',
    barHex: '#25282C',
    baseRgb: [30, 32, 36],
    darkRgb: [13, 14, 17],
    lightRgb: [68, 72, 78],
  },
  {
    code: 1,
    id: 'gray',
    labelEt: 'Hall graniit',
    labelEn: 'GRAY',
    barHex: '#848886',
    baseRgb: [128, 130, 127],
    darkRgb: [72, 74, 73],
    lightRgb: [184, 186, 181],
  },
  {
    code: 2,
    id: 'white',
    labelEt: 'Valge kvarts',
    labelEn: 'WHITE',
    barHex: '#E4E1D8',
    baseRgb: [224, 221, 212],
    darkRgb: [164, 160, 148],
    lightRgb: [248, 247, 242],
  },
  {
    code: 3,
    id: 'brown',
    labelEt: 'Soe pruun',
    labelEn: 'BROWN',
    barHex: '#96613E',
    baseRgb: [142, 92, 58],
    darkRgb: [84, 50, 30],
    lightRgb: [192, 136, 94],
  },
  {
    code: 4,
    id: 'dark-brown',
    labelEt: 'Tumepruun',
    labelEn: 'DARK BROWN',
    barHex: '#5A3C28',
    baseRgb: [84, 56, 38],
    darkRgb: [42, 26, 17],
    lightRgb: [130, 92, 64],
  },
  {
    code: 5,
    id: 'red',
    labelEt: 'Terrakota',
    labelEn: 'RED',
    barHex: '#AE4531',
    baseRgb: [168, 66, 46],
    darkRgb: [104, 36, 24],
    lightRgb: [214, 110, 84],
  },
  {
    code: 6,
    id: 'orange',
    labelEt: 'Põletatud ooker',
    labelEn: 'ORANGE',
    barHex: '#C47236',
    baseRgb: [192, 110, 52],
    darkRgb: [126, 66, 26],
    lightRgb: [230, 156, 94],
  },
  {
    code: 7,
    id: 'yellow',
    labelEt: 'Liivakollane',
    labelEn: 'YELLOW',
    barHex: '#C9A44C',
    baseRgb: [198, 162, 74],
    darkRgb: [134, 104, 42],
    lightRgb: [234, 204, 120],
  },
  {
    code: 8,
    id: 'green',
    labelEt: 'Samblaroheline',
    labelEn: 'GREEN',
    barHex: '#5B7638',
    baseRgb: [88, 114, 54],
    darkRgb: [46, 66, 28],
    lightRgb: [136, 164, 88],
  },
  {
    code: 9,
    id: 'blue',
    labelEt: 'Kiltkivisinine',
    labelEn: 'BLUE',
    barHex: '#2F5282',
    baseRgb: [44, 78, 124],
    darkRgb: [22, 42, 74],
    lightRgb: [86, 128, 180],
  },
];

const CHANNEL_BY_CODE = new Map<number, AggregateChannel>(
  AGGREGATE_CHANNELS.map((c) => [c.code, c])
);

const MAX_STONE_COLORS = 4;

interface CuratedMosaicPreset {
  id: string;
  label: string;
  series: LabSeriesId;
  mix: Record<number, number>;
  pigments: PigmentSlots;
}

const CURATED_PRESETS: CuratedMosaicPreset[] = [
  {
    id: 'obsidian-basalt',
    label: 'Obsidian Basalt · 15 g/kg',
    series: 'M10',
    mix: { 0: 70, 1: 20, 2: 10 },
    pigments: ['cyan', 'cyan', 'cyan', 'none', 'none', 'none'],
  },
  {
    id: 'obsidian-basalt-max',
    label: 'Obsidian Basalt · 30 g MAX',
    series: 'M10',
    mix: { 0: 70, 1: 20, 2: 10 },
    pigments: ['cyan', 'cyan', 'cyan', 'cyan', 'cyan', 'cyan'],
  },
  {
    id: 'nordic-granite',
    label: 'Nordic Salt & Pepper · 15 g',
    series: 'M9',
    mix: { 0: 45, 1: 35, 2: 20 },
    pigments: ['cyan', 'cyan', 'green', 'none', 'none', 'none'],
  },
  {
    id: 'warm-limestone',
    label: 'Warm Limestone · 15 g',
    series: 'M7',
    mix: { 2: 50, 7: 30, 3: 20 },
    pigments: ['green', 'green', 'cyan', 'none', 'none', 'none'],
  },
  {
    id: 'baltic-moss',
    label: 'Baltic Moss · MIX 15 g',
    series: 'M9',
    mix: { 4: 25, 8: 75 },
    pigments: ['green', 'cyan', 'blue', 'none', 'none', 'none'],
  },
  {
    id: 'midnight-slate-max',
    label: 'Midnight Slate · MIX 30 g MAX',
    series: 'M12',
    mix: { 0: 60, 9: 30, 1: 10 },
    pigments: ['green', 'cyan', 'blue', 'green', 'cyan', 'blue'],
  },
];

// Calibrated directly to real 10 cm / 30 cm / 1 m dark-room photographs
const PIGMENT_META: Record<
  GlowAccent,
  { id: GlowAccent; label: string; code: string; hex: string; rgb: [number, number, number] }
> = {
  green: { id: 'green', label: 'Meadow', code: 'PYG', hex: '#70F53A', rgb: [112, 245, 58] },
  cyan: { id: 'cyan', label: 'Lagoon', code: 'PSB', hex: '#1CCEC8', rgb: [28, 206, 200] },
  blue: { id: 'blue', label: 'Deep Blue', code: 'PBL', hex: '#2A7EE8', rgb: [42, 126, 232] },
};

const PIGMENT_CYCLE: PigmentSlot[] = ['cyan', 'green', 'blue', 'none'];

const PIGMENT_PRESETS: { id: string; label: string; slots: PigmentSlots; isMax?: boolean }[] = [
  { id: 'none-0', label: '0 g', slots: ['none', 'none', 'none', 'none', 'none', 'none'] },
  { id: 'cyan-5', label: '5 g/kg', slots: ['cyan', 'none', 'none', 'none', 'none', 'none'] },
  { id: 'cyan-10', label: '10 g/kg', slots: ['cyan', 'cyan', 'none', 'none', 'none', 'none'] },
  { id: 'cyan-15', label: 'Lagoon 15 g', slots: ['cyan', 'cyan', 'cyan', 'none', 'none', 'none'] },
  { id: 'green-15', label: 'Meadow 15 g', slots: ['green', 'green', 'green', 'none', 'none', 'none'] },
  { id: 'blue-15', label: 'Deep Blue 15 g', slots: ['blue', 'blue', 'blue', 'none', 'none', 'none'] },
  { id: 'trio-15', label: 'MIX 15 g', slots: ['green', 'cyan', 'blue', 'none', 'none', 'none'] },
  { id: 'cyan-20', label: '20 g/kg', slots: ['cyan', 'cyan', 'cyan', 'cyan', 'none', 'none'] },
  { id: 'cyan-25', label: '25 g/kg', slots: ['cyan', 'cyan', 'cyan', 'cyan', 'cyan', 'none'] },
  { id: 'cyan-30', label: 'Lagoon 30 g MAX', slots: ['cyan', 'cyan', 'cyan', 'cyan', 'cyan', 'cyan'], isMax: true },
  { id: 'green-30', label: 'Meadow 30 g MAX', slots: ['green', 'green', 'green', 'green', 'green', 'green'], isMax: true },
  { id: 'blue-30', label: 'Deep Blue 30 g MAX', slots: ['blue', 'blue', 'blue', 'blue', 'blue', 'blue'], isMax: true },
  { id: 'trio-30', label: 'MIX 30 g MAX', slots: ['green', 'cyan', 'blue', 'green', 'cyan', 'blue'], isMax: true },
];

// ============================================================================
// PROPORTIONAL 100% REBALANCING ENGINE (ZERO STUCK SLIDERS)
// ============================================================================
function distributeIntegerUnits(
  items: { code: number; weight: number; maxCap?: number }[],
  totalUnits: number
): Record<number, number> {
  const result: Record<number, number> = {};
  if (items.length === 0 || totalUnits <= 0) return result;

  const totalWeight = items.reduce((s, it) => s + it.weight, 0);
  const raw = items.map((it) => {
    const exact =
      totalWeight > 0 ? (totalUnits * it.weight) / totalWeight : totalUnits / items.length;
    const floored = Math.floor(exact);
    return { code: it.code, val: floored, frac: exact - floored };
  });

  let remainder = totalUnits - raw.reduce((s, r) => s + r.val, 0);
  raw.sort((a, b) => b.frac - a.frac);
  for (let i = 0; i < raw.length && remainder > 0; i++) {
    raw[i].val += 1;
    remainder -= 1;
  }

  for (const r of raw) {
    if (r.val > 0) result[r.code] = r.val;
  }
  return result;
}

function updateMixState(
  prev: Record<number, number>,
  lockedCodes: Set<number>,
  code: number,
  rawTarget: number,
  balanceMode: BalanceMode,
  stepSize: 1 | 5
): Record<number, number> {
  if (lockedCodes.has(code)) return prev;

  const snap = (v: number) =>
    Math.max(0, Math.min(100, Math.round(v / stepSize) * stepSize));

  const target = snap(rawTarget);
  const currentVal = prev[code] ?? 0;
  if (target === currentVal) return prev;

  // Enforce maximum 4 active stone colors in the mix
  if (currentVal === 0 && target > 0) {
    const activeCount = AGGREGATE_CHANNELS.reduce(
      (count, ch) => count + ((prev[ch.code] ?? 0) > 0 ? 1 : 0),
      0
    );
    if (activeCount >= MAX_STONE_COLORS) return prev;
  }

  if (balanceMode === 'manual') {
    const otherTotal = AGGREGATE_CHANNELS.reduce(
      (s, ch) => (ch.code === code ? s : s + (prev[ch.code] ?? 0)),
      0
    );
    const allowed = Math.min(target, Math.max(0, 100 - otherTotal));
    const next = { ...prev };
    if (allowed <= 0) delete next[code];
    else next[code] = allowed;
    return next;
  }

  // AUTO-BALANCE 100% MODE: smoothly glides every slider without hitting dead walls
  const otherLockedSum = AGGREGATE_CHANNELS.reduce(
    (s, ch) => (ch.code !== code && lockedCodes.has(ch.code) ? s + (prev[ch.code] ?? 0) : s),
    0
  );
  const maxAllowed = Math.max(0, 100 - otherLockedSum);
  const clampedTarget = Math.min(target, maxAllowed);

  const otherUnlockedActive = AGGREGATE_CHANNELS.filter(
    (ch) => ch.code !== code && !lockedCodes.has(ch.code) && (prev[ch.code] ?? 0) > 0
  ).map((ch) => ({ code: ch.code, val: prev[ch.code] ?? 0 }));

  const next: Record<number, number> = {};
  // Preserve locked channels intact
  for (const ch of AGGREGATE_CHANNELS) {
    if (ch.code !== code && lockedCodes.has(ch.code) && (prev[ch.code] ?? 0) > 0) {
      next[ch.code] = prev[ch.code];
    }
  }
  if (clampedTarget > 0) {
    next[code] = clampedTarget;
  }

  const remainingForOtherUnlocked = maxAllowed - clampedTarget;

  if (otherUnlockedActive.length === 0) {
    // No other unlocked active channels exist yet — allow setting freely (user may add another next)
    return next;
  }

  const otherUnlockedSum = otherUnlockedActive.reduce((s, o) => s + o.val, 0);

  // If current total was < 100% and we're still <= 100%, just keep other channels untouched while filling free space
  const prevTotal = otherLockedSum + otherUnlockedSum + currentVal;
  if (prevTotal < 100 && clampedTarget + otherLockedSum + otherUnlockedSum <= 100) {
    for (const o of otherUnlockedActive) {
      next[o.code] = o.val;
    }
    return next;
  }

  // Otherwise proportionally rebalance other unlocked active channels to hit exact 100%
  if (remainingForOtherUnlocked > 0) {
    const unitCount = Math.round(remainingForOtherUnlocked / stepSize);
    const distributed = distributeIntegerUnits(
      otherUnlockedActive.map((o) => ({ code: o.code, weight: o.val })),
      unitCount
    );
    for (const [k, units] of Object.entries(distributed)) {
      const pct = units * stepSize;
      if (pct > 0) next[Number(k)] = pct;
    }
  }

  return next;
}

// ============================================================================
// FAST 60 FPS FACETED MINERAL GRAIN BED (DECOUPLED GEOMETRY & COLOR)
// ============================================================================
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface GrainGeometry {
  x: number;
  y: number;
  rx: number;
  ry: number;
  pass: 0 | 1;
  // Pre-computed unit polygon offsets relative to (cx, cy) scaled by (rx, ry)
  vx: number[];
  vy: number[];
  // Pre-computed deterministic rolls so sliding % never scrambles stone positions!
  colorRoll: number;
  phosphorRoll: number;
  phosphorPick: number;
  phosphorPower: number;
  shadeJitter: number;
  specular: number;
}

function generateGrainGeometry(
  seed: number,
  scaleMode: PreviewScaleMode,
  grainPxScale: number
): GrainGeometry[] {
  const rand = mulberry32(seed);
  // Calibrated fine 1.0-1.6 mm aggregate density matching real 15 g/kg sample boards
  // macro = 110×69 mm (~0.2 m), detail = 330×206 mm (~0.5 m); facade (3 m) uses dedicated pixel+star renderer
  if (scaleMode === 'facade') return [];
  const baseCols = scaleMode === 'macro' ? 58 : 88;
  const baseRows = scaleMode === 'macro' ? 36 : 55;
  const invScale = 1 / Math.max(0.75, Math.min(1.45, grainPxScale));
  const cols = Math.round(baseCols * invScale);
  const rows = Math.round(baseRows * invScale);

  const list: GrainGeometry[] = [];

  for (let pass = 0 as 0 | 1; pass <= 1; pass = (pass + 1) as 0 | 1) {
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (pass === 1 && rand() < 0.24) continue;

        const x = (col + 0.5 + (rand() - 0.5) * 0.92) / cols;
        const y = (row + 0.5 + (rand() - 0.5) * 0.92) / rows;
        const sizeVar = (pass === 0 ? 0.88 : 0.72) + rand() * 0.48;
        const rx = (0.64 / cols) * sizeVar;
        const ry = (0.64 / rows) * (0.76 + rand() * 0.44) * sizeVar;
        const rot = rand() * Math.PI * 2;

        const vCount = 5 + Math.floor(rand() * 3);
        const vx: number[] = [];
        const vy: number[] = [];
        for (let v = 0; v < vCount; v++) {
          const angle = rot + (v / vCount) * Math.PI * 2 + (rand() - 0.5) * 0.34;
          const rScale = 0.74 + rand() * 0.38;
          vx.push(Math.cos(angle) * rScale);
          vy.push(Math.sin(angle) * rScale);
        }

        list.push({
          x,
          y,
          rx,
          ry,
          pass,
          vx,
          vy,
          colorRoll: rand(),
          phosphorRoll: rand(),
          phosphorPick: rand(),
          phosphorPower: 0.68 + rand() * 0.32,
          shadeJitter: 0.84 + rand() * 0.32,
          specular: rand() > 0.65 ? 0.18 + rand() * 0.26 : 0.04,
        });
      }
    }
  }

  return list;
}

function buildCumulativeLookup(mix: Record<number, number>): { code: number; limit: number }[] {
  const entries = AGGREGATE_CHANNELS.map((ch) => ({
    code: ch.code,
    pct: mix[ch.code] ?? 0,
  })).filter((e) => e.pct > 0);

  const total = entries.reduce((s, e) => s + e.pct, 0);
  if (total <= 0) return [{ code: 0, limit: 1 }];

  const out: { code: number; limit: number }[] = [];
  let acc = 0;
  for (const e of entries) {
    acc += e.pct / total;
    out.push({ code: e.code, limit: acc });
  }
  if (out.length > 0) out[out.length - 1].limit = 1.0001;
  return out;
}

interface LabPhosphorChip {
  x: number;
  y: number;
  rxNorm: number;
  ryNorm: number;
  vx: number[];
  vy: number[];
  power: number;
  shadeJitter: number;
}

const labPhosphorChipCache: Partial<Record<'macro' | 'detail', LabPhosphorChip[]>> = {};

function getLabPhosphorChips(mode: 'macro' | 'detail'): LabPhosphorChip[] {
  const cached = labPhosphorChipCache[mode];
  if (cached) return cached;

  // Calibrated directly to real 5 g PYG + 5 g PSB + 5 g PBL (15 g/kg) photographs:
  // macro (10 cm): 840 chips at 30 g/kg -> 420 sharp glowing crystals at 15 g/kg (~140 per color)
  // detail (30 cm): 3,200 chips at 30 g/kg -> 1,600 crisp specks at 15 g/kg (~533 per color)
  const rand = mulberry32(mode === 'macro' ? 0x91e7a2b5 : 0x5c38d14f);
  const maxAt30g = mode === 'macro' ? 840 : 3200;
  const minR = mode === 'macro' ? 0.0024 : 0.0012;
  const maxR = mode === 'macro' ? 0.0064 : 0.0028;

  const chips: LabPhosphorChip[] = new Array(maxAt30g);
  for (let i = 0; i < maxAt30g; i++) {
    const sizeCurve = Math.pow(rand(), 1.38);
    const rxNorm = minR + sizeCurve * (maxR - minR);
    const ryNorm = rxNorm * (0.64 + rand() * 0.62) * 1.56; // compensate 16:10 canvas aspect
    const rot = rand() * Math.PI * 2;
    const vCount = 5 + Math.floor(rand() * 3);
    const vx: number[] = [];
    const vy: number[] = [];
    for (let v = 0; v < vCount; v++) {
      const a = rot + (v / vCount) * Math.PI * 2 + (rand() - 0.5) * 0.42;
      const rad = 0.66 + rand() * 0.46;
      vx.push(Math.cos(a) * rad);
      vy.push(Math.sin(a) * rad);
    }
    chips[i] = {
      x: 0.01 + rand() * 0.98,
      y: 0.01 + rand() * 0.98,
      rxNorm,
      ryNorm,
      vx,
      vy,
      power: 0.52 + Math.pow(rand(), 0.78) * 0.48,
      shadeJitter: 0.88 + rand() * 0.2,
    };
  }

  labPhosphorChipCache[mode] = chips;
  return chips;
}

function renderMosaicBuffer(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  geometry: GrainGeometry[],
  mix: Record<number, number>,
  pigmentSlots: PigmentSlot[],
  ambientLight: number,
  glowCharge: number,
  isEmpty: boolean
) {
  const bedR = Math.round(2 + ambientLight * 57);
  const bedG = Math.round(3 + ambientLight * 57);
  const bedB = Math.round(4 + ambientLight * 56);
  ctx.fillStyle = `rgb(${bedR},${bedG},${bedB})`;
  ctx.fillRect(0, 0, width, height);

  if (isEmpty) {
    ctx.fillStyle = 'rgba(244,244,240,0.68)';
    ctx.font = '500 14px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Vali vähemalt üks mineraalkivi toon vasakult', width / 2, height / 2);
    return;
  }

  const cumulative = buildCumulativeLookup(mix);
  const activePigments = pigmentSlots.filter((s): s is GlowAccent => s !== 'none');
  // Exact physical ratio: 1 rhombus = 5 g/kg (0.5%); 3 rhombuses = 15 g/kg (1.5%); max 6 rhombuses = 30 g/kg (3.0%)
  const gramsPerKg = Math.min(MAX_GLOW_G_PER_KG, activePigments.length * 5);

  const litFactor = 0.032 + ambientLight * 0.968;
  const drawShadow = ambientLight > 0.14;
  const drawFacets = ambientLight > 0.18;
  const shadowFill = `rgba(4,5,7,${(0.42 * ambientLight).toFixed(2)})`;

  for (let i = 0; i < geometry.length; i++) {
    const g = geometry[i];
    const cx = g.x * width;
    const cy = g.y * height;
    const rx = Math.max(1.5, g.rx * width);
    const ry = Math.max(1.5, g.ry * height);

    let chCode = cumulative[cumulative.length - 1].code;
    for (let k = 0; k < cumulative.length; k++) {
      if (g.colorRoll <= cumulative[k].limit) {
        chCode = cumulative[k].code;
        break;
      }
    }
    const ch = CHANNEL_BY_CODE.get(chCode) ?? AGGREGATE_CHANNELS[0];
    const vLen = g.vx.length;

    // 1. Resin pocket ambient occlusion shadow (offset bottom-right)
    if (drawShadow) {
      ctx.beginPath();
      ctx.moveTo(cx + 1.2 + g.vx[0] * rx, cy + 1.4 + g.vy[0] * ry);
      for (let v = 1; v < vLen; v++) {
        ctx.lineTo(cx + 1.2 + g.vx[v] * rx, cy + 1.4 + g.vy[v] * ry);
      }
      ctx.closePath();
      ctx.fillStyle = shadowFill;
      ctx.fill();
    }

    // 2. Main faceted mineral stone body
    const base = ch.baseRgb;
    const light = ch.lightRgb;
    const dark = ch.darkRgb;
    const shade = g.shadeJitter * litFactor;

    ctx.beginPath();
    ctx.moveTo(cx + g.vx[0] * rx, cy + g.vy[0] * ry);
    for (let v = 1; v < vLen; v++) {
      ctx.lineTo(cx + g.vx[v] * rx, cy + g.vy[v] * ry);
    }
    ctx.closePath();
    ctx.fillStyle = `rgb(${Math.min(255, (base[0] * shade) | 0)},${Math.min(
      255,
      (base[1] * shade) | 0
    )},${Math.min(255, (base[2] * shade) | 0)})`;
    ctx.fill();

    // 3. Fast 2-plane crystalline cleavage shading
    if (drawFacets && rx > 2.8) {
      ctx.beginPath();
      ctx.moveTo(cx - rx * 0.14, cy - ry * 0.14);
      ctx.lineTo(cx + g.vx[0] * rx * 0.88, cy + g.vy[0] * ry * 0.88);
      ctx.lineTo(cx + g.vx[1] * rx * 0.88, cy + g.vy[1] * ry * 0.88);
      ctx.lineTo(cx + g.vx[2] * rx * 0.88, cy + g.vy[2] * ry * 0.88);
      ctx.closePath();
      ctx.fillStyle = `rgba(${Math.min(255, (light[0] * shade) | 0)},${Math.min(
        255,
        (light[1] * shade) | 0
      )},${Math.min(255, (light[2] * shade) | 0)},0.62)`;
      ctx.fill();

      const last = vLen - 1;
      ctx.beginPath();
      ctx.moveTo(cx + rx * 0.08, cy + ry * 0.08);
      ctx.lineTo(cx + g.vx[last - 1] * rx * 0.92, cy + g.vy[last - 1] * ry * 0.92);
      ctx.lineTo(cx + g.vx[last] * rx * 0.92, cy + g.vy[last] * ry * 0.92);
      ctx.closePath();
      ctx.fillStyle = `rgba(${Math.min(255, (dark[0] * shade) | 0)},${Math.min(
        255,
        (dark[1] * shade) | 0
      )},${Math.min(255, (dark[2] * shade) | 0)},0.58)`;
      ctx.fill();

      if (g.specular > 0.12) {
        ctx.fillStyle = `rgba(255,255,255,${(g.specular * ambientLight * 0.65).toFixed(2)})`;
        ctx.fillRect(cx - rx * 0.34, cy - ry * 0.34, Math.max(1.2, rx * 0.22), Math.max(1.2, ry * 0.18));
      }
    }
  }

  // 4. Real-photo-calibrated 1.0-1.6 mm photoluminescent crystal layer
  // Matches physical particle count of real 5 g + 5 g + 5 g (15 g/kg) 10 cm macro & 30 cm close-up photos
  const darkVisibility = Math.max(0, 1 - ambientLight * 1.18);
  const emissionStrength = glowCharge * (0.12 + 0.88 * Math.pow(darkVisibility, 0.82));

  if (activePigments.length > 0 && gramsPerKg > 0 && width >= 150) {
    const isDetail = geometry.length >= 5200;
    const chips = getLabPhosphorChips(isDetail ? 'detail' : 'macro');
    const activeCount = Math.max(1, Math.round((gramsPerKg / MAX_GLOW_G_PER_KG) * chips.length));

    // Daylight appearance: crisp matte off-white/ivory crystal fragments embedded in dark stone
    if (ambientLight > 0.07) {
      for (let i = 0; i < activeCount; i++) {
        const chip = chips[i];
        const cx = chip.x * width;
        const cy = chip.y * height;
        const rx = Math.max(1.1, chip.rxNorm * width);
        const ry = Math.max(1.1, chip.ryNorm * height);
        const shade = chip.shadeJitter * litFactor;

        ctx.beginPath();
        ctx.moveTo(cx + chip.vx[0] * rx, cy + chip.vy[0] * ry);
        for (let v = 1; v < chip.vx.length; v++) {
          ctx.lineTo(cx + chip.vx[v] * rx, cy + chip.vy[v] * ry);
        }
        ctx.closePath();
        ctx.fillStyle = `rgb(${Math.min(255, (242 * shade) | 0)},${Math.min(
          255,
          (238 * shade) | 0
        )},${Math.min(255, (228 * shade) | 0)})`;
        ctx.fill();
      }
    }

    // Dark-room emission: razor-sharp faceted colored crystals with zero hazy fog
    if (emissionStrength > 0.02 && ambientLight < 0.88) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < activeCount; i++) {
        const chip = chips[i];
        const accent = activePigments[i % activePigments.length];
        const [pr, pg, pb] = PIGMENT_META[accent].rgb;
        const cx = chip.x * width;
        const cy = chip.y * height;
        const rx = Math.max(1.15, chip.rxNorm * width);
        const ry = Math.max(1.15, chip.ryNorm * height);
        const pwr = emissionStrength * chip.power * (1 - ambientLight * 0.78);
        if (pwr <= 0.015) continue;

        if (!isDetail) {
          const haloR = Math.max(rx, ry) * (1.16 + pwr * 0.16);
          const halo = ctx.createRadialGradient(cx, cy, Math.min(rx, ry) * 0.12, cx, cy, haloR);
          halo.addColorStop(0, `rgba(${pr},${pg},${pb},${(0.18 * pwr).toFixed(3)})`);
          halo.addColorStop(0.55, `rgba(${pr},${pg},${pb},${(0.04 * pwr).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${pr},${pg},${pb},0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.moveTo(cx + chip.vx[0] * rx, cy + chip.vy[0] * ry);
        for (let v = 1; v < chip.vx.length; v++) {
          ctx.lineTo(cx + chip.vx[v] * rx, cy + chip.vy[v] * ry);
        }
        ctx.closePath();
        ctx.fillStyle = `rgba(${Math.min(255, pr + 26)},${Math.min(255, pg + 26)},${Math.min(
          255,
          pb + 26
        )},${(0.96 * pwr).toFixed(3)})`;
        ctx.fill();
      }

      ctx.restore();
    }
  }

  // Subtle macro lens edge falloff
  const vignette = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    Math.min(width, height) * 0.38,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.74
  );
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, `rgba(4,6,9,${(0.15 + (1 - ambientLight) * 0.24).toFixed(2)})`);
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}

interface FacadeStar {
  x: number;
  y: number;
  roll: number; // 0..1 compared against gramsPerKg / MAX_GLOW_G_PER_KG
  pick: number;
  power: number;
  size: number;
}

function generateFacade3mStars(seed: number, grainPxScale: number): FacadeStar[] {
  const rand = mulberry32((seed ^ 0x5f3759df) >>> 0);
  // 2.4 × 1.5 m (3.6 m²) architectural facade viewed from 3 m distance (calibrated to 1 m real photo density):
  // ~9,250 razor-sharp pinpoint crystals at 15 g/kg (5g+5g+5g), ~18,500 at 30 g/kg MAX (3.0%)
  const densityAdjust = 1 / Math.max(0.78, Math.min(1.38, grainPxScale));
  const maxPool = Math.round(18500 * densityAdjust);
  const stars: FacadeStar[] = new Array(maxPool);
  for (let i = 0; i < maxPool; i++) {
    stars[i] = {
      x: rand(),
      y: rand(),
      roll: rand(),
      pick: rand(),
      power: 0.42 + rand() * 0.58,
      size: 0.55 + rand() * 0.55,
    };
  }
  return stars;
}

const facadeGlowSpriteCache: Partial<Record<GlowAccent, HTMLCanvasElement>> = {};

function getFacadeGlowSprite(accent: GlowAccent): HTMLCanvasElement {
  const cached = facadeGlowSpriteCache[accent];
  if (cached) return cached;

  const size = 10;
  const half = size / 2;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sCtx = sprite.getContext('2d');
  if (sCtx) {
    const [pr, pg, pb] = PIGMENT_META[accent].rgb;
    // Ultra-sharp crystal pinpoint with zero fog (calibrated to real 1 m dark-room photograph)
    const g = sCtx.createRadialGradient(half, half, 0.2, half, half, half);
    g.addColorStop(0, `rgba(${Math.min(255, pr + 42)},${Math.min(255, pg + 42)},${Math.min(255, pb + 42)},1)`);
    g.addColorStop(0.28, `rgba(${pr},${pg},${pb},0.96)`);
    g.addColorStop(0.46, `rgba(${pr},${pg},${pb},0.12)`);
    g.addColorStop(1, `rgba(${pr},${pg},${pb},0)`);
    sCtx.fillStyle = g;
    sCtx.fillRect(0, 0, size, size);
  }
  facadeGlowSpriteCache[accent] = sprite;
  return sprite;
}

function renderFacade3mBuffer(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  seed: number,
  facadeStars: FacadeStar[],
  mix: Record<number, number>,
  pigmentSlots: PigmentSlot[],
  ambientLight: number,
  glowCharge: number,
  isEmpty: boolean
) {
  if (isEmpty) {
    ctx.fillStyle = `rgb(${Math.round(7 + ambientLight * 52)},${Math.round(
      8 + ambientLight * 52
    )},${Math.round(10 + ambientLight * 50)})`;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(244,244,240,0.68)';
    ctx.font = '500 14px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Vali vähemalt üks mineraalkivi toon vasakult', width / 2, height / 2);
    return;
  }

  const cumulative = buildCumulativeLookup(mix);
  const activePigments = pigmentSlots.filter((s): s is GlowAccent => s !== 'none');
  const gramsPerKg = Math.min(MAX_GLOW_G_PER_KG, activePigments.length * 5);
  const weightFraction = gramsPerKg / 1000;

  // Compact 256-entry RGB lookup table directly from the active stone mix ratios
  const lutR = new Uint8Array(256);
  const lutG = new Uint8Array(256);
  const lutB = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    const t = (i + 0.5) / 256;
    let chCode = cumulative[cumulative.length - 1].code;
    for (let k = 0; k < cumulative.length; k++) {
      if (t <= cumulative[k].limit) {
        chCode = cumulative[k].code;
        break;
      }
    }
    const ch = CHANNEL_BY_CODE.get(chCode) ?? AGGREGATE_CHANNELS[0];
    lutR[i] = ch.baseRgb[0];
    lutG[i] = ch.baseRgb[1];
    lutB[i] = ch.baseRgb[2];
  }

  const litFactor = 0.045 + ambientLight * 0.955;
  const img = ctx.createImageData(width, height);
  const data = img.data;
  const invW = 1 / width;
  const invH = 1 / height;

  // Pass 1: Pixel-accurate 3 m facade mineral plaster texture (~2.5 mm/px -> 2 fine grains blended per pixel)
  let s = (seed ^ 0x9e3779b9) >>> 0;
  for (let y = 0; y < height; y++) {
    const ny = y * invH;
    const rowTrowel = Math.sin(ny * 9.4 + 0.7) * 0.018;
    for (let x = 0; x < width; x++) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const i1 = (s >>> 24) & 255;
      const shade1 = ((s >>> 16) & 255) / 255;
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const i2 = (s >>> 24) & 255;

      let r = lutR[i1] * 0.62 + lutR[i2] * 0.38;
      let g = lutG[i1] * 0.62 + lutG[i2] * 0.38;
      let b = lutB[i1] * 0.62 + lutB[i2] * 0.38;

      const nx = x * invW;
      const archGrad =
        1.04 - (nx * 0.055 + ny * 0.075) + rowTrowel + Math.sin(nx * 7.2 + ny * 4.1) * 0.016;
      const microContrast = 0.87 + shade1 * 0.26;
      const factor = litFactor * archGrad * microContrast;

      // Subtle pale daylight micro-specks for glowsand proportion (barely visible from 3 m)
      if (ambientLight > 0.25 && weightFraction > 0 && ((s >>> 8) & 1023) < weightFraction * 1024) {
        r = r * 0.52 + 224 * 0.48;
        g = g * 0.52 + 230 * 0.48;
        b = b * 0.52 + 218 * 0.48;
      }

      const idx = (y * width + x) * 4;
      data[idx] = Math.min(255, Math.max(0, (r * factor) | 0));
      data[idx + 1] = Math.min(255, Math.max(0, (g * factor) | 0));
      data[idx + 2] = Math.min(255, Math.max(0, (b * factor) | 0));
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Subtle architectural lighting depth at 3 m scale
  const vig = ctx.createRadialGradient(
    width * 0.42,
    height * 0.36,
    width * 0.16,
    width * 0.5,
    height * 0.5,
    width * 0.78
  );
  vig.addColorStop(0, 'rgba(255,255,255,0.025)');
  vig.addColorStop(1, `rgba(4,6,10,${(0.24 + (1 - ambientLight) * 0.18).toFixed(2)})`);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  // Pass 2: Crisp architectural pinpoint starlight across the 2.4 × 1.5 m wall at 3 m distance
  const darkVisibility = Math.max(0, 1 - ambientLight * 1.18);
  const emissionStrength = glowCharge * (0.12 + 0.88 * Math.pow(darkVisibility, 0.82));
  const activeThreshold = gramsPerKg / MAX_GLOW_G_PER_KG;

  if (emissionStrength > 0.02 && ambientLight < 0.88 && activePigments.length > 0 && activeThreshold > 0) {
    const scaleRatio = width / 960;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 0; i < facadeStars.length; i++) {
      const st = facadeStars[i];
      if (st.roll >= activeThreshold) continue;

      const pwr = emissionStrength * st.power * (1 - ambientLight * 0.78);
      if (pwr <= 0.02) continue;

      const accent =
        activePigments[Math.min(activePigments.length - 1, Math.floor(st.pick * activePigments.length))];
      const sprite = getFacadeGlowSprite(accent);
      const drawSize = (1.65 + st.size * 1.45) * scaleRatio;
      const cx = st.x * width;
      const cy = st.y * height;

      ctx.globalAlpha = Math.min(1, pwr * 0.96);
      ctx.drawImage(sprite, cx - drawSize * 0.5, cy - drawSize * 0.5, drawSize, drawSize);
    }

    ctx.restore();
  }
}

// Memoized hyper-realistic stone swatch thumbnail (renders once per channel)
const AggregateMacroSwatch: React.FC<{
  channel: AggregateChannel;
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
}> = React.memo(({ channel, active, disabled, onClick }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = 96;
    const h = 64;
    canvas.width = w;
    canvas.height = h;
    const geom = generateGrainGeometry(9001 + channel.code * 7919, 'macro', 1.55);
    renderMosaicBuffer(ctx, w, h, geom, { [channel.code]: 100 }, ['none', 'none', 'none'], 0.96, 0, false);
  }, [channel]);

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      title={
        disabled
          ? 'Korraga saab segada kuni 4 kivivärvi — vähenda üks aktiivne toon 0%-ni'
          : `${channel.labelEt}: kliki kiireks lisamiseks / fokuseerimiseks`
      }
      className="relative rounded-[4px] overflow-hidden shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#38F2FF]"
      style={{
        boxShadow: active ? '0 0 0 1.5px rgba(56,242,255,0.75)' : '0 0 0 1px rgba(128,128,128,0.28)',
      }}
    >
      <canvas ref={ref} aria-hidden="true" className="w-[32px] h-[22px] block" />
    </button>
  );
});

// ============================================================================
// COMPACT SINGLE-LINE TACTILE MINERAL PROPORTION ROW (ZERO LAG, FULL A11Y)
// ============================================================================
interface MineralRowProps {
  channel: AggregateChannel;
  value: number;
  maxAllowed: number;
  weightKg: number;
  locked: boolean;
  limitBlocked: boolean;
  stepSize: 1 | 5;
  isNight: boolean;
  activeAccent: string;
  textPrimary: string;
  textMuted: string;
  borderCol: string;
  panelSubBg: string;
  onChange: (code: number, nextValue: number) => void;
  onDragStart: () => void;
  onDragEnd: () => void;
  onStep: (code: number, delta: number) => void;
  onToggleLock: (code: number) => void;
  onQuickBoost: (code: number) => void;
}

const MineralProportionRow: React.FC<MineralRowProps> = React.memo(
  ({
    channel,
    value,
    maxAllowed,
    weightKg,
    locked,
    limitBlocked,
    stepSize,
    isNight,
    activeAccent,
    textPrimary,
    textMuted,
    borderCol,
    panelSubBg,
    onChange,
    onDragStart,
    onDragEnd,
    onStep,
    onToggleLock,
    onQuickBoost,
  }) => {
    const isActive = value > 0;
    const isHardCapped = limitBlocked || (!locked && maxAllowed === 0 && value === 0);

    return (
      <div
        className="flex items-center gap-1.5 py-1 px-1.5 rounded-md transition-colors"
        title={
          limitBlocked
            ? 'Korraga saab segada kuni 4 kivivärvi — vähenda üks aktiivne toon 0%-ni'
            : `${channel.code} ${channel.labelEt}: ${value}% (${weightKg.toFixed(2)} kg)`
        }
        style={{
          backgroundColor: isActive
            ? isNight
              ? 'rgba(255,255,255,0.045)'
              : 'rgba(16,24,32,0.045)'
            : 'transparent',
          opacity: limitBlocked ? 0.45 : 1,
        }}
      >
        <AggregateMacroSwatch
          channel={channel}
          active={isActive}
          disabled={limitBlocked}
          onClick={() => onQuickBoost(channel.code)}
        />

        <label
          htmlFor={`agg-slider-${channel.code}`}
          className="w-[88px] sm:w-[98px] shrink-0 text-[11px] font-medium truncate cursor-pointer select-none"
          style={{ color: isActive ? textPrimary : textMuted }}
        >
          <span className="font-mono-spec opacity-55 mr-1">{channel.code}</span>
          {channel.labelEt}
        </label>

        {/* Compact Single-Line Tactile Track + Steppers */}
        <button
          type="button"
          disabled={locked || value <= 0}
          onClick={() => onStep(channel.code, -5)}
          aria-label={`Vähenda ${channel.labelEt} 5%`}
          className="w-5 h-5 rounded border flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-30 disabled:cursor-default hover:opacity-85"
          style={{
            borderColor: borderCol,
            backgroundColor: panelSubBg,
            color: textPrimary,
          }}
        >
          <Minus className="w-2.5 h-2.5" aria-hidden="true" />
        </button>

        <div className="relative flex-1 min-w-[72px] h-6 flex items-center select-none touch-none">
          {/* Background Track */}
          <div
            className="w-full h-1.5 rounded-full overflow-hidden relative"
            style={{
              backgroundColor: isNight
                ? 'rgba(255,255,255,0.11)'
                : 'rgba(16,24,32,0.12)',
            }}
          >
            {maxAllowed < 100 && !locked && (
              <div
                className="absolute top-0 bottom-0 left-0 rounded-full"
                style={{
                  width: `${maxAllowed}%`,
                  backgroundColor: isNight
                    ? 'rgba(255,255,255,0.15)'
                    : 'rgba(16,24,32,0.16)',
                }}
              />
            )}
            <div
              className="absolute top-0 bottom-0 left-0 rounded-full"
              style={{
                width: `${value}%`,
                backgroundColor: locked
                  ? isNight
                    ? '#8A94A3'
                    : '#6B7280'
                  : isActive
                  ? activeAccent
                  : 'transparent',
              }}
            />
          </div>

          {/* Crisp Custom Thumb Indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 shadow-sm"
            style={{
              left: `${value}%`,
              backgroundColor: isNight ? '#0B0E14' : '#FFFFFF',
              borderColor: locked
                ? '#8A94A3'
                : isActive
                ? activeAccent
                : isNight
                ? 'rgba(255,255,255,0.45)'
                : 'rgba(16,24,32,0.45)',
              opacity: isHardCapped ? 0.45 : 1,
            }}
          />

          {/* Native Range Input (Full 24px Hit Target, Zero Browser Lag) */}
          <input
            id={`agg-slider-${channel.code}`}
            type="range"
            min={0}
            max={100}
            step={stepSize}
            disabled={locked || limitBlocked}
            value={value}
            onPointerDown={onDragStart}
            onPointerUp={onDragEnd}
            onPointerCancel={onDragEnd}
            onBlur={onDragEnd}
            onChange={(e) => onChange(channel.code, Number(e.target.value))}
            aria-label={`${channel.labelEt} osakaal protsentides`}
            aria-valuetext={`${value}% (${weightKg.toFixed(2)} kg)`}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed z-10 m-0"
          />
        </div>

        <button
          type="button"
          disabled={locked || limitBlocked || value >= maxAllowed}
          onClick={() => onStep(channel.code, 5)}
          aria-label={`Suurenda ${channel.labelEt} 5%`}
          className="w-5 h-5 rounded border flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-30 disabled:cursor-default hover:opacity-85"
          style={{
            borderColor: borderCol,
            backgroundColor: panelSubBg,
            color: textPrimary,
          }}
        >
          <Plus className="w-2.5 h-2.5" aria-hidden="true" />
        </button>

        <span
          className="font-mono-spec text-[11px] font-semibold tabular-nums w-[32px] text-right shrink-0"
          style={{ color: isActive ? activeAccent : textMuted }}
        >
          {value}%
        </span>

        <button
          type="button"
          onClick={() => onToggleLock(channel.code)}
          disabled={!isActive && !locked}
          title={
            locked
              ? 'Ava lukustus (luba protsenti muuta)'
              : 'Lukusta see kivi osakaal teiste muutmisel'
          }
          aria-label={
            locked
              ? `Ava ${channel.labelEt} lukustus`
              : `Lukusta ${channel.labelEt}`
          }
          aria-pressed={locked}
          className="w-5 h-5 rounded border flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-25 disabled:cursor-default hover:opacity-85"
          style={{
            borderColor: locked ? activeAccent : borderCol,
            backgroundColor: locked
              ? isNight
                ? 'rgba(56,242,255,0.14)'
                : 'rgba(16,24,32,0.12)'
              : 'transparent',
            color: locked ? activeAccent : textMuted,
          }}
        >
          {locked ? (
            <Lock className="w-2.5 h-2.5" aria-hidden="true" />
          ) : (
            <Unlock className="w-2.5 h-2.5" aria-hidden="true" />
          )}
        </button>
      </div>
    );
  }
);

// ============================================================================
// MAIN MATERIAL LAB COMPONENT
// ============================================================================
interface MosaicMaterialLabProps {
  theme: SurfaceTheme;
  glowAccent: GlowAccent;
  onChangeGlowAccent?: (accent: GlowAccent) => void;
  logoInk: LogoInkTone;
  onRequestSampleQuote?: (materialNote: string, source: string) => void;
}

export const MosaicMaterialLab: React.FC<MosaicMaterialLabProps> = ({
  theme,
  glowAccent,
  onChangeGlowAccent,
  logoInk,
  onRequestSampleQuote,
}) => {
  const isNight = theme === 'night';
  const inkHex = getLogoInkHex(logoInk);

  const [seriesId, setSeriesId] = useState<LabSeriesId>('M10');
  const [packWeightKg, setPackWeightKg] = useState<PackWeightKg>(15);
  const [mix, setMix] = useState<Record<number, number>>({ 0: 70, 1: 20, 2: 10 });
  const [lockedCodes, setLockedCodes] = useState<Set<number>>(() => new Set());
  const [balanceMode, setBalanceMode] = useState<BalanceMode>('auto');
  const [stepSize, setStepSize] = useState<1 | 5>(1);
  const [pigmentSlots, setPigmentSlots] = useState<PigmentSlots>([
    glowAccent,
    glowAccent,
    glowAccent,
    'none',
    'none',
    'none',
  ]);
  const [seed, setSeed] = useState<number>(20261201);
  const [compareLighting, setCompareLighting] = useState<'night' | 'day'>('night');
  const compare15CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const compare30CanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Studio viewport controls
  const [lightingMode, setLightingMode] = useState<PreviewLightingMode>('split');
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [customAmbient, setCustomAmbient] = useState<number>(8);
  const [afterglowPct, setAfterglowPct] = useState<number>(92);
  const [scaleMode, setScaleMode] = useState<PreviewScaleMode>('macro');

  // Interactive macro photo comparison curtain
  const [macroComparePct, setMacroComparePct] = useState<number>(50);
  const macroCompareRef = useRef<HTMLDivElement | null>(null);
  const draggingMacroRef = useRef<boolean>(false);

  // Copy feedback
  const [copiedField, setCopiedField] = useState<'code' | 'weights' | null>(null);

  // Canvas & Offscreen Buffers for 60–120 FPS rendering
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dayBufferRef = useRef<HTMLCanvasElement | null>(null);
  const nightBufferRef = useRef<HTMLCanvasElement | null>(null);
  const duskBufferRef = useRef<HTMLCanvasElement | null>(null);
  const previewWrapRef = useRef<HTMLDivElement | null>(null);
  const probeBadgeRef = useRef<HTMLSpanElement | null>(null);
  const draggingSplitRef = useRef<boolean>(false);
  const rafIdRef = useRef<number>(0);
  const splitPercentRef = useRef<number>(splitPercent);
  const lightingModeRef = useRef<PreviewLightingMode>(lightingMode);
  const mixRef = useRef<Record<number, number>>(mix);
  const dragBaselineRef = useRef<Record<number, number> | null>(null);

  useEffect(() => {
    splitPercentRef.current = splitPercent;
  }, [splitPercent]);

  useEffect(() => {
    lightingModeRef.current = lightingMode;
  }, [lightingMode]);

  useEffect(() => {
    mixRef.current = mix;
  }, [mix]);

  const activeSeries = useMemo(
    () => LAB_SERIES.find((s) => s.id === seriesId) ?? LAB_SERIES[0],
    [seriesId]
  );

  const totalPct = useMemo(
    () => AGGREGATE_CHANNELS.reduce((sum, ch) => sum + (mix[ch.code] ?? 0), 0),
    [mix]
  );
  const leftPct = Math.max(0, 100 - totalPct);

  // 3–6 rhombus pigment summary (1 romb = 5 g/kg; 3 rombi = 15 g/kg standard; max 6 rombi = 30 g/kg)
  const pigmentSummary = useMemo(() => {
    const active = pigmentSlots.filter((s): s is GlowAccent => s !== 'none');
    const gramsPerKg = Math.min(MAX_GLOW_G_PER_KG, active.length * 5);
    const totalGrams = gramsPerKg * packWeightKg;
    const isMax = gramsPerKg >= MAX_GLOW_G_PER_KG;

    const counts: Record<GlowAccent, number> = { green: 0, cyan: 0, blue: 0 };
    active.forEach((c) => {
      counts[c] += 1;
    });

    const present = (['cyan', 'green', 'blue'] as GlowAccent[])
      .filter((c) => counts[c] > 0)
      .sort((a, b) => counts[b] - counts[a]);

    const dominant: GlowAccent = present.length === 3 ? 'cyan' : present[0] ?? glowAccent;
    const dominantHex = PIGMENT_META[dominant].hex;

    let shortCode = 'NO-GLOW';
    let label = '0 g/kg · Baaskrohv (ilma helenduseta)';
    if (present.length === 1) {
      const m = PIGMENT_META[present[0]];
      shortCode = `${active.length}x${m.code}-${gramsPerKg}G`;
      label = `${m.label} (${m.code}) · ${gramsPerKg} g/kg${isMax ? ' MAX' : ''}`;
    } else if (present.length === 2) {
      const a = PIGMENT_META[present[0]];
      const b = PIGMENT_META[present[1]];
      shortCode = `${counts[present[0]]}x${a.code}+${counts[present[1]]}x${b.code}-${gramsPerKg}G`;
      label = `${counts[present[0]] * 5} g ${a.label} + ${counts[present[1]] * 5} g ${b.label} · ${gramsPerKg} g/kg`;
    } else if (present.length === 3) {
      shortCode = `MIX-PYG+PSB+PBL-${gramsPerKg}G`;
      label = `3-värvi MIX (${counts.green * 5} g PYG + ${counts.cyan * 5} g PSB + ${counts.blue * 5} g PBL) · ${gramsPerKg} g/kg`;
    }

    const breakdown = present.map((id) => ({
      ...PIGMENT_META[id],
      rhombuses: counts[id],
      gramsPerKg: counts[id] * 5,
      gramsTotal: counts[id] * 5 * packWeightKg,
    }));

    return {
      activeCount: active.length,
      gramsPerKg,
      totalGrams,
      pctByWeight: (gramsPerKg / 10).toFixed(1),
      isMax,
      dominant,
      dominantHex,
      shortCode,
      label,
      breakdown,
    };
  }, [pigmentSlots, packWeightKg, glowAccent]);

  const [interiorNightMode, setInteriorNightMode] = useState<boolean>(true);
  const [interiorDosageGrams, setInteriorDosageGrams] = useState<15 | 30>(15);

  const liveScenePalette = useMemo(() => {
    const active = pigmentSlots.filter((s): s is GlowAccent => s !== 'none');
    if (active.length === 0) return DEFAULT_MILLION_GLOW_PALETTE;
    return active.map((id) => PIGMENT_META[id].hex);
  }, [pigmentSlots]);

  // Exact industrial batching weights
  const recipe = useMemo(() => {
    const dryStoneTotalKg = Number((packWeightKg * (1 - activeSeries.binderRatio)).toFixed(3));
    const binderKg = Number((packWeightKg * activeSeries.binderRatio).toFixed(3));

    const stoneLines = AGGREGATE_CHANNELS.map((ch) => {
      const pct = mix[ch.code] ?? 0;
      return {
        channel: ch,
        pct,
        weightKg: Number(((dryStoneTotalKg * pct) / 100).toFixed(3)),
      };
    }).filter((line) => line.pct > 0);

    const shortAggregateCode =
      stoneLines.length > 0
        ? stoneLines.map((l) => `${l.channel.code}-${l.pct}`).join('/')
        : 'TYHI';

    const fullMosaicCode = `MG-${activeSeries.id}-${packWeightKg}KG / ${shortAggregateCode} / ${pigmentSummary.shortCode}`;

    const compactWeightsText =
      stoneLines.length > 0
        ? [
            stoneLines.map((l) => `${l.channel.code}/${l.weightKg.toFixed(3)}kg`).join(' '),
            binderKg > 0 ? `Sideaine/${binderKg.toFixed(3)}kg` : null,
            pigmentSummary.breakdown.length > 0
              ? pigmentSummary.breakdown.map((p) => `${p.code}/${p.gramsTotal}g`).join(' ')
              : null,
          ]
            .filter(Boolean)
            .join(' · ')
        : '0.000kg';

    return {
      dryStoneTotalKg,
      binderKg,
      stoneLines,
      shortAggregateCode,
      fullMosaicCode,
      compactWeightsText,
    };
  }, [packWeightKg, activeSeries, mix, pigmentSummary]);

  // Geometry is computed ONCE per (seed, scaleMode, series grain scale) — NEVER on slider drag!
  const geometry = useMemo(
    () => generateGrainGeometry(seed, scaleMode, activeSeries.grainPxScale),
    [seed, scaleMode, activeSeries.grainPxScale]
  );

  const facadeStars = useMemo(
    () => generateFacade3mStars(seed, activeSeries.grainPxScale),
    [seed, activeSeries.grainPxScale]
  );

  // Instant composite from cached offscreen Day / Night / Dusk buffers (< 0.5 ms!)
  const compositeVisibleCanvas = useCallback(
    (mode: PreviewLightingMode, splitPct: number) => {
      const canvas = canvasRef.current;
      const dayBuf = dayBufferRef.current;
      const nightBuf = nightBufferRef.current;
      const duskBuf = duskBufferRef.current;
      if (!canvas || !dayBuf || !nightBuf || !duskBuf) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = dayBuf.width;
      const H = dayBuf.height;
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }

      if (mode === 'split') {
        const splitX = Math.round((splitPct / 100) * W);
        ctx.clearRect(0, 0, W, H);
        if (splitX > 0) {
          ctx.drawImage(dayBuf, 0, 0, splitX, H, 0, 0, splitX, H);
        }
        if (splitX < W) {
          ctx.drawImage(nightBuf, splitX, 0, W - splitX, H, splitX, 0, W - splitX, H);
        }
      } else if (mode === 'day') {
        ctx.drawImage(dayBuf, 0, 0);
      } else if (mode === 'dusk') {
        ctx.drawImage(duskBuf, 0, 0);
      } else {
        ctx.drawImage(nightBuf, 0, 0);
      }
    },
    []
  );

  // Re-render offscreen Day / Night / Dusk buffers ONLY when material or optics change (never on split drag!)
  useEffect(() => {
    cancelAnimationFrame(rafIdRef.current);
    rafIdRef.current = requestAnimationFrame(() => {
      const W = 960;
      const H = 600;

      if (!dayBufferRef.current) {
        dayBufferRef.current = document.createElement('canvas');
      }
      if (!nightBufferRef.current) {
        nightBufferRef.current = document.createElement('canvas');
      }
      if (!duskBufferRef.current) {
        duskBufferRef.current = document.createElement('canvas');
      }

      const dayBuf = dayBufferRef.current;
      const nightBuf = nightBufferRef.current;
      const duskBuf = duskBufferRef.current;
      dayBuf.width = W;
      dayBuf.height = H;
      nightBuf.width = W;
      nightBuf.height = H;
      duskBuf.width = W;
      duskBuf.height = H;

      const isEmpty = totalPct === 0;
      const glowEnergy = afterglowPct / 100;

      const drawAtScale = (
        ctx: CanvasRenderingContext2D,
        amb: number,
        charge: number
      ) => {
        if (scaleMode === 'facade') {
          renderFacade3mBuffer(ctx, W, H, seed, facadeStars, mix, pigmentSlots, amb, charge, isEmpty);
        } else {
          renderMosaicBuffer(ctx, W, H, geometry, mix, pigmentSlots, amb, charge, isEmpty);
        }
      };

      const dCtx = dayBuf.getContext('2d');
      if (dCtx) {
        drawAtScale(dCtx, 0.98, 0);
      }

      const nCtx = nightBuf.getContext('2d');
      if (nCtx) {
        drawAtScale(nCtx, Math.min(0.32, customAmbient / 100), glowEnergy);
      }

      const kCtx = duskBuf.getContext('2d');
      if (kCtx) {
        drawAtScale(kCtx, 0.34, glowEnergy);
      }

      compositeVisibleCanvas(lightingModeRef.current, splitPercentRef.current);
    });

    return () => cancelAnimationFrame(rafIdRef.current);
  }, [
    geometry,
    facadeStars,
    scaleMode,
    seed,
    mix,
    pigmentSlots,
    customAmbient,
    afterglowPct,
    totalPct,
    compositeVisibleCanvas,
  ]);

  // Lighting mode toggle or Split curtain drag triggers ONLY the <0.5ms blit!
  useEffect(() => {
    compositeVisibleCanvas(lightingMode, splitPercent);
  }, [lightingMode, splitPercent, compositeVisibleCanvas]);

  // Render dedicated side-by-side 15 g/kg (Standard) vs 30 g/kg (Max) calibrated canvases
  useEffect(() => {
    const c15 = compare15CanvasRef.current;
    const c30 = compare30CanvasRef.current;
    if (!c15 || !c30) return;

    const W = 640;
    const H = 400;
    c15.width = W;
    c15.height = H;
    c30.width = W;
    c30.height = H;

    const activeList = pigmentSlots.filter((s): s is GlowAccent => s !== 'none');
    const baseTrio: [GlowAccent, GlowAccent, GlowAccent] =
      activeList.length >= 3
        ? [activeList[0], activeList[1], activeList[2]]
        : activeList.length === 2
        ? [activeList[0], activeList[0], activeList[1]]
        : activeList.length === 1
        ? [activeList[0], activeList[0], activeList[0]]
        : [glowAccent, glowAccent, glowAccent];

    const slots15: PigmentSlots = [baseTrio[0], baseTrio[1], baseTrio[2], 'none', 'none', 'none'];
    const slots30: PigmentSlots = [
      baseTrio[0],
      baseTrio[1],
      baseTrio[2],
      baseTrio[0],
      baseTrio[1],
      baseTrio[2],
    ];

    const amb = compareLighting === 'day' ? 0.98 : 0.06;
    const charge = compareLighting === 'day' ? 0 : afterglowPct / 100;
    const isEmpty = totalPct === 0;

    const ctx15 = c15.getContext('2d');
    if (ctx15) {
      if (scaleMode === 'facade') {
        renderFacade3mBuffer(ctx15, W, H, seed, facadeStars, mix, slots15, amb, charge, isEmpty);
      } else {
        renderMosaicBuffer(ctx15, W, H, geometry, mix, slots15, amb, charge, isEmpty);
      }
    }
    const ctx30 = c30.getContext('2d');
    if (ctx30) {
      if (scaleMode === 'facade') {
        renderFacade3mBuffer(ctx30, W, H, seed, facadeStars, mix, slots30, amb, charge, isEmpty);
      } else {
        renderMosaicBuffer(ctx30, W, H, geometry, mix, slots30, amb, charge, isEmpty);
      }
    }
  }, [
    geometry,
    facadeStars,
    scaleMode,
    seed,
    mix,
    pigmentSlots,
    glowAccent,
    compareLighting,
    afterglowPct,
    totalPct,
  ]);

  const handleSliderDragStart = useCallback(() => {
    dragBaselineRef.current = { ...mixRef.current };
  }, []);

  const handleSliderDragEnd = useCallback(() => {
    dragBaselineRef.current = null;
  }, []);

  // Stable callbacks for memoized mineral slider rows (uses drag baseline for zero drift!)
  const handleAggregateChange = useCallback(
    (code: number, nextValue: number) => {
      setMix((prev) => {
        const base = dragBaselineRef.current ?? prev;
        return updateMixState(base, lockedCodes, code, nextValue, balanceMode, stepSize);
      });
    },
    [lockedCodes, balanceMode, stepSize]
  );

  const handleAggregateStep = useCallback(
    (code: number, delta: number) => {
      setMix((prev) => {
        const cur = prev[code] ?? 0;
        const target = Math.max(0, Math.min(100, cur + delta));
        return updateMixState(prev, lockedCodes, code, target, balanceMode, 1);
      });
    },
    [lockedCodes, balanceMode]
  );

  const handleToggleLock = useCallback((code: number) => {
    setLockedCodes((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  }, []);

  const handleQuickBoost = useCallback(
    (code: number) => {
      setMix((prev) => {
        const cur = prev[code] ?? 0;
        const target = cur === 0 ? 20 : cur < 50 ? cur + 15 : 0;
        return updateMixState(prev, lockedCodes, code, target, balanceMode, stepSize);
      });
    },
    [lockedCodes, balanceMode, stepSize]
  );

  const handleClear = () => {
    setMix({});
    setLockedCodes(new Set());
  };

  const handleEqualize = () => {
    setMix((prev) => {
      const activeCodes = AGGREGATE_CHANNELS.filter((ch) => (prev[ch.code] ?? 0) > 0).map(
        (ch) => ch.code
      );
      if (activeCodes.length === 0) return { 0: 50, 1: 30, 2: 20 };
      const unitCount = Math.round(100 / stepSize);
      const dist = distributeIntegerUnits(
        activeCodes.map((c) => ({ code: c, weight: 1 })),
        unitCount
      );
      const next: Record<number, number> = {};
      for (const [k, u] of Object.entries(dist)) {
        if (u > 0) next[Number(k)] = u * stepSize;
      }
      return next;
    });
  };

  const handleNormalizeTo100 = () => {
    if (leftPct <= 0) return;
    setMix((prev) => {
      const active = AGGREGATE_CHANNELS.filter((ch) => (prev[ch.code] ?? 0) > 0);
      if (active.length === 0) return { 0: 100 };
      const unitCount = Math.round(100 / stepSize);
      const dist = distributeIntegerUnits(
        active.map((ch) => ({ code: ch.code, weight: prev[ch.code] ?? 0 })),
        unitCount
      );
      const next: Record<number, number> = {};
      for (const [k, u] of Object.entries(dist)) {
        if (u > 0) next[Number(k)] = u * stepSize;
      }
      return next;
    });
  };

  const handleRegenerate = () => {
    setSeed((s) => (s * 1664525 + 1013904223) >>> 0);
  };

  const handleApplyPreset = (preset: CuratedMosaicPreset) => {
    setSeriesId(preset.series);
    setMix({ ...preset.mix });
    setLockedCodes(new Set());
    setPigmentSlots([...preset.pigments]);
    const firstActive = preset.pigments.find((p): p is GlowAccent => p !== 'none');
    if (firstActive) onChangeGlowAccent?.(firstActive);
  };

  const handleCycleRhombus = (idx: 0 | 1 | 2 | 3 | 4 | 5) => {
    setPigmentSlots((prev) => {
      const next: PigmentSlots = [...prev];
      const curIdx = PIGMENT_CYCLE.indexOf(prev[idx]);
      const nextVal = PIGMENT_CYCLE[(curIdx + 1) % PIGMENT_CYCLE.length];
      next[idx] = nextVal;
      if (nextVal !== 'none') onChangeGlowAccent?.(nextVal);
      return next;
    });
  };

  const handleSetDosageGrams = (targetGrams: number) => {
    const clampedSteps = Math.max(0, Math.min(6, Math.round(targetGrams / 5)));
    setPigmentSlots((prev) => {
      const existing = prev.filter((s): s is GlowAccent => s !== 'none');
      const pattern: GlowAccent[] = existing.length > 0 ? existing : [glowAccent];
      const next: PigmentSlots = ['none', 'none', 'none', 'none', 'none', 'none'];
      for (let i = 0; i < clampedSteps; i++) {
        next[i] = pattern[i % pattern.length];
      }
      return next;
    });
  };

  const handleCopyText = (text: string, field: 'code' | 'weights') => {
    navigator.clipboard?.writeText(text);
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((cur) => (cur === field ? null : cur));
    }, 1800);
  };

  const scrollToMixer = () => {
    document.getElementById('lab-mixer-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const updateSplitFromX = useCallback((clientX: number) => {
    const el = previewWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(4, Math.min(96, Math.round(pct))));
  }, []);

  const updateMacroCompareFromX = useCallback((clientX: number) => {
    const el = macroCompareRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setMacroComparePct(Math.max(5, Math.min(95, Math.round(pct))));
  }, []);

  // High-res PNG export: Day + Night Split Mosaic + Million Glow Recipe Spec Sheet
  const handleDownloadSpecPng = () => {
    const out = document.createElement('canvas');
    const W = 1600;
    const H = 1080;
    out.width = W;
    out.height = H;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#07090D';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#0E131B';
    ctx.fillRect(0, 0, W, 116);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(0, 115, W, 1);

    ctx.fillStyle = '#F4F4F0';
    ctx.font = '600 26px "Montserrat", sans-serif';
    ctx.fillText('MILLION GLOW  ·  MOSAIIGI & HELENDAVA LIIVA RETSEPT', 56, 56);
    ctx.fillStyle = '#9BA4B2';
    ctx.font = '400 15px "IBM Plex Mono", monospace';
    ctx.fillText(
      `SEERIA ${activeSeries.id} (${activeSeries.fraction})  ·  PAKEND ${packWeightKg} KG  ·  KULU ${activeSeries.coveragePer15kg}`,
      56,
      88
    );

    // 3–6 Rhombus badge top-right (shows 3 slots up to 15 g/kg, or 6 slots for 20–30 g/kg)
    const exportSlots =
      pigmentSummary.gramsPerKg > 15 ? pigmentSlots : pigmentSlots.slice(0, 3);
    const badgeStartX = exportSlots.length > 3 ? W - 404 : W - 246;
    const badgeStep = exportSlots.length > 3 ? 58 : 62;
    exportSlots.forEach((slot, idx) => {
      const bx = badgeStartX + idx * badgeStep;
      const by = 40;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(bx + 24, by);
      ctx.lineTo(bx + 48, by + 16);
      ctx.lineTo(bx + 24, by + 32);
      ctx.lineTo(bx, by + 16);
      ctx.closePath();
      if (slot === 'none') {
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = PIGMENT_META[slot].hex;
        ctx.fill();
      }
      ctx.restore();
    });

    const swatchX = 56;
    const swatchY = 152;
    const swatchW = 720;
    const swatchH = 520;

    const dayOff = document.createElement('canvas');
    dayOff.width = swatchW;
    dayOff.height = swatchH;
    const dCtx = dayOff.getContext('2d');
    if (dCtx) {
      if (scaleMode === 'facade') {
        renderFacade3mBuffer(dCtx, swatchW, swatchH, seed, facadeStars, mix, pigmentSlots, 0.98, 0, totalPct === 0);
      } else {
        renderMosaicBuffer(dCtx, swatchW, swatchH, geometry, mix, pigmentSlots, 0.98, 0, totalPct === 0);
      }
      ctx.drawImage(dayOff, swatchX, swatchY);
    }

    const nightOff = document.createElement('canvas');
    nightOff.width = swatchW;
    nightOff.height = swatchH;
    const nCtx = nightOff.getContext('2d');
    if (nCtx) {
      if (scaleMode === 'facade') {
        renderFacade3mBuffer(
          nCtx,
          swatchW,
          swatchH,
          seed,
          facadeStars,
          mix,
          pigmentSlots,
          0.07,
          afterglowPct / 100,
          totalPct === 0
        );
      } else {
        renderMosaicBuffer(
          nCtx,
          swatchW,
          swatchH,
          geometry,
          mix,
          pigmentSlots,
          0.07,
          afterglowPct / 100,
          totalPct === 0
        );
      }
      ctx.drawImage(nightOff, swatchX + swatchW + 48, swatchY);
    }

    ctx.fillStyle = 'rgba(5,6,8,0.82)';
    ctx.fillRect(swatchX + 16, swatchY + 16, 224, 34);
    ctx.fillRect(swatchX + swatchW + 64, swatchY + 16, 250, 34);
    ctx.fillStyle = '#F4F4F0';
    ctx.font = '500 13px "IBM Plex Mono", monospace';
    ctx.fillText('PÄEVAVALGUS · 100% LOODUSLIK', swatchX + 28, swatchY + 38);
    ctx.fillStyle = pigmentSummary.dominantHex;
    ctx.fillText('ÖÖHELENDUS · 0 W JÄRELHELENDUS', swatchX + swatchW + 76, swatchY + 38);

    const infoY = 716;
    ctx.fillStyle = '#0F141C';
    ctx.fillRect(56, infoY, W - 112, 308);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.strokeRect(56, infoY, W - 112, 308);

    ctx.fillStyle = '#8A94A3';
    ctx.font = '500 13px "IBM Plex Mono", monospace';
    ctx.fillText('MOSAIIGI KOOD (MOSAIC CODE)', 88, infoY + 42);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 22px "IBM Plex Mono", monospace';
    ctx.fillText(recipe.fullMosaicCode, 88, infoY + 76);

    ctx.fillStyle = '#8A94A3';
    ctx.font = '500 13px "IBM Plex Mono", monospace';
    ctx.fillText(`TOOTMISKAALUD (${packWeightKg} KG PAKEND)`, 88, infoY + 124);
    ctx.fillStyle = '#E5E7EB';
    ctx.font = '500 16px "IBM Plex Mono", monospace';
    ctx.fillText(recipe.compactWeightsText, 88, infoY + 154);

    ctx.fillStyle = '#9BA4B2';
    ctx.font = '400 14px "IBM Plex Mono", monospace';
    recipe.stoneLines.slice(0, 6).forEach((line, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      ctx.fillText(
        `[${line.channel.code}] ${line.channel.labelEt}: ${line.pct}%  ->  ${line.weightKg.toFixed(3)} kg`,
        88 + col * 470,
        infoY + 202 + row * 28
      );
    });

    ctx.fillStyle = pigmentSummary.dominantHex;
    ctx.font = '500 15px "IBM Plex Mono", monospace';
    ctx.fillText(
      `HELENDAV KRISTALLLIIV: ${pigmentSummary.label}  ·  KOKKU ${pigmentSummary.totalGrams} g / ${packWeightKg} kg`,
      88,
      infoY + 276
    );

    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = `million-glow-${activeSeries.id.toLowerCase()}-${recipe.shortAggregateCode.replace(/\//g, '_')}-${packWeightKg}kg.png`;
    a.click();
  };

  // Surface tokens aligned with Million Glow strict monochrome-light / obsidian-dark rules
  const panelBg = isNight ? '#0B0E14' : '#FFFFFF';
  const panelSubBg = isNight ? '#0F141D' : '#F4F4F0';
  const borderCol = isNight ? 'rgba(255,255,255,0.12)' : 'rgba(16,24,32,0.14)';
  const textPrimary = isNight ? '#F4F4F0' : inkHex;
  const textMuted = isNight ? '#9BA4B2' : '#4B525C';
  const activeAccent = isNight ? pigmentSummary.dominantHex : inkHex;

  // Compute maxAllowed per channel cleanly for both auto and manual modes
  const lockedTotal = useMemo(() => {
    let sum = 0;
    lockedCodes.forEach((c) => {
      sum += mix[c] ?? 0;
    });
    return sum;
  }, [lockedCodes, mix]);

  return (
    <div id="lab-mixer-top" className="py-4 sm:py-5 space-y-5">
      {/* =====================================================================
          COMPACT TOP CALIBRATION BAR (TITLE + PACK + 8 SERIES + PRESETS)
      ===================================================================== */}
      <section
        className="rounded-xl border p-3 space-y-2.5"
        style={{ backgroundColor: panelBg, borderColor: borderCol }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <h1
              className="text-base sm:text-lg font-medium leading-tight truncate"
              style={{ color: textPrimary }}
            >
              Mosaiigi &amp; Helendava Liiva Lab
            </h1>
            <p className="font-mono-spec text-[11px] tabular-nums truncate mt-0.5" style={{ color: textMuted }}>
              {activeSeries.id} ({activeSeries.fraction}) · Kulu {activeSeries.coveragePer15kg} · {activeSeries.note}
            </p>
          </div>

          {/* Pack Size Segmented Switch */}
          <div
            className="inline-flex items-center p-0.5 rounded-lg border shrink-0"
            style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
            role="group"
            aria-label="Pakendi netokaal"
          >
            {(
              [
                { kg: 15 as PackWeightKg, label: '15 kg ämber' },
                { kg: 25 as PackWeightKg, label: '25 kg profi' },
                { kg: 1 as PackWeightKg, label: '1 kg näidis' },
              ] as const
            ).map((opt) => {
              const active = packWeightKg === opt.kg;
              return (
                <button
                  key={opt.kg}
                  type="button"
                  onClick={() => setPackWeightKg(opt.kg)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  style={
                    active
                      ? {
                          backgroundColor: isNight ? '#192230' : inkHex,
                          color: isNight ? pigmentSummary.dominantHex : '#F4F4F0',
                        }
                      : { color: textMuted }
                  }
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact 8-Series Row */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1">
          {LAB_SERIES.map((s) => {
            const active = seriesId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSeriesId(s.id);
                  if (s.id === 'FS') setPackWeightKg(1);
                  else if (packWeightKg === 1) setPackWeightKg(15);
                }}
                title={`${s.name} · ${s.fraction}`}
                className="px-2 py-1 rounded-md border text-left transition-colors cursor-pointer"
                style={{
                  backgroundColor: active
                    ? isNight
                      ? '#151E2B'
                      : inkHex
                    : panelSubBg,
                  borderColor: active
                    ? isNight
                      ? pigmentSummary.dominantHex
                      : inkHex
                    : borderCol,
                  color: active ? '#F4F4F0' : textPrimary,
                }}
              >
                <div className="font-mono-spec text-[11px] font-semibold leading-tight flex items-center justify-between gap-1">
                  <span>{s.id}</span>
                  <span className="text-[10px] font-normal opacity-75 truncate">
                    {s.name.replace(`${s.id} `, '')}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Inline 1-Click Architectural Presets Strip */}
        <div
          className="pt-2 border-t flex flex-wrap items-center gap-1.5"
          style={{ borderColor: borderCol }}
        >
          <span className="font-mono-spec text-[10px] uppercase tracking-[0.12em] mr-1" style={{ color: textMuted }}>
            Baassegud:
          </span>
          {CURATED_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleApplyPreset(preset)}
              className="px-2 py-1 rounded-md border text-[11px] font-medium transition-colors cursor-pointer hover:opacity-85 whitespace-nowrap"
              style={{
                backgroundColor: panelSubBg,
                borderColor: borderCol,
                color: textPrimary,
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      {/* =====================================================================
          COMPACT SIDE-BY-SIDE LAB CONSOLE (CONTROLS IMMEDIATELY NEXT TO LIVE PREVIEW)
      ===================================================================== */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        {/* LEFT COLUMN: Compact 10-Channel Mineral Mixer (max 4 active) + 3-Rhombus Dosage */}
        <div className="md:col-span-6 lg:col-span-5 space-y-3">
          {/* 1. Natural Mineral Aggregate Channels (max 4 active simultaneously) */}
          <div
            className="rounded-xl border p-3 space-y-2"
            style={{ backgroundColor: panelBg, borderColor: borderCol }}
          >
            {/* Header + Status + Mode Switches */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-semibold" style={{ color: textPrimary }}>
                  1. Mineraalkivi osakaalud (kuni 4 tooni)
                </h2>
                <div
                  className="font-mono-spec text-[11px] font-semibold tabular-nums whitespace-nowrap shrink-0"
                  style={{
                    color:
                      leftPct === 0
                        ? isNight
                          ? '#3BFF8C'
                          : '#0D6E41'
                        : isNight
                        ? '#F5B942'
                        : '#9A5B00',
                  }}
                >
                  {leftPct === 0 ? '100% valmis' : `Jääk ${leftPct}%`}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div
                  className="inline-flex items-center p-0.5 rounded-md border"
                  style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
                  role="group"
                  aria-label="Osakaalude tasakaalustamise viis"
                >
                  {(
                    [
                      { id: 'auto' as BalanceMode, label: 'Automaatne 100%' },
                      { id: 'manual' as BalanceMode, label: 'Käsitsi jääk' },
                    ] as const
                  ).map((m) => {
                    const active = balanceMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setBalanceMode(m.id)}
                        className="px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap"
                        style={
                          active
                            ? {
                                backgroundColor: isNight ? '#1B2534' : inkHex,
                                color: isNight ? pigmentSummary.dominantHex : '#F4F4F0',
                              }
                            : { color: textMuted }
                        }
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  className="inline-flex items-center p-0.5 rounded-md border"
                  style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
                  role="group"
                  aria-label="Liuguri samm"
                >
                  {([1, 5] as const).map((st) => {
                    const active = stepSize === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStepSize(st)}
                        className="px-2 py-0.5 rounded font-mono-spec text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap"
                        style={
                          active
                            ? {
                                backgroundColor: isNight ? '#1B2534' : inkHex,
                                color: '#F4F4F0',
                              }
                            : { color: textMuted }
                        }
                      >
                        {st}%
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live 100% Stacked Composition Bar */}
              <div className="space-y-1">
                <div
                  className="h-2 w-full rounded-full overflow-hidden flex border"
                  style={{
                    backgroundColor: panelSubBg,
                    borderColor: borderCol,
                  }}
                  aria-label={`Segu proportsioon: ${totalPct}% täidetud`}
                >
                  {recipe.stoneLines.map((line) => (
                    <div
                      key={line.channel.code}
                      title={`${line.channel.labelEt}: ${line.pct}% (${line.weightKg.toFixed(2)} kg)`}
                      style={{
                        width: `${line.pct}%`,
                        backgroundColor: line.channel.barHex,
                      }}
                    />
                  ))}
                </div>
                <div
                  className="flex items-center justify-between font-mono-spec text-[10px] tabular-nums"
                  style={{ color: textMuted }}
                >
                  <span>
                    Aktiivseid toone: {recipe.stoneLines.length}/{MAX_STONE_COLORS} ·{' '}
                    {recipe.dryStoneTotalKg.toFixed(2)} kg
                  </span>
                  <span>
                    {recipe.stoneLines.length >= MAX_STONE_COLORS
                      ? '4 värvi täis (0% avab uue)'
                      : lockedCodes.size > 0
                      ? `Lukustatud: ${lockedCodes.size}`
                      : 'Kuni 4 tooni segus'}
                  </span>
                </div>
              </div>
            </div>

            {/* 10 Compact Single-Line Mineral Rows */}
            <div className="space-y-0.5">
              {AGGREGATE_CHANNELS.map((ch) => {
                const val = mix[ch.code] ?? 0;
                const isLocked = lockedCodes.has(ch.code);
                const limitBlocked = val === 0 && recipe.stoneLines.length >= MAX_STONE_COLORS;
                const maxAllowed = limitBlocked
                  ? 0
                  : balanceMode === 'auto'
                  ? isLocked
                    ? val
                    : Math.max(0, 100 - lockedTotal)
                  : val + leftPct;
                const weightKg = (recipe.dryStoneTotalKg * val) / 100;

                return (
                  <MineralProportionRow
                    key={ch.code}
                    channel={ch}
                    value={val}
                    maxAllowed={maxAllowed}
                    weightKg={weightKg}
                    locked={isLocked}
                    limitBlocked={limitBlocked}
                    stepSize={stepSize}
                    isNight={isNight}
                    activeAccent={activeAccent}
                    textPrimary={textPrimary}
                    textMuted={textMuted}
                    borderCol={borderCol}
                    panelSubBg={panelSubBg}
                    onChange={handleAggregateChange}
                    onDragStart={handleSliderDragStart}
                    onDragEnd={handleSliderDragEnd}
                    onStep={handleAggregateStep}
                    onToggleLock={handleToggleLock}
                    onQuickBoost={handleQuickBoost}
                  />
                );
              })}
            </div>

            {/* Compact Action Bar */}
            <div
              className="pt-2 border-t flex flex-wrap items-center justify-between gap-1.5"
              style={{ borderColor: borderCol }}
            >
              <div className="flex flex-wrap items-center gap-1">
                {leftPct > 0 && (
                  <button
                    type="button"
                    onClick={handleNormalizeTo100}
                    className="px-2 py-1 rounded-md border text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap hover:opacity-85"
                    style={{
                      borderColor: borderCol,
                      color: textPrimary,
                      backgroundColor: panelSubBg,
                    }}
                  >
                    Täida +{leftPct}%
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleEqualize}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap hover:opacity-85"
                  style={{
                    borderColor: borderCol,
                    color: textPrimary,
                    backgroundColor: panelSubBg,
                  }}
                >
                  <Equal className="w-3 h-3" aria-hidden="true" />
                  <span>Võrdsusta</span>
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap hover:opacity-85"
                  style={{
                    borderColor: borderCol,
                    color: textMuted,
                    backgroundColor: 'transparent',
                  }}
                >
                  <Trash2 className="w-3 h-3" aria-hidden="true" />
                  <span>Tühjenda</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleRegenerate}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-opacity whitespace-nowrap hover:opacity-90"
                style={{
                  backgroundColor: isNight ? '#38F2FF' : inkHex,
                  color: isNight ? '#050505' : '#F4F4F0',
                }}
              >
                <RefreshCw className="w-3 h-3" aria-hidden="true" />
                <span>Uus terajaotus</span>
              </button>
            </div>
          </div>

          {/* 2. Luminous Sand Dosage Module (1 romb = 5 g/kg · 15 g/kg standard · max 30 g/kg) */}
          <div
            className="rounded-xl border p-3 space-y-2.5"
            style={{ backgroundColor: panelBg, borderColor: borderCol }}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-semibold" style={{ color: textPrimary }}>
                2. Helendav liiv (15 g/kg standard · max 30 g/kg)
              </h2>
              <span
                className="font-mono-spec text-[11px] font-semibold tabular-nums whitespace-nowrap"
                style={{ color: activeAccent }}
              >
                {pigmentSummary.gramsPerKg} g/kg ({pigmentSummary.pctByWeight}%) · {pigmentSummary.totalGrams} g / {packWeightKg} kg
              </span>
            </div>

            {/* Direct 0–30 g/kg Dosage Slider + Instant 15 g / 30 g Max Switch */}
            <div
              className="rounded-lg border px-3 py-2 space-y-2"
              style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-spec text-[10px]" style={{ color: textMuted }}>
                  Suhe 1 kg kohta (0–30 g/kg)
                </span>
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleSetDosageGrams(15)}
                    className="px-2 py-0.5 rounded font-mono-spec text-[10px] font-semibold cursor-pointer transition-colors"
                    style={
                      pigmentSummary.gramsPerKg === 15
                        ? {
                            backgroundColor: isNight ? '#1B2534' : inkHex,
                            color: isNight ? pigmentSummary.dominantHex : '#F4F4F0',
                          }
                        : { color: textMuted, border: `1px solid ${borderCol}` }
                    }
                  >
                    15 g/kg (Standard)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetDosageGrams(30)}
                    className="px-2 py-0.5 rounded font-mono-spec text-[10px] font-semibold cursor-pointer transition-colors"
                    style={
                      pigmentSummary.gramsPerKg === 30
                        ? {
                            backgroundColor: isNight ? '#1B2534' : inkHex,
                            color: isNight ? pigmentSummary.dominantHex : '#F4F4F0',
                          }
                        : { color: textMuted, border: `1px solid ${borderCol}` }
                    }
                  >
                    30 g/kg (MAX)
                  </button>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={MAX_GLOW_G_PER_KG}
                step={5}
                value={pigmentSummary.gramsPerKg}
                onChange={(e) => handleSetDosageGrams(Number(e.target.value))}
                aria-label="Helendava liiva kogus grammides 1 kg kohta (max 30 g/kg)"
                className="w-full h-1.5 cursor-pointer"
                style={{ accentColor: activeAccent }}
              />
              <div
                className="flex items-center justify-between font-mono-spec text-[9px] tabular-nums"
                style={{ color: textMuted }}
              >
                <span>0 g</span>
                <span>5 g</span>
                <span>10 g</span>
                <span style={{ color: textPrimary, fontWeight: 600 }}>15 g (Standard)</span>
                <span>20 g</span>
                <span>25 g</span>
                <span style={{ color: activeAccent, fontWeight: 600 }}>30 g MAX</span>
              </div>
            </div>

            {/* 6 Interactive Clickable 60° Rhombuses (1-3 Standard 15 g/kg · 4-6 Boost kuni 30 g/kg MAX) */}
            <div
              className="rounded-lg border px-3 py-2.5 space-y-2"
              style={{
                backgroundColor: '#07090D',
                borderColor: 'rgba(255,255,255,0.14)',
              }}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  {pigmentSlots.slice(0, 3).map((slot, idx) => {
                    const meta = slot === 'none' ? null : PIGMENT_META[slot];
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleCycleRhombus(idx as 0 | 1 | 2)}
                        title={`Standard romb ${idx + 1}: kliki värvi muutmiseks (5 g/kg)`}
                        className="group flex flex-col items-center gap-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded p-0.5"
                      >
                        <svg
                          viewBox="0 0 52 32"
                          className="w-7 h-4.5 transition-transform group-hover:scale-105"
                          aria-label={`Romb ${idx + 1}: ${meta ? `${meta.label} 5 g/kg` : 'tühi 0 g/kg'}`}
                        >
                          <path
                            d={HEX_RHOMBUS_H}
                            fill={meta ? meta.hex : 'rgba(255,255,255,0.05)'}
                            stroke={meta ? meta.hex : 'rgba(255,255,255,0.35)'}
                            strokeWidth={meta ? 0 : 1.8}
                          />
                        </svg>
                        <span className="font-mono-spec text-[9px] text-[#C8D0DA]">
                          {meta ? meta.code : '0 g'}
                        </span>
                      </button>
                    );
                  })}

                  <span
                    className="h-6 w-px bg-white/15 mx-0.5"
                    aria-hidden="true"
                  />

                  {pigmentSlots.slice(3, 6).map((slot, offset) => {
                    const idx = (offset + 3) as 3 | 4 | 5;
                    const meta = slot === 'none' ? null : PIGMENT_META[slot];
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleCycleRhombus(idx)}
                        title={`Max-doosi romb ${idx + 1}: kliki lisamiseks kuni 30 g/kg (5 g/kg)`}
                        className="group flex flex-col items-center gap-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded p-0.5"
                      >
                        <svg
                          viewBox="0 0 52 32"
                          className="w-7 h-4.5 transition-transform group-hover:scale-105"
                          aria-label={`Max romb ${idx + 1}: ${meta ? `${meta.label} 5 g/kg` : 'tühi 0 g/kg'}`}
                        >
                          <path
                            d={HEX_RHOMBUS_H}
                            fill={meta ? meta.hex : 'rgba(255,255,255,0.03)'}
                            stroke={meta ? meta.hex : 'rgba(255,255,255,0.22)'}
                            strokeDasharray={meta ? undefined : '4 3'}
                            strokeWidth={meta ? 0 : 1.6}
                          />
                        </svg>
                        <span className="font-mono-spec text-[9px] text-[#8F99A8]">
                          {meta ? meta.code : '+5 g'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="text-right min-w-0 ml-auto">
                  <div className="font-mono-spec text-[10px] text-[#F4F4F0] truncate">
                    {pigmentSummary.shortCode}
                  </div>
                  <div className="text-[10px] text-[#8F99A8]">
                    3 rombi = 15 g · 6 = 30 g MAX
                  </div>
                </div>
              </div>
            </div>

            {/* Quick 15 g/kg Standard & 30 g/kg MAX presets */}
            <div className="flex flex-wrap gap-1">
              {PIGMENT_PRESETS.map((p) => {
                const isSelected = p.slots.every((s, i) => pigmentSlots[i] === s);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPigmentSlots([...p.slots]);
                      const first = p.slots.find((s): s is GlowAccent => s !== 'none');
                      if (first) onChangeGlowAccent?.(first);
                    }}
                    className="px-2 py-1 rounded border text-[10px] font-medium cursor-pointer transition-colors whitespace-nowrap"
                    style={{
                      backgroundColor: isSelected
                        ? isNight
                          ? '#192230'
                          : inkHex
                        : panelSubBg,
                      borderColor: isSelected
                        ? isNight
                          ? pigmentSummary.dominantHex
                          : inkHex
                        : borderCol,
                      color: isSelected
                        ? isNight
                          ? pigmentSummary.dominantHex
                          : '#F4F4F0'
                        : textPrimary,
                    }}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: STICKY Live Hyper-Realistic Mosaic Illustration + Compact Recipe Output */}
        <div className="md:col-span-6 lg:col-span-7 md:sticky md:top-16 order-first md:order-none space-y-3">
          {/* Interactive High-DPI Hyper-Realistic Mosaic Stage */}
          <div
            className="rounded-xl border overflow-hidden"
            style={{ backgroundColor: panelBg, borderColor: borderCol }}
          >
            {/* Stage Controls Toolbar */}
            <div
              className="px-3 py-2 border-b flex flex-wrap items-center justify-between gap-2"
              style={{ borderColor: borderCol }}
            >
              <div
                className="inline-flex items-center p-0.5 rounded-md border"
                style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
                role="group"
                aria-label="Valgustuse režiim"
              >
                {(
                  [
                    { id: 'split', label: 'Split Päev/Öö' },
                    { id: 'day', label: 'Päev' },
                    { id: 'dusk', label: 'Hämarik' },
                    { id: 'night', label: 'Öö (0 W)' },
                  ] as const
                ).map((mode) => {
                  const active = lightingMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setLightingMode(mode.id)}
                      className="px-2 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0"
                      style={
                        active
                          ? {
                              backgroundColor: isNight ? '#1B2534' : inkHex,
                              color: isNight ? pigmentSummary.dominantHex : '#F4F4F0',
                            }
                          : { color: textMuted }
                      }
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <div
                className="inline-flex items-center p-0.5 rounded-md border"
                style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
              >
                {(
                  [
                    { id: 'macro', label: '10 cm Makro' },
                    { id: 'detail', label: '30 cm Detail' },
                    { id: 'facade', label: 'Fassaad 3 m' },
                  ] as const
                ).map((sc) => {
                  const active = scaleMode === sc.id;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setScaleMode(sc.id)}
                      className="px-2 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap"
                      style={
                        active
                          ? {
                              backgroundColor: isNight ? '#1B2534' : inkHex,
                              color: '#F4F4F0',
                            }
                          : { color: textMuted }
                      }
                    >
                      {sc.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Canvas Viewport (touch-none + zero React re-render on hover!) */}
            <div
              ref={previewWrapRef}
              onPointerDown={(e) => {
                if (lightingMode !== 'split') return;
                draggingSplitRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateSplitFromX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (probeBadgeRef.current) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
                  if (scaleMode === 'facade') {
                    const xM = (nx * 2.4).toFixed(2);
                    const yM = (ny * 1.5).toFixed(2);
                    probeBadgeRef.current.textContent = `X ${xM} m · Y ${yM} m`;
                  } else {
                    const scaleMm = scaleMode === 'macro' ? 95 : 240;
                    const xMm = Math.round(nx * scaleMm);
                    const yMm = Math.round(ny * (scaleMm * 0.625));
                    probeBadgeRef.current.textContent = `X ${xMm} mm · Y ${yMm} mm`;
                  }
                  probeBadgeRef.current.style.opacity = '1';
                }
                if (draggingSplitRef.current && lightingMode === 'split') {
                  updateSplitFromX(e.clientX);
                }
              }}
              onPointerUp={() => {
                draggingSplitRef.current = false;
              }}
              onPointerLeave={() => {
                draggingSplitRef.current = false;
                if (probeBadgeRef.current) {
                  probeBadgeRef.current.style.opacity = '0';
                }
              }}
              className={`relative w-full aspect-[16/10] bg-[#07090D] select-none touch-none overflow-hidden ${
                lightingMode === 'split' ? 'cursor-ew-resize' : 'cursor-crosshair'
              }`}
            >
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`Kohandatud mosaiiksegu eelvaade: ${recipe.fullMosaicCode}`}
                className="block w-full h-full"
              />

              {/* Split Curtain Handle */}
              {lightingMode === 'split' && totalPct > 0 && (
                <div
                  className="absolute top-0 bottom-0 w-px bg-white/85 pointer-events-none"
                  style={{ left: `${splitPercent}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#090C11]/90 border border-white/80 flex items-center justify-center shadow-lg">
                    <MoveHorizontal className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                  </div>
                </div>
              )}

              {/* Subtle Optical Corner Readouts */}
              <div className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 font-mono-spec text-[10px] text-[#F4F4F0]">
                {lightingMode === 'split'
                  ? 'Päevavalgus (100%)'
                  : lightingMode === 'day'
                  ? 'Päevavalgus · 100%'
                  : lightingMode === 'dusk'
                  ? 'Hämarik · 34%'
                  : `Öö · ${customAmbient}% valgus`}
              </div>

              {lightingMode === 'split' && (
                <div
                  className="pointer-events-none absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 font-mono-spec text-[10px]"
                  style={{ color: pigmentSummary.dominantHex }}
                >
                  Ööhelendus · {pigmentSummary.gramsPerKg} g/kg
                </div>
              )}

              <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 font-mono-spec text-[10px] text-[#D7DEE8]">
                <span className="px-2 py-0.5 rounded bg-black/75 tabular-nums">
                  {activeSeries.id} · {activeSeries.fraction} ·{' '}
                  {scaleMode === 'macro'
                    ? '95 × 60 mm (10 cm makro)'
                    : scaleMode === 'detail'
                    ? '240 × 150 mm (30 cm lähivaade)'
                    : '2,4 × 1,5 m (kaugus 3 m)'}
                </span>
                <span
                  ref={probeBadgeRef}
                  className="px-2 py-0.5 rounded bg-black/75 tabular-nums transition-opacity duration-150"
                  style={{ opacity: 0 }}
                />
              </div>
            </div>

            {/* Fine Optical Sliders below canvas */}
            <div
              className="px-3 py-2 border-t grid grid-cols-2 gap-3"
              style={{ borderColor: borderCol, backgroundColor: panelSubBg }}
            >
              <div className="space-y-0.5">
                <div className="flex items-center justify-between text-[10px] font-mono-spec">
                  <span style={{ color: textMuted }}>Öö ümbritsev valgus</span>
                  <span className="tabular-nums" style={{ color: textPrimary }}>
                    {customAmbient}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={35}
                  value={customAmbient}
                  onChange={(e) => setCustomAmbient(Number(e.target.value))}
                  aria-label="Ööpoole ümbritsev valgus"
                  className="w-full h-1.5 cursor-pointer"
                  style={{ accentColor: activeAccent }}
                />
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center justify-between text-[10px] font-mono-spec">
                  <span style={{ color: textMuted }}>Järelhelenduse laeng</span>
                  <span className="tabular-nums" style={{ color: textPrimary }}>
                    {afterglowPct}%
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={100}
                  value={afterglowPct}
                  onChange={(e) => setAfterglowPct(Number(e.target.value))}
                  aria-label="Järelhelenduse tugevus"
                  className="w-full h-1.5 cursor-pointer"
                  style={{ accentColor: activeAccent }}
                />
              </div>
            </div>
          </div>

          {/* COMPACT PRODUCTION RECIPE OUTPUTS (MOSAIC CODE + WEIGHT IN KG & G) */}
          <div
            className="rounded-xl border p-3 space-y-2.5"
            style={{ backgroundColor: panelBg, borderColor: borderCol }}
          >
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-2.5">
              {/* MOSAIC CODE */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className="font-mono-spec text-[10px] uppercase tracking-[0.12em]"
                    style={{ color: textMuted }}
                  >
                    Mosaiigi kood
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyText(recipe.fullMosaicCode, 'code')}
                    className="inline-flex items-center gap-1 text-[11px] font-medium cursor-pointer hover:opacity-80"
                    style={{ color: activeAccent }}
                  >
                    {copiedField === 'code' ? (
                      <>
                        <Check className="w-3 h-3" aria-hidden="true" />
                        <span>Kopeeritud</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>Kopeeri</span>
                      </>
                    )}
                  </button>
                </div>
                <div
                  className="px-2.5 py-1.5 rounded-md border font-mono-spec text-[11px] font-semibold tabular-nums break-all"
                  style={{
                    backgroundColor: panelSubBg,
                    borderColor: borderCol,
                    color: textPrimary,
                  }}
                >
                  {recipe.fullMosaicCode}
                </div>
              </div>

              {/* WEIGHT IN KG & GRAMS */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className="font-mono-spec text-[10px] uppercase tracking-[0.12em]"
                    style={{ color: textMuted }}
                  >
                    Kaalud ({packWeightKg} kg)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyText(recipe.compactWeightsText, 'weights')}
                    className="inline-flex items-center gap-1 text-[11px] font-medium cursor-pointer hover:opacity-80"
                    style={{ color: activeAccent }}
                  >
                    {copiedField === 'weights' ? (
                      <>
                        <Check className="w-3 h-3" aria-hidden="true" />
                        <span>Kopeeritud</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>Kopeeri</span>
                      </>
                    )}
                  </button>
                </div>
                <div
                  className="px-2.5 py-1.5 rounded-md border font-mono-spec text-[11px] tabular-nums leading-snug"
                  style={{
                    backgroundColor: panelSubBg,
                    borderColor: borderCol,
                    color: textPrimary,
                  }}
                >
                  {recipe.compactWeightsText}
                </div>
              </div>
            </div>

            {/* Compact Tabular Breakdown Table */}
            <div className="rounded-md border overflow-hidden" style={{ borderColor: borderCol }}>
              <table className="w-full text-[11px]">
                <thead>
                  <tr
                    className="border-b font-mono-spec text-[10px] uppercase tracking-[0.1em]"
                    style={{
                      backgroundColor: panelSubBg,
                      borderColor: borderCol,
                      color: textMuted,
                    }}
                  >
                    <th className="text-left px-2.5 py-1 font-medium">Komponent</th>
                    <th className="text-right px-2.5 py-1 font-medium">Osakaal</th>
                    <th className="text-right px-2.5 py-1 font-medium">Kaal</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: borderCol }}>
                  {recipe.stoneLines.map((line) => (
                    <tr key={line.channel.code} style={{ borderColor: borderCol }}>
                      <td className="px-2.5 py-1 font-medium" style={{ color: textPrimary }}>
                        <span className="font-mono-spec opacity-60 mr-1">
                          [{line.channel.code}]
                        </span>
                        {line.channel.labelEt}
                      </td>
                      <td
                        className="px-2.5 py-1 text-right font-mono-spec tabular-nums"
                        style={{ color: textMuted }}
                      >
                        {line.pct}%
                      </td>
                      <td
                        className="px-2.5 py-1 text-right font-mono-spec font-semibold tabular-nums"
                        style={{ color: textPrimary }}
                      >
                        {line.weightKg.toFixed(3)} kg
                      </td>
                    </tr>
                  ))}
                  {recipe.binderKg > 0 && (
                    <tr style={{ borderColor: borderCol }}>
                      <td className="px-2.5 py-1" style={{ color: textMuted }}>
                        Akrüülsideaine ({Math.round(activeSeries.binderRatio * 100)}%)
                      </td>
                      <td
                        className="px-2.5 py-1 text-right font-mono-spec tabular-nums"
                        style={{ color: textMuted }}
                      >
                        Baas
                      </td>
                      <td
                        className="px-2.5 py-1 text-right font-mono-spec font-semibold tabular-nums"
                        style={{ color: textPrimary }}
                      >
                        {recipe.binderKg.toFixed(3)} kg
                      </td>
                    </tr>
                  )}
                  {pigmentSummary.breakdown.map((p) => (
                    <tr key={p.id} style={{ borderColor: borderCol }}>
                      <td className="px-2.5 py-1 font-medium" style={{ color: textPrimary }}>
                        Helendav liiv · {p.label} ({p.code})
                      </td>
                      <td
                        className="px-2.5 py-1 text-right font-mono-spec tabular-nums"
                        style={{ color: textMuted }}
                      >
                        {p.rhombuses}×5 g/kg
                      </td>
                      <td
                        className="px-2.5 py-1 text-right font-mono-spec font-semibold tabular-nums"
                        style={{ color: isNight ? p.hex : inkHex }}
                      >
                        +{p.gramsTotal} g
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Compact Download & Sample Quote CTAs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadSpecPng}
                disabled={totalPct === 0}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-40 whitespace-nowrap"
                style={{
                  backgroundColor: isNight ? '#38F2FF' : inkHex,
                  color: isNight ? '#050505' : '#F4F4F0',
                }}
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Laadi alla retsept (PNG)</span>
              </button>

              {onRequestSampleQuote && (
                <button
                  type="button"
                  onClick={() =>
                    onRequestSampleQuote(
                      `Lab custom recipe: ${recipe.fullMosaicCode} · Weights (${packWeightKg} kg): ${recipe.compactWeightsText}`,
                      'Million Glow Material Lab'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold cursor-pointer transition-colors hover:opacity-85 whitespace-nowrap"
                  style={{
                    borderColor: borderCol,
                    color: textPrimary,
                    backgroundColor: panelSubBg,
                  }}
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Telli näidistahvel</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          COMPACT LIVE 15 KG MATTE-BLACK BUCKET COMPOSITE
      ===================================================================== */}
      <section
        className="rounded-xl border overflow-hidden"
        style={{ backgroundColor: '#07090D', borderColor: borderCol }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[240px] bg-[#050608] overflow-hidden">
            <img
              src={labBucket15kgImg}
              alt="Hüperrealistlik 15 kg matt-must Million Glow mosaiikkrohvi ämber basaltplindil koos kivi ja helendava liivaga"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <svg
              viewBox="0 0 400 300"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="mg-bucket-photo-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="52%" stopColor="#FFFFFF" stopOpacity="1" />
                  <stop offset="100%" stopColor="#A9B3C1" stopOpacity="0.65" />
                </linearGradient>
              </defs>

              <g transform="translate(154, 114)" opacity="0.92">
                <g transform="translate(28, 0) scale(0.56)">
                  <path d={OPEN_HEX_M_PATH} fill={pigmentSummary.dominantHex} />
                  <path d={OPEN_HEX_W_PATH} fill={pigmentSummary.dominantHex} />
                  <path d={OPEN_HEX_STAR_PATH} fill="#080A0D" />
                </g>

                <g transform="translate(4, 46) scale(0.285)">
                  <GeometricWordmarkGroup fill="url(#mg-bucket-photo-sheen)" />
                </g>

                <g transform={pigmentSummary.gramsPerKg > 15 ? 'translate(10, 67)' : 'translate(17, 68)'}>
                  {(pigmentSummary.gramsPerKg > 15 ? pigmentSlots : pigmentSlots.slice(0, 3)).map(
                    (slot, idx) => (
                      <g
                        key={idx}
                        transform={
                          pigmentSummary.gramsPerKg > 15
                            ? `translate(${idx * 11.5}, 0) scale(0.2)`
                            : `translate(${idx * 19}, 0) scale(0.31)`
                        }
                      >
                        <path
                          d={HEX_RHOMBUS_H}
                          fill={slot === 'none' ? 'none' : PIGMENT_META[slot].hex}
                          stroke={
                            slot === 'none'
                              ? 'rgba(255,255,255,0.34)'
                              : PIGMENT_META[slot].hex
                          }
                          strokeWidth={slot === 'none' ? 3 : 0}
                        />
                      </g>
                    )
                  )}
                </g>

                <text
                  x="43"
                  y="92"
                  textAnchor="middle"
                  fill="#E5E9F0"
                  fontFamily="'IBM Plex Mono', monospace"
                  fontSize="7.5"
                  fontWeight="600"
                  letterSpacing="1.2"
                >
                  {activeSeries.id} · {packWeightKg} KG · {pigmentSummary.gramsPerKg} G/KG
                </text>
              </g>
            </svg>
          </div>

          <div className="lg:col-span-5 p-4 sm:p-5 flex flex-col justify-between gap-4 text-[#F4F4F0]">
            <div>
              <div className="font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#8E98A8]">
                Reaalaja pakendivaade · Matt-must PP ämber
              </div>
              <h3 className="mt-1 text-lg font-light">
                {activeSeries.name} · {packWeightKg} kg
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A7B1C0]">
                Mustale ämbrile trükitud logo, tooteseeria ja 3-rombi doosimärk uuenevad reaalajas
                koos laboriretseptiga.
              </p>
            </div>

            <div className="space-y-1.5 border-t border-white/10 pt-3 font-mono-spec text-[11px] tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#8E98A8]">Kivikood</span>
                <span>{recipe.shortAggregateCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8E98A8]">Kuivkivi segu</span>
                <span>{recipe.dryStoneTotalKg.toFixed(3)} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8E98A8]">Sideaine</span>
                <span>{recipe.binderKg.toFixed(3)} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8E98A8]">Helendav liiv</span>
                <span style={{ color: pigmentSummary.dominantHex }}>
                  +{pigmentSummary.totalGrams} g ({pigmentSummary.gramsPerKg} g/kg)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8E98A8]">Orienteeruv kulu</span>
                <span>{activeSeries.coveragePer15kg}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIDE-BY-SIDE CALIBRATED VISUAL COMPARISON: 15 G/KG (STANDARD) VS 30 G/KG (MAX)
      ===================================================================== */}
      <section
        className="rounded-xl border p-4 sm:p-5 space-y-4"
        style={{ backgroundColor: panelBg, borderColor: borderCol }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.14em]" style={{ color: textMuted }}>
              Kalibreeritud suhe 1 kg kohta · Standard vs Max
            </p>
            <h2 className="mt-0.5 text-base sm:text-lg font-medium" style={{ color: textPrimary }}>
              15 g/kg (1,5%) vs 30 g/kg MAX (3,0%) kõrvuti võrdlus
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex items-center p-0.5 rounded-md border"
              style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
              role="group"
              aria-label="Võrdluse kaugus"
            >
              {(
                [
                  { id: 'macro', label: '10 cm Makro' },
                  { id: 'detail', label: '30 cm' },
                  { id: 'facade', label: 'Fassaad 3 m' },
                ] as const
              ).map((sc) => {
                const active = scaleMode === sc.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScaleMode(sc.id)}
                    className="px-2 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap"
                    style={
                      active
                        ? {
                            backgroundColor: isNight ? '#1B2534' : inkHex,
                            color: '#F4F4F0',
                          }
                        : { color: textMuted }
                    }
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>

            <div
              className="inline-flex items-center p-0.5 rounded-md border"
              style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
              role="group"
              aria-label="Võrdluse valgusrežiim"
            >
              {(
                [
                  { id: 'night', label: 'Pimedus (0 W)' },
                  { id: 'day', label: 'Päevavalgus' },
                ] as const
              ).map((opt) => {
                const active = compareLighting === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCompareLighting(opt.id)}
                    className="px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap"
                    style={
                      active
                        ? {
                            backgroundColor: isNight ? '#1B2534' : inkHex,
                            color: isNight ? pigmentSummary.dominantHex : '#F4F4F0',
                          }
                        : { color: textMuted }
                    }
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            className="rounded-lg border overflow-hidden"
            style={{ borderColor: borderCol, backgroundColor: '#07090D' }}
          >
            <div className="relative aspect-[16/10]">
              <canvas
                ref={compare15CanvasRef}
                role="img"
                aria-label="15 g glowsand 1 kg kohta (1,5% standardne teratihedus)"
                className="block w-full h-full"
              />
              <div className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-black/80 font-mono-spec text-[11px] text-[#F4F4F0]">
                15 g / 1 kg · 1,5% (Standard · 3 rombi)
              </div>
              <div className="pointer-events-none absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/75 font-mono-spec text-[10px] text-[#C8D0DA]">
                {15 * packWeightKg} g / {packWeightKg} kg
              </div>
            </div>
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-[#0B0E14] text-xs">
              <span className="text-[#C8D0DA]">
                Kalibreeritud vastavalt päris 15 g/kg proovitahvlile.
              </span>
              <button
                type="button"
                onClick={() => {
                  handleSetDosageGrams(15);
                  scrollToMixer();
                }}
                className="font-mono-spec text-[11px] font-semibold cursor-pointer hover:underline whitespace-nowrap"
                style={{ color: pigmentSummary.dominantHex }}
              >
                Rakenda 15 g/kg
              </button>
            </div>
          </div>

          <div
            className="rounded-lg border overflow-hidden"
            style={{ borderColor: borderCol, backgroundColor: '#07090D' }}
          >
            <div className="relative aspect-[16/10]">
              <canvas
                ref={compare30CanvasRef}
                role="img"
                aria-label="30 g glowsand 1 kg kohta (3,0% maksimaalne teratihedus)"
                className="block w-full h-full"
              />
              <div
                className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-black/80 font-mono-spec text-[11px]"
                style={{ color: pigmentSummary.dominantHex }}
              >
                30 g / 1 kg · 3,0% (MAX · 6 rombi)
              </div>
              <div className="pointer-events-none absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/75 font-mono-spec text-[10px] text-[#C8D0DA]">
                {30 * packWeightKg} g / {packWeightKg} kg
              </div>
            </div>
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-[#0B0E14] text-xs">
              <span className="text-[#C8D0DA]">
                2× tihedam maksimaalne täheväli (max 30 g/kg).
              </span>
              <button
                type="button"
                onClick={() => {
                  handleSetDosageGrams(30);
                  scrollToMixer();
                }}
                className="font-mono-spec text-[11px] font-semibold cursor-pointer hover:underline whitespace-nowrap"
                style={{ color: pigmentSummary.dominantHex }}
              >
                Rakenda 30 g/kg MAX
              </button>
            </div>
          </div>
        </div>

        {/* Architectural 3 m Facade Reference Visuals (Exact 1.0–1.6 mm Optical Composite over Clean Facade Photo) */}
        <div className="pt-3 border-t space-y-3" style={{ borderColor: borderCol }}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <div className="font-mono-spec text-[11px]" style={{ color: textMuted }}>
                ÕUES · 3,5 M FASSAADIVAADE · TÄPNE 1,0–1,6 MM TERAMÕÕTKAVA
              </div>
              <h3 className="text-sm sm:text-base font-medium mt-0.5" style={{ color: textPrimary }}>
                Tume fassaad õues — Päev 15 g/kg vs Öö 15 g/kg vs Öö 30 g/kg MAX
              </h3>
            </div>
            <span className="font-mono-spec text-[11px]" style={{ color: textMuted }}>
              Matemaatiline 1,0–1,6 mm tähekiht puhtal fassaadifotol · reageerib valitud toonidele
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              className="rounded-lg border overflow-hidden flex flex-col"
              style={{ borderColor: borderCol, backgroundColor: panelSubBg }}
            >
              <div className="relative aspect-[16/9] bg-[#16191F] overflow-hidden">
                <PhotoluminescentSceneComposite
                  scene="facade-day"
                  dosageGramsPerKg={15}
                  nightMode={false}
                  glowPalette={liveScenePalette}
                />
                <div className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-black/75 font-mono-spec text-[10px] text-[#F4F4F0]">
                  Päevavalgus · 3,5 m · 15 g/kg
                </div>
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between gap-1">
                <div className="text-xs font-semibold" style={{ color: textPrimary }}>
                  Päevane fassaad õues (15 g/kg)
                </div>
                <p className="text-[11px] leading-relaxed" style={{ color: textMuted }}>
                  3,5 m kauguselt ühtlane sügav antratsiit-mineraalkrohv; 1,0–1,6 mm kristallterad
                  sulanduvad loodusliku graniidifraktsiooni sisse.
                </p>
              </div>
            </div>

            <div
              className="rounded-lg border overflow-hidden flex flex-col"
              style={{ borderColor: borderCol, backgroundColor: '#07090D' }}
            >
              <div className="relative aspect-[16/9] bg-[#06080C] overflow-hidden">
                <PhotoluminescentSceneComposite
                  scene="facade-night"
                  dosageGramsPerKg={15}
                  nightMode={true}
                  glowPalette={liveScenePalette}
                />
                <div className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-black/80 font-mono-spec text-[10px] text-[#38F2FF]">
                  Öö · 3,5 m · 15 g/kg Standard
                </div>
              </div>
              <div className="p-3 bg-[#0B0E14] flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-[#F4F4F0]">
                    15 g/kg Standard (1,5%) — 3,5 m öövaade
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#9AA4B2] mt-0.5">
                    Õiges mõõtkavas ülipeen 1,0–1,6 mm tähetolm (mitte suured kivid) — täpne
                    arhitektuurne vaste päris 15 g/kg proovitahvlile.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setScaleMode('facade');
                    handleSetDosageGrams(15);
                    scrollToMixer();
                  }}
                  className="self-start font-mono-spec text-[11px] font-semibold cursor-pointer hover:underline"
                  style={{ color: pigmentSummary.dominantHex }}
                >
                  Ava 3 m simulaatoris (15 g/kg)
                </button>
              </div>
            </div>

            <div
              className="rounded-lg border overflow-hidden flex flex-col"
              style={{ borderColor: borderCol, backgroundColor: '#07090D' }}
            >
              <div className="relative aspect-[16/9] bg-[#06080C] overflow-hidden">
                <PhotoluminescentSceneComposite
                  scene="facade-night"
                  dosageGramsPerKg={30}
                  nightMode={true}
                  glowPalette={liveScenePalette}
                />
                <div
                  className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-black/80 font-mono-spec text-[10px]"
                  style={{ color: pigmentSummary.dominantHex }}
                >
                  Öö · 3,5 m · 30 g/kg MAX
                </div>
              </div>
              <div className="p-3 bg-[#0B0E14] flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-[#F4F4F0]">
                    30 g/kg MAX (3,0%) — 3,5 m öövaade
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#9AA4B2] mt-0.5">
                    Täpselt 2× tihedam peen tähetolm samal fassaadil, ilma ülepakutud halo-efekti
                    või suurte laikudeta.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setScaleMode('facade');
                    handleSetDosageGrams(30);
                    scrollToMixer();
                  }}
                  className="self-start font-mono-spec text-[11px] font-semibold cursor-pointer hover:underline"
                  style={{ color: pigmentSummary.dominantHex }}
                >
                  Ava 3 m simulaatoris (30 g/kg MAX)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interior Architecture Contexts: Kitchen, Bathroom, Entryway (Calibrated 1.0–1.6 mm Optical Composite) */}
        <div className="pt-4 border-t space-y-3" style={{ borderColor: borderCol }}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono-spec text-[11px]" style={{ color: textMuted }}>
                SISEDISAIN · KÖÖK · VANNITUBA · ESIK · 1,0–1,6 MM MINERAALKROHV
              </div>
              <h3 className="text-sm sm:text-base font-medium mt-0.5" style={{ color: textPrimary }}>
                Kasutuskohad siseruumides — tagaseinad, niiskuskindlad vannitoad ja esikud
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex rounded-md p-0.5 border"
                style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
              >
                <button
                  type="button"
                  onClick={() => setInteriorNightMode(false)}
                  className="px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors"
                  style={
                    !interiorNightMode
                      ? { backgroundColor: isNight ? '#1B2534' : inkHex, color: '#F4F4F0' }
                      : { color: textMuted }
                  }
                >
                  Päevavalgus
                </button>
                <button
                  type="button"
                  onClick={() => setInteriorNightMode(true)}
                  className="px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors"
                  style={
                    interiorNightMode
                      ? { backgroundColor: isNight ? '#1B2534' : inkHex, color: '#F4F4F0' }
                      : { color: textMuted }
                  }
                >
                  Õhtu / Pimedus
                </button>
              </div>
              <div
                className="inline-flex rounded-md p-0.5 border"
                style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
              >
                {([15, 30] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setInteriorDosageGrams(g)}
                    className="px-2.5 py-1 rounded font-mono-spec text-[11px] font-medium cursor-pointer transition-colors"
                    style={
                      interiorDosageGrams === g
                        ? { backgroundColor: isNight ? '#1B2534' : inkHex, color: '#F4F4F0' }
                        : { color: textMuted }
                    }
                  >
                    {g === 15 ? '15 g/kg' : '30 g/kg MAX'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                scene: 'kitchen' as const,
                badge: 'Köök · 2,2 m',
                title: 'Köök — mineraalkrohviga tagasein',
                desc: 'Kuumus- ja puhastuskindel tume mineraalpind tööpinna kohal, mis annab öösel vaikse 0 W tähehelenduse.',
              },
              {
                scene: 'bathroom' as const,
                badge: 'Vannituba · 2,2 m',
                title: 'Vannituba — spa-meeleolu ilma LED-ideta',
                desc: 'Niiskuskindel tumekivi mosaiikkrohv loob õhtusel pesul rahuliku tähistaeva fooni ilma ühegi juhtmeta.',
              },
              {
                scene: 'entryway' as const,
                badge: 'Esik · 2,5 m',
                title: 'Esik ja koridor — pehme ööorienteerumine',
                desc: 'Kulumiskindel aktsentsein sissepääsus ja trepikojas: päeval rahulik antratsiit, öösel peen täheväli.',
              },
            ].map((item) => (
              <div
                key={item.scene}
                className="rounded-lg border overflow-hidden flex flex-col"
                style={{
                  borderColor: borderCol,
                  backgroundColor: interiorNightMode ? '#07090D' : panelSubBg,
                }}
              >
                <div className="relative aspect-[16/9] bg-[#06080C] overflow-hidden">
                  <PhotoluminescentSceneComposite
                    scene={item.scene}
                    dosageGramsPerKg={interiorDosageGrams}
                    nightMode={interiorNightMode}
                    glowPalette={liveScenePalette}
                  />
                  <div className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-black/80 font-mono-spec text-[10px] text-[#F4F4F0]">
                    {item.badge} · {interiorDosageGrams} g/kg
                  </div>
                </div>
                <div
                  className="p-3 flex-1 flex flex-col justify-between gap-1"
                  style={{ backgroundColor: interiorNightMode ? '#0B0E14' : panelSubBg }}
                >
                  <div
                    className="text-xs font-semibold"
                    style={{ color: interiorNightMode ? '#F4F4F0' : textPrimary }}
                  >
                    {item.title}
                  </div>
                  <p
                    className="text-[11px] leading-relaxed"
                    style={{ color: interiorNightMode ? '#9AA4B2' : textMuted }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Public Space, Children's Playground & Crisis Resilience Row */}
          <div className="pt-3 border-t space-y-3" style={{ borderColor: borderCol }}>
            <div>
              <div className="font-mono-spec text-[11px]" style={{ color: textMuted }}>
                LINNAKESKKOND · LASTE MÄNGUVÄLJAK · KRIISI- JA PIMENDUSKINDLUS (0 W)
              </div>
              <h3 className="text-sm sm:text-base font-medium mt-0.5" style={{ color: textPrimary }}>
                Avalik ruum ja eluline väärtus — mänguväljakud, kergliiklusteed ja varjendite sissepääsud
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  scene: 'urban' as const,
                  badge: 'Linnakeskkond · 3,5 m',
                  title: 'Linnaruum — jalakäijate tugimüürid ja pargid',
                  desc: 'Elektrivaba orientiir jalakäijate radadel, aluskäikudes ja bussipeatustes — vähendab valgusreostust ja säästab linnavalgustuse energiat.',
                },
                {
                  scene: 'playground' as const,
                  badge: 'Mänguväljak · 3,2 m',
                  title: 'Laste mänguväljak — turvalisus ja avastamisrõõm',
                  desc: 'Põhjamaa pimedatel talveõhtutel aitab kaarjas tähetolmuga mängusein lastel ja vanematel turvaliselt orienteeruda ilma pimestavate prožektoriteta.',
                },
                {
                  scene: 'shelter' as const,
                  badge: 'Kriisikindlus · 2,8 m',
                  title: 'Varjendid ja trepikojad — 0 W elektrikatkestuses',
                  desc: 'Ukraina sõja kogemus näitab, et elektrivõrgu rünnakute korral aitab passiivne 15–30 g/kg krohv tähistada varjendeid ja evakuatsiooniteid ilma õhust nähtava valgusreostuseta.',
                },
              ].map((item) => (
                <div
                  key={item.scene}
                  className="rounded-lg border overflow-hidden flex flex-col"
                  style={{
                    borderColor: borderCol,
                    backgroundColor: interiorNightMode ? '#07090D' : panelSubBg,
                  }}
                >
                  <div className="relative aspect-[16/9] bg-[#06080C] overflow-hidden">
                    <PhotoluminescentSceneComposite
                      scene={item.scene}
                      dosageGramsPerKg={interiorDosageGrams}
                      nightMode={interiorNightMode}
                      glowPalette={liveScenePalette}
                    />
                    <div className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-black/80 font-mono-spec text-[10px] text-[#F4F4F0]">
                      {item.badge} · {interiorDosageGrams} g/kg
                    </div>
                  </div>
                  <div
                    className="p-3 flex-1 flex flex-col justify-between gap-1"
                    style={{ backgroundColor: interiorNightMode ? '#0B0E14' : panelSubBg }}
                  >
                    <div
                      className="text-xs font-semibold"
                      style={{ color: interiorNightMode ? '#F4F4F0' : textPrimary }}
                    >
                      {item.title}
                    </div>
                    <p
                      className="text-[11px] leading-relaxed"
                      style={{ color: interiorNightMode ? '#9AA4B2' : textMuted }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stone Base Diversity Row: White, Fjord Blue & Multicolor Natural Stone */}
          <div className="pt-3 border-t space-y-3" style={{ borderColor: borderCol }}>
            <div>
              <div className="font-mono-spec text-[11px]" style={{ color: textMuted }}>
                KIVIBAASIDE VÄRVIVALIK · VALGE · SININE · KIRJU LOODUSKIVI
              </div>
              <h3 className="text-sm sm:text-base font-medium mt-0.5" style={{ color: textPrimary }}>
                Ei pea olema ainult must — hele kvarts, kiltkivisinine ja kirju graniidimosaiik
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  scene: 'white-living' as const,
                  badge: 'Valge kvarts · 2,8 m',
                  title: 'Valge kvartskrohv — valgusküllane elutuba',
                  desc: 'Puhas alabaster-valge kivi (90% valge kvarts + 10% hall). Päeval avar ja hele, öösel õrn tähetolm.',
                  presetMix: { 2: 90, 1: 10 } as Record<number, number>,
                  cta: 'Laadi Valge baas',
                },
                {
                  scene: 'blue-spa' as const,
                  badge: 'Kiltkivisinine · 2,6 m',
                  title: 'Sinine mineraalkrohv — spa & rannikuvilla',
                  desc: 'Sügav põhjamaine kiltkivisinine (75% sinine + 15% hall + 10% basalt) vee ja loodusliku kivi kõrvale.',
                  presetMix: { 9: 75, 1: 15, 0: 10 } as Record<number, number>,
                  cta: 'Laadi Sinine baas',
                },
                {
                  scene: 'multicolor-hall' as const,
                  badge: 'Kirju mosaiik · 2,6 m',
                  title: 'Kirju looduskivi — soe elu- ja söögituba',
                  desc: '4-värviline looduskivisegu (40% valge + 25% soe pruun + 20% hall + 15% must basalt) elava tekstuuri jaoks.',
                  presetMix: { 2: 40, 3: 25, 1: 20, 0: 15 } as Record<number, number>,
                  cta: 'Laadi Kirju baas',
                },
              ].map((item) => (
                <div
                  key={item.scene}
                  className="rounded-lg border overflow-hidden flex flex-col"
                  style={{
                    borderColor: borderCol,
                    backgroundColor: interiorNightMode ? '#07090D' : panelSubBg,
                  }}
                >
                  <div className="relative aspect-[16/9] bg-[#06080C] overflow-hidden">
                    <PhotoluminescentSceneComposite
                      scene={item.scene}
                      dosageGramsPerKg={interiorDosageGrams}
                      nightMode={interiorNightMode}
                      glowPalette={liveScenePalette}
                    />
                    <div className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-black/80 font-mono-spec text-[10px] text-[#F4F4F0]">
                      {item.badge} · {interiorDosageGrams} g/kg
                    </div>
                  </div>
                  <div
                    className="p-3 flex-1 flex flex-col justify-between gap-2"
                    style={{ backgroundColor: interiorNightMode ? '#0B0E14' : panelSubBg }}
                  >
                    <div>
                      <div
                        className="text-xs font-semibold"
                        style={{ color: interiorNightMode ? '#F4F4F0' : textPrimary }}
                      >
                        {item.title}
                      </div>
                      <p
                        className="text-[11px] leading-relaxed mt-0.5"
                        style={{ color: interiorNightMode ? '#9AA4B2' : textMuted }}
                      >
                        {item.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMix(item.presetMix);
                        scrollToMixer();
                      }}
                      className="self-start font-mono-spec text-[11px] font-semibold cursor-pointer hover:underline"
                      style={{ color: pigmentSummary.dominantHex }}
                    >
                      {item.cta} segistisse
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          COMPACT HYPER-REALISTIC MATERIAL & PRODUCT SPECIMEN GALLERY
      ===================================================================== */}
      <section className="space-y-3.5 pt-3 border-t" style={{ borderColor: borderCol }}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base sm:text-lg font-medium" style={{ color: textPrimary }}>
            Päris 15 g/kg laborinäidis, helendav kristallliiv ja tootesarjad
          </h2>
          <span className="font-mono-spec text-[11px]" style={{ color: textMuted }}>
            Päris proovitahvel 15 g/kg (1,5%) · Päevavalgus vs 0 W ööhelendus
          </span>
        </div>

        {/* Row 1: Real 15 g/kg Sample Board Day/Night Photo Comparison + Photoluminescent Crystal Sand Macro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div
            className="lg:col-span-7 rounded-xl border overflow-hidden flex flex-col"
            style={{ backgroundColor: panelBg, borderColor: borderCol }}
          >
            <div
              ref={macroCompareRef}
              onPointerDown={(e) => {
                draggingMacroRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateMacroCompareFromX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingMacroRef.current) updateMacroCompareFromX(e.clientX);
              }}
              onPointerUp={() => {
                draggingMacroRef.current = false;
              }}
              onPointerLeave={() => {
                draggingMacroRef.current = false;
              }}
              className="relative w-full aspect-[4/3] bg-[#07090D] overflow-hidden cursor-ew-resize select-none touch-none"
            >
              <img
                src={REAL_15G_NIGHT_PHOTO}
                alt="Päris laborifoto tumedast 15 g/kg mosaiikkrohvist pimeduses helendavate teradega"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - macroComparePct}% 0 0)` }}
              >
                <img
                  src={REAL_15G_DAY_PHOTO}
                  alt="Päris laborifoto tumedast 15 g/kg mosaiikkrohvist päevavalguses (1,0–1,6 mm)"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className="absolute top-0 bottom-0 w-px bg-white/90 pointer-events-none"
                style={{ left: `${macroComparePct}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#090C11]/90 border border-white/80 flex items-center justify-center shadow-lg">
                  <MoveHorizontal className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
              </div>

              <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded bg-black/75 font-mono-spec text-[11px] text-[#F4F4F0]">
                Pärisfoto · 10 cm makro · Päev
              </div>
              <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded bg-black/80 font-mono-spec text-[11px] text-[#38F2FF]">
                Pärisfoto · 10 cm makro · Täispimedus
              </div>
            </div>

            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold" style={{ color: textPrimary }}>
                  Päris 10 cm makrofoto (Päev ↔ Täispimedus · 15 g/kg: 5 g PYG + 5 g PSB + 5 g PBL)
                </h3>
                <p className="text-xs mt-0.5" style={{ color: textMuted }}>
                  Füüsiline referents 10 cm kauguselt (5g+5g+5g mix = 15 g/kg): päeval valged 1,0–1,6 mm kristallikillud,
                  pimedas ~420 teravat rohelist, tsüaansinist ja sinist kristalli süsimustal taustal.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Eye className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={macroComparePct}
                  onChange={(e) => setMacroComparePct(Number(e.target.value))}
                  aria-label="Päris 15 g/kg näidise päeva ja pimeduse võrdlus"
                  className="w-28 cursor-pointer"
                  style={{ accentColor: activeAccent }}
                />
              </div>
            </div>
          </div>

          <div
            className="lg:col-span-5 rounded-xl border overflow-hidden flex flex-col"
            style={{ backgroundColor: panelBg, borderColor: borderCol }}
          >
            <div className="relative aspect-[4/3] bg-[#06080C] overflow-hidden">
              <img
                src={labLuminousSandImg}
                alt="Hüperrealistlik makrofoto kolmest helendava strontsium-aluminaat kristallliiva kuhjast kiltkivil: Meadow roheline, Lagoon tsüaan ja Deep Blue sinine"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="font-mono-spec text-[11px]" style={{ color: textMuted }}>
                  Fotoluminestseeruv kristallliiv · 0,5–1,5 mm
                </div>
                <h3 className="mt-1 text-base font-semibold" style={{ color: textPrimary }}>
                  Kolm mineraalset helendusspektrit
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: textMuted }}>
                  Läbipaistvad fassett-kristallid laevad päevavalgusest ja annavad 0 W
                  järelhelendust. Vali toon allpool, et rakendada see kohe oma retseptile.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t" style={{ borderColor: borderCol }}>
                {(['green', 'cyan', 'blue'] as GlowAccent[]).map((tone) => {
                  const m = PIGMENT_META[tone];
                  return (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => {
                        setPigmentSlots([tone, tone, tone, 'none', 'none', 'none']);
                        onChangeGlowAccent?.(tone);
                        scrollToMixer();
                      }}
                      className="p-2 rounded-lg border text-left cursor-pointer transition-colors hover:opacity-90"
                      style={{ backgroundColor: panelSubBg, borderColor: borderCol }}
                    >
                      <div className="flex items-center gap-1.5">
                        <svg viewBox="0 0 52 32" className="w-5 h-3 shrink-0" aria-hidden="true">
                          <path d={HEX_RHOMBUS_H} fill={m.hex} />
                        </svg>
                        <span
                          className="font-mono-spec text-[11px] font-semibold"
                          style={{ color: textPrimary }}
                        >
                          {m.code}
                        </span>
                      </div>
                      <div className="text-[11px] mt-1 truncate" style={{ color: textMuted }}>
                        {m.label} · 15 g/kg
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: 15 kg Mineral Plaster Bucket Studio + Architect Sample Boards & Vials Studio */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="rounded-xl border overflow-hidden flex flex-col"
            style={{ backgroundColor: panelBg, borderColor: borderCol }}
          >
            <div className="aspect-[4/3] bg-[#06080C] overflow-hidden">
              <img
                src={labBucket15kgImg}
                alt="Million Glow 15 kg matt-must fassaadikrohvi ja siseviimistluse ämber koos purustatud kivi ja helendava liivaga"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
              <div>
                <div className="font-mono-spec text-[11px]" style={{ color: textMuted }}>
                  M9 / M10 · 15 kg ja 25 kg ämber · 1,0–1,6 mm
                </div>
                <h3 className="mt-1 text-sm sm:text-base font-semibold" style={{ color: textPrimary }}>
                  Kasutusvalmis mineraalkrohv fassaadile ja siseruumidesse
                </h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: textMuted }}>
                  Standarddoos 15 g/kg (225 g / 15 kg ämbri kohta), tellimusel kuni 30 g/kg MAX
                  köökidesse, vannitubadesse, esikutesse ja välisfassaadidele.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSeriesId('M9');
                  setPackWeightKg(15);
                  scrollToMixer();
                }}
                className="px-3 py-2 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  borderColor: borderCol,
                  color: textPrimary,
                  backgroundColor: panelSubBg,
                }}
              >
                <Sliders className="w-3.5 h-3.5 inline mr-1.5" aria-hidden="true" />
                Vali M9 · 15 kg
              </button>
            </div>
          </div>

          <div
            className="rounded-xl border overflow-hidden flex flex-col"
            style={{ backgroundColor: panelBg, borderColor: borderCol }}
          >
            <div className="aspect-[4/3] bg-[#06080C] overflow-hidden">
              <img
                src={labSampleBoardsImg}
                alt="Hüperrealistlik stuudiofoto neljast käsitsi viimistletud mineraalmosaiigi näidistahvlist, helendava liiva klaasviaalidest ja roostevabast kellust"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
              <div>
                <div className="font-mono-spec text-[11px]" style={{ color: textMuted }}>
                  Arhitekti näidiskomplekt · 4 tahvlit + 3 liivaviaali
                </div>
                <h3 className="mt-1 text-sm sm:text-base font-semibold" style={{ color: textPrimary }}>
                  Käsitsi valmistatud stuudio näidistahvlid
                </h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: textMuted }}>
                  Valmistame laboriretsepti alusel füüsilised näidistahvlid objekti päeva- ja
                  öövalguse testimiseks enne fassaadipartii tellimist.
                </p>
              </div>
              {onRequestSampleQuote && (
                <button
                  type="button"
                  onClick={() =>
                    onRequestSampleQuote(
                      `Arhitekti näidiskomplekt + kohandatud retsept: ${recipe.fullMosaicCode}`,
                      'Million Glow Material Lab (Sample Boards)'
                    )
                  }
                  className="px-3 py-2 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    borderColor: borderCol,
                    color: textPrimary,
                    backgroundColor: panelSubBg,
                  }}
                >
                  Küsi näidist
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
