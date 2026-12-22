import heroNightVilla from '../assets/images/facade_exterior_clean_twilight_1797261769679.jpg';
import interiorKitchenImg from '../assets/images/interior_kitchen_mineral_1797261773292.jpg';
import interiorBathroomImg from '../assets/images/interior_bathroom_mineral_1797261772762.jpg';
import interiorEntrywayImg from '../assets/images/interior_entryway_mineral_1797261771995.jpg';
import dayFacadeVilla from '../assets/images/facade_exterior_clean_day_1797261768464.jpg';
import labBucket15kgImg from '../assets/images/lab_bucket_15kg_black_1796144885641.jpg';
import labLuminousSandImg from '../assets/images/lab_luminous_sand_macro_1796144889686.jpg';
import labSampleBoardsImg from '../assets/images/lab_sample_boards_studio_1796144890715.jpg';

export type ProductStatus =
  | 'for-sale'
  | 'sample-for-sale'
  | 'in-development'
  | 'sold-out'
  | 'project-only';

export type WebsiteGlowToneId = 'blue-green' | 'yellow-green' | 'pure-blue' | 'mix';

export interface WebsiteGlowTone {
  id: WebsiteGlowToneId;
  code: string;
  name: string;
  hex: string;
  dayNote: string;
  swatchImage: string;
}

export const WEBSITE_GLOW_TONES: WebsiteGlowTone[] = [
  {
    id: 'yellow-green',
    code: 'PYG',
    name: 'Meadow',
    hex: '#3BFF8C',
    dayNote:
      'Warm yellow-green glow for gardens, paths and soft landscapes.',
    swatchImage: '/assets/swatches/meadow.jpg',
  },
  {
    id: 'blue-green',
    code: 'PSB / PBG',
    name: 'Lagoon',
    hex: '#38F2FF',
    dayNote:
      'Blue-green glow for water edges, terraces and calm retreats.',
    swatchImage: '/assets/swatches/lagoon.jpg',
  },
  {
    id: 'pure-blue',
    code: 'PBL',
    name: 'Deep Blue',
    hex: '#6E8CFF',
    dayNote:
      'Pure blue glow on dark stone for dramatic, nocturnal architecture.',
    swatchImage: '/assets/swatches/deep-blue.jpg',
  },
  {
    id: 'mix',
    code: 'MIX',
    name: 'Million Glow Mix',
    hex: '#38F2FF',
    dayNote:
      'Balanced blend of Meadow, Lagoon and Deep Blue for a layered starlight effect.',
    swatchImage: '/assets/swatches/lagoon.jpg',
  },
];

export interface ProductVariant {
  id: string;
  label: string;
  baseStone: string;
  glowToneId: WebsiteGlowToneId;
  glowHex: string;
  priceEur: number;
  stock: number;
  sku: string;
}

export interface ProductSpec {
  id: string;
  slug: string;
  collection: string;
  name: string;
  shortTagline?: string;
  summary: string;
  description: string;
  status: ProductStatus;
  featured: boolean;
  priceEur: number | null;
  unitLabel: string;
  stock: number;
  deliveryEstimate: string;
  dayImage: string;
  dayImageAlt: string;
  dayImageKind: 'real-photo' | 'concept';
  nightImage: string;
  nightImageAlt: string;
  nightImageKind: 'real-photo' | 'concept';
  nightImageRotate180?: boolean;
  macroImage: string;
  macroImageAlt: string;
  confirmedTones: WebsiteGlowToneId[];
  packageContents: string[];
  suitableUses: string[];
  coverageInfo?: string;
  installationInfo?: string;
  variants?: ProductVariant[];
}

export interface ShippingOption {
  id: string;
  label: string;
  detail: string;
  priceEur: number;
  freeOverEur?: number;
  eta: string;
}

export interface LaunchConfirmationItem {
  id: string;
  category:
    | 'Products'
    | 'Pricing'
    | 'Availability'
    | 'Shipping'
    | 'Payments'
    | 'Company Details';
  title: string;
  detail: string;
  confirmed: boolean;
}

export interface ConfirmedTechSheet {
  id: string;
  code: string;
  title: string;
  grain: string;
  status: 'Confirmed Baseline' | 'In Development';
  uses: string;
  lightingNote: string;
  points: string[];
}

