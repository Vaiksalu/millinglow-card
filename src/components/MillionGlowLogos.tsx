import React from 'react';
import {
  AwakeWordmarkGroup,
  ClassicGeometricWordmarkGroup,
  GeometricWordmarkGroup,
  GROUP4_WORDMARK_PATHS,
  Group6LogoGroup,
  OPEN_HEX_M_PATH,
  OPEN_HEX_STAR_PATH,
  OPEN_HEX_W_PATH,
  PureMWWordmarkGroup,
  STANDALONE_M_PATH,
  STANDALONE_W_PATH,
} from './GeometricTypography';

export type LogoConceptId =
  | 'open-hex'
  | 'awake-lockup'
  | 'pure-mw'
  | 'star-pure-mw'
  | 'animation-lockup'
  | 'facade-horizon'
  | 'eclipse-sand'
  | 'wall-monolith'
  | 'day-night-grain';

export type LockupVariant = 'horizontal' | 'stacked' | 'icon' | 'wordmark';
export type WordmarkStyle =
  | 'classic'
  | 'clean-medium'
  | 'clean-light'
  | 'sharp-mnw'
  | 'refined-hex-mw'
  | 'interlocked-glow'
  | 'dual-weight';
export type SurfaceTheme = 'night' | 'day' | 'mono';
export type NightSurface = 'black' | 'midnight';
export type LogoInkTone = 'black' | 'midnight';
export type GlowAccent = 'cyan' | 'green' | 'blue';

export const NIGHT_SURFACES: { id: NightSurface; label: string; hex: string }[] = [
  { id: 'black', label: 'Obsidian', hex: '#050505' },
  { id: 'midnight', label: 'Midnight', hex: '#101820' },
];

export const LOGO_INK_TONES: { id: LogoInkTone; label: string; hex: string }[] = [
  { id: 'black', label: 'Black', hex: '#050505' },
  { id: 'midnight', label: 'Midnight', hex: '#101820' },
];

export function getNightSurfaceHex(surface: NightSurface = 'black'): string {
  return surface === 'midnight' ? '#101820' : '#050505';
}

export function getLogoInkHex(tone: LogoInkTone = 'black'): string {
  return tone === 'midnight' ? '#101820' : '#050505';
}

export interface LogoConceptMeta {
  id: LogoConceptId;
  code: string;
  name: string;
  subtitle: string;
  materialTags: string;
  dayStory: string;
  nightStory: string;
  rationale: string;
  bestFor: string;
}

export interface GlowAccentMeta {
  id: GlowAccent;
  label: string;
  code: string;
  nightHex: string;
  dayHex: string;
  materialNote: string;
  swatchImage: string;
}

export const GLOW_ACCENTS: GlowAccentMeta[] = [
  {
    id: 'green',
    label: 'Meadow',
    code: 'PYG',
    nightHex: '#3BFF8C',
    dayHex: '#15803D',
    materialNote:
      'Warm yellow-green glow for gardens, paths and soft landscapes.',
    swatchImage: '/assets/swatches/meadow.jpg',
  },
  {
    id: 'cyan',
    label: 'Lagoon',
    code: 'PSB',
    nightHex: '#38F2FF',
    dayHex: '#056C77',
    materialNote:
      'Blue-green glow for water edges, terraces and calm retreats.',
    swatchImage: '/assets/swatches/lagoon.jpg',
  },
  {
    id: 'blue',
    label: 'Deep Blue',
    code: 'PBL',
    nightHex: '#6E8CFF',
    dayHex: '#254EDB',
    materialNote:
      'Pure blue glow on dark stone for dramatic, nocturnal architecture.',
    swatchImage: '/assets/swatches/deep-blue.jpg',
  },
];

export const PRIMARY_CONCEPT_IDS: LogoConceptId[] = [
  'open-hex',
  'animation-lockup',
  'awake-lockup',
  'pure-mw',
  'star-pure-mw',
];

