import React, { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import {
  MWStarSwatchIcon,
  OPEN_HEX_M_PATH,
  OPEN_HEX_STAR_PATH,
  OPEN_HEX_W_PATH,
  REFINED_CRADLE_W_PATH,
  REFINED_ROOF_M_PATH,
} from './GeometricTypography';
import {
  downloadPngFromSvg,
  downloadSvgElement,
  getGlowHex,
  GLOW_ACCENTS,
  GlowAccent,
  LogoInkTone,
  MillionGlowLogoSvg,
  SurfaceTheme,
} from './MillionGlowLogos';
import { ResilientImage } from './MockupShowcase';
import { BlackBucket15kgDesigner } from './BlackBucket15kgDesigner';
import { RhombusPackagingGraphicsExtra } from './RhombusPackagingGraphicsExtra';
import { RhombusSeriesAndSolutionsExtra } from './RhombusSeriesAndSolutionsExtra';

type SurfaceOption = 'obsidian' | 'midnight' | 'stone' | 'white';
type CategoryFilter = 'all' | 'letters' | 'submarks' | 'graphics' | 'packaging';
type SeriesCodeId = 'M7' | 'M9' | 'M10' | 'M12' | 'FS' | 'P1' | 'S1' | 'G2' | 'MW';
type DividerStyleId = 'single' | 'trio' | 'horizon' | 'chevron';
type SliderHandleId = 'rhombus' | 'star' | 'open-hex';
type PatternStyleId = 'grains' | 'isometric' | 'constellation';
type SupergraphicStyleId = 'hairline' | 'tonal' | 'corner';

// Exact 60° rhombus geometry derived directly from the 52x64 Open Hex logo slope (dx=26, dy=16)
const HEX_RHOMBUS_H = 'M26 0L52 16L26 32L0 16Z';
const HEX_RHOMBUS_V = 'M16 0L32 26L16 52L0 26Z';
const HEX_OUTLINE_PATH = 'M26 1L51 16.4V47.6L26 63L1 47.6V16.4L26 1Z';

const SERIES_SPECS: Record<
  SeriesCodeId,
  {
    code: SeriesCodeId;
    name: string;
    grain: string;
    toneNote: string;
    surfaceType: string;
  }
> = {
  M7: {
    code: 'M7',
    name: 'Sisekivi · Micro-Fine Interior',
    grain: '0,5–1,0 mm peen mineraal',
    toneNote: 'Sile interjööri faktuur · peen tähevalgus',
    surfaceType: 'Eluruumid, spaad & galeriiseinad',
  },
  M9: {
    code: 'M9',
    name: 'Hele mineraalkrohv · Biały 2',
    grain: '1,0–1,6 mm kvarts & graniit',
    toneNote: 'Päeval hele kivi · Öösel tähepunktid',
    surfaceType: 'Fassaad & sisearhitektuur',
  },
  M10: {
    code: 'M10',
    name: 'Tume mineraalkrohv · Czarny 0',
    grain: '1,0–1,6 mm basalt & graniit',
    toneNote: 'Maksimaalne öökontrast · 0 W',
    surfaceType: 'Sokkel, fassaad & avalik ruum',
  },
  M12: {
    code: 'M12',
    name: 'Sokli- ja terrassikrohv · Heavy Granite',
    grain: '1,6–2,5 mm jäme graniit',
    toneNote: 'Löögikindel fassaadisokkel · 10+ h',
    surfaceType: 'Soklid, tugimüürid & rannikufassaad',
  },
  FS: {
    code: 'FS',
    name: 'Firefly Stones · Dekoratiivkivi',
    grain: '4–12 mm käsitsi valitud mineraal',
    toneNote: 'Looduslik laadimine · 10+ h helendus',
    surfaceType: 'Aiad, rajad & veesilmad',
  },
  P1: {
    code: 'P1',
    name: 'Kvartskrunt · Mineral Adhesion Primer',
    grain: '0,1–0,3 mm kvartsliivaga krunt',
    toneNote: 'Toonitud aluspind M7–M12 süsteemile',
    surfaceType: 'Aluspinna ettevalmistus (45–55 m²)',
  },
  S1: {
    code: 'S1',
    name: 'Kaitsekiht · Hydro-UV Mineral Shield',
    grain: 'Hingav hüdrofoobne nanokaitse',
    toneNote: 'Vihma-, soola- ja UV-kaitse',
    surfaceType: 'Välis- ja sisepindade järelkaitse',
  },
  G2: {
    code: 'G2',
    name: 'Tähevuuk · Luminous Stone Grout',
    grain: '0,2–0,6 mm epoksü-mineraalvuuk',
    toneNote: 'Helendav kivivuuk terrassil & basseinis',
    surfaceType: 'Sillutis, plaadid & märjad alad',
  },
  MW: {
    code: 'MW',
    name: 'Material + World · Signatuur',
    grain: '60° peegelsümmeetria',
    toneNote: 'Reljeefpitser & näidiskaust',
    surfaceType: 'Arhitekti komplekt & trükis',
  },
};

const PATTERN_GRAINS = [
  { x: 24, y: 22, s: 0.22, accent: true, o: 0.9 },
  { x: 96, y: 18, s: 0.14, accent: false, o: 0.65 },
  { x: 164, y: 42, s: 0.18, accent: false, o: 0.55 },
  { x: 58, y: 74, s: 0.16, accent: false, o: 0.7 },
  { x: 132, y: 88, s: 0.25, accent: true, o: 0.95 },
  { x: 196, y: 108, s: 0.14, accent: false, o: 0.6 },
  { x: 28, y: 136, s: 0.18, accent: false, o: 0.5 },
  { x: 88, y: 152, s: 0.2, accent: true, o: 0.85 },
  { x: 172, y: 168, s: 0.15, accent: false, o: 0.65 },
  { x: 224, y: 38, s: 0.17, accent: true, o: 0.8 },
  { x: 248, y: 142, s: 0.22, accent: false, o: 0.55 },
  { x: 144, y: 192, s: 0.13, accent: false, o: 0.5 },
];

export interface RhombusElementsLabProps {
  glowAccent: GlowAccent;
  onChangeGlowAccent: (accent: GlowAccent) => void;
  logoInk: LogoInkTone;
  embedded?: boolean;
}

export const RhombusElementsLab: React.FC<RhombusElementsLabProps> = ({
  glowAccent,
  onChangeGlowAccent,
  logoInk,
  embedded = false,
}) => {
  const [surface, setSurface] = useState<SurfaceOption>('obsidian');
  const [category, setCategory] = useState<CategoryFilter>('all');

  // Module-specific interactive test states
  const [seriesCode, setSeriesCode] = useState<SeriesCodeId>('M10');
  const [activeSubmark, setActiveSubmark] = useState<
    'open-hex' | 'star' | 'rhombus' | 'seal'
  >('star');
  const [dividerStyle, setDividerStyle] = useState<DividerStyleId>('single');
  const [sliderPos, setSliderPos] = useState<number>(52);
  const [sliderHandle, setSliderHandle] = useState<SliderHandleId>('rhombus');
  const [patternStyle, setPatternStyle] = useState<PatternStyleId>('grains');
  const [patternOpacity, setPatternOpacity] = useState<number>(14);
  const [patternDensity, setPatternDensity] = useState<'sparse' | 'medium' | 'dense'>('medium');
  const [superStyle, setSuperStyle] = useState<SupergraphicStyleId>('hairline');
  const [bagTone, setBagTone] = useState<'night' | 'day'>('night');

  // Refs for downloadable SVG / PNG exports
  const seriesSvgRef = useRef<SVGSVGElement | null>(null);
  const submarkSvgRefs = useRef<Record<string, SVGSVGElement | null>>({});
  const dividerSvgRef = useRef<SVGSVGElement | null>(null);
  const patternSvgRef = useRef<SVGSVGElement | null>(null);
  const supergraphicSvgRef = useRef<SVGSVGElement | null>(null);

  const isDark = surface === 'obsidian' || surface === 'midnight';
  const stageBg =
    surface === 'obsidian'
      ? '#050505'
      : surface === 'midnight'
      ? '#101820'
      : surface === 'stone'
      ? '#F4F4F0'
      : '#FFFFFF';

  const stageAltBg =
    surface === 'obsidian'
      ? '#0B0E12'
      : surface === 'midnight'
      ? '#15202B'
      : surface === 'stone'
      ? '#EAEAE4'
      : '#F5F5F2';

  const lightInk = logoInk === 'midnight' ? '#101820' : '#050505';
  const primaryInk = isDark ? '#F4F4F0' : lightInk;
  const mutedInk = isDark ? '#9BA3AE' : '#525860';
  const borderTone = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(16,24,32,0.14)';

  // Brand rule: dark surfaces use luminous phosphor accent; light surfaces stay strictly monochrome dark ink
  const nightAccentHex = getGlowHex(glowAccent, 'night');
  const activeMarkColor = isDark ? nightAccentHex : lightInk;
  const logoTheme: SurfaceTheme = isDark ? 'night' : 'day';

  const patternTileSize =
    patternDensity === 'sparse' ? 280 : patternDensity === 'medium' ? 210 : 150;
  const patternAlpha = patternOpacity / 100;

  const showCategory = (itemCategory: Exclude<CategoryFilter, 'all'>) =>
    category === 'all' || category === itemCategory;

  const handleDownload = (
    svgEl: SVGSVGElement | null,
    name: string,
    format: 'svg' | 'png'
  ) => {
    if (!svgEl) return;
    const filename = `million-glow-60deg-${name}-${surface}-${glowAccent}`;
    if (format === 'svg') {
      downloadSvgElement(svgEl, filename);
    } else {
      downloadPngFromSvg(svgEl, filename, stageBg);
    }
  };

  const activeSeries = SERIES_SPECS[seriesCode];

  return (
    <section
      id="bb-elements"
      className={
        embedded
          ? 'scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80'
          : 'py-8 lg:py-12'
      }
    >
      {/* Header & Global Live Controls */}
      <div className="mb-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
              {embedded ? '07. 60° Rombid ja brändielemendid' : '60° Geomeetria katsetuslabor'}
            </p>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-light text-zinc-950 dark:text-white text-balance">
              Kuidas logo 60° rombid ja täht töötavad tähtede, alammärkide ja graafiliste elementidena
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Kõik allolevad näited põhinevad täpselt sama 60° Open Hex logo kaldenurgal. Katseta taustatoone, lülita variante, lohista päeva/öö liugurit ja laadi valmis SVG-d kohe alla.
            </p>
          </div>

          <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono-spec shrink-0">
            Öö: helendav aktsent · Päev: puhas monokroom
          </div>
        </div>

        {/* Interactive Toolbar: Surface + Glow Tone + Category Filter */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* Category Filter */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
            role="tablist"
            aria-label="Filtreeri 60° elementide kategooriat"
          >
            {(
              [
                { id: 'all', label: 'Kõik (19)' },
                { id: 'letters', label: 'Tähed & Koodid' },
                { id: 'submarks', label: 'Lisalogod' },
                { id: 'graphics', label: 'Graafilised elemendid (9)' },
                { id: 'packaging', label: 'Pakend & UI (8)' },
              ] as const
            ).map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`px-3 min-h-[34px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Surface Switch */}
            <div
              className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900"
              role="group"
              aria-label="Katsetuse taustapind"
            >
              {(
                [
                  { id: 'obsidian', label: 'Obsidian' },
                  { id: 'midnight', label: 'Midnight' },
                  { id: 'stone', label: 'Päevakivi' },
                  { id: 'white', label: 'Valge' },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSurface(s.id)}
                  className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    surface === s.id
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Night Accent Tone Switch */}
            <div
              className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900"
              role="group"
              aria-label="Öine helendustoon"
            >
              {GLOW_ACCENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeGlowAccent(item.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    glowAccent === item.id
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  <MWStarSwatchIcon
                    glowColor={item.nightHex}
                    active={glowAccent === item.id}
                    size={14}
                  />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          8 INTERACTIVE EXPERIMENT MODULES
         ===================================================================== */}
      <div className="space-y-8">
        {/* -------------------------------------------------------------------
            00. 15 KG MUST KROHVIÄMBER (3D EEST/TAGANT + KAAS + 360° TRÜKILAOTUS)
           ------------------------------------------------------------------- */}
        {showCategory('packaging') && (
          <BlackBucket15kgDesigner
            isDark={isDark}
            stageBg={stageBg}
            stageAltBg={stageAltBg}
            primaryInk={primaryInk}
            mutedInk={mutedInk}
            borderTone={borderTone}
            nightAccentHex={nightAccentHex}
            glowAccent={glowAccent}
            onChangeGlowAccent={onChangeGlowAccent}
            handleDownload={handleDownload}
          />
        )}

        {/* -------------------------------------------------------------------
            01. TÄHED & TOOTESARJADE KOODID (M9, M10, FS, MW)
           ------------------------------------------------------------------- */}
        {showCategory('letters') && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                  01 · Tähed &amp; tootekoodid
                </p>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                  Katus-M seeriakoodid ja 60° romb-märgid (M7 · M9 · M10 · M12 · FS · P1 · S1 · G2 · MW)
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex flex-wrap items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  {(['M7', 'M9', 'M10', 'M12', 'FS', 'P1', 'S1', 'G2', 'MW'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setSeriesCode(code)}
                      className={`px-2.5 min-h-[32px] rounded-md text-xs font-mono-spec font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        seriesCode === code
                          ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleDownload(seriesSvgRef.current, `series-${seriesCode}`, 'svg')
                  }
                  className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>SVG</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleDownload(seriesSvgRef.current, `series-${seriesCode}`, 'png')
                  }
                  className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>PNG</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Live SVG Preview */}
              <div
                className="lg:col-span-7 p-8 sm:p-10 flex items-center justify-center transition-colors border-b lg:border-b-0 lg:border-r"
                style={{ backgroundColor: stageBg, borderColor: borderTone }}
              >
                <svg
                  ref={seriesSvgRef}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 360 150"
                  className="w-full max-w-[380px] h-auto"
                  shapeRendering="geometricPrecision"
                  role="img"
                  aria-label={`Million Glow seeriakood ${seriesCode}`}
                >
                  {/* Variant A (Left): 60° Rhombus Frame Emblem */}
                  <g transform="translate(22, 18)">
                    <path
                      d={HEX_OUTLINE_PATH}
                      transform="scale(1.78)"
                      fill="none"
                      stroke={activeMarkColor}
                      strokeWidth="1.35"
                    />
                    <path
                      d={HEX_RHOMBUS_H}
                      transform="translate(26.5, 16) scale(0.76)"
                      fill={activeMarkColor}
                      opacity={isDark ? 0.16 : 0.08}
                    />
                    <text
                      x="46.3"
                      y="65"
                      textAnchor="middle"
                      fill={primaryInk}
                      fontFamily="Montserrat, sans-serif"
                      fontSize="24"
                      fontWeight="600"
                      letterSpacing="2"
                    >
                      {seriesCode}
                    </text>
                    <path
                      d={HEX_RHOMBUS_H}
                      transform="translate(36.3, 82) scale(0.38)"
                      fill={activeMarkColor}
                    />
                  </g>

                  {/* Hairline separator */}
                  <line
                    x1="152"
                    y1="26"
                    x2="152"
                    y2="124"
                    stroke={borderTone}
                    strokeWidth="1"
                  />

                  {/* Variant B (Right): Architectural Roof-M / Cradle-W / Rhombus Display Stamp */}
                  <g transform="translate(182, 34)">
                    {seriesCode === 'M7' ||
                    seriesCode === 'M9' ||
                    seriesCode === 'M10' ||
                    seriesCode === 'M12' ? (
                      <>
                        <path
                          d={REFINED_ROOF_M_PATH}
                          transform="translate(0, 14) scale(1.9)"
                          fill={activeMarkColor}
                        />
                        <text
                          x={seriesCode.length > 2 ? '72' : '78'}
                          y="58"
                          fill={primaryInk}
                          fontFamily="Montserrat, sans-serif"
                          fontSize="44"
                          fontWeight="500"
                          letterSpacing="-1"
                        >
                          {seriesCode.slice(1)}
                        </text>
                      </>
                    ) : seriesCode === 'MW' ? (
                      <>
                        <path
                          d={REFINED_ROOF_M_PATH}
                          transform="translate(0, 16) scale(1.95)"
                          fill={activeMarkColor}
                        />
                        <path
                          d={REFINED_CRADLE_W_PATH}
                          transform="translate(80, 16) scale(1.95)"
                          fill={primaryInk}
                        />
                      </>
                    ) : seriesCode === 'FS' ? (
                      <>
                        <path
                          d={OPEN_HEX_STAR_PATH}
                          transform="translate(0, 10) scale(0.86)"
                          fill={activeMarkColor}
                        />
                        <text
                          x="58"
                          y="56"
                          fill={primaryInk}
                          fontFamily="Montserrat, sans-serif"
                          fontSize="42"
                          fontWeight="500"
                          letterSpacing="2"
                        >
                          FS
                        </text>
                      </>
                    ) : seriesCode === 'S1' ? (
                      <>
                        <path
                          d={HEX_OUTLINE_PATH}
                          transform="translate(0, 10) scale(0.82)"
                          fill="none"
                          stroke={activeMarkColor}
                          strokeWidth="3.2"
                        />
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(8, 28) scale(0.48)"
                          fill={activeMarkColor}
                        />
                        <text
                          x="56"
                          y="56"
                          fill={primaryInk}
                          fontFamily="Montserrat, sans-serif"
                          fontSize="42"
                          fontWeight="500"
                        >
                          S1
                        </text>
                      </>
                    ) : seriesCode === 'G2' ? (
                      <>
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(0, 16) scale(0.75)"
                          fill={activeMarkColor}
                        />
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(10, 30) scale(0.75)"
                          fill="none"
                          stroke={activeMarkColor}
                          strokeWidth="2.8"
                        />
                        <text
                          x="60"
                          y="56"
                          fill={primaryInk}
                          fontFamily="Montserrat, sans-serif"
                          fontSize="42"
                          fontWeight="500"
                        >
                          G2
                        </text>
                      </>
                    ) : (
                      <>
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(0, 20) scale(0.88)"
                          fill={activeMarkColor}
                        />
                        <text
                          x="56"
                          y="56"
                          fill={primaryInk}
                          fontFamily="Montserrat, sans-serif"
                          fontSize="42"
                          fontWeight="500"
                        >
                          {seriesCode}
                        </text>
                      </>
                    )}
                    <text
                      x="0"
                      y="86"
                      fill={mutedInk}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9.5"
                      letterSpacing="2.2"
                    >
                      MILLION GLOW · {seriesCode} SERIES
                    </text>
                  </g>
                </svg>
              </div>

              {/* Context & Usage Explanation */}
              <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                    {activeSeries.surfaceType}
                  </div>
                  <h4 className="text-base font-medium text-zinc-950 dark:text-white">
                    {activeSeries.name}
                  </h4>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Sõnamärgis olev katus-M sobib suurepäraselt tootesarjade tunnustäheks (`M9`, `M10`), sest see ei vaja pikka lugemist, vaid toimib kohese visuaalse templina krohvikotil, näidiskivil ja arhitekti kaustaseljale trükituna.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400 font-mono-spec">
                  <div>Fraktsioon: {activeSeries.grain}</div>
                  <div>Efekt: {activeSeries.toneNote}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            02. ALAMMÄRGID & KVALITEEDIPITSERID (SUBMARKS)
           ------------------------------------------------------------------- */}
        {showCategory('submarks') && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                  02 · Lisalogod &amp; alammärgid (Submarks)
                </p>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                  Neli tasandit põhi-ikoonist pisimärgi ja pakendipitserini
                </h3>
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                Klõpsa kaardil ja laadi soovitud alammärk SVG-na
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-zinc-800">
              {(
                [
                  {
                    id: 'open-hex',
                    code: 'A · Põhi-ikoon',
                    title: 'Open Hex (M + W)',
                    use: 'Favicon · Profiil · Fassaadisilt',
                  },
                  {
                    id: 'star',
                    code: 'B · Kristalltäht',
                    title: '6-haruline sisevorm',
                    use: 'Värvitooni tähis · Kvaliteedimärk',
                  },
                  {
                    id: 'rhombus',
                    code: 'C · 60° Tahk',
                    title: 'Üksik mineraalromb',
                    use: 'Mikromärk · Loetelud · Kaardipunkt',
                  },
                  {
                    id: 'seal',
                    code: 'D · Kvaliteedipitser',
                    title: '0 W · Mineraalpitser',
                    use: 'Koti nurk · Näidisekivi tagakülg',
                  },
                ] as const
              ).map((item) => {
                const selected = activeSubmark === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveSubmark(item.id)}
                    className="flex flex-col justify-between cursor-pointer transition-colors"
                  >
                    <div
                      className="h-48 p-6 flex items-center justify-center relative transition-colors"
                      style={{ backgroundColor: stageBg }}
                    >
                      {item.id === 'open-hex' && (
                        <svg
                          ref={(el) => {
                            submarkSvgRefs.current[item.id] = el;
                          }}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 80 80"
                          className="w-24 h-24"
                          shapeRendering="geometricPrecision"
                        >
                          <g transform="translate(14, 8)" fill={activeMarkColor}>
                            <path d={OPEN_HEX_M_PATH} />
                            <path d={OPEN_HEX_W_PATH} />
                          </g>
                        </svg>
                      )}

                      {item.id === 'star' && (
                        <svg
                          ref={(el) => {
                            submarkSvgRefs.current[item.id] = el;
                          }}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 80 80"
                          className="w-24 h-24"
                          shapeRendering="geometricPrecision"
                        >
                          <path
                            d={OPEN_HEX_STAR_PATH}
                            transform="translate(14, 8)"
                            fill={activeMarkColor}
                          />
                        </svg>
                      )}

                      {item.id === 'rhombus' && (
                        <svg
                          ref={(el) => {
                            submarkSvgRefs.current[item.id] = el;
                          }}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 80 80"
                          className="w-24 h-24"
                          shapeRendering="geometricPrecision"
                        >
                          <g transform="translate(24, 14)">
                            <path d={HEX_RHOMBUS_V} fill={activeMarkColor} />
                            <path
                              d="M16 11L24.5 26L16 41L7.5 26Z"
                              fill={stageBg}
                            />
                          </g>
                        </svg>
                      )}

                      {item.id === 'seal' && (
                        <svg
                          ref={(el) => {
                            submarkSvgRefs.current[item.id] = el;
                          }}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 120 120"
                          className="w-32 h-32"
                          shapeRendering="geometricPrecision"
                        >
                          <path
                            d={HEX_OUTLINE_PATH}
                            transform="translate(16, 6) scale(1.68)"
                            fill="none"
                            stroke={primaryInk}
                            strokeWidth="1.15"
                            opacity="0.7"
                          />
                          <path
                            d={OPEN_HEX_STAR_PATH}
                            transform="translate(46, 22) scale(0.54)"
                            fill={activeMarkColor}
                          />
                          <text
                            x="60"
                            y="76"
                            textAnchor="middle"
                            fill={primaryInk}
                            fontFamily="JetBrains Mono, monospace"
                            fontSize="8.5"
                            fontWeight="600"
                            letterSpacing="1.6"
                          >
                            0 W · MINERAL
                          </text>
                          <text
                            x="60"
                            y="89"
                            textAnchor="middle"
                            fill={mutedInk}
                            fontFamily="Montserrat, sans-serif"
                            fontSize="6.5"
                            fontWeight="600"
                            letterSpacing="1.8"
                          >
                            AWAKE THE NIGHT
                          </text>
                        </svg>
                      )}
                    </div>

                    <div
                      className="p-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-2.5"
                      style={
                        selected
                          ? {
                              backgroundColor: isDark
                                ? 'rgba(56, 242, 255, 0.04)'
                                : 'rgba(16, 24, 32, 0.03)',
                            }
                          : undefined
                      }
                    >
                      <div>
                        <div className="font-mono-spec text-[10px] text-zinc-500 dark:text-zinc-400">
                          {item.code}
                        </div>
                        <div className="text-sm font-semibold text-zinc-950 dark:text-white mt-0.5">
                          {item.title}
                        </div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                          {item.use}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownload(
                              submarkSvgRefs.current[item.id],
                              `submark-${item.id}`,
                              'svg'
                            );
                          }}
                          className="inline-flex items-center gap-1 px-2.5 min-h-[32px] rounded-md border border-zinc-200 dark:border-zinc-700 text-[11px] font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                        >
                          <Download className="w-3 h-3" aria-hidden="true" />
                          <span>SVG</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownload(
                              submarkSvgRefs.current[item.id],
                              `submark-${item.id}`,
                              'png'
                            );
                          }}
                          className="inline-flex items-center gap-1 px-2.5 min-h-[32px] rounded-md border border-zinc-200 dark:border-zinc-700 text-[11px] font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                        >
                          <Download className="w-3 h-3" aria-hidden="true" />
                          <span>PNG</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            03. TÜPOGRAAFILISED ERALDAJAD & LOETELUPUNKTID
           ------------------------------------------------------------------- */}
        {showCategory('graphics') && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                  03 · Eraldajad ja loetelupunktid
                </p>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                  60° romb-eraldajad tekstiridades, spekkides ja sektsioonide vahel
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  {(
                    [
                      { id: 'single', label: 'Üksik romb' },
                      { id: 'trio', label: 'Kolmik-tera' },
                      { id: 'horizon', label: 'Horisont-joon' },
                      { id: 'chevron', label: '60° Katus' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDividerStyle(opt.id)}
                      className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        dividerStyle === opt.id
                          ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleDownload(dividerSvgRef.current, `divider-${dividerStyle}`, 'svg')
                  }
                  className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Laadi SVG</span>
                </button>
              </div>
            </div>

            <div
              className="p-8 sm:p-10 space-y-8 transition-colors"
              style={{ backgroundColor: stageBg, color: primaryInk }}
            >
              {/* Downloadable standalone divider bar */}
              <div className="flex items-center justify-center">
                <svg
                  ref={dividerSvgRef}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 420 28"
                  className="w-full max-w-[460px] h-7"
                  shapeRendering="geometricPrecision"
                >
                  {dividerStyle === 'single' && (
                    <>
                      <line
                        x1="0"
                        y1="14"
                        x2="194"
                        y2="14"
                        stroke={borderTone}
                        strokeWidth="1"
                      />
                      <path
                        d={HEX_RHOMBUS_H}
                        transform="translate(199.6, 7.6) scale(0.4)"
                        fill={activeMarkColor}
                      />
                      <line
                        x1="226"
                        y1="14"
                        x2="420"
                        y2="14"
                        stroke={borderTone}
                        strokeWidth="1"
                      />
                    </>
                  )}
                  {dividerStyle === 'trio' && (
                    <>
                      <line
                        x1="0"
                        y1="14"
                        x2="176"
                        y2="14"
                        stroke={borderTone}
                        strokeWidth="1"
                      />
                      <path
                        d={HEX_RHOMBUS_H}
                        transform="translate(184, 10) scale(0.25)"
                        fill={mutedInk}
                      />
                      <path
                        d={OPEN_HEX_STAR_PATH}
                        transform="translate(202.2, 4.4) scale(0.3)"
                        fill={activeMarkColor}
                      />
                      <path
                        d={HEX_RHOMBUS_H}
                        transform="translate(223, 10) scale(0.25)"
                        fill={mutedInk}
                      />
                      <line
                        x1="244"
                        y1="14"
                        x2="420"
                        y2="14"
                        stroke={borderTone}
                        strokeWidth="1"
                      />
                    </>
                  )}
                  {dividerStyle === 'horizon' && (
                    <>
                      <line
                        x1="0"
                        y1="14"
                        x2="196"
                        y2="14"
                        stroke={activeMarkColor}
                        strokeWidth="1"
                        opacity="0.4"
                      />
                      <path
                        d={HEX_OUTLINE_PATH}
                        transform="translate(200.5, 2.5) scale(0.36)"
                        fill="none"
                        stroke={activeMarkColor}
                        strokeWidth="2.6"
                      />
                      <line
                        x1="224"
                        y1="14"
                        x2="420"
                        y2="14"
                        stroke={activeMarkColor}
                        strokeWidth="1"
                        opacity="0.4"
                      />
                    </>
                  )}
                  {dividerStyle === 'chevron' && (
                    <>
                      <line
                        x1="0"
                        y1="16"
                        x2="188"
                        y2="16"
                        stroke={borderTone}
                        strokeWidth="1"
                      />
                      <path
                        d={REFINED_ROOF_M_PATH}
                        transform="translate(196.4, 5) scale(0.8)"
                        fill={activeMarkColor}
                      />
                      <line
                        x1="232"
                        y1="16"
                        x2="420"
                        y2="16"
                        stroke={borderTone}
                        strokeWidth="1"
                      />
                    </>
                  )}
                </svg>
              </div>

              {/* Live Editorial & Spec Bar Usage Preview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="space-y-3">
                  <div
                    className="font-mono-spec text-[11px] flex flex-wrap items-center gap-2.5"
                    style={{ color: mutedInk }}
                  >
                    <span>M10 MINERAL PLASTER</span>
                    <svg viewBox="0 0 52 32" className="w-2.5 h-1.5 inline" aria-hidden="true">
                      <path d={HEX_RHOMBUS_H} fill={activeMarkColor} />
                    </svg>
                    <span>1,0–1,6 MM</span>
                    <svg viewBox="0 0 52 32" className="w-2.5 h-1.5 inline" aria-hidden="true">
                      <path d={HEX_RHOMBUS_H} fill={activeMarkColor} />
                    </svg>
                    <span>0 W ELECTRICITY</span>
                  </div>
                  <p className="text-lg font-light leading-snug" style={{ color: primaryInk }}>
                    Rahulik looduslik mineraalpind päevavalguses, vaikselt ärkav tähevalgus pärast loojangut.
                  </p>
                </div>

                {/* Bullet list with 60° rhombus markers */}
                <ul className="space-y-2.5 text-sm" style={{ color: mutedInk }}>
                  {[
                    'Laeb looduslikust päevavalgusest ilma kaablite ja vooluta',
                    'Ilmastikukindel 1,0–1,6 mm graniit- ja kvartsfraktsioon',
                    'Ühildub 60° arhitektuurse logosüsteemi ja ikoonidega',
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-3">
                      <svg
                        viewBox="0 0 32 52"
                        className="w-2 h-3.5 mt-1 shrink-0"
                        aria-hidden="true"
                      >
                        <path d={HEX_RHOMBUS_V} fill={activeMarkColor} />
                      </svg>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            04. INTERAKTIIVNE PÄEV / ÖÖ LIUGURI KÄEPIDE (RHOMBUS HANDLE)
           ------------------------------------------------------------------- */}
        {showCategory('graphics') && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                  04 · Interaktiivne UI-detail
                </p>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                  Päev / Öö võrdlusliuguri 60° romb-käepide (lohista proovimiseks)
                </h3>
              </div>

              <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                {(
                  [
                    { id: 'rhombus', label: '60° Romb' },
                    { id: 'star', label: '6-haruline täht' },
                    { id: 'open-hex', label: 'Open Hex' },
                  ] as const
                ).map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setSliderHandle(h.id)}
                    className={`px-3 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      sliderHandle === h.id
                        ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              <div className="relative w-full h-[280px] sm:h-[340px] rounded-lg overflow-hidden select-none border border-zinc-200 dark:border-zinc-800 bg-[#050505]">
                {/* Right layer: Night glowing plaster */}
                <ResilientImage
                  src="/assets/aistudio/PXL_20261117_113916503_d450fb3d.jpg"
                  alt="Helendav mineraalkrohv öösel"
                  fallbackTitle="Öine mineraalkrohv"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Left layer: Daylight stone plaster clipped by sliderPos */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <ResilientImage
                    src="/assets/aistudio/PXL_20261117_113716642_2d8c046e.jpg"
                    alt="Mineraalkrohv päevavalguses"
                    fallbackTitle="Päevane mineraalkrohv"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Subtle Day / Night corner labels */}
                <div className="pointer-events-none absolute top-4 left-4 font-mono-spec text-[11px] px-2.5 py-1 rounded bg-[#F4F4F0]/90 text-[#101820]">
                  PÄEV · Looduslik kivi
                </div>
                <div
                  className="pointer-events-none absolute top-4 right-4 font-mono-spec text-[11px] px-2.5 py-1 rounded bg-[#050505]/80"
                  style={{ color: nightAccentHex }}
                >
                  ÖÖ · Elektrivaba tähevalgus
                </div>

                {/* Vertical split line + custom 60° geometric handle */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 w-px"
                  style={{
                    left: `${sliderPos}%`,
                    backgroundColor: 'rgba(244, 244, 240, 0.85)',
                  }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                    {sliderHandle === 'rhombus' && (
                      <svg
                        viewBox="0 0 40 56"
                        className="w-10 h-14 drop-shadow-lg"
                        shapeRendering="geometricPrecision"
                      >
                        <path
                          d="M20 2L38 28L20 54L2 28Z"
                          fill="#050505"
                          stroke={nightAccentHex}
                          strokeWidth="2"
                        />
                        <path
                          d="M15 24L11 28L15 32M25 24L29 28L25 32"
                          fill="none"
                          stroke="#F4F4F0"
                          strokeWidth="1.8"
                          strokeLinecap="square"
                        />
                      </svg>
                    )}
                    {sliderHandle === 'star' && (
                      <svg
                        viewBox="0 0 56 68"
                        className="w-12 h-14 drop-shadow-lg"
                        shapeRendering="geometricPrecision"
                      >
                        <path
                          d={OPEN_HEX_STAR_PATH}
                          transform="translate(2, 2)"
                          fill="#050505"
                          stroke={nightAccentHex}
                          strokeWidth="2.4"
                        />
                        <path
                          d="M22 30L18 34L22 38M34 30L38 34L34 38"
                          fill="none"
                          stroke="#F4F4F0"
                          strokeWidth="2"
                          strokeLinecap="square"
                        />
                      </svg>
                    )}
                    {sliderHandle === 'open-hex' && (
                      <svg
                        viewBox="0 0 56 68"
                        className="w-12 h-14 drop-shadow-lg"
                        shapeRendering="geometricPrecision"
                      >
                        <path
                          d={HEX_OUTLINE_PATH}
                          transform="translate(2, 2)"
                          fill="#050505"
                        />
                        <g transform="translate(2, 2)" fill={nightAccentHex}>
                          <path d={OPEN_HEX_M_PATH} />
                          <path d={OPEN_HEX_W_PATH} />
                        </g>
                      </svg>
                    )}
                  </div>
                </div>

                {/* Accessible full-canvas range overlay */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Lohista päeva ja öö võrdlusliugurit"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            05. „TÄHETOLMU“ MINERAALTERA MUSTER (SEAMLESS SVG PATTERN)
           ------------------------------------------------------------------- */}
        {showCategory('graphics') && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                  05 · Taustamuster (Seamless Pattern)
                </p>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                  „Tähetolmu“ 60° mineraalterade muster pakendile, sisekaanele ja slaididele
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleDownload(patternSvgRef.current, `pattern-${patternStyle}`, 'svg')
                  }
                  className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Laadi mustri SVG</span>
                </button>
              </div>
            </div>

            {/* Pattern Controls Strip */}
            <div className="px-6 py-3 bg-zinc-50 dark:bg-[#08090B] border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  {(
                    [
                      { id: 'grains', label: 'Mineraalterad' },
                      { id: 'isometric', label: '60° Võre' },
                      { id: 'constellation', label: 'Tähekristallid' },
                    ] as const
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPatternStyle(p.id)}
                      className={`px-2.5 min-h-[30px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        patternStyle === p.id
                          ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  {(
                    [
                      { id: 'sparse', label: 'Hõre' },
                      { id: 'medium', label: 'Keskmine' },
                      { id: 'dense', label: 'Tihe' },
                    ] as const
                  ).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setPatternDensity(d.id)}
                      className={`px-2.5 min-h-[30px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        patternDensity === d.id
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="inline-flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
                <span className="whitespace-nowrap">Nähtavus:</span>
                <input
                  type="range"
                  min={4}
                  max={36}
                  value={patternOpacity}
                  onChange={(e) => setPatternOpacity(Number(e.target.value))}
                  className="w-28 accent-zinc-900 dark:accent-[#38F2FF] cursor-pointer"
                />
                <span className="font-mono-spec tabular-nums w-8 text-right text-zinc-900 dark:text-zinc-200">
                  {patternOpacity}%
                </span>
              </label>
            </div>

            {/* Live Full-Width Pattern Stage */}
            <div
              className="relative h-64 sm:h-72 overflow-hidden flex items-center justify-center transition-colors"
              style={{ backgroundColor: stageBg }}
            >
              <svg
                ref={patternSvgRef}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 960 320"
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="xMidYMid slice"
                shapeRendering="geometricPrecision"
              >
                <defs>
                  <pattern
                    id="mg-rhombus-pattern"
                    width={patternTileSize}
                    height={patternTileSize}
                    patternUnits="userSpaceOnUse"
                  >
                    {patternStyle === 'grains' &&
                      PATTERN_GRAINS.map((g, i) => {
                        const scaleFactor = patternTileSize / 260;
                        return (
                          <path
                            key={i}
                            d={i % 2 === 0 ? HEX_RHOMBUS_H : HEX_RHOMBUS_V}
                            transform={`translate(${(g.x * scaleFactor).toFixed(1)}, ${(
                              g.y * scaleFactor
                            ).toFixed(1)}) scale(${(g.s * scaleFactor).toFixed(2)})`}
                            fill={g.accent ? activeMarkColor : primaryInk}
                            opacity={g.o * patternAlpha}
                          />
                        );
                      })}

                    {patternStyle === 'isometric' && (
                      <g
                        stroke={primaryInk}
                        strokeWidth="0.9"
                        fill="none"
                        opacity={patternAlpha}
                      >
                        <path
                          d={`M0 ${patternTileSize / 2} L${patternTileSize / 2} 0 L${patternTileSize} ${
                            patternTileSize / 2
                          } L${patternTileSize / 2} ${patternTileSize} Z`}
                        />
                        <path
                          d={`M${patternTileSize / 2} 0 V${patternTileSize} M0 ${
                            patternTileSize / 2
                          } H${patternTileSize}`}
                          opacity="0.35"
                        />
                        <path
                          d={HEX_RHOMBUS_H}
                          transform={`translate(${patternTileSize / 2 - 8}, ${
                            patternTileSize / 2 - 5
                          }) scale(0.31)`}
                          fill={activeMarkColor}
                          stroke="none"
                          opacity={Math.min(1, patternAlpha * 2.4)}
                        />
                      </g>
                    )}

                    {patternStyle === 'constellation' &&
                      PATTERN_GRAINS.slice(0, 7).map((g, i) => {
                        const scaleFactor = patternTileSize / 260;
                        return (
                          <path
                            key={i}
                            d={OPEN_HEX_STAR_PATH}
                            transform={`translate(${(g.x * scaleFactor).toFixed(1)}, ${(
                              g.y * scaleFactor
                            ).toFixed(1)}) scale(${(g.s * 1.15 * scaleFactor).toFixed(2)})`}
                            fill={g.accent ? activeMarkColor : primaryInk}
                            opacity={g.o * patternAlpha}
                          />
                        );
                      })}
                  </pattern>
                </defs>
                <rect width="960" height="320" fill="url(#mg-rhombus-pattern)" />
              </svg>

              {/* Center calm editorial callout showing how readable content sits cleanly on top */}
              <div
                className="relative z-10 text-center px-6 py-4 rounded-lg border backdrop-blur-[2px]"
                style={{
                  backgroundColor: isDark
                    ? 'rgba(5,5,5,0.58)'
                    : 'rgba(244,244,240,0.72)',
                  borderColor: borderTone,
                }}
              >
                <div
                  className="font-mono-spec text-[10px] tracking-[0.22em] uppercase"
                  style={{ color: activeMarkColor }}
                >
                  AWAKE THE NIGHT
                </div>
                <div
                  className="mt-1 text-base sm:text-lg font-light"
                  style={{ color: primaryInk }}
                >
                  Arhitekti näidiskarbi sisevooder · Esitluse vaheslaid
                </div>
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            06. SUUR ARHITEKTUURNE VESIMÄRK (SUPERGRAPHIC)
           ------------------------------------------------------------------- */}
        {showCategory('graphics') && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                  06 · Arhitektuurne supergraafika
                </p>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                  Üks suur äärest lõigatud 60° kontuur PDF-kaanel või hinnakirjal
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  {(
                    [
                      { id: 'hairline', label: '1 px kontuur' },
                      { id: 'tonal', label: 'Tonaalne tahk' },
                      { id: 'corner', label: '60° Nurgafaas' },
                    ] as const
                  ).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSuperStyle(s.id)}
                      className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        superStyle === s.id
                          ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleDownload(
                      supergraphicSvgRef.current,
                      `supergraphic-${superStyle}`,
                      'svg'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>SVG</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div
                className="relative rounded-lg border overflow-hidden min-h-[260px] p-8 sm:p-10 flex flex-col justify-between transition-colors"
                style={{ backgroundColor: stageBg, borderColor: borderTone }}
              >
                {/* Cropped oversized 60° Supergraphic SVG anchored right */}
                <svg
                  ref={supergraphicSvgRef}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 360 320"
                  className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-[55%]"
                  shapeRendering="geometricPrecision"
                >
                  {superStyle === 'hairline' && (
                    <g
                      transform="translate(110, -28) scale(5.9)"
                      fill="none"
                      stroke={activeMarkColor}
                      strokeWidth="0.24"
                      opacity={isDark ? 0.34 : 0.22}
                    >
                      <path d={OPEN_HEX_M_PATH} />
                      <path d={OPEN_HEX_W_PATH} />
                    </g>
                  )}
                  {superStyle === 'tonal' && (
                    <g
                      transform="translate(105, -30) scale(6.0)"
                      fill={primaryInk}
                      opacity={isDark ? 0.055 : 0.045}
                    >
                      <path d={OPEN_HEX_M_PATH} />
                      <path d={OPEN_HEX_W_PATH} />
                    </g>
                  )}
                  {superStyle === 'corner' && (
                    <g>
                      <polygon
                        points="360,0 360,260 155,320 155,126"
                        fill={primaryInk}
                        opacity={isDark ? 0.05 : 0.04}
                      />
                      <line
                        x1="155"
                        y1="126"
                        x2="360"
                        y2="0"
                        stroke={activeMarkColor}
                        strokeWidth="1.2"
                        opacity={isDark ? 0.48 : 0.3}
                      />
                      <path
                        d={HEX_RHOMBUS_H}
                        transform="translate(141, 118) scale(0.54)"
                        fill={activeMarkColor}
                        opacity={isDark ? 0.85 : 0.7}
                      />
                    </g>
                  )}
                </svg>

                {/* Simulated Technical Spec Sheet Header & Footer */}
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <MillionGlowLogoSvg
                    concept="open-hex"
                    variant="horizontal"
                    theme={logoTheme}
                    glowAccent={glowAccent}
                    logoInk={logoInk}
                    idSuffix="supergraphic-logo"
                    className="h-7 w-auto"
                  />
                  <span
                    className="font-mono-spec text-[11px]"
                    style={{ color: mutedInk }}
                  >
                    SPEC SHEET · 2026
                  </span>
                </div>

                <div className="relative z-10 max-w-md mt-12">
                  <div
                    className="font-mono-spec text-[11px] uppercase tracking-[0.18em]"
                    style={{ color: activeMarkColor }}
                  >
                    ARCHITECTURAL MINERAL COATINGS
                  </div>
                  <h4
                    className="mt-2 text-2xl sm:text-3xl font-light tracking-tight"
                    style={{ color: primaryInk }}
                  >
                    M9 &amp; M10 Facade Plaster Catalogue
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: mutedInk }}>
                    Suur äärest lõigatud 60° geomeetria loob kohese äratuntava arhitektuurse raami ilma logo kordamata.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            07. PAKENDI & NÄIDISKARBI KATSETUS (KROHVIKOTT + NÄIDISKARP)
           ------------------------------------------------------------------- */}
        {showCategory('packaging') && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                  07 · Pakend &amp; näidiskarp
                </p>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                  25 kg mineraalkrohvi kott ja arhitekti näidiskarp 60° elementidega
                </h3>
              </div>

              <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setBagTone('night')}
                  className={`px-3 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    bagTone === 'night'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Tume pakend (Obsidian)
                </button>
                <button
                  type="button"
                  onClick={() => setBagTone('day')}
                  className={`px-3 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    bagTone === 'day'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Hele pakend (Päevakivi)
                </button>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Mockup A: 25kg Plaster Bucket / Bag Front */}
              <div
                className="relative rounded-lg border p-7 flex flex-col justify-between min-h-[340px] overflow-hidden transition-colors"
                style={{
                  backgroundColor: bagTone === 'night' ? '#07090C' : '#F4F4F0',
                  borderColor:
                    bagTone === 'night'
                      ? 'rgba(255,255,255,0.12)'
                      : 'rgba(16,24,32,0.16)',
                  color: bagTone === 'night' ? '#F4F4F0' : '#101820',
                }}
              >
                {/* Subtle right-side cropped 60° contour on bag */}
                <svg
                  viewBox="0 0 220 300"
                  className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-30"
                  aria-hidden="true"
                >
                  <g
                    transform="translate(70, 20) scale(3.9)"
                    fill="none"
                    stroke={bagTone === 'night' ? nightAccentHex : '#101820'}
                    strokeWidth="0.32"
                  >
                    <path d={OPEN_HEX_M_PATH} />
                    <path d={OPEN_HEX_W_PATH} />
                  </g>
                </svg>

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <MillionGlowLogoSvg
                    concept="open-hex"
                    variant="horizontal"
                    theme={bagTone === 'night' ? 'night' : 'day'}
                    glowAccent={glowAccent}
                    logoInk="midnight"
                    idSuffix="bag-logo"
                    className="h-6 w-auto"
                  />
                  <span className="font-mono-spec text-[11px] opacity-70">
                    NET 25 KG
                  </span>
                </div>

                {/* Big Roof-M series stamp on bag */}
                <div className="relative z-10 my-8 flex items-end gap-4">
                  <svg viewBox="0 0 112 46" className="h-12 w-auto" shapeRendering="geometricPrecision">
                    <path
                      d={REFINED_ROOF_M_PATH}
                      transform="translate(0, 4) scale(1.65)"
                      fill={bagTone === 'night' ? nightAccentHex : '#101820'}
                    />
                    <text
                      x="63"
                      y="41"
                      fill={bagTone === 'night' ? '#F4F4F0' : '#101820'}
                      fontFamily="Montserrat, sans-serif"
                      fontSize="38"
                      fontWeight="500"
                    >
                      10
                    </text>
                  </svg>
                  <div className="pb-1">
                    <div className="text-sm font-medium">Luminous Mineral Plaster</div>
                    <div className="font-mono-spec text-[11px] opacity-65">
                      CZARNY 0 · 1,0–1,6 MM
                    </div>
                  </div>
                </div>

                {/* Bottom technical strip with 6-pointed star tone indicator */}
                <div
                  className="relative z-10 pt-4 border-t flex items-center justify-between gap-3 text-[11px] font-mono-spec"
                  style={{
                    borderColor:
                      bagTone === 'night'
                        ? 'rgba(255,255,255,0.12)'
                        : 'rgba(16,24,32,0.14)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <svg viewBox="0 0 52 64" className="w-3.5 h-4" aria-hidden="true">
                      <path
                        d={OPEN_HEX_STAR_PATH}
                        fill={bagTone === 'night' ? nightAccentHex : '#101820'}
                      />
                    </svg>
                    <span>
                      {GLOW_ACCENTS.find((g) => g.id === glowAccent)?.label.toUpperCase()} · 0 W
                    </span>
                  </div>
                  <span className="opacity-70">AWAKE THE NIGHT</span>
                </div>
              </div>

              {/* Mockup B: Architect Sample Box (Open Interior + Tile Stamps) */}
              <div
                className="relative rounded-lg border p-7 flex flex-col justify-between min-h-[340px] overflow-hidden"
                style={{
                  backgroundColor: '#0A0E13',
                  borderColor: 'rgba(255,255,255,0.12)',
                  color: '#F4F4F0',
                }}
              >
                {/* Faint starlight rhombus interior lining */}
                <svg
                  viewBox="0 0 420 320"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  {PATTERN_GRAINS.map((g, idx) => (
                    <path
                      key={idx}
                      d={idx % 2 === 0 ? HEX_RHOMBUS_H : HEX_RHOMBUS_V}
                      transform={`translate(${g.x * 1.55}, ${g.y * 1.45}) scale(${g.s * 0.9})`}
                      fill={g.accent ? nightAccentHex : '#F4F4F0'}
                      opacity={g.accent ? 0.2 : 0.08}
                    />
                  ))}
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono-spec text-[11px] text-zinc-400">
                    ARCHITECT SAMPLE BOX · SISEKAAS
                  </span>
                  <svg viewBox="0 0 52 64" className="w-5 h-6" aria-hidden="true">
                    <g fill={nightAccentHex}>
                      <path d={OPEN_HEX_M_PATH} />
                      <path d={OPEN_HEX_W_PATH} />
                    </g>
                  </svg>
                </div>

                {/* 3 Stone Sample Tiles inside Box with embossed 60° rhombus stamps */}
                <div className="relative z-10 grid grid-cols-3 gap-3 my-6">
                  {[
                    { code: 'M9', label: 'Biały 2', bg: '#E6E5DF', ink: '#101820' },
                    { code: 'M10', label: 'Czarny 0', bg: '#16191D', ink: '#F4F4F0' },
                    { code: 'FS', label: 'Firefly', bg: '#101820', ink: nightAccentHex },
                  ].map((tile) => (
                    <div
                      key={tile.code}
                      className="aspect-square rounded border border-white/10 p-3 flex flex-col justify-between"
                      style={{ backgroundColor: tile.bg, color: tile.ink }}
                    >
                      <svg viewBox="0 0 52 64" className="w-4 h-5 opacity-80" aria-hidden="true">
                        <path d={OPEN_HEX_STAR_PATH} fill={tile.ink} />
                      </svg>
                      <div>
                        <div className="font-mono-spec text-xs font-semibold">
                          {tile.code}
                        </div>
                        <div className="text-[10px] opacity-75">{tile.label}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="relative z-10 text-xs text-zinc-400 leading-relaxed">
                  Karbi sisekaanel töötab õrn 60° romb-tähetolmu muster ning iga kiviplaadi nurgal kordub väike reljeefne tähemärk — luksuslik, kuid vaikne.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------------------
            08. VEEBI & SOTSIAALMEEDIA MIKROELEMENDID (CHAMFER, PIN, FOOTER)
           ------------------------------------------------------------------- */}
        {showCategory('packaging') && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                08 · Digipinnad, fotoraamid &amp; kaardimarker
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                60° faasitud fotonurk, asukohamarker ja e-kirja / sotsiaalmeedia signatuur
              </h3>
            </div>

            <div
              className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 transition-colors"
              style={{ backgroundColor: stageBg }}
            >
              {/* Card 1: 60° Chamfered Photo Card */}
              <div className="space-y-3">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0A0E13]">
                  <div
                    className="w-full h-full"
                    style={{
                      clipPath:
                        'polygon(0 0, calc(100% - 34px) 0, 100% 21px, 100% 100%, 0 100%)',
                    }}
                  >
                    <ResilientImage
                      src="/assets/aistudio/PXL_20261121_103405084_2e3f4b7f.jpg"
                      alt="Mineraalkrohvi lähivaade"
                      fallbackTitle="Mineraalkrohv"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Tiny 60° corner star matching the exact bevel angle */}
                  <svg
                    viewBox="0 0 52 64"
                    className="absolute top-1.5 right-1.5 w-3.5 h-4"
                    aria-hidden="true"
                  >
                    <path d={OPEN_HEX_STAR_PATH} fill={activeMarkColor} />
                  </svg>
                </div>
                <div>
                  <div
                    className="text-xs font-semibold"
                    style={{ color: primaryInk }}
                  >
                    60° faasitud pildinurk
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: mutedInk }}>
                    Üks lõigatud 60° nurk fotol seob pildimaterjali otse logo geomeetriaga.
                  </p>
                </div>
              </div>

              {/* Card 2: Map Pin & Scroll Indicator */}
              <div
                className="rounded-lg border p-5 flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: stageAltBg,
                  borderColor: borderTone,
                }}
              >
                <div className="flex items-center justify-around py-4">
                  {/* Architectural 60° Map Pin */}
                  <div className="flex flex-col items-center gap-2">
                    <svg
                      viewBox="0 0 56 76"
                      className="w-11 h-14"
                      shapeRendering="geometricPrecision"
                    >
                      <path
                        d="M28 2L52 17V47L28 73L4 47V17L28 2Z"
                        fill={isDark ? '#050505' : '#FFFFFF'}
                        stroke={activeMarkColor}
                        strokeWidth="2.4"
                      />
                      <path
                        d={OPEN_HEX_STAR_PATH}
                        transform="translate(15, 16) scale(0.5)"
                        fill={activeMarkColor}
                      />
                    </svg>
                    <span
                      className="font-mono-spec text-[10px]"
                      style={{ color: mutedInk }}
                    >
                      Kaardimarker
                    </span>
                  </div>

                  {/* Vertical Section Stepper / Scroll Rail */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex flex-col items-center gap-2 py-1">
                      <svg viewBox="0 0 32 52" className="w-2.5 h-4" aria-hidden="true">
                        <path d={HEX_RHOMBUS_V} fill={activeMarkColor} />
                      </svg>
                      <span
                        className="w-px h-4"
                        style={{ backgroundColor: borderTone }}
                      />
                      <svg viewBox="0 0 32 52" className="w-2 h-3 opacity-45" aria-hidden="true">
                        <path d={HEX_RHOMBUS_V} fill={primaryInk} />
                      </svg>
                      <svg viewBox="0 0 32 52" className="w-2 h-3 opacity-30" aria-hidden="true">
                        <path d={HEX_RHOMBUS_V} fill={primaryInk} />
                      </svg>
                    </div>
                    <span
                      className="font-mono-spec text-[10px]"
                      style={{ color: mutedInk }}
                    >
                      Kerimisriba
                    </span>
                  </div>
                </div>

                <div>
                  <div
                    className="text-xs font-semibold"
                    style={{ color: primaryInk }}
                  >
                    Asukohamarker &amp; sammuindikaator
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: mutedInk }}>
                    Tähistaeva objektide kaardil ja pikkadel maandumislehtedel.
                  </p>
                </div>
              </div>

              {/* Card 3: Email Signature / Golden Rule Balance */}
              <div
                className="rounded-lg border p-5 flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: stageAltBg,
                  borderColor: borderTone,
                }}
              >
                <div className="space-y-3">
                  <MillionGlowLogoSvg
                    concept="open-hex"
                    variant="horizontal"
                    theme={logoTheme}
                    glowAccent={glowAccent}
                    logoInk={logoInk}
                    idSuffix="email-sig-logo"
                    className="h-5 w-auto"
                  />
                  <div
                    className="h-px w-full"
                    style={{ backgroundColor: borderTone }}
                  />
                  <div className="space-y-1">
                    <div
                      className="text-xs font-semibold"
                      style={{ color: primaryInk }}
                    >
                      Million Glow OÜ
                    </div>
                    <div
                      className="font-mono-spec text-[10px] flex flex-wrap items-center gap-1.5"
                      style={{ color: mutedInk }}
                    >
                      <span>info@millionglow.com</span>
                      <svg viewBox="0 0 52 32" className="w-2 h-1.5 inline" aria-hidden="true">
                        <path d={HEX_RHOMBUS_H} fill={activeMarkColor} />
                      </svg>
                      <span>Tallinn · Puglia</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div
                    className="text-xs font-semibold"
                    style={{ color: primaryInk }}
                  >
                    Kuldreegel praktikas
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: mutedInk }}>
                    Kui täislogo on ees, jääb romb ainult vaikseks eraldajaks — null visuaalset müra.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        <RhombusPackagingGraphicsExtra
          showCategory={showCategory}
          isDark={isDark}
          stageBg={stageBg}
          stageAltBg={stageAltBg}
          primaryInk={primaryInk}
          mutedInk={mutedInk}
          borderTone={borderTone}
          nightAccentHex={nightAccentHex}
          activeMarkColor={activeMarkColor}
          logoTheme={logoTheme}
          glowAccent={glowAccent}
          logoInk={logoInk}
          handleDownload={handleDownload}
        />
        <RhombusSeriesAndSolutionsExtra
          showCategory={showCategory}
          isDark={isDark}
          stageBg={stageBg}
          stageAltBg={stageAltBg}
          primaryInk={primaryInk}
          mutedInk={mutedInk}
          borderTone={borderTone}
          nightAccentHex={nightAccentHex}
          activeMarkColor={activeMarkColor}
          glowAccent={glowAccent}
          handleDownload={handleDownload}
        />
      </div>
    </section>
  );
};
