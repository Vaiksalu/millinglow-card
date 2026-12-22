import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Clock,
  Moon,
  ShieldAlert,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useMillionGlowStore } from '../../context/MillionGlowStore';
import {
  ArchitecturalSceneId,
  PhotoluminescentSceneComposite,
} from '../PhotoluminescentSceneComposite';
import {
  RhombusBulletIcon,
  RhombusInlineSep,
  RhombusSectionDivider,
  RhombusSliderHandle,
} from './Brand60Elements';
import { useBrandTheme, ViewportTier } from './useBrandTheme';

interface WebsiteBlogViewProps {
  viewport?: ViewportTier;
}

type BlogArticleId = 'ukraine-resilience' | 'playground-safety' | 'urban-wayfinding';

interface BlogArticle {
  id: BlogArticleId;
  category: string;
  date: string;
  readTime: string;
  title: string;
  subtitle: string;
  scene: ArchitecturalSceneId;
  defaultDosage: 15 | 30;
  sceneCaption: string;
  leadQuote: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  specs: {
    label: string;
    value: string;
  }[];
}

const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'ukraine-resilience',
    category: 'Blackout Resilience & Society · Analysis',
    date: 'December 2026',
    readTime: '5 min read',
    title:
      'Zero-power light during blackouts and crises: lessons from Ukraine for shelters and urban safety',
    subtitle:
      'Repeated strikes on power infrastructure have exposed how vulnerable cities, apartment stairwells, and shelter entrances become when electricity fails for hours or days. How can 0 W photoluminescent mineral plaster create a silent, maintenance-free, blackout-safe orientation layer?',
    scene: 'shelter',
    defaultDosage: 30,
    sceneCaption:
      'Shelter and residential stairwell entrance during a power outage · 1.0–1.6 mm mineral plaster with zero cables or batteries',
    leadQuote:
      'During a blackout, a city must not radiate light into the sky — yet a resident searching for a shelter entrance or descending a dark stairwell needs immediate, unmistakable guidance at 1–10 meters.',
    sections: [
      {
        heading: '1. Lessons from Ukraine: when the grid and backup batteries run out',
        paragraphs: [
          'Across Ukrainian cities — from Kyiv to Kharkiv and Odesa — systematic attacks on energy infrastructure have turned hours-long and even multi-day power outages into daily reality. Conventional battery-powered emergency fixtures typically deplete within 1–3 hours, turning even familiar apartment stairwells and basement shelter doors into hazards for seniors, children, and people with limited mobility.',
          'At the same time, crisis conditions demand strict blackout discipline: bright streetlamps, generator-fed floodlights, or illuminated signage cast skyglow visible from kilometers away and from the air. Cities need a guidance layer that works completely passively and only at close range.',
        ],
      },
      {
        heading: '2. How 0 W photoluminescent mineral plaster performs in a blackout',
        paragraphs: [
          'Million Glow mineral plaster binds natural 1.0–1.6 mm dark stone aggregate with strontium aluminate crystal grains (15 g/kg or 1.5% standard ratio; up to 30 g/kg MAX or 3.0% for crisis and evacuation surfaces). The crystals absorb energy from daylight, standard interior lighting, or even a brief sweep of a flashlight.',
          'The instant power fails, the wall continues emitting a calm afterglow — with no switches, batteries, wiring, or points of failure. Because it is a fine 1 mm crystal starfield rather than a lamp, the surface remains clearly legible to the human eye at 1–15 meters without casting distant skyglow or light pollution.',
        ],
      },
      {
        heading: '3. Four practical applications for civil resilience',
        paragraphs: [
          'Unlike adhesive glow tapes that peel in damp basements or outdoors, mineral plaster is a weatherproof, moisture-resistant, non-combustible, wear-resistant part of the building envelope with a multi-decade lifespan.',
        ],
        bullets: [
          'Shelter and basement entrances: door frames and guide bands finished in 30 g/kg MAX mineral plaster remain instantly recognizable during sirens and complete grid outages.',
          'Residential stairwells and evacuation routes: plastered orientation bands on landings, behind handrails, and around exterior doors allow residents to descend calmly without flashlights.',
          'Hospitals, schools, and rescue access points: mark exterior steps, ramps, and emergency entrances so medical and rescue teams can operate even if backup generators fail.',
          'Peacetime dual-use value: the same material never sits idle — in everyday life it delivers energy-free, serene nocturnal architecture for public plazas, playgrounds, and entryways.',
        ],
      },
      {
        heading: '4. Practical guidance for municipalities and building associations',
        paragraphs: [
          'Modern civil-defense planning across Europe pairs everyday architectural quality with crisis readiness. Finishing residential stairwells, entrance plinths, or public shelter approaches with 15–30 g/kg mineral plaster during routine renovation gives a building a permanent 0 W safety layer that never needs battery replacement or an electricity bill.',
        ],
      },
    ],
    specs: [
      { label: 'Power draw', value: '0 W (100% passive)' },
      { label: 'Recommended shelter ratio', value: '30 g/kg MAX (3.0%)' },
      { label: 'Blackout legibility', value: '1–15 m (zero skyglow)' },
      { label: 'Charging source', value: 'Daylight, room light, or flashlight' },
    ],
  },
  {
    id: 'playground-safety',
    category: 'Playgrounds · Safety & Wonder',
    date: 'December 2026',
    readTime: '3 min read',
    title:
      'Playgrounds on dark Nordic winter evenings: safety and discovery without floodlights',
    subtitle:
      'Across Northern Europe, autumn and winter dusk arrives by 4 PM. How does 1.0–1.6 mm photoluminescent mineral plaster make playground borders and play walls safer and more inspiring?',
    scene: 'playground',
    defaultDosage: 15,
    sceneCaption:
      'Nordic children’s playground at dusk · curved 15 g/kg dark mineral-plaster play wall',
    leadQuote:
      'Children do not need stadium floodlights on an evening playground — just a clearly defined boundary and a stone wall that softly echoes the night sky.',
    sections: [
      {
        heading: '1. Clear boundaries and safe movement at dusk',
        paragraphs: [
          'In autumn and winter, children frequently play outdoors after sunset. Harsh overhead street lighting casts sharp shadows behind play structures and glares into eyes. Photoluminescent mineral plaster on retaining walls, seating edges, and curved perimeter walls traces playground geometry evenly without a single underground electrical cable.',
        ],
      },
      {
        heading: '2. Sensory curiosity and natural calm',
        paragraphs: [
          'Charged purely by daylight and resembling fine stardust (15 g/kg standard ratio), the mineral finish sparks genuine curiosity about light and nature — while its gentle 0 W afterglow respects neighboring apartment windows and local nocturnal wildlife.',
        ],
        bullets: [
          'Zero underground electrical cabling or vandalism-prone light fixtures.',
          'Weather- and frost-resistant mineral surface built for harsh northern climates.',
          'Ideal for schoolyards, kindergarten entrances, and residential courtyards.',
        ],
      },
    ],
    specs: [
      { label: 'Recommended ratio', value: '15 g/kg Standard (1.5%)' },
      { label: 'Energy & maintenance', value: '€0 / year' },
      { label: 'Grain size', value: '1.0–1.6 mm fine mineral aggregate' },
      { label: 'Light pollution', value: 'None (Dark-Sky friendly)' },
    ],
  },
  {
    id: 'urban-wayfinding',
    category: 'Urban Space · Sustainable Architecture',
    date: 'November 2026',
    readTime: '4 min read',
    title:
      '0 W urban realm: how dark mineral plaster guides pedestrians without light pollution',
    subtitle:
      'Retaining walls, cycling underpasses, park benches, and transit shelters can serve as quiet nocturnal landmarks — saving both electricity and the night sky.',
    scene: 'urban',
    defaultDosage: 15,
    sceneCaption:
      'Urban pedestrian corridor and retaining wall at dusk · 15 g/kg standard 1.0–1.6 mm plaster',
    leadQuote:
      'Great urban design is not maximum-wattage lamps every few meters, but intelligent surfaces that give pedestrians confidence even when streetlights are dimmed.',
    sections: [
      {
        heading: '1. When cities dim streetlights overnight',
        paragraphs: [
          'A growing number of European municipalities dim street lighting between midnight and dawn to reduce energy bills and protect urban ecosystems. During those quiet hours, retaining walls, staircases, and pedestrian corridors finished with 15 g/kg Million Glow mineral plaster provide dependable passive orientation.',
        ],
      },
      {
        heading: '2. Architectural dignity by day, clear rhythm by night',
        paragraphs: [
          'In daylight, the surface reads as a composed, deep anthracite mineral plaster that harmonizes with granite, timber, and architectural concrete. After dusk, thousands of crisp 1 mm crystal pinpoints awaken, elevating both perceived safety and public-realm beauty.',
        ],
        bullets: [
          'Cycle-path retaining walls, bridge abutments, and pedestrian underpass portals.',
          'Transit shelter back walls and bicycle-parking enclosures.',
          'Waterfront promenades, park seating walls, and cultural district facades.',
        ],
      },
    ],
    specs: [
      { label: 'Recommended ratio', value: '15 g/kg (up to 30 g/kg on edges)' },
      { label: 'Viewing distance', value: 'Optimal 1–15 m' },
      { label: 'Daytime appearance', value: 'Deep anthracite mineral plaster' },
      { label: 'Maintenance', value: 'Standard facade washing, 0 W' },
    ],
  },
];

