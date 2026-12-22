import React from 'react';

// Exact master vector geometry imported from the Million Glow Figma SVG assets:
// - Vector__9 / Vector__6 (52x54): Standalone M and mirrored W
// - Vector__7 / Vector__8 (52x31): Top M and bottom W halves of Open Hex
// - Group_6 (223x64): Interlocked GLO [M/W] ILLION composition
// - Group_4 (298x41): Horizontal MILLION GLOW wordmark

export const STANDALONE_M_PATH =
  'M26 16L52 0V54L41 47V21L26 29L11 21V47L0 54V0L26 16Z';
export const STANDALONE_W_PATH =
  'M26 38L0 54V0L11 7V33L26 25L41 33V7L52 0V54L26 38Z';

// 52x64 Open Hex M (top y:0..31) & W (bottom y:33..64) + enclosed 6-pointed star
export const OPEN_HEX_M_PATH =
  'M26 0L52 16V31L41 24V13L26 21L11 13V24L0 31V16L26 0Z';
export const OPEN_HEX_W_PATH =
  'M26 64L0 48V33L11 40V51L26 43L41 51V40L52 33L52 48L26 64Z';
export const OPEN_HEX_STAR_PATH =
  'M52 32L41 40V51L26 43L11 51V40L0 32L11 24V13L26 21L41 13V24Z';

// Exact G, L, O, I, N glyphs from Group_4 (298x41) & Group_6 (223x64)
// Height 21 units (y=10..31 in Group_4; y=10..31 for ILLION & y=33..54 for GLO in Group_6)
export const GROUP6_M_PATH =
  'M92 0L118 16V31L107 24V13L92 21L77 13V24L66 31V16L92 0Z';
export const GROUP6_W_PATH =
  'M92 64L66 48V33L77 40V51L92 43L107 51V40L118 33L118 48L92 64Z';
export const GROUP6_STAR_PATH =
  'M118 32L107 40V51L92 43L77 51V40L66 32L77 24V13L92 21L107 13V24Z';

export const GROUP6_ILLION_PATHS: string[] = [
  'M122 10H127V31H122V10Z',
  'M132 10H137V25.9688H147V31H132V10Z',
  'M151 10H156V25.9688H166V31H151V10Z',
  'M170 10H175V31H170V10Z',
  'M189.5 10C186.715 10 184.045 11.1062 182.075 13.0754C180.106 15.0445 179 17.7152 179 20.5C179 23.2848 180.106 25.9555 182.075 27.9246C184.045 29.8938 186.715 31 189.5 31C192.285 31 194.955 29.8938 196.925 27.9246C198.894 25.9555 200 23.2848 200 20.5C200 17.7152 198.894 15.0445 196.925 13.0754C194.955 11.1062 192.285 10 189.5 10ZM189.5 14.83C191.004 14.83 192.446 15.4274 193.509 16.4907C194.573 17.554 195.17 18.9962 195.17 20.5C195.17 22.0038 194.573 23.446 193.509 24.5093C192.446 25.5726 191.004 26.17 189.5 26.17C187.996 26.17 186.554 25.5726 185.491 24.5093C184.427 23.446 183.83 22.0038 183.83 20.5C183.83 18.9962 184.427 17.554 185.491 16.4907C186.554 15.4274 187.996 14.83 189.5 14.83Z',
  'M204 31V10L218 21V10L220 10L223 10V31L209 20V31H206.5L204 31Z',
];