export const REAL_PHOTOS = {
  mosaicBoardDay: '/assets/aistudio/PXL_20261121_101934820_aa3b4f52.jpg',
  mosaicBoardNight: '/assets/aistudio/PXL_20261117_113916503_04162b83.jpg',
  fourBoardsNight: '/assets/aistudio/PXL_20261117_084422601.MP_ba4e64f3.jpg',
  macro10cmDay: '/assets/aistudio/PXL_20261215_134121435_4c46c82c.jpg',
  macro10cmNight: '/assets/aistudio/PXL_20261215_134155428_23645f00.jpg',
  distance30cmNight: '/assets/aistudio/PXL_20261215_134146936_59b6615b.jpg',
  distance1mNight: '/assets/aistudio/PXL_20261215_134137949_41cc2f1d.jpg',
  swatchMeadow: '/assets/swatches/meadow.jpg',
  swatchLagoon: '/assets/swatches/lagoon.jpg',
  swatchDeepBlue: '/assets/swatches/deep-blue.jpg',
  macroStone1: '/assets/aistudio/PXL_20261121_103405084_2e3f4b7f.jpg',
  macroStone2: '/assets/aistudio/PXL_20261121_103410876_89f25d28.jpg',
  paletteFolderDay: '/assets/aistudio/PXL_20261121_101930208_7e1e658e.jpg',
  graniteSamplesDay: '/assets/aistudio/PXL_20261121_101955357_a5964372.jpg',
};

export const CONCEPT_VISUALS = {
  dayFacade: dayFacadeVilla,
  nightArchitecture: heroNightVilla,
  fireflyPath: interiorBathroomImg,
  interiorKitchen: interiorKitchenImg,
  interiorBathroom: interiorBathroomImg,
  interiorEntryway: interiorEntrywayImg,
};

