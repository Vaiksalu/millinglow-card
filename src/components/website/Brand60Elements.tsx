import React from 'react';
import {
  OPEN_HEX_M_PATH,
  OPEN_HEX_STAR_PATH,
  OPEN_HEX_W_PATH,
} from '../GeometricTypography';

export const HEX_RHOMBUS_H = 'M26 0L52 16L26 32L0 16Z';
export const HEX_RHOMBUS_V = 'M16 0L32 26L16 52L0 26Z';
const HEX_OUTLINE_PATH = 'M26 1L51 16.4V47.6L26 63L1 47.6V16.4L26 1Z';

export type SliderHandleVariant = 'rhombus' | 'star' | 'open-hex';

interface RhombusSliderHandleProps {
  accentColor: string;
  variant?: SliderHandleVariant;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Custom 60° Day/Night comparison split-curtain handle (Module 04 from 60° Elemendid).
 */
export const RhombusSliderHandle: React.FC<RhombusSliderHandleProps> = ({
  accentColor,
  variant = 'rhombus',
  size = 'md',
  className = '',
}) => {
  const dims =
    size === 'sm'
      ? { w: 32, h: 44, star: 32, hexW: 32, hexH: 40 }
      : { w: 40, h: 56, star: 40, hexW: 38, hexH: 46 };

  return (
    <div
      className={`pointer-events-none select-none flex items-center justify-center ${className}`}
      style={{
        filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.68))',
      }}
      aria-hidden="true"
    >
      {variant === 'rhombus' && (
        <svg width={dims.w} height={dims.h} viewBox="0 0 40 56" fill="none">
          <path
            d="M20 2L38 28L20 54L2 28Z"
            fill="#050505"
            stroke={accentColor}
            strokeWidth="2"
          />
          <path
            d="M15 24L11 28L15 32M25 24L29 28L25 32"
            stroke="#F4F4F0"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
        </svg>
      )}
      {variant === 'star' && (
        <svg
          width={dims.star}
          height={dims.star}
          viewBox="0 0 52 64"
          fill="none"
        >
          <path
            d={OPEN_HEX_STAR_PATH}
            fill="#050505"
            stroke={accentColor}
            strokeWidth="2.4"
          />
        </svg>
      )}
      {variant === 'open-hex' && (
        <svg
          width={dims.hexW}
          height={dims.hexH}
          viewBox="0 0 52 64"
          fill="none"
        >
          <path d={HEX_OUTLINE_PATH} fill="#050505" />
          <path d={OPEN_HEX_M_PATH} fill="#F4F4F0" />
          <path d={OPEN_HEX_W_PATH} fill="#F4F4F0" />
          <path d={OPEN_HEX_STAR_PATH} fill={accentColor} />
        </svg>
      )}
    </div>
  );
};

interface RhombusRangeSliderProps {
  id?: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  disabled?: boolean;
  onChange: (value: number) => void;
  accentColor: string;
  trackColor: string;
  thumbFill?: string;
  ariaLabel?: string;
  ariaValueText?: string;
  className?: string;
}

/**
 * Accessible horizontal range slider with a custom 60° mineral rhombus thumb.
 */