export const LOGO_CONCEPTS: LogoConceptMeta[] = [
  {
    id: 'open-hex',
    code: 'Versioon 01',
    name: 'Open Hex (M+W)',
    subtitle: '60° kuusnurkne raam + korrastatud katus-M ja kiil-W sõnamärk',
    materialTags: '60° Geomeetria · Katus-M & Kiil-W · Tähekuma',
    dayStory: 'Päevavalguses ja heledal taustal on kogu logo puhtalt must/öösinine ilma värvita — keskne kuueharuline täht jääb selgeks negatiivruumiks.',
    nightStory: 'Öötaustal on kiri valge (#F4F4F0), M ja W kujutised aktsenttoonis ning sisemine täht taustaga sama.',
    rationale:
      'Ühendab M (Material) ja W (World) üheks 60° kuusnurgaks koos optiliselt tasakaalustatud katus-M ja kiil-W sõnamärgiga (ühtlane 5,2-ühikuline joonepaksus ja sümmeetriline keskjoondus). Heledal taustal jääb logo alati monokroomseks.',
    bestFor: 'Põhibränd, animatsioonid, fassaaditahvlid ja ikoonid',
  },
  {
    id: 'animation-lockup',
    code: 'Versioon 02',
    name: 'GLO ★ ILLION',
    subtitle: 'Animatsiooni stiilis astmeline GLO [★] ILLION kompositsioon',
    materialTags: 'Group 6 · GLO [★] ILLION · Astmeline täht',
    dayStory:
      'Päeval ja heledal taustal on kogu logo puhtalt must või öösinine ilma värvita, keskne täht jääb avatud negatiivruumiks.',
    nightStory:
      'Öötaustal on GLO ja ILLION valged ning M, W ja AWAKE THE NIGHT puhtas aktsenttoonis.',
    rationale:
      'Toob brändianimatsiooni lõppkaadri (GLO all vasakul, Open Hex M/W keskel, ILLION ülal paremal) staatiliseks trüki- ja digilogoks igale kandjale.',
    bestFor: 'Päised, esitlused, pakendid, nimekaardid ja animeeritud brändikaadrid',
  },
  {
    id: 'awake-lockup',
    code: 'Versioon 03',
    name: 'Awake The Night',
    subtitle: 'Open Hex (M+W) + korrastatud katus-M/kiil-W · AWAKE THE NIGHT',
    materialTags: 'Open Hex · Täppis-tüpograafia · Awake The Night',
    dayStory: 'Päevavalguses ja heledal taustal on kogu lukustus monokroomselt must või öösinine ilma värvita.',
    nightStory: 'Öötaustal on kiri valge ning Open Hex M/W kujutised ja AWAKE THE NIGHT tunnustoonis.',
    rationale:
      'Brändi täislukustus: ülal 60° Open Hex tähemärk, all tasakaalustatud katus-M ja kiil-W-ga MILLION GLOW ning all tunnustoonis AWAKE THE NIGHT.',
    bestFor: 'Põhibränd, presentatsioonid, näidiskaustad ja esitlused',
  },
  {
    id: 'pure-mw',
    code: 'Versioon 04',
    name: 'Puhas M + W',
    subtitle: '52×54 terav M & W monogramm + sobitatud sõnamärk',
    materialTags: 'Puhas tähevektor · M & W · Trükivalmis',
    dayStory:
      'Puhas must M- ja W-monogramm ning sõnamärk hoiavad selget kontrasti nimekaartidel ja pakenditel.',
    nightStory:
      'Öötaustal on M ja W kujutised aktsenttoonis ning ülejäänud sõnamärk kirkalt valge.',
    rationale:
      'Kasutab sinu puhtaid 52×54 M- ja W-tähevektoreid nii ikoonmonogrammis kui ka MILLION GLOW sõnamärgis, tagades maksimaalse selguse trükis ja pakendil.',
    bestFor: 'Nimekaardid, pakendid, kleebised ja fassaadid',
  },
  {
    id: 'star-pure-mw',
    code: 'Versioon 05',
    name: 'Täht + M/W',
    subtitle: 'Tähekujund ees + puhta M ja W tähevektoriga sõnad',
    materialTags: 'Tähekujund · Puhas M & W sõnamärk · Trükivalmis',
    dayStory:
      'Päeval ja heledal taustal on kogu märk ja sõnamärk puhtalt must või öösinine ilma värvilise täheta.',
    nightStory:
      'Öötaustal on eesmine M/W tähekujund aktsenttoonis ja sõnamärgi ülejäänud kiri valge.',
    rationale:
      'Ühendab Open Hex tähekujundi eesmise sümbolina ja puhta 52×54 M- ja W-tähevektoriga MILLION GLOW sõnamärgi ühtseks trüki- ja digilogoks.',
    bestFor: 'Põhibränd, nimekaardid, pakendid ja näidiskaustad',
  },
  {
    id: 'facade-horizon',
    code: 'Versioon 02',
    name: 'Fassaadi horisont',
    subtitle: 'Seinapaneeli vuuk + päeva ja öö kihistus',
    materialTags: 'Fassaadipaneel · Sein · Liivaterad',
    dayStory: 'Ülemine pool sümboliseerib päikese käes rahulikku krohvitud seina.',
    nightStory: 'Alumise vuugi all ärkab kuukujuline G-kauss ja kivimosaik.',
    rationale:
      'Jätab MG ülemise poole puhtaks arhitektuurseks fassaadipinnaks, keskel jookseb peen paneelivuuk ning alumine pool avaneb öiseks helendavaks kuukaareks ja kiviteradeks.',
    bestFor: 'Arhitektuuribürood, fassaadilahendused ja tehnilised kaustad',
  },
  {
    id: 'eclipse-sand',
    code: 'Versioon 03',
    name: 'Kuuvarjutus ja liiv',
    subtitle: 'Päevaketta ja öökuu duaalsus liivakogumiga',
    materialTags: 'Kuuvarjutus · Liiv · Mineraalkivi',
    dayStory: 'Sisemine kiviketas meenutab päevast päikeseketta ja kvartsi pinda.',
    nightStory: 'Väline kuu-G kaar ja liivaterad loovad pimeduses varjutuse efekti.',
    rationale:
      'Kujutab otsest päevast ööks muutumist ühes märgis: G väliskaar on öökuu, mille embuses on päevase kivi- ja liivamaterjali tuum koos peente nurgeliste kivikildudega.',
    bestFor: 'Luksusarendused, sisekujundus ja esindusmaterjalid',
  },
  {
    id: 'wall-monolith',
    code: 'Versioon 04',
    name: 'Seinamoodul',
    subtitle: '1:1 krohvitud seinaplaat + sissepressitud kivid',
    materialTags: 'Seinamaterjal · Plaat · Kuu-G',
    dayStory: 'Kompaktne 1:1 templiplokk mõjub nagu reaalne krohvinäidis seinal.',
    nightStory: 'Ploki sees süttivad sissepressitud kivikesed ja kuu-G kaar.',
    rationale:
      'Loodud 2026. aasta modulaarse märgisüsteemi vaimus: ruudukujuline seinatahvel sobib ideaalselt pakendinurka, näidiskausta seljale ja 16 px brauseriikooniks.',
    bestFor: 'Pakendid, kaustaseljad, 16 px ikoonid ja templid',
  },
  {
    id: 'day-night-grain',
    code: 'Versioon 05',
    name: 'Päevast ööks laine',
    subtitle: 'Monoliitne M (päev) → helendav kuu-G (öö)',
    materialTags: 'Üleminek Päev→Öö · Kivi · Kuu',
    dayStory: 'Vasak raskem M hoiab maist kivi- ja seinamassi stabiilsust.',
    nightStory: 'Diagonaalse liivatriibu taga muutub G kergeks helendavaks kuuks.',
    rationale:
      'Jutustab brändi loo vasakult paremale lugedes: päevane kindel seinamaterjal (M) laguneb diagonaalseks liiva- ja kivitolmuks, millest moodustub öine kuu (G).',
    bestFor: 'Veebi avalehed, animatsioonid ja brändiraamatud',
  },
];