export const INITIAL_PRODUCTS: ProductSpec[] = [
  {
    id: 'prod-sample-kit',
    slug: 'naidiskomplekt-mosaiikviimistlus',
    collection: 'Samples',
    name: 'Material Sample Kit — Decorative Mosaic Finish',
    shortTagline: 'Experience the real stone in your own space',
    summary:
      'Four hand-finished mineral sample boards for evaluating texture in daylight and afterglow in your own space before ordering full surfaces.',
    description:
      'The Material Sample Kit lets you inspect the natural 1.0–1.6 mm crushed stone texture in daylight and compare photoluminescent glow tones at dusk and after dark directly on site or in your studio.',
    status: 'sample-for-sale',
    featured: true,
    priceEur: 39,
    unitLabel: 'box (4 sample boards)',
    stock: 18,
    deliveryEstimate: '2–4 business days (preview estimate)',
    dayImage: labSampleBoardsImg,
    dayImageAlt: 'Hyper-realistic studio photo of four handcrafted Million Glow mineral mosaic sample boards and three luminous sand vials',
    dayImageKind: 'real-photo',
    nightImage: labLuminousSandImg,
    nightImageAlt: 'Hyper-realistic macro photo of Meadow, Lagoon and Deep Blue photoluminescent crystal sand on dark slate',
    nightImageKind: 'real-photo',
    macroImage: REAL_PHOTOS.macro10cmDay,
    macroImageAlt: 'Real 10 cm daylight macro photograph of dark basalt mineral mosaic plaster (1.0–1.6 mm) with natural ivory glow crystals',
    confirmedTones: ['yellow-green', 'blue-green', 'pure-blue'],
    packageContents: [
      '4 hand-finished mineral sample boards (Meadow, Lagoon, Deep Blue and mixed tone)',
      'Natural 1.00–1.60 mm mineral aggregate fraction',
      'Quick light-charging and surface care guide',
    ],
    suitableUses: [
      'Testing daylight texture and afterglow in residential spaces',
      'Architect and interior designer material presentations',
      'Confirming facade and plinth color tones on site',
    ],
  },
  {
    id: 'prod-mosaic-m9',
    slug: 'dekoratiivne-mosaiikviimistlus-m9',
    collection: 'Mosaic Plaster',
    name: 'Decorative Mosaic Finish M9',
    shortTagline: '1.00–1.60 mm natural stone plaster with luminous grains',
    summary:
      'Architectural mineral mosaic plaster for facades, plinths and accent walls. Calm natural stone by day, subtle starlight points in the dark.',
    description:
      'Million Glow’s signature facade and wall finish combines natural crushed stone aggregate with photoluminescent mineral grains charged by daylight. Delivers a zero-electricity architectural glow with no wiring, fixtures or light pollution.',
    status: 'for-sale',
    featured: true,
    priceEur: 189,
    unitLabel: '25 kg bucket',
    stock: 14,
    deliveryEstimate: '5–8 business days (blended to order)',
    dayImage: labBucket15kgImg,
    dayImageAlt: 'Hyper-realistic studio photo of Million Glow 15 kg matte-black mosaic plaster bucket with crushed basalt and luminous sand',
    dayImageKind: 'real-photo',
    nightImage: REAL_PHOTOS.macro10cmNight,
    nightImageAlt: 'Real 10 cm dark-room macro photograph of 3-color mix mineral mosaic plaster glowing with sharp faceted crystals in pitch black',
    nightImageKind: 'real-photo',
    macroImage: REAL_PHOTOS.macro10cmDay,
    macroImageAlt: 'Real 10 cm daylight macro photograph of 1.00–1.60 mm natural dark stone mosaic plaster',
    confirmedTones: ['blue-green', 'yellow-green', 'pure-blue', 'mix'],
    packageContents: [
      '25 kg ready-to-apply decorative mosaic plaster (M9 fraction 1.00–1.60 mm)',
      'Calibrated glowsand ratio: 15 g/kg standard (1.5%), custom up to 30 g/kg max (3.0%)',
      'Batch label with tone code and mixing reference',
    ],
    suitableUses: [
      'Residential and commercial building facades and plinths',
      'Entrance walls, terrace enclosures and garden pillars',
      'Interior architectural feature walls (foyers, staircases, lounges)',
    ],
    coverageInfo:
      'Grain size 1.00–1.60 mm. Exact m² coverage rates and substrate primer tables are confirmed on the final technical datasheet prior to bulk release.',
    installationInfo:
      'Applied to a clean, primed mineral substrate using a stainless steel trowel. Complete installation guidelines accompany each confirmed product sheet.',
    variants: [
      {
        id: 'm9-czarny-yg',
        label: 'Czarny 0 · Meadow (PYG)',
        baseStone: 'Czarny 0 (dark mineral)',
        glowToneId: 'yellow-green',
        glowHex: '#3BFF8C',
        priceEur: 189,
        stock: 6,
        sku: 'MG-M9-CZ0-YG',
      },
      {
        id: 'm9-czarny-bg',
        label: 'Czarny 0 · Lagoon (PSB)',
        baseStone: 'Czarny 0 (dark mineral)',
        glowToneId: 'blue-green',
        glowHex: '#38F2FF',
        priceEur: 189,
        stock: 8,
        sku: 'MG-M9-CZ0-BG',
      },
      {
        id: 'm9-czarny-pb',
        label: 'Czarny 0 · Deep Blue (PBL)',
        baseStone: 'Czarny 0 (dark mineral)',
        glowToneId: 'pure-blue',
        glowHex: '#6E8CFF',
        priceEur: 195,
        stock: 5,
        sku: 'MG-M9-CZ0-PB',
      },
      {
        id: 'm9-bialy-bg',
        label: 'Biały 2 · Lagoon (PSB)',
        baseStone: 'Biały 2 (light quartz)',
        glowToneId: 'blue-green',
        glowHex: '#38F2FF',
        priceEur: 195,
        stock: 0,
        sku: 'MG-M9-BI2-BG',
      },
    ],
  },
  {
    id: 'prod-firefly-stones',
    slug: 'firefly-stones-dekoratiivkivid',
    collection: 'Firefly Stones',
    name: 'Firefly Stones — Luminous Garden Stones (1 kg)',
    shortTagline: 'For garden paths, terraces and landscape beds',
    summary:
      'Daylight-charging decorative luminous stones for residential walkways, terrace edges and dark-sky landscape accents.',
    description:
      'Firefly Stones are zero-power decorative stones that create a calm nocturnal rhythm along garden paths, stepping stones and planted borders without streetlights, wiring or glare.',
    status: 'for-sale',
    featured: true,
    priceEur: 49,
    unitLabel: '1 kg bag',
    stock: 24,
    deliveryEstimate: '2–4 business days',
    dayImage: interiorKitchenImg,
    dayImageAlt: 'Minimalist Nordic kitchen featuring dark charcoal mineral mosaic plaster backsplash and wall',
    dayImageKind: 'concept',
    nightImage: interiorEntrywayImg,
    nightImageAlt: 'Minimalist Nordic entryway featuring dark mineral plaster accent wall for zero-electricity orientation',
    nightImageKind: 'concept',
    macroImage: labLuminousSandImg,
    macroImageAlt: 'Hyper-realistic macro of photoluminescent crystal mineral grains on dark slate',
    confirmedTones: ['yellow-green', 'blue-green', 'pure-blue'],
    packageContents: [
      '1 kg photoluminescent mineral crystal aggregate (Lagoon · PSB)',
      'Dosage and blending guide for 15 g/kg standard up to 30 g/kg max finishes',
    ],
    suitableUses: [
      'Kitchen backsplashes and dark mineral accent walls',
      'Moisture-resistant spa bathroom feature walls',
      'Entryways, hallways, terraces and exterior plinths',
    ],
  },
  {
    id: 'prod-facade-m10',
    slug: 'arhitektuurne-fassaadisusteem-m10',
    collection: 'Project Systems',
    name: 'Architectural Facade System M10 (Large Surfaces)',
    shortTagline: 'In Development · Tailored for large architectural developments',
    summary:
      'Project-specific decorative facade system for architects, developers and facade contractors.',
    description:
      'M10 is a project-tailored system currently in development for large-scale facades, hospitality venues and public architecture. Base stone grain and photoluminescent density are specified together with the design team using bespoke sample boards.',
    status: 'in-development',
    featured: false,
    priceEur: null,
    unitLabel: 'project quote',
    stock: 0,
    deliveryEstimate: 'Scheduled per project timeline',
    dayImage: CONCEPT_VISUALS.dayFacade,
    dayImageAlt: 'Architectural concept: dark mineral facade in daylight',
    dayImageKind: 'concept',
    nightImage: CONCEPT_VISUALS.nightArchitecture,
    nightImageAlt: 'Architectural concept: luminous mineral facade under a starry night sky',
    nightImageKind: 'concept',
    macroImage: REAL_PHOTOS.macroStone2,
    macroImageAlt: 'Real test photograph of dark 1.00–1.60 mm mineral plaster',
    confirmedTones: ['blue-green', 'yellow-green', 'pure-blue'],
    packageContents: [
      'Bespoke architectural sample board set',
      'Custom base stone and glow tone specification',
    ],
    suitableUses: [
      'Private villas and multi-unit residential facades',
      'Hotels, spas and experiential architecture',
      'Public realm walls and landscape monoliths',
    ],
  },
  {
    id: 'prod-gallery-panel',
    slug: 'piiratud-partii-czarny-esitlustahvel',
    collection: 'Samples',
    name: 'Studio Presentation Panel — Czarny 0 (30 × 40 cm)',
    shortTagline: 'Sold Out · Next batch in preparation',
    summary:
      'Large-format handcrafted presentation panel built for architecture studio material libraries.',
    description:
      'This 30 × 40 cm panel showcases the full visual rhythm of 1.00–1.60 mm dark mineral stone with multi-tone luminous grains on a larger architectural format. Currently sold out — register interest for the next studio batch.',
    status: 'sold-out',
    featured: false,
    priceEur: 85,
    unitLabel: 'panel',
    stock: 0,
    deliveryEstimate: 'Out of stock · Next batch to be confirmed',
    dayImage: REAL_PHOTOS.mosaicBoardDay,
    dayImageAlt: 'Czarny 0 15 g/kg presentation panel in daylight',
    dayImageKind: 'real-photo',
    nightImage: REAL_PHOTOS.mosaicBoardNight,
    nightImageAlt: 'Czarny 0 15 g/kg presentation panel in darkness',
    nightImageKind: 'real-photo',
    macroImage: REAL_PHOTOS.macroStone1,
    macroImageAlt: 'Macro detail of Czarny 0 mineral plaster',
    confirmedTones: ['blue-green', 'yellow-green', 'pure-blue'],
    packageContents: ['1 × 30 × 40 cm hand-finished studio presentation panel'],
    suitableUses: ['Architecture studio material libraries', 'Client presentations and showrooms'],
  },
];

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'omniva',
    label: 'Omniva Parcel Locker',
    detail: 'Ideal for Material Sample Kits and Firefly Stones bags',
    priceEur: 4.9,
    freeOverEur: 150,
    eta: '2–4 business days',
  },
  {
    id: 'dpd-courier',
    label: 'DPD Courier to Address or Site',
    detail: 'Recommended for 25 kg M9 mosaic plaster buckets',
    priceEur: 9.9,
    freeOverEur: 250,
    eta: '3–5 business days',
  },
  {
    id: 'studio-pickup',
    label: 'Studio Pickup (by appointment)',
    detail: 'Complimentary handover at an agreed time',
    priceEur: 0,
    eta: '1–3 business days',
  },
];