export const GROUP6_GLO_PATHS: string[] = [
  'M18.9651 37.2878C17.4498 35.2229 15.232 33.7831 12.7292 33.2394C10.2263 32.6956 7.61107 33.0854 5.37558 34.3354C3.14009 35.5854 1.43856 37.6093 0.591239 40.0263C-0.256081 42.4433 -0.190757 45.0867 0.774918 47.4589C1.74059 49.8311 3.54002 51.7685 5.83452 52.9066C8.12902 54.0446 10.7604 54.3047 13.2333 53.638C15.7062 52.9713 17.8502 51.4237 19.2616 49.2865C20.6731 47.1493 21.2548 44.5699 20.8971 42.0338H10.6911V46.2338H16.0251C15.4709 47.3218 14.5803 48.2018 13.4857 48.7429C12.3912 49.284 11.1512 49.4574 9.95017 49.2371C8.74918 49.0169 7.65138 48.4149 6.82005 47.5206C5.98872 46.6263 5.46829 45.4875 5.33618 44.2737C5.20406 43.0598 5.46731 41.8357 6.08677 40.7835C6.70623 39.7313 7.64881 38.9072 8.77429 38.4338C9.89977 37.9603 11.148 37.8628 12.3334 38.1558C13.5187 38.4487 14.5778 39.1165 15.3531 40.0598L18.9651 37.2878Z',
  'M25 33H30V48.9688H40V54H25V33Z',
  'M52.5 33C49.7152 33 47.0445 34.1062 45.0754 36.0754C43.1062 38.0445 42 40.7152 42 43.5C42 46.2848 43.1062 48.9555 45.0754 50.9246C47.0445 52.8938 49.7152 54 52.5 54C55.2848 54 57.9555 52.8938 59.9246 50.9246C61.8938 48.9555 63 46.2848 63 43.5C63 40.7152 61.8938 38.0445 59.9246 36.0754C57.9555 34.1062 55.2848 33 52.5 33ZM52.5 37.83C54.0038 37.83 55.446 38.4274 56.5093 39.4907C57.5726 40.554 58.17 41.9962 58.17 43.5C58.17 45.0038 57.5726 46.446 56.5093 47.5093C55.446 48.5726 54.0038 49.17 52.5 49.17C50.9962 49.17 49.554 48.5726 48.4907 47.5093C47.4274 46.446 46.83 45.0038 46.83 43.5C46.83 41.9962 47.4274 40.554 48.4907 39.4907C49.554 38.4274 50.9962 37.83 52.5 37.83Z',
];

// Exact horizontal MILLION GLOW wordmark paths from Group_4 (298x41)
export const GROUP4_WORDMARK_PATHS: string[] = [
  'M26 0L52 16V31L41 24V13L26 21L11 13V24L0 31V16L26 0Z',
  'M272 41L246 25V10L257 17V28L272 20L287 28V17L298 10V25L272 41Z',
  'M56 10H61V31H56V10Z',
  'M104 10H109V31H104V10Z',
  'M123.5 10C120.715 10 118.045 11.1062 116.075 13.0754C114.106 15.0445 113 17.7152 113 20.5C113 23.2848 114.106 25.9555 116.075 27.9246C118.045 29.8938 120.715 31 123.5 31C126.285 31 128.955 29.8938 130.925 27.9246C132.894 25.9555 134 23.2848 134 20.5C134 17.7152 132.894 15.0445 130.925 13.0754C128.955 11.1062 126.285 10 123.5 10ZM123.5 14.83C125.004 14.83 126.446 15.4274 127.509 16.4907C128.573 17.554 129.17 18.9962 129.17 20.5C129.17 22.0038 128.573 23.446 127.509 24.5093C126.446 25.5726 125.004 26.17 123.5 26.17C121.996 26.17 120.554 25.5726 119.491 24.5093C118.427 23.446 117.83 22.0038 117.83 20.5C117.83 18.9962 118.427 17.554 119.491 16.4907C120.554 15.4274 121.996 14.83 123.5 14.83Z',
  'M138 31V10L152 21V10L154 10L157 10V31L143 20V31H140.5L138 31Z',
  'M198.965 14.2878C197.45 12.2229 195.232 10.7831 192.729 10.2394C190.226 9.69563 187.611 10.0854 185.376 11.3354C183.14 12.5854 181.439 14.6093 180.591 17.0263C179.744 19.4433 179.809 22.0867 180.775 24.4589C181.741 26.8311 183.54 28.7685 185.835 29.9066C188.129 31.0446 190.76 31.3047 193.233 30.638C195.706 29.9713 197.85 28.4237 199.262 26.2865C200.673 24.1493 201.255 21.5699 200.897 19.0338H190.691V23.2338H196.025C195.471 24.3218 194.58 25.2018 193.486 25.7429C192.391 26.284 191.151 26.4574 189.95 26.2371C188.749 26.0169 187.651 25.4149 186.82 24.5206C185.989 23.6263 185.468 22.4875 185.336 21.2737C185.204 20.0598 185.467 18.8357 186.087 17.7835C186.706 16.7313 187.649 15.9072 188.774 15.4338C189.9 14.9603 191.148 14.8628 192.333 15.1558C193.519 15.4487 194.578 16.1165 195.353 17.0598L198.965 14.2878Z',
  'M66 10H71V25.9688H81V31H66V10Z',
  'M85 10H90V25.9688H100V31H85V10Z',
  'M205 10H210V25.9688H220V31H205V10Z',
  'M232.5 10C229.715 10 227.045 11.1062 225.075 13.0754C223.106 15.0445 222 17.7152 222 20.5C222 23.2848 223.106 25.9555 225.075 27.9246C227.045 29.8938 229.715 31 232.5 31C235.285 31 237.955 29.8938 239.925 27.9246C241.894 25.9555 243 23.2848 243 20.5C243 17.7152 241.894 15.0445 239.925 13.0754C237.955 11.1062 235.285 10 232.5 10ZM232.5 14.83C234.004 14.83 235.446 15.4274 236.509 16.4907C237.573 17.554 238.17 18.9962 238.17 20.5C238.17 22.0038 237.573 23.446 236.509 24.5093C235.446 25.5726 234.004 26.17 232.5 26.17C230.996 26.17 229.554 25.5726 228.491 24.5093C227.427 23.446 226.83 22.0038 226.83 20.5C226.83 18.9962 227.427 17.554 228.491 16.4907C229.554 15.4274 230.996 14.83 232.5 14.83Z',
];

