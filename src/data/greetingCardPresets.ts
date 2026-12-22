export type CardAspectId = '4:5' | '9:16' | '1:1' | '16:9';

export type CardGlowPaletteId =
  | 'tri-mix'
  | 'cyan'
  | 'green'
  | 'blue'
  | 'winter-gold';

export type CardMotifId =
  | 'crystal-spruce'
  | 'pine-constellation'
  | 'aurora-forest'
  | 'snowglobe-orb'
  | 'hex-portal';

export type CardLogoLockupId = 'horizontal' | 'stacked' | 'group6';

export interface CardCopyConfig {
  openingLine: string;
  buttonLabel: string;
  resetLabel: string;
  eyebrow: string;
  paragraph1: string;
  paragraph2: string;
  closingHighlight: string;
  signOff: string;
  senderName: string;
  headlineFirst?: boolean;
}

export interface CardTemplatePreset {
  id: string;
  name: string;
  category: string;
  description: string;
  defaultAspect: CardAspectId;
  defaultPalette: CardGlowPaletteId;
  defaultMotif: CardMotifId;
  defaultLogoLockup: CardLogoLockupId;
  copy: CardCopyConfig;
}

export interface CardAspectSpec {
  id: CardAspectId;
  label: string;
  usage: string;
  width: number;
  height: number;
  cssAspect: string;
}

export const CARD_ASPECT_SPECS: CardAspectSpec[] = [
  {
    id: '4:5',
    label: '4:5 Kaart',
    usage: 'E-kaart · Instagram',
    width: 1080,
    height: 1350,
    cssAspect: '4 / 5',
  },
  {
    id: '9:16',
    label: '9:16 Reel / Story',
    usage: 'TikTok · IG Reels · Shorts',
    width: 1080,
    height: 1920,
    cssAspect: '9 / 16',
  },
  {
    id: '1:1',
    label: '1:1 Ruut',
    usage: 'LinkedIn · Sotsiaalmeedia',
    width: 1080,
    height: 1080,
    cssAspect: '1 / 1',
  },
  {
    id: '16:9',
    label: '16:9 Laiekraan',
    usage: 'E-kirja päis · Esitlus · Video',
    width: 1600,
    height: 900,
    cssAspect: '16 / 9',
  },
];

export interface CardGlowPaletteSpec {
  id: CardGlowPaletteId;
  label: string;
  code: string;
  accent: string;
  secondary: string;
  auroraTint: string;
  colors: string[];
  nightBgTop: string;
  nightBgBottom: string;
  logoAccent: 'cyan' | 'green' | 'blue';
}

export const CARD_GLOW_PALETTES: CardGlowPaletteSpec[] = [
  {
    id: 'winter-gold',
    label: 'Talvine Tähevalgus',
    code: 'PSB + CHAMPAGNE',
    accent: '#78F3FF',
    secondary: '#FFE2A8',
    auroraTint: '#59E8D8',
    colors: ['#38F2FF', '#FFE2A8', '#FFF4D6', '#8FC9FF'],
    nightBgTop: '#070B12',
    nightBgBottom: '#030508',
    logoAccent: 'cyan',
  },
  {
    id: 'tri-mix',
    label: '3-värvi etalon',
    code: 'PSB · PYG · PBL',
    accent: '#38F2FF',
    secondary: '#3BFF8C',
    auroraTint: '#3BFF8C',
    colors: ['#38F2FF', '#3BFF8C', '#6E8CFF', '#E2FCFF'],
    nightBgTop: '#050A11',
    nightBgBottom: '#030508',
    logoAccent: 'cyan',
  },
  {
    id: 'cyan',
    label: 'Lagoon Cyan',
    code: 'PSB',
    accent: '#38F2FF',
    secondary: '#A6F9FF',
    auroraTint: '#25D8F0',
    colors: ['#38F2FF', '#80F6FF', '#D4FDFF', '#1BC2D9'],
    nightBgTop: '#040C13',
    nightBgBottom: '#020509',
    logoAccent: 'cyan',
  },
  {
    id: 'green',
    label: 'Meadow Aurora',
    code: 'PYG',
    accent: '#3BFF8C',
    secondary: '#A8FFCD',
    auroraTint: '#24E69E',
    colors: ['#3BFF8C', '#7EFFB7', '#D3FFE6', '#1FD66C'],
    nightBgTop: '#040D09',
    nightBgBottom: '#020604',
    logoAccent: 'green',
  },
  {
    id: 'blue',
    label: 'Deep Nordic Blue',
    code: 'PBL',
    accent: '#6E8CFF',
    secondary: '#C2D0FF',
    auroraTint: '#5278FF',
    colors: ['#6E8CFF', '#9FB4FF', '#DAE2FF', '#4C6CF0'],
    nightBgTop: '#050816',
    nightBgBottom: '#02040B',
    logoAccent: 'blue',
  },
];