export interface PaletteColors {
  bg: string;
  ink: string;
  accent: string;
  stoneMuted: string;
  muted: string;
  isDarkStage: boolean;
}

export function getGlowHex(
  accentId: GlowAccent,
  theme: SurfaceTheme,
  logoInk: LogoInkTone = 'black'
): string {
  const meta = GLOW_ACCENTS.find((g) => g.id === accentId) ?? GLOW_ACCENTS[0];
  if (theme === 'mono') return getLogoInkHex(logoInk);
  return theme === 'night' ? meta.nightHex : meta.dayHex;
}

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

function lerpHex(hexA: string, hexB: string, t: number): string {
  const cleanA = hexA.replace('#', '');
  const cleanB = hexB.replace('#', '');
  const rA = parseInt(cleanA.slice(0, 2), 16);
  const gA = parseInt(cleanA.slice(2, 4), 16);
  const bA = parseInt(cleanA.slice(4, 6), 16);
  const rB = parseInt(cleanB.slice(0, 2), 16);
  const gB = parseInt(cleanB.slice(2, 4), 16);
  const bB = parseInt(cleanB.slice(4, 6), 16);
  const r = lerpChannel(rA, rB, t).toString(16).padStart(2, '0');
  const g = lerpChannel(gA, gB, t).toString(16).padStart(2, '0');
  const b = lerpChannel(bA, bB, t).toString(16).padStart(2, '0');
  return `#${r}${g}${b}`;
}

export function getSurfacePalette(
  theme: SurfaceTheme,
  glowAccent: GlowAccent = 'cyan',
  nightProgress?: number,
  nightSurface: NightSurface = 'black',
  logoInk: LogoInkTone = 'black'
): PaletteColors {
  const logoInkHex = getLogoInkHex(logoInk);

  if (theme === 'mono') {
    return {
      bg: '#FFFFFF',
      ink: logoInkHex,
      accent: logoInkHex,
      stoneMuted: '#525860',
      muted: '#4B5563',
      isDarkStage: false,
    };
  }

  const progress =
    typeof nightProgress === 'number'
      ? Math.max(0, Math.min(100, nightProgress))
      : theme === 'night'
      ? 100
      : 0;

  const meta = GLOW_ACCENTS.find((g) => g.id === glowAccent) ?? GLOW_ACCENTS[0];
  const nightBgHex = getNightSurfaceHex(nightSurface);

  // Daylight phase (0..39): bright quartz/plaster paper, selected logoInk (#050505 or #101820), mineral accent
  if (progress < 40) {
    const t = progress / 39;
    return {
      bg: lerpHex('#F4F4F0', '#E3E5E8', t),
      ink: logoInkHex,
      accent: lerpHex(meta.dayHex, '#115E6B', t * 0.4),
      stoneMuted: '#737880',
      muted: '#525860',
      isDarkStage: false,
    };
  }

  // Twilight -> Night phase (40..100): slate dusk deepening to selected night surface (#050505 or #101820)
  const t = (progress - 40) / 60;
  return {
    bg: lerpHex('#1C2026', nightBgHex, t),
    ink: lerpHex('#E6E8EB', '#F4F4F0', t),
    accent: lerpHex('#79D8E6', meta.nightHex, t),
    stoneMuted: lerpHex('#7A828C', '#6A717A', t),
    muted: '#8D949B',
    isDarkStage: true,
  };
}

interface LogoSvgProps {
  concept: LogoConceptId;
  variant: LockupVariant;
  wordmarkStyle?: WordmarkStyle;
  theme: SurfaceTheme;
  glowAccent?: GlowAccent;
  logoInk?: LogoInkTone;
  nightProgress?: number;
  digitalGlow?: boolean;
  className?: string;
  idSuffix?: string;
  taglineFont?: 'montserrat' | 'manrope';
  taglineTrackingBoost?: number;
  taglineWeight?: number;
}

