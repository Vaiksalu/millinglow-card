import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Printer,
} from 'lucide-react';
import {
  downloadPngFromSvg,
  downloadSvgElement,
  getGlowHex,
  getLogoInkHex,
  getNightSurfaceHex,
  getSurfacePalette,
  GLOW_ACCENTS,
  GlowAccent,
  LockupVariant,
  LOGO_CONCEPTS,
  LogoConceptId,
  LogoInkTone,
  MillionGlowLogoSvg,
  NIGHT_SURFACES,
  NightSurface,
  PRIMARY_CONCEPT_IDS,
  SurfaceTheme,
} from './MillionGlowLogos';
import { MWStarSwatchIcon } from './GeometricTypography';
import { ResilientImage } from './MockupShowcase';
import { SurfaceThemeSwitch } from './SurfaceThemeSwitch';
import { IconSystemSection } from './IconSystemSection';
import { RhombusElementsLab } from './RhombusElementsLab';
import { WebVisualsShowcase } from './WebVisualsShowcase';
import {
  BRAND_ARCHITECTURE,
  BRAND_BOOK_CHAPTERS,
  BRAND_PILLARS,
  COPY_BANK,
  FULL_COLOR_SPECS,
  LOGO_SIZE_SPECS,
  PRODUCTION_CHECKLIST,
  TONE_OF_VOICE_PRINCIPLES,
  TYPE_HIERARCHY,
  VOICE_COMPARISONS,
} from '../data/brandBookData';

interface BrandBookViewProps {
  concept: LogoConceptId;
  onChangeConcept: (concept: LogoConceptId) => void;
  theme: SurfaceTheme;
  onChangeTheme: (theme: SurfaceTheme) => void;
  glowAccent: GlowAccent;
  onChangeGlowAccent: (accent: GlowAccent) => void;
  nightSurface: NightSurface;
  onChangeNightSurface: (surface: NightSurface) => void;
  logoInk: LogoInkTone;
  onChangeLogoInk: (ink: LogoInkTone) => void;
  digitalGlow: boolean;
  onOpenStudioSection: (sectionId?: string) => void;
}

const BOOK_LOCKUPS: { id: LockupVariant; label: string; usage: string; sizeClass: string }[] = [
  { id: 'horizontal', label: 'Põhilogo', usage: 'Veebipäis · Arve · Visiitkaart', sizeClass: 'w-52' },
  { id: 'stacked', label: 'Vertikaalne', usage: 'Näidistahvel · Kaustakaas · Pakend', sizeClass: 'w-36' },
  { id: 'icon', label: 'Ikoon MG', usage: 'Favicon · Avatar · Nurgamärk', sizeClass: 'w-20' },
  { id: 'wordmark', label: 'Sõnamärk', usage: 'Kaustaseljale · Bänner · Jalus', sizeClass: 'w-52' },
];

const FULL_ESTONIAN_MANIFESTO = `MISSIOON
Million Glow loob tooteid ja elamusi, mis muudavad pimeduse taas maagiliseks.
Me ühendame innovatsiooni, disaini ja looduse, et tuua valgus sinna, kus elektrit ei ole vaja. Meie eesmärk on luua kestlikke lahendusi, mis aitavad inimestel kogeda rohkem imetlust, rohkem tähistaevast ja rohkem hetki, mis jäävad meelde kogu eluks.
Million Glow aitab inimestel avastada maailma, kus valgus ei võitle pimedusega, vaid eksisteerib sellega harmoonias.

VISIOON
Meie visioon on saada maailma juhtivaks brändiks, mis loob uusi viise öö kogemiseks.
Soovime luua miljoneid helendavaid hetki üle maailma – kodudes, aedades, linnades, turismiobjektidel ja looduses. Näeme tulevikku, kus inimesed vaatavad rohkem tähti kui tänavalampe, kus öine keskkond on sama inspireeriv kui päevane ning kus Million Glow on saanud kvaliteetse, innovaatilise ja emotsionaalse öödisaini sümboliks.
Me ei loo lihtsalt tooteid. Me loome maailma, kus öö särab.`;

