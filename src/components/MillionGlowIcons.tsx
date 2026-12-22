import React from 'react';

export type MillionGlowIconId =
  // Group 1: Brand Character (5)
  | 'premium'
  | 'futuristic'
  | 'calm'
  | 'emotional'
  | 'intelligent'
  // Group 2: Core System (6)
  | 'glow-technology'
  | 'architecture'
  | 'night-experience'
  | 'sustainable'
  | 'innovation'
  | 'atmosphere'
  // Group 3: Material & Architectural Specs (4)
  | 'zero-electricity'
  | 'mineral-grain'
  | 'dark-sky'
  | 'weather-endurance';

export type MillionGlowIconGroup = 'character' | 'core' | 'material';

export interface MillionGlowIconMeta {
  id: MillionGlowIconId;
  code: string;
  group: MillionGlowIconGroup;
  label: string;
  labelEt: string;
  usage: string;
  usageEt: string;
}

export const MILLION_GLOW_ICON_GROUPS: {
  id: MillionGlowIconGroup;
  number: string;
  titleEn: string;
  titleEt: string;
  subtitleEt: string;
}[] = [
  {
    id: 'character',
    number: '01',
    titleEn: 'Brand Character',
    titleEt: 'Brändi iseloom (5)',
    subtitleEt:
      'Million Glow emotsionaalsed ja esteetilised põhiväärtused esitlustes, brändimanifestis ja kampaaniates.',
  },
  {
    id: 'core',
    number: '02',
    titleEn: 'Core System',
    titleEt: 'Põhisüsteem (6)',
    subtitleEt:
      'Kuus põhiteemat tehnoloogia, arhitektuuri, ööelamuse, kestlikkuse, innovatsiooni ja atmosfääri tähistamiseks.',
  },
  {
    id: 'material',
    number: '03',
    titleEn: 'Material & Technical',
    titleEt: 'Materjal ja tehnilised näitajad (4)',
    subtitleEt:
      'Praktilised arhitektuurikoonid näidistahvlitele, tootelehtedele, tehnilistele kaartidele ja pakenditele.',
  },
];

