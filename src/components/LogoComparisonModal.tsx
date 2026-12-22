import React, { useRef, useState } from 'react';
import { Check, Download, Ruler, X } from 'lucide-react';
import {
  downloadPngFromSvg,
  downloadSvgElement,
  MillionGlowLogoSvg,
  SurfaceTheme,
  WordmarkStyle,
} from './MillionGlowLogos';
import { useMillionGlowStore } from '../context/MillionGlowStore';

type PreviewSurface = 'obsidian' | 'midnight' | 'daylight';

const COMPARISON_OPTIONS: {
  id: WordmarkStyle;
  code: string;
  title: string;
  badge?: string;
  summary: string;
}[] = [
  {
    id: 'classic',
    code: 'A · Originaal (1:1 moodul)',
    title: 'Stiliseeritud M/W sõnamärk',
    summary:
      'Open Hex märgi M- ja W-pooled ning sõnamärgi stiliseeritud M ja W on täpselt 100% ühes mõõtkavas (52×31, ühtlane 11-ühikuline joon) ja vasakusse serva joondatud.',
  },
  {
    id: 'clean-medium',
    code: 'B · Puhas tüpograafia',
    title: 'Puhas Arhitektuurne (Medium)',
    summary:
      'Sama 60° Open Hex tähemärk joondatuna täpselt vasakusse serva + puhas Montserrat 500 suurtäht-sõnamärk (~65% suurem loetavus, ühtlane baasjoon).',
  },
  {
    id: 'clean-light',
    code: 'C · Alternatiiv',
    title: 'Puhas Luksuslik (Light · AA)',
    summary:
      'Sama täpselt joondatud Open Hex tähemärk + õhuline Montserrat Light (300) sõnamärk laia tähevahega — haakub otse avalehe AA-pealkirjadega.',
  },
  {
    id: 'sharp-mnw',
    code: 'D · Brändivektor',
    title: 'Integreeritud teravnurksed M · N · W',
    summary:
      'Kasutab olemasolevaid teravate nurkadega tähevektoreid (M, N ja W, mitte kuusnurga kujutisi) ühtse joonepaksuse, hingava tähevahe ja sirge baasjoonega.',
  },
  {
    id: 'refined-hex-mw',
    code: 'E · Põhilogo (Kinnitatud)',
    title: 'Korrastatud katus-M ja kiil-W',
    badge: 'Põhilogo',
    summary:
      'Brändi läbiv põhisõnamärk (veeb, brändiraamat, logosüsteem ja animatsioon): säilitab katus-M ja kiil-W iseloomu 5,2-ühikulise joonepaksuse, sümmeetrilise keskjoonduse ja hingava tähevahega.',
  },
  {
    id: 'interlocked-glow',
    code: 'F · Null kordust',
    title: 'Sümmeetriline GLO [★] ILLION',
    summary:
      'Kaotab topeltmetafoori täielikult — Open Hex tähemärk ise ongi sõna M ja W. Üks kompaktne fookuspunkt ilma korduvate raskete kujunditeta.',
  },
  {
    id: 'dual-weight',
    code: 'G · Kivi + valgus',
    title: 'Kahekaaluline MILLION + GLOW',
    summary:
      'Veidi rahulikum Open Hex märk (56 px proportsioon) + tasakaalus kahekaaluline kiri: kindel kivimass MILLION (500) ja kerge tähevalgus GLOW (300).',
  },
];

