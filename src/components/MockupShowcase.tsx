import React, { useEffect, useState } from 'react';
import {
  getGlowHex,
  getLogoInkHex,
  getNightSurfaceHex,
  getSurfacePalette,
  GlowAccent,
  LogoConceptId,
  LogoInkTone,
  MillionGlowLogoSvg,
  NightSurface,
  SurfaceTheme,
} from './MillionGlowLogos';
import { SurfaceThemeSwitch } from './SurfaceThemeSwitch';

interface MockupShowcaseProps {
  concept: LogoConceptId;
  theme: SurfaceTheme;
  glowAccent: GlowAccent;
  digitalGlow: boolean;
  nightSurface?: NightSurface;
  logoInk?: LogoInkTone;
}

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-slate-900 text-zinc-400 ${className}`}
      >
        <div className="text-center px-6">
          <p className="text-xs tracking-widest uppercase text-zinc-500">
            Materjalinäidis
          </p>
          <p className="mt-1 text-sm font-medium text-zinc-300">
            {fallbackTitle}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const MockupShowcase: React.FC<MockupShowcaseProps> = ({
  concept,
  theme,
  glowAccent,
  digitalGlow,
  nightSurface = 'black',
  logoInk = 'black',
}) => {
  const [boardTheme, setBoardTheme] = useState<SurfaceTheme>(theme);
  const [cardTheme, setCardTheme] = useState<SurfaceTheme>(theme);
  const [scaleTheme, setScaleTheme] = useState<SurfaceTheme>(theme);
  const [pkgTheme, setPkgTheme] = useState<SurfaceTheme>(theme);
  const [webTheme, setWebTheme] = useState<SurfaceTheme>(theme);

  const [boardInk, setBoardInk] = useState<LogoInkTone>(logoInk);
  const [cardInk, setCardInk] = useState<LogoInkTone>(logoInk);
  const [scaleInk, setScaleInk] = useState<LogoInkTone>(logoInk);
  const [pkgInk, setPkgInk] = useState<LogoInkTone>(logoInk);
  const [webInk, setWebInk] = useState<LogoInkTone>(logoInk);

  const [boardConcept, setBoardConcept] = useState<LogoConceptId>(concept);
  const [cardConcept, setCardConcept] = useState<LogoConceptId>(concept);
  const [facadeConcept, setFacadeConcept] = useState<LogoConceptId>(concept);
  const [pkgConcept, setPkgConcept] = useState<LogoConceptId>(concept);
  const [webConcept, setWebConcept] = useState<LogoConceptId>(concept);

  useEffect(() => {
    setBoardTheme(theme);
    setCardTheme(theme);
    setScaleTheme(theme);
    setPkgTheme(theme);
    setWebTheme(theme);
  }, [theme]);

  useEffect(() => {
    setBoardInk(logoInk);
    setCardInk(logoInk);
    setScaleInk(logoInk);
    setPkgInk(logoInk);
    setWebInk(logoInk);
  }, [logoInk]);

  useEffect(() => {
    setBoardConcept(concept);
    setCardConcept(concept);
    setFacadeConcept(concept);
    setPkgConcept(concept);
    setWebConcept(concept);
  }, [concept]);

  const toggleAnimStyle = (
    current: LogoConceptId,
    setter: React.Dispatch<React.SetStateAction<LogoConceptId>>
  ) => {
    if (current === 'animation-lockup') {
      setter(concept === 'animation-lockup' ? 'open-hex' : concept);
    } else {
      setter('animation-lockup');
    }
  };

  const nightBgHex = getNightSurfaceHex(nightSurface);
  const globalInkHex = getLogoInkHex(logoInk);
  const boardInkHex = getLogoInkHex(boardInk);
  const cardInkHex = getLogoInkHex(cardInk);
  const pkgInkHex = getLogoInkHex(pkgInk);
  const webInkHex = getLogoInkHex(webInk);
  const activeNightAccent = getGlowHex(glowAccent, 'night');
  const activeDayAccent = getGlowHex(glowAccent, 'day');
  const cardPalette = getSurfacePalette(
    cardTheme,
    glowAccent,
    undefined,
    nightSurface,
    cardInk
  );
  const pkgPalette = getSurfacePalette(
    pkgTheme,
    glowAccent,
    undefined,
    nightSurface,
    pkgInk
  );

  return (
    <div className="space-y-8">
      {/* Row 1: Sample Board + Real Mosaic Plaster Day/Night Split & Scale Test */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Sample Board & Architectural Cards */}
        <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#0B0C0E] p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Füüsiline kandja · Näidistahvel ja kaardid
              </p>
              <h3 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Mosaiikkrohvi näidisplaat (M9 · 1,00–1,60 mm)
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleAnimStyle(boardConcept, setBoardConcept)}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  boardConcept === 'animation-lockup'
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800'
                }`}
                title="Testi animatsiooni stiilis GLO ★ ILLION varianti"
              >
                GLO ★ ILLION
              </button>
              <SurfaceThemeSwitch
                value={boardTheme}
                onChange={setBoardTheme}
                glowAccent={glowAccent}
                inkTone={boardInk}
                onChangeInkTone={setBoardInk}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-end flex-1">
            {/* Coated Mineral Plaster Sample Board */}
            <div className="sm:col-span-7 rounded-xl overflow-hidden border border-zinc-300 dark:border-zinc-800 bg-[#F2EFE8] p-3 shadow-lg">
              <div
                className={`relative rounded-lg overflow-hidden aspect-[4/3] flex flex-col items-center justify-between p-5 transition-colors ${
                  boardTheme === 'day'
                    ? 'bg-[#EAE9E4]'
                    : boardTheme === 'mono'
                    ? 'bg-white'
                    : ''
                }`}
                style={
                  boardTheme === 'night'
                    ? { backgroundColor: nightBgHex }
                    : undefined
                }
              >
                <ResilientImage
                  src={
                    boardTheme === 'night'
                      ? '/assets/aistudio/PXL_20261117_113916503_d450fb3d.jpg'
                      : '/assets/aistudio/PXL_20261117_113716642_2d8c046e.jpg'
                  }
                  alt="Helendavate kiviteradega mosaiikkrohv"
                  fallbackTitle="Helendav mosaiikkrohv"
                  className={`absolute inset-0 w-full h-full object-cover ${
                    boardTheme === 'mono' ? 'opacity-20 grayscale' : 'opacity-80'
                  }`}
                />
                <div
                  className={`relative z-10 w-full flex justify-between items-center text-[10px] tracking-[0.18em] uppercase ${
                    boardTheme === 'night'
                      ? 'text-zinc-300'
                      : 'font-medium'
                  }`}
                  style={
                    boardTheme !== 'night' ? { color: boardInkHex } : undefined
                  }
                >
                  <span>Czarny 0 · M9</span>
                  <span
                    style={{
                      color:
                        boardTheme === 'night'
                          ? activeNightAccent
                          : boardTheme === 'day'
                          ? activeDayAccent
                          : boardInkHex,
                    }}
                  >
                    1,00–1,60 mm
                  </span>
                </div>
                <div
                  className={`relative z-10 w-40 sm:w-44 py-2.5 px-3.5 rounded-lg border transition-colors ${
                    boardTheme === 'night'
                      ? 'border-zinc-800'
                      : boardTheme === 'day'
                      ? 'bg-[#F4F4F0]/92 backdrop-blur-sm border-black/10'
                      : 'bg-white/95 border-black/15'
                  }`}
                  style={
                    boardTheme === 'night'
                      ? { backgroundColor: nightBgHex }
                      : undefined
                  }
                >
                  <MillionGlowLogoSvg
                    concept={boardConcept}
                    variant="stacked"
                    theme={boardTheme}
                    glowAccent={glowAccent}
                    logoInk={boardInk}
                    digitalGlow={digitalGlow}
                    idSuffix="board"
                    className="w-full h-auto"
                  />
                </div>
                <div
                  className={`relative z-10 w-full flex justify-between items-center text-[10px] tracking-[0.16em] uppercase ${
                    boardTheme === 'night' ? 'text-zinc-300' : ''
                  }`}
                  style={
                    boardTheme !== 'night' ? { color: boardInkHex } : undefined
                  }
                >
                  <span>Näidistahvel</span>
                  <span className="font-mono-spec">MG-01</span>
                </div>
              </div>
              <div className="mt-2.5 px-1 flex items-center justify-between text-[11px] font-mono-spec text-zinc-700">
                <span>MILLION GLOW · KIVI &amp; LIIV</span>
                <span>M9 / M10</span>
              </div>
            </div>

            {/* Business Card Previews (85 x 55 mm · 1.75:1) */}
            <div className="sm:col-span-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono-spec text-zinc-500 dark:text-zinc-400">
                    Nimekaart
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleAnimStyle(cardConcept, setCardConcept)}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      cardConcept === 'animation-lockup'
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800'
                    }`}
                  >
                    GLO ★ ILLION
                  </button>
                </div>
                <SurfaceThemeSwitch
                  value={cardTheme}
                  onChange={setCardTheme}
                  glowAccent={glowAccent}
                  inkTone={cardInk}
                  onChangeInkTone={setCardInk}
                />
              </div>
              <div
                className={`rounded-xl border p-5 aspect-[1.75/1] flex flex-col justify-between shadow-md transition-colors ${
                  cardTheme === 'night'
                    ? 'border-zinc-800'
                    : 'border-zinc-300'
                }`}
                style={{ backgroundColor: cardPalette.bg }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="w-40">
                    <MillionGlowLogoSvg
                      concept={cardConcept}
                      variant="horizontal"
                      theme={cardTheme}
                      glowAccent={glowAccent}
                      logoInk={cardInk}
                      digitalGlow={digitalGlow}
                      idSuffix="card-active"
                      className="w-full h-auto"
                    />
                  </div>
                  <span
                    className="font-mono-spec text-[9px] uppercase tracking-wider font-medium"
                    style={{
                      color:
                        cardTheme === 'night'
                          ? activeNightAccent
                          : cardTheme === 'day'
                          ? activeDayAccent
                          : cardInkHex,
                    }}
                  >
                    {cardTheme === 'night'
                      ? 'Öö'
                      : cardTheme === 'day'
                      ? 'Päev'
                      : 'Mono'}
                  </span>
                </div>
                <div
                  className={`flex items-end justify-between text-[10px] ${
                    cardTheme === 'night' ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  <div>
                    <div
                      className={
                        cardTheme === 'night'
                          ? 'text-zinc-200 font-medium'
                          : 'font-medium'
                      }
                      style={
                        cardTheme !== 'night' ? { color: cardInkHex } : undefined
                      }
                    >
                      Million Glow OÜ
                    </div>
                    <div className="opacity-75">Mineraalkrohvid &amp; fassaadid</div>
                  </div>
                  <div className="text-right font-mono-spec text-[9.5px]">
                    <div>info@millionglow.com</div>
                    <div
                      style={{
                        color:
                          cardTheme === 'night'
                            ? activeNightAccent
                            : cardTheme === 'day'
                            ? activeDayAccent
                            : cardInkHex,
                      }}
                    >
                      millionglow.com
                    </div>
                  </div>
                </div>
              </div>

              {(() => {
                const companionTheme = cardTheme === 'day' ? 'night' : 'day';
                const isCompNight = companionTheme === 'night';
                return (
                  <div
                    className={`rounded-xl border p-5 aspect-[1.75/1] flex flex-col justify-between shadow-sm transition-colors ${
                      isCompNight
                        ? 'border-zinc-800'
                        : 'bg-[#F4F4F0] border-zinc-300'
                    }`}
                    style={
                      isCompNight
                        ? { backgroundColor: nightBgHex }
                        : undefined
                    }
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-40">
                        <MillionGlowLogoSvg
                          concept={cardConcept}
                          variant="horizontal"
                          theme={companionTheme}
                          glowAccent={glowAccent}
                          logoInk={cardInk}
                          digitalGlow={false}
                          idSuffix="card-companion"
                          className="w-full h-auto"
                        />
                      </div>
                      <span
                        className="font-mono-spec text-[9px] uppercase tracking-wider font-medium"
                        style={{
                          color: isCompNight ? activeNightAccent : activeDayAccent,
                        }}
                      >
                        Nimekaart · {isCompNight ? 'Öö' : 'Päev'}
                      </span>
                    </div>
                    <div
                      className={`flex items-end justify-between text-[10px] ${
                        isCompNight ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      <div>
                        <div
                          className={
                            isCompNight
                              ? 'text-zinc-200 font-medium'
                              : 'font-medium'
                          }
                          style={
                            !isCompNight ? { color: cardInkHex } : undefined
                          }
                        >
                          Million Glow OÜ
                        </div>
                        <div className="text-zinc-500">1,0–1,6 mm kivikrohv</div>
                      </div>
                      <div className="text-right font-mono-spec text-[9.5px]">
                        <div>info@millionglow.com</div>
                        <div
                          style={{
                            color: isCompNight ? activeNightAccent : activeDayAccent,
                          }}
                        >
                          millionglow.com
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Macro Day/Night Material Split + Micro-Scale Readability */}
        <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#0B0C0E] overflow-hidden flex flex-col">
          <div className="relative h-64 sm:h-72 grid grid-cols-2 overflow-hidden">
            <div className="relative h-full overflow-hidden border-r border-white/15">
              <ResilientImage
                src="/assets/aistudio/PXL_20261121_103405084_2e3f4b7f.jpg"
                alt="Mosaiikkrohvi lähivaade päevavalguses liiva- ja kiviteradega"
                fallbackTitle="Päevane kivi ja liiv"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />
              <span className="absolute top-3 left-3 text-[11px] font-mono-spec text-zinc-100 drop-shadow">
                Päev · Kivi ja liiv
              </span>
            </div>
            <div className="relative h-full overflow-hidden">
              <ResilientImage
                src="/assets/aistudio/PXL_20261117_113916503_d450fb3d.jpg"
                alt="Sama mosaiikkrohv pimeduses helendava öötaevana"
                fallbackTitle="Öine helendus"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />
              <span
                className="absolute top-3 right-3 text-[11px] font-mono-spec drop-shadow"
                style={{ color: activeNightAccent }}
              >
                Öö · Helendus
              </span>
            </div>

            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 pointer-events-none">
              <div>
                <p className="text-xs text-zinc-300">
                  Muutumine · Päevast ööks
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  Kivi ja liiv ärkavad pimeduses tähtedena
                </p>
              </div>
              <div
                className="w-12 h-12 rounded-lg border border-zinc-800 p-2 flex items-center justify-center shrink-0 transition-colors"
                style={{ backgroundColor: nightBgHex }}
              >
                <MillionGlowLogoSvg
                  concept={concept}
                  variant="icon"
                  theme="night"
                  glowAccent={glowAccent}
                  digitalGlow={false}
                  idSuffix="macro-badge"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Kaasaegse logo skaleeruvustest
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Sümbol püsib terav nii kivinäidisel kui 16 px brauseriikoonil.
                </p>
              </div>
              <SurfaceThemeSwitch
                value={scaleTheme}
                onChange={setScaleTheme}
                glowAccent={glowAccent}
                inkTone={scaleInk}
                onChangeInkTone={setScaleInk}
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { size: 16, box: 'w-7 h-7', label: '16 px · Favicon' },
                { size: 28, box: 'w-10 h-10', label: '28 px · Silt' },
                { size: 48, box: 'w-14 h-14', label: '48 px · Plokk' },
              ].map((item) => (
                <div
                  key={item.size}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#050505] p-3 flex flex-col items-center justify-center gap-2.5"
                >
                  <div
                    className={`${item.box} rounded-lg border flex items-center justify-center p-1.5 transition-colors ${
                      scaleTheme === 'night'
                        ? 'border-zinc-800'
                        : scaleTheme === 'day'
                        ? 'bg-[#F4F4F0] border-zinc-300'
                        : 'bg-white border-zinc-300'
                    }`}
                    style={
                      scaleTheme === 'night'
                        ? { backgroundColor: nightBgHex }
                        : undefined
                    }
                  >
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant="icon"
                      theme={scaleTheme}
                      glowAccent={glowAccent}
                      logoInk={scaleInk}
                      digitalGlow={false}
                      idSuffix={`scale-${item.size}`}
                      className="w-full h-full"
                    />
                  </div>
                  <span className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Facade & Wall Material (Daylight Facade vs Nighttime Facade Glow) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col">
          <div className="relative h-64 overflow-hidden">
            <ResilientImage
              src="/src/assets/images/mockup_facade_daylight_1795556546729.jpg"
              alt="Kaasaegne fassaad ja seinamaterjal päevavalguses"
              fallbackTitle="Fassaad päevavalguses"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6">
              <p className="text-xs text-zinc-200">
                Fassaad ja seinamaterjal · Päevavalgus
              </p>
              <p className="text-base font-semibold text-white mt-0.5">
                Looduslik mineraalfassaad sulandub ümbruskonda
              </p>
            </div>
          </div>
          <div
            className="p-6 bg-[#F4F4F0] flex items-center justify-between gap-4 border-t border-zinc-200"
            style={{ color: globalInkHex }}
          >
            <div className="w-44">
              <MillionGlowLogoSvg
                concept={facadeConcept}
                variant="horizontal"
                theme="day"
                glowAccent={glowAccent}
                logoInk={logoInk}
                digitalGlow={false}
                idSuffix="day-facade"
                className="w-full h-auto"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => toggleAnimStyle(facadeConcept, setFacadeConcept)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  facadeConcept === 'animation-lockup'
                    ? 'border-zinc-900 bg-zinc-900 text-white'
                    : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                GLO ★ ILLION
              </button>
              <div className="text-right font-mono-spec text-xs text-zinc-600">
                <div>
                  {globalInkHex.toUpperCase()} / {activeDayAccent}
                </div>
                <div>Fassaad · Sein · Krohv</div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col transition-colors"
          style={{ backgroundColor: nightBgHex }}
        >
          <div className="relative h-64 overflow-hidden">
            <ResilientImage
              src="/src/assets/images/hero_architecture_night_1795556544835.jpg"
              alt="Arhitektuurne fassaad ja seinapinnad pimeduses helendava mineraalkrohviga"
              fallbackTitle="Fassaad öösel"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6">
              <p className="text-xs" style={{ color: activeNightAccent }}>
                Fassaad ja seinamaterjal · Ööaeg
              </p>
              <p className="text-base font-semibold text-white mt-0.5">
                Pimeduses ärkavad seinas olevad helendavad kiviosakesed
              </p>
            </div>
          </div>
          <div
            className="p-6 text-[#F4F4F2] flex items-center justify-between gap-4 border-t border-zinc-800 transition-colors"
            style={{ backgroundColor: nightBgHex }}
          >
            <div className="w-44">
              <MillionGlowLogoSvg
                concept={facadeConcept}
                variant="horizontal"
                theme="night"
                glowAccent={glowAccent}
                digitalGlow={false}
                idSuffix="night-facade"
                className="w-full h-auto"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => toggleAnimStyle(facadeConcept, setFacadeConcept)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  facadeConcept === 'animation-lockup'
                    ? 'border-white/30 bg-white text-[#050505]'
                    : 'border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10'
                }`}
              >
                GLO ★ ILLION
              </button>
              <div className="text-right font-mono-spec text-xs text-zinc-400">
                <div style={{ color: activeNightAccent }}>
                  #F4F4F0 / {activeNightAccent}
                </div>
                <div>Ööfassaad · Kivikuma</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2B: Real Stone, Sand & Plaster Binder Series */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            src: '/assets/aistudio/PXL_20261121_101930208_7e1e658e.jpg',
            title: 'Mosaiikkrohv ja liiv (M9)',
            caption: 'Biały 2 · Szary 1 · Czarny 0 · Żółty 7',
          },
          {
            src: '/assets/aistudio/PXL_20261121_101955357_a5964372.jpg',
            title: 'Graniidikivid ja vilgukivi',
            caption: 'Granit A · Granit B · Granit C',
          },
          {
            src: '/assets/aistudio/PXL_20261117_084422601.MP_c3b8eb89.jpg',
            title: '4 fosforhelenduse spektrit',
            caption: 'Sinine PBL · Tsüaan PSB · Roheline PYG',
          },
        ].map((tile) => (
          <div
            key={tile.title}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col"
          >
            <div className="relative h-44 overflow-hidden bg-zinc-200 dark:bg-zinc-900">
              <ResilientImage
                src={tile.src}
                alt={tile.title}
                fallbackTitle={tile.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {tile.title}
                </h4>
                <p className="mt-0.5 text-[11px] font-mono-spec text-zinc-500 dark:text-zinc-400">
                  {tile.caption}
                </p>
              </div>
              <div className="w-8 h-8 shrink-0">
                <MillionGlowLogoSvg
                  concept={concept}
                  variant="icon"
                  theme={theme}
                  glowAccent={glowAccent}
                  logoInk={logoInk}
                  digitalGlow={false}
                  idSuffix={`catalog-${tile.title.slice(0, 4)}`}
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Row 2C: Packaging & Print Label Applications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors ${
            pkgTheme === 'night'
              ? 'border-zinc-800'
              : 'border-zinc-300'
          }`}
          style={{
            backgroundColor: pkgPalette.bg,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-spec">
            <span
              className={
                pkgTheme === 'night' ? 'text-zinc-400' : 'text-zinc-600'
              }
            >
              PAKEND · ÄMBER / NÄIDISKARP (25 KG)
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleAnimStyle(pkgConcept, setPkgConcept)}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-sans font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  pkgConcept === 'animation-lockup'
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                    : pkgTheme === 'night'
                    ? 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                    : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                GLO ★ ILLION
              </button>
              <SurfaceThemeSwitch
                value={pkgTheme}
                onChange={setPkgTheme}
                glowAccent={glowAccent}
                inkTone={pkgInk}
                onChangeInkTone={setPkgInk}
              />
            </div>
          </div>
          <div className="py-4 flex items-center justify-center">
            <div className="w-48">
              <MillionGlowLogoSvg
                concept={pkgConcept}
                variant="stacked"
                theme={pkgTheme}
                glowAccent={glowAccent}
                logoInk={pkgInk}
                digitalGlow={false}
                idSuffix="pkg-interactive"
                className="w-full h-auto"
              />
            </div>
          </div>
          <div
            className={`pt-4 border-t flex items-center justify-between text-[11px] font-mono-spec ${
              pkgTheme === 'night'
                ? 'border-zinc-800/80 text-zinc-400'
                : 'border-zinc-300 text-zinc-600'
            }`}
          >
            <span>M9 · CZARNY 0 + FOSFORTERA</span>
            <span>1.0–1.6 MM</span>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-300 bg-[#F4F4F0] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between text-[11px] font-mono-spec text-zinc-600">
            <span>PAKENDIETIKETT &amp; ÜHEVÄRVITEMPEL</span>
            <span className="font-semibold" style={{ color: pkgInkHex }}>
              PÄEV + MONO
            </span>
          </div>
          <div className="py-4 flex items-center justify-between gap-6">
            <div className="flex-1 max-w-[260px]">
              <MillionGlowLogoSvg
                concept={pkgConcept}
                variant="horizontal"
                theme="day"
                glowAccent={glowAccent}
                logoInk={pkgInk}
                digitalGlow={false}
                idSuffix="pkg-light"
                className="w-full h-auto"
              />
            </div>
            <div className="w-14 h-14 rounded-xl border border-zinc-300 bg-white p-2.5 flex items-center justify-center shrink-0">
              <MillionGlowLogoSvg
                concept={pkgConcept}
                variant="icon"
                theme="mono"
                glowAccent={glowAccent}
                logoInk={pkgInk}
                digitalGlow={false}
                idSuffix="pkg-mono-stamp"
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="pt-4 border-t border-zinc-300 flex items-center justify-between text-[11px] font-mono-spec text-zinc-600">
            <span>PÄEVATRÜKK ({pkgInkHex.toUpperCase()} + AKTSENT)</span>
            <span>TEMPLILE · MONO</span>
          </div>
        </div>
      </div>

      {/* Row 3: Live Responsive Web Header Preview */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0B0C0E] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Digitaalne kasutus · Veebilehe päise eelvaade
            </p>
            <h3 className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">
              Puhas navigatsiooniriba ilma segava mürata
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleAnimStyle(webConcept, setWebConcept)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                webConcept === 'animation-lockup'
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800'
              }`}
            >
              GLO ★ ILLION
            </button>
            <SurfaceThemeSwitch
              value={webTheme}
              onChange={setWebTheme}
              glowAccent={glowAccent}
              inkTone={webInk}
              onChangeInkTone={setWebInk}
            />
          </div>
        </div>

        <div
          className={`rounded-xl border px-6 py-4 flex items-center justify-between gap-6 transition-colors ${
            webTheme === 'night'
              ? 'border-zinc-800 text-zinc-100'
              : webTheme === 'day'
              ? 'bg-[#F4F4F0] border-zinc-300'
              : 'bg-white border-zinc-300'
          }`}
          style={
            webTheme === 'night'
              ? { backgroundColor: nightBgHex }
              : { color: webInkHex }
          }
        >
          <div className="w-40 shrink-0">
            <MillionGlowLogoSvg
              concept={webConcept}
              variant="horizontal"
              theme={webTheme}
              glowAccent={glowAccent}
              logoInk={webInk}
              digitalGlow={digitalGlow}
              idSuffix="web-header"
              className="w-full h-auto"
            />
          </div>
          <div className="hidden md:flex items-center gap-7 text-xs font-medium opacity-75">
            <span>Mosaiikkrohv</span>
            <span>Fassaadid</span>
            <span>Kivinäidised</span>
            <span>Arhitektile</span>
          </div>
          <div
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap"
            style={
              webTheme === 'night'
                ? { backgroundColor: activeNightAccent, color: '#050505' }
                : { backgroundColor: webInkHex, color: '#FFFFFF' }
            }
          >
            Telli näidiskomplekt
          </div>
        </div>
      </div>
    </div>
  );
};