export const MILLION_GLOW_ICONS: MillionGlowIconMeta[] = [
  // 01 Brand Character
  {
    id: 'premium',
    code: 'MG-IC-01',
    group: 'character',
    label: 'PREMIUM',
    labelEt: 'Väärikas materjal',
    usage: 'Architectural quality, bespoke stone craft, luxury positioning',
    usageEt: 'Arhitektuurne kvaliteet, väärikas looduslik materjal, luksuspositsioneering.',
  },
  {
    id: 'futuristic',
    code: 'MG-IC-02',
    group: 'character',
    label: 'FUTURISTIC',
    labelEt: 'Tulevikku vaatav',
    usage: 'Next-generation passive lighting, orbital night aesthetics',
    usageEt: 'Uue põlvkonna passiivne öövalgus ja tulevikuarhitektuur.',
  },
  {
    id: 'calm',
    code: 'MG-IC-03',
    group: 'character',
    label: 'CALM',
    labelEt: 'Rahulik tasakaal',
    usage: 'Glare-free ambiance, visual rest, serene Nordic restraint',
    usageEt: 'Pimestusvaba valgus, visuaalne rahu ja põhjamaine tasakaal.',
  },
  {
    id: 'emotional',
    code: 'MG-IC-04',
    group: 'character',
    label: 'EMOTIONAL',
    labelEt: 'Emotsionaalne elamus',
    usage: 'Sense of wonder, memorable spaces, human connection with night',
    usageEt: 'Imetlus, meeldejäävad hetked ja inimlik side tähistaevaga.',
  },
  {
    id: 'intelligent',
    code: 'MG-IC-05',
    group: 'character',
    label: 'INTELLIGENT',
    labelEt: 'Nutikas inseneeria',
    usage: 'Smart mineral chemistry, engineered passive luminescence',
    usageEt: 'Targalt loodud mineraalkeemia ja hooldusvaba toimivus.',
  },
  // 02 Core System
  {
    id: 'glow-technology',
    code: 'MG-IC-06',
    group: 'core',
    label: 'GLOW TECHNOLOGY',
    labelEt: 'Helendustehnoloogia',
    usage: 'Photoluminescent mineral core, 60° crystal light emission',
    usageEt: 'Fotoluminestsentne mineraaltuum ja 60° kristalli valgusemissioon.',
  },
  {
    id: 'architecture',
    code: 'MG-IC-07',
    group: 'core',
    label: 'ARCHITECTURE',
    labelEt: 'Arhitektuur',
    usage: 'Facades, plinths, interior walls, structural surfaces',
    usageEt: 'Fassaadid, soklid, siseseinad ja arhitektuursed pinnad.',
  },
  {
    id: 'night-experience',
    code: 'MG-IC-08',
    group: 'core',
    label: 'NIGHT EXPERIENCE',
    labelEt: 'Ööelamus',
    usage: 'Dark-sky tourism, pathways, nocturnal hospitality & gardens',
    usageEt: 'Ööturism, aia- ja pargirajad, hotellide ja kodude öine atmosfäär.',
  },
  {
    id: 'sustainable',
    code: 'MG-IC-09',
    group: 'core',
    label: 'SUSTAINABLE',
    labelEt: 'Kestlik lahendus',
    usage: 'Zero-energy cycle, natural minerals, ecological harmony',
    usageEt: 'Loodussõbralik elektrivaba tsükkel ja keskkonnasäästlik materjal.',
  },
  {
    id: 'innovation',
    code: 'MG-IC-10',
    group: 'core',
    label: 'INNOVATION',
    labelEt: 'Innovatsioon',
    usage: 'Material R&D, Million Glow Lab, novel nocturnal design',
    usageEt: 'Materjaliarendus, Million Glow Lab ja uued öödisaini lahendused.',
  },
  {
    id: 'atmosphere',
    code: 'MG-IC-11',
    group: 'core',
    label: 'ATMOSPHERE',
    labelEt: 'Atmosfäär',
    usage: 'Quiet nocturnal horizon, spatial mood, soft ambient starlight',
    usageEt: 'Vaikne öine horisont, ruumimeeleolu ja pehme tähistaeva kuma.',
  },
  // 03 Material & Technical
  {
    id: 'zero-electricity',
    code: 'MG-IC-12',
    group: 'material',
    label: 'ZERO ELECTRICITY',
    labelEt: '0 W elekter',
    usage: 'Charges from daylight, illuminates after dark with no wiring',
    usageEt: 'Laeb päevavalgusest ja helendab pimeduses ilma kaablite ja vooluta.',
  },
  {
    id: 'mineral-grain',
    code: 'MG-IC-13',
    group: 'material',
    label: 'MINERAL GRAIN',
    labelEt: 'Mineraalfraktsioon',
    usage: 'Real 1.00–1.60 mm natural stone & luminous mineral matrix',
    usageEt: 'Ehtne 1,00–1,60 mm looduslik kivikrohv ja helendav mineraaltera.',
  },
  {
    id: 'dark-sky',
    code: 'MG-IC-14',
    group: 'material',
    label: 'DARK-SKY HARMONY',
    labelEt: 'Tähistaeva hoidmine',
    usage: 'Preserves night sky visibility and eliminates light pollution',
    usageEt: 'Hoiab tähistaeva nähtavana ja vähendab valgusreostust.',
  },
  {
    id: 'weather-endurance',
    code: 'MG-IC-15',
    group: 'material',
    label: 'BUILT TO ENDURE',
    labelEt: 'Ilmastikukindel',
    usage: 'Long-term architectural durability across outdoor seasons',
    usageEt: 'Kestev arhitektuurne pind põhjamaise kliima ja aastatepikkuse tsükli jaoks.',
  },
];

interface IconPathSpec {
  /** Primary structural hairline paths */
  primary: string[];
  /** Optional accent hairline paths (falls back to primary stroke when accentColor is omitted) */
  accentPaths?: string[];
  /** Optional accent filled micro-dots (stars, luminous mineral grains) */
  accentDots?: { cx: number; cy: number; r: number }[];
  /** Optional structural circles */
  circles?: { cx: number; cy: number; r: number; accent?: boolean }[];
  /** Optional rotated group paths (e.g. orbital ring) */
  rotated?: {
    transform: string;
    d: string;
    accent?: boolean;
  }[];
}