export const RhombusRangeSlider: React.FC<RhombusRangeSliderProps> = ({
  id,
  min,
  max,
  step = 1,
  value,
  disabled = false,
  onChange,
  accentColor,
  trackColor,
  thumbFill = '#050505',
  ariaLabel,
  ariaValueText,
  className = '',
}) => {
  const span = Math.max(1, max - min);
  const pct = Math.max(0, Math.min(100, ((value - min) / span) * 100));

  return (
    <div
      className={`relative flex items-center min-h-[44px] w-full select-none ${
        disabled ? 'opacity-45' : ''
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="relative w-full h-[2px] rounded-none"
        style={{ backgroundColor: trackColor }}
      >
        <div
          className="absolute inset-y-0 left-0"
          style={{
            width: `${pct}%`,
            backgroundColor: accentColor,
          }}
        />
        <div
          className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-100"
          style={{ left: `${pct}%` }}
        >
          <svg
            width="16"
            height="24"
            viewBox="0 0 32 52"
            fill="none"
            style={{ filter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.35))' }}
          >
            <path
              d={HEX_RHOMBUS_V}
              fill={thumbFill}
              stroke={accentColor}
              strokeWidth="3.2"
            />
            <path
              d="M16 14L22 26L16 38L10 26Z"
              fill={accentColor}
              fillOpacity="0.35"
            />
          </svg>
        </div>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={ariaLabel}
        aria-valuetext={ariaValueText}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed m-0"
      />
    </div>
  );
};

/* =========================================================================
   MODULE 03: 60° ROMB-ERALDAJAD JA LOETELUPUNKTID
   ========================================================================= */

interface RhombusInlineSepProps {
  color: string;
  size?: 'xs' | 'sm';
  className?: string;
}

/**
 * Horizontal 60° rhombus inline spec separator (Module 03).
 */
export const RhombusInlineSep: React.FC<RhombusInlineSepProps> = ({
  color,
  size = 'sm',
  className = '',
}) => {
  const w = size === 'xs' ? 8 : 10;
  const h = size === 'xs' ? 5 : 6;
  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 52 32"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 align-middle ${className}`}
    >
      <path d={HEX_RHOMBUS_H} fill={color} />
    </svg>
  );
};

interface RhombusBulletIconProps {
  color: string;
  className?: string;
}

/**
 * Vertical 60° rhombus bullet marker for technical & editorial lists (Module 03).
 */
