import React, { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import {
  GeometricWordmarkGroup,
  OPEN_HEX_M_PATH,
  OPEN_HEX_STAR_PATH,
  OPEN_HEX_W_PATH,
  REFINED_CRADLE_W_PATH,
  REFINED_ROOF_M_PATH,
} from './GeometricTypography';
import { GLOW_ACCENTS, GlowAccent } from './MillionGlowLogos';

const HEX_RHOMBUS_H = 'M26 0L52 16L26 32L0 16Z';
const HEX_RHOMBUS_V = 'M16 0L32 26L16 52L0 26Z';
const HEX_OUTLINE_PATH = 'M26 1L51 16.4V47.6L26 63L1 47.6V16.4L26 1Z';

type SeriesGroupFilter = 'all' | 'plasters' | 'stones' | 'prep';
type IconStyleMode = 'stroke' | 'duotone';
type SpatialMode = 'sample-wall' | 'facade-map' | 'expo-booth';
type FamilyStyleMode = 'iml-obsidian' | 'day-night-band';

interface ProductSeriesItem {
  code: string;
  group: Exclude<SeriesGroupFilter, 'all'>;
  name: string;
  pack: string;
  spec: string;
  note: string;
  glyphType:
    | 'fine-rhombus'
    | 'twin-rhombus'
    | 'solid-monolith'
    | 'triple-facet'
    | 'star'
    | 'base-layer'
    | 'hex-shield'
    | 'grout-joint';
}

const PRODUCT_SERIES_MATRIX: ProductSeriesItem[] = [
  {
    code: 'M7',
    group: 'plasters',
    name: 'Sisekivi · Micro-Fine',
    pack: '5 kg · 15 kg must ämber',
    spec: '0,5–1,0 mm · 6,0–7,5 m²',
    note: 'Siledam mineraalkrohv eluruumidesse, spaadesse ja galeriiseintele.',
    glyphType: 'fine-rhombus',
  },
  {
    code: 'M9',
    group: 'plasters',
    name: 'Mosaiikkrohv · Biały 2',
    pack: '15 kg · 25 kg must ämber',
    spec: '1,0–1,6 mm · 3,6–4,3 m²',
    note: 'Hele kvarts- ja graniitkrohv rahulikule fassaadile ja sisearhitektuurile.',
    glyphType: 'twin-rhombus',
  },
  {
    code: 'M10',
    group: 'plasters',
    name: 'Fassaadikrohv · Czarny 0',
    pack: '15 kg · 25 kg must ämber',
    spec: '1,0–1,6 mm · 3,6–4,3 m²',
    note: 'Tume basalt-mineraalkrohv maksimaalse öise tähistaeva kontrastiga.',
    glyphType: 'solid-monolith',
  },
  {
    code: 'M12',
    group: 'plasters',
    name: 'Soklikrohv · Heavy Granite',
    pack: '15 kg · 25 kg must ämber',
    spec: '1,6–2,5 mm · 2,6–3,2 m²',
    note: 'Jämedateraline löögikindel krohv soklitele, tugimüüridele ja rannikualale.',
    glyphType: 'triple-facet',
  },
  {
    code: 'FS',
    group: 'stones',
    name: 'Firefly Stones · Kivid',
    pack: '1 kg kott · 15 kg ämber',
    spec: '4–12 mm · 10+ h helendus',
    note: 'Looduslikud helendavad dekoratiivkivid radadele, aedadesse ja veesilmadesse.',
    glyphType: 'star',
  },
  {
    code: 'G2',
    group: 'stones',
    name: 'Tähevuuk · Luminous Grout',
    pack: '5 kg · 15 kg must ämber',
    spec: '0,2–0,6 mm · 18–26 m²',
    note: 'Helendav mineraal-epoksüvuuk terrassiplaatidele, sillutisele ja basseinidele.',
    glyphType: 'grout-joint',
  },
  {
    code: 'P1',
    group: 'prep',
    name: 'Kvartskrunt · Mineral Primer',
    pack: '5 L kanister · 15 kg ämber',
    spec: '0,1–0,3 mm · 45–55 m²',
    note: 'Toonitud kvartsliivaga aluskrunt M7–M12 mineraalkrohvide kindlaks nakkeks.',
    glyphType: 'base-layer',
  },
  {
    code: 'S1',
    group: 'prep',
    name: 'Kaitsekiht · Hydro-UV Shield',
    pack: '5 L must kanister · 15 kg',
    spec: 'Matt hingav · 60–80 m²',
    note: 'Hüdrofoobne ja soolakindel UV-impregneerija välisfassaadide eluea pikendamiseks.',
    glyphType: 'hex-shield',
  },
];

export interface RhombusSeriesAndSolutionsProps {
  showCategory: (itemCategory: 'letters' | 'submarks' | 'graphics' | 'packaging') => boolean;
  isDark: boolean;
  stageBg: string;
  stageAltBg: string;
  primaryInk: string;
  mutedInk: string;
  borderTone: string;
  nightAccentHex: string;
  activeMarkColor: string;
  glowAccent: GlowAccent;
  handleDownload: (svgEl: SVGSVGElement | null, name: string, format: 'svg' | 'png') => void;
}

export const RhombusSeriesAndSolutionsExtra: React.FC<RhombusSeriesAndSolutionsProps> = ({
  showCategory,
  isDark,
  stageBg,
  stageAltBg,
  primaryInk,
  mutedInk,
  borderTone,
  nightAccentHex,
  activeMarkColor,
  glowAccent,
  handleDownload,
}) => {
  const [seriesFilter, setSeriesFilter] = useState<SeriesGroupFilter>('all');
  const [iconStyle, setIconStyle] = useState<IconStyleMode>('duotone');
  const [spatialMode, setSpatialMode] = useState<SpatialMode>('sample-wall');
  const [familyStyle, setFamilyStyle] = useState<FamilyStyleMode>('iml-obsidian');

  const matrixSvgRef = useRef<SVGSVGElement | null>(null);
  const iconsSvgRef = useRef<SVGSVGElement | null>(null);
  const spatialSvgRef = useRef<SVGSVGElement | null>(null);
  const familySvgRef = useRef<SVGSVGElement | null>(null);

  const accentMeta = GLOW_ACCENTS.find((g) => g.id === glowAccent) ?? GLOW_ACCENTS[1];
  const visibleSeries =
    seriesFilter === 'all'
      ? PRODUCT_SERIES_MATRIX
      : PRODUCT_SERIES_MATRIX.filter((s) => s.group === seriesFilter);

  const renderSeriesGlyph = (type: ProductSeriesItem['glyphType'], color: string, secondary: string) => {
    switch (type) {
      case 'fine-rhombus':
        return (
          <g>
            <path d={HEX_RHOMBUS_H} transform="translate(8, 18) scale(0.7)" fill="none" stroke={color} strokeWidth="2.2" />
            <path d={HEX_RHOMBUS_H} transform="translate(18.5, 24.5) scale(0.3)" fill={color} />
          </g>
        );
      case 'twin-rhombus':
        return (
          <g>
            <path d={HEX_RHOMBUS_H} transform="translate(4, 14) scale(0.62)" fill="none" stroke={secondary} strokeWidth="2.1" />
            <path d={HEX_RHOMBUS_H} transform="translate(16, 24) scale(0.62)" fill={color} />
          </g>
        );
      case 'solid-monolith':
        return (
          <g>
            <path d={OPEN_HEX_M_PATH} transform="translate(10, 8) scale(0.62)" fill={color} />
            <path d={OPEN_HEX_W_PATH} transform="translate(10, 8) scale(0.62)" fill={secondary} opacity="0.55" />
          </g>
        );
      case 'triple-facet':
        return (
          <g>
            <path d={HEX_RHOMBUS_H} transform="translate(13, 8) scale(0.5)" fill={color} />
            <path d={HEX_RHOMBUS_H} transform="translate(2, 24) scale(0.5)" fill={secondary} opacity="0.65" />
            <path d={HEX_RHOMBUS_H} transform="translate(24, 24) scale(0.5)" fill={secondary} opacity="0.65" />
          </g>
        );
      case 'star':
        return <path d={OPEN_HEX_STAR_PATH} transform="translate(10, 8) scale(0.62)" fill={color} />;
      case 'grout-joint':
        return (
          <g>
            <path d={HEX_RHOMBUS_V} transform="translate(6, 10) scale(0.68)" fill="none" stroke={secondary} strokeWidth="2" />
            <path d={HEX_RHOMBUS_V} transform="translate(24, 10) scale(0.68)" fill="none" stroke={secondary} strokeWidth="2" />
            <line x1="26" y1="8" x2="26" y2="48" stroke={color} strokeWidth="2.4" />
            <path d={HEX_RHOMBUS_H} transform="translate(19.5, 24) scale(0.25)" fill={color} />
          </g>
        );
      case 'base-layer':
        return (
          <g>
            <path d={HEX_RHOMBUS_H} transform="translate(7, 25) scale(0.72)" fill={color} opacity="0.3" />
            <path d={HEX_RHOMBUS_H} transform="translate(7, 17) scale(0.72)" fill="none" stroke={color} strokeWidth="2.2" />
            <path d={REFINED_ROOF_M_PATH} transform="translate(14, 10) scale(0.7)" fill={secondary} opacity="0.7" />
          </g>
        );
      case 'hex-shield':
        return (
          <g>
            <path d={HEX_OUTLINE_PATH} transform="translate(10, 7) scale(0.64)" fill="none" stroke={color} strokeWidth="2.4" />
            <path d={HEX_OUTLINE_PATH} transform="translate(15.5, 13.5) scale(0.43)" fill={color} opacity="0.24" stroke={color} strokeWidth="1.6" />
            <path d={HEX_RHOMBUS_H} transform="translate(19.5, 23.5) scale(0.26)" fill={color} />
          </g>
        );
    }
  };

  const isSplitFamily = familyStyle === 'day-night-band';
  const stoneBg = '#F4F4F0';
  const stoneInk = '#101820';
  const stoneMuted = '#4E5660';

  return (
    <>
      {/* -------------------------------------------------------------------
          15. TOOTESARJADE 60° SÜMBOLISÜSTEEM (M7 · M9 · M10 · M12 · FS · G2 · P1 · S1)
         ------------------------------------------------------------------- */}
      {showCategory('packaging') && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                15 · Laiendatud tootesarjad (8 sarja)
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                Terviklik 60° sümbolisüsteem: krohvid (M7–M12), kivid &amp; vuuk (FS, G2) ning krunt/kaitse (P1, S1)
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex flex-wrap items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                {(
                  [
                    { id: 'all', label: 'Kõik (8)' },
                    { id: 'plasters', label: 'Krohvid M7–M12' },
                    { id: 'stones', label: 'Kivi & Vuuk' },
                    { id: 'prep', label: 'Krunt & Kaitse' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSeriesFilter(f.id)}
                    className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      seriesFilter === f.id
                        ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleDownload(matrixSvgRef.current, 'product-series-matrix-8', 'svg')}
                className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sari-maatriks SVG</span>
              </button>
            </div>
          </div>

          <div
            className="p-6 sm:p-8 space-y-6 transition-colors"
            style={{ backgroundColor: stageBg }}
          >
            {/* Interactive 8-series card grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleSeries.map((item) => (
                <div
                  key={item.code}
                  className="rounded-lg border p-4 flex flex-col justify-between gap-3 transition-colors"
                  style={{ backgroundColor: stageAltBg, borderColor: borderTone }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <svg
                      viewBox="0 0 52 56"
                      className="w-11 h-12 shrink-0"
                      shapeRendering="geometricPrecision"
                      aria-hidden="true"
                    >
                      {renderSeriesGlyph(item.glyphType, activeMarkColor, primaryInk)}
                    </svg>
                    <div className="text-right">
                      <div
                        className="font-mono-spec text-lg font-semibold leading-none"
                        style={{ color: primaryInk }}
                      >
                        {item.code}
                      </div>
                      <div
                        className="font-mono-spec text-[9.5px] mt-1"
                        style={{ color: activeMarkColor }}
                      >
                        {item.spec}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold" style={{ color: primaryInk }}>
                      {item.name}
                    </div>
                    <p className="text-[11.5px] leading-relaxed mt-1" style={{ color: mutedInk }}>
                      {item.note}
                    </p>
                  </div>

                  <div
                    className="pt-2.5 border-t font-mono-spec text-[10px]"
                    style={{ borderColor: borderTone, color: mutedInk }}
                  >
                    {item.pack}
                  </div>
                </div>
              ))}
            </div>

            {/* Compact downloadable vector reference strip of all 8 codes */}
            <div
              className="rounded-lg border overflow-hidden"
              style={{ borderColor: borderTone }}
            >
              <svg
                ref={matrixSvgRef}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 920 132"
                className="w-full h-auto block"
                shapeRendering="geometricPrecision"
                role="img"
                aria-label="Million Glow 8 tootesarja 60° sümboliriba"
              >
                <rect width="920" height="132" fill={stageAltBg} />
                <text
                  x="20"
                  y="22"
                  fill={mutedInk}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                  letterSpacing="1.8"
                >
                  MILLION GLOW · 60° TOOTESARJADE SÜMBOLISÜSTEEM (M7 · M9 · M10 · M12 · FS · G2 · P1 · S1)
                </text>
                {PRODUCT_SERIES_MATRIX.map((item, idx) => {
                  const x = 20 + idx * 111;
                  return (
                    <g key={item.code} transform={`translate(${x}, 36)`}>
                      <rect
                        width="102"
                        height="82"
                        rx="4"
                        fill={isDark ? '#07090D' : '#FFFFFF'}
                        stroke={borderTone}
                        strokeWidth="0.9"
                      />
                      <g transform="translate(25, 6) scale(0.85)">
                        {renderSeriesGlyph(item.glyphType, activeMarkColor, primaryInk)}
                      </g>
                      <text
                        x="51"
                        y="64"
                        textAnchor="middle"
                        fill={primaryInk}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="12"
                        fontWeight="600"
                        letterSpacing="1"
                      >
                        {item.code}
                      </text>
                      <text
                        x="51"
                        y="75"
                        textAnchor="middle"
                        fill={mutedInk}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="6.6"
                      >
                        {item.spec.split('·')[0].trim()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------
          16. 60° ROMB-IKOONISTIK (8 TEHNILIST PAKENDIPIKTOGRAMMI)
         ------------------------------------------------------------------- */}
      {showCategory('graphics') && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                16 · 60° Romb-ikoonistik (Tehnilised piktogrammid)
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                Kaheksa pakendi- ja tootelehe ikooni ehitatud täpselt 60° rombivõrgule
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIconStyle('duotone')}
                  className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    iconStyle === 'duotone'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Täis-tahud (Duotone)
                </button>
                <button
                  type="button"
                  onClick={() => setIconStyle('stroke')}
                  className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    iconStyle === 'stroke'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Joon-ikoonid (1,6 px)
                </button>
              </div>
              <button
                type="button"
                onClick={() => handleDownload(iconsSvgRef.current, `rhombus-icons-${iconStyle}`, 'svg')}
                className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ikoonid SVG</span>
              </button>
            </div>
          </div>

          <div
            className="p-6 sm:p-8 transition-colors"
            style={{ backgroundColor: stageBg }}
          >
            <svg
              ref={iconsSvgRef}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 880 248"
              className="w-full h-auto"
              shapeRendering="geometricPrecision"
              role="img"
              aria-label="Million Glow 60° romb-piktogrammid"
            >
              {[
                { id: 'zero-w', label: '0 W ELEKTRITA', sub: 'Null juhtmestikku' },
                { id: 'glow-10h', label: '10+ H HELENDUS', sub: 'Pikk järelkuma' },
                { id: 'uv-charge', label: 'PÄEVAVALGUS', sub: 'Looduslik laadimine' },
                { id: 'frost', label: 'KÜLMAKINDEL', sub: '-30 °C … +60 °C' },
                { id: 'hydro', label: 'HÜDROFOOBNE', sub: 'Vihma- ja soolakindel' },
                { id: 'breathable', label: 'HINGAV KIVI', sub: 'Auru läbilaskev' },
                { id: 'exterior', label: 'VÄLIS & SISE', sub: 'Fassaad ja interjöör' },
                { id: 'recycle', label: 'PP-05 ÄMBER', sub: 'Taaskasutatav korpus' },
              ].map((ic, idx) => {
                const col = idx % 4;
                const row = Math.floor(idx / 4);
                const x = col * 222;
                const y = row * 126;
                const fillTone = iconStyle === 'duotone' ? activeMarkColor : 'none';
                const fillAlpha = iconStyle === 'duotone' ? (isDark ? 0.16 : 0.08) : 0;

                return (
                  <g key={ic.id} transform={`translate(${x}, ${y})`}>
                    <rect
                      width="208"
                      height="112"
                      rx="6"
                      fill={stageAltBg}
                      stroke={borderTone}
                      strokeWidth="1"
                    />
                    {/* Outer 60° Hex/Diamond Frame */}
                    <g transform="translate(18, 22)">
                      <path
                        d={HEX_OUTLINE_PATH}
                        transform="scale(1.06)"
                        fill={fillTone}
                        fillOpacity={fillAlpha}
                        stroke={primaryInk}
                        strokeOpacity="0.45"
                        strokeWidth="1.4"
                      />

                      {ic.id === 'zero-w' && (
                        <path
                          d={OPEN_HEX_STAR_PATH}
                          transform="translate(13, 14) scale(0.56)"
                          fill={iconStyle === 'duotone' ? activeMarkColor : 'none'}
                          stroke={activeMarkColor}
                          strokeWidth="2.4"
                        />
                      )}

                      {ic.id === 'glow-10h' && (
                        <g stroke={activeMarkColor} strokeWidth="2" fill="none">
                          <path
                            d="M34 21 A13 13 0 1 0 34 45 A9.5 9.5 0 1 1 34 21 Z"
                            fill={iconStyle === 'duotone' ? activeMarkColor : 'none'}
                          />
                          <path
                            d={HEX_RHOMBUS_H}
                            transform="translate(31, 27) scale(0.24)"
                            fill={activeMarkColor}
                            stroke="none"
                          />
                        </g>
                      )}

                      {ic.id === 'uv-charge' && (
                        <g stroke={activeMarkColor} strokeWidth="1.8">
                          <path
                            d={HEX_RHOMBUS_V}
                            transform="translate(20, 19) scale(0.48)"
                            fill={iconStyle === 'duotone' ? activeMarkColor : 'none'}
                          />
                          <line x1="27.5" y1="12" x2="27.5" y2="16" />
                          <line x1="27.5" y1="50" x2="27.5" y2="54" />
                          <line x1="12" y1="24" x2="16" y2="26.5" />
                          <line x1="39" y1="39.5" x2="43" y2="42" />
                          <line x1="43" y1="24" x2="39" y2="26.5" />
                          <line x1="16" y1="39.5" x2="12" y2="42" />
                        </g>
                      )}

                      {ic.id === 'frost' && (
                        <g stroke={activeMarkColor} strokeWidth="1.8" strokeLinecap="round">
                          <line x1="27.5" y1="15" x2="27.5" y2="51" />
                          <line x1="12" y1="24" x2="43" y2="42" />
                          <line x1="43" y1="24" x2="12" y2="42" />
                          <path
                            d={HEX_RHOMBUS_H}
                            transform="translate(21, 29) scale(0.25)"
                            fill={activeMarkColor}
                            stroke="none"
                          />
                        </g>
                      )}

                      {ic.id === 'hydro' && (
                        <path
                          d="M27.5 15 L41 36 L27.5 51 L14 36 Z"
                          fill={iconStyle === 'duotone' ? activeMarkColor : 'none'}
                          fillOpacity={iconStyle === 'duotone' ? 0.85 : 0}
                          stroke={activeMarkColor}
                          strokeWidth="1.9"
                        />
                      )}

                      {ic.id === 'breathable' && (
                        <g fill="none" stroke={activeMarkColor} strokeWidth="2" strokeLinecap="round">
                          <path d="M14 27 L27.5 19 L41 27" />
                          <path d="M14 36 L27.5 28 L41 36" opacity="0.75" />
                          <path d="M14 45 L27.5 37 L41 45" opacity="0.45" />
                        </g>
                      )}

                      {ic.id === 'exterior' && (
                        <g>
                          <path
                            d={REFINED_ROOF_M_PATH}
                            transform="translate(11, 20) scale(0.98)"
                            fill={iconStyle === 'duotone' ? activeMarkColor : 'none'}
                            stroke={activeMarkColor}
                            strokeWidth="1.8"
                          />
                          <line
                            x1="12"
                            y1="47"
                            x2="43"
                            y2="47"
                            stroke={primaryInk}
                            strokeWidth="1.6"
                          />
                        </g>
                      )}

                      {ic.id === 'recycle' && (
                        <g fill="none" stroke={activeMarkColor} strokeWidth="2">
                          <polygon points="27.5,16 42,42 13,42" strokeLinejoin="miter" />
                          <path
                            d={HEX_RHOMBUS_H}
                            transform="translate(21, 30) scale(0.25)"
                            fill={activeMarkColor}
                            stroke="none"
                          />
                        </g>
                      )}
                    </g>

                    {/* Labels */}
                    <text
                      x="86"
                      y="52"
                      fill={primaryInk}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9.5"
                      fontWeight="600"
                      letterSpacing="1"
                    >
                      {ic.label}
                    </text>
                    <text
                      x="86"
                      y="69"
                      fill={mutedInk}
                      fontFamily="Manrope, sans-serif"
                      fontSize="10.5"
                    >
                      {ic.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------
          17. 60° ROMB-RUUMILAHENDUSED (NÄIDISTAHVEL, FASSAAD, MESSISEIN)
         ------------------------------------------------------------------- */}
      {showCategory('graphics') && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                17 · Arhitektuursed &amp; ruumilised rombilahendused
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                Müügisaali kivinäidiste romb-stend, fassaadi tähekaart ja messiboksi 60° sein
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex flex-wrap items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                {(
                  [
                    { id: 'sample-wall', label: 'Näidiste romb-stend' },
                    { id: 'facade-map', label: 'Fassaadi tähekaart' },
                    { id: 'expo-booth', label: 'Messiboksi 60° sein' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSpatialMode(m.id)}
                    className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      spatialMode === m.id
                        ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleDownload(spatialSvgRef.current, `spatial-${spatialMode}`, 'svg')}
                className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Laadi SVG</span>
              </button>
            </div>
          </div>

          <div
            className="p-6 sm:p-8 transition-colors"
            style={{ backgroundColor: stageBg }}
          >
            <div
              className="rounded-lg border overflow-hidden"
              style={{ borderColor: borderTone }}
            >
              <svg
                ref={spatialSvgRef}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 920 310"
                className="w-full h-auto block"
                shapeRendering="geometricPrecision"
                role="img"
                aria-label="Million Glow 60° ruumilahendus"
              >
                <rect width="920" height="310" fill={isDark ? '#07090D' : '#EFEFE9'} />

                {spatialMode === 'sample-wall' && (
                  <g>
                    {/* Showroom Wall Header */}
                    <text
                      x="40"
                      y="44"
                      fill={mutedInk}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9.5"
                      letterSpacing="2"
                    >
                      SHOWROOM · 60° MAGNETIGA KIVINÄIDISTE ROMB-STEND
                    </text>
                    <g transform="translate(40, 60)">
                      <g transform="scale(0.56)" fill={activeMarkColor}>
                        <path d={OPEN_HEX_M_PATH} />
                        <path d={OPEN_HEX_W_PATH} />
                      </g>
                      <GeometricWordmarkGroup
                        fill={primaryInk}
                        transform="translate(40, 10) scale(0.6)"
                      />
                    </g>
                    <text
                      x="40"
                      y="132"
                      fill={mutedInk}
                      fontFamily="Manrope, sans-serif"
                      fontSize="12"
                    >
                      Iga tootesarja päris kivinäidis kinnitub magnetiga 60° teemantplaadina.
                    </text>
                    <text
                      x="40"
                      y="152"
                      fill={mutedInk}
                      fontFamily="Manrope, sans-serif"
                      fontSize="12"
                    >
                      Klient saab rombi seinalt maha võtta ja vaadata nii päevavalguses kui pimedas.
                    </text>

                    {/* Isometric Tessellated 60° Diamond Stone Sample Tiles */}
                    <g transform="translate(430, 32)">
                      {[
                        { x: 112, y: 0, code: 'M7', tone: 'Micro-Fine', fill: '#D9D8D0', ink: '#101820', glow: false },
                        { x: 224, y: 0, code: 'M9', tone: 'Biały 2', fill: '#E8E7E0', ink: '#101820', glow: false },
                        { x: 56, y: 70, code: 'M10', tone: 'Czarny 0', fill: '#14181E', ink: '#F4F4F0', glow: true },
                        { x: 168, y: 70, code: 'FS', tone: 'Firefly', fill: '#0C1219', ink: nightAccentHex, glow: true },
                        { x: 280, y: 70, code: 'M12', tone: 'Granite', fill: '#2B3038', ink: '#F4F4F0', glow: false },
                        { x: 112, y: 140, code: 'G2', tone: 'Tähevuuk', fill: '#181E26', ink: nightAccentHex, glow: true },
                        { x: 224, y: 140, code: 'S1', tone: 'Hydro-UV', fill: '#22272F', ink: '#F4F4F0', glow: false },
                      ].map((t) => (
                        <g key={t.code} transform={`translate(${t.x}, ${t.y})`}>
                          <path
                            d="M52 0 L104 64 L52 128 L0 64 Z"
                            fill={t.fill}
                            stroke={t.glow && isDark ? nightAccentHex : borderTone}
                            strokeWidth={t.glow && isDark ? '1.6' : '1.1'}
                          />
                          {/* Subtle mineral sparkle grains on dark glow tiles */}
                          {t.glow && (
                            <g fill={nightAccentHex} opacity={isDark ? 0.85 : 0.35}>
                              <circle cx="38" cy="42" r="1.4" />
                              <circle cx="66" cy="46" r="1.1" />
                              <circle cx="48" cy="86" r="1.2" />
                              <circle cx="64" cy="78" r="1.5" />
                            </g>
                          )}
                          <text
                            x="52"
                            y="63"
                            textAnchor="middle"
                            fill={t.ink}
                            fontFamily="Montserrat, sans-serif"
                            fontSize="14"
                            fontWeight="600"
                          >
                            {t.code}
                          </text>
                          <text
                            x="52"
                            y="78"
                            textAnchor="middle"
                            fill={t.ink}
                            opacity="0.72"
                            fontFamily="JetBrains Mono, monospace"
                            fontSize="7.5"
                          >
                            {t.tone}
                          </text>
                        </g>
                      ))}
                    </g>

                    {/* Legend Footer */}
                    <text
                      x="40"
                      y="274"
                      fill={activeMarkColor}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9"
                      letterSpacing="1.6"
                    >
                      MODULAARNE PLAADIMÕÕT: 180 × 220 MM · 60° MAGNETSTEND ARHITEKTUURIBÜROODELE
                    </text>
                  </g>
                )}

                {spatialMode === 'facade-map' && (
                  <g>
                    {/* Night Architectural Elevation Background */}
                    <rect width="920" height="310" fill="#06080C" />
                    {/* Subtle ground horizon */}
                    <line x1="0" y1="262" x2="920" y2="262" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />

                    {/* Modernist Monolithic Facade Massing with M10 Dark Mineral Plaster */}
                    <rect x="76" y="54" width="520" height="208" fill="#11151B" stroke="rgba(255,255,255,0.12)" />
                    {/* Architectural Window Openings */}
                    <rect x="112" y="96" width="84" height="114" fill="#070A0F" stroke="rgba(255,255,255,0.1)" />
                    <rect x="478" y="96" width="84" height="114" fill="#070A0F" stroke="rgba(255,255,255,0.1)" />

                    {/* Central 60° Rhombus Photoluminescent Panel Field (M10 + M9) */}
                    <g transform="translate(220, 74)">
                      {[0, 1, 2, 3].map((row) =>
                        [0, 1, 2, 3, 4].map((col) => {
                          const cx = col * 44 + (row % 2 === 1 ? 22 : 0);
                          const cy = row * 38;
                          const lit = (row + col) % 3 === 0 || (row === 1 && col === 2);
                          return (
                            <g key={`${row}-${col}`} transform={`translate(${cx}, ${cy})`}>
                              <path
                                d={HEX_RHOMBUS_H}
                                transform="scale(0.8)"
                                fill={lit ? nightAccentHex : 'none'}
                                fillOpacity={lit ? 0.16 : 0}
                                stroke={lit ? nightAccentHex : 'rgba(255,255,255,0.12)'}
                                strokeWidth="0.9"
                              />
                              {lit && (
                                <circle cx="21" cy="13" r="1.4" fill={nightAccentHex} />
                              )}
                            </g>
                          );
                        })
                      )}
                    </g>

                    {/* Architectural Callouts on Right */}
                    <g transform="translate(636, 72)">
                      <text
                        x="0"
                        y="12"
                        fill={nightAccentHex}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="9"
                        letterSpacing="1.8"
                      >
                        FASSAADISÜSTEEM M10 + M12
                      </text>
                      <text
                        x="0"
                        y="38"
                        fill="#F4F4F0"
                        fontFamily="Montserrat, sans-serif"
                        fontSize="16"
                        fontWeight="400"
                      >
                        60° Tähekaart fassaadil
                      </text>
                      <text
                        x="0"
                        y="64"
                        fill="#96A0AB"
                        fontFamily="Manrope, sans-serif"
                        fontSize="11"
                      >
                        Trafarett- või paneeljaotus loob
                      </text>
                      <text
                        x="0"
                        y="81"
                        fill="#96A0AB"
                        fontFamily="Manrope, sans-serif"
                        fontSize="11"
                      >
                        päeval rahuliku kivifaktuuri ja
                      </text>
                      <text
                        x="0"
                        y="98"
                        fill="#96A0AB"
                        fontFamily="Manrope, sans-serif"
                        fontSize="11"
                      >
                        öösel 0 W tähistaeva rütmi.
                      </text>
                      <line x1="0" y1="122" x2="236" y2="122" stroke="rgba(255,255,255,0.12)" />
                      <text
                        x="0"
                        y="146"
                        fill="#96A0AB"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="8.5"
                      >
                        P1 KRUNT → M10 KROHV → S1 KAITSE
                      </text>
                      <text
                        x="0"
                        y="166"
                        fill={nightAccentHex}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="8.5"
                      >
                        {accentMeta.label.toUpperCase()} ({accentMeta.code}) · 0 W
                      </text>
                    </g>
                  </g>
                )}

                {spatialMode === 'expo-booth' && (
                  <g>
                    {/* Trade Show Booth Dark Obsidian Backwall */}
                    <rect width="920" height="310" fill="#080A0E" />
                    {/* Left & Right booth framing walls */}
                    <rect x="44" y="28" width="832" height="238" fill="#0E1218" stroke="rgba(255,255,255,0.14)" />
                    {/* Oversized 60° Open Hex Supergraphic Contour on Right Wall */}
                    <g
                      transform="translate(566, 36) scale(3.5)"
                      fill="none"
                      stroke={nightAccentHex}
                      strokeWidth="0.32"
                      opacity="0.32"
                    >
                      <path d={OPEN_HEX_M_PATH} />
                      <path d={OPEN_HEX_W_PATH} />
                    </g>

                    {/* Booth Hero Logo Lockup */}
                    <g transform="translate(84, 62)">
                      <g transform="scale(0.85)" fill={nightAccentHex}>
                        <path d={OPEN_HEX_M_PATH} />
                        <path d={OPEN_HEX_W_PATH} />
                      </g>
                      <GeometricWordmarkGroup
                        fill="#F4F4F0"
                        transform="translate(62, 16) scale(0.92)"
                      />
                      <text
                        x="62"
                        y="52"
                        fill="#96A0AB"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="9.5"
                        letterSpacing="2.4"
                      >
                        AWAKE THE NIGHT · 0 W LUMINOUS STONE ARCHITECTURE
                      </text>
                    </g>

                    {/* Center Plinth with 3 Stacked Black 15 kg Buckets */}
                    <rect x="84" y="214" width="380" height="52" fill="#050608" stroke="rgba(255,255,255,0.14)" />
                    <text
                      x="104"
                      y="244"
                      fill="#96A0AB"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9"
                      letterSpacing="1.8"
                    >
                      M7 · M9 · M10 · M12 · FS · P1 · S1 · G2
                    </text>

                    {[0, 1, 2].map((b) => {
                      const bx = 112 + b * 104;
                      const label = b === 0 ? 'M10' : b === 1 ? 'M9' : 'M12';
                      return (
                        <g key={label} transform={`translate(${bx}, 148)`}>
                          <path d="M4 10 L10 66 H66 L72 10 Z" fill="#12161C" stroke="rgba(255,255,255,0.16)" />
                          <rect x="0" y="2" width="76" height="9" rx="2" fill="#1C222B" />
                          <path
                            d={HEX_RHOMBUS_H}
                            transform="translate(26, 20) scale(0.45)"
                            fill={nightAccentHex}
                          />
                          <text
                            x="38"
                            y="49"
                            textAnchor="middle"
                            fill="#F4F4F0"
                            fontFamily="Montserrat, sans-serif"
                            fontSize="11"
                            fontWeight="600"
                          >
                            {label}
                          </text>
                          <text
                            x="38"
                            y="60"
                            textAnchor="middle"
                            fill="#96A0AB"
                            fontFamily="JetBrains Mono, monospace"
                            fontSize="6.5"
                          >
                            15 KG
                          </text>
                        </g>
                      );
                    })}

                    {/* Booth Floor */}
                    <rect x="0" y="266" width="920" height="44" fill="#040507" />
                    <line x1="0" y1="266" x2="920" y2="266" stroke="rgba(255,255,255,0.18)" />
                  </g>
                )}
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------
          18. MUSTA PAKENDIPEREKONNA RIVI (15 KG, 5 KG, 5 L KANISTER, 1 KG PURK, NÄIDISKARP)
         ------------------------------------------------------------------- */}
      {showCategory('packaging') && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                18 · Musta pakendiperekonna tervikrivi (5 formaati)
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                Ühtne must pakendikeel: 15 kg ämber, 5 kg väike ämber, 5 L kanister, 1 kg purk ja näidiskarp
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setFamilyStyle('iml-obsidian')}
                  className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    familyStyle === 'iml-obsidian'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  IML Must-mustal
                </button>
                <button
                  type="button"
                  onClick={() => setFamilyStyle('day-night-band')}
                  className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    familyStyle === 'day-night-band'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  60° Päev/Öö vöö
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleDownload(familySvgRef.current, `black-packaging-family-${familyStyle}`, 'svg')
                }
                className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pakendipere SVG</span>
              </button>
            </div>
          </div>

          <div
            className="p-6 sm:p-8 transition-colors"
            style={{ backgroundColor: stageBg }}
          >
            <div
              className="rounded-lg border overflow-hidden"
              style={{ borderColor: borderTone }}
            >
              <svg
                ref={familySvgRef}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 960 320"
                className="w-full h-auto block"
                shapeRendering="geometricPrecision"
                role="img"
                aria-label="Million Glow musta pakendiperekonna 5 formaati"
              >
                <defs>
                  <linearGradient id="fam-black-cyl" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#080A0D" />
                    <stop offset="22%" stopColor="#1E242C" />
                    <stop offset="48%" stopColor="#101419" />
                    <stop offset="82%" stopColor="#090B0E" />
                    <stop offset="100%" stopColor="#14181F" />
                  </linearGradient>
                  <linearGradient id="fam-shade" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#000" stopOpacity="0.4" />
                    <stop offset="25%" stopColor="#FFF" stopOpacity="0.08" />
                    <stop offset="75%" stopColor="#000" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#000" stopOpacity="0.48" />
                  </linearGradient>
                </defs>

                {/* Studio Gallery Backdrop */}
                <rect width="960" height="320" fill={isDark ? '#0B0E14' : '#EAEAE4'} />
                {/* Studio Horizon Floor */}
                <rect x="0" y="254" width="960" height="66" fill={isDark ? '#06080B' : '#DFDFD7'} />
                <line x1="0" y1="254" x2="960" y2="254" stroke={borderTone} strokeWidth="1" />

                {/* 1. 15 KG MUST KROHVIÄMBER (M10) */}
                <g transform="translate(52, 60)">
                  <ellipse cx="92" cy="198" rx="82" ry="11" fill="rgba(0,0,0,0.42)" />
                  <path d="M12 22 L24 192 Q92 206 160 192 L172 22 Z" fill="url(#fam-black-cyl)" />
                  <rect x="6" y="8" width="172" height="18" rx="4" fill="#1A2028" stroke="rgba(255,255,255,0.14)" />
                  {/* Label */}
                  <rect x="24" y="48" width="136" height="126" fill="#090B0E" />
                  {isSplitFamily && (
                    <>
                      <polygon points="24,132 160,104 160,174 24,174" fill={stoneBg} />
                      <line x1="24" y1="132" x2="160" y2="104" stroke={nightAccentHex} strokeWidth="1.6" />
                    </>
                  )}
                  <g transform="translate(76, 58) scale(0.55)" fill={nightAccentHex}>
                    <path d={OPEN_HEX_M_PATH} />
                    <path d={OPEN_HEX_W_PATH} />
                  </g>
                  <path
                    d={REFINED_ROOF_M_PATH}
                    transform="translate(46, 126) scale(1.1)"
                    fill={isSplitFamily ? stoneInk : nightAccentHex}
                  />
                  <text
                    x="88"
                    y="151"
                    fill={isSplitFamily ? stoneInk : '#F4F4F0'}
                    fontFamily="Montserrat, sans-serif"
                    fontSize="28"
                    fontWeight="600"
                  >
                    10
                  </text>
                  <text
                    x="92"
                    y="167"
                    textAnchor="middle"
                    fill={isSplitFamily ? stoneMuted : '#96A0AB'}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="7"
                  >
                    15 KG · CZARNY 0
                  </text>
                  <rect x="24" y="48" width="136" height="126" fill="url(#fam-shade)" />
                  <text
                    x="92"
                    y="224"
                    textAnchor="middle"
                    fill={primaryInk}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="9"
                    fontWeight="600"
                  >
                    15 KG · M10 / M9 / M12
                  </text>
                  <text
                    x="92"
                    y="238"
                    textAnchor="middle"
                    fill={mutedInk}
                    fontFamily="Manrope, sans-serif"
                    fontSize="9.5"
                  >
                    Must PP fassaadiämber
                  </text>
                </g>

                {/* 2. 5 KG VÄIKE MUST ÄMBER (M7 / G2) */}
                <g transform="translate(264, 114)">
                  <ellipse cx="64" cy="144" rx="58" ry="8" fill="rgba(0,0,0,0.4)" />
                  <path d="M10 18 L18 140 Q64 150 110 140 L118 18 Z" fill="url(#fam-black-cyl)" />
                  <rect x="5" y="6" width="118" height="14" rx="3" fill="#1C222B" stroke="rgba(255,255,255,0.14)" />
                  <rect x="19" y="36" width="90" height="90" fill="#090B0E" />
                  {isSplitFamily && (
                    <>
                      <polygon points="19,94 109,76 109,126 19,126" fill={stoneBg} />
                      <line x1="19" y1="94" x2="109" y2="76" stroke={nightAccentHex} strokeWidth="1.4" />
                    </>
                  )}
                  <path
                    d={HEX_RHOMBUS_H}
                    transform="translate(51, 46) scale(0.5)"
                    fill={nightAccentHex}
                  />
                  <text
                    x="64"
                    y="104"
                    textAnchor="middle"
                    fill={isSplitFamily ? stoneInk : '#F4F4F0'}
                    fontFamily="Montserrat, sans-serif"
                    fontSize="22"
                    fontWeight="600"
                  >
                    M7
                  </text>
                  <text
                    x="64"
                    y="118"
                    textAnchor="middle"
                    fill={isSplitFamily ? stoneMuted : '#96A0AB'}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="6.5"
                  >
                    5 KG · MICRO-FINE
                  </text>
                  <rect x="19" y="36" width="90" height="90" fill="url(#fam-shade)" />
                  <text
                    x="64"
                    y="170"
                    textAnchor="middle"
                    fill={primaryInk}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="9"
                    fontWeight="600"
                  >
                    5 KG · M7 / G2
                  </text>
                  <text
                    x="64"
                    y="184"
                    textAnchor="middle"
                    fill={mutedInk}
                    fontFamily="Manrope, sans-serif"
                    fontSize="9.5"
                  >
                    Sisekivi &amp; tähevuuk
                  </text>
                </g>

                {/* 3. 5 L MUST HDPE KANISTER (P1 / S1) */}
                <g transform="translate(426, 76)">
                  <ellipse cx="64" cy="182" rx="58" ry="8" fill="rgba(0,0,0,0.4)" />
                  {/* Cap + Handle Cutout */}
                  <rect x="20" y="6" width="24" height="14" rx="2" fill="#232933" stroke="rgba(255,255,255,0.16)" />
                  <path
                    d="M14 26 Q14 18 24 18 H98 Q116 18 116 36 V174 Q116 184 106 184 H22 Q14 184 14 174 Z"
                    fill="url(#fam-black-cyl)"
                    stroke="rgba(255,255,255,0.12)"
                  />
                  {/* Molded Canister Handle Void */}
                  <rect
                    x="74"
                    y="28"
                    width="26"
                    height="40"
                    rx="6"
                    fill={isDark ? '#0B0E14' : '#EAEAE4'}
                    stroke="rgba(255,255,255,0.12)"
                  />
                  {/* Front 60° Label */}
                  <rect x="22" y="78" width="84" height="92" rx="2" fill={isSplitFamily ? stoneBg : '#090B0E'} stroke={isSplitFamily ? stoneInk : nightAccentHex} strokeWidth="0.9" />
                  <path
                    d={HEX_OUTLINE_PATH}
                    transform="translate(46, 86) scale(0.68)"
                    fill="none"
                    stroke={isSplitFamily ? stoneInk : nightAccentHex}
                    strokeWidth="2.4"
                  />
                  <text
                    x="64"
                    y="147"
                    textAnchor="middle"
                    fill={isSplitFamily ? stoneInk : '#F4F4F0'}
                    fontFamily="Montserrat, sans-serif"
                    fontSize="20"
                    fontWeight="600"
                  >
                    P1 · S1
                  </text>
                  <text
                    x="64"
                    y="161"
                    textAnchor="middle"
                    fill={isSplitFamily ? stoneMuted : '#96A0AB'}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="6.5"
                  >
                    5 L · PRIMER / SEAL
                  </text>
                  <text
                    x="64"
                    y="208"
                    textAnchor="middle"
                    fill={primaryInk}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="9"
                    fontWeight="600"
                  >
                    5 L · P1 / S1
                  </text>
                  <text
                    x="64"
                    y="222"
                    textAnchor="middle"
                    fill={mutedInk}
                    fontFamily="Manrope, sans-serif"
                    fontSize="9.5"
                  >
                    Must HDPE kanister
                  </text>
                </g>

                {/* 4. 1 KG MUST METALLPURK (FIREFLY STONES) */}
                <g transform="translate(592, 134)">
                  <ellipse cx="48" cy="124" rx="44" ry="7" fill="rgba(0,0,0,0.38)" />
                  <rect x="8" y="14" width="80" height="108" rx="4" fill="url(#fam-black-cyl)" stroke="rgba(255,255,255,0.12)" />
                  <rect x="6" y="6" width="84" height="12" rx="3" fill="#232932" stroke="rgba(255,255,255,0.18)" />
                  {/* 60° Diamond Window on Tin */}
                  <polygon
                    points="48,30 74,62 48,94 22,62"
                    fill="#05070A"
                    stroke={nightAccentHex}
                    strokeWidth="1.4"
                  />
                  <path
                    d={OPEN_HEX_STAR_PATH}
                    transform="translate(36, 48) scale(0.46)"
                    fill={nightAccentHex}
                  />
                  <text
                    x="48"
                    y="112"
                    textAnchor="middle"
                    fill="#F4F4F0"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="7"
                    letterSpacing="1.2"
                  >
                    FS · 1 KG
                  </text>
                  <text
                    x="48"
                    y="150"
                    textAnchor="middle"
                    fill={primaryInk}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="9"
                    fontWeight="600"
                  >
                    1 KG · FS
                  </text>
                  <text
                    x="48"
                    y="164"
                    textAnchor="middle"
                    fill={mutedInk}
                    fontFamily="Manrope, sans-serif"
                    fontSize="9.5"
                  >
                    Firefly metallpurk
                  </text>
                </g>

                {/* 5. ARHITEKTI 60° NÄIDISKARP (MW) */}
                <g transform="translate(730, 146)">
                  <ellipse cx="88" cy="112" rx="86" ry="9" fill="rgba(0,0,0,0.4)" />
                  {/* Flat architectural gift/sample box */}
                  <rect
                    x="8"
                    y="12"
                    width="160"
                    height="98"
                    rx="3"
                    fill={isSplitFamily ? stoneBg : '#0B0D11'}
                    stroke={isSplitFamily ? stoneInk : 'rgba(255,255,255,0.18)'}
                    strokeWidth="1.2"
                  />
                  {/* 60° Diagonal ribbon seal across corner */}
                  <polygon
                    points="126,12 168,12 168,54"
                    fill={isSplitFamily ? stoneInk : nightAccentHex}
                    opacity={isSplitFamily ? 0.9 : 0.22}
                  />
                  <g transform="translate(26, 30)">
                    <path
                      d={REFINED_ROOF_M_PATH}
                      transform="scale(0.92)"
                      fill={isSplitFamily ? stoneInk : nightAccentHex}
                    />
                    <path
                      d={REFINED_CRADLE_W_PATH}
                      transform="translate(38, 0) scale(0.92)"
                      fill={isSplitFamily ? stoneInk : '#F4F4F0'}
                    />
                  </g>
                  <text
                    x="26"
                    y="76"
                    fill={isSplitFamily ? stoneInk : '#F4F4F0'}
                    fontFamily="Montserrat, sans-serif"
                    fontSize="10"
                    fontWeight="600"
                    letterSpacing="1.6"
                  >
                    SAMPLE KIT
                  </text>
                  <text
                    x="26"
                    y="91"
                    fill={isSplitFamily ? stoneMuted : '#96A0AB'}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="7"
                  >
                    M7 · M9 · M10 · M12 · FS
                  </text>

                  <text
                    x="88"
                    y="138"
                    textAnchor="middle"
                    fill={primaryInk}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="9"
                    fontWeight="600"
                  >
                    MW · NÄIDISKARP
                  </text>
                  <text
                    x="88"
                    y="152"
                    textAnchor="middle"
                    fill={mutedInk}
                    fontFamily="Manrope, sans-serif"
                    fontSize="9.5"
                  >
                    Arhitekti 60° komplekt
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