const ICON_GEOMETRY: Record<MillionGlowIconId, IconPathSpec> = {
  premium: {
    primary: [
      'M9 6.5H23L28 13L16 26.5L4 13L9 6.5Z',
      'M4 13H28',
      'M9 6.5L12.5 13L16 26.5',
      'M23 6.5L19.5 13L16 26.5',
    ],
    accentPaths: ['M12.5 13L16 6.5L19.5 13'],
  },
  futuristic: {
    primary: [],
    circles: [{ cx: 16, cy: 16, r: 7.4 }],
    rotated: [
      {
        transform: 'rotate(-28 16 16)',
        d: 'M22.7 12.8A13 3.7 0 1 1 9.3 12.8',
      },
    ],
    accentPaths: ['M24.8 5.2V8.4', 'M23.2 6.8H26.4'],
  },
  calm: {
    primary: [
      'M5 10.5Q8.67 7.6 12.33 10.5T19.67 10.5T27 10.5',
      'M5 21.5Q8.67 18.6 12.33 21.5T19.67 21.5T27 21.5',
    ],
    accentPaths: ['M5 16Q8.67 13.1 12.33 16T19.67 16T27 16'],
  },
  emotional: {
    primary: [
      'M16 26.2C16 26.2 5.5 19.5 5.5 12.3C5.5 8.6 8.3 6 11.6 6C13.7 6 15.2 7.1 16 8.6C16.8 7.1 18.3 6 20.4 6C23.7 6 26.5 8.6 26.5 12.3C26.5 19.5 16 26.2 16 26.2Z',
    ],
    accentDots: [{ cx: 16, cy: 14.8, r: 1.15 }],
  },
  intelligent: {
    primary: [
      'M15.8 7.6C13.8 5.8 10.5 6.4 9.6 8.8C7.3 9.2 6 11.4 6.7 13.7C5.3 15.3 5.5 18.1 7.3 19.5C7.1 22.1 9.4 24.4 12.1 24.1C13.2 25.4 15 25.5 15.8 24.3V7.6Z',
      'M16.2 7.6C18.2 5.8 21.5 6.4 22.4 8.8C24.7 9.2 26 11.4 25.3 13.7C26.7 15.3 26.5 18.1 24.7 19.5C24.9 22.1 22.6 24.4 19.9 24.1C18.8 25.4 17 25.5 16.2 24.3V7.6Z',
      'M10 12.3C11.6 12.3 12.5 13.4 12.2 14.9',
      'M9.8 18.8C11.4 18.8 12.6 17.8 13.1 16.5',
      'M22 12.3C20.4 12.3 19.5 13.4 19.8 14.9',
      'M22.2 18.8C20.6 18.8 19.4 17.8 18.9 16.5',
    ],
    accentDots: [
      { cx: 16, cy: 11.8, r: 0.95 },
      { cx: 16, cy: 19.8, r: 0.95 },
    ],
  },
  'glow-technology': {
    primary: [
      'M7 12.4V10.6L16 5.4L25 10.6V12.4',
      'M7 19.6V21.4L16 26.6L25 21.4V19.6',
      'M4.5 16H7.2',
      'M24.8 16H27.5',
    ],
    accentPaths: [
      'M16 9.8L17.8 14.2L22.2 16L17.8 17.8L16 22.2L14.2 17.8L9.8 16L14.2 14.2L16 9.8Z',
    ],
  },
  architecture: {
    primary: [
      'M4.5 26.5H27.5',
      'M7 26.5V7.5L15.5 9.5V26.5',
      'M15.5 15.5H23.6C24.5 15.5 25 16.1 25 17V26.5',
      'M10 16H12.5',
      'M10 19.5H12.5',
      'M10 23H12.5',
      'M18.8 26.5V21.6H21.8V26.5',
    ],
    accentPaths: ['M10 12.5H12.5', 'M18.8 18.5H21.8'],
  },
  'night-experience': {
    primary: ['M21.8 19.8A9.2 9.2 0 1 1 14.2 6.8A7.2 7.2 0 0 0 21.8 19.8Z'],
    accentPaths: [
      'M22.5 8.5L23.4 10.6L25.5 11.5L23.4 12.4L22.5 14.5L21.6 12.4L19.5 11.5L21.6 10.6L22.5 8.5Z',
    ],
  },
  sustainable: {
    primary: [
      'M16 5.5C12.6 10 11.8 14.6 12.6 18.2C9.5 17.5 7 19.4 7.6 22.1C8.2 24.6 11.4 25.4 16 23.2C20.6 25.4 23.8 24.6 24.4 22.1C25 19.4 22.5 17.5 19.4 18.2C20.2 14.6 19.4 10 16 5.5Z',
    ],
    accentPaths: ['M16 11.5V26.5', 'M16 18.2L13.5 16', 'M16 20.2L18.5 18'],
  },
  innovation: {
    primary: [
      'M11.6 20.8C11.6 19.1 9.5 17.7 9.5 14.5A6.5 6.5 0 1 1 22.5 14.5C22.5 17.7 20.4 19.1 20.4 20.8',
      'M12.2 20.8H19.8',
      'M12.8 23.4H19.2',
      'M14.2 26H17.8',
    ],
    accentPaths: [
      'M16 20.8V15.2',
      'M14 13.4L16 15.2L18 13.4',
      'M16 4.2V6',
      'M8.6 7.2L9.9 8.5',
      'M23.4 7.2L22.1 8.5',
      'M5.5 14.5H7.2',
      'M24.8 14.5H26.5',
    ],
  },
  atmosphere: {
    primary: [
      'M9.5 20.2H22.8C25.2 20.2 27 18.4 27 16.2C27 14 25.3 12.3 23.2 12.2C22.5 9 19.6 6.8 16.1 6.8C12.4 6.8 9.4 9.5 9 13C6.8 13.3 5 15.1 5 17.2C5 19 6.8 20.2 9.5 20.2Z',
      'M7.5 23.6H14.2',
      'M17.8 23.6H24.5',
    ],
    accentDots: [
      { cx: 10.5, cy: 26.2, r: 0.95 },
      { cx: 16, cy: 26.2, r: 1.05 },
      { cx: 21.5, cy: 26.2, r: 0.95 },
    ],
  },
  'zero-electricity': {
    primary: [
      'M5 17.8H27',
      'M10.5 17.8A5.5 5.5 0 0 1 21.5 17.8',
      'M16 6.5V9.2',
      'M9.2 9.8L11 11.6',
      'M22.8 9.8L21 11.6',
      'M6.2 14.2H8.4',
      'M23.6 14.2H25.8',
    ],
    accentDots: [
      { cx: 9.8, cy: 22.6, r: 1.0 },
      { cx: 16, cy: 24.4, r: 1.2 },
      { cx: 22.2, cy: 22.6, r: 1.0 },
    ],
  },
  'mineral-grain': {
    primary: [
      'M16 5.8L20.5 8.4V13.6L16 16.2L11.5 13.6V8.4L16 5.8Z',
      'M11.5 13.6L16 16.2V21.4L11.5 24L7 21.4V16.2L11.5 13.6Z',
      'M20.5 13.6L25 16.2V21.4L20.5 24L16 21.4V16.2L20.5 13.6Z',
    ],
    accentDots: [{ cx: 16, cy: 11, r: 1.45 }],
  },
  'dark-sky': {
    primary: [
      'M4.5 24Q16 19.6 27.5 24',
      'M6.2 19.8A10.2 10.2 0 0 1 25.8 19.8',
    ],
    accentPaths: [
      'M16 7.4L16.9 9.7L19.2 10.6L16.9 11.5L16 13.8L15.1 11.5L12.8 10.6L15.1 9.7L16 7.4Z',
    ],
    accentDots: [
      { cx: 10.2, cy: 14.5, r: 0.95 },
      { cx: 21.8, cy: 14.2, r: 0.95 },
    ],
  },
  'weather-endurance': {
    primary: [
      'M16 5L25.5 10.5V21.5L16 27L6.5 21.5V10.5L16 5Z',
      'M16 9.6L21.5 12.8V19.2L16 22.4L10.5 19.2V12.8L16 9.6Z',
    ],
    accentDots: [{ cx: 16, cy: 16, r: 1.35 }],
  },
};