export const CARD_MOTIF_SPECS: {
  id: CardMotifId;
  label: string;
  description: string;
}[] = [
  {
    id: 'crystal-spruce',
    label: 'Kristallkuusk · Talvemaagia',
    description:
      'Sädelev lumekristallidest kuusk, helendavad lumehanged, talvine päikesehelk ja põhjamaised virmalised',
  },
  {
    id: 'pine-constellation',
    label: '3D Tähekuusk & Virmalised',
    description: 'Pöörlev spiraalne tähetolmukuusk, 6-kiireline kroontäht ja langevad tähed',
  },
  {
    id: 'aurora-forest',
    label: 'Põhjamaa Virmaliste Mets',
    description: 'Kihiline kuusemetsa siluett, tantsivad virmalised ja tähesadu',
  },
  {
    id: 'snowglobe-orb',
    label: 'Kristallkuul & Valguslumi',
    description: 'Modernne klaas-tähekuul hõljuva lumekuuse ja valguspeegeldustega',
  },
  {
    id: 'hex-portal',
    label: '60° Tähevärav (Open Hex)',
    description: 'Sügavusse avanevad 60° kristallprismad ja hõljuv tähetolm',
  },
];

export const CARD_LOGO_LOCKUPS: {
  id: CardLogoLockupId;
  label: string;
  hint: string;
}[] = [
  {
    id: 'horizontal',
    label: 'Põhilogo',
    hint: 'Open Hex + MILLION GLOW',
  },
  {
    id: 'stacked',
    label: 'Täislukustus',
    hint: 'Vertikaalne + AWAKE THE NIGHT',
  },
  {
    id: 'group6',
    label: 'GLO ★ ILLION',
    hint: 'Astmeline animatsioonilogo',
  },
];

