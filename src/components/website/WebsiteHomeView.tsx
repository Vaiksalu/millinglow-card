import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Moon,
  MoveHorizontal,
  Sun,
} from 'lucide-react';
import {
  DEFAULT_HERO_SLIDE_COPY,
  useMillionGlowStore,
} from '../../context/MillionGlowStore';
import {
  formatEur,
  getStatusActionLabel,
  getStatusDisplayText,
  ProductSpec,
  REAL_PHOTOS,
} from '../../data/storeCatalog';
import {
  ArchitecturalSceneId,
  PhotoluminescentSceneComposite,
} from '../PhotoluminescentSceneComposite';
import { ArchitecturalDayToNightVideo } from '../ArchitecturalDayToNightVideo';
import { PhotoluminescentExperimentSection } from './PhotoluminescentExperimentSection';
import {
  RhombusInlineSep,
  RhombusSectionDivider,
  RhombusSliderHandle,
} from './Brand60Elements';
import { useBrandTheme, ViewportTier } from './useBrandTheme';

interface HeroSlideSpec {
  id: string;
  label: string;
  category: string;
  detailNote: string;
  /** Same exact photographic plate on both sides so Päev ↔ Täispimedus aligns to 0.00 px */
  scene: ArchitecturalSceneId;
  dayBadge: string;
  nightBadge: string;
  captionDay: string;
  captionNight: string;
}

const HERO_SLIDES: HeroSlideSpec[] = [
  {
    id: 'villa',
    label: 'Modern Villa',
    category: 'Exterior Facade · Anthracite',
    detailNote:
      'The entire mineral facade charges in daylight and transforms into a 0 W starfield in complete darkness',
    scene: 'villa-day',
    dayBadge: 'Daylight',
    nightBadge: 'Full Darkness · 0 W',
    captionDay:
      'Contemporary Nordic architectural villa in daylight · matte natural mineral plaster',
    captionNight:
      'Contemporary Nordic architectural villa in full darkness · 1.0–1.6 mm photoluminescent mineral plaster',
  },
  {
    id: 'mirror-bath',
    label: 'Mirror & Light Memory',
    category: 'Bathroom · Backlight Off',
    detailNote:
      'When the mirror backlight is turned off, the surrounding plaster glows brightest where the light fell',
    scene: 'mirror-bath',
    dayBadge: 'Mirror Light On',
    nightBadge: 'Light Off · Light Memory',
    captionDay:
      'Spa bathroom with a backlit round mirror on a dark mineral plaster wall',
    captionNight:
      'Spa bathroom in darkness after switching off the mirror backlight — plaster around the mirror holds a brighter afterglow',
  },
  {
    id: 'facade-sconce',
    label: 'Facade Sconces',
    category: 'Facade Detail · Light Memory',
    detailNote:
      'Wall sconces charge the facade plaster — once switched off, soft light cones remain visible in complete darkness',
    scene: 'facade-sconce',
    dayBadge: 'Wall Sconces On',
    nightBadge: 'Lights Off · Light Cones',
    captionDay:
      'Nordic mineral-plaster facade with up-down architectural wall sconces',
    captionNight:
      'After switching off the wall sconces, the charged light cones continue glowing softly across the plaster',
  },
  {
    id: 'garden-wall',
    label: 'Garden Design',
    category: 'Landscape · Retaining Walls & Bench',
    detailNote:
      'Plastered retaining walls, planters, and bench niches outline garden geometry without underground cables',
    scene: 'garden-wall',
    dayBadge: 'Daylight',
    nightBadge: 'Full Darkness · 0 W',
    captionDay:
      'Nordic garden architecture with dark mineral-plaster retaining walls and a cedar bench niche',
    captionNight:
      'Nordic garden architecture in complete darkness · 0 W glowing mineral-plaster retaining walls and planters',
  },
  {
    id: 'facade',
    label: 'Facade · 3 m',
    category: 'Exterior Facade · 3 m Scale',
    detailNote:
      'True 1.0–1.6 mm glowsand crystal density observed from a 3-meter viewing distance',
    scene: 'facade-day',
    dayBadge: 'Daylight',
    nightBadge: 'Full Darkness · 3 m',
    captionDay:
      'Dark graphite mineral plaster in daylight · clean architectural facade surface',
    captionNight:
      'Dark graphite mineral plaster at 3 m viewing distance · realistic 1.0–1.6 mm crystal density in full darkness',
  },
  {
    id: 'white-living',
    label: 'White Living Room',
    category: 'Interior · White Quartz',
    detailNote:
      'Crisp white quartz plaster (Biały 2) by day, calm 0 W nocturnal shimmer once the lights go out',
    scene: 'white-living',
    dayBadge: 'Daylight',
    nightBadge: 'Full Darkness · 0 W',
    captionDay:
      'White quartz mineral plaster (Biały 2) in a living room · crisp Nordic daylight wall',
    captionNight:
      'White quartz mineral plaster (Biały 2) in a living room · quiet 0 W starfield in darkness',
  },
  {
    id: 'kitchen',
    label: 'Kitchen · LED Memory',
    category: 'Interior · Kitchen Backsplash',
    detailNote:
      'Under-cabinet LED lighting charges the upper plaster band — leaving a gentle night guide above the countertop',
    scene: 'kitchen',
    dayBadge: 'Task Light On',
    nightBadge: 'Light Off · LED Memory',
    captionDay:
      'Minimalist kitchen with a dark mineral mosaic plaster backsplash in daylight',
    captionNight:
      'Minimalist kitchen in full darkness — backsplash charged by under-cabinet LEDs glows brightest near the upper band',
  },
  {
    id: 'blue-spa',
    label: 'Blue Spa',
    category: 'Interior · Fjord Blue',
    detailNote:
      'Moisture-resistant slate-blue mineral stone for spas, bathrooms, and coastal walls',
    scene: 'blue-spa',
    dayBadge: 'Daylight',
    nightBadge: 'Full Darkness · 0 W',
    captionDay:
      'Slate-blue mineral plaster in a coastal spa villa · Nordic blue-grey stone finish',
    captionNight:
      'Slate-blue mineral plaster in a coastal spa villa · soft nocturnal afterglow in darkness',
  },
  {
    id: 'multicolor-hall',
    label: 'Multicolor Hall',
    category: 'Interior · Natural Stone Mix',
    detailNote:
      'Multi-tone natural stone for hallways and stairwells — effortless night orientation without switches',
    scene: 'multicolor-hall',
    dayBadge: 'Daylight',
    nightBadge: 'Full Darkness · 0 W',
    captionDay:
      'Multi-tone natural stone mosaic plaster in an entryway and stairwell · blended quartz aggregate',
    captionNight:
      'Multi-tone natural stone mosaic plaster in an entryway and stairwell · crisp 1.0–1.6 mm afterglow in full darkness',
  },
];