export const LogoComparisonModal: React.FC = () => {
  const {
    glowAccent,
    logoInk,
    digitalGlow,
    wordmarkStyle,
    setWordmarkStyle,
    logoCompareOpen,
    setLogoCompareOpen,
  } = useMillionGlowStore();

  const [surface, setSurface] = useState<PreviewSurface>('obsidian');
  const [showGuides, setShowGuides] = useState<boolean>(true);
  const svgContainersRef = useRef<Record<string, HTMLDivElement | null>>({});

  if (!logoCompareOpen) return null;

  const isDark = surface !== 'daylight';
  const stageBg =
    surface === 'obsidian'
      ? '#050505'
      : surface === 'midnight'
      ? '#101820'
      : '#F4F4F0';
  const stageText = isDark ? '#F2F2EE' : '#101820';
  const stageMuted = isDark ? '#A1A9B4' : '#4B5563';
  const stageBorder = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(16,24,32,0.14)';
  const logoTheme: SurfaceTheme = isDark ? 'night' : 'day';
  const guideColor = isDark ? 'rgba(56, 242, 255, 0.35)' : 'rgba(5, 108, 119, 0.35)';

  const handleDownload = (
    optId: WordmarkStyle,
    format: 'svg' | 'png-transparent' | 'png-bg'
  ) => {
    const svg = svgContainersRef.current[optId]?.querySelector('svg') ?? null;
    if (!svg) return;
    const baseName = `million-glow-${optId}-${surface}-${glowAccent}`;
    if (format === 'svg') {
      downloadSvgElement(svg, baseName);
    } else if (format === 'png-transparent') {
      downloadPngFromSvg(svg, `${baseName}-transparent`, null);
    } else {
      downloadPngFromSvg(svg, `${baseName}-bg`, stageBg);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logo-compare-title"
    >
      <div className="w-full max-w-[1160px] rounded-2xl border border-white/15 bg-[#0A0E13] text-[#F2F2EE] shadow-2xl overflow-hidden my-4">
        {/* Top Bar */}
        <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-[#38F2FF]">
              Logo võrdlus · Päis ja jalus
            </p>
            <h2
              id="logo-compare-title"
              className="mt-1 text-lg sm:text-xl font-light text-[#F2F2EE]"
            >
              Praegune sõnamärk vs puhas arhitektuurne lukustus
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Surface Switch */}
            <div
              className="inline-flex items-center p-0.5 rounded-lg bg-white/5 border border-white/10"
              role="group"
              aria-label="Võrdluse taustatoon"
            >
              {(
                [
                  { id: 'obsidian', label: 'Obsidian' },
                  { id: 'midnight', label: 'Midnight' },
                  { id: 'daylight', label: 'Daylight' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSurface(item.id)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                    surface === item.id
                      ? 'bg-[#38F2FF] text-[#050505] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowGuides((v) => !v)}
              aria-pressed={showGuides}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                showGuides
                  ? 'border-[#38F2FF]/60 bg-[#38F2FF]/10 text-[#38F2FF]'
                  : 'border-white/15 text-zinc-300 hover:text-white'
              }`}
            >
              <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Joondusjoon</span>
            </button>

            <button
              type="button"
              onClick={() => setLogoCompareOpen(false)}
              aria-label="Sulge logo võrdlus"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 text-zinc-300 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 2x2 Studio Comparison Grid */}
        <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-5">
          {COMPARISON_OPTIONS.map((opt) => {
            const isSelected = wordmarkStyle === opt.id;
            return (
              <div
                key={opt.id}
                className="rounded-xl border flex flex-col justify-between overflow-hidden transition-colors"
                style={{
                  borderColor: isSelected
                    ? '#38F2FF'
                    : 'rgba(255, 255, 255, 0.12)',
                  backgroundColor: '#0F151C',
                }}
              >
                <div>
                  {/* Card Meta Header */}
                  <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                        {opt.code}
                      </div>
                      <div className="text-sm font-semibold text-white mt-0.5">
                        {opt.title}
                      </div>
                    </div>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 font-mono-spec text-[10px] uppercase tracking-[0.12em] text-[#38F2FF]">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Aktiivne
                      </span>
                    )}
                  </div>

                  {/* Preview 1: Header Size (36px) */}
                  <div
                    className="px-5 py-5 border-b transition-colors"
                    style={{
                      backgroundColor: stageBg,
                      borderColor: stageBorder,
                    }}
                  >
                    <div
                      className="font-mono-spec text-[10px] uppercase tracking-[0.14em] mb-3"
                      style={{ color: stageMuted }}
                    >
                      Päise suurus · 36 px
                    </div>
                    <div
                      ref={(el) => {
                        svgContainersRef.current[opt.id] = el;
                      }}
                      className="relative flex items-center"
                    >
                      {showGuides && (
                        <div
                          className="absolute left-0 top-[-6px] bottom-[-6px] w-px pointer-events-none"
                          style={{ backgroundColor: guideColor }}
                          aria-hidden="true"
                        />
                      )}
                      <MillionGlowLogoSvg
                        concept="open-hex"
                        variant="horizontal"
                        wordmarkStyle={opt.id}
                        theme={logoTheme}
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={!isDark && digitalGlow}
                        idSuffix={`cmp-hdr-${opt.id}`}
                        className="h-9 w-auto"
                      />
                    </div>
                  </div>

                  {/* Preview 2: Real Footer Context (28px + Copy Alignment) */}
                  <div
                    className="px-5 py-5 transition-colors"
                    style={{
                      backgroundColor: stageBg,
                      color: stageText,
                    }}
                  >
                    <div
                      className="font-mono-spec text-[10px] uppercase tracking-[0.14em] mb-3.5"
                      style={{ color: stageMuted }}
                    >
                      Jaluse kontekst · 28 px + joondus
                    </div>

                    <div className="relative space-y-3.5">
                      {showGuides && (
                        <div
                          className="absolute left-0 top-[-4px] bottom-[-4px] w-px pointer-events-none"
                          style={{ backgroundColor: guideColor }}
                          aria-hidden="true"
                        />
                      )}
                      <MillionGlowLogoSvg
                        concept="open-hex"
                        variant="horizontal"
                        wordmarkStyle={opt.id}
                        theme={logoTheme}
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={!isDark && digitalGlow}
                        idSuffix={`cmp-ftr-${opt.id}`}
                        className="h-7 w-auto"
                      />
                      <p
                        className="text-xs leading-[1.65]"
                        style={{ color: stageMuted }}
                      >
                        Natural luminous mineral plasters and Firefly Stones.
                        Calm architectural stone by day, gentle starlight points
                        after dark without electricity.
                      </p>
                      <p
                        className="font-mono-spec text-[11px] font-medium tracking-[0.22em] uppercase"
                        style={{ color: isDark ? '#38F2FF' : '#101820' }}
                      >
                        AWAKE THE NIGHT.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Analysis Note + Apply & Download Buttons */}
                <div className="p-4 border-t border-white/10 space-y-3 bg-[#0C1117]">
                  <p className="text-xs leading-relaxed text-zinc-400">
                    {opt.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownload(opt.id, 'svg')}
                      className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-md text-[11px] font-medium border border-white/15 text-zinc-200 hover:bg-white/10 cursor-pointer transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>SVG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(opt.id, 'png-transparent')}
                      className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-md text-[11px] font-medium border border-white/15 text-zinc-200 hover:bg-white/10 cursor-pointer transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>PNG (läbipaistev)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(opt.id, 'png-bg')}
                      className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-md text-[11px] font-medium border border-white/15 text-zinc-200 hover:bg-white/10 cursor-pointer transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>PNG (taustaga)</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setWordmarkStyle(opt.id)}
                    className="w-full min-h-[40px] px-4 rounded-lg text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90 border"
                    style={
                      isSelected
                        ? {
                            backgroundColor: '#38F2FF',
                            color: '#050505',
                            borderColor: 'transparent',
                          }
                        : {
                            backgroundColor: 'transparent',
                            color: '#F2F2EE',
                            borderColor: 'rgba(255,255,255,0.22)',
                          }
                    }
                  >
                    {isSelected
                      ? 'Valitud veebilehel'
                      : 'Rakenda proovimiseks veebilehel'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Footer */}
        <div className="px-5 sm:px-7 py-3.5 border-t border-white/10 bg-[#070A0E] flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-zinc-400">
            Valik rakendub kohe veebilehe päises ja jaluses — võid võrdluse igal ajal ülemisest ribast uuesti avada.
          </p>
          <button
            type="button"
            onClick={() => setLogoCompareOpen(false)}
            className="px-4 min-h-[38px] rounded-lg text-xs font-semibold bg-white text-[#050505] hover:opacity-90 cursor-pointer"
          >
            Sulge ja vaata lehel
          </button>
        </div>
      </div>
    </div>
  );
};