function renderMonogramPaths(
  concept: LogoConceptId,
  ink: string,
  accent: string,
  stoneMuted: string,
  isDarkStage: boolean,
  filterAttr?: string,
  dayStarColor?: string
) {
  if (
    concept === 'open-hex' ||
    concept === 'awake-lockup' ||
    concept === 'star-pure-mw' ||
    concept === 'animation-lockup'
  ) {
    const facetFill = isDarkStage ? accent : ink;

    return (
      <g transform="translate(18, -7)">
        <g transform="translate(14.64, 6.48) scale(1.36)">
          {/* Day & Mono: crisp monochrome M/W with open negative-space star. Night: luminous accent M/W with open negative-space star. */}
          {dayStarColor && (
            <path
              d={OPEN_HEX_STAR_PATH}
              fill={dayStarColor}
              filter={filterAttr}
              opacity="0.98"
            />
          )}
          {/* Exact Vector__7 (M) + Vector__8 (W) forming the 52x64 Open Hex */}
          <g fill={facetFill} stroke="none" strokeLinejoin="miter">
            <path d={OPEN_HEX_M_PATH} />
            <path d={OPEN_HEX_W_PATH} />
          </g>
        </g>
      </g>
    );
  }

  if (concept === 'pure-mw') {
    const mwFill = isDarkStage ? accent : ink;
    return (
      <g transform="translate(18, -7)">
        <g transform="translate(4.9, 27.86) scale(0.82)">
          <path d={STANDALONE_M_PATH} fill={mwFill} />
          <path
            d={STANDALONE_W_PATH}
            transform="translate(58, 0)"
            fill={mwFill}
          />
        </g>
      </g>
    );
  }

  if (concept === 'facade-horizon') {
    return (
      <g>
        {/* Upper Half: Solid Daylight Facade Wall & Roofline above horizon y=41 */}
        <path
          d="M 12 40 V 18 L 36 40 L 60 18 V 40"
          fill="none"
          stroke={ink}
          strokeWidth="6.8"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
        <path
          d="M 118 28 V 18 H 76 V 40"
          fill="none"
          stroke={ink}
          strokeWidth="6.8"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />

        {/* Subtle Facade Panel Seam / Horizon Line */}
        <line
          x1="8"
          y1="43"
          x2="126"
          y2="43"
          stroke={stoneMuted}
          strokeWidth="1.4"
          strokeDasharray="3 4"
        />

        {/* Lower Half: Nighttime Mosaic Stone & Lunar Basin G below horizon */}
        <path
          d="M 12 47 V 68"
          fill="none"
          stroke={ink}
          strokeWidth="6.8"
          strokeLinecap="square"
        />
        <path
          d="M 60 47 V 68"
          fill="none"
          stroke={ink}
          strokeWidth="6.8"
          strokeLinecap="square"
        />

        <g filter={filterAttr}>
          {/* Lower Crescent Moon G Cradle + Inward Bar */}
          <path
            d="M 76 47 A 23 21 0 0 0 119 47 H 98"
            fill="none"
            stroke={accent}
            strokeWidth="6.8"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
          {/* Embedded Mosaic Plaster & Crushed Stone Granules */}
          <polygon points="22,60 27,58 29,63 23,65" fill={accent} />
          <circle cx="48" cy="61" r="2.7" fill={accent} />
          <circle cx="36" cy="56" r="2.1" fill={stoneMuted} />
          <circle cx="89" cy="54" r="2.6" fill={accent} />
          <polygon points="103,55 108,53 109,58 104,59" fill={accent} />
        </g>
      </g>
    );
  }

  if (concept === 'eclipse-sand') {
    return (
      <g>
        {/* Architectural M */}
        <path
          d="M 12 68 V 18 L 35 46 L 58 18 V 68"
          fill="none"
          stroke={ink}
          strokeWidth="6.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />

        {/* Inner Daylight Mineral / Sand Core */}
        <circle
          cx="101"
          cy="43"
          r="11.5"
          fill="none"
          stroke={stoneMuted}
          strokeWidth="2.4"
          strokeDasharray="4 3"
        />
        {/* Subtle stone & sand fragments inside the solar/mineral core */}
        <polygon points="94,38 99,36 100,41 95,42" fill={ink} opacity="0.7" />
        <circle cx="105" cy="48" r="2.1" fill={ink} opacity="0.7" />

        {/* Outer Crescent Moon G Eclipse Arc */}
        <g filter={filterAttr}>
          <path
            d="M 116 25 A 25 25 0 1 0 120 45 H 100"
            fill="none"
            stroke={accent}
            strokeWidth="6.8"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
          {/* Sand & Crushed Stone Granules Orbiting the Eclipse */}
          <circle cx="122" cy="19" r="3" fill={accent} />
          <polygon points="73,62 78,60 79,65 74,67" fill={accent} />
          <circle cx="115" cy="64" r="2.4" fill={accent} />
        </g>
      </g>
    );
  }

  if (concept === 'wall-monolith') {
    return (
      <g transform="translate(18, -7)">
        {/* Chamfered Plaster Wall Tile / Slab Frame */}
        <path
          d="M 18 14 H 82 V 76 L 72 86 H 18 Z"
          fill="none"
          stroke={ink}
          strokeWidth="5.8"
          strokeLinejoin="miter"
        />
        {/* Left Wall Rib M */}
        <path
          d="M 28 62 V 33 L 40 47 L 52 33 V 62"
          fill="none"
          stroke={ink}
          strokeWidth="5.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Right Crescent Moon G inside Wall Plane */}
        <g filter={filterAttr}>
          <path
            d="M 74 37 A 13 13 0 1 0 74 56 H 64"
            fill="none"
            stroke={accent}
            strokeWidth="5.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          {/* Embedded Stones & Sand along Bottom Plaster Rim */}
          <polygon points="27,71 33,70 34,75 28,76" fill={accent} />
          <circle cx="43" cy="73" r="2.5" fill={accent} />
          <circle cx="54" cy="72" r="2.1" fill={stoneMuted} />
          <circle cx="71" cy="24" r="2.9" fill={accent} />
        </g>
      </g>
    );
  }

  // concept === 'day-night-grain' (Day M Wall -> Diagonal Grain Cascade -> Night Moon G)
  return (
    <g>
      {/* Left Solid Wall/Stone M (Daytime Mass) */}
      <path
        d="M 11 68 V 18 L 34 45 L 57 18 V 68"
        fill="none"
        stroke={ink}
        strokeWidth="7.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Subtle architectural vertical stone facet */}
      <line
        x1="21"
        y1="44"
        x2="21"
        y2="68"
        stroke={stoneMuted}
        strokeWidth="2"
      />

      {/* Diagonal Sand / Crushed Stone Transition Cascade */}
      <circle cx="67" cy="28" r="2.1" fill={stoneMuted} />
      <polygon points="65,41 70,39 71,44 66,45" fill={stoneMuted} />
      <circle cx="68" cy="57" r="2.4" fill={accent} />

      {/* Right Luminous Moon-G (Nighttime Glow) */}
      <g filter={filterAttr}>
        <path
          d="M 116 24 A 24.5 24.5 0 1 0 116 62"
          fill="none"
          stroke={accent}
          strokeWidth="6.8"
          strokeLinecap="butt"
        />
        <path
          d="M 121 44 H 99"
          fill="none"
          stroke={accent}
          strokeWidth="6.4"
          strokeLinecap="square"
        />
        {/* Rising Luminous Stone & Sand Dots */}
        <circle cx="76" cy="22" r="2.7" fill={accent} />
        <polygon points="118,17 124,19 122,25 116,23" fill={accent} />
        <circle cx="96" cy="56" r="2.5" fill={accent} />
        <circle cx="122" cy="59" r="3" fill={accent} />
      </g>
    </g>
  );
}

