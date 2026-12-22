import React, { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import {
  OPEN_HEX_M_PATH,
  OPEN_HEX_STAR_PATH,
  OPEN_HEX_W_PATH,
  REFINED_CRADLE_W_PATH,
  REFINED_ROOF_M_PATH,
} from './GeometricTypography';
import {
  GLOW_ACCENTS,
  GlowAccent,
  LogoInkTone,
  MillionGlowLogoSvg,
  SurfaceTheme,
} from './MillionGlowLogos';
import { ResilientImage } from './MockupShowcase';

const HEX_RHOMBUS_H = 'M26 0L52 16L26 32L0 16Z';
const HEX_RHOMBUS_V = 'M16 0L32 26L16 52L0 26Z';
const HEX_OUTLINE_PATH = 'M26 1L51 16.4V47.6L26 63L1 47.6V16.4L26 1Z';

export interface RhombusExtraProps {
  showCategory: (itemCategory: 'letters' | 'submarks' | 'graphics' | 'packaging') => boolean;
  isDark: boolean;
  stageBg: string;
  stageAltBg: string;
  primaryInk: string;
  mutedInk: string;
  borderTone: string;
  nightAccentHex: string;
  activeMarkColor: string;
  logoTheme: SurfaceTheme;
  glowAccent: GlowAccent;
  logoInk: LogoInkTone;
  handleDownload: (svgEl: SVGSVGElement | null, name: string, format: 'svg' | 'png') => void;
}

export const RhombusPackagingGraphicsExtra: React.FC<RhombusExtraProps> = ({
  showCategory,
  isDark,
  stageBg,
  stageAltBg,
  primaryInk,
  mutedInk,
  borderTone,
  nightAccentHex,
  activeMarkColor,
  logoTheme,
  glowAccent,
  logoInk,
  handleDownload,
}) => {
  // 09: Seal & Tape state
  const [sealVariant, setSealVariant] = useState<'long' | 'diamond' | 'perforated'>('long');
  // 10: Bucket vs Pouch state
  const [packFormat, setPackFormat] = useState<'bucket' | 'pouch'>('bucket');
  // 11: Infographic glow hours state
  const [glowHours, setGlowHours] = useState<6 | 8 | 10 | 12>(10);
  // 12: Photo frame mode
  const [frameMode, setFrameMode] = useState<'diptych' | 'brackets' | 'hex-mask'>('diptych');
  // 13: Tactile finish simulator
  const [printFinish, setPrintFinish] = useState<'emboss' | 'spot-uv' | 'foil'>('foil');
  // 14: Architectural frieze style
  const [friezeStyle, setFriezeStyle] = useState<'chain' | 'rhythm' | 'star-band' | 'mw-crest'>('chain');

  const sealSvgRef = useRef<SVGSVGElement | null>(null);
  const tapeSvgRef = useRef<SVGSVGElement | null>(null);
  const wrapSvgRef = useRef<SVGSVGElement | null>(null);
  const infoSvgRef = useRef<SVGSVGElement | null>(null);
  const frameSvgRef = useRef<SVGSVGElement | null>(null);
  const printSvgRef = useRef<SVGSVGElement | null>(null);
  const friezeSvgRef = useRef<SVGSVGElement | null>(null);

  const glowAccentLabel =
    GLOW_ACCENTS.find((g) => g.id === glowAccent)?.label.toUpperCase() ?? 'LAGOON';
  const filledSteps = Math.round((glowHours / 12) * 8);

  return (
    <>
      {/* -------------------------------------------------------------------
          09. PAKENDI TURVAKLEEBIS JA KARBISULGUR + BRÄNDITEIP
         ------------------------------------------------------------------- */}
      {showCategory('packaging') && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                09 · Pakendi turvakleebis &amp; pakketeip
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                60° karbisulgur (Tamper Seal) ja korduv romb-pakketeip
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                {(
                  [
                    { id: 'long', label: 'Pikk pitser' },
                    { id: 'diamond', label: 'Teemant-klapp' },
                    { id: 'perforated', label: 'Perforeeritud' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSealVariant(opt.id)}
                    className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      sealVariant === opt.id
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
                onClick={() => handleDownload(sealSvgRef.current, `seal-${sealVariant}`, 'svg')}
                className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kleebis SVG</span>
              </button>
              <button
                type="button"
                onClick={() => handleDownload(tapeSvgRef.current, 'packing-tape-60deg', 'svg')}
                className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Teip SVG</span>
              </button>
            </div>
          </div>

          <div
            className="p-6 sm:p-8 space-y-6 transition-colors"
            style={{ backgroundColor: stageBg }}
          >
            {/* Top Row: Fold-Over Box Seal Sticker */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div
                className="lg:col-span-7 rounded-lg border p-6 flex items-center justify-center min-h-[220px]"
                style={{ backgroundColor: stageAltBg, borderColor: borderTone }}
              >
                <svg
                  ref={sealSvgRef}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 360 176"
                  className="w-full max-w-[360px] h-auto"
                  shapeRendering="geometricPrecision"
                >
                  {/* Simulated Box Lid Edge Line */}
                  <line
                    x1="12"
                    y1="88"
                    x2="348"
                    y2="88"
                    stroke={borderTone}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <text
                    x="18"
                    y="80"
                    fill={mutedInk}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="8"
                    letterSpacing="1.4"
                  >
                    KARBI KAANE MURDEJOON
                  </text>

                  {sealVariant === 'long' && (
                    <g transform="translate(132, 10)">
                      {/* Elongated 60° Hexagonal Tamper Seal */}
                      <path
                        d="M48 0L96 28V128L48 156L0 128V28L48 0Z"
                        fill={isDark ? '#050505' : '#FFFFFF'}
                        stroke={activeMarkColor}
                        strokeWidth="1.5"
                      />
                      <line
                        x1="8"
                        y1="78"
                        x2="88"
                        y2="78"
                        stroke={borderTone}
                        strokeWidth="0.8"
                        strokeDasharray="2 3"
                      />
                      <g transform="translate(29, 20) scale(0.73)" fill={activeMarkColor}>
                        <path d={OPEN_HEX_M_PATH} />
                        <path d={OPEN_HEX_W_PATH} />
                      </g>
                      <text
                        x="48"
                        y="100"
                        textAnchor="middle"
                        fill={primaryInk}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="7.8"
                        fontWeight="600"
                        letterSpacing="1.6"
                      >
                        SEALED STONE
                      </text>
                      <text
                        x="48"
                        y="114"
                        textAnchor="middle"
                        fill={mutedInk}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="6.6"
                        fontWeight="600"
                        letterSpacing="1.4"
                      >
                        AWAKE THE NIGHT
                      </text>
                      <path
                        d={HEX_RHOMBUS_H}
                        transform="translate(40, 126) scale(0.31)"
                        fill={activeMarkColor}
                      />
                    </g>
                  )}

                  {sealVariant === 'diamond' && (
                    <g transform="translate(112, 14)">
                      <path
                        d="M68 0L136 74L68 148L0 74Z"
                        fill={isDark ? '#050505' : '#FFFFFF'}
                        stroke={activeMarkColor}
                        strokeWidth="1.6"
                      />
                      <path
                        d="M68 10L126 74L68 138L10 74Z"
                        fill="none"
                        stroke={borderTone}
                        strokeWidth="0.8"
                      />
                      <path
                        d={OPEN_HEX_STAR_PATH}
                        transform="translate(49, 26) scale(0.73)"
                        fill={activeMarkColor}
                      />
                      <text
                        x="68"
                        y="94"
                        textAnchor="middle"
                        fill={primaryInk}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="8.2"
                        fontWeight="600"
                        letterSpacing="1.8"
                      >
                        0 W · MINERAL
                      </text>
                      <text
                        x="68"
                        y="108"
                        textAnchor="middle"
                        fill={mutedInk}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="6.5"
                        letterSpacing="1.4"
                      >
                        MILLION GLOW
                      </text>
                    </g>
                  )}

                  {sealVariant === 'perforated' && (
                    <g transform="translate(54, 46)">
                      <path
                        d="M18 0H234L252 42L234 84H18L0 42L18 0Z"
                        fill={isDark ? '#050505' : '#FFFFFF'}
                        stroke={activeMarkColor}
                        strokeWidth="1.4"
                      />
                      {/* Perforation tear teeth along vertical center */}
                      <line
                        x1="126"
                        y1="4"
                        x2="126"
                        y2="80"
                        stroke={activeMarkColor}
                        strokeWidth="1.1"
                        strokeDasharray="3 4"
                      />
                      <g transform="translate(26, 20) scale(0.68)" fill={activeMarkColor}>
                        <path d={OPEN_HEX_M_PATH} />
                        <path d={OPEN_HEX_W_PATH} />
                      </g>
                      <text
                        x="72"
                        y="39"
                        fill={primaryInk}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="8.5"
                        fontWeight="600"
                        letterSpacing="1.6"
                      >
                        M10
                      </text>
                      <text
                        x="72"
                        y="52"
                        fill={mutedInk}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="6.5"
                      >
                        BATCH 26
                      </text>
                      <text
                        x="144"
                        y="38"
                        fill={primaryInk}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="7.4"
                        fontWeight="600"
                        letterSpacing="1.4"
                      >
                        AVAMISEKS REBI
                      </text>
                      <text
                        x="144"
                        y="52"
                        fill={mutedInk}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="6.8"
                        letterSpacing="1.2"
                      >
                        AWAKE THE NIGHT
                      </text>
                    </g>
                  )}
                </svg>
              </div>

              <div className="lg:col-span-5 space-y-2.5">
                <div className="font-mono-spec text-[11px]" style={{ color: activeMarkColor }}>
                  UNBOXING &amp; E-POE SAADETISED
                </div>
                <h4 className="text-base font-medium" style={{ color: primaryInk }}>
                  60° nurga all lõigatud sulgur hoiab karbi suletuna ja annab kohese käsitöötunde
                </h4>
                <p className="text-xs leading-relaxed" style={{ color: mutedInk }}>
                  Tavapärase ümmarguse kleebise asemel kordab 60° kuusnurkne või rombikujuline sulgur täpselt Open Hex logo kaldenurka. Murdejoon läbib sümmeetriliselt tähe kesktelge.
                </p>
              </div>
            </div>

            {/* Bottom Row: Repeating 60° Packaging Tape Strip */}
            <div className="space-y-2">
              <div className="font-mono-spec text-[10px]" style={{ color: mutedInk }}>
                50 MM PAKKETEIP · KORDUV 60° ROMBIRÜTM
              </div>
              <div
                className="rounded-md border overflow-hidden"
                style={{ borderColor: borderTone }}
              >
                <svg
                  ref={tapeSvgRef}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 960 68"
                  className="w-full h-14 sm:h-16 block"
                  preserveAspectRatio="xMidYMid slice"
                  shapeRendering="geometricPrecision"
                >
                  <rect
                    width="960"
                    height="68"
                    fill={isDark ? '#0B0F14' : '#EAEAE4'}
                  />
                  {/* Top & bottom subtle hairline rails */}
                  <line x1="0" y1="7" x2="960" y2="7" stroke={borderTone} strokeWidth="0.8" />
                  <line x1="0" y1="61" x2="960" y2="61" stroke={borderTone} strokeWidth="0.8" />

                  {[0, 240, 480, 720].map((offset) => (
                    <g key={offset} transform={`translate(${offset}, 0)`}>
                      <g transform="translate(18, 17) scale(0.52)" fill={activeMarkColor}>
                        <path d={OPEN_HEX_M_PATH} />
                        <path d={OPEN_HEX_W_PATH} />
                      </g>
                      <text
                        x="56"
                        y="38"
                        fill={primaryInk}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="11.5"
                        fontWeight="600"
                        letterSpacing="3.4"
                      >
                        MILLION GLOW
                      </text>
                      <path
                        d={HEX_RHOMBUS_H}
                        transform="translate(194, 28) scale(0.38)"
                        fill={activeMarkColor}
                      />
                      <path
                        d={HEX_RHOMBUS_H}
                        transform="translate(216, 28) scale(0.38)"
                        fill="none"
                        stroke={primaryInk}
                        strokeWidth="2.4"
                        opacity="0.45"
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------
          10. ÄMBRI 360° VÖÖ-ETIKETT & FIREFLY STONES AKNAGA PÜSTKOTT
         ------------------------------------------------------------------- */}
      {showCategory('packaging') && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                10 · Tootepakendi etikett &amp; aknaga püstkott
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                25 kg krohviämbri ümbermõõdu vöö-etikett ja 60° romb-aknaga Firefly Stones kott
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setPackFormat('bucket')}
                  className={`px-3 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    packFormat === 'bucket'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  25 kg ämbri vöö-etikett
                </button>
                <button
                  type="button"
                  onClick={() => setPackFormat('pouch')}
                  className={`px-3 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    packFormat === 'pouch'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Firefly Stones püstkott
                </button>
              </div>
              {packFormat === 'bucket' && (
                <button
                  type="button"
                  onClick={() => handleDownload(wrapSvgRef.current, 'bucket-wrap-label', 'svg')}
                  className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Etikett SVG</span>
                </button>
              )}
            </div>
          </div>

          <div
            className="p-6 sm:p-8 transition-colors"
            style={{ backgroundColor: stageBg }}
          >
            {packFormat === 'bucket' ? (
              <div
                className="rounded-lg border overflow-hidden"
                style={{ borderColor: borderTone }}
              >
                <svg
                  ref={wrapSvgRef}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 920 260"
                  className="w-full h-auto block"
                  shapeRendering="geometricPrecision"
                >
                  <rect width="920" height="260" fill={stageAltBg} />

                  {/* Left Panel: Architectural Diagonal 60° Color Band + Big M10 Code */}
                  <polygon
                    points="0,0 285,0 210,260 0,260"
                    fill={isDark ? '#050505' : '#FFFFFF'}
                  />
                  <line
                    x1="285"
                    y1="0"
                    x2="210"
                    y2="260"
                    stroke={activeMarkColor}
                    strokeWidth="2"
                  />
                  <g transform="translate(34, 30) scale(0.75)" fill={activeMarkColor}>
                    <path d={OPEN_HEX_M_PATH} />
                    <path d={OPEN_HEX_W_PATH} />
                  </g>
                  <text
                    x="86"
                    y="58"
                    fill={primaryInk}
                    fontFamily="Montserrat, sans-serif"
                    fontSize="13"
                    fontWeight="600"
                    letterSpacing="3.5"
                  >
                    MILLION GLOW
                  </text>

                  {/* Oversized Roof-M + 10 Code */}
                  <g transform="translate(34, 118)">
                    <path
                      d={REFINED_ROOF_M_PATH}
                      transform="translate(0, 6) scale(2.05)"
                      fill={activeMarkColor}
                    />
                    <text
                      x="78"
                      y="52"
                      fill={primaryInk}
                      fontFamily="Montserrat, sans-serif"
                      fontSize="50"
                      fontWeight="500"
                      letterSpacing="-1"
                    >
                      10
                    </text>
                  </g>
                  <text
                    x="34"
                    y="206"
                    fill={mutedInk}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10"
                    letterSpacing="1.8"
                  >
                    CZARNY 0 · 25 KG NET
                  </text>
                  <text
                    x="34"
                    y="226"
                    fill={activeMarkColor}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="9.5"
                    letterSpacing="2"
                  >
                    {glowAccentLabel} SPECTRUM
                  </text>

                  {/* Center Panel: Product Info + 4-Step 60° Rhombus Application Strip */}
                  <text
                    x="312"
                    y="56"
                    fill={primaryInk}
                    fontFamily="Montserrat, sans-serif"
                    fontSize="20"
                    fontWeight="400"
                  >
                    Luminous Mineral Facade Plaster
                  </text>
                  <text
                    x="312"
                    y="80"
                    fill={mutedInk}
                    fontFamily="Manrope, sans-serif"
                    fontSize="11.5"
                  >
                    Natural 1.0–1.6 mm granite &amp; quartz plaster. Calm stone by day, starlight by night.
                  </text>

                  {/* 4-Step Rhombus Workflow */}
                  {[
                    { step: '01', title: 'Sega', sub: 'Aeglane mikser' },
                    { step: '02', title: 'Kanna', sub: '1,5–2 mm kiht' },
                    { step: '03', title: 'Laeb', sub: 'Päevavalgusest' },
                    { step: '04', title: 'Helendab', sub: '10+ h · 0 W' },
                  ].map((item, idx) => {
                    const x = 312 + idx * 102;
                    return (
                      <g key={item.step} transform={`translate(${x}, 110)`}>
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="scale(0.65)"
                          fill={idx === 3 ? activeMarkColor : 'none'}
                          stroke={activeMarkColor}
                          strokeWidth="2.2"
                        />
                        <text
                          x="17"
                          y="14"
                          textAnchor="middle"
                          fill={idx === 3 ? (isDark ? '#050505' : '#FFFFFF') : primaryInk}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="8.5"
                          fontWeight="700"
                        >
                          {item.step}
                        </text>
                        <text
                          x="0"
                          y="42"
                          fill={primaryInk}
                          fontFamily="Manrope, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                        >
                          {item.title}
                        </text>
                        <text
                          x="0"
                          y="58"
                          fill={mutedInk}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="9"
                        >
                          {item.sub}
                        </text>
                      </g>
                    );
                  })}

                  {/* Bottom Spec Strip */}
                  <line x1="312" y1="200" x2="885" y2="200" stroke={borderTone} strokeWidth="1" />
                  <text
                    x="312"
                    y="226"
                    fill={mutedInk}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10"
                    letterSpacing="1.2"
                  >
                    KULU 3,5–4,2 KG/M²  ◆  FRAKTSIOON 1,0–1,6 MM  ◆  VÄLIS- JA SISETÖÖD  ◆  0 W
                  </text>

                  {/* Right Panel: Rhombus Color & Afterglow Window */}
                  <g transform="translate(756, 36)">
                    <path
                      d={HEX_OUTLINE_PATH}
                      transform="scale(2.15)"
                      fill="none"
                      stroke={borderTone}
                      strokeWidth="1.2"
                    />
                    <path
                      d={OPEN_HEX_STAR_PATH}
                      transform="translate(20, 26) scale(1.38)"
                      fill={activeMarkColor}
                    />
                    <text
                      x="56"
                      y="156"
                      textAnchor="middle"
                      fill={mutedInk}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9"
                      letterSpacing="1.6"
                    >
                      AWAKE THE NIGHT
                    </text>
                  </g>
                </svg>
              </div>
            ) : (
              /* Firefly Stones Stand-Up Pouch with Real 60° Die-Cut Rhombus Window */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 flex justify-center">
                  <div
                    className="relative w-full max-w-[290px] aspect-[3/4] rounded-xl border p-6 flex flex-col justify-between overflow-hidden shadow-lg"
                    style={{
                      backgroundColor: isDark ? '#07090D' : '#EFEFE9',
                      borderColor: borderTone,
                    }}
                  >
                    {/* Top pouch heat-seal rib + tear notch */}
                    <div
                      className="absolute top-0 left-0 right-0 h-5 border-b"
                      style={{
                        borderColor: borderTone,
                        backgroundColor: isDark
                          ? 'rgba(255,255,255,0.03)'
                          : 'rgba(16,24,32,0.04)',
                      }}
                    />

                    {/* Pouch Header */}
                    <div className="relative z-10 pt-3 flex items-center justify-between">
                      <MillionGlowLogoSvg
                        concept="open-hex"
                        variant="horizontal"
                        theme={logoTheme}
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        idSuffix="pouch-logo"
                        className="h-5 w-auto"
                      />
                      <span
                        className="font-mono-spec text-[10px]"
                        style={{ color: mutedInk }}
                      >
                        1 KG
                      </span>
                    </div>

                    {/* Center 60° Die-Cut Rhombus Viewing Window revealing real glowing stones */}
                    <div className="relative z-10 my-4 flex items-center justify-center">
                      <div className="relative w-44 h-44 flex items-center justify-center">
                        <div
                          className="w-36 h-44 overflow-hidden"
                          style={{
                            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                          }}
                        >
                          <ResilientImage
                            src="/assets/aistudio/PXL_20261117_113916503_d450fb3d.jpg"
                            alt="Helendavad Firefly Stones mineraalkivid aknas"
                            fallbackTitle="Firefly Stones"
                            className="w-full h-full object-cover scale-125"
                          />
                        </div>
                        {/* Crisp 60° border stroke around the die-cut window */}
                        <svg
                          viewBox="0 0 144 176"
                          className="pointer-events-none absolute inset-0 w-full h-full"
                          shapeRendering="geometricPrecision"
                        >
                          <polygon
                            points="72,4 140,88 72,172 4,88"
                            fill="none"
                            stroke={activeMarkColor}
                            strokeWidth="1.6"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Pouch Bottom Typography */}
                    <div className="relative z-10 text-center space-y-1">
                      <div
                        className="text-sm font-semibold tracking-wide"
                        style={{ color: primaryInk }}
                      >
                        FIREFLY STONES
                      </div>
                      <div
                        className="font-mono-spec text-[10px] tracking-[0.16em]"
                        style={{ color: activeMarkColor }}
                      >
                        {glowAccentLabel} ◆ 4–12 MM ◆ 0 W
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="font-mono-spec text-[11px]" style={{ color: activeMarkColor }}>
                    STANTSITUD 60° VAATEAKEN (DIE-CUT WINDOW)
                  </div>
                  <h4 className="text-lg font-light" style={{ color: primaryInk }}>
                    Toode ise moodustab pakendi keskse kristall-rombi
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: mutedInk }}>
                    Firefly Stones jaemüügi püstkotil töötab 60° romb reaalse läbipaistva vaateaknana: klient näeb ja katsub läbi geomeetrilise kristalliakna kohe päris mineraalkivi ning pimedas riiulil helendab kivi ise täpselt rombi kujuliselt.
                  </p>
                  <div
                    className="pt-4 border-t grid grid-cols-2 gap-3 font-mono-spec text-xs"
                    style={{ borderColor: borderTone, color: mutedInk }}
                  >
                    <div>Materjal: Matt must / kivipaber</div>
                    <div>Aken: 60° stantsitud PET-kile</div>
                    <div>Sulgemine: Taassuletav zip-lukk</div>
                    <div>Kaalud: 500 g · 1 kg · 5 kg</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------
          11. 60° ROMBI-INFOGRAAFIKA (HELENDUSAEG, FRAKTSIOON, TSÜKKEL)
         ------------------------------------------------------------------- */}
      {showCategory('graphics') && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                11 · 60° Rombi-infograafika
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                Helendusaja kristall-skaala, fraktsioonid ja 3-rombiline päev→öö tsükkel
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                {([6, 8, 10, 12] as const).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setGlowHours(h)}
                    className={`px-2.5 min-h-[32px] rounded-md text-xs font-mono-spec tabular-nums transition-colors cursor-pointer ${
                      glowHours === h
                        ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {h} h
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleDownload(infoSvgRef.current, `infographic-${glowHours}h`, 'svg')}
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
            <svg
              ref={infoSvgRef}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 880 230"
              className="w-full h-auto"
              shapeRendering="geometricPrecision"
            >
              {/* Left Block: Stepped 60° Rhombus Afterglow Duration Meter */}
              <text
                x="0"
                y="18"
                fill={mutedInk}
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                letterSpacing="1.8"
              >
                A · JÄRELHELENDUSE SKAALA ({glowHours}+ TUNDI)
              </text>
              <g transform="translate(0, 38)">
                {Array.from({ length: 8 }).map((_, idx) => {
                  const active = idx < filledSteps;
                  const fade = active ? 1 - idx * 0.08 : 0.25;
                  return (
                    <g key={idx} transform={`translate(${idx * 34}, 0)`}>
                      <path
                        d={HEX_RHOMBUS_V}
                        transform="scale(0.84)"
                        fill={active ? activeMarkColor : 'none'}
                        stroke={active ? activeMarkColor : mutedInk}
                        strokeWidth="1.8"
                        opacity={fade}
                      />
                    </g>
                  );
                })}
                <text
                  x="0"
                  y="68"
                  fill={primaryInk}
                  fontFamily="Montserrat, sans-serif"
                  fontSize="13"
                  fontWeight="500"
                >
                  {glowHours}+ h nähtav järelhelendus · 0 W elektrit
                </text>
              </g>

              {/* Bottom Left: Mineral Grain Rhombus Comparator */}
              <g transform="translate(0, 146)">
                <text
                  x="0"
                  y="0"
                  fill={mutedInk}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  letterSpacing="1.8"
                >
                  B · MINERAALFRAKTSIOONIDE VÕRDLUS
                </text>
                {/* 1.0-1.6mm Plaster grain */}
                <g transform="translate(0, 22)">
                  <path d={HEX_RHOMBUS_H} transform="translate(0, 12) scale(0.32)" fill={activeMarkColor} />
                  <path d={HEX_RHOMBUS_H} transform="translate(22, 10) scale(0.42)" fill={activeMarkColor} />
                  <text x="58" y="21" fill={primaryInk} fontFamily="JetBrains Mono, monospace" fontSize="11">
                    1,0–1,6 mm
                  </text>
                  <text x="58" y="36" fill={mutedInk} fontFamily="Manrope, sans-serif" fontSize="10.5">
                    M9 / M10 fassaadikrohv
                  </text>
                </g>
                {/* 4-12mm Firefly stones */}
                <g transform="translate(215, 16)">
                  <path
                    d={HEX_RHOMBUS_H}
                    transform="translate(0, 8) scale(0.85)"
                    fill="none"
                    stroke={activeMarkColor}
                    strokeWidth="2.2"
                  />
                  <path
                    d={HEX_RHOMBUS_H}
                    transform="translate(12, 14) scale(0.4)"
                    fill={activeMarkColor}
                  />
                  <text x="56" y="27" fill={primaryInk} fontFamily="JetBrains Mono, monospace" fontSize="11">
                    4–12 mm
                  </text>
                  <text x="56" y="42" fill={mutedInk} fontFamily="Manrope, sans-serif" fontSize="10.5">
                    Firefly Stones kivi
                  </text>
                </g>
              </g>

              {/* Vertical Hairline Divider */}
              <line x1="450" y1="8" x2="450" y2="218" stroke={borderTone} strokeWidth="1" />

              {/* Right Block: 3-Rhombus Isometric Cycle Diagram (Day -> Store -> Night) */}
              <text
                x="488"
                y="18"
                fill={mutedInk}
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                letterSpacing="1.8"
              >
                C · 60° PÄEV → SALVESTUS → ÖÖ TSÜKKEL
              </text>

              <g transform="translate(492, 46)">
                {/* Rhombus 1: Daylight Charge */}
                <g transform="translate(0, 14)">
                  <path
                    d="M54 0L108 33L54 66L0 33Z"
                    fill="none"
                    stroke={primaryInk}
                    strokeWidth="1.4"
                  />
                  <text x="54" y="31" textAnchor="middle" fill={mutedInk} fontFamily="JetBrains Mono, monospace" fontSize="9">
                    01 · PÄEV
                  </text>
                  <text x="54" y="46" textAnchor="middle" fill={primaryInk} fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="600">
                    UV / Valgus
                  </text>
                </g>

                {/* Connector */}
                <line x1="114" y1="47" x2="136" y2="47" stroke={activeMarkColor} strokeWidth="1.2" />

                {/* Rhombus 2: Crystal Storage (center elevated) */}
                <g transform="translate(142, 14)">
                  <path
                    d="M54 0L108 33L54 66L0 33Z"
                    fill={activeMarkColor}
                    opacity={isDark ? 0.14 : 0.08}
                  />
                  <path
                    d="M54 0L108 33L54 66L0 33Z"
                    fill="none"
                    stroke={activeMarkColor}
                    strokeWidth="1.6"
                  />
                  <text x="54" y="31" textAnchor="middle" fill={activeMarkColor} fontFamily="JetBrains Mono, monospace" fontSize="9">
                    02 · KIVI
                  </text>
                  <text x="54" y="46" textAnchor="middle" fill={primaryInk} fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="600">
                    Kristall-laeng
                  </text>
                </g>

                {/* Connector */}
                <line x1="256" y1="47" x2="278" y2="47" stroke={activeMarkColor} strokeWidth="1.2" />

                {/* Rhombus 3: Night Glow */}
                <g transform="translate(284, 14)">
                  <path
                    d="M54 0L108 33L54 66L0 33Z"
                    fill={activeMarkColor}
                  />
                  <text
                    x="54"
                    y="31"
                    textAnchor="middle"
                    fill={isDark ? '#050505' : '#FFFFFF'}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="9"
                    fontWeight="700"
                  >
                    03 · ÖÖ
                  </text>
                  <text
                    x="54"
                    y="46"
                    textAnchor="middle"
                    fill={isDark ? '#050505' : '#FFFFFF'}
                    fontFamily="Manrope, sans-serif"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {glowHours}+ h Kuma
                  </text>
                </g>

                {/* Return cycle subtle bottom arc */}
                <path
                  d="M338 92 V116 H54 V92"
                  fill="none"
                  stroke={borderTone}
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <text
                  x="196"
                  y="134"
                  textAnchor="middle"
                  fill={mutedInk}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  letterSpacing="1.6"
                >
                  LÕPMATU LOODUSLIK TSÜKKEL · 20+ AASTAT
                </text>
              </g>
            </svg>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------
          12. 60° ROMB-FOTORAAMID & PÄEV/ÖÖ TEEMANT-DIPTÜHHON
         ------------------------------------------------------------------- */}
      {showCategory('graphics') && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                12 · Fotoraamid &amp; sotsiaalmeedia kompositsioonid
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                Päev/Öö teemant-diptühhon, 60° nurgaklambrid ja kristall-fotomask
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                {(
                  [
                    { id: 'diptych', label: 'Teemant-diptühhon' },
                    { id: 'brackets', label: '60° Nurgaklambrid' },
                    { id: 'hex-mask', label: 'Kuusnurk-mask' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setFrameMode(m.id)}
                    className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      frameMode === m.id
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
                onClick={() => handleDownload(frameSvgRef.current, `frame-${frameMode}`, 'svg')}
                className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Raami SVG</span>
              </button>
            </div>
          </div>

          <div
            className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-colors"
            style={{ backgroundColor: stageBg }}
          >
            <div className="lg:col-span-7 flex items-center justify-center">
              {frameMode === 'diptych' && (
                <div className="relative w-full max-w-[460px] h-[250px] flex items-center justify-center">
                  {/* Left Day Rhombus Photo */}
                  <div
                    className="absolute left-3 sm:left-6 w-52 h-52 overflow-hidden"
                    style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
                  >
                    <ResilientImage
                      src="/assets/aistudio/PXL_20261117_113716642_2d8c046e.jpg"
                      alt="Päevane kivi teemant-raamis"
                      fallbackTitle="Päev"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Right Night Rhombus Photo */}
                  <div
                    className="absolute right-3 sm:right-6 w-52 h-52 overflow-hidden"
                    style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
                  >
                    <ResilientImage
                      src="/assets/aistudio/PXL_20261117_113916503_d450fb3d.jpg"
                      alt="Öine helendav kivi teemant-raamis"
                      fallbackTitle="Öö"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Vector crisp overlay & central star joint */}
                  <svg
                    ref={frameSvgRef}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 460 250"
                    className="pointer-events-none relative z-10 w-full h-full"
                    shapeRendering="geometricPrecision"
                  >
                    <polygon
                      points="128,21 232,125 128,229 24,125"
                      fill="none"
                      stroke={primaryInk}
                      strokeWidth="1.2"
                      opacity="0.7"
                    />
                    <polygon
                      points="332,21 436,125 332,229 228,125"
                      fill="none"
                      stroke={activeMarkColor}
                      strokeWidth="1.6"
                    />
                    <path
                      d={OPEN_HEX_STAR_PATH}
                      transform="translate(216, 108) scale(0.54)"
                      fill={activeMarkColor}
                    />
                  </svg>
                </div>
              )}

              {frameMode === 'brackets' && (
                <div className="relative w-full max-w-[440px] aspect-[16/10]">
                  <ResilientImage
                    src="/assets/aistudio/PXL_20261117_113916503_d450fb3d.jpg"
                    alt="Mineraalkrohv 60° nurgaklambritega"
                    fallbackTitle="Öine krohv"
                    className="w-full h-full object-cover"
                  />
                  <svg
                    ref={frameSvgRef}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 440 275"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                    shapeRendering="geometricPrecision"
                  >
                    {/* 60° architectural corner brackets */}
                    <path
                      d="M12 58V28L40 12H78"
                      fill="none"
                      stroke={activeMarkColor}
                      strokeWidth="2.2"
                    />
                    <path
                      d="M362 12H400L428 28V58"
                      fill="none"
                      stroke={activeMarkColor}
                      strokeWidth="2.2"
                    />
                    <path
                      d="M12 217V247L40 263H78"
                      fill="none"
                      stroke={activeMarkColor}
                      strokeWidth="2.2"
                    />
                    <path
                      d="M362 263H400L428 247V217"
                      fill="none"
                      stroke={activeMarkColor}
                      strokeWidth="2.2"
                    />
                    <path
                      d={HEX_RHOMBUS_H}
                      transform="translate(208, 255) scale(0.45)"
                      fill={activeMarkColor}
                    />
                  </svg>
                </div>
              )}

              {frameMode === 'hex-mask' && (
                <div className="relative w-64 h-72 flex items-center justify-center">
                  <div
                    className="w-56 h-64 overflow-hidden"
                    style={{
                      clipPath:
                        'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    }}
                  >
                    <ResilientImage
                      src="/assets/aistudio/PXL_20261121_103405084_2e3f4b7f.jpg"
                      alt="Mineraalkrohvi lähivaade kuusnurkmaskis"
                      fallbackTitle="Kivikrohv"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <svg
                    ref={frameSvgRef}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 256 288"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                    shapeRendering="geometricPrecision"
                  >
                    <polygon
                      points="128,8 244,74 244,214 128,280 12,214 12,74"
                      fill="none"
                      stroke={activeMarkColor}
                      strokeWidth="1.6"
                    />
                    <path
                      d={REFINED_ROOF_M_PATH}
                      transform="translate(111, 2) scale(1)"
                      fill={activeMarkColor}
                    />
                    <path
                      d={REFINED_CRADLE_W_PATH}
                      transform="translate(111, 263) scale(1)"
                      fill={activeMarkColor}
                    />
                  </svg>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="font-mono-spec text-[11px]" style={{ color: activeMarkColor }}>
                KATALOOGID · INSTAGRAM · ARHITEKTI ESITLUSED
              </div>
              <h4 className="text-base font-medium" style={{ color: primaryInk }}>
                {frameMode === 'diptych'
                  ? 'Kaks kõrvuti 60° teemant-maski jutustavad päeva ja öö loo ühe pilguga'
                  : frameMode === 'brackets'
                  ? '60° faasitud nurgaklambrid annavad fotodele tehnilise arhitektuurijoonise ilme'
                  : 'Kuusnurkne pildimask koos katus-M ja kiil-W ankrutega fookusfotodele'}
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: mutedInk }}>
                Kõik raamid kasutavad täpselt sama 60° kaldenurka nagu logo — nii ei vaja sotsiaalmeedia postitused ega kataloogilehed kunagi võõraid dekoratiivseid kaste.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------
          13. RELJEEF, KOHT-UV JA FOOLIUMTRÜKK (VISIITKAART & NÄIDISEÜMBRIS)
         ------------------------------------------------------------------- */}
      {showCategory('packaging') && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                13 · Trükiviimistlus &amp; stantsitud ümbris
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                Visiitkaardi 60° reljeef-tagakülg ja V-lõikega näidiseümbris
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                {(
                  [
                    { id: 'emboss', label: 'Pime-reljeef' },
                    { id: 'spot-uv', label: 'Koht-UV lakk' },
                    { id: 'foil', label: 'Fooliumtrükk' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setPrintFinish(f.id)}
                    className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      printFinish === f.id
                        ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleDownload(printSvgRef.current, `print-${printFinish}`, 'svg')}
                className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Stants / Trükk SVG</span>
              </button>
            </div>
          </div>

          <div
            className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 transition-colors"
            style={{ backgroundColor: stageBg }}
          >
            {/* Business Card Back (85x55mm) with Tessellated 60° Rhombus Grid */}
            <div className="space-y-3">
              <div
                className="rounded-lg border overflow-hidden shadow-md"
                style={{ borderColor: borderTone }}
              >
                <svg
                  ref={printSvgRef}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 425 275"
                  className="w-full h-auto block"
                  shapeRendering="geometricPrecision"
                >
                  <defs>
                    <pattern
                      id="mg-card-tessellation"
                      width="52"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d={HEX_RHOMBUS_H}
                        fill={
                          printFinish === 'spot-uv'
                            ? isDark
                              ? 'rgba(255,255,255,0.045)'
                              : 'rgba(16,24,32,0.035)'
                            : 'none'
                        }
                        stroke={
                          printFinish === 'emboss'
                            ? isDark
                              ? 'rgba(255,255,255,0.12)'
                              : 'rgba(16,24,32,0.14)'
                            : printFinish === 'spot-uv'
                            ? isDark
                              ? 'rgba(255,255,255,0.18)'
                              : 'rgba(16,24,32,0.16)'
                            : activeMarkColor
                        }
                        strokeWidth={printFinish === 'foil' ? '0.65' : '0.9'}
                        opacity={printFinish === 'foil' ? 0.28 : 1}
                      />
                    </pattern>
                  </defs>
                  <rect width="425" height="275" fill={isDark ? '#090C10' : '#F2F2EC'} />
                  <rect width="425" height="275" fill="url(#mg-card-tessellation)" />

                  {/* Central highlighted Open Hex mark */}
                  <rect
                    x="166"
                    y="92"
                    width="93"
                    height="91"
                    fill={isDark ? '#090C10' : '#F2F2EC'}
                  />
                  <g
                    transform="translate(186.5, 105.5)"
                    fill={
                      printFinish === 'emboss'
                        ? isDark
                          ? '#1E252D'
                          : '#DCDCD4'
                        : printFinish === 'spot-uv'
                        ? isDark
                          ? '#26303B'
                          : '#101820'
                        : activeMarkColor
                    }
                    stroke={
                      printFinish === 'emboss'
                        ? isDark
                          ? 'rgba(255,255,255,0.22)'
                          : 'rgba(16,24,32,0.24)'
                        : 'none'
                    }
                    strokeWidth="0.9"
                  >
                    <path d={OPEN_HEX_M_PATH} />
                    <path d={OPEN_HEX_W_PATH} />
                  </g>
                </svg>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold" style={{ color: primaryInk }}>
                  Visiitkaart 85 × 55 mm · tagakülg
                </span>
                <span className="font-mono-spec text-[11px]" style={{ color: mutedInk }}>
                  {printFinish === 'emboss'
                    ? 'Pime-reljeef 400g kartongil'
                    : printFinish === 'spot-uv'
                    ? 'Läikiv koht-UV mattpinnal'
                    : 'Fooliumtrükk (tsüaan / hõbe)'}
                </span>
              </div>
            </div>

            {/* Die-Cut Sample Sleeve with 60° V-Notch echoing Roof-M / Cradle-W */}
            <div className="space-y-3">
              <div
                className="relative rounded-lg border p-6 flex flex-col justify-between min-h-[245px] overflow-hidden"
                style={{
                  backgroundColor: isDark ? '#090C10' : '#F2F2EC',
                  borderColor: borderTone,
                }}
              >
                {/* Top 60° Die-Cut V-Notch Pocket Lip */}
                <svg
                  viewBox="0 0 420 56"
                  className="absolute top-0 left-0 right-0 w-full h-12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polygon
                    points="0,0 162,0 210,36 258,0 420,0 420,56 0,56"
                    fill={stageAltBg}
                  />
                  <polyline
                    points="0,0 162,0 210,36 258,0 420,0"
                    fill="none"
                    stroke={activeMarkColor}
                    strokeWidth="1.5"
                    opacity={printFinish === 'emboss' ? 0.35 : 0.85}
                  />
                </svg>

                {/* Exposed card edge peeking out from behind the 60° notch */}
                <div className="relative z-10 text-center pt-0.5">
                  <span
                    className="font-mono-spec text-[10px] tracking-[0.2em]"
                    style={{ color: activeMarkColor }}
                  >
                    SAMPLE CARD · M10
                  </span>
                </div>

                {/* Sleeve Body Content */}
                <div className="relative z-10 flex flex-col items-center justify-center gap-3 pt-6">
                  <MillionGlowLogoSvg
                    concept="open-hex"
                    variant="horizontal"
                    theme={logoTheme}
                    glowAccent={glowAccent}
                    logoInk={logoInk}
                    idSuffix="sleeve-logo"
                    className="h-6 w-auto"
                  />
                  <p
                    className="text-xs text-center max-w-xs"
                    style={{ color: mutedInk }}
                  >
                    Ümbriku 60° V-lõige sõrmesälgu jaoks kordab täpselt kiil-W nurka — arhitekt tõmbab näidiskaardi välja otse logo geomeetria seest.
                  </p>
                </div>

                <div
                  className="relative z-10 flex items-center justify-between font-mono-spec text-[10px]"
                  style={{ color: mutedInk }}
                >
                  <span>STANTSLÕIGE · 60°</span>
                  <span>AWAKE THE NIGHT</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold" style={{ color: primaryInk }}>
                  Näidiseümbris &amp; kinkekaardi tasku
                </span>
                <span className="font-mono-spec text-[11px]" style={{ color: mutedInk }}>
                  60° V-lõikega tasku · 350g kartong
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------
          14. 60° ROMB-FRIISID JA MODULAARSED ÄÄRISRIBAD
         ------------------------------------------------------------------- */}
      {showCategory('graphics') && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                14 · Arhitektuursed äärisribad &amp; friisid
              </p>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mt-0.5">
                Neli korduvat 60° romb-äärisriba kataloogidele, pakendile ja esitlustele
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                {(
                  [
                    { id: 'chain', label: 'Kivikett' },
                    { id: 'rhythm', label: 'Päev/Öö rütm' },
                    { id: 'star-band', label: 'Tähe-horisont' },
                    { id: 'mw-crest', label: 'M/W friis' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFriezeStyle(f.id)}
                    className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      friezeStyle === f.id
                        ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleDownload(friezeSvgRef.current, `frieze-${friezeStyle}`, 'svg')}
                className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ääris SVG</span>
              </button>
            </div>
          </div>

          <div
            className="p-6 sm:p-8 space-y-6 transition-colors"
            style={{ backgroundColor: stageBg }}
          >
            <div
              className="rounded-lg border p-5"
              style={{ backgroundColor: stageAltBg, borderColor: borderTone }}
            >
              <svg
                ref={friezeSvgRef}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 840 48"
                className="w-full h-10 sm:h-12"
                shapeRendering="geometricPrecision"
              >
                {friezeStyle === 'chain' &&
                  Array.from({ length: 16 }).map((_, i) => (
                    <path
                      key={i}
                      d={HEX_RHOMBUS_H}
                      transform={`translate(${i * 52 + 4}, 8)`}
                      fill={i % 4 === 0 ? activeMarkColor : 'none'}
                      stroke={i % 4 === 0 ? activeMarkColor : primaryInk}
                      strokeWidth="1.4"
                      opacity={i % 4 === 0 ? 1 : 0.45}
                    />
                  ))}

                {friezeStyle === 'rhythm' &&
                  Array.from({ length: 24 }).map((_, i) => (
                    <path
                      key={i}
                      d={HEX_RHOMBUS_V}
                      transform={`translate(${i * 35 + 6}, 6) scale(0.68)`}
                      fill={i % 3 === 0 ? activeMarkColor : i % 3 === 1 ? primaryInk : 'none'}
                      stroke={primaryInk}
                      strokeWidth="1.4"
                      opacity={i % 3 === 0 ? 1 : 0.35}
                    />
                  ))}

                {friezeStyle === 'star-band' && (
                  <>
                    <line x1="0" y1="24" x2="840" y2="24" stroke={borderTone} strokeWidth="1" />
                    {Array.from({ length: 7 }).map((_, i) => (
                      <g key={i} transform={`translate(${i * 120 + 18}, 0)`}>
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(0, 17.5) scale(0.4)"
                          fill={mutedInk}
                          opacity="0.55"
                        />
                        <path
                          d={OPEN_HEX_STAR_PATH}
                          transform="translate(46, 8) scale(0.5)"
                          fill={activeMarkColor}
                        />
                        <path
                          d={HEX_RHOMBUS_H}
                          transform="translate(96, 17.5) scale(0.4)"
                          fill={mutedInk}
                          opacity="0.55"
                        />
                      </g>
                    ))}
                  </>
                )}

                {friezeStyle === 'mw-crest' &&
                  Array.from({ length: 18 }).map((_, i) => (
                    <path
                      key={i}
                      d={i % 2 === 0 ? REFINED_ROOF_M_PATH : REFINED_CRADLE_W_PATH}
                      transform={`translate(${i * 46 + 8}, 12.5)`}
                      fill={i % 2 === 0 ? activeMarkColor : primaryInk}
                      opacity={i % 2 === 0 ? 0.92 : 0.32}
                    />
                  ))}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs" style={{ color: mutedInk }}>
              <span>
                Sobib krohvikoti alumiseks servaks, kataloogilehtede jaluseks, pakkepaberile või messiboksi seinapaneeli ülaservaks.
              </span>
              <span className="font-mono-spec text-[11px]" style={{ color: activeMarkColor }}>
                100% 60° MODULAARNE VEKTOR
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
