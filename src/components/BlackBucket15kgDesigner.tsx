import React, { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import {
  GeometricWordmarkGroup,
  OPEN_HEX_M_PATH,
  OPEN_HEX_STAR_PATH,
  OPEN_HEX_W_PATH,
  REFINED_ROOF_M_PATH,
} from './GeometricTypography';
import { GlowAccent } from './MillionGlowLogos';

const HEX_RHOMBUS_H = 'M26 0L52 16L26 32L0 16Z';
const HEX_OUTLINE_PATH = 'M26 1L51 16.4V47.6L26 63L1 47.6V16.4L26 1Z';

type BucketViewMode = 'front' | 'back' | 'lid' | 'flat';
type BucketDesignConcept = 'stacked-hero' | 'iml-obsidian' | 'day-night-band' | 'mono-pro';
type BucketSkuId = 'M10' | 'M9' | 'M7' | 'M12' | 'FS' | 'P1' | 'S1' | 'G2';
type PigmentSlot = GlowAccent | 'none';
type PigmentSlots = [
  PigmentSlot,
  PigmentSlot,
  PigmentSlot,
  PigmentSlot,
  PigmentSlot,
  PigmentSlot,
];

const PIGMENT_META: Record<
  GlowAccent,
  { id: GlowAccent; label: string; code: string; hex: string }
> = {
  green: { id: 'green', label: 'Meadow', code: 'PYG', hex: '#3BFF8C' },
  cyan: { id: 'cyan', label: 'Lagoon', code: 'PSB', hex: '#38F2FF' },
  blue: { id: 'blue', label: 'Deep Blue', code: 'PBL', hex: '#6E8CFF' },
};

const PIGMENT_CYCLE: PigmentSlot[] = ['cyan', 'green', 'blue', 'none'];

interface PigmentPreset {
  id: string;
  group: '1-color' | '2-color' | 'mix' | 'dosage' | 'max';
  label: string;
  sub: string;
  slots: PigmentSlots;
}

const PIGMENT_PRESETS: PigmentPreset[] = [
  {
    id: 'single-cyan-15',
    group: '1-color',
    label: 'Lagoon 15 g/kg',
    sub: '3 × 5 g PSB (Standard)',
    slots: ['cyan', 'cyan', 'cyan', 'none', 'none', 'none'],
  },
  {
    id: 'single-green-15',
    group: '1-color',
    label: 'Meadow 15 g/kg',
    sub: '3 × 5 g PYG (Standard)',
    slots: ['green', 'green', 'green', 'none', 'none', 'none'],
  },
  {
    id: 'single-blue-15',
    group: '1-color',
    label: 'Deep Blue 15 g/kg',
    sub: '3 × 5 g PBL (Standard)',
    slots: ['blue', 'blue', 'blue', 'none', 'none', 'none'],
  },
  {
    id: 'duo-cyan-green',
    group: '2-color',
    label: '2×Lagoon + 1×Meadow',
    sub: '10 g PSB + 5 g PYG',
    slots: ['cyan', 'cyan', 'green', 'none', 'none', 'none'],
  },
  {
    id: 'duo-cyan-blue',
    group: '2-color',
    label: '2×Lagoon + 1×Deep Blue',
    sub: '10 g PSB + 5 g PBL',
    slots: ['cyan', 'cyan', 'blue', 'none', 'none', 'none'],
  },
  {
    id: 'trio-mix',
    group: 'mix',
    label: '3-värvi MIX · 15 g/kg',
    sub: '5 g PYG + 5 g PSB + 5 g PBL',
    slots: ['green', 'cyan', 'blue', 'none', 'none', 'none'],
  },
  {
    id: 'dosage-10g',
    group: 'dosage',
    label: '10 g/kg',
    sub: '2 rombi (2 × 5 g)',
    slots: ['cyan', 'cyan', 'none', 'none', 'none', 'none'],
  },
  {
    id: 'dosage-5g',
    group: 'dosage',
    label: '5 g/kg',
    sub: '1 romb (1 × 5 g)',
    slots: ['cyan', 'none', 'none', 'none', 'none', 'none'],
  },
  {
    id: 'max-cyan-20',
    group: 'max',
    label: 'Lagoon 20 g/kg',
    sub: '4 × 5 g PSB (2,0%)',
    slots: ['cyan', 'cyan', 'cyan', 'cyan', 'none', 'none'],
  },
  {
    id: 'max-cyan-30',
    group: 'max',
    label: 'Lagoon 30 g/kg MAX',
    sub: '6 × 5 g PSB (3,0% MAX)',
    slots: ['cyan', 'cyan', 'cyan', 'cyan', 'cyan', 'cyan'],
  },
  {
    id: 'max-green-30',
    group: 'max',
    label: 'Meadow 30 g/kg MAX',
    sub: '6 × 5 g PYG (3,0% MAX)',
    slots: ['green', 'green', 'green', 'green', 'green', 'green'],
  },
  {
    id: 'max-trio-30',
    group: 'max',
    label: '3-värvi MIX 30 g/kg MAX',
    sub: '10 g PYG + 10 g PSB + 10 g PBL',
    slots: ['green', 'cyan', 'blue', 'green', 'cyan', 'blue'],
  },
];

function describePigmentMix(slots: PigmentSlots, fallbackAccent: GlowAccent) {
  const active = slots.filter((s): s is GlowAccent => s !== 'none');
  const gramsPerKg = active.length * 5;
  const gramsPerBucket = gramsPerKg * 15;
  const pctLabel = ((gramsPerKg / 1000) * 100).toFixed(1).replace('.', ',');

  const counts: Record<GlowAccent, number> = { green: 0, cyan: 0, blue: 0 };
  active.forEach((c) => {
    counts[c] += 1;
  });

  const present = (['cyan', 'green', 'blue'] as GlowAccent[])
    .filter((c) => counts[c] > 0)
    .sort((a, b) => counts[b] - counts[a]);

  // Dominant accent drives the Open Hex emblem tone (Lagoon bridge for equal 3-color mix)
  let dominantAccent: GlowAccent = fallbackAccent;
  if (present.length === 1) {
    dominantAccent = present[0];
  } else if (present.length === 2) {
    dominantAccent = present[0];
  } else if (present.length === 3) {
    dominantAccent = 'cyan';
  }
  const dominantHex = PIGMENT_META[dominantAccent].hex;
  const maxSuffix = gramsPerKg >= 30 ? ' MAX' : '';

  let shortFormula = '0 G/KG · ILMA HELENDUSETA';
  let fullFormula = '0 g/kg (baaskrohv ilma helendavate teradeta)';
  let modeBadge = 'BAAS · 0 G/KG';

  if (present.length === 1) {
    const c = PIGMENT_META[present[0]];
    shortFormula = `${c.label.toUpperCase()} (${c.code}) · ${gramsPerKg} G/KG${maxSuffix}`;
    fullFormula = `${active.length} × 5 g/kg ${c.label} (${gramsPerKg} g/kg · ${pctLabel}% · ${gramsPerBucket} g / 15 kg)`;
    modeBadge = `1 VÄRV · ${gramsPerKg} G/KG${maxSuffix}`;
  } else if (present.length === 2) {
    const [a, b] = present;
    const ca = PIGMENT_META[a];
    const cb = PIGMENT_META[b];
    shortFormula = `${counts[a]}×${ca.code} + ${counts[b]}×${cb.code} · ${gramsPerKg} G/KG${maxSuffix}`;
    fullFormula = `${counts[a] * 5} g ${ca.label} + ${counts[b] * 5} g ${cb.label} (${gramsPerKg} g/kg · ${pctLabel}% · ${gramsPerBucket} g / 15 kg)`;
    modeBadge = `2 VÄRVI (${counts[a]}:${counts[b]}) · ${gramsPerKg} G/KG${maxSuffix}`;
  } else if (present.length === 3) {
    shortFormula = `MIX · PYG + PSB + PBL · ${gramsPerKg} G/KG${maxSuffix}`;
    fullFormula = `3-värvi MIX: ${counts.green * 5} g Meadow + ${counts.cyan * 5} g Lagoon + ${counts.blue * 5} g Deep Blue (${gramsPerKg} g/kg · ${pctLabel}% · ${gramsPerBucket} g / 15 kg)`;
    modeBadge = `3-VÄRVI MIX · ${gramsPerKg} G/KG${maxSuffix}`;
  }

  return {
    gramsPerKg,
    gramsPerBucket,
    dominantAccent,
    dominantHex,
    shortFormula,
    fullFormula,
    modeBadge,
    slug:
      active.length === 0
        ? '0g'
        : `${gramsPerKg}g-${active
            .slice(0, 3)
            .map((a) => PIGMENT_META[a].code.toLowerCase())
            .join('-')}`,
  };
}

interface BucketSkuSpec {
  id: BucketSkuId;
  codePrefix: 'roof-m' | 'star' | 'rhombus-solid' | 'hex-shield' | 'rhombus-twin';
  codeNumber: string;
  shortLabel: string;
  titleEt: string;
  titleEn: string;
  toneName: string;
  fraction: string;
  coverage: string;
  consumption: string;
  step2Label: string;
  step2Short: string;
  ean: string;
  useCase: string;
}

const BUCKET_SKUS: Record<BucketSkuId, BucketSkuSpec> = {
  M10: {
    id: 'M10',
    codePrefix: 'roof-m',
    codeNumber: '10',
    shortLabel: 'Tume fassaad',
    titleEt: 'Tume helendav mineraalkrohv',
    titleEn: 'Luminous Mineral Plaster',
    toneName: 'CZARNY 0 · BASALT',
    fraction: '1,0–1,6 mm',
    coverage: '3,6–4,3 m²',
    consumption: '3,5–4,2 kg/m²',
    step2Label: 'Terashõõruti 1,5–2 mm',
    step2Short: '1,5–2 mm kiht',
    ean: '4749015 010154',
    useCase: 'Fassaad, sokkel & avalik ruum',
  },
  M9: {
    id: 'M9',
    codePrefix: 'roof-m',
    codeNumber: '9',
    shortLabel: 'Hele mosaiik',
    titleEt: 'Hele helendav mineraalkrohv',
    titleEn: 'Decorative Mosaic Finish',
    toneName: 'BIAŁY 2 · KVARTS',
    fraction: '1,0–1,6 mm',
    coverage: '3,6–4,3 m²',
    consumption: '3,5–4,2 kg/m²',
    step2Label: 'Terashõõruti 1,5–2 mm',
    step2Short: '1,5–2 mm kiht',
    ean: '4749015 009158',
    useCase: 'Fassaad & sisearhitektuur',
  },
  M7: {
    id: 'M7',
    codePrefix: 'roof-m',
    codeNumber: '7',
    shortLabel: 'Peen sisekivi',
    titleEt: 'Peen siseviimistluse mineraalkrohv',
    titleEn: 'Micro-Fine Interior Plaster',
    toneName: 'MICRO-FINE · SILE KIVI',
    fraction: '0,5–1,0 mm',
    coverage: '6,0–7,5 m²',
    consumption: '2,0–2,5 kg/m²',
    step2Label: 'Peen spaatel 1,0 mm',
    step2Short: '1,0 mm kiht',
    ean: '4749015 007154',
    useCase: 'Eluruumid, spaad & galeriiseinad',
  },
  M12: {
    id: 'M12',
    codePrefix: 'roof-m',
    codeNumber: '12',
    shortLabel: 'Jäme sokkel',
    titleEt: 'Tugev sokli- ja terrassikrohv',
    titleEn: 'Heavy Plinth & Granite',
    toneName: 'HEAVY GRANITE · SOKKEL',
    fraction: '1,6–2,5 mm',
    coverage: '2,6–3,2 m²',
    consumption: '4,7–5,8 kg/m²',
    step2Label: 'Tugev kiht 2,5–3 mm',
    step2Short: '2,5–3 mm kiht',
    ean: '4749015 012158',
    useCase: 'Soklid, tugimüürid & rannikufassaad',
  },
  FS: {
    id: 'FS',
    codePrefix: 'star',
    codeNumber: 'FS',
    shortLabel: 'Firefly kivi',
    titleEt: 'Helendav dekoratiivne mineraalkivi',
    titleEn: 'Firefly Stones Mineral',
    toneName: 'NATURAL MINERAL',
    fraction: '4–12 mm',
    coverage: '0,6 m² (aktsent 12 m²)',
    consumption: '22–25 kg/m² täiskate',
    step2Label: 'Puista märga kihti',
    step2Short: 'Puista kihti',
    ean: '4749015 015159',
    useCase: 'Aiakujundus, rajad & veesilmad',
  },
  P1: {
    id: 'P1',
    codePrefix: 'rhombus-solid',
    codeNumber: 'P1',
    shortLabel: 'Kvartskrunt',
    titleEt: 'Toonitud kvarts-nakkekrunt',
    titleEn: 'Quartz Mineral Primer',
    toneName: 'ADHESION BASE · M7–M12',
    fraction: '0,1–0,3 mm kvarts',
    coverage: '45–55 m²',
    consumption: '0,25–0,33 kg/m²',
    step2Label: 'Rulli 1 ühtlane kiht',
    step2Short: 'Rulli 1 kiht',
    ean: '4749015 021150',
    useCase: 'Aluspind enne M7/M9/M10/M12 krohvi',
  },
  S1: {
    id: 'S1',
    codePrefix: 'hex-shield',
    codeNumber: 'S1',
    shortLabel: 'Hydro kaitse',
    titleEt: 'Hüdrofoobne UV-pinnakaitse',
    titleEn: 'Hydro-UV Mineral Shield',
    toneName: 'MATTE BREATHABLE SEAL',
    fraction: 'Vedel nanokaitse',
    coverage: '60–80 m²',
    consumption: '0,18–0,25 kg/m²',
    step2Label: 'Pihusta või rulli',
    step2Short: 'Rulli / pritsi',
    ean: '4749015 031159',
    useCase: 'Vihma-, soola- ja määrdumiskaitse',
  },
  G2: {
    id: 'G2',
    codePrefix: 'rhombus-twin',
    codeNumber: 'G2',
    shortLabel: 'Tähevuuk',
    titleEt: 'Helendav kivivuugisegu',
    titleEn: 'Luminous Stone Grout',
    toneName: 'EPOXY-MINERAL JOINT',
    fraction: '0,2–0,6 mm tähetera',
    coverage: '18–26 m²',
    consumption: '0,6–0,8 kg/m²',
    step2Label: 'Kummilabidaga vuuki',
    step2Short: 'Vuuki 3–8 mm',
    ean: '4749015 042155',
    useCase: 'Kivisillutis, terrass & basseinivuuk',
  },
};

const SKU_ORDER: BucketSkuId[] = ['M10', 'M9', 'M7', 'M12', 'FS', 'P1', 'S1', 'G2'];

export interface BlackBucket15kgDesignerProps {
  isDark: boolean;
  stageBg: string;
  stageAltBg: string;
  primaryInk: string;
  mutedInk: string;
  borderTone: string;
  nightAccentHex: string;
  glowAccent: GlowAccent;
  onChangeGlowAccent: (accent: GlowAccent) => void;
  handleDownload: (svgEl: SVGSVGElement | null, name: string, format: 'svg' | 'png') => void;
}

export const BlackBucket15kgDesigner: React.FC<BlackBucket15kgDesignerProps> = ({
  isDark,
  stageBg,
  stageAltBg,
  primaryInk,
  mutedInk,
  borderTone,
  nightAccentHex,
  glowAccent,
  onChangeGlowAccent,
  handleDownload,
}) => {
  const [viewMode, setViewMode] = useState<BucketViewMode>('front');
  const [concept, setConcept] = useState<BucketDesignConcept>('stacked-hero');
  const [skuId, setSkuId] = useState<BucketSkuId>('M10');
  const [pigmentSlots, setPigmentSlots] = useState<PigmentSlots>([
    glowAccent,
    glowAccent,
    glowAccent,
    'none',
    'none',
    'none',
  ]);

  const activeSvgRef = useRef<SVGSVGElement | null>(null);
  const legendSvgRef = useRef<SVGSVGElement | null>(null);

  const sku = BUCKET_SKUS[skuId];
  const mix = describePigmentMix(pigmentSlots, glowAccent);
  const effectiveAccentHex = mix.dominantHex || nightAccentHex;

  const applyPreset = (slots: PigmentSlots) => {
    setPigmentSlots(slots);
    const nextMix = describePigmentMix(slots, glowAccent);
    if (nextMix.dominantAccent !== glowAccent) {
      onChangeGlowAccent(nextMix.dominantAccent);
    }
  };

  const cycleSlot = (index: 0 | 1 | 2 | 3 | 4 | 5) => {
    const current = pigmentSlots[index];
    const nextIdx = (PIGMENT_CYCLE.indexOf(current) + 1) % PIGMENT_CYCLE.length;
    const nextSlots: PigmentSlots = [...pigmentSlots] as PigmentSlots;
    nextSlots[index] = PIGMENT_CYCLE[nextIdx];
    // Keep at least 1 active rhombus so formula stays valid unless user explicitly toggles
    if (nextSlots.every((s) => s === 'none')) {
      nextSlots[index] = 'cyan';
    }
    applyPreset(nextSlots);
  };

  // Reusable 3-or-6-rhombus SVG stamp (1 rhombus = 5 g/kg; 3 = 15 g/kg standard; 6 = 30 g/kg MAX)
  const renderThreeRhombuses = (
    x: number,
    y: number,
    scale = 0.36,
    gap = 22,
    emptyStroke = 'rgba(244,244,240,0.42)'
  ) => {
    const useSix = mix.gramsPerKg > 15;
    const visibleSlots = useSix ? pigmentSlots : pigmentSlots.slice(0, 3);
    const effScale = useSix ? scale * 0.62 : scale;
    const effGap = useSix ? gap * 0.56 : gap;
    const yOffset = useSix ? scale * 6 : 0;
    return (
      <g transform={`translate(${x}, ${y + yOffset})`}>
        {visibleSlots.map((slot, idx) => {
          const isFilled = slot !== 'none';
          const color = isFilled ? PIGMENT_META[slot].hex : 'none';
          return (
            <path
              key={idx}
              d={HEX_RHOMBUS_H}
              transform={`translate(${idx * effGap}, 0) scale(${effScale})`}
              fill={color}
              stroke={isFilled ? 'none' : emptyStroke}
              strokeWidth={isFilled ? 0 : 2.6}
            />
          );
        })}
      </g>
    );
  };

  // Design tokens on the matte-black 15 kg bucket
  const isStackedHero = concept === 'stacked-hero';
  const isMono = concept === 'mono-pro';
  const isSplit = concept === 'day-night-band';
  const bucketMarkColor = isMono ? '#F4F4F0' : effectiveAccentHex;
  const bucketAccentLine = isMono ? 'rgba(244,244,240,0.34)' : effectiveAccentHex;
  const bucketTextPrimary = '#F4F4F0';
  const bucketTextMuted = '#96A0AB';

  // Strictly monochrome dark ink on any light Päevakivi stone surface (brand rule)
  const stoneBg = '#F4F4F0';
  const stoneInk = '#101820';
  const stoneMuted = '#4E5660';

  const downloadFileSlug = `bucket-15kg-black-${skuId.toLowerCase()}-${concept}-${mix.slug}-${viewMode}`;

  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
            00 · 15 kg Must Krohviämber (PP) · Pakendidisain
          </p>
          <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
            Musta 15 kg ämbri kujundus — 3D eest/tagant, kaanekleebis ja 360° trükilaotus
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleDownload(activeSvgRef.current, downloadFileSlug, 'svg')}
            className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Laadi SVG</span>
          </button>
          <button
            type="button"
            onClick={() => handleDownload(activeSvgRef.current, downloadFileSlug, 'png')}
            className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Laadi PNG</span>
          </button>
        </div>
      </div>

      {/* Sub-toolbar: View + Concept + SKU */}
      <div className="px-6 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60 flex flex-wrap items-center justify-between gap-3">
        {/* View Mode Switch */}
        <div
          className="inline-flex flex-wrap items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
          role="tablist"
          aria-label="15 kg ämbri vaade"
        >
          {(
            [
              { id: 'front', label: '3D Eest' },
              { id: 'back', label: '3D Tagant' },
              { id: 'lid', label: 'Kaas (Ø 240 mm)' },
              { id: 'flat', label: '360° Trükilaotus' },
            ] as const
          ).map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={viewMode === v.id}
              onClick={() => setViewMode(v.id)}
              className={`px-3 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === v.id
                  ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Design Concept Switch */}
          <div className="inline-flex flex-wrap items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            {(
              [
                { id: 'stacked-hero', label: 'Vertikaalne logo' },
                { id: 'iml-obsidian', label: 'IML Must-mustal' },
                { id: 'day-night-band', label: '60° Päev/Öö vöö' },
                { id: 'mono-pro', label: 'Monokroom Profi' },
              ] as const
            ).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setConcept(c.id)}
                className={`px-2.5 min-h-[30px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  concept === c.id
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* SKU Switch (8 Product Series) */}
          <div className="inline-flex flex-wrap items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            {SKU_ORDER.map((code) => (
              <button
                key={code}
                type="button"
                title={BUCKET_SKUS[code].titleEt}
                onClick={() => setSkuId(code)}
                className={`px-2.5 min-h-[30px] rounded-md text-xs font-mono-spec font-semibold transition-colors cursor-pointer ${
                  skuId === code
                    ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Stage */}
      <div
        className="p-6 sm:p-8 transition-colors"
        style={{ backgroundColor: stageBg }}
      >
        {viewMode === 'flat' ? (
          /* =================================================================
             360° FLAT PRINT WRAP ARTWORK (760 × 175 mm proportional)
             ================================================================= */
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono-spec text-[11px]" style={{ color: mutedInk }}>
                360° ÜMBERMÕÕDU ETIKETT · 760 × 175 MM · MUSTALE 15 KG PP-ÄMBRILE (IML / VEELAMINAADIGA PP)
              </div>
              <div className="font-mono-spec text-[11px]" style={{ color: isDark ? nightAccentHex : primaryInk }}>
                {sku.id} · {sku.toneName} · 15 KG NET
              </div>
            </div>

            <div
              className="rounded-lg border overflow-hidden"
              style={{ borderColor: borderTone }}
            >
              <svg
                ref={activeSvgRef}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 980 280"
                className="w-full h-auto block"
                shapeRendering="geometricPrecision"
                role="img"
                aria-label={`Million Glow 15 kg musta ämbri 360° etikett ${sku.id}`}
              >
                {/* Trim sheet backdrop */}
                <rect width="980" height="280" fill={isDark ? '#07090C' : '#E8E8E2'} />

                {/* Crop Marks around 940×220 live artwork area (x=20..960, y=30..250) */}
                <g stroke={mutedInk} strokeWidth="0.8" opacity="0.65">
                  <line x1="20" y1="14" x2="20" y2="25" />
                  <line x1="4" y1="30" x2="15" y2="30" />
                  <line x1="960" y1="14" x2="960" y2="25" />
                  <line x1="965" y1="30" x2="976" y2="30" />
                  <line x1="20" y1="255" x2="20" y2="266" />
                  <line x1="4" y1="250" x2="15" y2="250" />
                  <line x1="960" y1="255" x2="960" y2="266" />
                  <line x1="965" y1="250" x2="976" y2="250" />
                </g>

                <defs>
                  <clipPath id="flat-15kg-art-clip">
                    <rect x="20" y="30" width="940" height="220" />
                  </clipPath>
                </defs>

                {/* Live Print Area: Matte Black PP Base (#0B0D10) */}
                <g clipPath="url(#flat-15kg-art-clip)">
                  <rect x="20" y="30" width="940" height="220" fill="#0B0D10" />

                  {/* Concept B: 60° Diagonal Päevakivi Stone Split Band */}
                  {isSplit && (
                    <>
                      <polygon
                        points="350,30 660,30 582,250 272,250"
                        fill={stoneBg}
                      />
                      <line
                        x1="350"
                        y1="30"
                        x2="272"
                        y2="250"
                        stroke={nightAccentHex}
                        strokeWidth="2"
                      />
                      <line
                        x1="660"
                        y1="30"
                        x2="582"
                        y2="250"
                        stroke={nightAccentHex}
                        strokeWidth="1.2"
                        opacity="0.7"
                      />
                    </>
                  )}

                  {/* Subtle architectural 60° cropped Open Hex contour across dark panels */}
                  <g
                    transform="translate(815, 22) scale(3.55)"
                    fill="none"
                    stroke={bucketMarkColor}
                    strokeWidth="0.34"
                    opacity={isMono ? 0.14 : 0.18}
                  >
                    <path d={OPEN_HEX_M_PATH} />
                    <path d={OPEN_HEX_W_PATH} />
                  </g>

                  {/* Top & bottom fine print guide lines */}
                  <line
                    x1="20"
                    y1="44"
                    x2="960"
                    y2="44"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="0.75"
                  />
                  <line
                    x1="20"
                    y1="236"
                    x2="960"
                    y2="236"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="0.75"
                  />

                  {/* ================= LEFT PANEL (BACK-LEFT: APPLICATION STEPS) ================= */}
                  <g transform="translate(46, 58)">
                    <text
                      x="0"
                      y="10"
                      fill={bucketTextMuted}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="8.5"
                      letterSpacing="1.8"
                    >
                      KASUTUSJUHEND · 4 SAMMU
                    </text>

                    {[
                      { n: '01', t: 'Sega ühtlaseks', d: 'Aeglane mikser 2 min' },
                      { n: '02', t: 'Kanna pinnale', d: sku.step2Label },
                      { n: '03', t: 'Looduslik laadimine', d: 'Päevavalgus või UV' },
                      { n: '04', t: 'Järelhelendus', d: '10+ h · 0 W elektrit' },
                    ].map((s, idx) => (
                      <g key={s.n} transform={`translate(0, ${26 + idx * 36})`}>
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(0, 2) scale(0.46)"
                          fill={idx === 3 ? bucketMarkColor : 'none'}
                          stroke={bucketMarkColor}
                          strokeWidth="2.4"
                        />
                        <text
                          x="12"
                          y="12.5"
                          textAnchor="middle"
                          fill={idx === 3 ? '#050505' : bucketTextPrimary}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="7"
                          fontWeight="700"
                        >
                          {s.n}
                        </text>
                        <text
                          x="34"
                          y="10"
                          fill={bucketTextPrimary}
                          fontFamily="Manrope, sans-serif"
                          fontSize="10"
                          fontWeight="600"
                        >
                          {s.t}
                        </text>
                        <text
                          x="34"
                          y="22"
                          fill={bucketTextMuted}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="8"
                        >
                          {s.d}
                        </text>
                      </g>
                    ))}
                  </g>

                  {/* ================= CENTER PANEL (HERO FRONT FACE OF BUCKET) ================= */}
                  {isStackedHero ? (
                    <g transform="translate(335, 38)">
                      {/* Centered Oversized Open Hex Emblem */}
                      <g transform="translate(124.5, 4) scale(1.12)" fill={effectiveAccentHex}>
                        <path d={OPEN_HEX_M_PATH} />
                        <path d={OPEN_HEX_W_PATH} />
                      </g>
                      {/* Centered Canonical MILLION GLOW Wordmark */}
                      <GeometricWordmarkGroup
                        fill={bucketTextPrimary}
                        transform="translate(58.8, 91) scale(0.68)"
                      />
                      {/* Centered Luminous Tagline */}
                      <text
                        x="155"
                        y="122"
                        textAnchor="middle"
                        fill={effectiveAccentHex}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="8.6"
                        fontWeight="600"
                        letterSpacing="4"
                      >
                        AWAKE THE NIGHT
                      </text>
                      {/* Centered 3-Rhombus Color & Dosage Code (3 x 5 g/kg = 15 g/kg) */}
                      {renderThreeRhombuses(122, 132, 0.38, 23)}
                      {/* Quiet Technical Product Strip Below */}
                      <line
                        x1="44"
                        y1="154"
                        x2="266"
                        y2="154"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="0.9"
                      />
                      <text
                        x="155"
                        y="173"
                        textAnchor="middle"
                        fill={bucketTextPrimary}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="11.5"
                        fontWeight="600"
                        letterSpacing="2"
                      >
                        {sku.id} · 15 KG NETTO · {sku.fraction}
                      </text>
                      <text
                        x="155"
                        y="189"
                        textAnchor="middle"
                        fill={bucketTextMuted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="8"
                        letterSpacing="1.3"
                      >
                        {mix.shortFormula} · {sku.coverage}
                      </text>
                    </g>
                  ) : (
                    <g transform="translate(335, 52)">
                      {/* Open Hex Mark + Canonical Wordmark */}
                      <g
                        transform="translate(26, 2) scale(0.54)"
                        fill={isSplit ? stoneInk : bucketMarkColor}
                      >
                        <path d={OPEN_HEX_M_PATH} />
                        <path d={OPEN_HEX_W_PATH} />
                      </g>
                      <GeometricWordmarkGroup
                        fill={isSplit ? stoneInk : bucketTextPrimary}
                        transform="translate(64, 12) scale(0.54)"
                      />

                      {/* Large Series Stamp (Roof-M / Star / 60° Rhombus System Icon + Code) */}
                      <g transform="translate(24, 58)">
                        {sku.codePrefix === 'roof-m' ? (
                          <>
                            <path
                              d={REFINED_ROOF_M_PATH}
                              transform="translate(0, 8) scale(1.98)"
                              fill={isSplit ? stoneInk : bucketMarkColor}
                            />
                            <text
                              x="75"
                              y="52"
                              fill={isSplit ? stoneInk : bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="50"
                              fontWeight="500"
                              letterSpacing="-1"
                            >
                              {sku.codeNumber}
                            </text>
                          </>
                        ) : sku.codePrefix === 'star' ? (
                          <>
                            <path
                              d={OPEN_HEX_STAR_PATH}
                              transform="translate(0, 2) scale(0.84)"
                              fill={isSplit ? stoneInk : bucketMarkColor}
                            />
                            <text
                              x="54"
                              y="48"
                              fill={isSplit ? stoneInk : bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="48"
                              fontWeight="500"
                              letterSpacing="1"
                            >
                              {sku.codeNumber}
                            </text>
                          </>
                        ) : sku.codePrefix === 'hex-shield' ? (
                          <>
                            <path
                              d={HEX_OUTLINE_PATH}
                              transform="translate(2, 4) scale(0.78)"
                              fill="none"
                              stroke={isSplit ? stoneInk : bucketMarkColor}
                              strokeWidth="3.2"
                            />
                            <path
                              d={HEX_RHOMBUS_H}
                              transform="translate(10, 21) scale(0.46)"
                              fill={isSplit ? stoneInk : bucketMarkColor}
                            />
                            <text
                              x="54"
                              y="49"
                              fill={isSplit ? stoneInk : bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="48"
                              fontWeight="500"
                              letterSpacing="0.5"
                            >
                              {sku.codeNumber}
                            </text>
                          </>
                        ) : sku.codePrefix === 'rhombus-twin' ? (
                          <>
                            <path
                              d={HEX_RHOMBUS_H}
                              transform="translate(0, 12) scale(0.75)"
                              fill={isSplit ? stoneInk : bucketMarkColor}
                            />
                            <path
                              d={HEX_RHOMBUS_H}
                              transform="translate(12, 26) scale(0.75)"
                              fill="none"
                              stroke={isSplit ? stoneInk : bucketMarkColor}
                              strokeWidth="2.8"
                            />
                            <text
                              x="60"
                              y="49"
                              fill={isSplit ? stoneInk : bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="48"
                              fontWeight="500"
                            >
                              {sku.codeNumber}
                            </text>
                          </>
                        ) : (
                          <>
                            <path
                              d={HEX_RHOMBUS_H}
                              transform="translate(0, 14) scale(0.88)"
                              fill={isSplit ? stoneInk : bucketMarkColor}
                            />
                            <text
                              x="56"
                              y="49"
                              fill={isSplit ? stoneInk : bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="48"
                              fontWeight="500"
                            >
                              {sku.codeNumber}
                            </text>
                          </>
                        )}

                        {/* 15 KG NET Architectural Stamp */}
                        <g transform="translate(178, 12)">
                          <text
                            x="0"
                            y="20"
                            fill={isSplit ? stoneInk : bucketTextPrimary}
                            fontFamily="Montserrat, sans-serif"
                            fontSize="24"
                            fontWeight="600"
                          >
                            15 KG
                          </text>
                          <text
                            x="0"
                            y="36"
                            fill={isSplit ? stoneMuted : bucketTextMuted}
                            fontFamily="JetBrains Mono, monospace"
                            fontSize="8.5"
                            letterSpacing="1.6"
                          >
                            NETTO · ~{sku.coverage}
                          </text>
                        </g>
                      </g>

                      {/* Product Title & Spec Line */}
                      <text
                        x="26"
                        y="136"
                        fill={isSplit ? stoneInk : bucketTextPrimary}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="12.5"
                        fontWeight="500"
                      >
                        {sku.titleEn}
                      </text>
                      <text
                        x="26"
                        y="153"
                        fill={isSplit ? stoneMuted : bucketTextMuted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="8.8"
                        letterSpacing="1.4"
                      >
                        {sku.toneName} · {sku.fraction}
                      </text>

                      {/* Glow Spectrum 3-Rhombus Formula Row */}
                      <g transform="translate(26, 166)">
                        {isSplit ? (
                          <path
                            d={HEX_RHOMBUS_H}
                            transform="translate(0, 1) scale(0.32)"
                            fill={stoneInk}
                          />
                        ) : (
                          renderThreeRhombuses(0, 1, 0.3, 18)
                        )}
                        <text
                          x={isSplit ? 22 : 60}
                          y="10"
                          fill={isSplit ? stoneInk : isMono ? bucketTextPrimary : effectiveAccentHex}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="8.2"
                          fontWeight="600"
                          letterSpacing="1.4"
                        >
                          {mix.shortFormula} · 0 W
                        </text>
                      </g>
                    </g>
                  )}

                  {/* ================= RIGHT PANEL (TECHNICAL SPECS + BARCODE) ================= */}
                  <g transform="translate(686, 58)">
                    <text
                      x="0"
                      y="10"
                      fill={bucketTextMuted}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="8.5"
                      letterSpacing="1.8"
                    >
                      TEHNILISED ANDMED · 15 KG
                    </text>

                    {[
                      ['Netokaal', '15,0 kg (±1%)'],
                      ['Helendusdoos', `${mix.gramsPerKg} g/kg (${mix.gramsPerBucket} g)`],
                      ['Fraktsioon', sku.fraction],
                      ['Kulu / Katvus', `${sku.consumption} · ${sku.coverage}`],
                      ['Töötemperatuur', '+5 °C … +25 °C'],
                    ].map(([k, v], i) => (
                      <g key={k} transform={`translate(0, ${28 + i * 20})`}>
                        <text
                          x="0"
                          y="0"
                          fill={bucketTextMuted}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="8"
                        >
                          {k}
                        </text>
                        <text
                          x="244"
                          y="0"
                          textAnchor="end"
                          fill={bucketTextPrimary}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="8.2"
                        >
                          {v}
                        </text>
                        <line
                          x1="0"
                          y1="6"
                          x2="244"
                          y2="6"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="0.6"
                        />
                      </g>
                    ))}

                    {/* Compact White Barcode Patch + Origin */}
                    <g transform="translate(0, 128)">
                      <text
                        x="0"
                        y="14"
                        fill={bucketTextPrimary}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="8.5"
                        fontWeight="600"
                        letterSpacing="1.4"
                      >
                        MILLION GLOW OÜ
                      </text>
                      <text
                        x="0"
                        y="27"
                        fill={bucketTextMuted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="7.4"
                      >
                        Tallinn, Estonia · millionglow.com
                      </text>
                      <text
                        x="0"
                        y="39"
                        fill={bucketTextMuted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="7.2"
                      >
                        PP-05 RECYCLABLE BLACK BUCKET
                      </text>

                      {/* Crisp EAN-13 style vector barcode */}
                      <g transform="translate(154, 4)">
                        <rect width="90" height="36" rx="2" fill="#FFFFFF" />
                        {[4, 7, 11, 13, 17, 21, 23, 28, 31, 35, 37, 42, 46, 48, 52, 56, 59, 64, 67, 71, 74, 79, 83].map(
                          (bx, idx) => (
                            <rect
                              key={bx}
                              x={bx}
                              y="4"
                              width={idx % 3 === 0 ? 2 : 1.1}
                              height="21"
                              fill="#050505"
                            />
                          )
                        )}
                        <text
                          x="45"
                          y="32.5"
                          textAnchor="middle"
                          fill="#050505"
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="6.6"
                        >
                          {sku.ean}
                        </text>
                      </g>
                    </g>
                  </g>
                </g>

                {/* Dimension callout footer */}
                <text
                  x="20"
                  y="269"
                  fill={mutedInk}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                  letterSpacing="1.2"
                >
                  TRÜKIMÕÕT: 760 × 175 MM (+3 MM BLEED)  ·  KORPUS: MUST MATT PP (15 KG / 10,8 L)  ·  SOOVITUS: IML VÕI VEELAMINEERITUD PP
                </text>
              </svg>
            </div>
          </div>
        ) : (
          /* =================================================================
             3D FRONT / 3D BACK / LID TOP VIEW + TECHNICAL SPEC PANEL
             ================================================================= */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left 7 cols: Studio Bucket Visual */}
            <div
              className="lg:col-span-7 rounded-xl border p-4 sm:p-6 flex items-center justify-center relative overflow-hidden"
              style={{
                background: isDark
                  ? 'radial-gradient(circle at 50% 42%, #1C232D 0%, #0A0D12 68%, #050608 100%)'
                  : 'radial-gradient(circle at 50% 42%, #FFFFFF 0%, #ECECE6 72%, #E2E2DA 100%)',
                borderColor: borderTone,
              }}
            >
              {viewMode === 'lid' ? (
                /* ---------------------------------------------------------
                   TOP-DOWN BLACK BUCKET LID WITH Ø 240 MM CIRCULAR STICKER
                   --------------------------------------------------------- */
                <svg
                  ref={activeSvgRef}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 440 440"
                  className="w-full max-w-[390px] h-auto"
                  shapeRendering="geometricPrecision"
                  role="img"
                  aria-label={`Million Glow 15 kg musta ämbri kaanekleebis ${sku.id}`}
                >
                  <defs>
                    <radialGradient id="lid-black-pp" cx="38%" cy="32%" r="72%">
                      <stop offset="0%" stopColor="#262B32" />
                      <stop offset="48%" stopColor="#121519" />
                      <stop offset="100%" stopColor="#07080A" />
                    </radialGradient>
                    <linearGradient id="lid-rim-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                      <stop offset="50%" stopColor="rgba(255,255,255,0.03)" />
                      <stop offset="100%" stopColor="rgba(0,0,0,0.45)" />
                    </linearGradient>
                  </defs>

                  {/* Soft studio contact shadow */}
                  <ellipse
                    cx="220"
                    cy="228"
                    rx="192"
                    ry="192"
                    fill="rgba(0,0,0,0.34)"
                  />

                  {/* Outer Black PP Lid (Ø 280 mm) */}
                  <circle cx="220" cy="220" r="190" fill="url(#lid-black-pp)" />
                  <circle
                    cx="220"
                    cy="220"
                    r="189"
                    fill="none"
                    stroke="url(#lid-rim-sheen)"
                    strokeWidth="2.2"
                  />

                  {/* Tamper-Evident Tear Tab on Right Edge */}
                  <path
                    d="M405 196 L422 204 V236 L405 244 Z"
                    fill="#14181D"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                  />

                  {/* Structural Stacking Rib Rings */}
                  <circle
                    cx="220"
                    cy="220"
                    r="174"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="220"
                    cy="220"
                    r="167"
                    fill="none"
                    stroke="rgba(0,0,0,0.65)"
                    strokeWidth="2"
                  />

                  {/* Circular Lid Sticker (Ø 240 mm) */}
                  <circle
                    cx="220"
                    cy="220"
                    r="156"
                    fill={isSplit ? stoneBg : '#090B0E'}
                    stroke={isSplit ? stoneInk : bucketAccentLine}
                    strokeWidth="1.4"
                  />

                  {/* Subtle Inner 60° Hexagon Frame on Lid Sticker */}
                  <path
                    d={HEX_OUTLINE_PATH}
                    transform="translate(95, 66) scale(4.82)"
                    fill="none"
                    stroke={isSplit ? 'rgba(16,24,32,0.12)' : 'rgba(255,255,255,0.09)'}
                    strokeWidth="0.35"
                  />

                  {isStackedHero ? (
                    /* Stacked Hero Logo Composition Centered on Black Circular Lid */
                    <g>
                      <g transform="translate(184.5, 96) scale(1.36)" fill={effectiveAccentHex}>
                        <path d={OPEN_HEX_M_PATH} />
                        <path d={OPEN_HEX_W_PATH} />
                      </g>
                      <GeometricWordmarkGroup
                        fill={bucketTextPrimary}
                        transform="translate(111, 202) scale(0.77)"
                      />
                      <text
                        x="220"
                        y="238"
                        textAnchor="middle"
                        fill={effectiveAccentHex}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="9.4"
                        fontWeight="600"
                        letterSpacing="4.4"
                      >
                        AWAKE THE NIGHT
                      </text>
                      {/* Centered 3-Rhombus Color & Dosage Stamp on Lid */}
                      {renderThreeRhombuses(182, 250, 0.44, 27)}
                      <line
                        x1="132"
                        y1="276"
                        x2="308"
                        y2="276"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="1"
                      />
                      <text
                        x="220"
                        y="299"
                        textAnchor="middle"
                        fill={bucketTextPrimary}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="14"
                        fontWeight="600"
                        letterSpacing="2"
                      >
                        {sku.id} · 15 KG · {sku.fraction}
                      </text>
                      <text
                        x="220"
                        y="319"
                        textAnchor="middle"
                        fill={bucketTextMuted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="8.4"
                        letterSpacing="1.2"
                      >
                        {mix.shortFormula}
                      </text>
                      <text
                        x="220"
                        y="343"
                        textAnchor="middle"
                        fill={bucketTextMuted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="7.4"
                        letterSpacing="1.5"
                      >
                        {sku.toneName} · KATVUS ~{sku.coverage}
                      </text>
                    </g>
                  ) : (
                    <>
                      {/* Top Open Hex Emblem */}
                      <g
                        transform="translate(199, 96) scale(0.8)"
                        fill={isSplit ? stoneInk : bucketMarkColor}
                      >
                        <path d={OPEN_HEX_M_PATH} />
                        <path d={OPEN_HEX_W_PATH} />
                      </g>

                      {/* Center Oversized Series Code for Pallet Warehouse Visibility */}
                      <g transform="translate(128, 176)">
                        {sku.codePrefix === 'roof-m' ? (
                          <>
                            <path
                              d={REFINED_ROOF_M_PATH}
                              transform="translate(10, 6) scale(2.25)"
                              fill={isSplit ? stoneInk : bucketMarkColor}
                            />
                            <text
                              x={sku.codeNumber.length > 1 ? '94' : '102'}
                              y="56"
                              fill={isSplit ? stoneInk : bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="58"
                              fontWeight="500"
                              letterSpacing="-1"
                            >
                              {sku.codeNumber}
                            </text>
                          </>
                        ) : sku.codePrefix === 'star' ? (
                          <>
                            <path
                              d={OPEN_HEX_STAR_PATH}
                              transform="translate(14, 0) scale(0.95)"
                              fill={isSplit ? stoneInk : bucketMarkColor}
                            />
                            <text
                              x="76"
                              y="52"
                              fill={isSplit ? stoneInk : bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="54"
                              fontWeight="500"
                            >
                              {sku.codeNumber}
                            </text>
                          </>
                        ) : sku.codePrefix === 'hex-shield' ? (
                          <>
                            <path
                              d={HEX_OUTLINE_PATH}
                              transform="translate(14, 2) scale(0.9)"
                              fill="none"
                              stroke={isSplit ? stoneInk : bucketMarkColor}
                              strokeWidth="3.2"
                            />
                            <path
                              d={HEX_RHOMBUS_H}
                              transform="translate(23, 21) scale(0.54)"
                              fill={isSplit ? stoneInk : bucketMarkColor}
                            />
                            <text
                              x="76"
                              y="54"
                              fill={isSplit ? stoneInk : bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="54"
                              fontWeight="500"
                            >
                              {sku.codeNumber}
                            </text>
                          </>
                        ) : sku.codePrefix === 'rhombus-twin' ? (
                          <>
                            <path
                              d={HEX_RHOMBUS_H}
                              transform="translate(12, 10) scale(0.86)"
                              fill={isSplit ? stoneInk : bucketMarkColor}
                            />
                            <path
                              d={HEX_RHOMBUS_H}
                              transform="translate(24, 26) scale(0.86)"
                              fill="none"
                              stroke={isSplit ? stoneInk : bucketMarkColor}
                              strokeWidth="2.8"
                            />
                            <text
                              x="80"
                              y="54"
                              fill={isSplit ? stoneInk : bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="54"
                              fontWeight="500"
                            >
                              {sku.codeNumber}
                            </text>
                          </>
                        ) : (
                          <>
                            <path
                              d={HEX_RHOMBUS_H}
                              transform="translate(14, 14) scale(0.98)"
                              fill={isSplit ? stoneInk : bucketMarkColor}
                            />
                            <text
                              x="78"
                              y="54"
                              fill={isSplit ? stoneInk : bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="54"
                              fontWeight="500"
                            >
                              {sku.codeNumber}
                            </text>
                          </>
                        )}
                      </g>

                      {/* Net Weight + Tone */}
                      <line
                        x1="126"
                        y1="258"
                        x2="314"
                        y2="258"
                        stroke={isSplit ? 'rgba(16,24,32,0.18)' : 'rgba(255,255,255,0.14)'}
                        strokeWidth="1"
                      />
                      <text
                        x="220"
                        y="282"
                        textAnchor="middle"
                        fill={isSplit ? stoneInk : bucketTextPrimary}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="16"
                        fontWeight="600"
                        letterSpacing="2"
                      >
                        15 KG · {sku.toneName}
                      </text>
                      <text
                        x="220"
                        y="302"
                        textAnchor="middle"
                        fill={isSplit ? stoneMuted : bucketTextMuted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="9.5"
                        letterSpacing="1.4"
                      >
                        {sku.fraction} · KATVUS {sku.coverage}
                      </text>

                      {/* 3/6-Rhombus Color & Dosage Stamp on Lid */}
                      <g transform="translate(0, 314)">
                        {isSplit ? (
                          <g transform={`translate(184, ${mix.gramsPerKg > 15 ? 2 : 0})`}>
                            {(mix.gramsPerKg > 15 ? pigmentSlots : pigmentSlots.slice(0, 3)).map((slot, idx) => (
                              <path
                                key={idx}
                                d={HEX_RHOMBUS_H}
                                transform={`translate(${idx * (mix.gramsPerKg > 15 ? 14 : 25)}, 0) scale(${mix.gramsPerKg > 15 ? 0.26 : 0.42})`}
                                fill={slot === 'none' ? 'none' : stoneInk}
                                stroke={slot === 'none' ? stoneInk : 'none'}
                                strokeWidth={slot === 'none' ? 2.4 : 0}
                              />
                            ))}
                          </g>
                        ) : (
                          renderThreeRhombuses(184, 0, 0.42, 25)
                        )}
                        <text
                          x="220"
                          y="26"
                          textAnchor="middle"
                          fill={isSplit ? stoneInk : isMono ? bucketTextPrimary : effectiveAccentHex}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="8.4"
                          fontWeight="600"
                          letterSpacing="1.4"
                        >
                          {mix.shortFormula}
                        </text>
                      </g>

                      {/* Top Lid Rim Micro Label */}
                      <text
                        x="220"
                        y="356"
                        textAnchor="middle"
                        fill={isSplit ? stoneMuted : bucketTextMuted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="7.5"
                        letterSpacing="2"
                      >
                        MILLION GLOW · AWAKE THE NIGHT
                      </text>
                    </>
                  )}
                </svg>
              ) : (
                /* ---------------------------------------------------------
                   REALISTIC 3D-SHADED MATTE-BLACK 15 KG BUCKET (FRONT / BACK)
                   --------------------------------------------------------- */
                <svg
                  ref={activeSvgRef}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 460 440"
                  className="w-full max-w-[420px] h-auto"
                  shapeRendering="geometricPrecision"
                  role="img"
                  aria-label={`Million Glow 15 kg must krohviämber (${viewMode === 'front' ? 'eestvaade' : 'tagavaade'}) ${sku.id}`}
                >
                  <defs>
                    {/* Cylindrical Matte-Satin Black PP Body Gradient */}
                    <linearGradient id="black-pp-body" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#080A0C" />
                      <stop offset="14%" stopColor="#1B1F25" />
                      <stop offset="28%" stopColor="#262C34" />
                      <stop offset="46%" stopColor="#121519" />
                      <stop offset="76%" stopColor="#0B0D10" />
                      <stop offset="93%" stopColor="#161A20" />
                      <stop offset="100%" stopColor="#060709" />
                    </linearGradient>

                    {/* Lid Skirt Gradient */}
                    <linearGradient id="black-pp-lid" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#090B0E" />
                      <stop offset="18%" stopColor="#252B33" />
                      <stop offset="34%" stopColor="#313842" />
                      <stop offset="56%" stopColor="#14181E" />
                      <stop offset="86%" stopColor="#0C0F13" />
                      <stop offset="100%" stopColor="#1B2027" />
                    </linearGradient>

                    {/* Lid Top Plane Gradient */}
                    <linearGradient id="black-pp-lid-top" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2C333D" />
                      <stop offset="45%" stopColor="#15191F" />
                      <stop offset="100%" stopColor="#090B0E" />
                    </linearGradient>

                    {/* Cylindrical Shading Pass Applied Over Label Artwork */}
                    <linearGradient id="label-cyl-shade" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#000000" stopOpacity="0.46" />
                      <stop offset="14%" stopColor="#000000" stopOpacity="0.12" />
                      <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.11" />
                      <stop offset="44%" stopColor="#FFFFFF" stopOpacity="0.02" />
                      <stop offset="70%" stopColor="#000000" stopOpacity="0.14" />
                      <stop offset="90%" stopColor="#000000" stopOpacity="0.40" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0.56" />
                    </linearGradient>

                    {/* Soft Floor Contact Shadow */}
                    <radialGradient id="bucket-floor-shadow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#000000" stopOpacity="0.62" />
                      <stop offset="58%" stopColor="#000000" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </radialGradient>

                    {/* Exact Conical Label Wrap ClipPath */}
                    <clipPath id="bucket-15kg-label-clip">
                      <path d="M101 146 Q230 172 359 146 L345 352 Q230 378 115 352 Z" />
                    </clipPath>
                  </defs>

                  {/* Ground Studio Shadow */}
                  <ellipse
                    cx="230"
                    cy="392"
                    rx="148"
                    ry="24"
                    fill="url(#bucket-floor-shadow)"
                  />

                  {/* Subtle Back Rim Arch of Bail Handle (behind lid) */}
                  <path
                    d="M90 112 C90 48, 370 48, 370 112"
                    fill="none"
                    stroke="#2B313A"
                    strokeWidth="4.2"
                    opacity="0.32"
                  />

                  {/* ================= TAPERED MATTE BLACK PP BODY ================= */}
                  <path
                    d="M96 96 L114 374 Q230 402 346 374 L364 96 Z"
                    fill="url(#black-pp-body)"
                  />

                  {/* Subtle bottom molded foot bevel */}
                  <path
                    d="M113 364 Q230 392 347 364 L346 374 Q230 402 114 374 Z"
                    fill="#07080A"
                  />
                  <path
                    d="M114 364 Q230 391 346 364"
                    fill="none"
                    stroke="rgba(255,255,255,0.11)"
                    strokeWidth="1"
                  />

                  {/* ================= UPPER REINFORCING COLLAR RIB ================= */}
                  <path
                    d="M93 96 Q230 122 367 96 L365 116 Q230 142 95 116 Z"
                    fill="url(#black-pp-lid)"
                  />
                  <path
                    d="M95 115 Q230 141 365 115"
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1"
                  />
                  <path
                    d="M96 118 Q230 144 364 118"
                    fill="none"
                    stroke="rgba(0,0,0,0.75)"
                    strokeWidth="1.8"
                  />

                  {/* ================= LABEL ARTWORK WRAPPED ON CONICAL BODY ================= */}
                  <g clipPath="url(#bucket-15kg-label-clip)">
                    {/* Base Matte Black IML Surface */}
                    <rect x="95" y="138" width="270" height="248" fill="#0A0C0F" />

                    {viewMode === 'front' ? (
                      isStackedHero ? (
                        /* ================= STACKED HERO LOGO ON PURE MATTE BLACK BUCKET ================= */
                        <g>
                          {/* Top Hairline Trim */}
                          <path
                            d="M101 154 Q230 180 359 154"
                            fill="none"
                            stroke="rgba(255,255,255,0.09)"
                            strokeWidth="0.9"
                          />

                          {/* Centered Oversized Open Hex Icon */}
                          <g transform="translate(202.4, 170) scale(1.06)" fill={effectiveAccentHex}>
                            <path d={OPEN_HEX_M_PATH} />
                            <path d={OPEN_HEX_W_PATH} />
                          </g>

                          {/* Centered Canonical MILLION GLOW Wordmark */}
                          <GeometricWordmarkGroup
                            fill={bucketTextPrimary}
                            transform="translate(142.3, 248) scale(0.62)"
                          />

                          {/* Centered Glowing AWAKE THE NIGHT Tagline */}
                          <text
                            x="230"
                            y="277"
                            textAnchor="middle"
                            fill={effectiveAccentHex}
                            fontFamily="Montserrat, sans-serif"
                            fontSize="7.4"
                            fontWeight="600"
                            letterSpacing="3.4"
                          >
                            AWAKE THE NIGHT
                          </text>

                          {/* Centered 3-Rhombus Color & Dosage Code (3 x 5 g/kg = 15 g/kg) */}
                          {renderThreeRhombuses(199, 287, 0.36, 22)}

                          {/* Quiet Technical Product Strip at Bottom of Bucket */}
                          <line
                            x1="146"
                            y1="308"
                            x2="314"
                            y2="308"
                            stroke="rgba(255,255,255,0.14)"
                            strokeWidth="0.9"
                          />
                          <text
                            x="146"
                            y="324"
                            fill={bucketTextPrimary}
                            fontFamily="Montserrat, sans-serif"
                            fontSize="11"
                            fontWeight="600"
                            letterSpacing="1.2"
                          >
                            {sku.id}
                          </text>
                          <text
                            x="176"
                            y="324"
                            fill={bucketTextMuted}
                            fontFamily="JetBrains Mono, monospace"
                            fontSize="7.1"
                          >
                            {sku.shortLabel.toUpperCase()}
                          </text>
                          <text
                            x="314"
                            y="324"
                            textAnchor="end"
                            fill={bucketTextPrimary}
                            fontFamily="Montserrat, sans-serif"
                            fontSize="10.5"
                            fontWeight="600"
                          >
                            15 KG
                          </text>
                          <text
                            x="230"
                            y="339"
                            textAnchor="middle"
                            fill={bucketTextMuted}
                            fontFamily="JetBrains Mono, monospace"
                            fontSize="6.7"
                            letterSpacing="1"
                          >
                            {mix.shortFormula} · {sku.fraction}
                          </text>
                        </g>
                      ) : (
                      <>
                        {/* Concept B: 60° Diagonal Päevakivi Stone Split Band */}
                        {isSplit && (
                          <>
                            <polygon
                              points="95,282 365,222 365,386 95,386"
                              fill={stoneBg}
                            />
                            <line
                              x1="95"
                              y1="282"
                              x2="365"
                              y2="222"
                              stroke={nightAccentHex}
                              strokeWidth="2.2"
                            />
                          </>
                        )}

                        {/* Cropped Oversized 60° Open Hex Architectural Contour on Right Side */}
                        <g
                          transform="translate(242, 148) scale(3.05)"
                          fill="none"
                          stroke={isSplit ? 'rgba(244,244,240,0.22)' : bucketMarkColor}
                          strokeWidth="0.34"
                          opacity={isMono ? 0.16 : 0.22}
                        >
                          <path d={OPEN_HEX_M_PATH} />
                          <path d={OPEN_HEX_W_PATH} />
                        </g>

                        {/* Top Hairline Trim */}
                        <path
                          d="M101 154 Q230 180 359 154"
                          fill="none"
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth="0.9"
                        />

                        {/* Brand Lockup (Top Center) */}
                        <g transform="translate(141, 174)">
                          <g transform="translate(0, 0) scale(0.46)" fill={bucketMarkColor}>
                            <path d={OPEN_HEX_M_PATH} />
                            <path d={OPEN_HEX_W_PATH} />
                          </g>
                          <GeometricWordmarkGroup
                            fill={bucketTextPrimary}
                            transform="translate(32, 9) scale(0.51)"
                          />
                        </g>

                        {/* Hero Series Code (Roof-M / Star / 60° Rhombus Prefix + Code) */}
                        {!isSplit ? (
                          <g transform="translate(136, 224)">
                            {sku.codePrefix === 'roof-m' ? (
                              <>
                                <path
                                  d={REFINED_ROOF_M_PATH}
                                  transform="translate(0, 8) scale(1.92)"
                                  fill={bucketMarkColor}
                                />
                                <text
                                  x="72"
                                  y="51"
                                  fill={bucketTextPrimary}
                                  fontFamily="Montserrat, sans-serif"
                                  fontSize="50"
                                  fontWeight="500"
                                  letterSpacing="-1"
                                >
                                  {sku.codeNumber}
                                </text>
                              </>
                            ) : sku.codePrefix === 'star' ? (
                              <>
                                <path
                                  d={OPEN_HEX_STAR_PATH}
                                  transform="translate(0, 2) scale(0.84)"
                                  fill={bucketMarkColor}
                                />
                                <text
                                  x="54"
                                  y="48"
                                  fill={bucketTextPrimary}
                                  fontFamily="Montserrat, sans-serif"
                                  fontSize="48"
                                  fontWeight="500"
                                >
                                  {sku.codeNumber}
                                </text>
                              </>
                            ) : sku.codePrefix === 'hex-shield' ? (
                              <>
                                <path
                                  d={HEX_OUTLINE_PATH}
                                  transform="translate(0, 4) scale(0.76)"
                                  fill="none"
                                  stroke={bucketMarkColor}
                                  strokeWidth="3.2"
                                />
                                <path
                                  d={HEX_RHOMBUS_H}
                                  transform="translate(8, 21) scale(0.45)"
                                  fill={bucketMarkColor}
                                />
                                <text
                                  x="52"
                                  y="49"
                                  fill={bucketTextPrimary}
                                  fontFamily="Montserrat, sans-serif"
                                  fontSize="48"
                                  fontWeight="500"
                                >
                                  {sku.codeNumber}
                                </text>
                              </>
                            ) : sku.codePrefix === 'rhombus-twin' ? (
                              <>
                                <path
                                  d={HEX_RHOMBUS_H}
                                  transform="translate(0, 12) scale(0.72)"
                                  fill={bucketMarkColor}
                                />
                                <path
                                  d={HEX_RHOMBUS_H}
                                  transform="translate(10, 25) scale(0.72)"
                                  fill="none"
                                  stroke={bucketMarkColor}
                                  strokeWidth="2.8"
                                />
                                <text
                                  x="56"
                                  y="49"
                                  fill={bucketTextPrimary}
                                  fontFamily="Montserrat, sans-serif"
                                  fontSize="48"
                                  fontWeight="500"
                                >
                                  {sku.codeNumber}
                                </text>
                              </>
                            ) : (
                              <>
                                <path
                                  d={HEX_RHOMBUS_H}
                                  transform="translate(0, 15) scale(0.86)"
                                  fill={bucketMarkColor}
                                />
                                <text
                                  x="54"
                                  y="49"
                                  fill={bucketTextPrimary}
                                  fontFamily="Montserrat, sans-serif"
                                  fontSize="48"
                                  fontWeight="500"
                                >
                                  {sku.codeNumber}
                                </text>
                              </>
                            )}

                            {/* Right-aligned 15 KG weight callout */}
                            <text
                              x="194"
                              y="28"
                              textAnchor="end"
                              fill={bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="17"
                              fontWeight="600"
                            >
                              15 KG
                            </text>
                            <text
                              x="194"
                              y="44"
                              textAnchor="end"
                              fill={bucketTextMuted}
                              fontFamily="JetBrains Mono, monospace"
                              fontSize="7.6"
                              letterSpacing="1"
                            >
                              NETTO
                            </text>
                          </g>
                        ) : (
                          /* In Split Mode: Dark Upper Hero Star + Light Lower Monochrome Series Stamp */
                          <>
                            <g transform="translate(136, 208)">
                              {renderThreeRhombuses(0, 1, 0.34, 20)}
                              <text
                                x="66"
                                y="10"
                                fill={effectiveAccentHex}
                                fontFamily="JetBrains Mono, monospace"
                                fontSize="7.3"
                                fontWeight="600"
                                letterSpacing="1.1"
                              >
                                {mix.modeBadge}
                              </text>
                              <text
                                x="0"
                                y="27"
                                fill={bucketTextMuted}
                                fontFamily="JetBrains Mono, monospace"
                                fontSize="6.8"
                                letterSpacing="1"
                              >
                                {mix.shortFormula}
                              </text>
                            </g>

                            {/* Lower Päevakivi Zone: STRICTLY MONOCHROME DARK INK */}
                            <g transform="translate(136, 276)">
                              {sku.codePrefix === 'roof-m' ? (
                                <>
                                  <path
                                    d={REFINED_ROOF_M_PATH}
                                    transform="translate(0, 8) scale(1.6)"
                                    fill={stoneInk}
                                  />
                                  <text
                                    x="60"
                                    y="44"
                                    fill={stoneInk}
                                    fontFamily="Montserrat, sans-serif"
                                    fontSize="41"
                                    fontWeight="600"
                                    letterSpacing="-1"
                                  >
                                    {sku.codeNumber}
                                  </text>
                                </>
                              ) : sku.codePrefix === 'star' ? (
                                <>
                                  <path
                                    d={OPEN_HEX_STAR_PATH}
                                    transform="translate(0, 4) scale(0.68)"
                                    fill={stoneInk}
                                  />
                                  <text
                                    x="44"
                                    y="40"
                                    fill={stoneInk}
                                    fontFamily="Montserrat, sans-serif"
                                    fontSize="38"
                                    fontWeight="600"
                                  >
                                    {sku.codeNumber}
                                  </text>
                                </>
                              ) : (
                                <>
                                  <path
                                    d={HEX_RHOMBUS_H}
                                    transform="translate(0, 14) scale(0.74)"
                                    fill={stoneInk}
                                  />
                                  <text
                                    x="46"
                                    y="42"
                                    fill={stoneInk}
                                    fontFamily="Montserrat, sans-serif"
                                    fontSize="39"
                                    fontWeight="600"
                                  >
                                    {sku.codeNumber}
                                  </text>
                                </>
                              )}

                              <text
                                x="192"
                                y="26"
                                textAnchor="end"
                                fill={stoneInk}
                                fontFamily="Montserrat, sans-serif"
                                fontSize="16"
                                fontWeight="700"
                              >
                                15 KG
                              </text>
                              <text
                                x="192"
                                y="40"
                                textAnchor="end"
                                fill={stoneMuted}
                                fontFamily="JetBrains Mono, monospace"
                                fontSize="7.2"
                              >
                                {sku.coverage}
                              </text>

                              <text
                                x="0"
                                y="64"
                                fill={stoneInk}
                                fontFamily="Montserrat, sans-serif"
                                fontSize="9.8"
                                fontWeight="600"
                              >
                                {sku.titleEn}
                              </text>
                              <text
                                x="0"
                                y="77"
                                fill={stoneMuted}
                                fontFamily="JetBrains Mono, monospace"
                                fontSize="7.4"
                                letterSpacing="1"
                              >
                                {sku.toneName} · {sku.fraction}
                              </text>
                            </g>
                          </>
                        )}

                        {/* Lower Product Info & Glow Strip (for Obsidian & Mono concepts) */}
                        {!isSplit && (
                          <g transform="translate(136, 294)">
                            <line
                              x1="0"
                              y1="0"
                              x2="194"
                              y2="0"
                              stroke={bucketAccentLine}
                              strokeWidth="1"
                              opacity="0.55"
                            />
                            <text
                              x="0"
                              y="18"
                              fill={bucketTextPrimary}
                              fontFamily="Montserrat, sans-serif"
                              fontSize="10.5"
                              fontWeight="500"
                            >
                              {sku.titleEn}
                            </text>
                            <text
                              x="0"
                              y="32"
                              fill={bucketTextMuted}
                              fontFamily="JetBrains Mono, monospace"
                              fontSize="7.6"
                              letterSpacing="1.2"
                            >
                              {sku.toneName} · {sku.fraction}
                            </text>

                            {/* Bottom Spec + 3-Rhombus Color & Dosage Stamp */}
                            <g transform="translate(0, 42)">
                              {renderThreeRhombuses(0, 1, 0.3, 18)}
                              <text
                                x="58"
                                y="9.5"
                                fill={isMono ? bucketTextPrimary : effectiveAccentHex}
                                fontFamily="JetBrains Mono, monospace"
                                fontSize="6.9"
                                fontWeight="600"
                                letterSpacing="0.8"
                              >
                                {mix.shortFormula}
                              </text>
                            </g>
                          </g>
                        )}
                      </>
                      )
                    ) : (
                      /* ================= BACK FACE OF 15 KG BLACK BUCKET ================= */
                      <g transform="translate(134, 174)">
                        <text
                          x="0"
                          y="10"
                          fill={bucketMarkColor}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="7.8"
                          fontWeight="600"
                          letterSpacing="1.6"
                        >
                          {sku.id} · KASUTUS &amp; TEHNILISED ANDMED
                        </text>

                        {/* 4-Step 60° Rhombus Micro-Guide */}
                        <g transform="translate(0, 22)">
                          {[
                            ['01', 'Sega 2 min'],
                            ['02', sku.step2Short],
                            ['03', 'Päevavalgus'],
                            ['04', '10+ h · 0 W'],
                          ].map(([step, label], idx) => {
                            const col = idx % 2;
                            const row = Math.floor(idx / 2);
                            return (
                              <g
                                key={step}
                                transform={`translate(${col * 98}, ${row * 26})`}
                              >
                                <path
                                  d={HEX_RHOMBUS_H}
                                  transform="translate(0, 2) scale(0.36)"
                                  fill={idx === 3 ? bucketMarkColor : 'none'}
                                  stroke={bucketMarkColor}
                                  strokeWidth="2.5"
                                />
                                <text
                                  x="24"
                                  y="11"
                                  fill={bucketTextPrimary}
                                  fontFamily="JetBrains Mono, monospace"
                                  fontSize="7.8"
                                >
                                  {step} {label}
                                </text>
                              </g>
                            );
                          })}
                        </g>

                        {/* Compact Spec Rows */}
                        <g transform="translate(0, 82)">
                          {[
                            ['Netokaal', '15,0 kg (10,8 L PP)'],
                            ['Fraktsioon', sku.fraction],
                            ['Katvus', sku.coverage],
                            ['Kulu', sku.consumption],
                            ['Temp.', '+5 °C … +25 °C'],
                          ].map(([k, v], i) => (
                            <g key={k} transform={`translate(0, ${i * 15})`}>
                              <text
                                x="0"
                                y="0"
                                fill={bucketTextMuted}
                                fontFamily="JetBrains Mono, monospace"
                                fontSize="7.2"
                              >
                                {k}
                              </text>
                              <text
                                x="192"
                                y="0"
                                textAnchor="end"
                                fill={bucketTextPrimary}
                                fontFamily="JetBrains Mono, monospace"
                                fontSize="7.4"
                              >
                                {v}
                              </text>
                              <line
                                x1="0"
                                y1="4.5"
                                x2="192"
                                y2="4.5"
                                stroke="rgba(255,255,255,0.08)"
                                strokeWidth="0.5"
                              />
                            </g>
                          ))}
                        </g>

                        {/* Mini White Barcode + Manufacturer */}
                        <g transform="translate(0, 154)">
                          <text
                            x="0"
                            y="10"
                            fill={bucketTextPrimary}
                            fontFamily="Montserrat, sans-serif"
                            fontSize="7.4"
                            fontWeight="600"
                            letterSpacing="1.2"
                          >
                            MILLION GLOW OÜ
                          </text>
                          <text
                            x="0"
                            y="21"
                            fill={bucketTextMuted}
                            fontFamily="JetBrains Mono, monospace"
                            fontSize="6.6"
                          >
                            millionglow.com · PP-05
                          </text>

                          <g transform="translate(120, 0)">
                            <rect width="72" height="25" rx="1.5" fill="#FFFFFF" />
                            {[4, 7, 10, 13, 17, 20, 24, 27, 30, 34, 37, 41, 45, 48, 52, 56, 60, 65].map(
                              (bx, idx) => (
                                <rect
                                  key={bx}
                                  x={bx}
                                  y="3"
                                  width={idx % 3 === 0 ? 1.8 : 1}
                                  height="14"
                                  fill="#050505"
                                />
                              )
                            )}
                            <text
                              x="36"
                              y="22.5"
                              textAnchor="middle"
                              fill="#050505"
                              fontFamily="JetBrains Mono, monospace"
                              fontSize="5.6"
                            >
                              {sku.ean}
                            </text>
                          </g>
                        </g>
                      </g>
                    )}

                    {/* Realistic Cylindrical Lighting Falloff Over Entire Wrapped Label */}
                    <rect
                      x="95"
                      y="138"
                      width="270"
                      height="248"
                      fill="url(#label-cyl-shade)"
                    />
                  </g>

                  {/* ================= SNAP-ON MATTE BLACK PP LID ================= */}
                  {/* Lid outer skirt */}
                  <path
                    d="M84 68 Q230 92 376 68 L374 96 Q230 122 86 96 Z"
                    fill="url(#black-pp-lid)"
                  />
                  {/* Lid top ellipse */}
                  <ellipse
                    cx="230"
                    cy="68"
                    rx="146"
                    ry="21"
                    fill="url(#black-pp-lid-top)"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.2"
                  />
                  {/* Recessed inner stacking ring on lid */}
                  <ellipse
                    cx="230"
                    cy="68"
                    rx="131"
                    ry="15.5"
                    fill="none"
                    stroke="rgba(0,0,0,0.65)"
                    strokeWidth="2.2"
                  />
                  <ellipse
                    cx="230"
                    cy="69"
                    rx="129"
                    ry="14.8"
                    fill="none"
                    stroke="rgba(255,255,255,0.09)"
                    strokeWidth="0.9"
                  />
                  {/* Lid lower lip specular highlight */}
                  <path
                    d="M86 95 Q230 121 374 95"
                    fill="none"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="1.1"
                  />
                  {/* Tamper-Evident Seal Tab on Right Lip */}
                  <path
                    d="M352 84 L375 79 L373 102 L351 107 Z"
                    fill="#14181E"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="0.8"
                  />

                  {/* ================= SIDE HANDLE EARS + RESTING BAIL HANDLE ================= */}
                  {/* Left & right molded black PP handle lugs */}
                  <rect
                    x="86"
                    y="102"
                    width="11"
                    height="18"
                    rx="3"
                    fill="#1C2128"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="0.8"
                  />
                  <rect
                    x="363"
                    y="102"
                    width="11"
                    height="18"
                    rx="3"
                    fill="#15191F"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="0.8"
                  />

                  {/* Draped Dark-Steel/Black Handle Resting Neatly Above Label Zone */}
                  <path
                    d="M91 112 C122 144, 338 144, 369 112"
                    fill="none"
                    stroke="#050608"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    opacity="0.55"
                    transform="translate(0, 3)"
                  />
                  <path
                    d="M91 112 C122 144, 338 144, 369 112"
                    fill="none"
                    stroke="#2E353F"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M93 111 C124 142, 336 142, 367 111"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                  {/* Center Ergonomic Black PP Grip Roller */}
                  <rect
                    x="194"
                    y="129.5"
                    width="72"
                    height="10.5"
                    rx="5"
                    fill="#14181E"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="0.9"
                  />
                  <line
                    x1="201"
                    y1="133"
                    x2="259"
                    y2="133"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                  />
                </svg>
              )}
            </div>

            {/* Right 5 cols: 3-Rhombus Color/Dosage Configurator & Industrial Specs */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <div
                  className="font-mono-spec text-[11px]"
                  style={{ color: isDark ? effectiveAccentHex : primaryInk }}
                >
                  MUST 15 KG PP-ÄMBER · {sku.id} · {mix.modeBadge}
                </div>
                <h4 className="text-lg font-light leading-snug" style={{ color: primaryInk }}>
                  {concept === 'stacked-hero' &&
                    'Vertikaalne kangelaslogo + 3 rombi värvi- ja doseerimiskood (3 × 5 g/kg)'}
                  {concept === 'iml-obsidian' &&
                    'IML must-mustal: ämber ja etikett sulanduvad üheks obsidian-monoliidiks'}
                  {concept === 'day-night-band' &&
                    '60° Päev/Öö vöö: ülaosa mustal helendab öö, all Päevakivi vööl puhas mustvalge'}
                  {concept === 'mono-pro' &&
                    'Monokroom Profi: 1–2 värvi siiditrükk otse mustale PP-ämbrile + 3 rombi kood'}
                </h4>
                <p className="text-xs leading-relaxed" style={{ color: mutedInk }}>
                  Iga 60° romb tähistab <strong>5 g helendavat mineraali 1 kg krohvi kohta</strong>. Standarddoos on <strong>15 g/kg</strong> (3 rombi = 1,5%); maksimaalne tugevus on <strong>30 g/kg MAX</strong> (6 rombi = 3,0%).
                </p>
              </div>

              {/* Interactive 6-Rhombus Slot Builder (15 g/kg Standard + up to 30 g/kg MAX) */}
              <div
                className="rounded-lg border p-3.5 space-y-3"
                style={{ backgroundColor: stageAltBg, borderColor: borderTone }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-spec text-[10px]" style={{ color: mutedInk }}>
                    KLÕPSA ROMBIDEL VÕI VALI RETSEPT (1 ROMB = 5 G/KG · MAX 30 G/KG)
                  </span>
                  <span
                    className="font-mono-spec text-[10px] font-semibold"
                    style={{ color: isDark ? effectiveAccentHex : primaryInk }}
                  >
                    {mix.gramsPerKg} g/kg {mix.gramsPerKg >= 30 ? '(MAX)' : mix.gramsPerKg === 15 ? '(Standard)' : ''}
                  </span>
                </div>

                {/* 6 Clickable Rhombus Slots (Row 1: Standard 15 g/kg, Row 2: MAX Boost 20–30 g/kg) */}
                <div className="grid grid-cols-3 gap-2">
                  {([0, 1, 2, 3, 4, 5] as const).map((idx) => {
                    const slot = pigmentSlots[idx];
                    const isEmpty = slot === 'none';
                    const meta = isEmpty ? null : PIGMENT_META[slot];
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => cycleSlot(idx)}
                        className="rounded-md border p-2 flex flex-col items-center gap-1 transition-colors cursor-pointer hover:opacity-90"
                        style={{
                          backgroundColor: isDark ? '#080A0E' : '#FFFFFF',
                          borderColor: meta && isDark ? meta.hex : borderTone,
                          opacity: idx >= 3 && isEmpty ? 0.65 : 1,
                        }}
                      >
                        <svg viewBox="0 0 52 32" className="w-7 h-4" shapeRendering="geometricPrecision">
                          <path
                            d={HEX_RHOMBUS_H}
                            fill={meta ? meta.hex : 'none'}
                            stroke={meta ? 'none' : mutedInk}
                            strokeWidth={meta ? 0 : 2.6}
                          />
                        </svg>
                        <div className="text-[10px] font-mono-spec font-semibold" style={{ color: primaryInk }}>
                          {meta ? meta.label : idx >= 3 ? 'MAX +' : 'Tühi'}
                        </div>
                        <div className="text-[9px] font-mono-spec" style={{ color: mutedInk }}>
                          {meta ? `5 g/kg (${meta.code})` : '0 g/kg'}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Preset Formula Buttons: 15 g/kg Standard + 20–30 g/kg MAX */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {PIGMENT_PRESETS.map((preset) => {
                    const active = preset.slots.every((s, i) => s === pigmentSlots[i]);
                    const previewSlots = preset.slots.slice(3).some((s) => s !== 'none')
                      ? preset.slots
                      : preset.slots.slice(0, 3);
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyPreset(preset.slots)}
                        className="inline-flex items-center gap-1.5 px-2.5 min-h-[30px] rounded-md border text-[11px] font-medium transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active
                            ? isDark
                              ? 'rgba(255,255,255,0.1)'
                              : 'rgba(16,24,32,0.08)'
                            : 'transparent',
                          borderColor: active ? (isDark ? effectiveAccentHex : primaryInk) : borderTone,
                          color: primaryInk,
                        }}
                      >
                        <span className="inline-flex items-center gap-0.5 shrink-0" aria-hidden="true">
                          {previewSlots.map((s, i) => (
                            <svg key={i} viewBox="0 0 52 32" className="w-2.5 h-1.5">
                              <path
                                d={HEX_RHOMBUS_H}
                                fill={s === 'none' ? 'none' : PIGMENT_META[s].hex}
                                stroke={s === 'none' ? mutedInk : 'none'}
                                strokeWidth={s === 'none' ? 4 : 0}
                              />
                            </svg>
                          ))}
                        </span>
                        <span>{preset.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="font-mono-spec text-[10px] pt-1" style={{ color: mutedInk }}>
                  Retsept ämbris: {mix.fullFormula}
                </div>
              </div>

              {/* Production Spec Sheet */}
              <div
                className="rounded-lg border p-4 space-y-2.5"
                style={{ backgroundColor: stageAltBg, borderColor: borderTone }}
              >
                <div className="font-mono-spec text-[10px]" style={{ color: mutedInk }}>
                  TOOTMISSPETSIFIKATSIOON (15 KG ÄMBER)
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                  <div>
                    <dt className="font-mono-spec text-[10px]" style={{ color: mutedInk }}>
                      Korpus &amp; kaas
                    </dt>
                    <dd className="font-medium mt-0.5" style={{ color: primaryInk }}>
                      Must matt PP (RAL 9005)
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-spec text-[10px]" style={{ color: mutedInk }}>
                      Mõõdud / maht
                    </dt>
                    <dd className="font-medium mt-0.5 font-mono-spec" style={{ color: primaryInk }}>
                      Ø 280 × H 265 mm · 10,8 L
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-spec text-[10px]" style={{ color: mutedInk }}>
                      Helendusdoos (15 kg)
                    </dt>
                    <dd className="font-medium mt-0.5 font-mono-spec" style={{ color: primaryInk }}>
                      {mix.gramsPerKg} g/kg ({mix.gramsPerBucket} g)
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-spec text-[10px]" style={{ color: mutedInk }}>
                      360° etikett / kaas
                    </dt>
                    <dd className="font-medium mt-0.5 font-mono-spec" style={{ color: primaryInk }}>
                      760×175 mm · Ø 240 mm
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-spec text-[10px]" style={{ color: mutedInk }}>
                      Katvus (15 kg)
                    </dt>
                    <dd className="font-medium mt-0.5 font-mono-spec" style={{ color: primaryInk }}>
                      {sku.coverage}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-spec text-[10px]" style={{ color: mutedInk }}>
                      Fraktsioon
                    </dt>
                    <dd className="font-medium mt-0.5 font-mono-spec" style={{ color: primaryInk }}>
                      {sku.fraction}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            3-ROMBI VÄRVI- JA DOSEERIMISSÜSTEEMI LEGEND (ALLALAETAV SVG)
           ================================================================= */}
        <div className="mt-6 pt-6 border-t space-y-3" style={{ borderColor: borderTone }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono-spec text-[10px]" style={{ color: mutedInk }}>
                ROMBI VÄRVI- JA DOSEERIMISSÜSTEEM (1 ROMB = 5 G/KG · STANDARD 15 G/KG · MAX 30 G/KG)
              </div>
              <div className="text-xs font-medium mt-0.5" style={{ color: primaryInk }}>
                Ühe pilguga loetav pakendikood: 5 / 10 / 15 g/kg standard (1–3 rombi) kuni 30 g/kg MAX (6 rombi)
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                handleDownload(legendSvgRef.current, 'rhombus-dosage-15g-30g-max-legend', 'svg')
              }
              className="inline-flex items-center gap-1.5 px-3 min-h-[32px] rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
              style={{ borderColor: borderTone, color: primaryInk }}
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Rombi legend SVG</span>
            </button>
          </div>

          <div
            className="rounded-lg border overflow-hidden"
            style={{ borderColor: borderTone }}
          >
            <svg
              ref={legendSvgRef}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 960 124"
              className="w-full h-auto block"
              shapeRendering="geometricPrecision"
              role="img"
              aria-label="Million Glow rombi värvi- ja doseerimissüsteemi legend (15 g/kg standard kuni 30 g/kg MAX)"
            >
              <rect width="960" height="124" fill="#090B0E" />
              {[
                {
                  title: '1 VÄRV · 15 G/KG',
                  sub: '3 × 5 g Lagoon (Standard)',
                  slots: ['cyan', 'cyan', 'cyan'] as PigmentSlot[],
                },
                {
                  title: '1 VÄRV · 10 G/KG',
                  sub: '2 × 5 g + 1 tühi',
                  slots: ['cyan', 'cyan', 'none'] as PigmentSlot[],
                },
                {
                  title: '1 VÄRV · 5 G/KG',
                  sub: '1 × 5 g peen tähetolm',
                  slots: ['cyan', 'none', 'none'] as PigmentSlot[],
                },
                {
                  title: '2 VÄRVI · 15 G/KG',
                  sub: '10 g PSB + 5 g PYG',
                  slots: ['cyan', 'cyan', 'green'] as PigmentSlot[],
                },
                {
                  title: '3-VÄRVI MIX · 15 G',
                  sub: '5 g PYG + 5 g PSB + 5 g PBL',
                  slots: ['green', 'cyan', 'blue'] as PigmentSlot[],
                },
                {
                  title: '1 VÄRV · 30 G MAX',
                  sub: '6 × 5 g Lagoon (3,0%)',
                  slots: ['cyan', 'cyan', 'cyan', 'cyan', 'cyan', 'cyan'] as PigmentSlot[],
                },
                {
                  title: 'MIX · 30 G/KG MAX',
                  sub: '10 g PYG + 10 g PSB + 10 g PBL',
                  slots: ['green', 'cyan', 'blue', 'green', 'cyan', 'blue'] as PigmentSlot[],
                },
              ].map((card, i) => {
                const cx = 14 + i * 134;
                const isSix = card.slots.length > 3;
                return (
                  <g key={card.sub} transform={`translate(${cx}, 14)`}>
                    <rect
                      width="126"
                      height="96"
                      rx="5"
                      fill="#10141A"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="0.9"
                    />
                    <g transform={isSix ? 'translate(14, 24)' : 'translate(26, 22)'}>
                      {card.slots.map((s, idx) => (
                        <path
                          key={idx}
                          d={HEX_RHOMBUS_H}
                          transform={`translate(${idx * (isSix ? 16 : 25)}, 0) scale(${isSix ? 0.28 : 0.45})`}
                          fill={s === 'none' ? 'none' : PIGMENT_META[s].hex}
                          stroke={s === 'none' ? 'rgba(244,244,240,0.45)' : 'none'}
                          strokeWidth={s === 'none' ? 2.4 : 0}
                        />
                      ))}
                    </g>
                    <text
                      x="63"
                      y="62"
                      textAnchor="middle"
                      fill="#F4F4F0"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="8.2"
                      fontWeight="600"
                      letterSpacing="0.8"
                    >
                      {card.title}
                    </text>
                    <text
                      x="63"
                      y="78"
                      textAnchor="middle"
                      fill="#96A0AB"
                      fontFamily="Manrope, sans-serif"
                      fontSize="8.2"
                    >
                      {card.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
