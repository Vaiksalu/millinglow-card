import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Grid,
  Layers,
  Monitor,
  Printer,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react';
import {
  copyPngFromSvg,
  copySvgElement,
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
  LOGO_INK_TONES,
  LogoConceptId,
  LogoInkTone,
  MillionGlowLogoSvg,
  NIGHT_SURFACES,
  NightSurface,
  PRIMARY_CONCEPT_IDS,
  SingleLetterVectorSvg,
  SurfaceTheme,
} from './components/MillionGlowLogos';
import { MWStarSwatchIcon } from './components/GeometricTypography';
import { AdminLaunchView } from './components/AdminLaunchView';
import { BrandBookView } from './components/BrandBookView';
import { BrandManifestoSection } from './components/BrandManifestoSection';
import { MockupShowcase, ResilientImage } from './components/MockupShowcase';
import { MWStarAnimation } from './components/MWStarAnimation';
import { SurfaceThemeSwitch } from './components/SurfaceThemeSwitch';
import { WebVisualsShowcase } from './components/WebVisualsShowcase';
import { RhombusElementsLab } from './components/RhombusElementsLab';
import { InteractiveCardsStudio } from './components/InteractiveCardsStudio';
import { MosaicMaterialLab } from './components/MosaicMaterialLab';
import { EmailSignatureLogoKit } from './components/EmailSignatureLogoKit';
import { LogoComparisonModal } from './components/LogoComparisonModal';
import { MillionGlowStudioHub } from './components/MillionGlowStudioHub';
import { WebsiteShell } from './components/website/WebsiteShell';
import { PublicGreetingCardView } from './components/PublicGreetingCardView';
import { parsePublicCardFromSearch } from './utils/publicCardLink';
import {
  MillionGlowStoreProvider,
  useMillionGlowStore,
  WorkspaceView,
} from './context/MillionGlowStore';

type StageBackdrop = 'solid' | 'night-plaster' | 'day-plaster';

const LOCKUP_OPTIONS: { id: LockupVariant; label: string; usage: string }[] = [
  { id: 'horizontal', label: 'Põhilogo', usage: 'Veebipäis · Kataloog · Arve' },
  { id: 'stacked', label: 'Vertikaalne', usage: 'Näidistahvel · Kaustakaas' },
  { id: 'icon', label: 'Ikoon MG', usage: 'Favicon · Silt · Nurgamärk' },
  { id: 'wordmark', label: 'Sõnamärk', usage: 'Kaustaseljale · Bännerid' },
];

const COLOR_TOKENS = [
  {
    name: 'Öösinine (Midnight)',
    hex: '#101820',
    role: 'Alternatiivne tume taust ja päevane brand tint',
    darkText: false,
  },
  {
    name: 'Czarny 0',
    hex: '#121315',
    role: 'Tume mineraalkrohv · 1,0–1,6 mm',
    darkText: false,
  },
  {
    name: 'Granit B',
    hex: '#3A3D40',
    role: 'Graniidi ja vilgukivi segu',
    darkText: false,
  },
  {
    name: 'Szary 1',
    hex: '#8A8E93',
    role: 'Neutraalne hall baastoon',
    darkText: false,
  },
  {
    name: 'Biały 2',
    hex: '#F1F0EA',
    role: 'Hele kvarts ja päevarežiimi pind',
    darkText: true,
  },
  {
    name: 'Glow Cyan (PSB)',
    hex: '#38F2FF',
    role: 'Külm sinakas-tsüaan ööhelendus',
    darkText: true,
  },
  {
    name: 'Glow Green (PYG)',
    hex: '#3BFF8C',
    role: 'Mineraalroheline järelhelendus',
    darkText: true,
  },
  {
    name: 'Glow Blue (PBL)',
    hex: '#6E8CFF',
    role: 'Koobaltsinine ööspekter',
    darkText: false,
  },
];

const FONT_SPECS = [
  {
    name: 'Manrope',
    source: 'Google Fonts · 400–700',
    role: 'Veebilehe põhifont: pealkirjad (SemiBold 600), sisutekst (Regular 400), navigatsioon ja e-pood',
    sample: 'Pure stone up close. Quiet starlight after dark.',
    sampleClass: 'font-sans font-semibold tracking-[-0.02em]',
  },
  {
    name: 'IBM Plex Mono',
    source: 'Google Fonts · 400–500',
    role: 'Tehnilised koodid, hinnad, värvikoodid (#101820) ja krohvi fraktsioonid',
    sample: '#050505 · 1.0–1.6 mm · 15 g/kg · PSB · €39',
    sampleClass: 'font-mono-spec font-medium tracking-[0.04em]',
  },
  {
    name: 'Montserrat Bold',
    source: 'Google Fonts · 700 · .font-brand-tag',
    role: 'Logoloosung (AWAKE THE NIGHT), veebi tootesildid (tags), sektsiooni ülasildid (eyebrows) ja pakendigraafika',
    sample: 'AWAKE THE NIGHT · COLLECTION · PRO',
    sampleClass: 'font-brand-tag text-xs tracking-[0.18em]',
  },
];

