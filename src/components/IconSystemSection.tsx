import React, { useState } from 'react';
import { Check, Copy, Download, Grid3X3, Sparkles } from 'lucide-react';
import {
  downloadMillionGlowIconSprite,
  downloadMillionGlowIconSvg,
  getMillionGlowIconSvgMarkup,
  MILLION_GLOW_ICON_GROUPS,
  MILLION_GLOW_ICONS,
  MillionGlowIcon,
  MillionGlowIconId,
} from './MillionGlowIcons';
import { SurfaceTheme } from './MillionGlowLogos';

interface IconSystemSectionProps {
  theme: SurfaceTheme;
  nightBgHex: string;
  logoInkHex: string;
  activeNightAccent: string;
  activeDayAccent: string;
}

type StrokePreset = 1.15 | 1.3 | 1.65;

const STROKE_PRESETS: { value: StrokePreset; label: string }[] = [
  { value: 1.15, label: '1.15px Peen' },
  { value: 1.3, label: '1.3px Standard' },
  { value: 1.65, label: '1.65px Kompakt' },
];

export const IconSystemSection: React.FC<IconSystemSectionProps> = ({
  theme,
  nightBgHex,
  logoInkHex,
  activeNightAccent,
  activeDayAccent,
}) => {
  const [selectedId, setSelectedId] = useState<MillionGlowIconId>('glow-technology');
  const [strokeWidth, setStrokeWidth] = useState<StrokePreset>(1.3);
  const [accentMode, setAccentMode] = useState<'mono' | 'accent'>('mono');
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isNightSurface = theme === 'night';
  const canvasBg = isNightSurface ? nightBgHex : theme === 'day' ? '#F4F4F0' : '#FFFFFF';
  const primaryStroke = isNightSurface ? '#F2F2EE' : logoInkHex;
  const mutedLabel = isNightSurface ? 'rgba(242, 242, 238, 0.72)' : 'rgba(16, 24, 32, 0.72)';
  const subtleMeta = isNightSurface ? 'rgba(242, 242, 238, 0.45)' : 'rgba(16, 24, 32, 0.48)';
  const hairline = isNightSurface ? 'rgba(255, 255, 255, 0.1)' : 'rgba(16, 24, 32, 0.1)';
  const activeAccentHex =
    accentMode === 'accent'
      ? isNightSurface
        ? activeNightAccent
        : theme === 'day'
        ? activeDayAccent
        : logoInkHex
      : undefined;

  const selectedIcon =
    MILLION_GLOW_ICONS.find((icon) => icon.id === selectedId) ?? MILLION_GLOW_ICONS[0];

  const handleCopySvg = (id: MillionGlowIconId) => {
    const markup = getMillionGlowIconSvgMarkup(id, {
      color: primaryStroke,
      accentColor: activeAccentHex,
      strokeWidth,
      size: 32,
    });
    navigator.clipboard?.writeText(markup);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const handleDownloadSingle = (id: MillionGlowIconId) => {
    downloadMillionGlowIconSvg(id, {
      color: primaryStroke,
      accentColor: activeAccentHex,
      strokeWidth,
      suffix: isNightSurface ? 'night' : 'day',
    });
  };

  const handleDownloadSprite = () => {
    downloadMillionGlowIconSprite({
      color: primaryStroke,
      accentColor: activeAccentHex,
      strokeWidth,
    });
  };

  return (
    <section
      id="bb-icons"
      className="scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 print-break-before"
    >
      {/* Chapter Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
            06. Ikoonisüsteem · 15 vektorikooni
          </p>
          <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white text-balance">
            Arhitektuurne jooneikoonide süsteem
          </h2>
        </div>

        <button
          type="button"
          onClick={handleDownloadSprite}
          className="inline-flex items-center justify-center gap-2 px-4 min-h-[40px] rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] print:hidden self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Laadi alla SVG-komplekt (15)</span>
        </button>
      </div>

      {/* Interactive Controls Bar */}
      <div className="mb-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-3.5 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400 mr-1">
            Joonepaksus:
          </span>
          <div
            className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
            role="group"
            aria-label="Ikoonide joonepaksus"
          >
            {STROKE_PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setStrokeWidth(preset.value)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  strokeWidth === preset.value
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
            role="group"
            aria-label="Ikoonide värvirežiim"
          >
            <button
              type="button"
              onClick={() => setAccentMode('mono')}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                accentMode === 'mono'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              Monokroom
            </button>
            <button
              type="button"
              onClick={() => setAccentMode('accent')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                accentMode === 'accent'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              <span>Helendusaktsent</span>
            </button>
          </div>

          <button
            type="button"
            aria-pressed={showGrid}
            onClick={() => setShowGrid((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
              showGrid
                ? 'border-zinc-900 bg-zinc-900 text-white dark:border-[#38F2FF] dark:bg-[#38F2FF]/15 dark:text-[#38F2FF]'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>32×32 + 60° võrgustik</span>
          </button>
        </div>
      </div>

      {/* Main Specimen Board (Live Night / Day Surface) */}
      <div
        className={`rounded-2xl border overflow-hidden transition-colors mb-8 ${
          isNightSurface ? 'border-zinc-800' : 'border-zinc-300'
        }`}
        style={{ backgroundColor: canvasBg }}
      >
        <div className="p-6 sm:p-10 space-y-10">
          {MILLION_GLOW_ICON_GROUPS.map((group, groupIdx) => {
            const items = MILLION_GLOW_ICONS.filter((icon) => icon.group === group.id);
            const gridColsClass =
              group.id === 'character'
                ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5'
                : group.id === 'core'
                ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
                : 'grid-cols-2 sm:grid-cols-4';

            return (
              <div
                key={group.id}
                className={groupIdx > 0 ? 'pt-9 border-t' : ''}
                style={groupIdx > 0 ? { borderColor: hairline } : undefined}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-7">
                  <div className="flex items-baseline gap-3">
                    <span
                      className="font-mono-spec text-xs"
                      style={{ color: subtleMeta }}
                    >
                      {group.number}
                    </span>
                    <h3
                      className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em]"
                      style={{ color: primaryStroke }}
                    >
                      {group.titleEn}
                    </h3>
                  </div>
                  <p
                    className="text-xs max-w-md"
                    style={{ color: subtleMeta }}
                  >
                    {group.subtitleEt}
                  </p>
                </div>

                <div className={`grid ${gridColsClass} gap-3 sm:gap-4`}>
                  {items.map((icon) => {
                    const isSelected = selectedId === icon.id;
                    return (
                      <button
                        key={icon.id}
                        type="button"
                        onClick={() => setSelectedId(icon.id)}
                        aria-pressed={isSelected}
                        className="group relative rounded-xl px-3 py-6 flex flex-col items-center justify-start gap-4 text-center transition-colors cursor-pointer border"
                        style={{
                          borderColor: isSelected
                            ? isNightSurface
                              ? activeNightAccent
                              : activeDayAccent
                            : 'transparent',
                          backgroundColor: isSelected
                            ? isNightSurface
                              ? 'rgba(255, 255, 255, 0.04)'
                              : 'rgba(16, 24, 32, 0.04)'
                            : 'transparent',
                        }}
                      >
                        <div className="transition-transform duration-200 group-hover:-translate-y-0.5">
                          <MillionGlowIcon
                            name={icon.id}
                            size={40}
                            strokeWidth={strokeWidth}
                            color={primaryStroke}
                            accentColor={activeAccentHex}
                            glowAccent={isNightSurface && accentMode === 'accent'}
                            showGrid={showGrid}
                            gridColor={
                              isNightSurface
                                ? 'rgba(56, 242, 255, 0.25)'
                                : 'rgba(5, 108, 119, 0.25)'
                            }
                          />
                        </div>

                        <div className="space-y-1">
                          <div
                            className="font-mono-spec text-[10px] sm:text-[11px] uppercase tracking-[0.16em] leading-snug"
                            style={{ color: mutedLabel }}
                          >
                            {icon.label}
                          </div>
                          <div
                            className="text-[11px] leading-snug"
                            style={{ color: subtleMeta }}
                          >
                            {icon.labelEt}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Icon Optical Inspector & Export Panel */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden mb-8 print-avoid-break">
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
              {selectedIcon.code}
            </span>
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
              {selectedIcon.label} · {selectedIcon.labelEt}
            </h3>
          </div>

          <div className="flex items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={() => handleCopySvg(selectedIcon.id)}
              className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer"
            >
              {copiedId === selectedIcon.id ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>SVG kopeeritud</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kopeeri SVG</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleDownloadSingle(selectedIcon.id)}
              className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Laadi SVG</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800">
          {/* 4x Construction Grid Magnifier */}
          <div
            className="lg:col-span-5 p-8 flex flex-col items-center justify-center gap-4"
            style={{ backgroundColor: canvasBg }}
          >
            <MillionGlowIcon
              name={selectedIcon.id}
              size={140}
              strokeWidth={strokeWidth}
              color={primaryStroke}
              accentColor={activeAccentHex}
              glowAccent={isNightSurface && accentMode === 'accent'}
              showGrid
              gridColor={
                isNightSurface
                  ? 'rgba(56, 242, 255, 0.3)'
                  : 'rgba(5, 108, 119, 0.28)'
              }
              ariaLabel={`${selectedIcon.label} 32x32 optiline konstruktsioonivõrgustik`}
            />
            <span
              className="font-mono-spec text-[11px]"
              style={{ color: subtleMeta }}
            >
              32 × 32 px · 4 px turvaala · {strokeWidth} px joon · 60° diagonaalid
            </span>
          </div>

          {/* Scale Proof (Night + Day) & Usage Metadata */}
          <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                Kasutusotstarve
              </p>
              <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                {selectedIcon.usageEt}
              </p>
              <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {selectedIcon.usage}
              </p>
            </div>

            {/* Dual Surface Scale Test */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className="rounded-xl p-4 border border-zinc-800 space-y-3"
                style={{ backgroundColor: nightBgHex }}
              >
                <div className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                  Öövaade · {nightBgHex}
                </div>
                <div className="flex items-end justify-between gap-3 pt-1">
                  {[22, 28, 36, 48].map((sz) => (
                    <div key={sz} className="flex flex-col items-center gap-2">
                      <MillionGlowIcon
                        name={selectedIcon.id}
                        size={sz}
                        strokeWidth={strokeWidth}
                        color="#F2F2EE"
                        accentColor={accentMode === 'accent' ? activeNightAccent : undefined}
                        glowAccent={accentMode === 'accent'}
                      />
                      <span className="font-mono-spec text-[10px] text-zinc-500 tabular-nums">
                        {sz}px
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="rounded-xl p-4 border border-zinc-200 space-y-3"
                style={{ backgroundColor: '#F4F4F0' }}
              >
                <div className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                  Päevavaade · #F4F4F0
                </div>
                <div className="flex items-end justify-between gap-3 pt-1">
                  {[22, 28, 36, 48].map((sz) => (
                    <div key={sz} className="flex flex-col items-center gap-2">
                      <MillionGlowIcon
                        name={selectedIcon.id}
                        size={sz}
                        strokeWidth={strokeWidth}
                        color={logoInkHex}
                        accentColor={accentMode === 'accent' ? activeDayAccent : undefined}
                      />
                      <span className="font-mono-spec text-[10px] text-zinc-500 tabular-nums">
                        {sz}px
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Architectural Construction Rules */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            index: '01',
            title: '32 × 32 px ja 60° rütm',
            detail:
              'Kõik ikoonid on joonestatud 32 × 32 optilisele ruudustikule (4 px turvaserv) ja järgivad Million Glow logo 60° kuusnurkset nurgageomeetriat.',
          },
          {
            index: '02',
            title: 'Lukustatud optiline joon (≥ 22 px)',
            detail:
              'Non-scaling-stroke hoiab 1,25–1,35 px joonepaksuse kargena igas mõõdus. Kasuta detailseid brändiikoone vähemalt 22–28 px infoblokkides ja kaartides, mitte 16 px nuppudes.',
          },
          {
            index: '03',
            title: 'Vaikimisi monokroomne',
            detail:
              'Kasuta ikoone eelkõige Kuuvalge (#F2F2EE) või Öösinise (#101820) tooniga. Helendav tsüaan jääb ainult fookusdetailile (täht või kristallituum).',
          },
          {
            index: '04',
            title: 'Ilma raamide ja kapsliteta',
            detail:
              'Ära sulge ikoone värvilistesse ringidesse ega neoonkastidesse — jäta ikooni ümber avar vaba pind, et joon saaks hingata.',
          },
        ].map((rule) => (
          <div
            key={rule.index}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 print-avoid-break"
          >
            <span className="font-mono-spec text-[11px] text-zinc-400 dark:text-zinc-500">
              {rule.index}
            </span>
            <h3 className="mt-1.5 text-sm font-semibold text-zinc-950 dark:text-white">
              {rule.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {rule.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