export const MillionGlowLogoSvg: React.FC<LogoSvgProps> = ({
  concept,
  variant,
  wordmarkStyle = 'refined-hex-mw',
  theme,
  glowAccent = 'cyan',
  logoInk = 'black',
  nightProgress,
  digitalGlow = false,
  className = '',
  idSuffix = 'preview',
  taglineFont = 'montserrat',
  taglineTrackingBoost = 0,
  taglineWeight,
}) => {
  const taglineFontFamily =
    taglineFont === 'manrope' ? 'Manrope, sans-serif' : 'Montserrat, sans-serif';
  const resolvedTaglineWeight =
    taglineWeight ?? (taglineFont === 'manrope' ? 800 : 700);
  const { ink, accent: surfaceAccent, stoneMuted, isDarkStage } = getSurfacePalette(
    theme,
    glowAccent,
    nightProgress,
    'black',
    logoInk
  );
  // Light/daylight & monochrome logos stay strictly black/white without colored accents or glowing center star
  const accent = isDarkStage && theme !== 'mono' ? surfaceAccent : ink;
  void digitalGlow;
  void idSuffix;
  const filterAttr = undefined;
  const glowDefs = null;

  const dayStarColor: string | undefined = undefined;
  const animHexFill = isDarkStage && theme !== 'mono' ? accent : ink;
  const animHexFilter = undefined;
  const animStarFill: string | undefined = undefined;
  const animStarFilter = undefined;
  const nightMwWordmarkFill = isDarkStage && theme !== 'mono' ? accent : undefined;

  if (variant === 'icon') {
    const isSquare =
      concept === 'wall-monolith' ||
      concept === 'open-hex' ||
      concept === 'awake-lockup' ||
      concept === 'pure-mw' ||
      concept === 'star-pure-mw' ||
      concept === 'animation-lockup';
    const vb = isSquare ? '0 0 100 100' : '0 0 136 86';
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={vb}
        className={className}
        role="img"
        aria-label="Million Glow monogramm"
      >
        {glowDefs}
        <g transform={isSquare ? 'translate(-18, 7)' : undefined}>
          {renderMonogramPaths(
            concept,
            ink,
            accent,
            stoneMuted,
            isDarkStage,
            filterAttr,
            dayStarColor
          )}
        </g>
      </svg>
    );
  }

  const taglineColor = isDarkStage && theme !== 'mono' ? accent : ink;

  if (variant === 'wordmark') {
    if (concept === 'awake-lockup') {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 380 72"
          className={className}
          role="img"
          aria-label="Million Glow · Awake The Night sõnamärk"
          shapeRendering="geometricPrecision"
        >
          {glowDefs}
          <AwakeWordmarkGroup
            fill={ink}
            transform="translate(42.84, 14) scale(1.04)"
          />
          <text
            x="190"
            y="60"
            textAnchor="middle"
            fill={taglineColor}
            fontFamily={taglineFontFamily}
            fontSize="9.2"
            fontWeight={resolvedTaglineWeight}
            letterSpacing={Number((2.2 + taglineTrackingBoost).toFixed(2))}
          >
            AWAKE THE NIGHT
          </text>
        </svg>
      );
    }

    if (concept === 'pure-mw' || concept === 'star-pure-mw') {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 380 68"
          className={className}
          role="img"
          aria-label="Million Glow puhta M+W tähevektoriga sõnamärk"
        >
          {glowDefs}
          <PureMWWordmarkGroup
            fill={ink}
            mwFill={nightMwWordmarkFill}
            transform="translate(53.4, 12) scale(1.08)"
          />
        </svg>
      );
    }

    if (concept === 'animation-lockup') {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 380 76"
          className={className}
          role="img"
          aria-label="Million Glow animatsiooni stiilis kompaktne logo"
        >
          {glowDefs}
          <Group6LogoGroup
            wordFill={ink}
            hexFill={animHexFill}
            hexFilter={animHexFilter}
            starFill={animStarFill}
            starFilter={animStarFilter}
            transform="translate(71.8, 4.1) scale(1.06)"
          />
        </svg>
      );
    }

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 380 62"
        className={className}
        role="img"
        aria-label="Million Glow sõnamärk"
        shapeRendering="geometricPrecision"
      >
        {glowDefs}
        <GeometricWordmarkGroup
          fill={ink}
          transform="translate(42.84, 14) scale(1.04)"
        />
        {/* Subtle stone & sand mineral grain horizon under wordmark */}
        <g filter={filterAttr}>
          <circle cx="162" cy="54" r="2.1" fill={stoneMuted} />
          <polygon points="173,52 178,51 179,56 174,57" fill={accent} />
          <circle cx="190" cy="54" r="2.9" fill={accent} />
          <circle cx="202" cy="54" r="2.1" fill={accent} />
          <circle cx="213" cy="54" r="1.8" fill={stoneMuted} />
        </g>
      </svg>
    );
  }

  if (variant === 'stacked') {
    if (concept === 'awake-lockup') {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 320 178"
          className={className}
          role="img"
          aria-label="Million Glow · Awake The Night vertikaalne logo"
          shapeRendering="geometricPrecision"
        >
          {glowDefs}
          <g transform="translate(103, 10) scale(0.84)">
            {renderMonogramPaths(
              concept,
              ink,
              accent,
              stoneMuted,
              isDarkStage,
              filterAttr,
              dayStarColor
            )}
          </g>
          <AwakeWordmarkGroup
            fill={ink}
            transform="translate(29.82, 112) scale(0.92)"
          />
          <text
            x="160"
            y="160"
            textAnchor="middle"
            fill={taglineColor}
            fontFamily={taglineFontFamily}
            fontSize="9.2"
            fontWeight={resolvedTaglineWeight}
            letterSpacing={Number((1.6 + taglineTrackingBoost).toFixed(2))}
          >
            AWAKE THE NIGHT
          </text>
        </svg>
      );
    }

    if (concept === 'pure-mw') {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 320 178"
          className={className}
          role="img"
          aria-label="Million Glow puhta M+W tähevektoriga vertikaalne logo"
        >
          {glowDefs}
          <g transform="translate(99, 14) scale(0.9)">
            {renderMonogramPaths(
              concept,
              ink,
              accent,
              stoneMuted,
              isDarkStage,
              filterAttr,
              dayStarColor
            )}
          </g>
          <PureMWWordmarkGroup
            fill={ink}
            mwFill={nightMwWordmarkFill}
            transform="translate(28.4, 114) scale(1.04)"
          />
        </svg>
      );
    }

    if (concept === 'star-pure-mw') {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 320 178"
          className={className}
          role="img"
          aria-label="Million Glow tähekujundi ja puhta M+W tähevektoriga vertikaalne logo"
        >
          {glowDefs}
          <g transform="translate(92, 16)">
            {renderMonogramPaths(
              concept,
              ink,
              accent,
              stoneMuted,
              isDarkStage,
              filterAttr,
              dayStarColor
            )}
          </g>
          <PureMWWordmarkGroup
            fill={ink}
            mwFill={nightMwWordmarkFill}
            transform="translate(28.4, 118) scale(1.04)"
          />
        </svg>
      );
    }

    if (concept === 'animation-lockup') {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 320 178"
          className={className}
          role="img"
          aria-label="Million Glow animatsiooni stiilis täislukustus"
        >
          {glowDefs}
          <Group6LogoGroup
            wordFill={ink}
            hexFill={animHexFill}
            hexFilter={animHexFilter}
            starFill={animStarFill}
            starFilter={animStarFilter}
            transform="translate(24, 30) scale(1.22)"
          />
          <text
            x="160"
            y="142"
            textAnchor="middle"
            fill={taglineColor}
            fontFamily={taglineFontFamily}
            fontSize="9.8"
            fontWeight={resolvedTaglineWeight}
            letterSpacing={Number((4.6 + taglineTrackingBoost).toFixed(2))}
          >
            AWAKE THE NIGHT
          </text>
        </svg>
      );
    }

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 178"
        className={className}
        role="img"
        aria-label="Million Glow vertikaalne logo"
        shapeRendering="geometricPrecision"
      >
        {glowDefs}
        <g transform="translate(92, 16)">
          {renderMonogramPaths(
            concept,
            ink,
            accent,
            stoneMuted,
            isDarkStage,
            filterAttr,
            dayStarColor
          )}
        </g>
        <GeometricWordmarkGroup
          fill={ink}
          transform="translate(32.65, 124) scale(0.90)"
        />
      </svg>
    );
  }

  // horizontal primary lockup (clean unified mark without fragile divider hairlines)
  if (concept === 'awake-lockup') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 460 96"
        className={className}
        role="img"
        aria-label="Million Glow · Awake The Night põhilogo"
        shapeRendering="geometricPrecision"
      >
        {glowDefs}
        <g transform="translate(12, 6) scale(0.96)">
          {renderMonogramPaths(
            concept,
            ink,
            accent,
            stoneMuted,
            isDarkStage,
            filterAttr,
            dayStarColor
          )}
        </g>
        <AwakeWordmarkGroup fill={ink} transform="translate(152, 26)" />
        <text
          x="293.5"
          y="73"
          textAnchor="middle"
          fill={taglineColor}
          fontFamily={taglineFontFamily}
          fontSize="8.8"
          fontWeight={resolvedTaglineWeight}
          letterSpacing={Number((2.0 + taglineTrackingBoost).toFixed(2))}
        >
          AWAKE THE NIGHT
        </text>
      </svg>
    );
  }

  if (concept === 'pure-mw') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 460 96"
        className={className}
        role="img"
        aria-label="Million Glow puhta M+W tähevektoriga põhilogo"
      >
        {glowDefs}
        <g transform="translate(12, 6) scale(0.96)">
          {renderMonogramPaths(
            concept,
            ink,
            accent,
            stoneMuted,
            isDarkStage,
            filterAttr,
            dayStarColor
          )}
        </g>
        <PureMWWordmarkGroup
          fill={ink}
          mwFill={nightMwWordmarkFill}
          transform="translate(160, 26) scale(1.08)"
        />
      </svg>
    );
  }

  if (concept === 'star-pure-mw') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 460 96"
        className={className}
        role="img"
        aria-label="Million Glow tähekujundi ja puhta M+W tähevektoriga põhilogo"
      >
        {glowDefs}
        <g transform="translate(12, 6) scale(0.96)">
          {renderMonogramPaths(
            concept,
            ink,
            accent,
            stoneMuted,
            isDarkStage,
            filterAttr,
            dayStarColor
          )}
        </g>
        <PureMWWordmarkGroup
          fill={ink}
          mwFill={nightMwWordmarkFill}
          transform="translate(148, 25.86) scale(1.08)"
        />
      </svg>
    );
  }

  if (concept === 'animation-lockup') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 460 96"
        className={className}
        role="img"
        aria-label="Million Glow animatsiooni stiilis põhilogo"
      >
        {glowDefs}
        <Group6LogoGroup
          wordFill={ink}
          hexFill={animHexFill}
          hexFilter={animHexFilter}
          starFill={animStarFill}
          starFilter={animStarFilter}
          transform="translate(87.3, 7) scale(1.28)"
        />
      </svg>
    );
  }

  // Clean flush-left architectural horizontal lockup (Open Hex at x=0 + balanced Montserrat uppercase wordmark)
  if (
    concept === 'open-hex' &&
    (wordmarkStyle === 'clean-medium' || wordmarkStyle === 'clean-light')
  ) {
    const isLight = wordmarkStyle === 'clean-light';
    const isDay = Boolean(dayStarColor);
    const facetFill = isDay ? ink : isDarkStage ? accent : ink;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={isLight ? '0 0 422 64' : '0 0 404 64'}
        className={className}
        role="img"
        aria-label="Million Glow põhilogo"
      >
        {glowDefs}
        {/* Flush-left 52x64 Open Hex emblem (x:0..52, y:0..64) */}
        <g>
          {isDay && dayStarColor && (
            <path
              d={OPEN_HEX_STAR_PATH}
              fill={dayStarColor}
              filter={filterAttr}
              opacity="0.98"
            />
          )}
          <g fill={facetFill} stroke="none" strokeLinejoin="miter">
            <path d={OPEN_HEX_M_PATH} />
            <path d={OPEN_HEX_W_PATH} />
          </g>
        </g>

        {/* Optically centered architectural uppercase wordmark */}
        <text
          x="74"
          y={isLight ? '42.4' : '42.2'}
          fill={ink}
          fontFamily="Montserrat, sans-serif"
          fontSize={isLight ? '29' : '28'}
          fontWeight={isLight ? '300' : '500'}
          letterSpacing={isLight ? '6.4' : '5.6'}
        >
          MILLION GLOW
        </text>
      </svg>
    );
  }

  // Integrated sharp-angled M, N, W architectural vector wordmark (flush-left Open Hex + balanced 21-unit caps)
  if (concept === 'open-hex' && wordmarkStyle === 'sharp-mnw') {
    const isDay = Boolean(dayStarColor);
    const facetFill = isDay ? ink : isDarkStage ? accent : ink;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 344 64"
        className={className}
        role="img"
        aria-label="Million Glow põhilogo teravnurksete M, N ja W tähtedega"
        shapeRendering="geometricPrecision"
      >
        {glowDefs}
        {/* Flush-left 52x64 Open Hex emblem (x:0..52, y:0..64) */}
        <g>
          {isDay && dayStarColor && (
            <path
              d={OPEN_HEX_STAR_PATH}
              fill={dayStarColor}
              filter={filterAttr}
              opacity="0.98"
            />
          )}
          <g fill={facetFill} stroke="none" strokeLinejoin="miter">
            <path d={OPEN_HEX_M_PATH} />
            <path d={OPEN_HEX_W_PATH} />
          </g>
        </g>

        {/* Optically centered MILLION GLOW with standalone sharp-angled M, N, W */}
        <g fill={ink}>
          {/* Sharp-angled standalone M (52x54 -> 23.1x24, centered at y=32) */}
          <path
            d={STANDALONE_M_PATH}
            transform="translate(74, 20) scale(0.4444)"
          />
          {/* I (native x:56..61, y:10..31 -> y:21.5..42.5) */}
          <path d={GROUP4_WORDMARK_PATHS[2]} transform="translate(47.5, 11.5)" />
          {/* L (native x:66..81) */}
          <path d={GROUP4_WORDMARK_PATHS[7]} transform="translate(49, 11.5)" />
          {/* L (native x:85..100) */}
          <path d={GROUP4_WORDMARK_PATHS[8]} transform="translate(50, 11.5)" />
          {/* I (native x:104..109) */}
          <path d={GROUP4_WORDMARK_PATHS[3]} transform="translate(51.5, 11.5)" />
          {/* O (native x:113..134) */}
          <path d={GROUP4_WORDMARK_PATHS[4]} transform="translate(53.5, 11.5)" />
          {/* Sharp-angled N (native x:138..157) */}
          <path d={GROUP4_WORDMARK_PATHS[5]} transform="translate(55.5, 11.5)" />

          {/* G (native x:180..201) */}
          <path d={GROUP4_WORDMARK_PATHS[6]} transform="translate(56.5, 11.5)" />
          {/* L (native x:205..220) */}
          <path d={GROUP4_WORDMARK_PATHS[9]} transform="translate(59, 11.5)" />
          {/* O (native x:222..243) */}
          <path d={GROUP4_WORDMARK_PATHS[10]} transform="translate(61.5, 11.5)" />
          {/* Sharp-angled standalone W (52x54 -> 23.1x24, centered at y=32) */}
          <path
            d={STANDALONE_W_PATH}
            transform="translate(311, 20) scale(0.4444)"
          />
        </g>
      </svg>
    );
  }

  // E (Canonical Default): Refined roof-M & cradle-W (thinned 5.2-unit stems matching ILLION GLO, symmetric y=32 center, generous kerning)
  if (concept === 'open-hex' && wordmarkStyle === 'refined-hex-mw') {
    const isDay = Boolean(dayStarColor);
    const facetFill = isDay ? ink : isDarkStage ? accent : ink;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 368 64"
        className={className}
        role="img"
        aria-label="Million Glow põhilogo korrastatud katus-M ja kiil-W sõnamärgiga"
        shapeRendering="geometricPrecision"
      >
        {glowDefs}
        {/* Flush-left 52x64 Open Hex emblem */}
        <g>
          {isDay && dayStarColor && (
            <path
              d={OPEN_HEX_STAR_PATH}
              fill={dayStarColor}
              filter={filterAttr}
              opacity="0.98"
            />
          )}
          <g fill={facetFill} stroke="none" strokeLinejoin="miter">
            <path d={OPEN_HEX_M_PATH} />
            <path d={OPEN_HEX_W_PATH} />
          </g>
        </g>

        {/* Optically harmonized roof-M, balanced ILLION GLO, symmetric cradle-W (all ~5.0-5.2u stem weight) */}
        <GeometricWordmarkGroup fill={ink} transform="translate(74, 20.5)" />
      </svg>
    );
  }

  // F: Interlocked GLO [★] ILLION (zero double-metaphor — the Open Hex emblem itself is M & W)
  if (concept === 'open-hex' && wordmarkStyle === 'interlocked-glow') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 224 64"
        className={className}
        role="img"
        aria-label="Million Glow sümmeetriline GLO ILLION logo"
        shapeRendering="geometricPrecision"
      >
        {glowDefs}
        <Group6LogoGroup
          wordFill={ink}
          hexFill={animHexFill}
          hexFilter={animHexFilter}
          starFill={animStarFill}
          starFilter={animStarFilter}
        />
      </svg>
    );
  }

  // G: Dual-weight Stone + Light lockup (refined 56-unit Open Hex + Montserrat 500 MILLION / Light 300 GLOW)
  if (concept === 'open-hex' && wordmarkStyle === 'dual-weight') {
    const isDay = Boolean(dayStarColor);
    const facetFill = isDay ? ink : isDarkStage ? accent : ink;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 416 64"
        className={className}
        role="img"
        aria-label="Million Glow kahekaaluline kivi ja valguse põhilogo"
      >
        {glowDefs}
        {/* Slightly calmer 45.5x56 Open Hex flush at x=0, optically balanced with the wordmark */}
        <g transform="translate(0, 4) scale(0.875)">
          {isDay && dayStarColor && (
            <path
              d={OPEN_HEX_STAR_PATH}
              fill={dayStarColor}
              filter={filterAttr}
              opacity="0.98"
            />
          )}
          <g fill={facetFill} stroke="none" strokeLinejoin="miter">
            <path d={OPEN_HEX_M_PATH} />
            <path d={OPEN_HEX_W_PATH} />
          </g>
        </g>

        {/* Dual-weight wordmark: grounded stone MILLION (500) + weightless starlight GLOW (300) */}
        <text
          x="68"
          y="42.2"
          fill={ink}
          fontFamily="Montserrat, sans-serif"
          fontSize="28"
          letterSpacing="5.6"
        >
          <tspan fontWeight="500">MILLION </tspan>
          <tspan fontWeight="300" opacity={isDarkStage ? 0.92 : 0.88}>
            GLOW
          </tspan>
        </text>
      </svg>
    );
  }

  // Classic Open Hex horizontal lockup: exact 1:1 modular scale (Open Hex M & W = 52x31, wordmark M & W = 52x31 — 100% identical)
  if (concept === 'open-hex') {
    const isDay = Boolean(dayStarColor);
    const facetFill = isDay ? ink : isDarkStage ? accent : ink;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 374 64"
        className={className}
        role="img"
        aria-label="Million Glow põhilogo"
        shapeRendering="geometricPrecision"
      >
        {glowDefs}
        {/* Flush-left 52x64 Open Hex emblem (top M = 52x31, bottom W = 52x31) */}
        <g>
          {isDay && dayStarColor && (
            <path
              d={OPEN_HEX_STAR_PATH}
              fill={dayStarColor}
              filter={filterAttr}
              opacity="0.98"
            />
          )}
          <g fill={facetFill} stroke="none" strokeLinejoin="miter">
            <path d={OPEN_HEX_M_PATH} />
            <path d={OPEN_HEX_W_PATH} />
          </g>
        </g>

        {/* Original classic stylized MILLION GLOW wordmark at exact 1:1 scale (M = 52x31, W = 52x31, centered at y=32) */}
        <ClassicGeometricWordmarkGroup
          fill={ink}
          transform="translate(76, 11.5)"
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 460 96"
      className={className}
      role="img"
      aria-label="Million Glow põhilogo"
      shapeRendering="geometricPrecision"
    >
      {glowDefs}
      <g transform="translate(12, 6) scale(0.96)">
        {renderMonogramPaths(
          concept,
          ink,
          accent,
          stoneMuted,
          isDarkStage,
          filterAttr,
          dayStarColor
        )}
      </g>
      <GeometricWordmarkGroup fill={ink} transform="translate(152, 36.5)" />
    </svg>
  );
};