function AppContent() {
  const {
    workspaceView,
    setWorkspaceView,
    previewDevice,
    setPreviewDevice,
    concept,
    setConcept,
    theme,
    setTheme,
    glowAccent,
    setGlowAccent,
    nightSurface,
    setNightSurface,
    logoInk,
    setLogoInk,
    digitalGlow,
    setDigitalGlow,
    wordmarkStyle,
    setLogoCompareOpen,
    launchConfirmations,
    brandContent,
    navigateSite,
    openProWithPrefill,
  } = useMillionGlowStore();

  const [variant, setVariant] = useState<LockupVariant>('horizontal');
  const [lockupsTheme, setLockupsTheme] = useState<SurfaceTheme>(theme);
  const [lettersTheme, setLettersTheme] = useState<SurfaceTheme>(theme);
  const [pureMwTheme, setPureMwTheme] = useState<SurfaceTheme>(theme);
  const [starMwTheme, setStarMwTheme] = useState<SurfaceTheme>(theme);
  const [animLogoTheme, setAnimLogoTheme] = useState<SurfaceTheme>(theme);
  const [compareTheme, setCompareTheme] = useState<SurfaceTheme>(theme);
  const [mockupsTheme, setMockupsTheme] = useState<SurfaceTheme>(theme);
  const [lockupsInk, setLockupsInk] = useState<LogoInkTone>(logoInk);
  const [lettersInk, setLettersInk] = useState<LogoInkTone>(logoInk);
  const [pureMwInk, setPureMwInk] = useState<LogoInkTone>(logoInk);
  const [starMwInk, setStarMwInk] = useState<LogoInkTone>(logoInk);
  const [animLogoInk, setAnimLogoInk] = useState<LogoInkTone>(logoInk);
  const [compareInk, setCompareInk] = useState<LogoInkTone>(logoInk);
  const [mockupsInk, setMockupsInk] = useState<LogoInkTone>(logoInk);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [stageBackdrop, setStageBackdrop] = useState<StageBackdrop>('solid');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedStageFormat, setCopiedStageFormat] = useState<'svg' | 'png' | null>(null);

  // Keep all sub-stages live-synced whenever global theme or ink changes from Website, Lab, BrandBook, or Studio
  useEffect(() => {
    setLockupsTheme(theme);
    setLettersTheme(theme);
    setPureMwTheme(theme);
    setStarMwTheme(theme);
    setAnimLogoTheme(theme);
    setCompareTheme(theme);
    setMockupsTheme(theme);
  }, [theme]);

  useEffect(() => {
    setLockupsInk(logoInk);
    setLettersInk(logoInk);
    setPureMwInk(logoInk);
    setStarMwInk(logoInk);
    setAnimLogoInk(logoInk);
    setCompareInk(logoInk);
    setMockupsInk(logoInk);
  }, [logoInk]);

  const handleGlobalThemeChange = (nextTheme: SurfaceTheme) => {
    setTheme(nextTheme);
  };

  const handleGlobalLogoInkChange = (nextInk: LogoInkTone) => {
    setLogoInk(nextInk);
  };

  const stageSvgContainerRef = useRef<HTMLDivElement>(null);
  const lockupRefs = useRef<Record<LockupVariant, HTMLDivElement | null>>({
    horizontal: null,
    stacked: null,
    icon: null,
    wordmark: null,
  });
  const letterVectorRefs = useRef<Record<'M' | 'W', HTMLDivElement | null>>({
    M: null,
    W: null,
  });
  const pureMwRefs = useRef<Record<'horizontal' | 'stacked' | 'wordmark', HTMLDivElement | null>>({
    horizontal: null,
    stacked: null,
    wordmark: null,
  });
  const starPureMwRefs = useRef<Record<'horizontal' | 'stacked' | 'icon', HTMLDivElement | null>>({
    horizontal: null,
    stacked: null,
    icon: null,
  });
  const animationLogoRefs = useRef<Record<'horizontal' | 'stacked' | 'wordmark', HTMLDivElement | null>>({
    horizontal: null,
    stacked: null,
    wordmark: null,
  });

  const activeConcept =
    LOGO_CONCEPTS.find((c) => c.id === concept) ?? LOGO_CONCEPTS[0];
  const primaryConcepts = PRIMARY_CONCEPT_IDS.map(
    (id) => LOGO_CONCEPTS.find((c) => c.id === id)!
  );
  const toggleAnimationConcept = () =>
    setConcept(concept === 'animation-lockup' ? 'open-hex' : 'animation-lockup');
  const pendingLaunchCount = launchConfirmations.filter((c) => !c.confirmed).length;
  const nightBgHex = getNightSurfaceHex(nightSurface);
  const logoInkHex = getLogoInkHex(logoInk);
  const compareInkHex = getLogoInkHex(compareInk);
  const palette = getSurfacePalette(
    theme,
    glowAccent,
    undefined,
    nightSurface,
    logoInk
  );
  const lockupsPalette = getSurfacePalette(
    lockupsTheme,
    glowAccent,
    undefined,
    nightSurface,
    lockupsInk
  );
  const lettersPalette = getSurfacePalette(
    lettersTheme,
    glowAccent,
    undefined,
    nightSurface,
    lettersInk
  );
  const pureMwPalette = getSurfacePalette(
    pureMwTheme,
    glowAccent,
    undefined,
    nightSurface,
    pureMwInk
  );
  const starMwPalette = getSurfacePalette(
    starMwTheme,
    glowAccent,
    undefined,
    nightSurface,
    starMwInk
  );
  const animLogoPalette = getSurfacePalette(
    animLogoTheme,
    glowAccent,
    undefined,
    nightSurface,
    animLogoInk
  );
  const comparePalette = getSurfacePalette(
    compareTheme,
    glowAccent,
    undefined,
    nightSurface,
    compareInk
  );
  const activeNightAccent = getGlowHex(glowAccent, 'night');
  const activeGlowMeta =
    GLOW_ACCENTS.find((g) => g.id === glowAccent) ?? GLOW_ACCENTS[0];

  const themeSuffix = (t: SurfaceTheme, ink: LogoInkTone) =>
    t === 'night' ? `night-${nightSurface}` : `${t}-${ink}`;

  const handleDownloadActiveSvg = () => {
    const svg =
      stageSvgContainerRef.current?.querySelector('svg') ??
      (document.querySelector('main svg[role="img"]') as SVGSVGElement | null);
    downloadSvgElement(
      svg,
      `million-glow-${concept}-${variant}-${glowAccent}-${themeSuffix(theme, logoInk)}`
    );
  };

  const handleDownloadActivePng = () => {
    const svg = stageSvgContainerRef.current?.querySelector('svg') ?? null;
    downloadPngFromSvg(
      svg,
      `million-glow-${concept}-${variant}-${glowAccent}-${themeSuffix(theme, logoInk)}`,
      theme === 'mono' ? null : palette.bg
    );
  };

  const handleCopyActiveSvg = async () => {
    const svg =
      stageSvgContainerRef.current?.querySelector('svg') ??
      (document.querySelector('main svg[role="img"]') as SVGSVGElement | null);
    const ok = await copySvgElement(svg);
    if (ok) {
      setCopiedStageFormat('svg');
      window.setTimeout(() => {
        setCopiedStageFormat((prev) => (prev === 'svg' ? null : prev));
      }, 1800);
    }
  };

  const handleCopyActivePng = async () => {
    const svg = stageSvgContainerRef.current?.querySelector('svg') ?? null;
    const ok = await copyPngFromSvg(svg, null);
    if (ok) {
      setCopiedStageFormat('png');
      window.setTimeout(() => {
        setCopiedStageFormat((prev) => (prev === 'png' ? null : prev));
      }, 1800);
    }
  };

  const handleDownloadLockup = (
    lockupId: LockupVariant,
    format: 'svg' | 'png'
  ) => {
    const svg = lockupRefs.current[lockupId]?.querySelector('svg') ?? null;
    const filename = `million-glow-${concept}-${lockupId}-${glowAccent}-${themeSuffix(lockupsTheme, lockupsInk)}`;
    if (format === 'svg') {
      downloadSvgElement(svg, filename);
    } else {
      downloadPngFromSvg(
        svg,
        filename,
        lockupsTheme === 'mono' ? null : lockupsPalette.bg
      );
    }
  };

  const handleDownloadLetterVector = (
    letter: 'M' | 'W',
    format: 'svg' | 'png'
  ) => {
    const svg = letterVectorRefs.current[letter]?.querySelector('svg') ?? null;
    const filename = `million-glow-vector-${letter.toLowerCase()}-${themeSuffix(lettersTheme, lettersInk)}`;
    if (format === 'svg') {
      downloadSvgElement(svg, filename);
    } else {
      downloadPngFromSvg(
        svg,
        filename,
        lettersTheme === 'mono' ? null : lettersPalette.bg
      );
    }
  };

  const handleDownloadPureMwLockup = (
    lockupId: 'horizontal' | 'stacked' | 'wordmark',
    format: 'svg' | 'png'
  ) => {
    const svg = pureMwRefs.current[lockupId]?.querySelector('svg') ?? null;
    const filename = `million-glow-pure-mw-${lockupId}-${glowAccent}-${themeSuffix(pureMwTheme, pureMwInk)}`;
    if (format === 'svg') {
      downloadSvgElement(svg, filename);
    } else {
      downloadPngFromSvg(
        svg,
        filename,
        pureMwTheme === 'mono' ? null : pureMwPalette.bg
      );
    }
  };

  const handleDownloadStarPureMwLockup = (
    lockupId: 'horizontal' | 'stacked' | 'icon',
    format: 'svg' | 'png'
  ) => {
    const svg = starPureMwRefs.current[lockupId]?.querySelector('svg') ?? null;
    const filename = `million-glow-star-mw-${lockupId}-${glowAccent}-${themeSuffix(starMwTheme, starMwInk)}`;
    if (format === 'svg') {
      downloadSvgElement(svg, filename);
    } else {
      downloadPngFromSvg(
        svg,
        filename,
        starMwTheme === 'mono' ? null : starMwPalette.bg
      );
    }
  };

  const handleDownloadAnimationLogoLockup = (
    lockupId: 'horizontal' | 'stacked' | 'wordmark',
    format: 'svg' | 'png'
  ) => {
    const svg = animationLogoRefs.current[lockupId]?.querySelector('svg') ?? null;
    const filename = `million-glow-animation-style-${lockupId}-${glowAccent}-${themeSuffix(animLogoTheme, animLogoInk)}`;
    if (format === 'svg') {
      downloadSvgElement(svg, filename);
    } else {
      downloadPngFromSvg(
        svg,
        filename,
        animLogoTheme === 'mono' ? null : animLogoPalette.bg
      );
    }
  };

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1800);
  };

  const cycleBackdrop = () => {
    setStageBackdrop((prev) =>
      prev === 'solid'
        ? 'night-plaster'
        : prev === 'night-plaster'
        ? 'day-plaster'
        : 'solid'
    );
  };

  const backdropLabel =
    stageBackdrop === 'solid'
      ? 'Ühtlane pind'
      : stageBackdrop === 'night-plaster'
      ? 'Öökrohv'
      : 'Päevakrohv';

  const openWebVisuals = () => {
    setWorkspaceView('web');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBrandBook = () => {
    setWorkspaceView('brandbook');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openStudioSection = (sectionId?: string) => {
    setWorkspaceView('studio');
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const WORKSPACE_TABS: { id: WorkspaceView; label: string }[] = [
    { id: 'vault', label: 'Stuudio' },
    { id: 'studio', label: 'Logo Studio' },
    { id: 'lab', label: 'Mosaiigi Lab' },
    { id: 'cards', label: 'Kaardid & Videod' },
    { id: 'signature', label: 'E-posti signatuur' },
    { id: 'elements', label: '60° Elemendid' },
    { id: 'brandbook', label: 'Brand Book' },
    { id: 'web', label: 'Web Visuals' },
    { id: 'website', label: 'Veebiprototüüp' },
    {
      id: 'admin',
      label:
        pendingLaunchCount > 0 ? `Admin (${pendingLaunchCount})` : 'Admin',
    },
  ];

  // Non-sticky workspace bar so mobile viewport stays unobstructed while scrolling
  const workspaceStrip = (
    <div
      className="border-b text-xs print:hidden transition-colors"
      style={
        theme === 'night'
          ? {
              backgroundColor: nightSurface === 'midnight' ? '#0B1117' : '#030304',
              borderColor: 'rgba(255,255,255,0.1)',
              color: '#9BA3AE',
            }
          : {
              backgroundColor: '#EAEAE4',
              borderColor: 'rgba(16,24,32,0.12)',
              color: '#3A3D40',
            }
      }
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <div
          className="flex items-center gap-1 overflow-x-auto"
          role="tablist"
          aria-label="Million Glow workspace views"
        >
          {WORKSPACE_TABS.map((tab) => {
            const active = workspaceView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setWorkspaceView(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-2.5 py-1 rounded-md font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:opacity-100"
                style={
                  active
                    ? theme === 'night'
                      ? {
                          backgroundColor:
                            nightSurface === 'midnight' ? '#16212C' : '#14161A',
                          color: activeNightAccent,
                          fontWeight: 600,
                        }
                      : {
                          backgroundColor: logoInkHex,
                          color: '#F4F4F0',
                          fontWeight: 600,
                        }
                    : undefined
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Desktop / Tablet / Mobile preview switch + Logo Comparison trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLogoCompareOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap"
            style={
              theme === 'night'
                ? {
                    borderColor: 'rgba(56, 242, 255, 0.35)',
                    color: activeNightAccent,
                    backgroundColor: 'rgba(56, 242, 255, 0.08)',
                  }
                : {
                    borderColor: 'rgba(16, 24, 32, 0.22)',
                    color: logoInkHex,
                    backgroundColor: 'transparent',
                  }
            }
          >
            <span>Logo võrdlus</span>
          </button>

        {workspaceView === 'website' && (
          <div
            className="hidden md:inline-flex items-center gap-1 shrink-0"
            role="group"
            aria-label="Viewport preview mode"
          >
            {(
              [
                { id: 'desktop', label: 'Desktop', Icon: Monitor },
                { id: 'tablet', label: 'Tablet', Icon: Tablet },
                { id: 'mobile', label: 'Mobile', Icon: Smartphone },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = previewDevice === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPreviewDevice(id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                    active ? 'font-semibold' : 'opacity-70 hover:opacity-100'
                  }`}
                  style={
                    active
                      ? theme === 'night'
                        ? {
                            backgroundColor:
                              nightSurface === 'midnight' ? '#16212C' : '#14161A',
                            color: '#F4F4F0',
                          }
                        : {
                            backgroundColor: logoInkHex,
                            color: '#F4F4F0',
                          }
                      : undefined
                  }
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        )}
        </div>
      </div>
    </div>
  );

  // Public Website & E-Shop View (synced live with Logo Studio, Brand Book & Admin)
  if (workspaceView === 'website') {
    return (
      <div className="min-h-screen">
        {workspaceStrip}
        <WebsiteShell />
        <LogoComparisonModal />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#F4F4F0] dark:bg-[#050505] text-zinc-900 dark:text-zinc-100 transition-colors duration-200"
      style={theme !== 'night' ? { color: logoInkHex } : undefined}
    >
      {workspaceStrip}

      {/* Studio / BrandBook / Admin Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-zinc-800/80 bg-[#F4F4F0]/90 dark:bg-[#050505]/90 backdrop-blur-md print:hidden">
        <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              setWorkspaceView('vault');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Million Glow Stuudio avaleht"
            className="flex items-center shrink-0 cursor-pointer py-1"
          >
            <MillionGlowLogoSvg
              concept="open-hex"
              variant="horizontal"
              wordmarkStyle={wordmarkStyle}
              theme={theme}
              glowAccent={glowAccent}
              logoInk={logoInk}
              digitalGlow={theme === 'day' && digitalGlow}
              idSuffix="studio-header"
              className="h-7 sm:h-8 w-auto"
            />
          </button>

          <nav className="hidden md:flex items-center gap-7 text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
            <button
              type="button"
              onClick={() => {
                setWorkspaceView('vault');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`uppercase tracking-[0.16em] hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                workspaceView === 'vault'
                  ? 'text-zinc-950 dark:text-white underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Stuudio
            </button>
            <button
              type="button"
              onClick={() => openStudioSection('animatsioon')}
              className={`uppercase tracking-[0.16em] hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                workspaceView === 'studio'
                  ? 'text-zinc-950 dark:text-white underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Logo Studio
            </button>
            <button
              type="button"
              onClick={openBrandBook}
              className={`uppercase tracking-[0.16em] hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                workspaceView === 'brandbook'
                  ? 'text-zinc-950 dark:text-white underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Brand Book
            </button>
            <button
              type="button"
              onClick={openWebVisuals}
              className={`uppercase tracking-[0.16em] hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                workspaceView === 'web'
                  ? 'text-zinc-950 dark:text-white underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              Web Visuals
            </button>
          </nav>

          <div className="shrink-0">
            {workspaceView === 'brandbook' || workspaceView === 'web' ? (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print / PDF</span>
              </button>
            ) : workspaceView === 'vault' || workspaceView === 'lab' || workspaceView === 'cards' || workspaceView === 'signature' ? (
              <button
                type="button"
                onClick={() => handleGlobalThemeChange(theme === 'night' ? 'day' : 'night')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
              >
                <span>{theme === 'night' ? 'Päevarežiim' : 'Öörežiim'}</span>
              </button>
            ) : workspaceView === 'admin' ? (
              <button
                type="button"
                onClick={() => navigateSite('home')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
              >
                <span>Veebiprototüüp</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDownloadActiveSvg}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Laadi SVG</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="top" className="max-w-[1200px] mx-auto px-6">
        {workspaceView === 'vault' ? (
          <MillionGlowStudioHub />
        ) : workspaceView === 'admin' ? (
          <AdminLaunchView />
        ) : workspaceView === 'lab' ? (
          <MosaicMaterialLab
            theme={theme}
            glowAccent={glowAccent}
            onChangeGlowAccent={setGlowAccent}
            logoInk={logoInk}
            onRequestSampleQuote={(materialNote, source) =>
              openProWithPrefill({ materialNote, source })
            }
          />
        ) : workspaceView === 'cards' ? (
          <InteractiveCardsStudio />
        ) : workspaceView === 'signature' ? (
          <EmailSignatureLogoKit
            glowAccent={glowAccent}
            onChangeGlowAccent={setGlowAccent}
            nightSurface={nightSurface}
            logoInk={logoInk}
            onChangeLogoInk={handleGlobalLogoInkChange}
            defaultEmail={brandContent.contactEmail}
            defaultCompany={brandContent.companyName}
          />
        ) : workspaceView === 'elements' ? (
          <RhombusElementsLab
            glowAccent={glowAccent}
            onChangeGlowAccent={setGlowAccent}
            logoInk={logoInk}
          />
        ) : workspaceView === 'web' ? (
          <WebVisualsShowcase
            concept={concept}
            onChangeConcept={setConcept}
            theme={theme}
            onChangeTheme={handleGlobalThemeChange}
            glowAccent={glowAccent}
            onChangeGlowAccent={setGlowAccent}
            nightSurface={nightSurface}
            onChangeNightSurface={setNightSurface}
            logoInk={logoInk}
            onChangeLogoInk={handleGlobalLogoInkChange}
            digitalGlow={digitalGlow}
            onOpenBrandBook={openBrandBook}
          />
        ) : workspaceView === 'brandbook' ? (
          <BrandBookView
            concept={concept}
            onChangeConcept={setConcept}
            theme={theme}
            onChangeTheme={handleGlobalThemeChange}
            glowAccent={glowAccent}
            onChangeGlowAccent={setGlowAccent}
            nightSurface={nightSurface}
            onChangeNightSurface={setNightSurface}
            logoInk={logoInk}
            onChangeLogoInk={handleGlobalLogoInkChange}
            digitalGlow={digitalGlow}
            onOpenStudioSection={openStudioSection}
          />
        ) : (
          <>
            <MWStarAnimation
              glowAccent={glowAccent}
              onChangeGlowAccent={setGlowAccent}
              nightSurface={nightSurface}
              onChangeNightSurface={setNightSurface}
              logoInk={logoInk}
              onChangeLogoInk={handleGlobalLogoInkChange}
            />

        {/* Hero Split Section */}
        <section className="py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Hierarchy & Controls */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-7">
              <div>
                <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  {activeConcept.code} · Mineraalkrohvi identiteet · 1,00–1,60 mm
                </p>
                <h1
                  className="mt-3 text-xl sm:text-[26px] lg:text-[30px] font-light leading-[1.2] text-zinc-950 dark:text-white text-balance"
                  style={theme !== 'night' ? { color: logoInkHex } : undefined}
                >
                  Looduslik kivikrohv päeval, miljon tähepunkti öösel.
                </h1>
                <p className="mt-4 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {activeConcept.rationale}
                </p>
              </div>

              {/* Interactive Direction, Phosphor Glow & Surface Controls */}
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                    Vali logokontseptsioon
                  </div>
                  <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    {LOGO_CONCEPTS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setConcept(item.id)}
                        className={`flex-1 min-w-[calc(33%-4px)] px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
                          concept === item.id
                            ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Phosphor Glow Accent Selector (from real 4 sample boards) */}
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                    <span>Reaalne helendustoon</span>
                    <span className="font-mono-spec text-[11px]">
                      {activeGlowMeta.code} · {activeGlowMeta.materialNote}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    {GLOW_ACCENTS.map((item) => {
                      const isActive = glowAccent === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setGlowAccent(item.id)}
                          className={`inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            isActive
                              ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                          }`}
                        >
                          <MWStarSwatchIcon
                            glowColor={item.nightHex}
                            active={isActive}
                            size={16}
                          />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Surface Theme Toggle */}
                  <div>
                    <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                      Pinnarežiim (kogu lehel)
                    </div>
                    <SurfaceThemeSwitch
                      value={theme}
                      onChange={handleGlobalThemeChange}
                      glowAccent={glowAccent}
                      size="md"
                      className="w-full"
                    />
                  </div>

                  {/* Lockup Quick Selector */}
                  <div>
                    <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                      Põhipaigutus
                    </div>
                    <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                      {LOCKUP_OPTIONS.slice(0, 2).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setVariant(opt.id)}
                          className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            variant === opt.id
                              ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Night Surface & Logo Ink Selectors (#050505 Must vs #101820 Öösinine) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                      <span>Öötausta toon</span>
                      <span className="font-mono-spec text-[11px]">
                        {nightBgHex}
                      </span>
                    </div>
                    <div
                      className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      role="group"
                      aria-label="Öötausta toon"
                    >
                      {NIGHT_SURFACES.map((surface) => {
                        const active = nightSurface === surface.id;
                        return (
                          <button
                            key={surface.id}
                            type="button"
                            onClick={() => setNightSurface(surface.id)}
                            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              active
                                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                            }`}
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/25"
                              style={{ backgroundColor: surface.hex }}
                              aria-hidden="true"
                            />
                            <span>{surface.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                      <span>Logo ja fondi värv</span>
                      <span className="font-mono-spec text-[11px]">
                        {logoInkHex}
                      </span>
                    </div>
                    <div
                      className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      role="group"
                      aria-label="Logo ja fondi värv"
                    >
                      {LOGO_INK_TONES.map((tone) => {
                        const active = logoInk === tone.id;
                        return (
                          <button
                            key={tone.id}
                            type="button"
                            onClick={() => handleGlobalLogoInkChange(tone.id)}
                            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              active
                                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                            }`}
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/25"
                              style={{ backgroundColor: tone.hex }}
                              aria-hidden="true"
                            />
                            <span>{tone.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Primary Export & Copy Actions */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleDownloadActiveSvg}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Laadi SVG</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadActivePng}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Laadi PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyActiveSvg}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedStageFormat === 'svg' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedStageFormat === 'svg' ? 'SVG kopeeritud' : 'Kopeeri SVG'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyActivePng}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedStageFormat === 'png' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedStageFormat === 'png' ? 'PNG kopeeritud' : 'Kopeeri PNG'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Vector Canvas Stage */}
            <div className="lg:col-span-7 flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-white dark:bg-[#0B0C0E]">
              {/* Stage Toolbar */}
              <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  {LOCKUP_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setVariant(opt.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        variant === opt.id
                          ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleAnimationConcept}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      concept === 'animation-lockup'
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    GLO ★ ILLION
                  </button>
                  <SurfaceThemeSwitch
                    value={theme}
                    onChange={handleGlobalThemeChange}
                    glowAccent={glowAccent}
                    inkTone={logoInk}
                    onChangeInkTone={handleGlobalLogoInkChange}
                  />
                  {theme === 'night' && (
                    <div
                      className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/60"
                      role="group"
                      aria-label="Laval kasutatav öötaust"
                    >
                      {NIGHT_SURFACES.map((surface) => {
                        const active = nightSurface === surface.id;
                        return (
                          <button
                            key={surface.id}
                            type="button"
                            onClick={() => setNightSurface(surface.id)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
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
                        );
                      })}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={cycleBackdrop}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                      stageBackdrop !== 'solid'
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{backdropLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowGrid((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                      showGrid
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    <Grid className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Võrgustik</span>
                  </button>
                </div>
              </div>

              {/* Vector Stage Canvas */}
              <div
                className="relative flex-1 min-h-[360px] sm:min-h-[420px] flex items-center justify-center p-10 sm:p-14 transition-colors duration-200 overflow-hidden"
                style={{ backgroundColor: palette.bg }}
              >
                {stageBackdrop === 'night-plaster' && (
                  <>
                    <ResilientImage
                      src="/assets/aistudio/PXL_20261117_113916503_d450fb3d.jpg"
                      alt="Helendav tume mineraalkrohv"
                      fallbackTitle="Öökrohvi taust"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                  </>
                )}

                {stageBackdrop === 'day-plaster' && (
                  <>
                    <ResilientImage
                      src="/assets/aistudio/PXL_20261117_113716642_2d8c046e.jpg"
                      alt="Tume mineraalkrohv päevavalguses"
                      fallbackTitle="Päevakrohvi taust"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/25" />
                  </>
                )}

                {showGrid && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none opacity-25 z-10"
                    style={{
                      backgroundImage: `linear-gradient(to right, ${palette.muted}33 1px, transparent 1px), linear-gradient(to bottom, ${palette.muted}33 1px, transparent 1px)`,
                      backgroundSize: '28px 28px',
                    }}
                  />
                )}

                <div
                  ref={stageSvgContainerRef}
                  className={`relative z-20 w-full flex items-center justify-center transition-all ${
                    stageBackdrop !== 'solid' && theme !== 'night'
                      ? 'px-8 py-6 rounded-2xl bg-[#F4F4F0]/92 backdrop-blur-sm shadow-xl border border-black/10'
                      : stageBackdrop !== 'solid' && theme === 'night'
                      ? 'px-8 py-6 rounded-2xl border border-zinc-800'
                      : ''
                  } ${
                    variant === 'icon'
                      ? 'max-w-[200px]'
                      : variant === 'stacked'
                      ? 'max-w-[320px]'
                      : 'max-w-[460px]'
                  }`}
                  style={
                    stageBackdrop !== 'solid' && theme === 'night'
                      ? { backgroundColor: nightBgHex }
                      : undefined
                  }
                >
                  <MillionGlowLogoSvg
                    concept={concept}
                    variant={variant}
                    theme={theme}
                    glowAccent={glowAccent}
                    logoInk={logoInk}
                    digitalGlow={digitalGlow}
                    idSuffix="main-stage"
                    className="w-full h-auto"
                  />
                </div>
              </div>

              {/* Stage Footer */}
              <div className="px-5 py-3 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span>{activeConcept.subtitle}</span>
                <span className="font-mono-spec">
                  Kasutus: {activeConcept.bestFor}
                </span>
              </div>
            </div>
          </div>

          {/* Full-width Spec Strip below Hero Split */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 dark:bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
            {[
              {
                label: 'Vektorformaat',
                value: '100% SVG',
                note: 'Näidiskaustad · Tahvlid · Veeb',
              },
              {
                label: 'Ühtlane joon',
                value: '≥ 6.6 px',
                note: 'Ilma kaduvate nõeltippudeta',
              },
              {
                label: 'Materjali tera',
                value: '1.0–1.6 mm',
                note: 'M9 & M10 mineraalkrohv',
              },
              {
                label: 'Helendusspekter',
                value: '3 tooni',
                note: 'Tsüaan · Roheline · Sinine',
              },
            ].map((spec) => (
              <div
                key={spec.label}
                className="bg-white dark:bg-[#0B0C0E] px-6 py-5"
              >
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  {spec.label}
                </div>
                <div className="mt-1 text-xl font-semibold font-mono-spec text-zinc-950 dark:text-white">
                  {spec.value}
                </div>
                <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {spec.note}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 01: Responsive Logo System */}
        <section
          id="logosusteem"
          className="py-12 border-t border-zinc-200 dark:border-zinc-800/80"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                01 · Adaptiivne logosüsteem
              </p>
              <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white">
                Neli lukustust näidistele ja digipindadele
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/75 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                role="group"
                aria-label="Vali logo lukustustele"
              >
                {primaryConcepts.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setConcept(item.id)}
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
              <SurfaceThemeSwitch
                value={lockupsTheme}
                onChange={setLockupsTheme}
                glowAccent={glowAccent}
                inkTone={lockupsInk}
                onChangeInkTone={setLockupsInk}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {LOCKUP_OPTIONS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col justify-between"
              >
                <div
                  ref={(el) => {
                    lockupRefs.current[item.id] = el;
                  }}
                  className="h-44 p-6 flex items-center justify-center transition-colors"
                  style={{ backgroundColor: lockupsPalette.bg }}
                >
                  <div
                    className={
                      item.id === 'icon'
                        ? 'w-20'
                        : item.id === 'stacked'
                        ? 'w-36'
                        : 'w-52'
                    }
                  >
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant={item.id}
                      theme={lockupsTheme}
                      glowAccent={glowAccent}
                      logoInk={lockupsInk}
                      digitalGlow={digitalGlow}
                      idSuffix={`grid-${item.id}`}
                      className="w-full h-auto"
                    />
                  </div>
                </div>

                <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {item.label}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      {item.usage}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleDownloadLockup(item.id, 'svg')}
                      className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      SVG
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadLockup(item.id, 'png')}
                      className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer"
                    >
                      PNG
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Standalone Architectural M & W Vector Exports */}
          <div className="mt-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Üksikud tähed · 52×54 SVG
                </p>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  M ja W puhtad tähevektorid
                </h3>
              </div>
              <SurfaceThemeSwitch
                value={lettersTheme}
                onChange={setLettersTheme}
                glowAccent={glowAccent}
                inkTone={lettersInk}
                onChangeInkTone={setLettersInk}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {(['M', 'W'] as const).map((letter) => (
                <div
                  key={letter}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col sm:flex-row"
                >
                  <div
                    ref={(el) => {
                      letterVectorRefs.current[letter] = el;
                    }}
                    className="h-40 sm:h-auto sm:w-48 p-6 flex items-center justify-center transition-colors shrink-0"
                    style={{ backgroundColor: lettersPalette.bg }}
                  >
                    <SingleLetterVectorSvg
                      letter={letter}
                      theme={lettersTheme}
                      glowAccent={glowAccent}
                      logoInk={lettersInk}
                      className="w-24 h-auto"
                    />
                  </div>
                <div className="p-5 border-t sm:border-t-0 sm:border-l border-zinc-200 dark:border-zinc-800 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {letter}-tähe puhas vektor
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      {letter === 'M'
                        ? 'Terav M-monogramm · 52×54 SVG'
                        : 'Peegeldatud W-vektor · 52×54 SVG'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleDownloadLetterVector(letter, 'svg')}
                      className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      SVG
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadLetterVector(letter, 'png')}
                      className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer"
                    >
                      PNG
                    </button>
                  </div>
                </div>
                </div>
              ))}
            </div>
          </div>

          {/* Logo Examples Built Directly With the Clean M & W Letter Vectors */}
          <div className="mt-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  M + W tähevektoril põhinev süsteem
                </p>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  Logonäidised puhta M ja W tähevektoriga
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <SurfaceThemeSwitch
                  value={pureMwTheme}
                  onChange={setPureMwTheme}
                  glowAccent={glowAccent}
                  inkTone={pureMwInk}
                  onChangeInkTone={setPureMwInk}
                />
                <button
                  type="button"
                  onClick={() => setConcept('pure-mw')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    concept === 'pure-mw'
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                      : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {concept === 'pure-mw' ? 'Aktiivne põhilaval' : 'Ava põhilaval ja näidistel'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {(
                [
                  {
                    id: 'horizontal',
                    title: 'Põhilogo (M+W)',
                    desc: 'Nimekaart · Pakend · Veebipäis',
                    widthClass: 'w-56',
                  },
                  {
                    id: 'stacked',
                    title: 'Vertikaalne (M+W)',
                    desc: 'Näidistahvel · Karp · Kaust',
                    widthClass: 'w-40',
                  },
                  {
                    id: 'wordmark',
                    title: 'Sõnamärk (M+W)',
                    desc: 'Seljatrükk · Silt · Bänner',
                    widthClass: 'w-56',
                  },
                ] as const
              ).map((ex) => (
                <div
                  key={ex.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col justify-between"
                >
                  <div
                    ref={(el) => {
                      pureMwRefs.current[ex.id] = el;
                    }}
                    className="h-44 p-6 flex items-center justify-center transition-colors"
                    style={{ backgroundColor: pureMwPalette.bg }}
                  >
                    <div className={ex.widthClass}>
                      <MillionGlowLogoSvg
                        concept="pure-mw"
                        variant={ex.id}
                        theme={pureMwTheme}
                        glowAccent={glowAccent}
                        logoInk={pureMwInk}
                        digitalGlow={digitalGlow}
                        idSuffix={`pure-mw-ex-${ex.id}`}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                  <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-950 dark:text-white">
                        {ex.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {ex.desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleDownloadPureMwLockup(ex.id, 'svg')}
                        className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        SVG
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadPureMwLockup(ex.id, 'png')}
                        className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer"
                      >
                        PNG
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Logo Examples: Open Hex Star Emblem in Front + Clean M & W Wordmark */}
          <div className="mt-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Tähekujund ees + M ja W tähevektoriga sõnad
                </p>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  Logonäidised: tähekujund + M ja W sõnamärk
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <SurfaceThemeSwitch
                  value={starMwTheme}
                  onChange={setStarMwTheme}
                  glowAccent={glowAccent}
                  inkTone={starMwInk}
                  onChangeInkTone={setStarMwInk}
                />
                <button
                  type="button"
                  onClick={() => setConcept('star-pure-mw')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    concept === 'star-pure-mw'
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                      : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {concept === 'star-pure-mw' ? 'Aktiivne põhilaval' : 'Ava põhilaval ja näidistel'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {(
                [
                  {
                    id: 'horizontal',
                    title: 'Põhilogo (Täht + M/W)',
                    desc: 'Tähekujund ees · Nimekaart · Veebipäis',
                    widthClass: 'w-56',
                  },
                  {
                    id: 'stacked',
                    title: 'Vertikaalne (Täht + M/W)',
                    desc: 'Tähekujund üleval · Karp · Tahvel',
                    widthClass: 'w-40',
                  },
                  {
                    id: 'icon',
                    title: 'Tähekujund (Ikoon)',
                    desc: 'Open Hex M+W täht · Tempel · Favicon',
                    widthClass: 'w-20',
                  },
                ] as const
              ).map((ex) => (
                <div
                  key={ex.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col justify-between"
                >
                  <div
                    ref={(el) => {
                      starPureMwRefs.current[ex.id] = el;
                    }}
                    className="h-44 p-6 flex items-center justify-center transition-colors"
                    style={{ backgroundColor: starMwPalette.bg }}
                  >
                    <div className={ex.widthClass}>
                      <MillionGlowLogoSvg
                        concept="star-pure-mw"
                        variant={ex.id}
                        theme={starMwTheme}
                        glowAccent={glowAccent}
                        logoInk={starMwInk}
                        digitalGlow={digitalGlow}
                        idSuffix={`star-pure-mw-ex-${ex.id}`}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                  <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-950 dark:text-white">
                        {ex.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {ex.desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleDownloadStarPureMwLockup(ex.id, 'svg')}
                        className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        SVG
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadStarPureMwLockup(ex.id, 'png')}
                        className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer"
                      >
                        PNG
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Logo Examples: Staggered Animation Style (Group_6: GLO [★] ILLION) */}
          <div className="mt-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Animatsioonist tuttav astmeline paigutus · Group 6
                </p>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  Logonäidised animatsiooni stiilis (GLO ★ ILLION)
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <SurfaceThemeSwitch
                  value={animLogoTheme}
                  onChange={setAnimLogoTheme}
                  glowAccent={glowAccent}
                  inkTone={animLogoInk}
                  onChangeInkTone={setAnimLogoInk}
                />
                <button
                  type="button"
                  onClick={() => setConcept('animation-lockup')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    concept === 'animation-lockup'
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                      : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {concept === 'animation-lockup'
                    ? 'Aktiivne põhilaval'
                    : 'Ava põhilaval ja näidistel'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {(
                [
                  {
                    id: 'horizontal',
                    title: 'Põhilogo (GLO ★ ILLION)',
                    desc: 'Astmeline paigutus · Nimekaart · Veebipäis',
                    widthClass: 'w-56',
                  },
                  {
                    id: 'stacked',
                    title: 'Täislukustus + Awake The Night',
                    desc: 'Animatsiooni lõppkaader · Pakend · Tahvel',
                    widthClass: 'w-44',
                  },
                  {
                    id: 'wordmark',
                    title: 'Kompaktne märk (223×64)',
                    desc: 'Silt · Kleebis · Bänner',
                    widthClass: 'w-52',
                  },
                ] as const
              ).map((ex) => (
                <div
                  key={ex.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col justify-between"
                >
                  <div
                    ref={(el) => {
                      animationLogoRefs.current[ex.id] = el;
                    }}
                    className="h-44 p-6 flex items-center justify-center transition-colors"
                    style={{ backgroundColor: animLogoPalette.bg }}
                  >
                    <div className={ex.widthClass}>
                      <MillionGlowLogoSvg
                        concept="animation-lockup"
                        variant={ex.id}
                        theme={animLogoTheme}
                        glowAccent={glowAccent}
                        logoInk={animLogoInk}
                        digitalGlow={digitalGlow}
                        idSuffix={`anim-style-ex-${ex.id}`}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                  <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-950 dark:text-white">
                        {ex.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {ex.desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          handleDownloadAnimationLogoLockup(ex.id, 'svg')
                        }
                        className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        SVG
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleDownloadAnimationLogoLockup(ex.id, 'png')
                        }
                        className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer"
                      >
                        PNG
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 02: Brand Manifesto (Mission & Vision) */}
        <BrandManifestoSection
          concept={concept}
          onChangeConcept={setConcept}
          theme={theme}
          glowAccent={glowAccent}
          nightSurface={nightSurface}
          logoInk={logoInk}
          digitalGlow={digitalGlow}
        />

        {/* Section 03: Before vs After Comparison */}
        <section
          id="vordlus"
          className="py-12 border-t border-zinc-200 dark:border-zinc-800/80"
        >
          <div className="mb-8">
            <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              03 · Materjalist lähtuv parandus
            </p>
            <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white">
              Miks läksime kuusirbilt üle mineraaliterale
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Original Reference Board */}
            <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col">
              <div className="p-5 border-b border-zinc-200 dark:border-zinc-800">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Enne · Esialgne kontseptsioon
                </span>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Kuusirp, terrazzo ja peened nõeltipud
                </h3>
              </div>
              <div className="relative flex-1 min-h-[260px] bg-black">
                <ResilientImage
                  src="/assets/aistudio/ChatGPT_Image_27._mai_2026__23_00_17_d9532bc9.png"
                  alt="Million Glow esialgne brändikavand"
                  fallbackTitle="Esialgne kavand"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 space-y-1.5">
                <p>· Visuaal kujutas suurt lihvitud terrazzo-kivi, mitte 1–1,6 mm peeneteralist krohvi.</p>
                <p>· G-tähe kuusirbi nõeltipud ja 3D-kuma murdusid trükis ja väikesel sildil.</p>
                <p>· M ja G optiline joonepaksus ei klappinud ning puudus valge näidiskausta versioon.</p>
              </div>
            </div>

            {/* Modernized Vector Solution */}
            <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col">
              <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    Pärast · {activeConcept.code} ({activeGlowMeta.label})
                  </span>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {activeConcept.name} — 2026 tasapinnaline vektor + krohviterad
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleAnimationConcept}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      concept === 'animation-lockup'
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                        : 'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    GLO ★ ILLION
                  </button>
                  <SurfaceThemeSwitch
                    value={compareTheme}
                    onChange={setCompareTheme}
                    glowAccent={glowAccent}
                    inkTone={compareInk}
                    onChangeInkTone={setCompareInk}
                  />
                </div>
              </div>

              <div
                className="p-8 flex-1 flex flex-col items-center justify-between min-h-[260px] transition-colors"
                style={{ backgroundColor: comparePalette.bg }}
              >
                <span
                  className={`self-start text-[11px] font-mono-spec ${
                    compareTheme === 'night' ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {compareTheme === 'night'
                    ? `ÖÖREŽIIM · ${nightBgHex}`
                    : compareTheme === 'day'
                    ? `PÄEVAREŽIIM · #F4F4F0 / ${compareInkHex.toUpperCase()}`
                    : `MONOKROOM · #FFFFFF / ${compareInkHex.toUpperCase()}`}
                </span>
                <div className="w-52 my-6">
                  <MillionGlowLogoSvg
                    concept={concept}
                    variant="stacked"
                    theme={compareTheme}
                    glowAccent={glowAccent}
                    logoInk={compareInk}
                    digitalGlow={compareTheme === 'day' && digitalGlow}
                    idSuffix={`compare-${compareTheme}`}
                    className="w-full h-auto"
                  />
                </div>
                <span
                  className={`self-start text-xs ${
                    compareTheme === 'night' ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {compareTheme === 'night'
                    ? 'Öötaustal on kiri valge (#F4F4F0), M ja W kujutised aktsenttoonis ning ilma hägusa helenduskumata'
                    : compareTheme === 'day'
                    ? `Päeval on kogu logo puhtalt ${compareInk === 'midnight' ? 'öösinine (#101820)' : 'must (#050505)'} ilma värvita, keskne täht jääb negatiivruumiks`
                    : `Monokroomis on M, W ja kiri puhtalt ${compareInk === 'midnight' ? 'öösinised (#101820)' : 'mustad (#050505)'}`}
                </span>
              </div>

              <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-600 dark:text-zinc-400">
                <div>1. Kuusirp asendati 1–1,6 mm mineraaltera sõlmedega</div>
                <div>2. M ja G ühtlustatud (≥ 6,6 px, 0 px nõeltipud eemaldatud)</div>
                <div>3. Toetab kõiki 3 reaalset helendustooni (PSB, PYG, PBL)</div>
                <div>4. Puhas SVG/PNG eksport kaustadele ja tahvlitele</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: Real-world Material Applications */}
        <section
          id="rakendused"
          className="py-12 border-t border-zinc-200 dark:border-zinc-800/80"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                04 · Reaalne materjal ja keskkonnad
              </p>
              <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white">
                Näidistahvlitel, krohvikaustas ja veebis
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/75 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                role="group"
                aria-label="Vali logo näidistele"
              >
                {primaryConcepts.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setConcept(item.id)}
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
              <SurfaceThemeSwitch
                value={mockupsTheme}
                onChange={setMockupsTheme}
                glowAccent={glowAccent}
                inkTone={mockupsInk}
                onChangeInkTone={setMockupsInk}
              />
            </div>
          </div>

          <MockupShowcase
            concept={concept}
            theme={mockupsTheme}
            glowAccent={glowAccent}
            digitalGlow={digitalGlow}
            nightSurface={nightSurface}
            logoInk={mockupsInk}
          />
        </section>

        {/* Section 05: Material, Phosphor Color System & Typography */}
        <section
          id="varvisusteem"
          className="py-12 border-t border-zinc-200 dark:border-zinc-800/80"
        >
          <div className="mb-8">
            <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              05 · Reaalse krohvi baastoonid, helendusspektrid ja fondid
            </p>
            <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white">
              Mineraalsed neutraalid, fosforaktsendid ja tüpograafia
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {COLOR_TOKENS.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  className="text-left rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer group"
                >
                  <div
                    className="h-24 p-3 flex items-end justify-end"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-mono-spec opacity-0 group-hover:opacity-100 transition-opacity ${
                        swatch.darkText ? 'text-zinc-900' : 'text-white'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3 h-3" aria-hidden="true" />
                          Kopeeritud
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          Kopeeri
                        </>
                      )}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <div className="text-xs font-semibold text-zinc-950 dark:text-white">
                      {swatch.name}
                    </div>
                    <div className="mt-0.5 font-mono-spec text-xs text-zinc-600 dark:text-zinc-400">
                      {swatch.hex}
                    </div>
                    <div className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                      {swatch.role}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Typography & Font Reference Strip */}
          <div className="mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800/80">
            <div className="mb-5">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Tüpograafia ja kirjatüübid
              </p>
              <h3 className="mt-1 text-lg font-semibold text-zinc-950 dark:text-white">
                Brändistuudios ja logos kasutatavad fondid
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {FONT_SPECS.map((font) => (
                <div
                  key={font.name}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-zinc-950 dark:text-white">
                        {font.name}
                      </span>
                      <span className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                        {font.source}
                      </span>
                    </div>
                    <p
                      className={`mt-3 text-base text-zinc-900 dark:text-zinc-100 ${font.sampleClass}`}
                      style={theme !== 'night' ? { color: logoInkHex } : undefined}
                    >
                      {font.sample}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 border-t border-zinc-200 dark:border-zinc-800 pt-3">
                    {font.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
          </>
        )}
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800/80 py-8 mt-6 print:hidden">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <span>Million Glow Stuudio · Ametlik logode, visuaalide ja brändimaterjalide keskus</span>
          <span>60° geomeetriline vektor · Manrope, IBM Plex Mono &amp; Montserrat · SVG &amp; PNG</span>
        </div>
      </footer>
      <LogoComparisonModal />
    </div>
  );
}

export default function App() {
  const [publicCardConfig, setPublicCardConfig] = useState(() =>
    typeof window !== 'undefined'
      ? parsePublicCardFromSearch(window.location.search)
      : null
  );

  useEffect(() => {
    const syncFromUrl = () => {
      setPublicCardConfig(parsePublicCardFromSearch(window.location.search));
    };
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  if (publicCardConfig) {
    return <PublicGreetingCardView config={publicCardConfig} />;
  }

  return (
    <MillionGlowStoreProvider>
      <AppContent />
    </MillionGlowStoreProvider>
  );
}