export const CONFIRMED_TECH_SHEETS: ConfirmedTechSheet[] = [
  {
    id: 'sheet-m9',
    code: 'MG-M9',
    title: 'Decorative Mosaic Finish M9',
    grain: '1.00–1.60 mm mineral fraction',
    status: 'Confirmed Baseline',
    uses: 'Facades, plinths, entrances, terrace walls and interior feature walls',
    lightingNote:
      'Decorative spatial effect: charges from daylight and artificial light; does not replace certified safety or emergency egress lighting.',
    points: [
      'Natural crushed stone aggregate (1.00–1.60 mm) blended with photoluminescent mineral grains',
      'Calibrated glowsand ratio: 15 g / 1 kg standard (1.5%), extendable up to 30 g / 1 kg max (3.0%)',
      'Operates completely without electricity (0 W)',
      'Confirmed glow tones: Meadow (PYG), Lagoon (PSB) and Deep Blue (PBL)',
      'Exact m² coverage rates and substrate primer guidelines accompany final product release',
    ],
  },
  {
    id: 'sheet-firefly',
    code: 'MG-FS',
    title: 'Firefly Stones Decorative Stones',
    grain: 'Landscape & decorative fraction',
    status: 'Confirmed Baseline',
    uses: 'Garden paths, planting beds, terrace edges and nature trails',
    lightingNote:
      'Decorative night accent that preserves dark-sky visibility without light pollution.',
    points: [
      'Zero-electricity charging from sunlight or ambient lighting',
      'No cables, transformers or electrical installation required',
      'Available in Lagoon (blue-green), Meadow (yellow-green) and Deep Blue tones',
    ],
  },
  {
    id: 'sheet-m10',
    code: 'MG-M10',
    title: 'Architectural Facade System M10',
    grain: 'Project-specific fraction',
    status: 'In Development',
    uses: 'Large-scale facades, public buildings and hospitality environments',
    lightingNote:
      'System in development — technical specifications are prepared alongside project-specific sample boards.',
    points: [
      'Currently in development — available via project inquiry and bespoke sample boards',
      'Internal test formulations and supplier terms are not published publicly',
      'Custom sample boards produced for architecture studios by arrangement',
    ],
  },
];