interface SingleLetterVectorSvgProps {
  letter: 'M' | 'W';
  theme: SurfaceTheme;
  glowAccent?: GlowAccent;
  logoInk?: LogoInkTone;
  className?: string;
}

export const SingleLetterVectorSvg: React.FC<SingleLetterVectorSvgProps> = ({
  letter,
  theme,
  glowAccent = 'cyan',
  logoInk = 'black',
  className = '',
}) => {
  const { ink } = getSurfacePalette(
    theme,
    glowAccent,
    undefined,
    'black',
    logoInk
  );
  const pathD = letter === 'M' ? STANDALONE_M_PATH : STANDALONE_W_PATH;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 52 54"
      className={className}
      role="img"
      aria-label={`Million Glow ${letter}-tähe vektor`}
      shapeRendering="geometricPrecision"
    >
      <path d={pathD} fill={ink} />
    </svg>
  );
};

export function downloadSvgElement(
  svgElement: SVGSVGElement | null,
  filename: string
) {
  if (!svgElement) return;
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const serializer = new XMLSerializer();
  const svgString =
    '<?xml version="1.0" encoding="UTF-8"?>\n' + serializer.serializeToString(clone);
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadPngFromSvg(
  svgElement: SVGSVGElement | null,
  filename: string,
  bgColor: string | null = null
) {
  if (!svgElement) return;
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

  const viewBox = clone.getAttribute('viewBox')?.split(' ').map(Number) ?? [
    0, 0, 436, 96,
  ];
  const [, , vbW, vbH] = viewBox;
  const scale = 4;
  const width = vbW * scale;
  const height = vbH * scale;
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      if (bgColor) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) return;
        const pngUrl = URL.createObjectURL(pngBlob);
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `${filename}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(pngUrl);
      }, 'image/png');
    }
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

export async function copySvgElement(
  svgElement: SVGSVGElement | null
): Promise<boolean> {
  if (!svgElement) return false;
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const serializer = new XMLSerializer();
  const svgString =
    '<?xml version="1.0" encoding="UTF-8"?>\n' + serializer.serializeToString(clone);
  try {
    await navigator.clipboard.writeText(svgString);
    return true;
  } catch {
    return false;
  }
}

export async function copyPngFromSvg(
  svgElement: SVGSVGElement | null,
  bgColor: string | null = null
): Promise<boolean> {
  if (!svgElement) return false;
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

  const viewBox = clone.getAttribute('viewBox')?.split(' ').map(Number) ?? [
    0, 0, 436, 96,
  ];
  const [, , vbW, vbH] = viewBox;
  const scale = 4;
  const width = Math.max(1, Math.round(vbW * scale));
  const height = Math.max(1, Math.round(vbH * scale));
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        resolve(false);
        return;
      }
      if (bgColor) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(async (pngBlob) => {
        URL.revokeObjectURL(url);
        if (!pngBlob) {
          resolve(false);
          return;
        }
        try {
          if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': pngBlob }),
            ]);
            resolve(true);
            return;
          }
          resolve(false);
        } catch {
          resolve(false);
        }
      }, 'image/png');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(false);
    };
    img.src = url;
  });
}
