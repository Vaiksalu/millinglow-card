import {
  CARD_GLOW_PALETTES,
  CARD_LOGO_LOCKUPS,
  CARD_MOTIF_SPECS,
  CardCopyConfig,
  CardGlowPaletteId,
  CardLogoLockupId,
  CardMotifId,
  GREETING_CARD_PRESETS,
} from '../data/greetingCardPresets';

export interface PublicCardConfig {
  presetId: string;
  paletteId: CardGlowPaletteId;
  motifId: CardMotifId;
  logoLockup: CardLogoLockupId;
  copy: CardCopyConfig;
}

const SLUG_TO_PRESET: Record<string, string> = {
  joulud: 'crystal-spruce-wish',
  christmas: 'crystal-spruce-wish',
  'joulud-en': 'christmas-en',
  'joulud-et': 'christmas-et',
  'uus-aasta': 'new-year-reel',
  vip: 'vip-reveal',
};

const PRESET_TO_SLUG: Record<string, string> = {
  'crystal-spruce-wish': 'joulud',
  'christmas-en': 'joulud-en',
  'christmas-et': 'joulud-et',
  'new-year-reel': 'uus-aasta',
  'vip-reveal': 'vip',
};

function toBase64UrlUtf8(json: string): string {
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64UrlUtf8(token: string): string | null {
  try {
    const padded = token.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (padded.length % 4)) % 4;
    const binary = atob(padded + '='.repeat(padLen));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

export function hasPublicCardQuery(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.has('kaart') || params.has('card');
}

export function parsePublicCardFromSearch(search: string): PublicCardConfig | null {
  const params = new URLSearchParams(search);
  const rawSlug = params.get('kaart') ?? params.get('card');
  if (rawSlug === null) return null;

  const normalizedSlug = rawSlug.trim().toLowerCase();
  const mappedPresetId = SLUG_TO_PRESET[normalizedSlug] ?? normalizedSlug;
  const preset =
    GREETING_CARD_PRESETS.find((p) => p.id === mappedPresetId) ??
    GREETING_CARD_PRESETS[0];

  let paletteId: CardGlowPaletteId = preset.defaultPalette;
  let motifId: CardMotifId = preset.defaultMotif;
  let logoLockup: CardLogoLockupId = preset.defaultLogoLockup;
  let copy: CardCopyConfig = { ...preset.copy };

  const encoded = params.get('d');
  if (encoded) {
    const decodedJson = fromBase64UrlUtf8(encoded);
    if (decodedJson) {
      try {
        const parsed = JSON.parse(decodedJson) as Partial<{
          p: string;
          m: string;
          l: string;
          c: Partial<CardCopyConfig>;
        }>;
        if (parsed.p && CARD_GLOW_PALETTES.some((x) => x.id === parsed.p)) {
          paletteId = parsed.p as CardGlowPaletteId;
        }
        if (parsed.m && CARD_MOTIF_SPECS.some((x) => x.id === parsed.m)) {
          motifId = parsed.m as CardMotifId;
        }
        if (parsed.l && CARD_LOGO_LOCKUPS.some((x) => x.id === parsed.l)) {
          logoLockup = parsed.l as CardLogoLockupId;
        }
        if (parsed.c && typeof parsed.c === 'object') {
          const c = parsed.c;
          copy = {
            ...copy,
            ...(typeof c.openingLine === 'string' ? { openingLine: c.openingLine } : {}),
            ...(typeof c.buttonLabel === 'string' ? { buttonLabel: c.buttonLabel } : {}),
            ...(typeof c.resetLabel === 'string' ? { resetLabel: c.resetLabel } : {}),
            ...(typeof c.eyebrow === 'string' ? { eyebrow: c.eyebrow } : {}),
            ...(typeof c.paragraph1 === 'string' ? { paragraph1: c.paragraph1 } : {}),
            ...(typeof c.paragraph2 === 'string' ? { paragraph2: c.paragraph2 } : {}),
            ...(typeof c.closingHighlight === 'string'
              ? { closingHighlight: c.closingHighlight }
              : {}),
            ...(typeof c.signOff === 'string' ? { signOff: c.signOff } : {}),
            ...(typeof c.senderName === 'string' ? { senderName: c.senderName } : {}),
            ...(typeof c.headlineFirst === 'boolean'
              ? { headlineFirst: c.headlineFirst }
              : {}),
          };
        }
      } catch {
        // Ignore malformed overrides and fall back cleanly to preset
      }
    }
  }

  return {
    presetId: preset.id,
    paletteId,
    motifId,
    logoLockup,
    copy,
  };
}

export function buildPublicCardUrl(
  baseOriginAndPath: string,
  config: PublicCardConfig
): string {
  const preset =
    GREETING_CARD_PRESETS.find((p) => p.id === config.presetId) ??
    GREETING_CARD_PRESETS[0];
  const slug = PRESET_TO_SLUG[preset.id] ?? preset.id;

  const overrides: {
    p?: CardGlowPaletteId;
    m?: CardMotifId;
    l?: CardLogoLockupId;
    c?: Partial<CardCopyConfig>;
  } = {};

  if (config.paletteId !== preset.defaultPalette) {
    overrides.p = config.paletteId;
  }
  if (config.motifId !== preset.defaultMotif) {
    overrides.m = config.motifId;
  }
  if (config.logoLockup !== preset.defaultLogoLockup) {
    overrides.l = config.logoLockup;
  }

  const copyDiff: Partial<CardCopyConfig> = {};
  const copyKeys: (keyof CardCopyConfig)[] = [
    'openingLine',
    'buttonLabel',
    'resetLabel',
    'eyebrow',
    'paragraph1',
    'paragraph2',
    'closingHighlight',
    'signOff',
    'senderName',
    'headlineFirst',
  ];
  for (const key of copyKeys) {
    if (config.copy[key] !== preset.copy[key]) {
      (copyDiff as Record<string, unknown>)[key] = config.copy[key];
    }
  }
  if (Object.keys(copyDiff).length > 0) {
    overrides.c = copyDiff;
  }

  const cleanBase = baseOriginAndPath.replace(/\/+$/, '');
  const query = new URLSearchParams();
  query.set('kaart', slug);

  if (Object.keys(overrides).length > 0) {
    query.set('d', toBase64UrlUtf8(JSON.stringify(overrides)));
  }

  return `${cleanBase}/?${query.toString()}`;
}