export const BrandBookView: React.FC<BrandBookViewProps> = ({
  concept,
  onChangeConcept,
  theme,
  onChangeTheme,
  glowAccent,
  onChangeGlowAccent,
  nightSurface,
  onChangeNightSurface,
  logoInk,
  onChangeLogoInk,
  digitalGlow,
  onOpenStudioSection,
}) => {
  const [activeChapter, setActiveChapter] = useState<string>(BRAND_BOOK_CHAPTERS[0].id);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [shortPair, setShortPair] = useState<'recommended' | 'minimal'>('recommended');

  const lockupSvgRefs = useRef<Record<LockupVariant, HTMLDivElement | null>>({
    horizontal: null,
    stacked: null,
    icon: null,
    wordmark: null,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
      );

      let current = BRAND_BOOK_CHAPTERS[0].id;
      for (const ch of BRAND_BOOK_CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = ch.id;
          }
        }
      }
      setActiveChapter(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const primaryConcepts = PRIMARY_CONCEPT_IDS.map(
    (id) => LOGO_CONCEPTS.find((c) => c.id === id)!
  );
  const activeConceptMeta =
    LOGO_CONCEPTS.find((c) => c.id === concept) ?? LOGO_CONCEPTS[0];
  const activeGlowMeta =
    GLOW_ACCENTS.find((g) => g.id === glowAccent) ?? GLOW_ACCENTS[0];

  const palette = getSurfacePalette(
    theme,
    glowAccent,
    undefined,
    nightSurface,
    logoInk
  );
  const nightBgHex = getNightSurfaceHex(nightSurface);
  const logoInkHex = getLogoInkHex(logoInk);
  const activeNightAccent = getGlowHex(glowAccent, 'night');
  const activeDayAccent = getGlowHex(glowAccent, 'day');

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleDownloadBookLockup = (
    lockupId: LockupVariant,
    format: 'svg' | 'png'
  ) => {
    const svg = lockupSvgRefs.current[lockupId]?.querySelector('svg') ?? null;
    const suffix = theme === 'night' ? `night-${nightSurface}` : `${theme}-${logoInk}`;
    const filename = `million-glow-brandbook-${concept}-${lockupId}-${glowAccent}-${suffix}`;
    if (format === 'svg') {
      downloadSvgElement(svg, filename);
    } else {
      downloadPngFromSvg(svg, filename, theme === 'mono' ? null : palette.bg);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const primaryColors = FULL_COLOR_SPECS.filter((c) => c.group === 'primary');
  const mineralColors = FULL_COLOR_SPECS.filter((c) => c.group === 'mineral');
  const phosphorColors = FULL_COLOR_SPECS.filter((c) => c.group === 'phosphor');

  return (
    <div className="py-8 lg:py-12">
      {/* Subtle Top Reading Progress Hairline (Screen only) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none print:hidden"
      >
        <div
          className="h-full transition-[width] duration-150"
          style={{
            width: `${scrollProgress}%`,
            backgroundColor:
              theme === 'night' ? activeNightAccent : logoInkHex,
          }}
        />
      </div>

      {/* Live Brand Book Configuration Toolbar */}
      <div className="mb-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mr-1">
            Brändiraamatu logo:
          </span>
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/75 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
            role="group"
            aria-label="Vali brändiraamatus näidatav logo"
          >
            {primaryConcepts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeConcept(item.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  concept === item.id
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SurfaceThemeSwitch
            value={theme}
            onChange={onChangeTheme}
            glowAccent={glowAccent}
            inkTone={logoInk}
            onChangeInkTone={onChangeLogoInk}
          />
          <div
            className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60"
            role="group"
            aria-label="Öötausta toon"
          >
            {NIGHT_SURFACES.map((surface) => (
              <button
                key={surface.id}
                type="button"
                onClick={() => onChangeNightSurface(surface.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  nightSurface === surface.id
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0"
                  style={{ backgroundColor: surface.hex }}
                  aria-hidden="true"
                />
                <span>{surface.label}</span>
              </button>
            ))}
          </div>
          <div
            className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60"
            role="group"
            aria-label="Helendustoon"
          >
            {GLOW_ACCENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeGlowAccent(item.id)}
                className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  glowAccent === item.id
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <MWStarSwatchIcon
                  glowColor={item.nightHex}
                  active={glowAccent === item.id}
                  size={15}
                />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Horizontal Chapter Jump Strip */}
      <div className="lg:hidden mb-6 overflow-x-auto pb-2 print:hidden">
        <div className="inline-flex items-center gap-1.5">
          {BRAND_BOOK_CHAPTERS.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                activeChapter === ch.id
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-600 dark:bg-zinc-800 dark:text-white'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              {ch.number}. {ch.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Main Editorial Grid: Sticky Chapter Rail + Full Brand Book Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-[224px_1fr] gap-10 items-start">
        {/* Sticky Chapter Index Rail */}
        <aside className="hidden lg:block sticky top-24 print:hidden">
          <div className="pb-4 mb-4 border-b border-zinc-200 dark:border-zinc-800">
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              Sisukord · 2026
            </p>
            <p className="mt-1 text-sm font-semibold text-zinc-950 dark:text-white">
              Million Glow Brändiraamat
            </p>
          </div>

          <nav aria-label="Brändiraamatu peatükid" className="space-y-1">
            {BRAND_BOOK_CHAPTERS.map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  className={`flex items-baseline gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-colors ${
                    isActive
                      ? 'bg-zinc-200/80 dark:bg-zinc-900 text-zinc-950 dark:text-white font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200 hover:bg-zinc-200/40 dark:hover:bg-zinc-900/50'
                  }`}
                >
                  <span className="font-mono-spec text-[11px] text-zinc-400 dark:text-zinc-500 shrink-0">
                    {ch.number}
                  </span>
                  <span className="truncate">{ch.shortTitle}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
            <button
              type="button"
              onClick={handlePrint}
              className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Prindi / Salvesta PDF</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenStudioSection('animatsioon')}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/50 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Ava logostuudio</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </aside>

        {/* Brand Book Content Column */}
        <div className="min-w-0 space-y-16">
          {/* ================================================================
              CHAPTER 00: COVER & BRAND ESSENCE
          ================================================================ */}
          <section id="bb-cover" className="scroll-mt-24">
            <div
              className={`rounded-2xl border overflow-hidden transition-colors ${
                theme === 'night' ? 'border-zinc-800' : 'border-zinc-300'
              }`}
              style={{ backgroundColor: palette.bg }}
            >
              <div className="p-8 sm:p-12 lg:p-14">
                <div
                  className={`flex flex-wrap items-center justify-between gap-3 pb-8 border-b text-xs font-mono-spec ${
                    theme === 'night'
                      ? 'border-white/10 text-zinc-400'
                      : 'border-black/10 text-zinc-600'
                  }`}
                >
                  <span>MILLION GLOW · BRÄNDIRAAMAT · VÄLJAANNE 2026</span>
                  <span>
                    {activeConceptMeta.name} · {activeGlowMeta.code} ·{' '}
                    {theme === 'night' ? nightBgHex : logoInkHex}
                  </span>
                </div>

                <div className="my-12 lg:my-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-6">
                    <div className="max-w-[360px]">
                      <MillionGlowLogoSvg
                        concept={concept}
                        variant="stacked"
                        theme={theme}
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={theme === 'day' && digitalGlow}
                        idSuffix="brandbook-cover"
                        className="w-full h-auto"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <p
                      className="font-mono-spec text-[11px] uppercase tracking-[0.2em]"
                      style={{
                        color:
                          theme === 'night'
                            ? activeNightAccent
                            : theme === 'day'
                            ? activeDayAccent
                            : logoInkHex,
                      }}
                    >
                      Terviklik identiteedijuhend
                    </p>
                    <h1
                      className="text-2xl sm:text-[30px] font-light leading-[1.18] text-balance"
                      style={{
                        color: theme === 'night' ? '#F4F4F0' : logoInkHex,
                      }}
                    >
                      To bring wonder back to the night.
                    </h1>
                    <p
                      className={`text-sm sm:text-[15px] leading-relaxed ${
                        theme === 'night' ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      See brändiraamat koondab Million Glow strateegia, missiooni, visiooni, logosüsteemi, värvikoodid, tüpograafia, pildikeele, hääletooni ja trükireeglid ühte ühtsesse tervikusse.
                    </p>
                    <p
                      className="text-sm font-medium pt-2"
                      style={{
                        color: theme === 'night' ? '#F4F4F0' : logoInkHex,
                      }}
                    >
                      „Me ei loo lihtsalt tooteid. Me loome maailma, kus öö särab.“
                    </p>
                  </div>
                </div>

                <dl
                  className={`pt-6 border-t grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs ${
                    theme === 'night' ? 'border-white/10' : 'border-black/10'
                  }`}
                >
                  {[
                    { k: 'Põhisüsteem', v: '60° M+W vektor + GLO ★ ILLION' },
                    { k: 'Põhitoonid', v: '#101820 · #050505 · #F4F4F0' },
                    { k: 'Helendusspekter', v: 'PSB Tsüaan · PYG Roheline · PBL Sinine' },
                    { k: 'Tüpograafia', v: 'Manrope · IBM Plex Mono · Montserrat' },
                  ].map((meta) => (
                    <div key={meta.k}>
                      <dt
                        className={
                          theme === 'night' ? 'text-zinc-500' : 'text-zinc-500'
                        }
                      >
                        {meta.k}
                      </dt>
                      <dd
                        className="mt-1 font-medium font-mono-spec"
                        style={{
                          color: theme === 'night' ? '#F4F4F0' : logoInkHex,
                        }}
                      >
                        {meta.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* ================================================================
              CHAPTER 01: STRATEGY, MISSION, VISION & VALUES
          ================================================================ */}
          <section
            id="bb-strategy"
            className="scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 print-break-before"
          >
            <div className="mb-8">
              <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                01. Brändi vundament
              </p>
              <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white text-balance">
                Strateegia, missioon, visioon ja väärtused
              </h2>
            </div>

            {/* Mission & Vision Full Text */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 sm:p-7 flex flex-col justify-between gap-4 print-avoid-break">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono-spec uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    <span>Missioon</span>
                    <span>ET · Täisversioon</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold text-zinc-950 dark:text-white leading-snug">
                    Million Glow loob tooteid ja elamusi, mis muudavad pimeduse taas maagiliseks.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Me ühendame innovatsiooni, disaini ja looduse, et tuua valgus sinna, kus elektrit ei ole vaja. Meie eesmärk on luua kestlikke lahendusi, mis aitavad inimestel kogeda rohkem imetlust, rohkem tähistaevast ja rohkem hetki, mis jäävad meelde kogu eluks.
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-900 dark:text-zinc-200">
                    Million Glow aitab inimestel avastada maailma, kus valgus ei võitle pimedusega, vaid eksisteerib sellega harmoonias.
                  </p>
                </div>
                <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <span className="text-zinc-500 dark:text-zinc-400">
                    Looduslik valgus · 0 W elekter
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('bb-manifesto-et', FULL_ESTONIAN_MANIFESTO)}
                    className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer print:hidden"
                  >
                    {copiedKey === 'bb-manifesto-et' ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Kopeeritud</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Kopeeri tekst</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 sm:p-7 flex flex-col justify-between gap-4 print-avoid-break">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono-spec uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    <span>Visioon</span>
                    <span>ET · Täisversioon</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold text-zinc-950 dark:text-white leading-snug">
                    Meie visioon on saada maailma juhtivaks brändiks, mis loob uusi viise öö kogemiseks.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Soovime luua miljoneid helendavaid hetki üle maailma – kodudes, aedades, linnades, turismiobjektidel ja looduses. Näeme tulevikku, kus inimesed vaatavad rohkem tähti kui tänavalampe, kus öine keskkond on sama inspireeriv kui päevane ning kus Million Glow on saanud kvaliteetse, innovaatilise ja emotsionaalse öödisaini sümboliks.
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-900 dark:text-zinc-200">
                    Me ei loo lihtsalt tooteid. Me loome maailma, kus öö särab.
                  </p>
                </div>
                <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
                  Kodud · Aiad · Linnad · Turismiobjektid · Loodus
                </div>
              </div>
            </div>

            {/* Investor / Website Short Statement Switcher */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 sm:p-7 mb-8 print-avoid-break">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                <div>
                  <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    Rahvusvaheline lühiversioon · Investor & Koduleht
                  </p>
                </div>
                <div className="flex items-center gap-2 print:hidden">
                  <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => setShortPair('recommended')}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer ${
                        shortPair === 'recommended'
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      Põhikombinatsioon
                    </button>
                    <button
                      type="button"
                      onClick={() => setShortPair('minimal')}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer ${
                        shortPair === 'minimal'
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      Wake the Night
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    Mission
                  </span>
                  <p className="mt-1.5 text-xl font-semibold text-zinc-950 dark:text-white">
                    {shortPair === 'recommended'
                      ? '“To bring wonder back to the night.”'
                      : '“Wake the Night.”'}
                  </p>
                </div>
                <div>
                  <span className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    Vision
                  </span>
                  <p className="mt-1.5 text-xl font-semibold text-zinc-950 dark:text-white">
                    {shortPair === 'recommended'
                      ? '“Create a million glowing moments around the world.”'
                      : '“A world illuminated by nature, not electricity.”'}
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Brand Pillars */}
            <div className="mb-8">
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white mb-4">
                Neli brändi tugisammast
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {BRAND_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 print-avoid-break"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-zinc-950 dark:text-white">
                        {pillar.title}
                      </h4>
                      <span className="font-mono-spec text-xs text-zinc-400 dark:text-zinc-500">
                        {pillar.index}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                      {pillar.summary}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Brand Architecture & Positioning Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 print-avoid-break">
                <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  Brändiarhitektuur · Tootesuundade jaotus
                </p>
                <div className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
                  {BRAND_ARCHITECTURE.map((branch) => (
                    <div key={branch.code} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-sm font-semibold text-zinc-950 dark:text-white">
                          {branch.line}
                        </h4>
                        <span className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                          {branch.code} · {branch.grain}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        {branch.category}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {branch.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 flex flex-col justify-between print-avoid-break">
                <div>
                  <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    Positsioneerimiskaart · Arhetüüp
                  </p>
                  <h4 className="mt-1 text-sm font-semibold text-zinc-950 dark:text-white">
                    Looja × Avastaja (Creator / Explorer)
                  </h4>
                </div>

                {/* Clean Geometric SVG Positioning Chart */}
                <div className="my-4">
                  <svg
                    viewBox="0 0 320 220"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Million Glow turupositsioneerimise maatriks"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="318"
                      height="218"
                      rx="10"
                      fill={theme === 'night' ? '#08090C' : '#F8F8F5'}
                      stroke={theme === 'night' ? '#27272A' : '#E4E4E7'}
                    />
                    {/* Axes */}
                    <line
                      x1="160"
                      y1="26"
                      x2="160"
                      y2="194"
                      stroke={theme === 'night' ? '#3F3F46' : '#D4D4D8'}
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="24"
                      y1="110"
                      x2="296"
                      y2="110"
                      stroke={theme === 'night' ? '#3F3F46' : '#D4D4D8'}
                      strokeDasharray="3 3"
                    />
                    {/* Axis Labels */}
                    <text
                      x="160"
                      y="18"
                      textAnchor="middle"
                      fontSize="9"
                      fill={theme === 'night' ? '#A1A1AA' : '#52525B'}
                    >
                      ARHITEKTUURNE DISAIN JA ELAMUS
                    </text>
                    <text
                      x="160"
                      y="211"
                      textAnchor="middle"
                      fontSize="9"
                      fill={theme === 'night' ? '#71717A' : '#71717A'}
                    >
                      UTILITAARNE / MASSTOODE
                    </text>
                    <text
                      x="20"
                      y="104"
                      textAnchor="start"
                      fontSize="8.5"
                      fill={theme === 'night' ? '#71717A' : '#71717A'}
                    >
                      ELEKTRILINE
                    </text>
                    <text
                      x="300"
                      y="104"
                      textAnchor="end"
                      fontSize="8.5"
                      fill={theme === 'night' ? '#A1A1AA' : '#52525B'}
                    >
                      LOODUSLIK · 0 W
                    </text>

                    {/* Competitors */}
                    <circle
                      cx="84"
                      cy="154"
                      r="5"
                      fill={theme === 'night' ? '#52525B' : '#A1A1AA'}
                    />
                    <text
                      x="84"
                      y="170"
                      textAnchor="middle"
                      fontSize="8.5"
                      fill={theme === 'night' ? '#71717A' : '#71717A'}
                    >
                      Tänavavalgustus / LED
                    </text>

                    <circle
                      cx="228"
                      cy="158"
                      r="5"
                      fill={theme === 'night' ? '#52525B' : '#A1A1AA'}
                    />
                    <text
                      x="228"
                      y="174"
                      textAnchor="middle"
                      fontSize="8.5"
                      fill={theme === 'night' ? '#71717A' : '#71717A'}
                    >
                      Plastik-helenduskivid
                    </text>

                    <circle
                      cx="88"
                      cy="62"
                      r="5"
                      fill={theme === 'night' ? '#52525B' : '#A1A1AA'}
                    />
                    <text
                      x="88"
                      y="78"
                      textAnchor="middle"
                      fontSize="8.5"
                      fill={theme === 'night' ? '#71717A' : '#71717A'}
                    >
                      Disainvalgustid
                    </text>

                    {/* Million Glow Focal Marker */}
                    <circle
                      cx="244"
                      cy="54"
                      r="14"
                      fill={
                        theme === 'night'
                          ? `${activeNightAccent}24`
                          : `${activeDayAccent}22`
                      }
                    />
                    <circle
                      cx="244"
                      cy="54"
                      r="6"
                      fill={theme === 'night' ? activeNightAccent : logoInkHex}
                    />
                    <text
                      x="244"
                      y="81"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill={theme === 'night' ? '#F4F4F0' : logoInkHex}
                    >
                      MILLION GLOW
                    </text>
                  </svg>
                </div>

                <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Unikaalne tühimik turul: kõrge arhitektuurne disainiväärtus ühendatud täielikult elektrivaba, tähistaevast säästva mineraalse järelhelendusega.
                </p>
              </div>
            </div>
          </section>

          {/* ================================================================
              CHAPTER 02: LOGO SYSTEM, GEOMETRY & CLEAR SPACE
          ================================================================ */}
          <section
            id="bb-logo"
            className="scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 print-break-before"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                  02. Visuaalne märk ja ehitus
                </p>
                <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white text-balance">
                  Logosüsteem, geomeetria ja turvaala
                </h2>
              </div>
              <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                Aktiivne versioon: {activeConceptMeta.name}
              </span>
            </div>

            {/* 4 Official Lockups with SVG/PNG Download */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {BOOK_LOCKUPS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col justify-between print-avoid-break"
                >
                  <div
                    ref={(el) => {
                      lockupSvgRefs.current[item.id] = el;
                    }}
                    className="h-44 p-6 flex items-center justify-center transition-colors"
                    style={{ backgroundColor: palette.bg }}
                  >
                    <div className={item.sizeClass}>
                      <MillionGlowLogoSvg
                        concept={concept}
                        variant={item.id}
                        theme={theme}
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={theme === 'day' && digitalGlow}
                        idSuffix={`bb-lockup-${item.id}`}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                  <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                        {item.label}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {item.usage}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 print:hidden">
                      <button
                        type="button"
                        onClick={() => handleDownloadBookLockup(item.id, 'svg')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        <Download className="w-3 h-3" aria-hidden="true" />
                        <span>SVG</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadBookLockup(item.id, 'png')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer"
                      >
                        <Download className="w-3 h-3" aria-hidden="true" />
                        <span>PNG</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Space & Construction Schematic */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-stretch">
              <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col print-avoid-break">
                <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-950 dark:text-white">
                    Turvaala skeem (Clear Space = 1X)
                  </span>
                  <span className="font-mono-spec text-zinc-500 dark:text-zinc-400">
                    X = tähe kõrgus · 60° võrgustik
                  </span>
                </div>
                <div
                  className="flex-1 p-8 sm:p-10 flex items-center justify-center relative"
                  style={{ backgroundColor: palette.bg }}
                >
                  {/* Safe Zone Measurement Box */}
                  <div
                    className="relative p-8 sm:p-10 border border-dashed"
                    style={{
                      borderColor:
                        theme === 'night'
                          ? `${activeNightAccent}80`
                          : `${activeDayAccent}99`,
                    }}
                  >
                    {/* X Corner Labels */}
                    <span
                      className="absolute top-1.5 left-1/2 -translate-x-1/2 font-mono-spec text-[10px]"
                      style={{
                        color:
                          theme === 'night' ? activeNightAccent : activeDayAccent,
                      }}
                    >
                      1X
                    </span>
                    <span
                      className="absolute bottom-1.5 left-1/2 -translate-x-1/2 font-mono-spec text-[10px]"
                      style={{
                        color:
                          theme === 'night' ? activeNightAccent : activeDayAccent,
                      }}
                    >
                      1X
                    </span>
                    <span
                      className="absolute left-2 top-1/2 -translate-y-1/2 font-mono-spec text-[10px]"
                      style={{
                        color:
                          theme === 'night' ? activeNightAccent : activeDayAccent,
                      }}
                    >
                      1X
                    </span>
                    <span
                      className="absolute right-2 top-1/2 -translate-y-1/2 font-mono-spec text-[10px]"
                      style={{
                        color:
                          theme === 'night' ? activeNightAccent : activeDayAccent,
                      }}
                    >
                      1X
                    </span>

                    {/* Inner Bounding Frame */}
                    <div
                      className="border p-2"
                      style={{
                        borderColor:
                          theme === 'night'
                            ? 'rgba(255,255,255,0.22)'
                            : 'rgba(16,24,32,0.22)',
                      }}
                    >
                      <div className="w-52 sm:w-64">
                        <MillionGlowLogoSvg
                          concept={concept}
                          variant="horizontal"
                          theme={theme}
                          glowAccent={glowAccent}
                          logoInk={logoInk}
                          digitalGlow={theme === 'day' && digitalGlow}
                          idSuffix="bb-clearspace"
                          className="w-full h-auto"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 flex flex-col justify-between gap-4 print-avoid-break">
                <div>
                  <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    Geomeetria reeglid
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-zinc-950 dark:text-white">
                    60° kuusnurkne sümmeetria
                  </h3>
                  <ul className="mt-4 space-y-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    <li>
                      <strong className="text-zinc-900 dark:text-zinc-100">
                        M + W ühtsus:
                      </strong>{' '}
                      Ülemine M ja alumine W moodustavad suletud või avatud 60° kuusnurga, mille negatiivruumis sünnib kuueharuline täht.
                    </li>
                    <li>
                      <strong className="text-zinc-900 dark:text-zinc-100">
                        Turvaala (1X):
                      </strong>{' '}
                      Logo ümber peab alati jääma vähemalt ühe tähekõrguse (1X) ulatuses vaba pinda — sinna ei tohi paigutada teksti, äärejooni ega teisi märke.
                    </li>
                    <li>
                      <strong className="text-zinc-900 dark:text-zinc-100">
                        Öö vs Päev värviloogika:
                      </strong>{' '}
                      Öötaustal (#050505 või #101820) on kiri valge (#F4F4F0) ja M/W kujutised helendavas aktsenttoonis. Päevataustal (#F4F4F0 või #FFFFFF) on kogu logo puhtalt monokroomne (#050505 või #101820) ilma värvita — keskne kuueharuline täht jääb selgeks negatiivruumiks.
                    </li>
                    <li>
                      <strong className="text-zinc-900 dark:text-zinc-100">
                        Trükikindel joon:
                      </strong>{' '}
                      Kõik vektorjooned on optimeeritud ≥ 6,6 px paksusega ilma kaduvate nõeltippudeta.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Minimum Sizes Table */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden print-avoid-break">
              <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                  Miinimumsuurused ja kasutusjuhis
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                      <th className="py-3 px-6 font-medium">Lukustus</th>
                      <th className="py-3 px-4 font-medium">Min. trükk</th>
                      <th className="py-3 px-4 font-medium">Min. digi</th>
                      <th className="py-3 px-4 font-medium">Turvaala</th>
                      <th className="py-3 px-6 font-medium">Peamine kasutus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {LOGO_SIZE_SPECS.map((row) => (
                      <tr key={row.variant} className="text-zinc-700 dark:text-zinc-300">
                        <td className="py-3 px-6 font-medium text-zinc-950 dark:text-white whitespace-nowrap">
                          {row.variant}
                        </td>
                        <td className="py-3 px-4 font-mono-spec whitespace-nowrap">
                          {row.minPrint}
                        </td>
                        <td className="py-3 px-4 font-mono-spec whitespace-nowrap">
                          {row.minDigital}
                        </td>
                        <td className="py-3 px-4 font-mono-spec whitespace-nowrap">
                          {row.clearSpace}
                        </td>
                        <td className="py-3 px-6 text-zinc-500 dark:text-zinc-400">
                          {row.bestUse}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* ================================================================
              CHAPTER 03: LOGO DO'S & DON'TS
          ================================================================ */}
          <section
            id="bb-misuse"
            className="scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 print-break-before"
          >
            <div className="mb-8">
              <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                03. Märgi puutumatuse reeglid
              </p>
              <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white text-balance">
                Keelatud kasutusviisid
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
                Järjepidev bränd eeldab, et logo geomeetriat, proportsioone ja kontrasti ei muudeta. Allolevad muudatused ei ole lubatud üheski kanalis.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* 1. Stretch */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden print-avoid-break">
                <div
                  className="h-36 p-5 flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: palette.bg }}
                >
                  <div className="w-44 scale-x-125 scale-y-75 opacity-90">
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant="horizontal"
                      theme={theme}
                      glowAccent={glowAccent}
                      logoInk={logoInk}
                      digitalGlow={false}
                      idSuffix="misuse-stretch"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
                <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                  <p className="font-mono-spec text-[11px] font-semibold text-red-600 dark:text-red-400">
                    KEELATUD · 01
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-950 dark:text-white">
                    Ära venita ega suru kokku
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    Säilita alati 1:1 kuvasuhe, et 60° kuusnurk ei deformeeruks.
                  </p>
                </div>
              </div>

              {/* 2. Rotate */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden print-avoid-break">
                <div
                  className="h-36 p-5 flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: palette.bg }}
                >
                  <div className="w-40 -rotate-12 opacity-90">
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant="horizontal"
                      theme={theme}
                      glowAccent={glowAccent}
                      logoInk={logoInk}
                      digitalGlow={false}
                      idSuffix="misuse-rotate"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
                <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                  <p className="font-mono-spec text-[11px] font-semibold text-red-600 dark:text-red-400">
                    KEELATUD · 02
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-950 dark:text-white">
                    Ära pööra logo kaldu
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    Logo seisab alati horisontaalsel baasjoonel, mitte diagonaalis.
                  </p>
                </div>
              </div>

              {/* 3. Heavy Neon Glow on Static */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden print-avoid-break">
                <div
                  className="h-36 p-5 flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: nightBgHex }}
                >
                  <div
                    className="w-44"
                    style={{
                      filter: `drop-shadow(0 0 14px ${activeNightAccent}) drop-shadow(0 0 26px ${activeNightAccent})`,
                    }}
                  >
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant="horizontal"
                      theme="night"
                      glowAccent={glowAccent}
                      logoInk={logoInk}
                      digitalGlow={false}
                      idSuffix="misuse-glow"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
                <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                  <p className="font-mono-spec text-[11px] font-semibold text-red-600 dark:text-red-400">
                    KEELATUD · 03
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-950 dark:text-white">
                    Ära lisa staatilisele logole uduhelendust
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    Helenduse kuma ja pulss kuuluvad ainult ekraanianimatsioonidesse.
                  </p>
                </div>
              </div>

              {/* 4. Low Contrast */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden print-avoid-break">
                <div className="h-36 p-5 flex items-center justify-center bg-[#3A3D40]">
                  <div className="w-44 opacity-35">
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant="horizontal"
                      theme="mono"
                      glowAccent={glowAccent}
                      logoInk="black"
                      digitalGlow={false}
                      idSuffix="misuse-contrast"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
                <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                  <p className="font-mono-spec text-[11px] font-semibold text-red-600 dark:text-red-400">
                    KEELATUD · 04
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-950 dark:text-white">
                    Ära aseta madala kontrastiga pinnale
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    Tumeda halli või kirju kivi peal kasuta alati valget ööversiooni.
                  </p>
                </div>
              </div>

              {/* 5. Retyping Logo */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden print-avoid-break">
                <div
                  className="h-36 p-5 flex items-center justify-center"
                  style={{ backgroundColor: palette.bg }}
                >
                  <span
                    className="text-xl italic font-serif tracking-wide"
                    style={{
                      color: theme === 'night' ? '#F4F4F0' : logoInkHex,
                    }}
                  >
                    Million Glow
                  </span>
                </div>
                <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                  <p className="font-mono-spec text-[11px] font-semibold text-red-600 dark:text-red-400">
                    KEELATUD · 05
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-950 dark:text-white">
                    Ära trüki logo ümber suvalise fondiga
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    Kasuta alati originaalset SVG-vektorit koos 60° M ja W tähtedega.
                  </p>
                </div>
              </div>

              {/* 6. Off-brand Rainbow/Gradient */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden print-avoid-break">
                <div
                  className="h-36 p-5 flex items-center justify-center"
                  style={{
                    background:
                      'linear-gradient(135deg, #ec4899 0%, #f59e0b 100%)',
                  }}
                >
                  <div className="w-44">
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant="horizontal"
                      theme="night"
                      glowAccent={glowAccent}
                      logoInk={logoInk}
                      digitalGlow={false}
                      idSuffix="misuse-gradient"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
                <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                  <p className="font-mono-spec text-[11px] font-semibold text-red-600 dark:text-red-400">
                    KEELATUD · 06
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-950 dark:text-white">
                    Ära kasuta brändiväliseid kirevaid taustu
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    Lubatud on ainult mineraalsed neutraalid, #101820, #050505 ja #F4F4F0.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================
              CHAPTER 04: COLOR SYSTEM & LIGHT SPECTRA
          ================================================================ */}
          <section
            id="bb-color"
            className="scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 print-break-before"
          >
            <div className="mb-8">
              <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                04. Materjalid ja valgusspektrid
              </p>
              <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white text-balance">
                Värvisüsteem (HEX · RGB · CMYK · Pantone)
              </h2>
            </div>

            {/* 60-30-10 Balance Strip */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 mb-8 print-avoid-break">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                  60–30–10 värvijaotuse reegel
                </h3>
                <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                  Helendus jääb alati 10% fookusaktsendiks
                </span>
              </div>
              <div className="h-9 w-full rounded-xl overflow-hidden flex border border-zinc-200 dark:border-zinc-800">
                <div
                  className="h-full flex items-center px-3 text-[11px] font-mono-spec text-white"
                  style={{ width: '60%', backgroundColor: '#101820' }}
                >
                  60% · Öösinine / Must / Päevakivi
                </div>
                <div
                  className="h-full flex items-center px-3 text-[11px] font-mono-spec text-white"
                  style={{ width: '30%', backgroundColor: '#3A3D40' }}
                >
                  30% · Mineraalhallid
                </div>
                <div
                  className="h-full flex items-center justify-center px-2 text-[11px] font-mono-spec text-[#050505] font-semibold"
                  style={{ width: '10%', backgroundColor: activeNightAccent }}
                >
                  10%
                </div>
              </div>
              <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                Mida rahulikum ja tumedam on 60% taust (#101820 või #050505), seda maagilisemalt mõjub 10% fosforaktsent — täpselt nagu päris öötaevas.
              </p>
            </div>

            {/* 3 Swatch Groups */}
            {(
              [
                { title: 'Põhitoonid (60% pind ja kiri)', items: primaryColors },
                { title: 'Mineraalkrohvi neutraalid (30% struktuur)', items: mineralColors },
                { title: 'Reaalsed fosforaktsendid (10% helendus)', items: phosphorColors },
              ] as const
            ).map((group) => (
              <div key={group.title} className="mb-8 last:mb-6">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white mb-3">
                  {group.title}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {group.items.map((swatch) => {
                    const isCopied = copiedKey === swatch.hex;
                    return (
                      <div
                        key={swatch.hex}
                        className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col sm:flex-row print-avoid-break"
                      >
                        <button
                          type="button"
                          onClick={() => handleCopy(swatch.hex, swatch.hex)}
                          className="h-24 sm:h-auto sm:w-32 shrink-0 p-3 flex flex-col justify-between text-left cursor-pointer"
                          style={{ backgroundColor: swatch.hex }}
                          title={`Kopeeri ${swatch.hex}`}
                        >
                          <span
                            className={`font-mono-spec text-[10px] ${
                              swatch.darkText ? 'text-zinc-900/75' : 'text-white/75'
                            }`}
                          >
                            {swatch.code}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-mono-spec text-xs font-semibold ${
                              swatch.darkText ? 'text-zinc-950' : 'text-white'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3" aria-hidden="true" />
                                <span>Kopeeritud</span>
                              </>
                            ) : (
                              <>
                                <span>{swatch.hex}</span>
                                <Copy className="w-3 h-3 opacity-70 print:hidden" aria-hidden="true" />
                              </>
                            )}
                          </span>
                        </button>
                        <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                          <div>
                            <h4 className="text-sm font-semibold text-zinc-950 dark:text-white">
                              {swatch.name}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                              {swatch.usage}
                            </p>
                          </div>
                          <dl className="pt-2 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] font-mono-spec text-zinc-500 dark:text-zinc-400">
                            <div>
                              <span className="text-zinc-400">RGB:</span> {swatch.rgb}
                            </div>
                            <div>
                              <span className="text-zinc-400">CMYK:</span> {swatch.cmyk}
                            </div>
                            <div className="col-span-2">
                              <span className="text-zinc-400">Ref:</span> {swatch.pantone}
                            </div>
                          </dl>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* WCAG Contrast Reference */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 print-avoid-break">
              <div className="text-xs font-semibold text-zinc-950 dark:text-white mb-3">
                Kontrastsuse kontroll (WCAG 2.1)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  { fg: '#F4F4F0', bg: '#101820', label: 'Öösinine + Kivi', ratio: '16.4:1 AAA' },
                  { fg: '#101820', bg: '#F4F4F0', label: 'Päevakivi + Öösinine', ratio: '16.4:1 AAA' },
                  { fg: '#38F2FF', bg: '#050505', label: 'Must + Tsüaan', ratio: '14.9:1 AAA' },
                  { fg: '#38F2FF', bg: '#101820', label: 'Öösinine + Tsüaan', ratio: '13.2:1 AAA' },
                ].map((pair) => (
                  <div
                    key={pair.label}
                    className="rounded-xl p-3 border border-zinc-200 dark:border-zinc-800"
                    style={{ backgroundColor: pair.bg, color: pair.fg }}
                  >
                    <div className="font-semibold">{pair.label}</div>
                    <div className="mt-1 font-mono-spec text-[11px] opacity-90">
                      {pair.ratio}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================
              CHAPTER 05: TYPOGRAPHY & HIERARCHY
          ================================================================ */}
          <section
            id="bb-typography"
            className="scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 print-break-before"
          >
            <div className="mb-8">
              <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                05. Kirjatüübid ja rütm
              </p>
              <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white text-balance">
                Tüpograafia ja tekstihierarhia
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 print-avoid-break flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                      01 · Põhifont · Veeb &amp; UI
                    </span>
                    <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                      400 · 500 · 600 · 700
                    </span>
                  </div>
                  <h3 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                    Manrope
                  </h3>
                  <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    Kogu veebilehe, e-poe ja blogi põhifont — pealkirjad (SemiBold 600), sisutekst (Regular 400), navigatsioon ja nupud. Kaasaegne Põhjamaa arhitektuurne rütm nii tumedal kui heledal taustal.
                  </p>
                  <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Õõ Ää Öö Üü · 0123456789
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="font-normal">400 (Body)</span>
                  <span className="font-medium">500 (UI / Nav)</span>
                  <span className="font-semibold">600 (H1–H3)</span>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 flex flex-col justify-between gap-5 print-avoid-break">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                      02 · Tehniline · Mono
                    </span>
                    <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                      400 · 500
                    </span>
                  </div>
                  <h3 className="mt-2 text-2xl font-mono-spec font-medium text-zinc-950 dark:text-white">
                    IBM Plex Mono
                  </h3>
                  <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    Tehnilised spetsifikatsioonid, doseerimiskoodid, värvikoodid, hinnad ja mõõtkavad (tabular-nums).
                  </p>
                  <p className="mt-3 font-mono-spec text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    M10 · 1.0–1.6 mm · 15 g/kg · 0 W
                    <br />
                    #101820 · #050505 · PSB #38F2FF
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
                  Rangelt ainult numbrid, koodid, mõõdud, hinnad ja tehnilised näitajad (mitte turundussildid).
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 flex flex-col justify-between gap-5 print-avoid-break">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                      03 · Logo, Sildid &amp; Ülasildid
                    </span>
                    <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                      Bold 700
                    </span>
                  </div>
                  <h3
                    className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
                    style={{ fontFamily: '"Montserrat", sans-serif' }}
                  >
                    Montserrat
                  </h3>
                  <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    Ametlik logoloosungi font (AWAKE THE NIGHT) ning veebi väikeste suurtähtedega siltide (tags), kategooriamärkide ja sektsioonide ülasiltide (eyebrows) aktsentfont. Laiad geomeetrilised tähed (O, G, N) seovad veebi ühtseks MILLION GLOW sõnamärgiga.
                  </p>
                  <div className="mt-3 space-y-1.5">
                    <p className="font-brand-tag text-xs tracking-[0.22em] text-zinc-800 dark:text-zinc-200">
                      AWAKE THE NIGHT
                    </p>
                    <p className="font-brand-tag text-[10.5px] tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                      COLLECTION · SAMPLE KIT · PHYSICAL PROOF · PRO
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
                  <strong className="text-zinc-900 dark:text-zinc-200">
                    Logo põhisõnamärk (MILLION GLOW):
                  </strong>{' '}
                  eritellimusel 60° SVG-vektor, mida ei asendata kunagi kirjafondiga.
                </div>
              </div>
            </div>

            {/* Type Scale Table */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden print-avoid-break">
              <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                  Tekstihierarhia spetsifikatsioon
                </h3>
              </div>
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {TYPE_HIERARCHY.map((row) => (
                  <div
                    key={row.role}
                    className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
                  >
                    <div className="md:col-span-4">
                      <div className="text-xs font-semibold text-zinc-950 dark:text-white">
                        {row.role}
                      </div>
                      <div className="mt-0.5 font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                        {row.font}
                      </div>
                      <div className="font-mono-spec text-[11px] text-zinc-400 dark:text-zinc-500">
                        {row.size} · LH {row.lineHeight} · LS {row.tracking}
                      </div>
                    </div>
                    <div className="md:col-span-8">
                      <p
                        className={`text-zinc-900 dark:text-zinc-100 ${
                          row.role.includes('H1')
                            ? 'text-xl sm:text-2xl font-semibold tracking-tight'
                            : row.role.includes('H2')
                            ? 'text-lg font-semibold tracking-tight'
                            : row.role.includes('Loosung')
                            ? 'font-brand-tag text-xs tracking-[0.22em]'
                            : row.role.includes('Sildid')
                            ? 'font-brand-tag text-[10.5px] tracking-[0.16em] text-zinc-700 dark:text-zinc-200'
                            : row.role.includes('Tehniline')
                            ? 'font-mono-spec text-xs tracking-wider text-zinc-600 dark:text-zinc-300'
                            : 'text-sm leading-relaxed text-zinc-600 dark:text-zinc-300'
                        }`}
                      >
                        {row.sample}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================
              CHAPTER 06: ICON SYSTEM
          ================================================================ */}
          <IconSystemSection
            theme={theme}
            nightBgHex={nightBgHex}
            logoInkHex={logoInkHex}
            activeNightAccent={activeNightAccent}
            activeDayAccent={activeDayAccent}
          />

          {/* ================================================================
              CHAPTER 07: 60° RHOMBUS & BRAND ELEMENTS LAB
          ================================================================ */}
          <RhombusElementsLab
            glowAccent={glowAccent}
            onChangeGlowAccent={onChangeGlowAccent}
            logoInk={logoInk}
            embedded
          />

          {/* ================================================================
              CHAPTER 07: PHOTOGRAPHY, MATERIALITY & MOTION
          ================================================================ */}
          <section
            id="bb-imagery"
            className="scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 print-break-before"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                  07. Visuaalne atmosfäär
                </p>
                <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white text-balance">
                  Fotograafia, materjalikeel ja liikumisreeglid
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenStudioSection('animatsioon')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer whitespace-nowrap print:hidden"
              >
                <span>Vaata live-animatsiooni stuudios</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Verified Real Material Photography Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {[
                {
                  src: '/assets/aistudio/PXL_20261117_113716642_2d8c046e.jpg',
                  fig: 'Joonis 01 · Päevane mineraalkrohv',
                  caption:
                    'Looduslik 1,0–1,6 mm graniidi- ja kvartstera külgvalguses. Ei reeda päeval tehislikku helendust.',
                },
                {
                  src: '/assets/aistudio/PXL_20261117_113916503_d450fb3d.jpg',
                  fig: 'Joonis 02 · Öine tähistaeva helendus',
                  caption:
                    'Sama pind pimeduses: tuhanded looduslikult laetud mineraaliterad helendavad ilma elektrita.',
                },
                {
                  src: '/assets/aistudio/PXL_20261121_103405084_2e3f4b7f.jpg',
                  fig: 'Joonis 03 · Arhitektuurne fassaadipind',
                  caption:
                    'Puhtad jooned ja aus kivitekstuur, mis sobitub nii moodsa betooni kui ajaloolise kivi kõrvale.',
                },
                {
                  src: '/assets/aistudio/PXL_20261121_101930208_7e1e658e.jpg',
                  fig: 'Joonis 04 · Mineraalkrohvi näidistahvlid',
                  caption:
                    'Füüsilised näidised arhitektidele ja klientidele — alati selge M9/M10 ja toonitähistusega.',
                },
              ].map((photo) => (
                <figure
                  key={photo.fig}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden print-avoid-break"
                >
                  <div className="aspect-[16/10] bg-zinc-950 overflow-hidden">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.fig}
                      fallbackTitle={photo.fig}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                    <div className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                      {photo.fig}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Art Direction & Motion Guidelines */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 print-avoid-break">
                <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  Päevafoto
                </p>
                <h3 className="mt-1.5 text-sm font-semibold text-zinc-950 dark:text-white">
                  Loomulik tekstuur ja rahu
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Kasuta pehmet loomulikku külgvalgust, et kivikrohvi 1,0–1,6 mm reljeef joonistuks selgelt välja. Hoia värvigamma jahe-neutraalne ja kadreering arhitektuurne.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 print-avoid-break">
                <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  Ööfoto
                </p>
                <h3 className="mt-1.5 text-sm font-semibold text-zinc-950 dark:text-white">
                  Autentne järelhelendus
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Pildista pika säriajaga reaalses pimeduses, kus taevas on sügav #101820 öösinine. Väldi ülekeeratud HDR-efekte ja kunstlikke Photoshopi helendusringe.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 print-avoid-break">
                <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  Liikumiskeel (Motion)
                </p>
                <h3 className="mt-1.5 text-sm font-semibold text-zinc-950 dark:text-white">
                  Kineetiline M+W ja hingav pulss
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  M ja W kohtuvad 60° trajektooril, avades keskse kuueharulise tähe. Helenduse õrn hingav pulseerimine (4,5–6 s tsükkel) on lubatud ainult video- ja veebianimatsioonides.
                </p>
              </div>
            </div>
          </section>

          {/* ================================================================
              CHAPTER 08: TONE OF VOICE & COPYWRITING
          ================================================================ */}
          <section
            id="bb-voice"
            className="scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 print-break-before"
          >
            <div className="mb-8">
              <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                08. Verbaalne identiteet
              </p>
              <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white text-balance">
                Hääletoon, sõnumid ja tekstinäidised
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {TONE_OF_VOICE_PRINCIPLES.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 print-avoid-break"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {item.title}
                    </h3>
                    <span className="font-mono-spec text-[11px] text-zinc-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Good vs Bad Voice Table */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden mb-8 print-avoid-break">
              <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                  Ütleme nii vs ei ütle nii
                </h3>
              </div>
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {VOICE_COMPARISONS.map((row, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs"
                  >
                    <div>
                      <span className="font-mono-spec text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Õige toon
                      </span>
                      <p className="mt-1 text-sm font-medium text-zinc-950 dark:text-white">
                        „{row.good}“
                      </p>
                      <p className="mt-1 text-zinc-500 dark:text-zinc-400">
                        {row.note}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono-spec text-[10px] uppercase tracking-wider text-red-600 dark:text-red-400">
                        Väldi
                      </span>
                      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 line-through">
                        „{row.bad}“
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ready-to-use Copy Bank */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {COPY_BANK.map((entry) => {
                const isCopied = copiedKey === entry.id;
                return (
                  <div
                    key={entry.id}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 flex flex-col justify-between gap-3 print-avoid-break"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                          {entry.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(entry.id, entry.text)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer print:hidden"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Kopeeritud</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Kopeeri</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 whitespace-pre-line">
                        {entry.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ================================================================
              CHAPTER 09: APPLICATIONS & PRODUCTION CHECKLIST
          ================================================================ */}
          <section
            id="bb-applications"
            className="scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 print-break-before"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                  09. Igapäevased kandjad ja tootmine
                </p>
                <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white text-balance">
                  Rakendusnäited ja trükivalmidus
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenStudioSection('rakendused')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer whitespace-nowrap print:hidden"
              >
                <span>Ava kõik materjalinäited stuudios</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* 2x2 Brand Collateral Previews */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* 1. Business Card (Front & Back) */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 print-avoid-break">
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="font-semibold text-zinc-950 dark:text-white">
                    Visiitkaart · 85 × 55 mm
                  </span>
                  <span className="font-mono-spec text-zinc-500 dark:text-zinc-400">
                    350 g matt · Esikülg & Tagakülg
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Front (Night) */}
                  <div
                    className="aspect-[85/55] rounded-xl p-4 flex flex-col items-center justify-center border border-white/10"
                    style={{ backgroundColor: nightBgHex }}
                  >
                    <div className="w-36">
                      <MillionGlowLogoSvg
                        concept={concept}
                        variant="stacked"
                        theme="night"
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={false}
                        idSuffix="bb-card-front"
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                  {/* Back (Day Stone) */}
                  <div
                    className="aspect-[85/55] rounded-xl p-4 flex flex-col justify-between border border-zinc-300"
                    style={{ backgroundColor: '#F4F4F0', color: logoInkHex }}
                  >
                    <div className="w-24">
                      <MillionGlowLogoSvg
                        concept={concept}
                        variant="horizontal"
                        theme="day"
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={digitalGlow}
                        idSuffix="bb-card-back"
                        className="w-full h-auto"
                      />
                    </div>
                    <div className="text-[10px] leading-snug">
                      <div className="font-semibold">Million Glow OÜ</div>
                      <div className="opacity-75">
                        Arhitektuurne helendav mineraalkrohv
                      </div>
                      <div className="mt-1 font-mono-spec opacity-85">
                        info@millionglow.com · millionglow.com
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. A4 Letterhead / Proposal Header */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 print-avoid-break">
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="font-semibold text-zinc-950 dark:text-white">
                    Kirjablankett ja pakkumispäis · A4
                  </span>
                  <span className="font-mono-spec text-zinc-500 dark:text-zinc-400">
                    {logoInkHex} / #FFFFFF
                  </span>
                </div>
                <div
                  className="rounded-xl border border-zinc-200 p-5 bg-white"
                  style={{ color: logoInkHex }}
                >
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-zinc-200">
                    <div className="w-32">
                      <MillionGlowLogoSvg
                        concept={concept}
                        variant="horizontal"
                        theme="day"
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={digitalGlow}
                        idSuffix="bb-letterhead"
                        className="w-full h-auto"
                      />
                    </div>
                    <div className="text-right font-mono-spec text-[10px] text-zinc-500">
                      <div>PAKKUMINE NR. MG-2026-014</div>
                      <div>M10 · 1,00–1,60 mm · PSB</div>
                    </div>
                  </div>
                  <div className="py-4 space-y-2">
                    <div className="text-xs font-semibold">
                      Helendava mineraalkrohvi tehniline spetsifikatsioon
                    </div>
                    <div className="h-2 w-11/12 rounded bg-zinc-200" />
                    <div className="h-2 w-9/12 rounded bg-zinc-200" />
                    <div className="h-2 w-10/12 rounded bg-zinc-100" />
                  </div>
                  <div className="pt-3 border-t border-zinc-200 flex items-center justify-between font-mono-spec text-[9px] text-zinc-500">
                    <span>MILLION GLOW · TO BRING WONDER BACK TO THE NIGHT.</span>
                    <span>millionglow.com</span>
                  </div>
                </div>
              </div>

              {/* 3. Social Media Profile & Campaign Card */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 print-avoid-break">
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="font-semibold text-zinc-950 dark:text-white">
                    Sotsiaalmeedia avatar & postitusmall
                  </span>
                  <span className="font-mono-spec text-zinc-500 dark:text-zinc-400">
                    1:1 Avatar · 16:9 Kampaania
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className="w-20 h-20 rounded-2xl p-3 flex items-center justify-center shrink-0 border border-white/10"
                    style={{ backgroundColor: nightBgHex }}
                  >
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant="icon"
                      theme="night"
                      glowAccent={glowAccent}
                      logoInk={logoInk}
                      digitalGlow={false}
                      idSuffix="bb-social-avatar"
                      className="w-full h-auto"
                    />
                  </div>
                  <div
                    className="flex-1 rounded-xl p-4 border border-white/10 relative overflow-hidden"
                    style={{ backgroundColor: nightBgHex }}
                  >
                    <p
                      className="font-mono-spec text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: activeNightAccent }}
                    >
                      AWAKE THE NIGHT
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#F4F4F0] leading-snug">
                      Create a million glowing moments around the world.
                    </p>
                    <p className="mt-2 font-mono-spec text-[10px] text-zinc-400">
                      @millionglow · Firefly Stones &amp; Luminous Plaster
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. Sample Board Technical Sticker */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 print-avoid-break">
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="font-semibold text-zinc-950 dark:text-white">
                    Näidistahvli tehniline kleebis
                  </span>
                  <span className="font-mono-spec text-zinc-500 dark:text-zinc-400">
                    100 × 45 mm · Näidiskomplekt
                  </span>
                </div>
                <div
                  className="rounded-xl p-4 border border-zinc-700 flex items-center justify-between gap-4"
                  style={{ backgroundColor: nightBgHex }}
                >
                  <div className="w-36 shrink-0">
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant="horizontal"
                      theme="night"
                      glowAccent={glowAccent}
                      logoInk={logoInk}
                      digitalGlow={false}
                      idSuffix="bb-sticker"
                      className="w-full h-auto"
                    />
                  </div>
                  <div className="text-right font-mono-spec text-[10px] leading-relaxed text-zinc-300">
                    <div style={{ color: activeNightAccent }}>
                      M10 · {activeGlowMeta.code} ({activeGlowMeta.label})
                    </div>
                    <div>FRAKTSIOON: 1,00–1,60 MM</div>
                    <div>LAADIMINE: PÄEVAVALGUS · 0 W</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Print & Digital Production Checklist */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden print-avoid-break">
              <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                  Trüki- ja digifailide kontrollnimekiri
                </h3>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer print:hidden"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Prindi juhend / Salvesta PDF</span>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                      <th className="py-3 px-6 font-medium">Kanal</th>
                      <th className="py-3 px-4 font-medium">Failiformaat</th>
                      <th className="py-3 px-4 font-medium">Värviruum</th>
                      <th className="py-3 px-6 font-medium">Kohustuslik reegel</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {PRODUCTION_CHECKLIST.map((item) => (
                      <tr key={item.medium} className="text-zinc-700 dark:text-zinc-300 align-top">
                        <td className="py-3.5 px-6 font-medium text-zinc-950 dark:text-white whitespace-nowrap">
                          {item.medium}
                        </td>
                        <td className="py-3.5 px-4 font-mono-spec">
                          {item.files}
                        </td>
                        <td className="py-3.5 px-4 font-mono-spec">
                          {item.colorSpace}
                        </td>
                        <td className="py-3.5 px-6 text-zinc-500 dark:text-zinc-400">
                          {item.rule}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* ================================================================
              CHAPTER 10: WEB & DEVICE VISUALS (DESKTOP, TABLET, MOBILE, DIGITAL)
          ================================================================ */}
          <section
            id="bb-web"
            className="scroll-mt-24 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 print-break-before"
          >
            <div className="mb-8">
              <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                10. Digitaalsed seadmed ja kanalid
              </p>
              <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white text-balance">
                Veebivisuaalid: desktop, tahvel, mobiil ja digikandjad
              </h2>
            </div>

            <WebVisualsShowcase
              concept={concept}
              onChangeConcept={onChangeConcept}
              theme={theme}
              onChangeTheme={onChangeTheme}
              glowAccent={glowAccent}
              onChangeGlowAccent={onChangeGlowAccent}
              nightSurface={nightSurface}
              onChangeNightSurface={onChangeNightSurface}
              logoInk={logoInk}
              onChangeLogoInk={onChangeLogoInk}
              digitalGlow={digitalGlow}
              embeddedInBook
            />
          </section>
        </div>
      </div>
    </div>
  );
};
