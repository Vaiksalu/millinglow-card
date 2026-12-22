import { useMemo } from 'react';
import {
  getGlowHex,
  getLogoInkHex,
  getNightSurfaceHex,
  GLOW_ACCENTS,
} from '../MillionGlowLogos';
import { useMillionGlowStore } from '../../context/MillionGlowStore';

export type ViewportTier = 'desktop' | 'tablet' | 'mobile';

export interface BrandThemeTokens {
  isNight: boolean;
  bg: string;
  /** Primary deep dark band (#050505 Obsidian in Night, #F4F4F0 Warm Stone in Day) */
  bandObsidian: string;
  /** Secondary architectural dark band (#101820 Midnight in Night, #ECECE6 Tinted Stone in Day) */
  bandMidnight: string;
  /** Elevated surface card placed on an Obsidian band */
  surface: string;
  /** Elevated surface card placed on a Midnight band */
  surfaceOnMidnight: string;
  surfaceAlt: string;
  headerBg: string;
  text: string;
  muted: string;
  subtle: string;
  border: string;
  borderStrong: string;
  accent: string;
  nightAccent: string;
  dayAccent: string;
  ctaBg: string;
  ctaText: string;
  glowCode: string;
  glowLabel: string;
  nightBgHex: string;
  logoInkHex: string;
}

export function useBrandTheme(): BrandThemeTokens {
  const { theme, nightSurface, logoInk, glowAccent } = useMillionGlowStore();

  return useMemo(() => {
    const isNight = theme === 'night';
    const nightBgHex = getNightSurfaceHex(nightSurface);
    const logoInkHex = getLogoInkHex(logoInk);
    const nightAccent = getGlowHex(glowAccent, 'night');
    const dayAccent = getGlowHex(glowAccent, 'day');
    const glowMeta =
      GLOW_ACCENTS.find((g) => g.id === glowAccent) ?? GLOW_ACCENTS[0];

    if (isNight) {
      return {
        isNight: true,
        bg: '#101820',
        bandObsidian: '#101820',
        bandMidnight: '#0B1118',
        surface: '#16212C',
        surfaceOnMidnight: '#121B25',
        surfaceAlt: '#0D141C',
        headerBg: 'rgba(16, 24, 32, 0.90)',
        text: '#F4F4F0',
        muted: '#A9B4C2',
        subtle: '#8491A2',
        border: 'rgba(255, 255, 255, 0.11)',
        borderStrong: 'rgba(244, 244, 240, 0.26)',
        accent: nightAccent,
        nightAccent,
        dayAccent,
        ctaBg: nightAccent,
        ctaText: '#050505',
        glowCode: glowMeta.code,
        glowLabel: glowMeta.label,
        nightBgHex: '#101820',
        logoInkHex,
      };
    }

    return {
      isNight: false,
      bg: '#F4F4F0',
      bandObsidian: '#F4F4F0',
      bandMidnight: '#ECECE6',
      surface: '#FAF9F5',
      surfaceOnMidnight: '#F7F7F3',
      surfaceAlt: '#ECECE6',
      headerBg: 'rgba(244, 244, 240, 0.90)',
      text: logoInkHex,
      muted: '#3A3D40',
      subtle: '#60646B',
      border: 'rgba(16, 24, 32, 0.10)',
      borderStrong: 'rgba(16, 24, 32, 0.42)',
      accent: dayAccent,
      nightAccent,
      dayAccent,
      ctaBg: '#101820',
      ctaText: '#F4F4F0',
      glowCode: glowMeta.code,
      glowLabel: glowMeta.label,
      nightBgHex,
      logoInkHex,
    };
  }, [theme, nightSurface, logoInk, glowAccent]);
}