export const RhombusBulletIcon: React.FC<RhombusBulletIconProps> = ({
  color,
  className = '',
}) => (
  <svg
    width="7"
    height="11"
    viewBox="0 0 32 52"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 mt-[4.5px] ${className}`}
  >
    <path d={HEX_RHOMBUS_V} fill={color} />
  </svg>
);

interface RhombusSectionDividerProps {
  lineColor: string;
  accentColor: string;
  maxWidthClass?: string;
  className?: string;
}

/**
 * Clean centered single-rhombus hairline section divider (Module 03: Üksik romb).
 */
export const RhombusSectionDivider: React.FC<RhombusSectionDividerProps> = ({
  lineColor,
  accentColor,
  maxWidthClass = 'max-w-[460px]',
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`w-full flex items-center justify-center ${className}`}
  >
    <div className={`w-full ${maxWidthClass} flex items-center gap-3`}>
      <span className="flex-1 h-px" style={{ backgroundColor: lineColor }} />
      <svg width="20" height="12" viewBox="0 0 52 32" fill="none">
        <path d={HEX_RHOMBUS_H} fill={accentColor} />
      </svg>
      <span className="flex-1 h-px" style={{ backgroundColor: lineColor }} />
    </div>
  </div>
);

/* =========================================================================
   ROMBI VÄRVI- JA DOSEERIMISSÜSTEEM (1 ROMB = 5 G/KG · 15 G/KG · 30 G/KG MAX)
   ========================================================================= */

export type DosageSlot = 'cyan' | 'green' | 'blue' | 'none';
export type DosageColorTone = Exclude<DosageSlot, 'none'>;

export interface RhombusDosagePreset {
  id: string;
  title: string;
  sub: string;
  dosageGrams: 5 | 10 | 15 | 30;
  percentLabel: string;
  slots: DosageSlot[];
  colors: DosageColorTone[];
  usageNote: string;
}

export const DOSAGE_PRESETS: RhombusDosagePreset[] = [
  {
    id: '1-15',
    title: '1 COLOR · 15 G/KG',
    sub: '3 × 5 g Lagoon (Standard)',
    dosageGrams: 15,
    percentLabel: '1.5% standard',
    slots: ['cyan', 'cyan', 'cyan'],
    colors: ['cyan'],
    usageNote:
      'Balanced standard density for facades, entryways, and bathrooms.',
  },
  {
    id: '1-10',
    title: '1 COLOR · 10 G/KG',
    sub: '2 × 5 g + 1 empty',
    dosageGrams: 10,
    percentLabel: '1.0% moderate',
    slots: ['cyan', 'cyan', 'none'],
    colors: ['cyan'],
    usageNote:
      'Calm, understated crystal density for living rooms and interior feature walls.',
  },
  {
    id: '1-5',
    title: '1 COLOR · 5 G/KG',
    sub: '1 × 5 g fine stardust',
    dosageGrams: 5,
    percentLabel: '0.5% fine stardust',
    slots: ['cyan', 'none', 'none'],
    colors: ['cyan'],
    usageNote:
      'Delicate, discreet stardust shimmer for bedrooms and quiet restful interiors.',
  },
  {
    id: '2-15',
    title: '2 COLORS · 15 G/KG',
    sub: '10 g PSB + 5 g PYG',
    dosageGrams: 15,
    percentLabel: '1.5% 2-color blend',
    slots: ['cyan', 'cyan', 'green'],
    colors: ['cyan', 'cyan', 'green'],
    usageNote:
      'Lagoon cyan-blue base enriched with a crisp Meadow green accent.',
  },
  {
    id: '3-15',
    title: '3-COLOR MIX · 15 G',
    sub: '5 g PYG + 5 g PSB + 5 g PBL',
    dosageGrams: 15,
    percentLabel: '1.5% 3-color mix',
    slots: ['green', 'cyan', 'blue'],
    colors: ['green', 'cyan', 'blue'],
    usageNote:
      'All three signature tones in equal parts — a deep, multi-spectral nocturnal starfield.',
  },
  {
    id: '1-30',
    title: '1 COLOR · 30 G MAX',
    sub: '6 × 5 g Lagoon (3.0%)',
    dosageGrams: 30,
    percentLabel: '3.0% MAX',
    slots: ['cyan', 'cyan', 'cyan', 'cyan', 'cyan', 'cyan'],
    colors: ['cyan'],
    usageNote:
      'Maximum 3.0% density for statement walls, sconce light-memory zones, and mirror surrounds.',
  },
  {
    id: 'mix-30',
    title: 'MIX · 30 G/KG MAX',
    sub: '10 g PYG + 10 g PSB + 10 g PBL',
    dosageGrams: 30,
    percentLabel: '3.0% MAX mix',
    slots: ['green', 'cyan', 'blue', 'green', 'cyan', 'blue'],
    colors: ['green', 'cyan', 'blue'],
    usageNote:
      'Highest-density 3-color blend for spas, landscape retaining walls, and flagship facades.',
  },
];

interface RhombusDosageLegendProps {
  isNight: boolean;
  surfaceBg: string;
  cardBg: string;
  borderColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  compact?: boolean;
  className?: string;
  /** Optional controlled selected preset id */
  selectedId?: string | null;
  /** Called whenever a user clicks one of the 7 dosage recipe cards */
  onSelectPreset?: (preset: RhombusDosagePreset) => void;
  /** Helper caption shown next to the heading */
  helperHint?: string;
  /** Optional CTA button inside the selected recipe footer bar */
  actionLabel?: string;
  onAction?: (preset: RhombusDosagePreset) => void;
}

/**
 * Interactive 7-card Rombi värvi- ja doseerimissüsteem (1 romb = 5 g/kg · 15 g/kg standard · 30 g/kg MAX).
 */
export const RhombusDosageLegend: React.FC<RhombusDosageLegendProps> = ({
  isNight,
  surfaceBg,
  cardBg,
  borderColor,
  textColor,
  mutedColor,
  accentColor,
  compact = false,
  className = '',
  selectedId,
  onSelectPreset,
  helperHint,
  actionLabel,
  onAction,
}) => {
  const [internalId, setInternalId] = React.useState<string>('1-15');
  const activeId = selectedId !== undefined ? selectedId : internalId;
  const activePreset =
    DOSAGE_PRESETS.find((p) => p.id === activeId) ?? DOSAGE_PRESETS[0];

  const handleSelect = (preset: RhombusDosagePreset) => {
    setInternalId(preset.id);
    onSelectPreset?.(preset);
  };

  const slotFill: Record<DosageColorTone, string> = isNight
    ? {
        cyan: '#38F2FF',
        green: '#4EF58A',
        blue: '#6C90FF',
      }
    : {
        cyan: '#0086A8',
        green: '#15803D',
        blue: '#2563EB',
      };

  const emptyStroke = isNight
    ? 'rgba(244,244,240,0.42)'
    : 'rgba(16,24,32,0.34)';

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="space-y-1">
          <div
            className="flex flex-wrap items-center gap-2"
            style={{ color: mutedColor }}
          >
            <span className="font-brand-tag text-[10px] tracking-[0.16em]">
              Rhombus Color &amp; Dosage System
            </span>
            <RhombusInlineSep color={accentColor} size="xs" />
            <span className="font-mono-spec text-[10.5px]">1 rhombus = 5 g/kg</span>
            <RhombusInlineSep color={accentColor} size="xs" />
            <span className="font-mono-spec text-[10.5px]">Standard 15 g/kg</span>
            <RhombusInlineSep color={accentColor} size="xs" />
            <span className="font-mono-spec text-[10.5px]">MAX 30 g/kg</span>
          </div>
          {!compact && (
            <p className="text-xs sm:text-sm font-medium" style={{ color: textColor }}>
              {helperHint ||
                'Click a recipe to compare crystal density and color blend (5 / 10 / 15 g/kg up to 30 g/kg MAX)'}
            </p>
          )}
        </div>
      </div>

      <div
        className="rounded-xl border p-3 sm:p-3.5 space-y-3"
        style={{ backgroundColor: surfaceBg, borderColor }}
      >
        <div
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"
          role="radiogroup"
          aria-label="Rhombus dosage and color blend selection"
        >
          {DOSAGE_PRESETS.map((card) => {
            const isSix = card.slots.length > 3;
            const isSelected = activeId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelect(card)}
                className="rounded-lg border px-2.5 py-3.5 flex flex-col items-center justify-between text-center gap-2.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: isSelected
                    ? isNight
                      ? 'rgba(56,242,255,0.09)'
                      : 'rgba(16,24,32,0.05)'
                    : cardBg,
                  borderColor: isSelected ? accentColor : borderColor,
                  boxShadow: isSelected
                    ? isNight
                      ? `0 0 0 1px ${accentColor}, 0 8px 20px -12px ${accentColor}`
                      : `0 0 0 1px ${accentColor}`
                    : 'none',
                }}
              >
                <div className="h-6 flex items-center justify-center">
                  <svg
                    viewBox={isSix ? '0 0 112 18' : '0 0 86 18'}
                    className={isSix ? 'w-[104px] h-4' : 'w-[76px] h-4'}
                    fill="none"
                    aria-hidden="true"
                  >
                    {card.slots.map((slot, idx) => (
                      <path
                        key={idx}
                        d={HEX_RHOMBUS_H}
                        transform={`translate(${
                          idx * (isSix ? 18.5 : 29)
                        }, ${isSix ? 4 : 1.5}) scale(${isSix ? 0.31 : 0.48})`}
                        fill={slot === 'none' ? 'none' : slotFill[slot]}
                        stroke={slot === 'none' ? emptyStroke : 'none'}
                        strokeWidth={slot === 'none' ? 2.6 : 0}
                      />
                    ))}
                  </svg>
                </div>

                <div className="space-y-0.5">
                  <div
                    className="font-mono-spec text-[9.5px] font-semibold tracking-[0.06em] leading-tight"
                    style={{ color: isSelected ? accentColor : textColor }}
                  >
                    {card.title}
                  </div>
                  <div
                    className="text-[10.5px] leading-snug"
                    style={{ color: mutedColor }}
                  >
                    {card.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Preset Readout Strip */}
        <div
          className="rounded-lg border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3"
          style={{
            backgroundColor: cardBg,
            borderColor,
          }}
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs min-w-0">
            <span
              className="font-mono-spec text-[11px] font-semibold uppercase tracking-[0.08em]"
              style={{ color: accentColor }}
            >
              {activePreset.title} ({activePreset.percentLabel})
            </span>
            <RhombusInlineSep color={accentColor} size="xs" />
            <span style={{ color: textColor }}>{activePreset.usageNote}</span>
          </div>

          {actionLabel && onAction && (
            <button
              type="button"
              onClick={() => onAction(activePreset)}
              className="px-3 min-h-[32px] rounded-md text-xs font-semibold border transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
              style={{
                borderColor: accentColor,
                color: isNight ? '#050505' : '#FFFFFF',
                backgroundColor: accentColor,
              }}
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   MODULE 11: 60° ROMBI-INFOGRAAFIKA (HELENDUSAEG, FRAKTSIOONID, PÄEV→ÖÖ TSÜKKEL)
   ========================================================================= */

const AFTERGLOW_STEPS = [
  {
    hours: 1,
    label: '1 h',
    summary: '1 h · Peak initial luminance immediately after lights switch off',
  },
  {
    hours: 2,
    label: '2 h',
    summary: '2 h · Vividly legible crystal grain and charged light-memory zones',
  },
  {
    hours: 3,
    label: '3 h',
    summary: '3 h · Crisp architectural starfield across facades and interior walls',
  },
  {
    hours: 4,
    label: '4 h',
    summary: '4 h · Steady nocturnal glow in full darkness · 0 W power',
  },
  {
    hours: 6,
    label: '6 h',
    summary: '6 h · Calm orientation guide along hallways, stairs, and garden walls',
  },
  {
    hours: 8,
    label: '8 h',
    summary: '8 h · Gentle dark-adapted afterglow visible through the night',
  },
  {
    hours: 10,
    label: '10+ h',
    summary: '10+ h visible afterglow in full darkness · 0 W electricity',
  },
  {
    hours: 12,
    label: '12 h',
    summary: '12 h · Maximum 30 g/kg and strong UV-charged afterglow until dawn',
  },
] as const;

const FRACTION_SPECS = [
  {
    id: 'plaster-1-16' as const,
    size: '1.0–1.6 mm',
    name: 'M9 / M10 Facade Plaster',
    consumption: '~3.5–4.5 kg/m² · 15 kg bucket covers ~3.5–4 m²',
    detail:
      'Natural quartz and granite mosaic plaster for interior and exterior walls, facades, bathrooms, and garden walls.',
  },
  {
    id: 'firefly-4-12' as const,
    size: '4–12 mm',
    name: 'Firefly Stones Aggregate',
    consumption: 'Landscape · 20–30 mm decorative layer',
    detail:
      'Larger-grain photoluminescent natural stone for garden paths, terrace borders, and landscape architecture.',
  },
];

const CYCLE_STAGES = [
  {
    id: 'day' as const,
    code: '01 · DAY',
    label: 'UV / Light',
    description:
      'Daylight, UV rays, or interior LED lighting energizes the photoluminescent crystals embedded within the natural stone in 15–30 minutes.',
  },
  {
    id: 'store' as const,
    code: '02 · STONE',
    label: 'Crystal Charge',
    description:
      'Light energy is safely stored inside the mineral crystal lattice — 100% passive, with zero batteries, cables, or maintenance.',
  },
  {
    id: 'night' as const,
    code: '03 · NIGHT',
    label: '10+ h Glow',
    description:
      'In complete darkness, stored energy releases as a soft afterglow for up to 10+ hours. The infinite cycle lasts 20+ years.',
  },
] as const;

export type FractionSpecId = (typeof FRACTION_SPECS)[number]['id'];

interface RhombusInfographicPanelProps {
  isNight: boolean;
  surfaceBg: string;
  borderColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  glowHours?: number;
  className?: string;
  /** Optional callback when a professional selects a fraction to quote */
  onSelectFractionQuote?: (fractionSummary: string) => void;
}

/**
 * Interactive 60° Rombi-infograafika (Module 11):
 * A) Klikitav järelhelenduse kristall-skaala (1 h -> 12 h)
 * B) Klikitav mineraalfraktsioonide võrdlus (1,0–1,6 mm vs 4–12 mm)
 * C) Klikitav 3-rombiline 60° Päev → Salvestus → Öö tsükkel
 */
export const RhombusInfographicPanel: React.FC<RhombusInfographicPanelProps> = ({
  isNight,
  surfaceBg,
  borderColor,
  textColor,
  mutedColor,
  accentColor,
  glowHours = 10,
  className = '',
  onSelectFractionQuote,
}) => {
  const initialStepIdx =
    glowHours >= 12 ? 7 : glowHours >= 10 ? 6 : glowHours >= 8 ? 5 : 4;
  const [selectedStepIdx, setSelectedStepIdx] = React.useState<number>(initialStepIdx);
  const [selectedFractionId, setSelectedFractionId] =
    React.useState<FractionSpecId>('plaster-1-16');
  const [selectedStageId, setSelectedStageId] = React.useState<
    'day' | 'store' | 'night'
  >('night');

  const activeColor = isNight ? accentColor : textColor;
  const activeStep = AFTERGLOW_STEPS[selectedStepIdx] ?? AFTERGLOW_STEPS[6];
  const activeFraction =
    FRACTION_SPECS.find((f) => f.id === selectedFractionId) ?? FRACTION_SPECS[0];
  const activeStage =
    CYCLE_STAGES.find((s) => s.id === selectedStageId) ?? CYCLE_STAGES[2];

  const cardInnerBg = isNight ? 'rgba(255,255,255,0.03)' : 'rgba(16,24,32,0.03)';

  return (
    <div
      className={`rounded-xl border p-5 sm:p-8 ${className}`}
      style={{ backgroundColor: surfaceBg, borderColor }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: A · Järelhelenduse skaala + B · Mineraalfraktsioonide võrdlus */}
        <div
          className="lg:col-span-6 space-y-7 lg:pr-8 lg:border-r"
          style={{ borderColor }}
        >
          {/* A · Klikitav järelhelenduse skaala */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="font-brand-tag text-[10px] tracking-[0.16em]"
                style={{ color: mutedColor }}
              >
                A · Afterglow Scale ({activeStep.label})
              </div>
              <div className="inline-flex items-center gap-1">
                {([4, 5, 6, 7] as const).map((idx) => {
                  const st = AFTERGLOW_STEPS[idx];
                  const active = selectedStepIdx === idx;
                  return (
                    <button
                      key={st.label}
                      type="button"
                      onClick={() => setSelectedStepIdx(idx)}
                      className="px-2 py-0.5 rounded font-mono-spec text-[10px] border transition-colors cursor-pointer"
                      style={{
                        borderColor: active ? activeColor : borderColor,
                        backgroundColor: active
                          ? isNight
                            ? 'rgba(56,242,255,0.14)'
                            : 'rgba(16,24,32,0.08)'
                          : 'transparent',
                        color: active ? activeColor : mutedColor,
                      }}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="flex items-center gap-1.5 sm:gap-2"
              role="radiogroup"
              aria-label="Select afterglow hour"
            >
              {AFTERGLOW_STEPS.map((step, idx) => {
                const filled = idx <= selectedStepIdx;
                const isCurrent = idx === selectedStepIdx;
                const fade = filled ? Math.max(0.36, 1 - idx * 0.08) : 0.28;
                return (
                  <button
                    key={step.label}
                    type="button"
                    role="radio"
                    aria-checked={isCurrent}
                    aria-label={step.summary}
                    onClick={() => setSelectedStepIdx(idx)}
                    className="group flex flex-col items-center gap-1.5 cursor-pointer focus-visible:outline-none"
                  >
                    <svg
                      width="30"
                      height="46"
                      viewBox="0 0 32 52"
                      className="w-7 h-11 sm:w-8 sm:h-12 transition-transform group-hover:scale-110"
                      shapeRendering="geometricPrecision"
                      aria-hidden="true"
                    >
                      <path
                        d={HEX_RHOMBUS_V}
                        fill={filled ? activeColor : 'none'}
                        stroke={isCurrent ? textColor : filled ? activeColor : mutedColor}
                        strokeWidth={isCurrent ? '2.6' : '1.8'}
                        opacity={isCurrent ? 1 : fade}
                      />
                    </svg>
                    <span
                      className="font-mono-spec text-[9px] tabular-nums"
                      style={{
                        color: isCurrent ? activeColor : mutedColor,
                        fontWeight: isCurrent ? 700 : 400,
                      }}
                    >
                      {step.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm font-medium"
              style={{
                backgroundColor: cardInnerBg,
                borderColor,
                color: textColor,
              }}
            >
              {activeStep.summary}
            </div>
          </div>

          {/* B · Klikitav mineraalfraktsioonide võrdlus */}
          <div className="space-y-3 pt-1">
            <div
              className="font-brand-tag text-[10px] tracking-[0.16em]"
              style={{ color: mutedColor }}
            >
              B · Mineral Fraction Comparison
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FRACTION_SPECS.map((frac) => {
                const isSelected = frac.id === selectedFractionId;
                return (
                  <button
                    key={frac.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedFractionId(frac.id)}
                    className="rounded-lg border p-3 flex items-center gap-3 text-left transition-all cursor-pointer"
                    style={{
                      backgroundColor: isSelected
                        ? isNight
                          ? 'rgba(56,242,255,0.08)'
                          : 'rgba(16,24,32,0.05)'
                        : cardInnerBg,
                      borderColor: isSelected ? activeColor : borderColor,
                    }}
                  >
                    {frac.id === 'plaster-1-16' ? (
                      <svg
                        width="44"
                        height="28"
                        viewBox="0 0 46 28"
                        fill="none"
                        className="shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(0, 9) scale(0.32)"
                          fill={activeColor}
                        />
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(22, 7) scale(0.42)"
                          fill={activeColor}
                        />
                      </svg>
                    ) : (
                      <svg
                        width="46"
                        height="30"
                        viewBox="0 0 48 32"
                        fill="none"
                        className="shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(2, 2) scale(0.84)"
                          fill="none"
                          stroke={activeColor}
                          strokeWidth="2.2"
                        />
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(13.5, 9) scale(0.4)"
                          fill={activeColor}
                        />
                      </svg>
                    )}
                    <div className="min-w-0">
                      <div
                        className="font-mono-spec text-xs font-semibold"
                        style={{ color: isSelected ? activeColor : textColor }}
                      >
                        {frac.size}
                      </div>
                      <div className="text-[11px]" style={{ color: mutedColor }}>
                        {frac.name}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              className="rounded-lg border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs"
              style={{ backgroundColor: cardInnerBg, borderColor }}
            >
              <div className="space-y-0.5 min-w-0 flex-1">
                <div className="font-mono-spec text-[10.5px] font-semibold" style={{ color: activeColor }}>
                  {activeFraction.size} · {activeFraction.consumption}
                </div>
                <p className="leading-relaxed" style={{ color: mutedColor }}>
                  {activeFraction.detail}
                </p>
              </div>
              {onSelectFractionQuote && (
                <button
                  type="button"
                  onClick={() =>
                    onSelectFractionQuote(
                      `${activeFraction.name} (${activeFraction.size}) · ${activeStep.label} afterglow`
                    )
                  }
                  className="px-3 min-h-[32px] rounded-md text-[11px] font-semibold border transition-opacity hover:opacity-85 cursor-pointer whitespace-nowrap shrink-0"
                  style={{ borderColor: activeColor, color: activeColor }}
                >
                  Add to Inquiry
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: C · Clickable 60° Day -> Storage -> Night Cycle */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div
              className="font-brand-tag text-[10px] tracking-[0.16em]"
              style={{ color: mutedColor }}
            >
              C · 60° Day → Storage → Night Cycle
            </div>
            <span className="font-mono-spec text-[10px]" style={{ color: mutedColor }}>
              Click a stage
            </span>
          </div>

          <svg
            viewBox="0 0 400 148"
            className="w-full h-auto block"
            shapeRendering="geometricPrecision"
            role="group"
            aria-label="60-degree day, crystal charge, and night afterglow — infinite natural cycle 20+ years"
          >
            {/* 01 · DAY */}
            <g
              transform="translate(4, 14)"
              role="button"
              tabIndex={0}
              aria-pressed={selectedStageId === 'day'}
              onClick={() => setSelectedStageId('day')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedStageId('day');
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <path
                d="M54 0L108 33L54 66L0 33Z"
                fill={selectedStageId === 'day' ? activeColor : 'transparent'}
                stroke={selectedStageId === 'day' ? activeColor : textColor}
                strokeWidth={selectedStageId === 'day' ? '2' : '1.4'}
              />
              <text
                x="54"
                y="31"
                textAnchor="middle"
                fill={
                  selectedStageId === 'day'
                    ? isNight
                      ? '#050505'
                      : '#FFFFFF'
                    : mutedColor
                }
                fontFamily="IBM Plex Mono, monospace"
                fontSize="9"
                fontWeight={selectedStageId === 'day' ? '700' : '400'}
              >
                01 · DAY
              </text>
              <text
                x="54"
                y="46"
                textAnchor="middle"
                fill={
                  selectedStageId === 'day'
                    ? isNight
                      ? '#050505'
                      : '#FFFFFF'
                    : textColor
                }
                fontFamily="Manrope, sans-serif"
                fontSize="11"
                fontWeight={selectedStageId === 'day' ? '700' : '600'}
              >
                UV / Light
              </text>
            </g>

            {/* Connector 1 */}
            <line
              x1="118"
              y1="47"
              x2="140"
              y2="47"
              stroke={activeColor}
              strokeWidth="1.3"
            />

            {/* 02 · STONE */}
            <g
              transform="translate(146, 14)"
              role="button"
              tabIndex={0}
              aria-pressed={selectedStageId === 'store'}
              onClick={() => setSelectedStageId('store')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedStageId('store');
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <path
                d="M54 0L108 33L54 66L0 33Z"
                fill={activeColor}
                opacity={selectedStageId === 'store' ? 1 : isNight ? 0.14 : 0.08}
              />
              <path
                d="M54 0L108 33L54 66L0 33Z"
                fill="none"
                stroke={activeColor}
                strokeWidth={selectedStageId === 'store' ? '2' : '1.6'}
              />
              <text
                x="54"
                y="31"
                textAnchor="middle"
                fill={
                  selectedStageId === 'store'
                    ? isNight
                      ? '#050505'
                      : '#FFFFFF'
                    : activeColor
                }
                fontFamily="IBM Plex Mono, monospace"
                fontSize="9"
                fontWeight={selectedStageId === 'store' ? '700' : '400'}
              >
                02 · STONE
              </text>
              <text
                x="54"
                y="46"
                textAnchor="middle"
                fill={
                  selectedStageId === 'store'
                    ? isNight
                      ? '#050505'
                      : '#FFFFFF'
                    : textColor
                }
                fontFamily="Manrope, sans-serif"
                fontSize="11"
                fontWeight={selectedStageId === 'store' ? '700' : '600'}
              >
                Crystal Charge
              </text>
            </g>

            {/* Connector 2 */}
            <line
              x1="260"
              y1="47"
              x2="282"
              y2="47"
              stroke={activeColor}
              strokeWidth="1.3"
            />

            {/* 03 · NIGHT */}
            <g
              transform="translate(288, 14)"
              role="button"
              tabIndex={0}
              aria-pressed={selectedStageId === 'night'}
              onClick={() => setSelectedStageId('night')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedStageId('night');
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <path
                d="M54 0L108 33L54 66L0 33Z"
                fill={selectedStageId === 'night' ? activeColor : 'transparent'}
                stroke={activeColor}
                strokeWidth={selectedStageId === 'night' ? '2' : '1.6'}
              />
              <text
                x="54"
                y="31"
                textAnchor="middle"
                fill={
                  selectedStageId === 'night'
                    ? isNight
                      ? '#050505'
                      : '#FFFFFF'
                    : activeColor
                }
                fontFamily="IBM Plex Mono, monospace"
                fontSize="9"
                fontWeight="700"
              >
                03 · NIGHT
              </text>
              <text
                x="54"
                y="46"
                textAnchor="middle"
                fill={
                  selectedStageId === 'night'
                    ? isNight
                      ? '#050505'
                      : '#FFFFFF'
                    : textColor
                }
                fontFamily="Manrope, sans-serif"
                fontSize="11"
                fontWeight="700"
              >
                {activeStep.label} Glow
              </text>
            </g>

            {/* Dashed return loop */}
            <path
              d="M342 92 V116 H58 V92"
              fill="none"
              stroke={borderColor}
              strokeWidth="1.1"
              strokeDasharray="3 4"
            />
            <text
              x="200"
              y="134"
              textAnchor="middle"
              fill={mutedColor}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="9.5"
              letterSpacing="1.6"
            >
              INFINITE NATURAL CYCLE · 20+ YEARS
            </text>
          </svg>

          {/* Active Stage Physics Explanation */}
          <div
            className="rounded-lg border px-4 py-3 space-y-1"
            style={{ backgroundColor: cardInnerBg, borderColor }}
          >
            <div className="flex items-center gap-2">
              <span
                className="font-mono-spec text-[10.5px] font-semibold tracking-[0.1em]"
                style={{ color: activeColor }}
              >
                {activeStage.code}
              </span>
              <RhombusInlineSep color={activeColor} size="xs" />
              <span className="text-xs font-semibold" style={{ color: textColor }}>
                {activeStage.label}
              </span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: mutedColor }}>
              {activeStage.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