export const GREETING_CARD_PRESETS: CardTemplatePreset[] = [
  {
    id: 'crystal-spruce-wish',
    name: 'Kristallkuusk · Langev täht (16:9)',
    category: 'Jõulud · Million Glow Etalon',
    description:
      'Puuduta kuusetipu tähte — üle taeva lendab langev täht helendava osakeste jäljega, saabub öö ning kuusk ärkab särama.',
    defaultAspect: '16:9',
    defaultPalette: 'winter-gold',
    defaultMotif: 'crystal-spruce',
    defaultLogoLockup: 'horizontal',
    copy: {
      openingLine:
        'Sometimes, the most beautiful things appear when the lights go out.',
      buttonLabel: 'Make a wish...',
      resetLabel: 'Turn lights back on',
      eyebrow: '',
      headlineFirst: true,
      closingHighlight: 'Merry Christmas & a Glowing New Year!',
      paragraph1: 'A million reasons to shine.',
      paragraph2: '',
      signOff: '',
      senderName: 'Million Glow Trade',
    },
  },
  {
    id: 'christmas-en',
    name: 'Jõulukaart · Valgus kustub (EN)',
    category: 'Jõulud & Aastavahetus',
    description:
      'Million Glow Trade ametlik interaktiivne jõulutervitus, mis ärkab ellu valguse kustumisel.',
    defaultAspect: '4:5',
    defaultPalette: 'winter-gold',
    defaultMotif: 'pine-constellation',
    defaultLogoLockup: 'horizontal',
    copy: {
      openingLine:
        'Sometimes, the most beautiful things appear when the lights go out.',
      buttonLabel: 'Make a wish...',
      resetLabel: 'Turn lights back on',
      eyebrow: '',
      paragraph1:
        'May your Christmas glow with warmth and wonder, and the New Year bring a million reasons to shine.',
      paragraph2: '',
      closingHighlight: 'Merry Christmas & a Glowing New Year!',
      signOff: 'With warm wishes,',
      senderName: 'Million Glow Trade',
    },
  },
  {
    id: 'christmas-et',
    name: 'Jõulukaart · Valgus kustub (ET)',
    category: 'Jõulud & Aastavahetus',
    description:
      'Eestikeelne muinasjutuline pühadekaart partneritele, arhitektidele ja klientidele.',
    defaultAspect: '4:5',
    defaultPalette: 'tri-mix',
    defaultMotif: 'pine-constellation',
    defaultLogoLockup: 'horizontal',
    copy: {
      openingLine:
        'Mõnikord ilmuvad kõige ilusamad asjad alles siis, kui valgus kustub.',
      buttonLabel: 'Soovi midagi...',
      resetLabel: 'Lülita valgus tagasi',
      eyebrow: 'AWAKE THE NIGHT · PÜHADETERVITUS',
      paragraph1:
        'Soovime, et Sinu jõulud helendaksid soojuse, imetluse ja väikeste maagiliste hetkedega.',
      paragraph2:
        'Toogu uus aasta säravaid ideid, inspireerivaid avastusi ja miljon põhjust särada.',
      closingHighlight: 'Rahulikke jõule ja helendavat uut aastat!',
      signOff: 'Soojade soovidega,',
      senderName: 'Million Glow Trade',
    },
  },
  {
    id: 'new-year-reel',
    name: 'Uue aasta lühivideo (Reel / Story)',
    category: 'Lühivideo · 9:16',
    description:
      'Vertikaalne 9:16 virmaliste ja langevate tähtedega lühivideo Instagrami, TikToki ja LinkedIni.',
    defaultAspect: '9:16',
    defaultPalette: 'cyan',
    defaultMotif: 'aurora-forest',
    defaultLogoLockup: 'stacked',
    copy: {
      openingLine: 'The brightest year begins in the quietest darkness.',
      buttonLabel: 'Make a wish...',
      resetLabel: 'Replay in daylight',
      eyebrow: 'AWAKE THE NIGHT · NEW YEAR',
      paragraph1:
        'Zero wiring. Zero electricity. Only natural stone that remembers the light.',
      paragraph2:
        'Thank you for building brighter spaces with us. Here is to bold architecture and quiet wonder ahead.',
      closingHighlight: 'Wishing You a Glowing New Year!',
      signOff: 'Warmest regards,',
      senderName: 'Million Glow Trade',
    },
  },
  {
    id: 'vip-reveal',
    name: 'Kristallkuul · VIP Pühadekutse',
    category: 'B2B Kutse & Esitlus',
    description:
      'Üllatuslik klaas-tähekuuli ja 60° valgusmaagiaga laiekraan-kutse klientidele ja arhitektidele.',
    defaultAspect: '16:9',
    defaultPalette: 'tri-mix',
    defaultMotif: 'snowglobe-orb',
    defaultLogoLockup: 'group6',
    copy: {
      openingLine:
        'Calm architectural stone by day. Ready to see what happens after dark?',
      buttonLabel: 'Make a wish...',
      resetLabel: 'Back to daylight',
      eyebrow: 'PRIVATE WINTER PREVIEW · 0 W',
      paragraph1:
        'Experience real 1.0–1.6 mm photoluminescent natural stone surfaces calibrated for facades and interiors.',
      paragraph2:
        'Reserve your complimentary sample box or book a private studio walkthrough with our team.',
      closingHighlight: 'Discover Light Without Electricity.',
      signOff: 'See you after dark,',
      senderName: 'Million Glow Trade',
    },
  },
];