export const GROUP4_MILLION_PATHS: string[] = [
  GROUP4_WORDMARK_PATHS[0],
  GROUP4_WORDMARK_PATHS[2],
  GROUP4_WORDMARK_PATHS[3],
  GROUP4_WORDMARK_PATHS[4],
  GROUP4_WORDMARK_PATHS[5],
  GROUP4_WORDMARK_PATHS[7],
  GROUP4_WORDMARK_PATHS[8],
];

export const GROUP4_GLOW_PATHS: string[] = [
  GROUP4_WORDMARK_PATHS[1],
  GROUP4_WORDMARK_PATHS[6],
  GROUP4_WORDMARK_PATHS[9],
  GROUP4_WORDMARK_PATHS[10],
];

export interface GlyphPathSpec {
  d: string;
  transform?: string;
}

// Canonical Million Glow harmonized roof-M & cradle-W wordmark (283x23 local space, ~5.0-5.2u stem weight)
export const REFINED_ROOF_M_PATH =
  'M17 0L34 10V23L28.8 19.8V11.6L17 17.6L5.2 11.6V19.8L0 23V10L17 0Z';
export const REFINED_CRADLE_W_PATH =
  'M17 23L0 13V0L5.2 3.2V11.4L17 5.4L28.8 11.4V3.2L34 0V13L17 23Z';

export const REFINED_MILLION_GLYPHS: GlyphPathSpec[] = [
  { d: REFINED_ROOF_M_PATH },
  { d: GROUP4_WORDMARK_PATHS[2], transform: 'translate(-15, -9)' },
  { d: GROUP4_WORDMARK_PATHS[7], transform: 'translate(-13.5, -9)' },
  { d: GROUP4_WORDMARK_PATHS[8], transform: 'translate(-12.5, -9)' },
  { d: GROUP4_WORDMARK_PATHS[3], transform: 'translate(-11, -9)' },
  { d: GROUP4_WORDMARK_PATHS[4], transform: 'translate(-9, -9)' },
  { d: GROUP4_WORDMARK_PATHS[5], transform: 'translate(-7, -9)' },
];

export const REFINED_GLOW_GLYPHS: GlyphPathSpec[] = [
  { d: GROUP4_WORDMARK_PATHS[6], transform: 'translate(-6, -9)' },
  { d: GROUP4_WORDMARK_PATHS[9], transform: 'translate(-3.5, -9)' },
  { d: GROUP4_WORDMARK_PATHS[10], transform: 'translate(-1, -9)' },
  { d: REFINED_CRADLE_W_PATH, transform: 'translate(249, 0)' },
];

export const REFINED_WORDMARK_GLYPHS: GlyphPathSpec[] = [
  ...REFINED_MILLION_GLYPHS,
  ...REFINED_GLOW_GLYPHS,
];

interface WordmarkSvgProps {
  fill: string;
  mwFill?: string;
  transform?: string;
}

export const ClassicGeometricWordmarkGroup: React.FC<WordmarkSvgProps> = ({
  fill,
  transform,
}) => (
  <g transform={transform} fill={fill}>
    {GROUP4_WORDMARK_PATHS.map((d, idx) => (
      <path key={idx} d={d} />
    ))}
  </g>
);

export const GeometricWordmarkGroup: React.FC<WordmarkSvgProps> = ({
  fill,
  transform,
}) => (
  <g transform={transform} fill={fill}>
    {REFINED_WORDMARK_GLYPHS.map((glyph, idx) => (
      <path key={idx} d={glyph.d} transform={glyph.transform} />
    ))}
  </g>
);

export const AwakeWordmarkGroup: React.FC<WordmarkSvgProps> = ({
  fill,
  transform,
}) => (
  <g transform={transform} fill={fill}>
    {REFINED_WORDMARK_GLYPHS.map((glyph, idx) => (
      <path key={idx} d={glyph.d} transform={glyph.transform} />
    ))}
  </g>
);