export const WebsiteBlogView: React.FC<WebsiteBlogViewProps> = ({
  viewport = 'desktop',
}) => {
  const { navigateSite, openProWithPrefill } = useMillionGlowStore();
  const bt = useBrandTheme();
  const isMobile = viewport === 'mobile';
  const isTablet = viewport === 'tablet';
  const containerPad = isMobile ? 'px-4' : 'px-5 sm:px-8';

  const [activeId, setActiveId] = useState<BlogArticleId>('ukraine-resilience');
  const activeArticle =
    BLOG_ARTICLES.find((a) => a.id === activeId) ?? BLOG_ARTICLES[0];

  const [blogSplitPct, setBlogSplitPct] = useState<number>(36);
  const [draggingBlogSplit, setDraggingBlogSplit] = useState<boolean>(false);
  const blogStageRef = useRef<HTMLDivElement | null>(null);
  const [simDosage, setSimDosage] = useState<15 | 30>(activeArticle.defaultDosage);

  const isMostlyDark = blogSplitPct < 50;

  const updateBlogSplit = (clientX: number) => {
    const el = blogStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setBlogSplitPct(Math.max(0, Math.min(100, pct)));
  };

  const handleSelectArticle = (article: BlogArticle) => {
    setActiveId(article.id);
    setSimDosage(article.defaultDosage);
    setBlogSplitPct(36);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Editorial Header */}
      <section
        className={`border-b ${isMobile ? 'py-10' : 'py-12 sm:py-16'}`}
        style={{ borderColor: bt.border }}
      >
        <div className={`max-w-[1200px] mx-auto ${containerPad} space-y-6`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div
                className="inline-flex flex-wrap items-center gap-2 font-brand-tag text-[10.5px] tracking-[0.18em]"
                style={{ color: bt.accent }}
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Million Glow Blog &amp; News</span>
                <RhombusInlineSep color={bt.accent} size="xs" />
                <span>Architecture &amp; Society</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.1]">
                Light that creates value across cities, playgrounds, and crisis resilience
              </h1>
            </div>
          </div>

          {/* Article Switcher Strip */}
          <div
            className={`grid gap-3 ${
              isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {BLOG_ARTICLES.map((art) => {
              const selected = art.id === activeArticle.id;
              const Icon =
                art.id === 'ukraine-resilience'
                  ? ShieldAlert
                  : art.id === 'playground-safety'
                  ? Sparkles
                  : Building2;
              return (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => handleSelectArticle(art)}
                  className="text-left rounded-xl border p-4 transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                  style={{
                    backgroundColor: selected ? bt.surface : 'transparent',
                    borderColor: selected ? bt.accent : bt.border,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 font-brand-tag text-[10px] tracking-[0.14em]"
                      style={{ color: selected ? bt.accent : bt.muted }}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{art.category}</span>
                    </span>
                  </div>
                  <div className="text-sm font-semibold leading-snug">{art.title}</div>
                  <div
                    className="flex items-center gap-2 font-mono-spec text-[10px]"
                    style={{ color: bt.muted }}
                  >
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    <span>
                      {art.date} · {art.readTime}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Article Content */}
      <article className={isMobile ? 'py-10' : 'py-12 sm:py-16'}>
        <div className={`max-w-[1200px] mx-auto ${containerPad} space-y-10`}>
          {/* Article Hero & Interactive 0 W Blackout / Night Simulator */}
          <div
            className={`grid gap-8 items-start ${
              isMobile || isTablet ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
            }`}
          >
            <div className={isMobile || isTablet ? 'space-y-4' : 'lg:col-span-5 space-y-4'}>
              <div
                className="flex flex-wrap items-center gap-2"
                style={{ color: bt.accent }}
              >
                <span className="font-brand-tag text-[10.5px] tracking-[0.16em]">
                  {activeArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-spec text-[11px]">
                  {activeArticle.date}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight leading-[1.16]">
                {activeArticle.title}
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: bt.muted }}>
                {activeArticle.subtitle}
              </p>

              {/* Key Technical Specs Grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {activeArticle.specs.map((sp) => (
                  <div
                    key={sp.label}
                    className="rounded-lg border p-3"
                    style={{ borderColor: bt.border, backgroundColor: bt.surface }}
                  >
                    <div
                      className="font-brand-tag text-[9.5px] tracking-[0.14em]"
                      style={{ color: bt.muted }}
                    >
                      {sp.label}
                    </div>
                    <div className="mt-1 text-xs font-semibold">{sp.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Calibrated Optical Scene with 60° Rhombus Split Curtain */}
            <div className={isMobile || isTablet ? '' : 'lg:col-span-7'}>
              <div
                className="rounded-xl border overflow-hidden"
                style={{ borderColor: bt.borderStrong, backgroundColor: '#07090D' }}
              >
                <div
                  ref={blogStageRef}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setDraggingBlogSplit(true);
                    updateBlogSplit(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (!draggingBlogSplit) return;
                    updateBlogSplit(e.clientX);
                  }}
                  onPointerUp={(e) => {
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    }
                    setDraggingBlogSplit(false);
                  }}
                  onPointerCancel={(e) => {
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    }
                    setDraggingBlogSplit(false);
                  }}
                  className="relative aspect-[16/9] overflow-hidden select-none touch-none cursor-ew-resize"
                >
                  {/* Right Layer: Full Blackout / Night 0 W */}
                  <div className="absolute inset-0 w-full h-full">
                    <PhotoluminescentSceneComposite
                      scene={activeArticle.scene}
                      dosageGramsPerKg={simDosage}
                      nightMode={true}
                      alt={`${activeArticle.sceneCaption} — in darkness`}
                    />
                  </div>
                  {/* Left Layer: Daylight */}
                  <div
                    className={`absolute inset-0 w-full h-full ${
                      draggingBlogSplit
                        ? ''
                        : 'transition-[clip-path] duration-400 ease-out'
                    }`}
                    style={{
                      clipPath: `inset(0 ${(100 - blogSplitPct).toFixed(2)}% 0 0)`,
                    }}
                  >
                    <PhotoluminescentSceneComposite
                      scene={activeArticle.scene}
                      dosageGramsPerKg={simDosage}
                      nightMode={false}
                      alt={`${activeArticle.sceneCaption} — in daylight`}
                    />
                  </div>

                  {blogSplitPct > 14 && (
                    <div className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-black/75 font-mono-spec text-[10px] text-[#F4F4F0]">
                      Daylight · {simDosage} g/kg
                    </div>
                  )}
                  {blogSplitPct < 86 && (
                    <div className="pointer-events-none absolute top-3 right-3 z-10 px-2.5 py-1 rounded bg-black/80 font-mono-spec text-[10px] text-[#38F2FF]">
                      {activeArticle.id === 'ukraine-resilience'
                        ? `Power Outage (0 W) · ${simDosage} g/kg`
                        : `Darkness (0 W) · ${simDosage} g/kg`}
                    </div>
                  )}

                  {blogSplitPct > 1 && blogSplitPct < 99 && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-0 bottom-0 z-10 w-[1.5px] ${
                        draggingBlogSplit
                          ? ''
                          : 'transition-[left] duration-400 ease-out'
                      }`}
                      style={{
                        left: `${blogSplitPct.toFixed(2)}%`,
                        background: `linear-gradient(to bottom, rgba(244,244,240,0.45), ${bt.nightAccent}, rgba(244,244,240,0.45))`,
                      }}
                    >
                      <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2">
                        <RhombusSliderHandle
                          accentColor={bt.nightAccent}
                          variant="rhombus"
                          size="sm"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Live Interactive Controls */}
                <div
                  className="p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 border-t"
                  style={{ borderColor: bt.border, backgroundColor: bt.surface }}
                >
                  <span className="text-xs" style={{ color: bt.muted }}>
                    {activeArticle.sceneCaption}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setBlogSplitPct(isMostlyDark ? 100 : 0)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-[11px] font-medium cursor-pointer"
                      style={{ borderColor: bt.borderStrong, color: bt.text }}
                    >
                      {isMostlyDark ? (
                        <>
                          <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>View in Daylight</span>
                        </>
                      ) : (
                        <>
                          <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {activeArticle.id === 'ukraine-resilience'
                              ? 'Simulate Blackout'
                              : 'View in Darkness'}
                          </span>
                        </>
                      )}
                    </button>
                    <div
                      className="inline-flex rounded-md border p-0.5"
                      style={{ borderColor: bt.borderStrong }}
                    >
                      {([15, 30] as const).map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setSimDosage(g)}
                          className="px-2.5 py-1 rounded font-mono-spec text-[10px] font-semibold cursor-pointer"
                          style={
                            simDosage === g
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
              </div>
            </div>
          </div>

          <RhombusSectionDivider
            lineColor={bt.border}
            accentColor={bt.isNight ? bt.accent : bt.text}
          />

          {/* Pull Quote */}
          <blockquote
            className="rounded-xl border p-5 sm:p-6 text-base sm:text-lg font-medium leading-relaxed"
            style={{
              borderColor: bt.border,
              backgroundColor: bt.surface,
            }}
          >
            “{activeArticle.leadQuote}”
          </blockquote>

          {/* Editorial Body Sections */}
          <div
            className={`grid gap-8 ${
              isMobile || isTablet ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
            }`}
          >
            <div className={isMobile || isTablet ? 'space-y-8' : 'lg:col-span-8 space-y-8'}>
              {activeArticle.sections.map((sec) => (
                <section key={sec.heading} className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-[15px] leading-relaxed"
                      style={{ color: bt.muted }}
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2.5 pt-1">
                      {sec.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed"
                          style={{ color: bt.text }}
                        >
                          <RhombusBulletIcon color={bt.isNight ? bt.accent : bt.text} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Comparison Table for the Ukraine / Blackout Resilience Article */}
              {activeArticle.id === 'ukraine-resilience' && (
                <section
                  className="rounded-xl border overflow-hidden"
                  style={{ borderColor: bt.border, backgroundColor: bt.surface }}
                >
                  <div
                    className="px-4 py-3 border-b font-brand-tag text-[10.5px] tracking-[0.14em]"
                    style={{ borderColor: bt.border, color: bt.accent }}
                  >
                    Comparison Under Grid Outage &amp; Blackout Conditions
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b" style={{ borderColor: bt.border }}>
                          <th className="py-2.5 px-4 font-semibold">Criterion</th>
                          <th className="py-2.5 px-4 font-semibold">Battery LED Emergency Light</th>
                          <th className="py-2.5 px-4 font-semibold">Million Glow 15 g/kg</th>
                          <th className="py-2.5 px-4 font-semibold">Million Glow 30 g/kg MAX</th>
                        </tr>
                      </thead>
                      <tbody style={{ color: bt.muted }}>
                        <tr className="border-b" style={{ borderColor: bt.border }}>
                          <td className="py-2.5 px-4 font-medium" style={{ color: bt.text }}>
                            Power source
                          </td>
                          <td className="py-2.5 px-4">Grid + battery (1–3 h)</td>
                          <td className="py-2.5 px-4">0 W (daylight / flashlight)</td>
                          <td className="py-2.5 px-4">0 W (daylight / flashlight)</td>
                        </tr>
                        <tr className="border-b" style={{ borderColor: bt.border }}>
                          <td className="py-2.5 px-4 font-medium" style={{ color: bt.text }}>
                            Blackout discipline (aerial)
                          </td>
                          <td className="py-2.5 px-4">Emits visible skyglow</td>
                          <td className="py-2.5 px-4">Close-range only (1–12 m)</td>
                          <td className="py-2.5 px-4">Clear close guide (1–15 m)</td>
                        </tr>
                        <tr className="border-b" style={{ borderColor: bt.border }}>
                          <td className="py-2.5 px-4 font-medium" style={{ color: bt.text }}>
                            Maintenance &amp; lifespan
                          </td>
                          <td className="py-2.5 px-4">Battery swap every 2–4 years</td>
                          <td className="py-2.5 px-4">Maintenance-free mineral surface</td>
                          <td className="py-2.5 px-4">Maintenance-free mineral surface</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-medium" style={{ color: bt.text }}>
                            Primary use
                          </td>
                          <td className="py-2.5 px-4">Interior corridors (while charged)</td>
                          <td className="py-2.5 px-4">Urban realm, playgrounds, lobbies</td>
                          <td className="py-2.5 px-4">Shelter entrances &amp; stairwells</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar: Cross-Context Visuals & Spec CTA */}
            <aside className={isMobile || isTablet ? 'space-y-4' : 'lg:col-span-4 space-y-5'}>
              <div
                className="rounded-xl border p-5 space-y-4"
                style={{ borderColor: bt.border, backgroundColor: bt.surface }}
              >
                <div
                  className="font-brand-tag text-[10.5px] tracking-[0.16em]"
                  style={{ color: bt.accent }}
                >
                  For Municipalities &amp; Architects
                </div>
                <h4 className="text-base font-semibold">
                  Request sample panels for a public space, playground, or shelter project
                </h4>
                <p className="text-xs leading-relaxed" style={{ color: bt.muted }}>
                  We prepare lab-calibrated 15 g/kg and 30 g/kg MAX physical samples so you can
                  evaluate real afterglow performance in your site lighting conditions.
                </p>
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      openProWithPrefill({
                        materialNote: `Public space / resilience inquiry (${activeArticle.title})`,
                        source: 'Million Glow Blog & News',
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-md text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90"
                    style={{ backgroundColor: bt.ctaBg, color: bt.ctaText }}
                  >
                    <span>Request Technical Specification</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateSite('lab')}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-md border text-xs font-medium cursor-pointer"
                    style={{ borderColor: bt.borderStrong, color: bt.text }}
                  >
                    <span>Open Experience Lab</span>
                  </button>
                </div>
              </div>

              {/* Other Articles Preview */}
              <div
                className="rounded-xl border p-4 space-y-3"
                style={{ borderColor: bt.border, backgroundColor: bt.surface }}
              >
                <div
                  className="font-brand-tag text-[10px] tracking-[0.16em]"
                  style={{ color: bt.muted }}
                >
                  More Articles
                </div>
                <div className="space-y-3">
                  {BLOG_ARTICLES.filter((a) => a.id !== activeArticle.id).map((other) => (
                    <button
                      key={other.id}
                      type="button"
                      onClick={() => handleSelectArticle(other)}
                      className="w-full text-left group rounded-lg border overflow-hidden cursor-pointer block"
                      style={{ borderColor: bt.border }}
                    >
                      <div className="aspect-[16/9] overflow-hidden bg-black">
                        <PhotoluminescentSceneComposite
                          scene={other.scene}
                          dosageGramsPerKg={other.defaultDosage}
                          nightMode={true}
                          alt={other.title}
                        />
                      </div>
                      <div className="p-3">
                        <div
                          className="font-mono-spec text-[10px]"
                          style={{ color: bt.accent }}
                        >
                          {other.category}
                        </div>
                        <div className="mt-1 text-xs font-semibold leading-snug group-hover:underline">
                          {other.title}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
};