const HERO_SLIDE_DURATION_MS = 7000;

interface WebsiteHomeViewProps {
  viewport?: ViewportTier;
}

export const WebsiteHomeView: React.FC<WebsiteHomeViewProps> = ({
  viewport = 'desktop',
}) => {
  const {
    products,
    brandContent,
    navigateSite,
    openProductPage,
    addToCart,
    openProWithPrefill,
  } = useMillionGlowStore();

  const bt = useBrandTheme();
  const isMobile = viewport === 'mobile';
  const isTablet = viewport === 'tablet';
  const [paletteNight, setPaletteNight] = useState<boolean>(false);
  const [paletteDosage, setPaletteDosage] = useState<15 | 30>(15);
  const [proofDistance, setProofDistance] = useState<'10cm' | '30cm' | '1m'>('10cm');

  // Hero Banner Carousel + Interactive Day <-> Full Darkness Split Curtain
  const showHeroVideo = Boolean(brandContent.showHeroVideo);
  const [heroMode, setHeroMode] = useState<'banner' | 'video'>('banner');
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [videoPlaying, setVideoPlaying] = useState<boolean>(true);
  const [heroDosage, setHeroDosage] = useState<15 | 30>(15);
  // Opens showing 66% daylight architecture on the left + 34% full-darkness 0 W reveal on the right
  const [splitPct, setSplitPct] = useState<number>(66);
  const [isDraggingSplit, setIsDraggingSplit] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!showHeroVideo && heroMode === 'video') {
      setHeroMode('banner');
    }
  }, [showHeroVideo, heroMode]);

  const activeSlide = HERO_SLIDES[activeSlideIdx] ?? HERO_SLIDES[0];

  // Per-slide headline & subtitle editable live from Admin (falls back to contextual defaults)
  const slideCopy =
    brandContent.heroSlideCopy?.[activeSlide.id] ??
    DEFAULT_HERO_SLIDE_COPY[activeSlide.id];
  const displayHeadline =
    slideCopy?.headline?.trim() || brandContent.heroTitle;
  const displaySubtitle =
    slideCopy?.subtitle?.trim() || brandContent.heroSubtitle;

  // Smooth 60fps auto-advance timer (pauses automatically while dragging split handle)
  useEffect(() => {
    if (heroMode !== 'banner' || isDraggingSplit) {
      if (progressBarRef.current) {
        progressBarRef.current.style.width = '0%';
      }
      return;
    }
    let rafId = 0;
    let startTs = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTs;
      const ratio = Math.min(1, elapsed / HERO_SLIDE_DURATION_MS);
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${(ratio * 100).toFixed(1)}%`;
      }
      if (elapsed >= HERO_SLIDE_DURATION_MS) {
        startTs = now;
        if (progressBarRef.current) {
          progressBarRef.current.style.width = '0%';
        }
        setActiveSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [heroMode, isDraggingSplit, activeSlideIdx]);

  const goToSlide = (idx: number) => {
    setActiveSlideIdx((idx + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const updateSplitFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(0, Math.min(100, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingSplit(true);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingSplit) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDraggingSplit(false);
  };

  const featuredProducts = products.filter((p) => p.featured).slice(0, 3);

  const handleProductAction = (product: ProductSpec) => {
    const hasVariants = Boolean(product.variants && product.variants.length > 0);
    if (
      product.status === 'in-development' ||
      product.status === 'project-only'
    ) {
      openProWithPrefill({
        materialNote: product.name,
        projectHint: product.collection,
        source: 'Home',
      });
      return;
    }
    if (product.status === 'sold-out' || hasVariants) {
      openProductPage(product.slug);
      return;
    }
    addToCart(product);
  };

  const revealMode: 'day' | 'split' | 'dark' =
    splitPct >= 95 ? 'day' : splitPct <= 5 ? 'dark' : 'split';

  return (
    <div>
      {/* Band 1: Fixed-Proportion 1500×600 (5:2) Architectural Hero Banner — Responsive on Tablet & Mobile */}
      <section
        className="relative w-full overflow-hidden border-b"
        style={{ borderColor: bt.border, backgroundColor: '#04060A' }}
      >
        <div className="max-w-[1500px] mx-auto w-full min-[1501px]:border-x min-[1501px]:border-white/10">
          {showHeroVideo && heroMode === 'video' ? (
            <div
              className={`relative w-full overflow-hidden ${
                isMobile
                  ? 'min-h-[540px] aspect-[4/5] max-h-[640px]'
                  : 'min-h-[540px] aspect-[4/5] sm:aspect-[16/10] sm:min-h-[500px] lg:aspect-[5/2] lg:min-h-[480px] xl:min-h-0'
              }`}
            >
              <ArchitecturalDayToNightVideo
                initialScene={activeSlide.scene}
                dosageGramsPerKg={heroDosage}
                onDosageChange={setHeroDosage}
                embeddedInHero
                isPlayingExternal={videoPlaying}
                onPlayingChange={setVideoPlaying}
              />
              <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20">
                <button
                  type="button"
                  onClick={() => setHeroMode('banner')}
                  className="inline-flex items-center gap-2 px-3.5 min-h-[36px] rounded-md text-xs font-medium border border-white/25 bg-black/70 backdrop-blur-md text-[#F4F4F0] hover:bg-black/90 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Images className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to banner</span>
                </button>
              </div>
            </div>
          ) : (
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative w-full overflow-hidden touch-none cursor-ew-resize select-none flex flex-col justify-between ${
                isMobile
                  ? 'min-h-[540px] aspect-[4/5] max-h-[640px]'
                  : 'min-h-[540px] aspect-[4/5] sm:aspect-[16/10] sm:min-h-[500px] lg:aspect-[5/2] lg:min-h-[480px] xl:min-h-0'
              }`}
            >
              {/* Layer 1 (Right / Revealed): Authentic Full Darkness with pure 1.0–1.6 mm crystals (object-cover, never stretched) */}
              <div className="absolute inset-0 w-full h-full">
                <PhotoluminescentSceneComposite
                  key={`night-${activeSlide.id}`}
                  scene={activeSlide.scene}
                  dosageGramsPerKg={heroDosage}
                  nightMode={true}
                  alt={activeSlide.captionNight}
                />
              </div>

              {/* Layer 2 (Left / Clipped): Crystal-Clear Daylight / Lit Architectural Photo (object-cover, never stretched) */}
              <div
                className={`absolute inset-0 w-full h-full ${
                  isDraggingSplit
                    ? ''
                    : 'transition-[clip-path] duration-500 ease-out'
                }`}
                style={{
                  clipPath: `inset(0 ${(100 - splitPct).toFixed(2)}% 0 0)`,
                }}
              >
                <PhotoluminescentSceneComposite
                  key={`day-${activeSlide.id}`}
                  scene={activeSlide.scene}
                  dosageGramsPerKg={heroDosage}
                  nightMode={false}
                  alt={activeSlide.captionDay}
                />
              </div>

              {/* Subtle Edge Scrims for Crisp Text Readability (keeps upper-center & right architecture clear) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[5]"
                style={{
                  background:
                    'linear-gradient(to top, rgba(4,6,10,0.90) 0%, rgba(4,6,10,0.56) 38%, rgba(4,6,10,0.12) 66%, rgba(4,6,10,0.46) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[5]"
                style={{
                  background:
                    'linear-gradient(to right, rgba(4,6,10,0.68) 0%, rgba(4,6,10,0.28) 44%, rgba(4,6,10,0) 76%)',
                }}
              />

              {/* Vertical Split Curtain Divider + Signature 60° Rhombus Handle */}
              {splitPct > 1 && splitPct < 99 && (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 bottom-0 z-10 w-[1.5px] ${
                    isDraggingSplit
                      ? ''
                      : 'transition-[left] duration-500 ease-out'
                  }`}
                  style={{
                    left: `${splitPct.toFixed(2)}%`,
                    background: `linear-gradient(to bottom, rgba(244,244,240,0.45), ${bt.nightAccent}, rgba(244,244,240,0.45))`,
                  }}
                >
                  <div
                    className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                      isMobile ? 'top-[32%]' : 'top-[32%] sm:top-[34%] lg:top-[35%]'
                    }`}
                  >
                    <RhombusSliderHandle
                      accentColor={bt.nightAccent}
                      variant="rhombus"
                      size={isMobile ? 'sm' : 'md'}
                    />
                  </div>
                </div>
              )}

              {/* Top-Right Compact Icon Toggle ON Banner: Day (Sun) | Compare (Split) | Night (Moon) */}
              <div
                onPointerDown={(e) => e.stopPropagation()}
                className={`relative z-20 max-w-[1200px] w-full mx-auto cursor-default flex items-center justify-end gap-2 ${
                  isMobile ? 'px-3.5 pt-3.5' : 'px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5'
                }`}
              >
                <div
                  className="inline-flex items-center rounded-lg border border-white/20 bg-black/60 backdrop-blur-md p-0.5"
                  role="group"
                  aria-label="Daylight and darkness view"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setHeroMode('banner');
                      setSplitPct(100);
                    }}
                    aria-label="Daylight"
                    title="Daylight"
                    aria-pressed={revealMode === 'day'}
                    className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-8 rounded-md transition-colors cursor-pointer"
                    style={
                      revealMode === 'day'
                        ? { backgroundColor: '#F4F4F0', color: '#050505' }
                        : { color: '#CBD5E1' }
                    }
                  >
                    <Sun className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHeroMode('banner');
                      setSplitPct(62);
                    }}
                    aria-label="Compare day and night"
                    title="Compare (drag the slider)"
                    aria-pressed={revealMode === 'split'}
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 h-8 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    style={
                      revealMode === 'split'
                        ? { backgroundColor: bt.nightAccent, color: '#050505' }
                        : { color: '#CBD5E1' }
                    }
                  >
                    <MoveHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">Compare</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHeroMode('banner');
                      setSplitPct(0);
                    }}
                    aria-label="Night / full darkness (0 W)"
                    title="Night / full darkness (0 W)"
                    aria-pressed={revealMode === 'dark'}
                    className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-8 rounded-md transition-colors cursor-pointer"
                    style={
                      revealMode === 'dark'
                        ? { backgroundColor: bt.nightAccent, color: '#050505' }
                        : { color: '#CBD5E1' }
                    }
                  >
                    <Moon className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {showHeroVideo && (
                  <button
                    type="button"
                    onClick={() => {
                      setHeroMode(heroMode === 'video' ? 'banner' : 'video');
                      setVideoPlaying(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 min-h-[34px] sm:min-h-[36px] rounded-lg text-xs font-medium border border-white/20 bg-black/60 backdrop-blur-md hover:bg-black/80 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    style={{ color: bt.nightAccent }}
                  >
                    <Film className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Video</span>
                  </button>
                )}
              </div>

              {/* Bottom Content ON Banner: Headline, Subtitle, CTAs & Slide Switcher Rail */}
              <div
                className={`relative z-20 max-w-[1200px] w-full mx-auto pointer-events-none ${
                  isMobile
                    ? 'px-3.5 pb-4 pt-20'
                    : 'px-4 sm:px-6 lg:px-8 pb-4 sm:pb-5 pt-16 sm:pt-20 lg:pt-14'
                }`}
              >
                <div className="max-w-3xl">
                  <p
                    className="font-mono-spec text-[10px] sm:text-[11px] tracking-[0.14em] flex flex-wrap items-center gap-1.5 sm:gap-2"
                    style={{ color: bt.nightAccent }}
                  >
                    <span>Natural Stone</span>
                    <RhombusInlineSep color={bt.nightAccent} size="xs" />
                    <span>1.0–1.6 mm</span>
                    <RhombusInlineSep color={bt.nightAccent} size="xs" />
                    <span>{heroDosage} g/kg</span>
                    <RhombusInlineSep color={bt.nightAccent} size="xs" />
                    <span>0 W Power</span>
                  </p>

                  <h1
                    className={`mt-2.5 font-semibold tracking-[-0.02em] leading-[1.12] text-[#F4F4F0] text-balance ${
                      isMobile
                        ? 'text-[24px]'
                        : 'text-[24px] sm:text-[32px] lg:text-[38px] xl:text-[42px]'
                    }`}
                  >
                    {displayHeadline}
                  </h1>

                  <p
                    className={`mt-2 sm:mt-2.5 leading-[1.48] max-w-xl text-[#E2E8F0] ${
                      isMobile ? 'text-[13px]' : 'text-[13px] sm:text-[15px] lg:text-base'
                    }`}
                  >
                    {displaySubtitle}
                  </p>

                  <div
                    onPointerDown={(e) => e.stopPropagation()}
                    className={`pointer-events-auto cursor-default mt-3.5 sm:mt-4 gap-2.5 ${
                      isMobile
                        ? 'grid grid-cols-2'
                        : 'grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        openProductPage('naidiskomplekt-mosaiikviimistlus')
                      }
                      className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 min-h-[40px] sm:min-h-[42px] rounded-md font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0 ${
                        isMobile ? 'text-xs' : 'text-xs sm:text-sm'
                      }`}
                      style={{
                        backgroundColor: bt.nightAccent,
                        color: '#050505',
                      }}
                    >
                      <span>Order Sample Kit</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateSite('shop')}
                      className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 min-h-[40px] sm:min-h-[42px] rounded-md font-medium border border-white/35 bg-black/45 backdrop-blur-sm text-[#F4F4F0] hover:bg-black/70 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isMobile ? 'text-xs' : 'text-xs sm:text-sm'
                      }`}
                    >
                      <span>Explore Collection</span>
                    </button>
                  </div>
                </div>

                {/* Architectural Scene Switcher Rail along the bottom of the banner */}
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  className="pointer-events-auto cursor-default mt-4 sm:mt-5 pt-2.5 sm:pt-3 border-t border-white/15 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                    {HERO_SLIDES.map((slide, idx) => {
                      const isActive = idx === activeSlideIdx;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => goToSlide(idx)}
                          className="relative px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-md text-[11px] sm:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 overflow-hidden"
                          style={
                            isActive
                              ? {
                                  backgroundColor: 'rgba(255,255,255,0.16)',
                                  color: '#F4F4F0',
                                }
                              : { color: '#CBD5E1' }
                          }
                        >
                          <span>{slide.label}</span>
                          {isActive && (
                            <span
                              ref={progressBarRef}
                              aria-hidden="true"
                              className="absolute left-0 bottom-0 h-[2px]"
                              style={{
                                backgroundColor: bt.nightAccent,
                                width: '0%',
                              }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => goToSlide(activeSlideIdx - 1)}
                      aria-label="Previous scene"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-white/25 bg-black/45 text-[#F4F4F0] hover:bg-black/75 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToSlide(activeSlideIdx + 1)}
                      aria-label="Next scene"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-white/25 bg-black/45 text-[#F4F4F0] hover:bg-black/75 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Accessible keyboard slider for Day <-> Full Darkness */}
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(splitPct)}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Drag daylight and full darkness comparison"
                className="sr-only"
              />
            </div>
          )}
        </div>
      </section>

      {/* Band 1.5: Base Stone Color Diversity (Not Only Black — White, Blue, Multicolor & Dark) */}
      <section className={isMobile ? 'py-12' : 'py-14 sm:py-18'}>
        <div className={`max-w-[1200px] mx-auto ${isMobile ? 'px-4' : 'px-5 sm:px-8'} space-y-7`}>
          <RhombusSectionDivider
            lineColor={bt.border}
            accentColor={bt.isNight ? bt.accent : bt.text}
            className="pb-2"
          />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div
                className="font-brand-tag text-[10.5px] tracking-[0.18em] flex flex-wrap items-center gap-2"
                style={{ color: bt.accent }}
              >
                <span>Mineral Base Palette</span>
                <RhombusInlineSep color={bt.accent} size="xs" />
                <span>Beyond Black</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.015em] leading-[1.2]">
                White, blue, multicolor, or dark — choose the stone base for your space
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: bt.muted }}>
                Photoluminescent 1.0–1.6 mm crystals blend seamlessly into any natural stone tone:
                from crisp white quartz and Nordic slate blue to warm multicolor granite mosaic and
                deep architectural anthracite.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div
                className="inline-flex rounded-md border p-0.5"
                style={{ borderColor: bt.borderStrong, backgroundColor: bt.surface }}
              >
                <button
                  type="button"
                  onClick={() => setPaletteNight(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors"
                  style={
                    !paletteNight
                      ? { backgroundColor: bt.ctaBg, color: bt.ctaText }
                      : { color: bt.muted }
                  }
                >
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Daylight</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaletteNight(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors"
                  style={
                    paletteNight
                      ? { backgroundColor: bt.ctaBg, color: bt.ctaText }
                      : { color: bt.muted }
                  }
                >
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Darkness (0 W)</span>
                </button>
              </div>
              <div
                className="inline-flex rounded-md border p-0.5"
                style={{ borderColor: bt.borderStrong, backgroundColor: bt.surface }}
              >
                {([15, 30] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setPaletteDosage(g)}
                    className="px-2.5 py-1.5 rounded font-mono-spec text-[11px] font-semibold cursor-pointer"
                    style={
                      paletteDosage === g
                        ? { backgroundColor: bt.ctaBg, color: bt.ctaText }
                        : { color: bt.muted }
                    }
                  >
                    {g === 15 ? '15 g/kg' : '30 g/kg MAX'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`grid gap-5 ${
              isMobile
                ? 'grid-cols-1'
                : isTablet
                ? 'grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {[
              {
                scene: 'white-living' as const,
                swatch: '#ECEAE3',
                code: 'Biały · White Quartz',
                room: 'Living Room & Bedroom',
                desc: 'Bright alabaster-white mineral surface by day; subtle, restful starlight in total darkness.',
              },
              {
                scene: 'blue-spa' as const,
                swatch: '#2C516C',
                code: 'Fjord · Slate Blue',
                room: 'Spa, Bathroom & Coastal Villa',
                desc: 'Deep Nordic slate-blue stone that pairs effortlessly with water, limestone, and natural timber.',
              },
              {
                scene: 'multicolor-hall' as const,
                swatch: 'linear-gradient(135deg, #D9CBB9 0%, #8E7866 50%, #2D2E30 100%)',
                code: 'Mix · Natural Stone Blend',
                room: 'Dining, Fireplace & Entryway',
                desc: 'Balanced aggregate of sand, white quartz, grey, and dark granite — a timeless multicolor mosaic plaster.',
              },
              {
                scene: 'kitchen' as const,
                swatch: '#1F2328',
                code: 'Czarny 0 · Deep Anthracite',
                room: 'Kitchen, Facade & Plinth',
                desc: 'Maximum day-to-night contrast for minimalist kitchen backsplashes and contemporary villa facades.',
              },
            ].map((item) => (
              <div
                key={item.scene}
                className="rounded-xl border overflow-hidden flex flex-col justify-between transition-colors"
                style={{ borderColor: bt.border, backgroundColor: bt.surface }}
              >
                <div>
                  <div className="relative aspect-[16/10] bg-black overflow-hidden">
                    <PhotoluminescentSceneComposite
                      scene={item.scene}
                      dosageGramsPerKg={paletteDosage}
                      nightMode={paletteNight}
                      alt={`${item.code} — ${item.room}`}
                    />
                    <div className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 font-mono-spec text-[10px] text-[#F4F4F0]">
                      {paletteNight ? `Night · ${paletteDosage} g/kg` : 'Daylight'}
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ background: item.swatch }}
                        aria-hidden="true"
                      />
                      <span
                        className="font-brand-tag text-[10px] tracking-[0.14em]"
                        style={{ color: bt.accent }}
                      >
                        {item.code}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold">{item.room}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: bt.muted }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <button
                    type="button"
                    onClick={() => navigateSite('lab')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer hover:underline"
                    style={{ color: bt.accent }}
                  >
                    <span>Test this finish in Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Interactive Photoluminescent Surface Experiment */}
      <PhotoluminescentExperimentSection viewport={viewport} />

      {/* Band 3: Featured Products & Sample Kits */}
      <section
        className="border-t transition-colors"
        style={{
          backgroundColor: bt.bandObsidian,
          borderColor: bt.border,
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p
                className="font-brand-tag text-[10.5px] tracking-[0.2em]"
                style={{ color: bt.subtle }}
              >
                Collection
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.015em] leading-[1.2]">
                Materials &amp; Sample Kits
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateSite('shop')}
              className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline cursor-pointer self-start sm:self-auto"
              style={{ color: bt.accent }}
            >
              <span>View all products</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            className={`grid gap-6 ${
              isMobile
                ? 'grid-cols-1'
                : isTablet
                ? 'grid-cols-2'
                : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {featuredProducts.map((product) => {
              const displayImage = bt.isNight
                ? product.nightImage
                : product.dayImage;
              const rotate = bt.isNight && product.nightImageRotate180;
              return (
                <article
                  key={product.id}
                  className="rounded-xl border overflow-hidden flex flex-col justify-between transition-colors"
                  style={{
                    backgroundColor: bt.surface,
                    borderColor: bt.border,
                  }}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => openProductPage(product.slug)}
                      className="block w-full aspect-[4/3] overflow-hidden bg-black cursor-pointer"
                    >
                      <img
                        src={displayImage}
                        alt={
                          bt.isNight ? product.nightImageAlt : product.dayImageAlt
                        }
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03] ${
                          rotate ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div className="p-5">
                      <div
                        className="text-[11px] flex items-center gap-2"
                        style={{ color: bt.subtle }}
                      >
                        <span className="font-brand-tag text-[10px] tracking-[0.14em]">
                          {product.collection}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-spec text-[11px]">
                          {getStatusDisplayText(product.status, product.stock)}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-semibold leading-snug">
                        <button
                          type="button"
                          onClick={() => openProductPage(product.slug)}
                          className="text-left hover:underline cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <p
                        className="mt-2 text-xs leading-relaxed"
                        style={{ color: bt.muted }}
                      >
                        {product.summary}
                      </p>
                    </div>
                  </div>

                  <div
                    className="px-5 py-4 border-t flex items-center justify-between gap-3"
                    style={{ borderColor: bt.border }}
                  >
                    <div className="font-mono-spec text-sm font-semibold tabular-nums">
                      {product.priceEur !== null
                        ? formatEur(product.priceEur)
                        : 'Project quote'}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleProductAction(product)}
                      className="px-3.5 min-h-[40px] rounded-md text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap"
                      style={{
                        backgroundColor: bt.ctaBg,
                        color: bt.ctaText,
                      }}
                    >
                      {getStatusActionLabel(
                        product.status,
                        Boolean(product.variants && product.variants.length > 0)
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4: Real Daylight vs Darkness Proof + Lab & Pro CTAs */}
      <section
        className="border-t transition-colors"
        style={{
          backgroundColor: bt.bandMidnight,
          borderColor: bt.border,
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div
            className={`grid gap-10 items-center ${
              isMobile || isTablet ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
            }`}
          >
            <div className={isMobile || isTablet ? '' : 'lg:col-span-5 space-y-4'}>
              <p
                className="font-brand-tag text-[10.5px] tracking-[0.2em]"
                style={{ color: bt.subtle }}
              >
                Verified Physical Sample
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.015em] leading-[1.2]">
                Calm stone by day. Starlight after dark.
              </h2>
              <p
                className="text-sm sm:text-[15px] leading-relaxed"
                style={{ color: bt.muted }}
              >
                Test the exact mineral surface interactively in our Experience Lab or request a technical specification for facades, plinths, and architectural accents.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateSite('lab')}
                  className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-md text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: bt.ctaBg,
                    color: bt.ctaText,
                  }}
                >
                  <span>Open Experience Lab</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateSite('pro')}
                  className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-md text-xs font-medium border cursor-pointer transition-colors"
                  style={{
                    borderColor: bt.borderStrong,
                    color: bt.text,
                  }}
                >
                  <span>For Professionals</span>
                </button>
              </div>
            </div>

            <div
              className={`${
                isMobile || isTablet ? '' : 'lg:col-span-7'
              } grid grid-cols-1 sm:grid-cols-2 gap-4`}
            >
              <figure
                className="rounded-xl border overflow-hidden flex flex-col justify-between"
                style={{
                  borderColor: bt.border,
                  backgroundColor: bt.surfaceOnMidnight,
                }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={REAL_PHOTOS.macro10cmDay}
                    alt="Real macro photograph at 10 cm in daylight: 1.0–1.6 mm dark mineral plaster with natural off-white crystal grains"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 font-mono-spec text-[10px] text-[#F4F4F0]">
                    Real photo · 10 cm · Day
                  </div>
                </div>
                <figcaption
                  className="px-4 py-2.5 text-xs font-mono-spec"
                  style={{ color: bt.muted }}
                >
                  Daylight · 15 g/kg (5g+5g+5g) off-white 1.0–1.6 mm crystals
                </figcaption>
              </figure>

              <figure
                className="rounded-xl border overflow-hidden flex flex-col justify-between"
                style={{
                  borderColor: bt.border,
                  backgroundColor: bt.surfaceOnMidnight,
                }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={
                      proofDistance === '10cm'
                        ? REAL_PHOTOS.macro10cmNight
                        : proofDistance === '30cm'
                        ? REAL_PHOTOS.distance30cmNight
                        : REAL_PHOTOS.distance1mNight
                    }
                    alt={`Real photograph at ${proofDistance} in complete darkness: 15 g/kg (5 g PYG + 5 g PSB + 5 g PBL) glowing mineral crystals`}
                    referrerPolicy="no-referrer"
                    className={
                      proofDistance === '10cm'
                        ? 'w-full h-full object-cover'
                        : proofDistance === '30cm'
                        ? 'w-full h-full object-cover object-[50%_49%] scale-[1.52]'
                        : 'w-full h-full object-cover object-[51%_48%] scale-[3.18]'
                    }
                  />
                  <div className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 font-mono-spec text-[10px] text-[#F4F4F0]">
                    Real photo · {proofDistance === '1m' ? '1 m' : proofDistance === '30cm' ? '30 cm' : '10 cm'} · 5g+5g+5g
                  </div>
                  <div
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center rounded-md border border-white/25 bg-black/80 backdrop-blur-sm p-0.5"
                    role="group"
                    aria-label="Real dark-room viewing distance"
                  >
                    {(
                      [
                        { id: '10cm', label: '10 cm' },
                        { id: '30cm', label: '30 cm' },
                        { id: '1m', label: '1 m' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setProofDistance(opt.id)}
                        className="px-2 py-1 rounded font-mono-spec text-[10px] font-semibold cursor-pointer transition-colors"
                        style={
                          proofDistance === opt.id
                            ? { backgroundColor: bt.nightAccent, color: '#050505' }
                            : { color: '#D6DDE6' }
                        }
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <figcaption
                  className="px-4 py-2.5 text-xs font-mono-spec"
                  style={{ color: bt.muted }}
                >
                  {proofDistance === '10cm'
                    ? '10 cm macro · 15 g/kg (5g+5g+5g) sharp faceted crystals'
                    : proofDistance === '30cm'
                    ? '30 cm close-up · 15 g/kg (5g+5g+5g) dense starfield rhythm'
                    : '1 m room view · 15 g/kg (5g+5g+5g) fine starlight pinpoints'}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Band 6: Public Spaces, Playgrounds & Blackout Resilience Editorial Preview */}
      <section className={isMobile ? 'py-12' : 'py-16 sm:py-20'}>
        <div className={`max-w-[1200px] mx-auto ${isMobile ? 'px-4' : 'px-5 sm:px-8'} space-y-8`}>
          <RhombusSectionDivider
            lineColor={bt.border}
            accentColor={bt.isNight ? bt.accent : bt.text}
          />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div
                className="font-brand-tag text-[10.5px] tracking-[0.18em] flex flex-wrap items-center gap-2"
                style={{ color: bt.accent }}
              >
                <span>Blog &amp; News</span>
                <RhombusInlineSep color={bt.accent} size="xs" />
                <span>Urban Space</span>
                <RhombusInlineSep color={bt.accent} size="xs" />
                <span>Playgrounds</span>
                <RhombusInlineSep color={bt.accent} size="xs" />
                <span>Blackout Resilience</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.015em] leading-[1.2]">
                Where 0 W mineral plaster creates real-world value
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateSite('blog')}
              className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-md border text-xs font-semibold cursor-pointer transition-colors"
              style={{ borderColor: bt.borderStrong, color: bt.text }}
            >
              <span>Read Blog &amp; News</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div
            className={`grid gap-5 ${
              isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {[
              {
                scene: 'shelter' as const,
                dosage: 30,
                tag: 'News · Blackout Resilience (Lessons from Ukraine)',
                title: 'Zero-power guidance for shelters and urban blackouts',
                desc: 'How passive 0 W mineral plaster marks shelter entrances and stairwells during grid outages without aerial light glow.',
              },
              {
                scene: 'playground' as const,
                dosage: 15,
                tag: 'Playgrounds · 0 W Safety',
                title: 'Safer play spaces on dark Nordic winter evenings',
                desc: 'Curved mineral-plaster play walls help children and parents navigate dusk safely without glaring floodlights.',
              },
              {
                scene: 'urban' as const,
                dosage: 15,
                tag: 'Urban Space · Public Realm',
                title: 'Pedestrian zones and retaining walls without light pollution',
                desc: 'Passive nocturnal wayfinding in parks, underpasses, and transit stops — €0 annual electricity cost.',
              },
            ].map((card) => (
              <button
                key={card.scene}
                type="button"
                onClick={() => navigateSite('blog')}
                className="text-left group rounded-xl border overflow-hidden flex flex-col cursor-pointer transition-colors"
                style={{ borderColor: bt.border, backgroundColor: bt.surface }}
              >
                <div className="relative aspect-[16/9] bg-black overflow-hidden">
                  <PhotoluminescentSceneComposite
                    scene={card.scene}
                    dosageGramsPerKg={card.dosage}
                    nightMode={bt.isNight}
                    alt={card.title}
                  />
                  <div className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 font-mono-spec text-[10px] text-[#F4F4F0]">
                    {card.dosage} g/kg · 0 W
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div
                      className="font-brand-tag text-[10px] tracking-[0.14em]"
                      style={{ color: bt.accent }}
                    >
                      {card.tag}
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold leading-snug group-hover:underline">
                      {card.title}
                    </h3>
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: bt.muted }}
                    >
                      {card.desc}
                    </p>
                  </div>
                  <div
                    className="pt-2 inline-flex items-center gap-1.5 text-xs font-semibold"
                    style={{ color: bt.accent }}
                  >
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