export const INITIAL_LAUNCH_CONFIRMATIONS: LaunchConfirmationItem[] = [
  {
    id: 'conf-products',
    category: 'Products',
    title: 'Final list of published products and variants',
    detail:
      'Confirm which products (Sample Kit, M9 Mosaic Finish, Firefly Stones) launch for immediate purchase and which remain marked In Development.',
    confirmed: false,
  },
  {
    id: 'conf-prices',
    category: 'Pricing',
    title: 'Final retail pricing including VAT',
    detail:
      'Preview displays placeholder prices (€39 / €189 / €49). Replace with confirmed retail pricing before public launch.',
    confirmed: false,
  },
  {
    id: 'conf-availability',
    category: 'Availability',
    title: 'Live inventory counts and lead times',
    detail:
      'Confirm sample kit stock quantities and production lead times for M9 batches.',
    confirmed: false,
  },
  {
    id: 'conf-shipping',
    category: 'Shipping',
    title: 'Confirmed carrier rates (Omniva / DPD / Studio Pickup)',
    detail:
      'Enter finalized parcel locker and courier rates including heavy-weight handling for 25 kg buckets.',
    confirmed: false,
  },
  {
    id: 'conf-payment',
    category: 'Payments',
    title: 'Live e-commerce payment gateway integration',
    detail:
      'Preview uses a simulated test checkout. Connect Montonio, Maksekeskus or Stripe before accepting live orders.',
    confirmed: false,
  },
  {
    id: 'conf-company',
    category: 'Company Details',
    title: 'Legal details, returns and privacy policies',
    detail:
      'Add confirmed Million Glow OÜ registry code, VAT ID, registered address, phone number and terms of sale.',
    confirmed: false,
  },
];

export function getStatusActionLabel(
  status: ProductStatus,
  hasVariants: boolean
): string {
  if (status === 'sold-out') return 'Sold Out';
  if (status === 'in-development') return 'Request a Sample';
  if (status === 'project-only') return 'Request Quote';
  if (status === 'sample-for-sale') return hasVariants ? 'Select Option' : 'Order Sample';
  return hasVariants ? 'Select Option' : 'Add to Cart';
}

export function getStatusDisplayText(status: ProductStatus, stock: number): string {
  switch (status) {
    case 'sample-for-sale':
      return stock > 0 ? `In stock (${stock})` : 'Out of stock';
    case 'for-sale':
      return stock > 0 ? 'In stock' : 'Sold out';
    case 'in-development':
      return 'In development';
    case 'sold-out':
      return 'Sold out';
    case 'project-only':
      return 'Project only';
  }
}

export function formatEur(amount: number): string {
  return `€${amount.toFixed(amount % 1 === 0 ? 0 : 2)}`;
}