export interface MillionGlowIconProps {
  name: MillionGlowIconId;
  size?: number;
  strokeWidth?: number;
  /** Primary stroke color (defaults to currentColor) */
  color?: string;
  /** Optional accent color for the luminous focal element (falls back to color when omitted) */
  accentColor?: string;
  /** Subtle glow halo on the accent element in Night mode */
  glowAccent?: boolean;
  /** Optional construction grid overlay for Brand Book inspection */
  showGrid?: boolean;
  gridColor?: string;
  className?: string;
  ariaLabel?: string;
}

export const MillionGlowIcon: React.FC<MillionGlowIconProps> = ({
  name,
  size = 32,
  strokeWidth = 1.3,
  color = 'currentColor',
  accentColor,
  glowAccent = false,
  showGrid = false,
  gridColor = 'rgba(148, 163, 184, 0.25)',
  className = '',
  ariaLabel,
}) => {
  const spec = ICON_GEOMETRY[name];
  const resolvedAccent = accentColor ?? color;
  const accentFilter =
    glowAccent && accentColor
      ? `drop-shadow(0 0 3px ${accentColor}88)`
      : undefined;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      className={`shrink-0 ${className}`}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      {showGrid && (
        <g stroke={gridColor} strokeWidth="0.35" strokeDasharray="1 1">
          {/* Outer optical safe zone 3px padding (4..28) */}
          <rect x="4" y="4" width="24" height="24" rx="1" />
          {/* Center crosshairs */}
          <line x1="16" y1="0" x2="16" y2="32" />
          <line x1="0" y1="16" x2="32" y2="16" />
          {/* 60° architectural guide circle & diagonals */}
          <circle cx="16" cy="16" r="10.5" />
          <line x1="4" y1="9" x2="28" y2="23" />
          <line x1="28" y1="9" x2="4" y2="23" />
        </g>
      )}

      {/* Primary structural strokes (non-scaling-stroke keeps crisp optical weight across sizes) */}
      <g
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {spec.primary.map((d, i) => (
          <path key={`p-${i}`} d={d} vectorEffect="non-scaling-stroke" />
        ))}
        {spec.circles
          ?.filter((c) => !c.accent)
          .map((c, i) => (
            <circle
              key={`c-${i}`}
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        {spec.rotated
          ?.filter((r) => !r.accent)
          .map((r, i) => (
            <path
              key={`r-${i}`}
              d={r.d}
              transform={r.transform}
              vectorEffect="non-scaling-stroke"
            />
          ))}
      </g>

      {/* Optional luminous focal strokes & starlight micro-points */}
      {(spec.accentPaths?.length ||
        spec.accentDots?.length ||
        spec.circles?.some((c) => c.accent) ||
        spec.rotated?.some((r) => r.accent)) && (
        <g style={accentFilter ? { filter: accentFilter } : undefined}>
          {spec.accentPaths && spec.accentPaths.length > 0 && (
            <g
              stroke={resolvedAccent}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {spec.accentPaths.map((d, i) => (
                <path key={`ap-${i}`} d={d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          )}
          {spec.circles
            ?.filter((c) => c.accent)
            .map((c, i) => (
              <circle
                key={`ac-${i}`}
                cx={c.cx}
                cy={c.cy}
                r={c.r}
                stroke={resolvedAccent}
                strokeWidth={strokeWidth}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          {spec.rotated
            ?.filter((r) => r.accent)
            .map((r, i) => (
              <path
                key={`ar-${i}`}
                d={r.d}
                transform={r.transform}
                stroke={resolvedAccent}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          {spec.accentDots?.map((dot, i) => (
            <circle
              key={`ad-${i}`}
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill={resolvedAccent}
            />
          ))}
        </g>
      )}
    </svg>
  );
};

/**
 * Generates clean standalone SVG file markup for copying or downloading any icon.
 */
export function getMillionGlowIconSvgMarkup(
  name: MillionGlowIconId,
  options: {
    color?: string;
    accentColor?: string;
    strokeWidth?: number;
    size?: number;
  } = {}
): string {
  const {
    color = '#F2F2EE',
    accentColor,
    strokeWidth = 1.3,
    size = 32,
  } = options;
  const spec = ICON_GEOMETRY[name];
  const resolvedAccent = accentColor ?? color;

  const primaryEls: string[] = [
    ...spec.primary.map((d) => `    <path d="${d}" vector-effect="non-scaling-stroke" />`),
    ...(spec.circles ?? [])
      .filter((c) => !c.accent)
      .map((c) => `    <circle cx="${c.cx}" cy="${c.cy}" r="${c.r}" vector-effect="non-scaling-stroke" />`),
    ...(spec.rotated ?? [])
      .filter((r) => !r.accent)
      .map((r) => `    <path d="${r.d}" transform="${r.transform}" vector-effect="non-scaling-stroke" />`),
  ];

  const accentEls: string[] = [
    ...(spec.accentPaths ?? []).map((d) => `    <path d="${d}" vector-effect="non-scaling-stroke" />`),
    ...(spec.circles ?? [])
      .filter((c) => c.accent)
      .map((c) => `    <circle cx="${c.cx}" cy="${c.cy}" r="${c.r}" vector-effect="non-scaling-stroke" />`),
    ...(spec.rotated ?? [])
      .filter((r) => r.accent)
      .map((r) => `    <path d="${r.d}" transform="${r.transform}" vector-effect="non-scaling-stroke" />`),
  ];

  const dotEls: string[] = (spec.accentDots ?? []).map(
    (dot) => `  <circle cx="${dot.cx}" cy="${dot.cy}" r="${dot.r}" fill="${resolvedAccent}" />`
  );

  const lines: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}" fill="none">`,
    `  <g stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">`,
    ...primaryEls,
    `  </g>`,
  ];

  if (accentEls.length > 0) {
    lines.push(
      `  <g stroke="${resolvedAccent}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">`,
      ...accentEls,
      `  </g>`
    );
  }
  if (dotEls.length > 0) {
    lines.push(...dotEls);
  }
  lines.push(`</svg>`);

  return lines.join('\n');
}

export function downloadMillionGlowIconSvg(
  name: MillionGlowIconId,
  options: {
    color?: string;
    accentColor?: string;
    strokeWidth?: number;
    suffix?: string;
  } = {}
): void {
  const markup = getMillionGlowIconSvgMarkup(name, {
    color: options.color,
    accentColor: options.accentColor,
    strokeWidth: options.strokeWidth,
    size: 64,
  });
  const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `million-glow-icon-${name}${options.suffix ? `-${options.suffix}` : ''}.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadMillionGlowIconSprite(options: {
  color?: string;
  accentColor?: string;
  strokeWidth?: number;
} = {}): void {
  const { color = '#F2F2EE', accentColor, strokeWidth = 1.3 } = options;
  const resolvedAccent = accentColor ?? color;

  const symbols = MILLION_GLOW_ICONS.map((icon) => {
    const spec = ICON_GEOMETRY[icon.id];
    const parts: string[] = [
      `    <g stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">`,
      ...spec.primary.map((d) => `      <path d="${d}" vector-effect="non-scaling-stroke" />`),
      ...(spec.circles ?? [])
        .filter((c) => !c.accent)
        .map((c) => `      <circle cx="${c.cx}" cy="${c.cy}" r="${c.r}" vector-effect="non-scaling-stroke" />`),
      ...(spec.rotated ?? [])
        .filter((r) => !r.accent)
        .map((r) => `      <path d="${r.d}" transform="${r.transform}" vector-effect="non-scaling-stroke" />`),
      `    </g>`,
    ];
    if (spec.accentPaths && spec.accentPaths.length > 0) {
      parts.push(
        `    <g stroke="${resolvedAccent}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">`,
        ...spec.accentPaths.map((d) => `      <path d="${d}" vector-effect="non-scaling-stroke" />`),
        `    </g>`
      );
    }
    if (spec.accentDots && spec.accentDots.length > 0) {
      parts.push(
        ...spec.accentDots.map(
          (dot) =>
            `    <circle cx="${dot.cx}" cy="${dot.cy}" r="${dot.r}" fill="${resolvedAccent}" />`
        )
      );
    }
    return `  <symbol id="mg-icon-${icon.id}" viewBox="0 0 32 32">\n${parts.join('\n')}\n  </symbol>`;
  });

  const spriteMarkup = [
    `<!-- Million Glow Official Icon System (15 Icons · 32x32 Architectural Grid) -->`,
    `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">`,
    ...symbols,
    `</svg>`,
  ].join('\n');

  const blob = new Blob([spriteMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'million-glow-icon-system-sprite.svg';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