// Horizontal MILLION GLOW wordmark built with the pure 52x54 M & W letter vectors (Vector__9)
export const PURE_MW_ILLION_PATHS = GROUP4_WORDMARK_PATHS.slice(2, 6).concat(
  GROUP4_WORDMARK_PATHS.slice(7, 9)
);
export const PURE_MW_GLO_PATHS = [
  GROUP4_WORDMARK_PATHS[6],
  GROUP4_WORDMARK_PATHS[9],
  GROUP4_WORDMARK_PATHS[10],
];

export const PureMWWordmarkGroup: React.FC<WordmarkSvgProps> = ({
  fill,
  mwFill,
  transform,
}) => (
  <g transform={transform}>
    <path
      d={STANDALONE_M_PATH}
      transform="translate(0, 5.92) scale(0.54)"
      fill={mwFill ?? fill}
    />
    <g transform="translate(-22.5, 0)" fill={fill}>
      {PURE_MW_ILLION_PATHS.map((d, idx) => (
        <path key={`i-${idx}`} d={d} />
      ))}
    </g>
    <g transform="translate(-23.5, 0)" fill={fill}>
      {PURE_MW_GLO_PATHS.map((d, idx) => (
        <path key={`g-${idx}`} d={d} />
      ))}
    </g>
    <path
      d={STANDALONE_W_PATH}
      transform="translate(225, 5.92) scale(0.54)"
      fill={mwFill ?? fill}
    />
  </g>
);

interface Group6LogoGroupProps {
  wordFill: string;
  hexFill: string;
  hexFilter?: string;
  starFill?: string;
  starFilter?: string;
  transform?: string;
}

export const Group6LogoGroup: React.FC<Group6LogoGroupProps> = ({
  wordFill,
  hexFill,
  hexFilter,
  starFill,
  starFilter,
  transform,
}) => (
  <g transform={transform}>
    {starFill && (
      <path
        d={GROUP6_STAR_PATH}
        fill={starFill}
        filter={starFilter}
        opacity="0.98"
      />
    )}
    <g fill={hexFill} filter={hexFilter}>
      <path d={GROUP6_M_PATH} />
      <path d={GROUP6_W_PATH} />
    </g>
    <g fill={wordFill}>
      {GROUP6_ILLION_PATHS.map((d, idx) => (
        <path key={`g6-i-${idx}`} d={d} />
      ))}
      {GROUP6_GLO_PATHS.map((d, idx) => (
        <path key={`g6-g-${idx}`} d={d} />
      ))}
    </g>
  </g>
);

export interface MWStarSwatchIconProps {
  /** Phosphor glow color hex for the glowing M and W letterforms */
  glowColor: string;
  /** Render tri-tone spectrum gradient (Meadow + Lagoon + Deep Blue) for mixed tones */
  isMix?: boolean;
  /** Add subtle phosphor glow aura to M and W when selected */
  active?: boolean;
  /** Optional custom color for the center star (defaults to #050505 like the official logo) */
  frameColor?: string;
  /** Icon height in pixels (width scales proportionally 52:64) */
  size?: number;
  className?: string;
}

/**
 * Derived 60° 6-pointed star crystal swatch mark for glow-tone & color pickers.
 * Shares exact geometric DNA with the Million Glow logo without repeating the full M/W emblem.
 */
export const MWStarSwatchIcon: React.FC<MWStarSwatchIconProps> = ({
  glowColor,
  isMix = false,
  active = false,
  size = 15,
  className = '',
}) => {
  const gradId = React.useId();
  const width = Math.round((size * 52) / 64);
  const starFill = isMix ? `url(#${gradId})` : glowColor;

  return (
    <svg
      viewBox="0 0 52 64"
      width={width}
      height={size}
      className={`shrink-0 overflow-visible transition-transform duration-200 ${
        active ? 'scale-110' : ''
      } ${className}`}
      aria-hidden="true"
    >
      {isMix && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4EF58A" />
            <stop offset="50%" stopColor="#38F2FF" />
            <stop offset="100%" stopColor="#6C90FF" />
          </linearGradient>
        </defs>
      )}
      <path
        d={OPEN_HEX_STAR_PATH}
        fill={starFill}
        opacity={active ? 1 : 0.88}
        style={
          active
            ? {
                filter: `drop-shadow(0 0 4px ${
                  isMix ? '#38F2FF' : glowColor
                })`,
              }
            : undefined
        }
      />
    </svg>
  );
};

