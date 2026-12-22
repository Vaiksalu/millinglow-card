import React, { useState } from 'react';
import {
  ArrowRight,
  Globe,
  Laptop,
  Mail,
  Menu,
  Share2,
  Smartphone,
  Tablet,
} from 'lucide-react';
import {
  getGlowHex,
  getLogoInkHex,
  getNightSurfaceHex,
  getSurfacePalette,
  GLOW_ACCENTS,
  GlowAccent,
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
import {
  PhotoluminescentSceneComposite,
} from './PhotoluminescentSceneComposite';

interface WebVisualsShowcaseProps {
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
  embeddedInBook?: boolean;
  onOpenBrandBook?: () => void;
}

type DeviceTab = 'all' | 'desktop' | 'tablet' | 'mobile' | 'digital';
type CopyLang = 'et' | 'en';

const COPY = {
  et: {
    nav: ['Mineraalkrohv', 'Firefly Stones', 'Elamused', 'Arhitektile'],
    cta: 'Telli näidis',
    kicker: 'MINERAALKROHV · 1,00–1,60 MM · 0 W ELEKTER',
    heroTitle: 'Looduslik kivikrohv päeval, miljon tähepunkti öösel.',
    heroSub:
      'Million Glow ühendab loodusliku kivi, kestliku öödisaini ja elektrivaba järelhelenduse — fassaadidest kuni Firefly Stones elamusteni.',
    heroPrimaryCta: 'Tutvu materjalidega',
    heroSecondaryCta: 'Arhitekti spetsifikatsioon',
    cardPlasterTitle: 'M9 & M10 fassaadikrohv',
    cardPlasterDesc: '1,0–1,6 mm graniidi- ja kvartstera, mis laeb päevavalgusest.',
    cardFireflyTitle: 'Sisedisain · Köök & Vannituba',
    cardFireflyDesc: 'Niiskuskindel tume mineraalkrohv köögiseintele, vannitubadesse ja esikutesse.',
    cardSpecTitle: 'Looduslik harmoonia',
    cardSpecDesc: 'Valgus ei võitle pimedusega, vaid eksisteerib sellega kooskõlas.',
    tabletTitle: 'Arhitekti materjalikataloog',
    tabletSub: 'Vali reaalne fosforaktsent ja võrdle päeva- ning ööpinda.',
    tabletCta: 'Laadi tehniline leht (PDF)',
    mobileCta: 'Telli näidiskarp',
    mobileExpTitle: 'Sisedisain · Esik & Spa',
    mobileExpSub: 'Vaikne 0 W tähehelendus siseruumide aktsentseintel ja fassaadidel.',
    ogTitle: 'Million Glow — To bring wonder back to the night.',
    ogDesc:
      'Looduslik helendav kivikrohv (1,0–1,6 mm), Firefly Stones ja elektrivaba öödisain.',
    emailHeadline: 'Avasta uus viis öö kogemiseks',
    emailBody:
      'Saadame sulle uue M9 & M10 mineraalkrohvi näidiskomplekti koos PSB, PYG ja PBL valgusspektritega.',
    emailCta: 'Ava näidiskataloog',
    storyTag: 'AWAKE THE NIGHT',
    storyTitle: 'Looduslik valgus, mis ei vaja elektrit.',
    billboardTitle: 'Create a million glowing moments around the world.',
    billboardCta: 'Vaata kollektsiooni',
  },
  en: {
    nav: ['Mineral Plaster', 'Firefly Stones', 'Experiences', 'Architects'],
    cta: 'Order Sample',
    kicker: 'MINERAL PLASTER · 1.00–1.60 MM · 0 W ELECTRICITY',
    heroTitle: 'To bring wonder back to the night.',
    heroSub:
      'Natural architectural stone plaster by day, a million starlit mineral points by night — creating glowing moments without electricity.',
    heroPrimaryCta: 'Explore Materials',
    heroSecondaryCta: 'Architect Spec Sheet',
    cardPlasterTitle: 'M9 & M10 Facade Plaster',
    cardPlasterDesc: 'Authentic 1.0–1.6 mm granite and quartz mineral grain.',
    cardFireflyTitle: 'Firefly Stones Pathways',
    cardFireflyDesc: 'Dark-sky friendly garden paths and Puglia night experiences.',
    cardSpecTitle: 'Light in Harmony',
    cardSpecDesc: 'Illumination that works with darkness instead of fighting it.',
    tabletTitle: 'Architect Material Specifier',
    tabletSub: 'Compare real phosphor spectra across dark and light stone surfaces.',
    tabletCta: 'Download BIM / PDF Spec',
    mobileCta: 'Request Sample Box',
    mobileExpTitle: 'Firefly Stones · Puglia',
    mobileExpSub: 'Create a million glowing moments around the world.',
    ogTitle: 'Million Glow — To bring wonder back to the night.',
    ogDesc:
      'Natural photoluminescent mineral plaster, Firefly Stones, and zero-electricity night design.',
    emailHeadline: 'A world illuminated by nature, not electricity',
    emailBody:
      'Explore our 2026 M9 & M10 luminous stone plaster samples in Cyan (PSB), Green (PYG), and Cobalt Blue (PBL).',
    emailCta: 'View Sample Kit',
    storyTag: 'AWAKE THE NIGHT',
    storyTitle: 'To bring wonder back to the night.',
    billboardTitle: 'Create a million glowing moments around the world.',
    billboardCta: 'Explore Collection',
  },
} as const;

export const WebVisualsShowcase: React.FC<WebVisualsShowcaseProps> = ({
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
  embeddedInBook = false,
  onOpenBrandBook,
}) => {
  const [deviceTab, setDeviceTab] = useState<DeviceTab>('all');
  const [lang, setLang] = useState<CopyLang>('et');
  const [previewLighting, setPreviewLighting] = useState<'night' | 'day'>(
    theme === 'day' ? 'day' : 'night'
  );
  const [tabletAccent, setTabletAccent] = useState<GlowAccent>(glowAccent);

  const primaryConcepts = PRIMARY_CONCEPT_IDS.map(
    (id) => LOGO_CONCEPTS.find((c) => c.id === id)!
  );
  const activeGlowMeta =
    GLOW_ACCENTS.find((g) => g.id === glowAccent) ?? GLOW_ACCENTS[0];
  const tabletGlowMeta =
    GLOW_ACCENTS.find((g) => g.id === tabletAccent) ?? GLOW_ACCENTS[0];

  const nightBgHex = getNightSurfaceHex(nightSurface);
  const logoInkHex = getLogoInkHex(logoInk);
  const activeNightAccent = getGlowHex(glowAccent, 'night');
  const activeDayAccent = getGlowHex(glowAccent, 'day');
  const tabletAccentHex = getGlowHex(tabletAccent, 'night');

  const isMockupNight = previewLighting === 'night';
  const mockupBg = isMockupNight ? nightBgHex : '#F4F4F0';
  const mockupCardBg = isMockupNight
    ? nightSurface === 'midnight'
      ? '#16212C'
      : '#0E1013'
    : '#FFFFFF';
  const mockupText = isMockupNight ? '#F4F4F0' : logoInkHex;
  const mockupMuted = isMockupNight ? '#A1A8B3' : '#52525B';
  const mockupBorder = isMockupNight
    ? 'rgba(255,255,255,0.11)'
    : 'rgba(16,24,32,0.12)';
  const mockupAccent = isMockupNight ? activeNightAccent : activeDayAccent;
  const mockupLogoTheme: SurfaceTheme = isMockupNight ? 'night' : 'day';

  const t = COPY[lang];

  const showDesktop = deviceTab === 'all' || deviceTab === 'desktop';
  const showTablet = deviceTab === 'all' || deviceTab === 'tablet';
  const showMobile = deviceTab === 'all' || deviceTab === 'mobile';
  const showDigital = deviceTab === 'all' || deviceTab === 'digital';

  const palette = getSurfacePalette(
    theme,
    glowAccent,
    undefined,
    nightSurface,
    logoInk
  );

  return (
    <div className={embeddedInBook ? '' : 'py-10 lg:py-12'}>
      {/* Section Heading (when standalone view) */}
      {!embeddedInBook && (
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
              Digitaalne brändikeel · Desktop · Tahvel · Mobiil · Sotsiaalmeedia
            </p>
            <h1 className="mt-1.5 text-xl sm:text-[28px] font-light leading-[1.18] text-zinc-950 dark:text-white text-balance">
              Million Glow veebivisuaalid igale ekraanile
            </h1>
            <p className="mt-2.5 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Kõik seadmevaated (1440 px desktop, tahvelarvuti kataloog, mobiiliekraanid, OpenGraph jagamiskaart, faviconid, uudiskiri ja digibännerid) reageerivad reaalajas valitud logole, öösinisele taustale ja helendustoonile.
            </p>
          </div>
          {onOpenBrandBook && (
            <button
              type="button"
              onClick={onOpenBrandBook}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/50 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
            >
              <span>Ava kogu brändiraamat</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Interactive Web Visuals Control Bar */}
      <div className="mb-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        {/* Device Filter Tabs */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/75 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
          role="group"
          aria-label="Vali seadmevaade"
        >
          {(
            [
              { id: 'all', label: 'Kõik vaated', icon: Globe },
              { id: 'desktop', label: 'Desktop', icon: Laptop },
              { id: 'tablet', label: 'Tahvel', icon: Tablet },
              { id: 'mobile', label: 'Mobiil', icon: Smartphone },
              { id: 'digital', label: 'OG · Ikoonid · Bänner', icon: Share2 },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = deviceTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDeviceTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Live Web Preview Controls: Language + Night/Day Site Mode + Logo Concept */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Site Lighting Toggle */}
          <div
            className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60"
            role="group"
            aria-label="Veebilehe režiim"
          >
            <button
              type="button"
              onClick={() => setPreviewLighting('night')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isMockupNight
                  ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Ööveeb
            </button>
            <button
              type="button"
              onClick={() => setPreviewLighting('day')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !isMockupNight
                  ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Päevaveeb
            </button>
          </div>

          {/* Copy Language ET / EN */}
          <div
            className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60"
            role="group"
            aria-label="Veebitekstide keel"
          >
            {(['et', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono-spec uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === code
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Standalone Global Sync Controls */}
          {!embeddedInBook && (
            <>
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
                        : 'text-zinc-600 dark:text-zinc-400'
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
              <SurfaceThemeSwitch
                value={theme}
                onChange={onChangeTheme}
                glowAccent={glowAccent}
                inkTone={logoInk}
                onChangeInkTone={onChangeLogoInk}
              />
            </>
          )}
        </div>

        {/* Second subtle row: Logo concept + Phosphor accent selector when standalone */}
        {!embeddedInBook && (
          <div className="w-full pt-3 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mr-1">
                Logo veebis:
              </span>
              {primaryConcepts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeConcept(item.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    concept === item.id
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                Helendus:
              </span>
              {GLOW_ACCENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onChangeGlowAccent(item.id);
                    setTabletAccent(item.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    glowAccent === item.id
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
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
        )}
      </div>

      <div className="space-y-12">
        {/* ================================================================
            01. DESKTOP WEBSITE MOCKUP (1440 PX)
        ================================================================ */}
        {showDesktop && (
          <div className="print-avoid-break">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Laptop className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                  Desktop veebileht · 1440 px
                </h3>
              </div>
              <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                millionglow.com · {isMockupNight ? `Öörežiim ${nightBgHex}` : `Päevarežiim #F4F4F0`} · {activeGlowMeta.code}
              </span>
            </div>

            {/* Browser Chrome Shell */}
            <div className="rounded-2xl border border-zinc-300 dark:border-zinc-800 overflow-hidden shadow-lg bg-zinc-100 dark:bg-[#0D0F12]">
              {/* Browser Tab & URL Strip */}
              <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4 bg-zinc-100 dark:bg-[#111317]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  </div>
                  {/* Active Browser Tab with Live Favicon */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white dark:bg-[#1A1D23] border border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-700 dark:text-zinc-200 max-w-[240px]">
                    <div
                      className="w-3.5 h-3.5 rounded-[3px] p-[2px] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: nightBgHex }}
                    >
                      <MillionGlowLogoSvg
                        concept={concept}
                        variant="icon"
                        theme="night"
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={false}
                        idSuffix="web-tab-favicon"
                        className="w-full h-auto"
                      />
                    </div>
                    <span className="truncate font-medium">Million Glow</span>
                  </div>
                </div>
                <div className="hidden sm:flex items-center px-3 py-1 rounded-md bg-white/80 dark:bg-black/40 border border-zinc-200 dark:border-zinc-800 font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                  https://millionglow.com
                </div>
                <div className="font-mono-spec text-[11px] text-zinc-400 shrink-0">
                  1440 × 900
                </div>
              </div>

              {/* Simulated Million Glow Desktop Website Canvas */}
              <div
                className="transition-colors duration-200"
                style={{ backgroundColor: mockupBg, color: mockupText }}
              >
                {/* Site Header */}
                <div
                  className="px-6 sm:px-9 py-4 flex items-center justify-between gap-6 border-b"
                  style={{ borderColor: mockupBorder }}
                >
                  <div className="w-36 sm:w-40 shrink-0">
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant="horizontal"
                      theme={mockupLogoTheme}
                      glowAccent={glowAccent}
                      logoInk={logoInk}
                      digitalGlow={!isMockupNight && digitalGlow}
                      idSuffix="desktop-site-nav"
                      className="w-full h-auto"
                    />
                  </div>
                  <div
                    className="hidden md:flex items-center gap-6 text-xs font-medium"
                    style={{ color: mockupMuted }}
                  >
                    {t.nav.map((link) => (
                      <span key={link} className="whitespace-nowrap">
                        {link}
                      </span>
                    ))}
                  </div>
                  <span
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0"
                    style={
                      isMockupNight
                        ? { backgroundColor: activeNightAccent, color: '#050505' }
                        : { backgroundColor: logoInkHex, color: '#FFFFFF' }
                    }
                  >
                    {t.cta}
                  </span>
                </div>

                {/* Desktop Hero Frame */}
                <div className="relative min-h-[340px] sm:min-h-[410px] flex items-end overflow-hidden">
                  <div className="absolute inset-0 w-full h-full">
                    <PhotoluminescentSceneComposite
                      scene={isMockupNight ? 'villa-night' : 'villa-day'}
                      dosageGramsPerKg={15}
                      nightMode={isMockupNight}
                      alt="Million Glow modernne luksusvilla"
                    />
                  </div>
                  <div
                    className="absolute inset-0"
                    style={{
                      background: isMockupNight
                        ? `linear-gradient(to top, ${nightBgHex} 0%, ${nightBgHex}B8 38%, rgba(5,5,5,0.22) 100%)`
                        : 'linear-gradient(to top, rgba(16,24,32,0.86) 0%, rgba(16,24,32,0.44) 48%, rgba(16,24,32,0.12) 100%)',
                    }}
                  />
                  <div className="relative z-10 w-full p-6 sm:p-10 max-w-2xl">
                    <p
                      className="font-mono-spec text-[10px] sm:text-[11px] uppercase tracking-[0.18em]"
                      style={{ color: activeNightAccent }}
                    >
                      {t.kicker}
                    </p>
                    <h4 className="mt-2.5 text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.12] text-[#F4F4F0] text-balance">
                      {t.heroTitle}
                    </h4>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-200 max-w-xl">
                      {t.heroSub}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <span
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap"
                        style={{
                          backgroundColor: activeNightAccent,
                          color: '#050505',
                        }}
                      >
                        <span>{t.heroPrimaryCta}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-medium border border-white/25 text-white whitespace-nowrap bg-black/25 backdrop-blur-xs">
                        {t.heroSecondaryCta}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Below-the-Fold Asymmetric Bento Strip */}
                <div className="p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div
                    className="md:col-span-5 rounded-xl overflow-hidden border flex flex-col"
                    style={{
                      backgroundColor: mockupCardBg,
                      borderColor: mockupBorder,
                    }}
                  >
                    <div className="h-36 overflow-hidden">
                      <ResilientImage
                        src={
                          isMockupNight
                            ? '/assets/aistudio/PXL_20261117_113916503_d450fb3d.jpg'
                            : '/assets/aistudio/PXL_20261117_113716642_2d8c046e.jpg'
                        }
                        alt="Mineraalkrohvi lähivaade"
                        fallbackTitle="Mineraalkrohv M9/M10"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-sm font-semibold">{t.cardPlasterTitle}</div>
                      <p
                        className="mt-1 text-xs leading-relaxed"
                        style={{ color: mockupMuted }}
                      >
                        {t.cardPlasterDesc}
                      </p>
                    </div>
                  </div>

                  <div
                    className="md:col-span-4 rounded-xl overflow-hidden border flex flex-col"
                    style={{
                      backgroundColor: mockupCardBg,
                      borderColor: mockupBorder,
                    }}
                  >
                    <div className="h-36 overflow-hidden">
                      <PhotoluminescentSceneComposite
                        scene="white-living"
                        dosageGramsPerKg={15}
                        nightMode={isMockupNight}
                        alt="Valge kvartskrohviga elutuba"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-sm font-semibold">{t.cardFireflyTitle}</div>
                      <p
                        className="mt-1 text-xs leading-relaxed"
                        style={{ color: mockupMuted }}
                      >
                        {t.cardFireflyDesc}
                      </p>
                    </div>
                  </div>

                  <div
                    className="md:col-span-3 rounded-xl border p-4 flex flex-col justify-between gap-4"
                    style={{
                      backgroundColor: mockupCardBg,
                      borderColor: mockupBorder,
                    }}
                  >
                    <div>
                      <span
                        className="font-mono-spec text-[10px] uppercase tracking-[0.16em]"
                        style={{ color: mockupAccent }}
                      >
                        M9 · M10
                      </span>
                      <div className="mt-1.5 text-sm font-semibold">
                        {t.cardSpecTitle}
                      </div>
                      <p
                        className="mt-1.5 text-xs leading-relaxed"
                        style={{ color: mockupMuted }}
                      >
                        {t.cardSpecDesc}
                      </p>
                    </div>
                    <div
                      className="pt-3 border-t grid grid-cols-2 gap-2 font-mono-spec text-[10px]"
                      style={{ borderColor: mockupBorder }}
                    >
                      <div>
                        <div style={{ color: mockupMuted }}>Tera</div>
                        <div className="font-semibold">1,0–1,6 mm</div>
                      </div>
                      <div>
                        <div style={{ color: mockupMuted }}>Elekter</div>
                        <div className="font-semibold">0 W</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            02. TABLET + MOBILE DEVICE SUITE
        ================================================================ */}
        {(showTablet || showMobile) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* TABLET (iPad 1024px) */}
            {showTablet && (
              <div
                className={`${
                  showMobile ? 'lg:col-span-7' : 'lg:col-span-12'
                } print-avoid-break`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Tablet className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                      Tahvelarvuti · 1024 × 768 px
                    </h3>
                  </div>
                  <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                    Arhitekti digikataloog & esitlusrežiim
                  </span>
                </div>

                {/* Tablet Hardware Frame */}
                <div className="rounded-[26px] p-3.5 bg-zinc-900 dark:bg-[#14171D] border border-zinc-700/80 shadow-xl">
                  <div
                    className="rounded-[18px] overflow-hidden border transition-colors"
                    style={{
                      backgroundColor: mockupBg,
                      color: mockupText,
                      borderColor: mockupBorder,
                    }}
                  >
                    {/* Tablet Top Bar */}
                    <div
                      className="px-5 py-3 border-b flex items-center justify-between gap-3"
                      style={{ borderColor: mockupBorder }}
                    >
                      <div className="w-32">
                        <MillionGlowLogoSvg
                          concept={concept}
                          variant="horizontal"
                          theme={mockupLogoTheme}
                          glowAccent={tabletAccent}
                          logoInk={logoInk}
                          digitalGlow={!isMockupNight && digitalGlow}
                          idSuffix="tablet-nav"
                          className="w-full h-auto"
                        />
                      </div>
                      <span
                        className="font-mono-spec text-[10px] uppercase tracking-wider"
                        style={{ color: mockupMuted }}
                      >
                        CATALOGUE 2026 · {tabletGlowMeta.code}
                      </span>
                    </div>

                    {/* Tablet 2-Column Split */}
                    <div className="grid grid-cols-1 sm:grid-cols-12">
                      <div className="sm:col-span-5 p-5 flex flex-col justify-between gap-4">
                        <div>
                          <span
                            className="font-mono-spec text-[10px] uppercase tracking-[0.16em]"
                            style={{ color: isMockupNight ? tabletAccentHex : activeDayAccent }}
                          >
                            {tabletGlowMeta.code} · {tabletGlowMeta.label}
                          </span>
                          <h4 className="mt-1.5 text-lg font-semibold leading-snug">
                            {t.tabletTitle}
                          </h4>
                          <p
                            className="mt-2 text-xs leading-relaxed"
                            style={{ color: mockupMuted }}
                          >
                            {t.tabletSub}
                          </p>

                          {/* Interactive Phosphor Selector Inside Tablet */}
                          <div className="mt-4 space-y-1.5">
                            <div
                              className="text-[10px] font-mono-spec uppercase tracking-wider"
                              style={{ color: mockupMuted }}
                            >
                              Testi spektrit tahvlil:
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {GLOW_ACCENTS.map((item) => {
                                const active = tabletAccent === item.id;
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setTabletAccent(item.id)}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer"
                                    style={{
                                      borderColor: active
                                        ? item.nightHex
                                        : mockupBorder,
                                      backgroundColor: active
                                        ? `${item.nightHex}1F`
                                        : 'transparent',
                                      color: mockupText,
                                    }}
                                  >
                                    <MWStarSwatchIcon
                                      glowColor={item.nightHex}
                                      active={active}
                                      frameColor={mockupText}
                                      size={15}
                                    />
                                    <span>{item.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div
                          className="pt-3 border-t flex items-center justify-between text-[11px] font-semibold"
                          style={{
                            borderColor: mockupBorder,
                            color: isMockupNight ? tabletAccentHex : logoInkHex,
                          }}
                        >
                          <span>{t.tabletCta}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                      </div>

                      <div className="sm:col-span-7 relative min-h-[260px]">
                        <PhotoluminescentSceneComposite
                          scene={isMockupNight ? 'blue-spa' : 'multicolor-hall'}
                          dosageGramsPerKg={15}
                          nightMode={isMockupNight}
                          alt="Million Glow tahvli kataloogivaade"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                          <div>
                            <div className="font-mono-spec text-[10px] opacity-80">
                              {tabletGlowMeta.materialNote}
                            </div>
                            <div className="text-sm font-semibold">
                              1,00–1,60 mm · 0 W
                            </div>
                          </div>
                          <span
                            className="px-2.5 py-1 rounded font-mono-spec text-[10px] font-semibold"
                            style={{
                              backgroundColor: tabletAccentHex,
                              color: '#050505',
                            }}
                          >
                            {tabletGlowMeta.nightHex}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* MOBILE (2 Side-by-Side 390px Phone Screens) */}
            {showMobile && (
              <div
                className={`${
                  showTablet ? 'lg:col-span-5' : 'lg:col-span-12'
                } print-avoid-break`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                      Mobiil · 390 × 844 px
                    </h3>
                  </div>
                  <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                    Avaleht &amp; Elamusvaade
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone 1: Mobile Home */}
                  <div className="rounded-[28px] p-2.5 bg-zinc-900 dark:bg-[#14171D] border border-zinc-700/80 shadow-xl mx-auto w-full max-w-[238px]">
                    <div
                      className="rounded-[20px] overflow-hidden border flex flex-col"
                      style={{
                        backgroundColor: mockupBg,
                        color: mockupText,
                        borderColor: mockupBorder,
                      }}
                    >
                      {/* Mobile Status Notch */}
                      <div className="pt-2 pb-1 flex justify-center">
                        <span className="w-14 h-3 rounded-full bg-black/80" />
                      </div>

                      {/* Mobile Top Bar */}
                      <div
                        className="px-3.5 py-2.5 flex items-center justify-between border-b"
                        style={{ borderColor: mockupBorder }}
                      >
                        <div className="w-24">
                          <MillionGlowLogoSvg
                            concept={concept}
                            variant="horizontal"
                            theme={mockupLogoTheme}
                            glowAccent={glowAccent}
                            logoInk={logoInk}
                            digitalGlow={!isMockupNight && digitalGlow}
                            idSuffix="mobile-home-nav"
                            className="w-full h-auto"
                          />
                        </div>
                        <Menu
                          className="w-4 h-4"
                          style={{ color: mockupMuted }}
                          aria-hidden="true"
                        />
                      </div>

                      {/* Mobile Hero Visual */}
                      <div className="relative h-44 overflow-hidden">
                        <PhotoluminescentSceneComposite
                          scene={isMockupNight ? 'villa-night' : 'villa-day'}
                          dosageGramsPerKg={15}
                          nightMode={isMockupNight}
                          alt="Mobiilivaate modernne villa"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background: isMockupNight
                              ? `linear-gradient(to top, ${nightBgHex} 0%, rgba(5,5,5,0.2) 100%)`
                              : 'linear-gradient(to top, rgba(16,24,32,0.82) 0%, rgba(16,24,32,0.12) 100%)',
                          }}
                        />
                        <div className="absolute bottom-3 left-3.5 right-3.5">
                          <div
                            className="font-mono-spec text-[9px] uppercase tracking-[0.16em]"
                            style={{ color: activeNightAccent }}
                          >
                            AWAKE THE NIGHT
                          </div>
                          <div className="mt-1 text-sm font-semibold leading-tight text-[#F4F4F0]">
                            {t.heroTitle}
                          </div>
                        </div>
                      </div>

                      {/* Mobile Body & Primary CTA */}
                      <div className="p-3.5 space-y-3">
                        <p
                          className="text-[11px] leading-relaxed"
                          style={{ color: mockupMuted }}
                        >
                          {t.cardPlasterDesc}
                        </p>
                        <div
                          className="w-full py-2 px-3 rounded-lg text-center text-[11px] font-semibold"
                          style={
                            isMockupNight
                              ? { backgroundColor: activeNightAccent, color: '#050505' }
                              : { backgroundColor: logoInkHex, color: '#FFFFFF' }
                          }
                        >
                          {t.mobileCta}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Phone 2: Mobile Firefly Stones Experience */}
                  <div className="rounded-[28px] p-2.5 bg-zinc-900 dark:bg-[#14171D] border border-zinc-700/80 shadow-xl mx-auto w-full max-w-[238px]">
                    <div
                      className="rounded-[20px] overflow-hidden border flex flex-col h-full"
                      style={{
                        backgroundColor: nightBgHex,
                        color: '#F4F4F0',
                        borderColor: 'rgba(255,255,255,0.1)',
                      }}
                    >
                      <div className="pt-2 pb-1 flex justify-center">
                        <span className="w-14 h-3 rounded-full bg-black/80" />
                      </div>
                      <div className="relative h-56 overflow-hidden">
                        <PhotoluminescentSceneComposite
                          scene="entryway"
                          dosageGramsPerKg={15}
                          nightMode={true}
                          alt="Esiku ja koridori tume mineraalkrohviga aktsentsein"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(to top, ${nightBgHex} 0%, transparent 55%)`,
                          }}
                        />
                        <div className="absolute top-3 left-3.5 w-8">
                          <MillionGlowLogoSvg
                            concept={concept}
                            variant="icon"
                            theme="night"
                            glowAccent={glowAccent}
                            logoInk={logoInk}
                            digitalGlow={false}
                            idSuffix="mobile-exp-icon"
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                      <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div
                            className="font-mono-spec text-[9px] uppercase tracking-[0.16em]"
                            style={{ color: activeNightAccent }}
                          >
                            EXPERIENCES · 0 W
                          </div>
                          <div className="mt-1 text-sm font-semibold leading-snug">
                            {t.mobileExpTitle}
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed text-zinc-300">
                            {t.mobileExpSub}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-white/10 flex items-center justify-between font-mono-spec text-[10px] text-zinc-400">
                          <span>PSB · PYG · PBL</span>
                          <span style={{ color: activeNightAccent }}>→</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================
            03. DIGITAL CHANNELS: OG CARD, FAVICONS, EMAIL, STORY & BILLBOARD
        ================================================================ */}
        {showDigital && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                  Digikandjad: OpenGraph, faviconid, uudiskiri ja bännerid
                </h3>
              </div>
              <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
                1200×630 OG · 512px PWA · 600px Email · 9:16 Story
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* OpenGraph / Social Link Preview Card (1200 x 630) */}
              <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 flex flex-col justify-between gap-4 print-avoid-break">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-950 dark:text-white">
                    OpenGraph lingi jagamiskaart (LinkedIn · Facebook · Slack)
                  </span>
                  <span className="font-mono-spec text-zinc-500 dark:text-zinc-400">
                    1200 × 630 px
                  </span>
                </div>

                {/* 1.91:1 OG Image Frame */}
                <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                  <div
                    className="relative aspect-[1200/630] flex flex-col justify-between p-6 overflow-hidden"
                    style={{ backgroundColor: nightBgHex }}
                  >
                    <div className="absolute inset-0 w-full h-full opacity-80">
                      <PhotoluminescentSceneComposite
                        scene="villa-night"
                        dosageGramsPerKg={15}
                        nightMode={true}
                        alt="Million Glow OpenGraph kaart"
                      />
                    </div>
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(105deg, ${nightBgHex}F2 0%, ${nightBgHex}BF 52%, ${nightBgHex}40 100%)`,
                      }}
                    />
                    <div className="relative z-10 w-40">
                      <MillionGlowLogoSvg
                        concept={concept}
                        variant="horizontal"
                        theme="night"
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={false}
                        idSuffix="og-card-logo"
                        className="w-full h-auto"
                      />
                    </div>
                    <div className="relative z-10 max-w-md">
                      <p
                        className="font-mono-spec text-[10px] uppercase tracking-[0.18em]"
                        style={{ color: activeNightAccent }}
                      >
                        NATURAL LUMINOUS STONE · 0 W
                      </p>
                      <p className="mt-1.5 text-xl sm:text-2xl font-semibold text-[#F4F4F0] leading-tight">
                        To bring wonder back to the night.
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-3 bg-zinc-50 dark:bg-[#101216] border-t border-zinc-200 dark:border-zinc-800">
                    <div className="font-mono-spec text-[10px] uppercase text-zinc-500">
                      millionglow.com
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-zinc-950 dark:text-white">
                      {t.ogTitle}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1">
                      {t.ogDesc}
                    </div>
                  </div>
                </div>
              </div>

              {/* Favicon & App Icon Suite */}
              <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 flex flex-col justify-between gap-4 print-avoid-break">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-950 dark:text-white">
                    Favicon &amp; äpi-ikoonid
                  </span>
                  <span className="font-mono-spec text-zinc-500 dark:text-zinc-400">
                    16 · 32 · 180 · 512 px
                  </span>
                </div>

                <div
                  className="rounded-xl p-5 border border-zinc-200 dark:border-zinc-800 flex flex-col gap-5"
                  style={{ backgroundColor: palette.bg }}
                >
                  {/* App Icon Size Ladder */}
                  <div className="flex items-end justify-between gap-3">
                    {[
                      { label: '512 px', box: 'w-20 h-20 rounded-[18px] p-3.5' },
                      { label: '180 px', box: 'w-14 h-14 rounded-[13px] p-2.5' },
                      { label: '64 px', box: 'w-10 h-10 rounded-[9px] p-2' },
                      { label: '32 px', box: 'w-7 h-7 rounded-[6px] p-1' },
                    ].map((ic) => (
                      <div key={ic.label} className="flex flex-col items-center gap-1.5">
                        <div
                          className={`${ic.box} flex items-center justify-center border border-white/15 shadow-md`}
                          style={{ backgroundColor: nightBgHex }}
                        >
                          <MillionGlowLogoSvg
                            concept={concept}
                            variant="icon"
                            theme="night"
                            glowAccent={glowAccent}
                            logoInk={logoInk}
                            digitalGlow={false}
                            idSuffix={`app-icon-${ic.label}`}
                            className="w-full h-auto"
                          />
                        </div>
                        <span
                          className={`font-mono-spec text-[10px] ${
                            theme === 'night' ? 'text-zinc-400' : 'text-zinc-600'
                          }`}
                        >
                          {ic.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Light-mode App Icon Alternative */}
                  <div className="pt-4 border-t border-current/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-[12px] p-2 flex items-center justify-center border border-zinc-300 shadow-xs"
                        style={{ backgroundColor: '#F4F4F0' }}
                      >
                        <MillionGlowLogoSvg
                          concept={concept}
                          variant="icon"
                          theme="day"
                          glowAccent={glowAccent}
                          logoInk={logoInk}
                          digitalGlow={digitalGlow}
                          idSuffix="app-icon-day"
                          className="w-full h-auto"
                        />
                      </div>
                      <div className="text-xs">
                        <div
                          className="font-semibold"
                          style={{
                            color: theme === 'night' ? '#F4F4F0' : logoInkHex,
                          }}
                        >
                          Päevane ikooniversioon
                        </div>
                        <div className="font-mono-spec text-[10px] text-zinc-500">
                          #F4F4F0 / {logoInkHex} + {activeGlowMeta.code}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Väikestes formaatides (≤ 64 px) kasuta alati üksikut MG kuusnurk-tähe ikooni ilma täistekstita, et jooned püsiksid teravad.
                </p>
              </div>

              {/* Email / Newsletter Header Template (600px) */}
              <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 flex flex-col justify-between gap-4 print-avoid-break">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-zinc-950 dark:text-white">
                    <Mail className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                    <span>Uudiskirja ja kliendikirja mall (600 px)</span>
                  </div>
                  <span className="font-mono-spec text-zinc-500 dark:text-zinc-400">
                    HTML Email · Dark/Light safe
                  </span>
                </div>

                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-[#F4F4F0] text-[#101820]">
                  <div
                    className="px-6 py-5 flex items-center justify-between"
                    style={{ backgroundColor: nightBgHex }}
                  >
                    <div className="w-32">
                      <MillionGlowLogoSvg
                        concept={concept}
                        variant="horizontal"
                        theme="night"
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={false}
                        idSuffix="email-header-logo"
                        className="w-full h-auto"
                      />
                    </div>
                    <span className="font-mono-spec text-[10px] text-zinc-400">
                      NR. 01 · 2026
                    </span>
                  </div>
                  <div className="p-6 bg-white" style={{ color: logoInkHex }}>
                    <h4 className="text-base font-semibold tracking-tight">
                      {t.emailHeadline}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                      {t.emailBody}
                    </p>
                    <div className="mt-4">
                      <span
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white"
                        style={{ backgroundColor: logoInkHex }}
                      >
                        <span>{t.emailCta}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <div className="px-6 py-3 bg-[#F4F4F0] border-t border-zinc-200 flex items-center justify-between font-mono-spec text-[10px] text-zinc-500">
                    <span>MILLION GLOW · AWAKE THE NIGHT</span>
                    <span>info@millionglow.com</span>
                  </div>
                </div>
              </div>

              {/* Vertical Social Story (9:16) + Web Billboard (970x250) */}
              <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 flex flex-col justify-between gap-4 print-avoid-break">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-950 dark:text-white">
                    Story (9:16) &amp; veebibänner
                  </span>
                  <span className="font-mono-spec text-zinc-500 dark:text-zinc-400">
                    Instagram · Display
                  </span>
                </div>

                <div className="grid grid-cols-12 gap-3 items-stretch">
                  {/* 9:16 Vertical Story */}
                  <div
                    className="col-span-5 rounded-xl overflow-hidden relative min-h-[210px] p-3.5 flex flex-col justify-between border border-white/10"
                    style={{ backgroundColor: nightBgHex }}
                  >
                    <div className="absolute inset-0 w-full h-full opacity-85">
                      <PhotoluminescentSceneComposite
                        scene="bathroom"
                        dosageGramsPerKg={15}
                        nightMode={true}
                        alt="Vannitoa mineraalkrohvi Instagram Story taust"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/80" />
                    <div className="relative z-10 w-20">
                      <MillionGlowLogoSvg
                        concept={concept}
                        variant="horizontal"
                        theme="night"
                        glowAccent={glowAccent}
                        logoInk={logoInk}
                        digitalGlow={false}
                        idSuffix="story-logo"
                        className="w-full h-auto"
                      />
                    </div>
                    <div className="relative z-10">
                      <div
                        className="font-mono-spec text-[8px] uppercase tracking-[0.18em]"
                        style={{ color: activeNightAccent }}
                      >
                        {t.storyTag}
                      </div>
                      <div className="mt-1 text-xs font-semibold leading-snug text-white">
                        {t.storyTitle}
                      </div>
                    </div>
                  </div>

                  {/* Display Billboard Stack */}
                  <div className="col-span-7 flex flex-col gap-3">
                    <div
                      className="flex-1 rounded-xl p-4 relative overflow-hidden flex flex-col justify-between border border-white/10"
                      style={{ backgroundColor: nightBgHex }}
                    >
                      <div className="absolute inset-0 w-full h-full opacity-55">
                        <PhotoluminescentSceneComposite
                          scene="kitchen"
                          dosageGramsPerKg={15}
                          nightMode={true}
                          alt="Köögi mineraalkrohvi digibänneri taust"
                        />
                      </div>
                      <div className="relative z-10 w-28">
                        <MillionGlowLogoSvg
                          concept={concept}
                          variant="horizontal"
                          theme="night"
                          glowAccent={glowAccent}
                          logoInk={logoInk}
                          digitalGlow={false}
                          idSuffix="banner-logo"
                          className="w-full h-auto"
                        />
                      </div>
                      <div className="relative z-10 mt-3">
                        <p className="text-xs font-semibold text-[#F4F4F0] leading-snug">
                          {t.billboardTitle}
                        </p>
                        <span
                          className="mt-2 inline-block px-2.5 py-1 rounded text-[10px] font-semibold"
                          style={{
                            backgroundColor: activeNightAccent,
                            color: '#050505',
                          }}
                        >
                          {t.billboardCta}
                        </span>
                      </div>
                    </div>

                    <div
                      className="rounded-xl p-3.5 border border-zinc-300 flex items-center justify-between gap-2"
                      style={{ backgroundColor: '#F4F4F0', color: logoInkHex }}
                    >
                      <div className="w-24 shrink-0">
                        <MillionGlowLogoSvg
                          concept={concept}
                          variant="horizontal"
                          theme="day"
                          glowAccent={glowAccent}
                          logoInk={logoInk}
                          digitalGlow={digitalGlow}
                          idSuffix="banner-day-logo"
                          className="w-full h-auto"
                        />
                      </div>
                      <span className="font-mono-spec text-[9px] text-right opacity-75">
                        970 × 250 · Päevabänner
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
