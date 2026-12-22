import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ImagePlus,
  Maximize2,
  Search,
  Trash2,
  X,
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
  LockupVariant,
  LOGO_CONCEPTS,
  LOGO_INK_TONES,
  MillionGlowLogoSvg,
  NIGHT_SURFACES,
  PRIMARY_CONCEPT_IDS,
  SurfaceTheme,
} from './MillionGlowLogos';
import { MWStarSwatchIcon } from './GeometricTypography';
import { ResilientImage } from './MockupShowcase';
import { SurfaceThemeSwitch } from './SurfaceThemeSwitch';
import { useMillionGlowStore, WorkspaceView } from '../context/MillionGlowStore';

import {
  ARCHITECTURAL_SCENE_IMAGES,
  ArchitecturalSceneId,
  exportSceneCompositePng,
  PhotoluminescentSceneComposite,
} from './PhotoluminescentSceneComposite';
import heroArchNight from '../assets/images/hero_architecture_night_1795556544835.jpg';
import facadeDaylight from '../assets/images/mockup_facade_daylight_1795556546729.jpg';
import bucket15kgBlack from '../assets/images/lab_bucket_15kg_black_1796144885641.jpg';
import luminousSandMacro from '../assets/images/lab_luminous_sand_macro_1796144889686.jpg';
import sampleBoardsStudio from '../assets/images/lab_sample_boards_studio_1796144890715.jpg';
import packagingCardVisual from '../assets/images/mockup_packaging_card_1795556546136.jpg';
import stoneEngravingVisual from '../assets/images/mockup_stone_engraving_1795556545440.jpg';

type AssetCategory =
  | 'all'
  | 'lab-photo'
  | 'architecture'
  | 'materials'
  | 'brand'
  | 'custom';

interface StudioVisualAsset {
  id: string;
  title: string;
  category: Exclude<AssetCategory, 'all'>;
  sourceLabel: string;
  usageNote: string;
  src: string;
  filename: string;
  rotate180?: boolean;
  isCustom?: boolean;
  addedAt?: string;
  composite?: {
    scene: ArchitecturalSceneId;
    dosageGramsPerKg: number;
    nightMode: boolean;
  };
}

const CUSTOM_ASSETS_STORAGE_KEY = 'mg_studio_custom_visuals_v1';

const OFFICIAL_VISUAL_ASSETS: StudioVisualAsset[] = [
  {
    id: 'lab-dark-day',
    title: 'Tume mosaiik 15 g/kg · Päevavalgus',
    category: 'lab-photo',
    sourceLabel: 'Laborifoto · Päris näidis (15 g/kg · 1,5%)',
    usageNote: 'Ametlik 15 g/kg (1,5%) päevane 1,0–1,6 mm tumeda mineraalkrohvi etalonfoto.',
    src: '/assets/aistudio/PXL_20261121_101934820_aa3b4f52.jpg',
    filename: 'million-glow-lab-dark-mosaic-15g-day.jpg',
  },
  {
    id: 'lab-dark-night',
    title: 'Tume mosaiik 15 g/kg · Pimedus',
    category: 'lab-photo',
    sourceLabel: 'Laborifoto · Päris näidis (15 g/kg · 1,5%)',
    usageNote: 'Sama füüsiline 15 g/kg proovitahvel pimeduses nähtava järelhelendusega.',
    src: '/assets/aistudio/PXL_20261117_113916503_04162b83.jpg',
    filename: 'million-glow-lab-dark-mosaic-15g-night.jpg',
  },
  {
    id: 'lab-four-boards',
    title: '4 näidistahvlit pimeduses',
    category: 'lab-photo',
    sourceLabel: 'Laborifoto · Päris näidis',
    usageNote: 'Reaalsete helendustoonide võrdlus (PSB, PYG, PBL) pimedas.',
    src: '/assets/aistudio/PXL_20261117_084422601.MP_ba4e64f3.jpg',
    filename: 'million-glow-lab-four-boards-night.jpg',
  },
  {
    id: 'lab-macro-1',
    title: 'Mineraaltera lähivaade I',
    category: 'lab-photo',
    sourceLabel: 'Laborifoto · Makro',
    usageNote: 'Graniidi ja helendava mineraaltera lähifoto.',
    src: '/assets/aistudio/PXL_20261121_103405084_2e3f4b7f.jpg',
    filename: 'million-glow-lab-macro-stone-1.jpg',
  },
  {
    id: 'lab-macro-2',
    title: 'Mineraaltera lähivaade II',
    category: 'lab-photo',
    sourceLabel: 'Laborifoto · Makro',
    usageNote: 'Pinna reljeef ja tera jaotus päevavalguses.',
    src: '/assets/aistudio/PXL_20261121_103410876_89f25d28.jpg',
    filename: 'million-glow-lab-macro-stone-2.jpg',
  },
  {
    id: 'lab-palette-folder',
    title: 'Näidiskaust päevavalguses',
    category: 'lab-photo',
    sourceLabel: 'Laborifoto · Esitlus',
    usageNote: 'Arhitekti näidiskaust looduslikus päevavalguses.',
    src: '/assets/aistudio/PXL_20261121_101930208_7e1e658e.jpg',
    filename: 'million-glow-lab-palette-folder.jpg',
  },
  {
    id: 'lab-granite-samples',
    title: 'Graniidinäidiste komplekt',
    category: 'lab-photo',
    sourceLabel: 'Laborifoto · Päris näidis',
    usageNote: 'Looduslike kivibaaside võrdlus päevavalguses.',
    src: '/assets/aistudio/PXL_20261121_101955357_a5964372.jpg',
    filename: 'million-glow-lab-granite-samples.jpg',
  },
  {
    id: 'arch-villa-hero-night',
    title: 'Avalehe modernne villa · Videvik (15 g/kg)',
    category: 'architecture',
    sourceLabel: 'Esindusvisuaal · Villa · 15 g/kg (1,5%)',
    usageNote: 'Modernne põhjamaine luksusvilla sinisel tunnil peene 1,0–1,6 mm helendava krohviga.',
    src: ARCHITECTURAL_SCENE_IMAGES.villaTwilight,
    filename: 'million-glow-modern-villa-twilight-15g.png',
    composite: { scene: 'villa-night', dosageGramsPerKg: 15, nightMode: true },
  },
  {
    id: 'arch-villa-hero-day',
    title: 'Avalehe modernne villa · Päevavalgus',
    category: 'architecture',
    sourceLabel: 'Esindusvisuaal · Villa · Päev',
    usageNote: 'Kaasaegne rannikuvilla männimetsa ja peegeldava basseini ääres päevavalguses.',
    src: ARCHITECTURAL_SCENE_IMAGES.villaDay,
    filename: 'million-glow-modern-villa-day.png',
    composite: { scene: 'villa-day', dosageGramsPerKg: 15, nightMode: false },
  },
  {
    id: 'arch-plaster-white',
    title: 'Valge kvartskrohv · Elutuba (15 g/kg)',
    category: 'architecture',
    sourceLabel: 'Kivibaas · Valge (Biały) · Sisedisain',
    usageNote: 'Hele alabaster-valge mineraalkrohv valgusküllases elutoas.',
    src: ARCHITECTURAL_SCENE_IMAGES.whiteLiving,
    filename: 'million-glow-white-quartz-living.png',
    composite: { scene: 'white-living', dosageGramsPerKg: 15, nightMode: false },
  },
  {
    id: 'arch-plaster-blue',
    title: 'Sinine mineraalkrohv · Spa & Terrass (15 g/kg)',
    category: 'architecture',
    sourceLabel: 'Kivibaas · Kiltkivisinine · Sisedisain',
    usageNote: 'Põhjamaine kiltkivisinine krohv rannikuvilla spa- ja puhkeruumis.',
    src: ARCHITECTURAL_SCENE_IMAGES.blueSpa,
    filename: 'million-glow-blue-slate-spa.png',
    composite: { scene: 'blue-spa', dosageGramsPerKg: 15, nightMode: false },
  },
  {
    id: 'arch-plaster-multicolor',
    title: 'Kirju looduskivikrohv · Elu- ja söögituba (15 g/kg)',
    category: 'architecture',
    sourceLabel: 'Kivibaas · Kirju graniit · Sisedisain',
    usageNote: 'Mitmevärviline looduskivi mosaiikkrohv sooja interjööri aktsentseinal.',
    src: ARCHITECTURAL_SCENE_IMAGES.multicolorHall,
    filename: 'million-glow-multicolor-stone-hall.png',
    composite: { scene: 'multicolor-hall', dosageGramsPerKg: 15, nightMode: false },
  },
  {
    id: 'arch-hero-night',
    title: 'Õues · Fassaad 3,5 m (15 g/kg Standard)',
    category: 'architecture',
    sourceLabel: 'Arhitektuurne visuaal · Õues · 15 g/kg (1,5%)',
    usageNote: 'Õiges 1,0–1,6 mm mõõtkavas öine fassaadivisuaal 3,5 m kauguselt (ilma suurte kivideta).',
    src: ARCHITECTURAL_SCENE_IMAGES.facadeTwilight,
    filename: 'million-glow-facade-3m-night-15g.png',
    composite: { scene: 'facade-night', dosageGramsPerKg: 15, nightMode: true },
  },
  {
    id: 'arch-facade-3m-night-30g',
    title: 'Õues · Fassaad 3,5 m (30 g/kg MAX)',
    category: 'architecture',
    sourceLabel: 'Arhitektuurne visuaal · Õues · 30 g/kg MAX (3,0%)',
    usageNote: 'Maksimaalse 30 g/kg (2× tihedam) peene tähetolmuga fassaadivisuaal 3,5 m kauguselt.',
    src: ARCHITECTURAL_SCENE_IMAGES.facadeTwilight,
    filename: 'million-glow-facade-3m-night-30g-max.png',
    composite: { scene: 'facade-night', dosageGramsPerKg: 30, nightMode: true },
  },
  {
    id: 'arch-day-facade',
    title: 'Õues · Fassaad 3,5 m (Päevavalgus)',
    category: 'architecture',
    sourceLabel: 'Arhitektuurne visuaal · Õues · Päev',
    usageNote: 'Rahulik 1,0–1,6 mm tume mineraalkrohv 3,5 m kauguselt päevavalguses.',
    src: ARCHITECTURAL_SCENE_IMAGES.facadeDay,
    filename: 'million-glow-facade-3m-day-15g.png',
    composite: { scene: 'facade-day', dosageGramsPerKg: 15, nightMode: false },
  },
  {
    id: 'arch-interior-kitchen',
    title: 'Sisedisain · Köök (15 g/kg)',
    category: 'architecture',
    sourceLabel: 'Sisedisain · Köök · 1,0–1,6 mm',
    usageNote: 'Tume mineraalkrohviga köögi tagasein peene 0 W ööhelendusega.',
    src: ARCHITECTURAL_SCENE_IMAGES.kitchen,
    filename: 'million-glow-interior-kitchen-15g.png',
    composite: { scene: 'kitchen', dosageGramsPerKg: 15, nightMode: true },
  },
  {
    id: 'arch-interior-bathroom',
    title: 'Sisedisain · Vannituba (15 g/kg)',
    category: 'architecture',
    sourceLabel: 'Sisedisain · Vannituba · Niiskuskindel',
    usageNote: 'Spa-vannitoa niiskuskindel tume mineraalkrohv vaikse tähehelendusega.',
    src: ARCHITECTURAL_SCENE_IMAGES.bathroom,
    filename: 'million-glow-interior-bathroom-15g.png',
    composite: { scene: 'bathroom', dosageGramsPerKg: 15, nightMode: true },
  },
  {
    id: 'arch-interior-entryway',
    title: 'Sisedisain · Esik ja koridor (15 g/kg)',
    category: 'architecture',
    sourceLabel: 'Sisedisain · Esik · 0 W orienteerumine',
    usageNote: 'Kulumiskindel tumekivi aktsentsein esikus ja trepikojas.',
    src: ARCHITECTURAL_SCENE_IMAGES.entryway,
    filename: 'million-glow-interior-entryway-15g.png',
    composite: { scene: 'entryway', dosageGramsPerKg: 15, nightMode: true },
  },
  {
    id: 'arch-urban-plaza',
    title: 'Linnakeskkond · Avalik ruum (15 g/kg)',
    category: 'architecture',
    sourceLabel: 'Linnakeskkond · 3,5 m · 0 W orientiir',
    usageNote: 'Jalakäijate alade ja tugimüüride passiivne öövalgustus ilma kaabliteta.',
    src: ARCHITECTURAL_SCENE_IMAGES.urban,
    filename: 'million-glow-urban-plaza-15g.png',
    composite: { scene: 'urban', dosageGramsPerKg: 15, nightMode: true },
  },
  {
    id: 'arch-playground',
    title: 'Laste mänguväljak · 0 W turvalisus (15 g/kg)',
    category: 'architecture',
    sourceLabel: 'Laste mänguväljak · 3,2 m · Põhjamaa talveõhtu',
    usageNote: 'Kaarjas mineraalkrohviga mängusein turvaliseks liikumiseks ja avastamisrõõmuks hämaruses.',
    src: ARCHITECTURAL_SCENE_IMAGES.playground,
    filename: 'million-glow-playground-15g.png',
    composite: { scene: 'playground', dosageGramsPerKg: 15, nightMode: true },
  },
  {
    id: 'arch-resilience-shelter',
    title: 'Kriisikindlus · Varjend & Trepikoda (30 g/kg MAX)',
    category: 'architecture',
    sourceLabel: 'Kriisikindlus · 2,8 m · 0 W Pimendus',
    usageNote: 'Varjendite ja evakuatsiooniteede tähistus elektrikatkestuse ja pimenduse olukorras.',
    src: ARCHITECTURAL_SCENE_IMAGES.shelter,
    filename: 'million-glow-shelter-resilience-30g-max.png',
    composite: { scene: 'shelter', dosageGramsPerKg: 30, nightMode: true },
  },
  {
    id: 'arch-villa-dark',
    title: 'Modernne ööarhitektuur',
    category: 'architecture',
    sourceLabel: 'Arhitektuurne visuaal · Öö',
    usageNote: 'Tume fassaadipaneel õhtuses arhitektuurikeskkonnas.',
    src: heroArchNight,
    filename: 'million-glow-architecture-night.jpg',
  },
  {
    id: 'arch-facade-detail',
    title: 'Fassaadipinna päevavaade',
    category: 'architecture',
    sourceLabel: 'Arhitektuurne visuaal · Päev',
    usageNote: 'Päevase fassaadikrohvi tekstuur ja proportsioon.',
    src: facadeDaylight,
    filename: 'million-glow-facade-daylight.jpg',
  },
  {
    id: 'mat-bucket-15kg',
    title: '15 kg must krohviämber',
    category: 'materials',
    sourceLabel: 'Tootevisuaal · Pakend',
    usageNote: 'Ametlik 15 kg fassaadikrohvi ämbri stuudiovisuaal.',
    src: bucket15kgBlack,
    filename: 'million-glow-bucket-15kg-black.jpg',
  },
  {
    id: 'mat-mosaic-day',
    title: 'Mosaiikkrohv 15 g/kg · Päev (etalon)',
    category: 'materials',
    sourceLabel: 'Materjalifoto · 15 g/kg (1,5%)',
    usageNote: 'Reaalne 15 g/kg päevane mosaiigitekstuur (standardsuhe; max 30 g/kg).',
    src: '/assets/aistudio/PXL_20261121_101934820_aa3b4f52.jpg',
    filename: 'million-glow-mosaic-15g-day-macro.jpg',
  },
  {
    id: 'mat-mosaic-night',
    title: 'Mosaiikkrohv 15 g/kg · Öö (etalon)',
    category: 'materials',
    sourceLabel: 'Materjalifoto · 15 g/kg (1,5%)',
    usageNote: 'Reaalne 15 g/kg öine järelhelendus tootekaartidele ja esitlustele.',
    src: '/assets/aistudio/PXL_20261117_113916503_04162b83.jpg',
    filename: 'million-glow-mosaic-15g-night-macro.jpg',
  },
  {
    id: 'mat-luminous-sand',
    title: 'Helendav liiv · Makro',
    category: 'materials',
    sourceLabel: 'Materjalivisuaal · Stuudio',
    usageNote: 'Peeneteraline helendav mineraalliiv (15 g/kg – 30 g/kg MAX).',
    src: luminousSandMacro,
    filename: 'million-glow-luminous-sand-macro.jpg',
  },
  {
    id: 'mat-sample-boards',
    title: 'Stuudio näidistahvlid',
    category: 'materials',
    sourceLabel: 'Tootevisuaal · Stuudio',
    usageNote: 'Näidistahvlite komplekt arhitektidele ja edasimüüjatele.',
    src: sampleBoardsStudio,
    filename: 'million-glow-sample-boards-studio.jpg',
  },
  {
    id: 'brand-packaging-card',
    title: 'Pakendikaart ja trükis',
    category: 'brand',
    sourceLabel: 'Brändirakendus · Trükis',
    usageNote: 'Visuaalne näide trükistest ja näidiskaartidest.',
    src: packagingCardVisual,
    filename: 'million-glow-packaging-card.jpg',
  },
  {
    id: 'brand-stone-engraving',
    title: 'Kivigraveeringu visuaal',
    category: 'brand',
    sourceLabel: 'Brändirakendus · Kivi',
    usageNote: '60° märgi kasutus kivipinnal ja arhitektuursel sildil.',
    src: stoneEngravingVisual,
    filename: 'million-glow-stone-engraving.jpg',
  },
];

const LOCKUP_CARDS: { id: LockupVariant; label: string; usage: string }[] = [
  { id: 'horizontal', label: 'Põhilogo', usage: 'Veebipäis · Kataloog · Arve · Esitlus' },
  { id: 'stacked', label: 'Vertikaalne', usage: 'Näidistahvel · Kaustakaas · Pakend' },
  { id: 'icon', label: 'Ikoon MG', usage: 'Favicon · Avatar · Kleebis · Nurgamärk' },
  { id: 'wordmark', label: 'Sõnamärk', usage: 'Bänner · Kaustaselg · Trükiriba' },
];

const STUDIO_LABS: {
  id: WorkspaceView;
  title: string;
  category: string;
  description: string;
}[] = [
  {
    id: 'studio',
    title: 'Logo Studio',
    category: 'Vektorid & Animatsioon',
    description: '60° logokontseptsioonid, täheanimatsioon, M/W vektorid ja taustatestid.',
  },
  {
    id: 'lab',
    title: 'Mosaiigi Lab',
    category: 'Materjalide testimine',
    description: '1–4 tooni mosaiigisegude, helendava liiva ja 15 kg ämbri kujundamine.',
  },
  {
    id: 'elements',
    title: '60° Elemendid',
    category: 'Pakend & Graafika',
    description: 'Rombide süsteem, pakendietiketid, seeriad ja graafilised mustrid.',
  },
  {
    id: 'cards',
    title: 'Kaardid & Videod',
    category: 'Jõulukaardid & Lühivideod',
    description: 'Interaktiivsed "Turn off the lights" jõulukaardid, HTML-eksport ja 11 s lühivideod (WebM/PNG).',
  },
  {
    id: 'signature',
    title: 'E-posti signatuur',
    category: 'Ametlik kommunikatsioon',
    description: 'Ametliku e-kirja signatuuri generaator salvestuva sisuga.',
  },
  {
    id: 'brandbook',
    title: 'Brand Book',
    category: 'Reeglistik & PDF',
    description: 'Täielik prinditav brändiraamat värvikoodide, fontide ja kasutusreeglitega.',
  },
  {
    id: 'web',
    title: 'Web Visuals',
    category: 'Digikanalid',
    description: 'Desktop, tahvel, mobiil, OG-jagamiskaardid ja digibännerid.',
  },
  {
    id: 'website',
    title: 'Veebiprototüüp',
    category: 'Ideede testimine',
    description: 'Kliendiveebi ja e-poe vaadete testimine erinevatel ekraanidel.',
  },
  {
    id: 'admin',
    title: 'Admin & Kataloog',
    category: 'Haldus',
    description: 'Bränditekstide, kontaktandmete ja tootekataloogi haldus.',
  },
];

const QUICK_COLORS = [
  { name: 'Obsidian', hex: '#050505', darkText: false },
  { name: 'Midnight', hex: '#101820', darkText: false },
  { name: 'Mineral Paper', hex: '#F4F4F0', darkText: true },
  { name: 'Granit B', hex: '#3A3D40', darkText: false },
  { name: 'Lagoon PSB', hex: '#38F2FF', darkText: true },
  { name: 'Meadow PYG', hex: '#3BFF8C', darkText: true },
  { name: 'Deep Blue PBL', hex: '#6E8CFF', darkText: false },
];

const CATEGORY_TABS: { id: AssetCategory; label: string }[] = [
  { id: 'all', label: 'Kõik' },
  { id: 'lab-photo', label: 'Laborifotod' },
  { id: 'architecture', label: 'Arhitektuur' },
  { id: 'materials', label: 'Tooted & Materjalid' },
  { id: 'brand', label: 'Bränd & Pakend' },
  { id: 'custom', label: 'Minu lisatud' },
];

function loadCustomVisuals(): StudioVisualAsset[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_ASSETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const MillionGlowStudioHub: React.FC = () => {
  const {
    setWorkspaceView,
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
    wordmarkStyle,
    setLogoCompareOpen,
    brandContent,
  } = useMillionGlowStore();

  const [pngTransparent, setPngTransparent] = useState<boolean>(true);
  const [feedbackKey, setFeedbackKey] = useState<string | null>(null);

  const [assetCategory, setAssetCategory] = useState<AssetCategory>('all');
  const [assetQuery, setAssetQuery] = useState<string>('');
  const [customAssets, setCustomAssets] = useState<StudioVisualAsset[]>(() =>
    loadCustomVisuals()
  );
  const [lightboxAsset, setLightboxAsset] = useState<StudioVisualAsset | null>(null);

  const [uploadOpen, setUploadOpen] = useState<boolean>(false);
  const [uploadTitle, setUploadTitle] = useState<string>('');
  const [uploadCategory, setUploadCategory] =
    useState<Exclude<AssetCategory, 'all'>>('custom');
  const [uploadNote, setUploadNote] = useState<string>('');
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [uploadFilename, setUploadFilename] = useState<string>('');
  const [uploadError, setUploadError] = useState<string | null>(null);

  const lockupRefs = useRef<Record<LockupVariant, HTMLDivElement | null>>({
    horizontal: null,
    stacked: null,
    icon: null,
    wordmark: null,
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CUSTOM_ASSETS_STORAGE_KEY,
        JSON.stringify(customAssets)
      );
    } catch {
      setUploadError('Brauseri salvestusruum on täis — kasuta väiksemat pildifaili.');
    }
  }, [customAssets]);

  useEffect(() => {
    if (!lightboxAsset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxAsset(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxAsset]);

  const primaryConcepts = useMemo(
    () =>
      PRIMARY_CONCEPT_IDS.map(
        (id) => LOGO_CONCEPTS.find((item) => item.id === id)!
      ),
    []
  );

  const activeConcept =
    LOGO_CONCEPTS.find((c) => c.id === concept) ?? LOGO_CONCEPTS[0];
  const activeGlowMeta =
    GLOW_ACCENTS.find((g) => g.id === glowAccent) ?? GLOW_ACCENTS[0];
  const palette = getSurfacePalette(
    theme,
    glowAccent,
    undefined,
    nightSurface,
    logoInk
  );
  const nightBgHex = getNightSurfaceHex(nightSurface);
  const logoInkHex = getLogoInkHex(logoInk);
  const activeNightAccent = getGlowHex(glowAccent, 'night');

  const allAssets = useMemo(
    () => [...customAssets, ...OFFICIAL_VISUAL_ASSETS],
    [customAssets]
  );

  const filteredAssets = useMemo(() => {
    const q = assetQuery.trim().toLowerCase();
    return allAssets.filter((item) => {
      const catMatch =
        assetCategory === 'all'
          ? true
          : assetCategory === 'custom'
          ? Boolean(item.isCustom) || item.category === 'custom'
          : item.category === assetCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.sourceLabel.toLowerCase().includes(q) ||
        item.usageNote.toLowerCase().includes(q) ||
        item.filename.toLowerCase().includes(q)
      );
    });
  }, [allAssets, assetCategory, assetQuery]);

  const flashFeedback = (key: string) => {
    setFeedbackKey(key);
    window.setTimeout(() => {
      setFeedbackKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const fileSuffix = (t: SurfaceTheme) =>
    t === 'night' ? `night-${nightSurface}` : `${t}-${logoInk}`;

  const handleDownloadLogo = (lockupId: LockupVariant, format: 'svg' | 'png') => {
    const svg = lockupRefs.current[lockupId]?.querySelector('svg') ?? null;
    const filename = `million-glow-${concept}-${lockupId}-${glowAccent}-${fileSuffix(theme)}`;
    if (format === 'svg') {
      downloadSvgElement(svg, filename);
      flashFeedback(`dl-svg-${lockupId}`);
    } else {
      downloadPngFromSvg(svg, filename, pngTransparent ? null : palette.bg);
      flashFeedback(`dl-png-${lockupId}`);
    }
  };

  const handleCopyLogoSvg = async (lockupId: LockupVariant) => {
    const svg = lockupRefs.current[lockupId]?.querySelector('svg') ?? null;
    const ok = await copySvgElement(svg);
    if (ok) flashFeedback(`cp-svg-${lockupId}`);
  };

  const handleCopyLogoPng = async (lockupId: LockupVariant) => {
    const svg = lockupRefs.current[lockupId]?.querySelector('svg') ?? null;
    const ok = await copyPngFromSvg(svg, pngTransparent ? null : palette.bg);
    if (ok) {
      flashFeedback(`cp-png-${lockupId}`);
    } else {
      // Graceful fallback when browser blocks clipboard image writes inside iframe
      const filename = `million-glow-${concept}-${lockupId}-${glowAccent}-${fileSuffix(theme)}`;
      downloadPngFromSvg(svg, filename, pngTransparent ? null : palette.bg);
      flashFeedback(`dl-png-${lockupId}`);
    }
  };

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      flashFeedback(key);
    } catch {
      // ignore
    }
  };

  const handleDownloadImageAsset = async (asset: StudioVisualAsset) => {
    try {
      let blob: Blob | null = null;
      if (asset.composite) {
        blob = await exportSceneCompositePng(
          asset.composite.scene,
          asset.composite.dosageGramsPerKg,
          asset.composite.nightMode
        );
      }
      if (!blob) {
        const res = await fetch(asset.src);
        blob = await res.blob();
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = asset.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      flashFeedback(`asset-dl-${asset.id}`);
    } catch {
      const link = document.createElement('a');
      link.href = asset.src;
      link.download = asset.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      flashFeedback(`asset-dl-${asset.id}`);
    }
  };

  const handleCopyImageAsset = async (asset: StudioVisualAsset) => {
    try {
      let blob: Blob | null = null;
      if (asset.composite) {
        blob = await exportSceneCompositePng(
          asset.composite.scene,
          asset.composite.dosageGramsPerKg,
          asset.composite.nightMode
        );
      } else {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('Image load failed'));
          img.src = asset.src;
        });
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 1200;
        canvas.height = img.naturalHeight || 800;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');
        if (asset.rotate180) {
          ctx.translate(canvas.width, canvas.height);
          ctx.rotate(Math.PI);
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, 'image/png')
        );
      }
      if (blob && typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        flashFeedback(`asset-cp-${asset.id}`);
        return;
      }
      await navigator.clipboard.writeText(asset.src);
      flashFeedback(`asset-cp-${asset.id}`);
    } catch {
      try {
        await navigator.clipboard.writeText(asset.src);
        flashFeedback(`asset-cp-${asset.id}`);
      } catch {
        // ignore
      }
    }
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3.5 * 1024 * 1024) {
      setUploadError('Vali pilt suurusega kuni 3,5 MB, et see püsiks brauseri varamus.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) return;
      setUploadPreview(result);
      setUploadFilename(file.name);
      if (!uploadTitle.trim()) {
        setUploadTitle(file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCustomAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadPreview || !uploadTitle.trim()) {
      setUploadError('Lisa pildifail ja anna visuaalile nimi.');
      return;
    }
    const next: StudioVisualAsset = {
      id: `custom-${Date.now()}`,
      title: uploadTitle.trim(),
      category: uploadCategory,
      sourceLabel: 'Stuudiosse lisatud · Ametlik',
      usageNote: uploadNote.trim() || 'Kasutaja lisatud ettevõtte visuaal.',
      src: uploadPreview,
      filename: uploadFilename || `${uploadTitle.trim().toLowerCase().replace(/\s+/g, '-')}.png`,
      isCustom: true,
      addedAt: new Date().toLocaleDateString('et-EE'),
    };
    setCustomAssets((prev) => [next, ...prev]);
    setUploadTitle('');
    setUploadNote('');
    setUploadPreview(null);
    setUploadFilename('');
    setUploadError(null);
    setUploadOpen(false);
    setAssetCategory('all');
  };

  const handleRemoveCustomAsset = (id: string) => {
    setCustomAssets((prev) => prev.filter((item) => item.id !== id));
    if (lightboxAsset?.id === id) setLightboxAsset(null);
  };

  return (
    <div className="py-10 lg:py-12 space-y-14">
      {/* Studio Overview Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800/80">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-spec tabular-nums text-zinc-500 dark:text-zinc-400">
            <span>Million Glow Stuudio</span>
            <span aria-hidden="true">·</span>
            <span>Ametlik brändi- ja visuaalivaramu</span>
            <span aria-hidden="true">·</span>
            <span>{allAssets.length} visuaali</span>
            <span aria-hidden="true">·</span>
            <span>{STUDIO_LABS.length} töötuba</span>
          </div>
          <h1
            className="mt-3 text-2xl sm:text-4xl font-light tracking-tight leading-[1.14] text-zinc-950 dark:text-white text-balance"
            style={theme !== 'night' ? { color: logoInkHex } : undefined}
          >
            Kogu Million Glow visuaalne identiteet ühes ametlikus stuudios.
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            Laadi alla ja kopeeri ametlikke logosid (SVG ja PNG), halda kõiki ettevõtte laborifotosid ja visuaale ning testi uusi materjali-, pakendi- ja brändiideid.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setLogoCompareOpen(true)}
            className="px-4 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Võrdle logosid
          </button>
          <button
            type="button"
            onClick={() => setUploadOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
          >
            <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Lisa visuaal varamusse</span>
          </button>
        </div>
      </section>

      {/* 01. OFFICIAL LOGO KIT (ONE-CLICK COPY & DOWNLOAD) */}
      <section id="ametlikud-logod" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
              01 · Ametlikud logod · Kopeerimine ja allalaadimine
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-light text-zinc-950 dark:text-white">
              Ametlik logopakett — {activeConcept.name}
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              {activeConcept.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setWorkspaceView('studio');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            <span>Ava täielik Logo Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Clean Single-Row Studio Logo Controls */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-4 flex flex-wrap items-center justify-between gap-3">
          {/* Official Concept Selector */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
            role="group"
            aria-label="Ametlik logokontseptsioon"
          >
            {primaryConcepts.map((item) => {
              const active = concept === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setConcept(item.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Surface, Glow & PNG Background Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <SurfaceThemeSwitch
              value={theme}
              onChange={setTheme}
              glowAccent={glowAccent}
              inkTone={logoInk}
              onChangeInkTone={setLogoInk}
            />

            {theme === 'night' && (
              <div
                className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900/70"
                role="group"
                aria-label="Öötausta toon"
              >
                {NIGHT_SURFACES.map((surface) => (
                  <button
                    key={surface.id}
                    type="button"
                    onClick={() => setNightSurface(surface.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      nightSurface === surface.id
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0"
                      style={{ backgroundColor: surface.hex }}
                      aria-hidden="true"
                    />
                    <span>{surface.label}</span>
                  </button>
                ))}
              </div>
            )}

            {theme !== 'night' && (
              <div
                className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900/70"
                role="group"
                aria-label="Logo tinditoon"
              >
                {LOGO_INK_TONES.map((tone) => (
                  <button
                    key={tone.id}
                    type="button"
                    onClick={() => setLogoInk(tone.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      logoInk === tone.id
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0"
                      style={{ backgroundColor: tone.hex }}
                      aria-hidden="true"
                    />
                    <span>{tone.label}</span>
                  </button>
                ))}
              </div>
            )}

            <div
              className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900/70"
              role="group"
              aria-label="Helendustoon"
            >
              {GLOW_ACCENTS.map((item) => {
                const active = glowAccent === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGlowAccent(item.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    <MWStarSwatchIcon
                      glowColor={item.nightHex}
                      active={active}
                      size={14}
                    />
                    <span>{item.code}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPngTransparent((v) => !v)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                pngTransparent
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-500 dark:bg-zinc-800 dark:text-white'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
              title="Määra, kas PNG eksport ja kopeerimine on läbipaistva taustaga või täistaustaga"
            >
              {pngTransparent ? 'PNG: läbipaistev' : 'PNG: taustaga'}
            </button>
          </div>
        </div>

        {/* 4 Official Logo Lockup Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {LOCKUP_CARDS.map((card) => {
            const copiedSvg = feedbackKey === `cp-svg-${card.id}`;
            const copiedPng = feedbackKey === `cp-png-${card.id}`;
            const downloadedSvg = feedbackKey === `dl-svg-${card.id}`;
            const downloadedPng = feedbackKey === `dl-png-${card.id}`;
            return (
              <div
                key={card.id}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col"
              >
                <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex items-baseline justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {card.label}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {card.usage}
                    </p>
                  </div>
                  <span className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400 whitespace-nowrap shrink-0">
                    {theme === 'night'
                      ? `${nightBgHex} · ${activeGlowMeta.code}`
                      : `${logoInkHex.toUpperCase()} · ${theme === 'mono' ? 'Mono' : 'Päev'}`}
                  </span>
                </div>

                {/* Live Logo Stage */}
                <div
                  className="min-h-[180px] p-8 flex items-center justify-center transition-colors"
                  style={{ backgroundColor: palette.bg }}
                >
                  <div
                    ref={(el) => {
                      lockupRefs.current[card.id] = el;
                    }}
                    className={`w-full flex items-center justify-center ${
                      card.id === 'icon'
                        ? 'max-w-[92px]'
                        : card.id === 'stacked'
                        ? 'max-w-[200px]'
                        : 'max-w-[320px]'
                    }`}
                  >
                    <MillionGlowLogoSvg
                      concept={concept}
                      variant={card.id}
                      wordmarkStyle={wordmarkStyle}
                      theme={theme}
                      glowAccent={glowAccent}
                      logoInk={logoInk}
                      digitalGlow={theme === 'day' && digitalGlow}
                      idSuffix={`vault-${card.id}`}
                      className="w-full h-auto"
                    />
                  </div>
                </div>

                {/* Copy & Download Action Bar */}
                <div className="px-4 py-3 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 sm:grid-cols-4 gap-2 bg-zinc-50/70 dark:bg-[#08090B]">
                  <button
                    type="button"
                    onClick={() => handleCopyLogoSvg(card.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedSvg ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedSvg ? 'Kopeeritud' : 'Kopeeri SVG'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyLogoPng(card.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedPng ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedPng ? 'Kopeeritud' : 'Kopeeri PNG'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadLogo(card.id, 'svg')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
                  >
                    {downloadedSvg ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>SVG</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadLogo(card.id, 'png')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#F4F4F0] dark:hover:bg-[#38F2FF]/15 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {downloadedPng ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>PNG 4×</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 02. OFFICIAL VISUAL VAULT */}
      <section
        id="visuaalide-varamu"
        className="pt-12 border-t border-zinc-200 dark:border-zinc-800/80 space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
              02 · Visuaalide varamu · Laborifotod · Arhitektuur · Tooted
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-light text-zinc-950 dark:text-white">
              Kõik ettevõtte ametlikud visuaalid ja fotod
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={assetQuery}
                onChange={(e) => setAssetQuery(e.target.value)}
                placeholder="Otsi visuaali või failinime..."
                aria-label="Otsi visuaalide varamust"
                className="pl-8 pr-3 py-2 rounded-lg text-xs border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 w-60"
              />
            </div>

            <button
              type="button"
              onClick={() => setUploadOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{uploadOpen ? 'Sulge lisamine' : 'Lisa uus visuaal'}</span>
            </button>
          </div>
        </div>

        {/* Add Custom Visual Panel */}
        {uploadOpen && (
          <form
            onSubmit={handleSaveCustomAsset}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                  Lisa uus visuaal Million Glow Stuudio varamusse
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Toetab PNG, JPG, WEBP ja SVG faile (kuni 3,5 MB). Salvestub automaatselt sinu brauserisse.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                aria-label="Sulge"
                className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-4">
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Pildifail
                </label>
                <label className="flex flex-col items-center justify-center min-h-[132px] rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/50 p-4 text-center cursor-pointer hover:border-zinc-500 transition-colors">
                  {uploadPreview ? (
                    <img
                      src={uploadPreview}
                      alt="Eelvaade"
                      className="max-h-28 w-auto rounded object-contain"
                    />
                  ) : (
                    <div className="space-y-1">
                      <ImagePlus
                        className="w-5 h-5 mx-auto text-zinc-400"
                        aria-hidden="true"
                      />
                      <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        Vali fail arvutist
                      </span>
                      <span className="block text-[11px] text-zinc-500">
                        PNG, JPG, WEBP või SVG
                      </span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={handleFileSelected}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="studio-asset-title"
                    className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5"
                  >
                    Visuaali nimi
                  </label>
                  <input
                    id="studio-asset-title"
                    type="text"
                    required
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    placeholder="Nt: Uus fassaadinäidis öösel"
                    className="w-full px-3 py-2 rounded-lg text-xs border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-950 dark:text-white focus:outline-none focus:border-zinc-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="studio-asset-category"
                    className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5"
                  >
                    Kategooria
                  </label>
                  <select
                    id="studio-asset-category"
                    value={uploadCategory}
                    onChange={(e) =>
                      setUploadCategory(
                        e.target.value as Exclude<AssetCategory, 'all'>
                      )
                    }
                    className="w-full px-3 py-2 rounded-lg text-xs border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-950 dark:text-white focus:outline-none focus:border-zinc-400"
                  >
                    <option value="custom">Minu lisatud</option>
                    <option value="lab-photo">Laborifotod</option>
                    <option value="architecture">Arhitektuur</option>
                    <option value="materials">Tooted & Materjalid</option>
                    <option value="brand">Bränd & Pakend</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="studio-asset-note"
                    className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5"
                  >
                    Märkus / kasutuskoht
                  </label>
                  <input
                    id="studio-asset-note"
                    type="text"
                    value={uploadNote}
                    onChange={(e) => setUploadNote(e.target.value)}
                    placeholder="Nt: Esitlusmaterjal arhitektile või Instagrami kampaania"
                    className="w-full px-3 py-2 rounded-lg text-xs border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-950 dark:text-white focus:outline-none focus:border-zinc-400"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center justify-between gap-3 pt-1">
                  {uploadError ? (
                    <span className="text-xs text-red-500">{uploadError}</span>
                  ) : (
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {uploadFilename || 'Faili pole veel valitud'}
                    </span>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
                  >
                    Salvesta varamusse
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 w-fit"
          role="tablist"
          aria-label="Visuaalide kategooriad"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = assetCategory === tab.id;
            const count =
              tab.id === 'all'
                ? allAssets.length
                : tab.id === 'custom'
                ? allAssets.filter((a) => a.isCustom || a.category === 'custom').length
                : allAssets.filter((a) => a.category === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setAssetCategory(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                <span>{tab.label}</span>
                <span className="ml-1.5 font-mono-spec tabular-nums opacity-65">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Visuals Grid */}
        {filteredAssets.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-10 text-center space-y-3">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {assetCategory === 'custom'
                ? 'Sinu lisatud visuaale pole veel varamus.'
                : 'Otsingule vastavaid visuaale ei leitud.'}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {assetCategory === 'custom'
                ? 'Laadi üles oma fotod, visuaalid või maketid, et kõik ettevõtte failid oleksid ühes kohas.'
                : 'Proovi teist märksõna või vali kategooria "Kõik".'}
            </p>
            <div>
              {assetCategory === 'custom' ? (
                <button
                  type="button"
                  onClick={() => setUploadOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lisa esimene visuaal</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setAssetQuery('');
                    setAssetCategory('all');
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 cursor-pointer"
                >
                  Näita kõiki visuaale
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredAssets.map((asset) => {
              const copied = feedbackKey === `asset-cp-${asset.id}`;
              const downloaded = feedbackKey === `asset-dl-${asset.id}`;
              return (
                <article
                  key={asset.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] overflow-hidden flex flex-col group"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxAsset(asset)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38F2FF]"
                    aria-label={`Ava täisekraanil: ${asset.title}`}
                  >
                    {asset.composite ? (
                      <PhotoluminescentSceneComposite
                        scene={asset.composite.scene}
                        dosageGramsPerKg={asset.composite.dosageGramsPerKg}
                        nightMode={asset.composite.nightMode}
                        alt={asset.title}
                        imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <ResilientImage
                        src={asset.src}
                        alt={asset.title}
                        fallbackTitle={asset.title}
                        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                          asset.rotate180 ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                    <span className="absolute top-3 right-3 p-1.5 rounded-md bg-black/65 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-spec text-zinc-500 dark:text-zinc-400">
                        <span className="truncate">{asset.sourceLabel}</span>
                        {asset.isCustom && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCustomAsset(asset.id)}
                            aria-label={`Eemalda ${asset.title}`}
                            className="text-zinc-400 hover:text-red-500 transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <h3 className="mt-1 text-sm font-semibold text-zinc-950 dark:text-white">
                        {asset.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {asset.usageNote}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyImageAsset(asset)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{copied ? 'Kopeeritud' : 'Kopeeri pilt'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadImageAsset(asset)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
                      >
                        {downloaded ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{downloaded ? 'Laetud' : 'Laadi alla'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 03. IDEA TESTING LABS & QUICK OFFICIAL BRAND REFERENCE */}
      <section
        id="tootoad"
        className="pt-12 border-t border-zinc-200 dark:border-zinc-800/80 space-y-8"
      >
        <div>
          <p className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
            03 · Töötoad ja ideede testimine
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-light text-zinc-950 dark:text-white">
            Stuudio tööriistad ja katselaborid
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STUDIO_LABS.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => {
                setWorkspaceView(lab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                    {lab.category}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-2 text-sm font-semibold text-zinc-950 dark:text-white">
                  {lab.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {lab.description}
                </p>
              </div>
              <span
                className="text-xs font-medium"
                style={{
                  color: theme === 'night' ? activeNightAccent : logoInkHex,
                }}
              >
                Ava töötuba
              </span>
            </button>
          ))}
        </div>

        {/* Quick Official Color Tokens & Brand Details */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
              Ametlikud värvikoodid ja kiirandmed (klõpsa kopeerimiseks)
            </h3>
            <span className="font-mono-spec text-xs text-zinc-500 dark:text-zinc-400">
              Manrope · IBM Plex Mono · Montserrat
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {QUICK_COLORS.map((swatch) => {
              const copied = feedbackKey === `hex-${swatch.hex}`;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyText(swatch.hex, `hex-${swatch.hex}`)}
                  className="text-left rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer"
                >
                  <div
                    className="h-12 flex items-end justify-end p-2"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {copied && (
                      <Check
                        className={`w-3.5 h-3.5 ${
                          swatch.darkText ? 'text-zinc-900' : 'text-white'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="p-2 bg-zinc-50 dark:bg-zinc-950">
                    <div className="text-[11px] font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {swatch.name}
                    </div>
                    <div className="font-mono-spec text-[10px] tabular-nums text-zinc-500 dark:text-zinc-400">
                      {copied ? 'Kopeeritud' : swatch.hex}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-2 text-xs">
            {[
              { label: 'Ettevõte', value: brandContent.companyName },
              { label: 'E-post', value: brandContent.contactEmail },
              { label: 'Loosung', value: brandContent.signatureLine },
            ].map((item) => {
              const key = `brand-${item.label}`;
              const copied = feedbackKey === key;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleCopyText(item.value, key)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer"
                >
                  <span className="text-zinc-500 dark:text-zinc-400">
                    {item.label}:
                  </span>
                  <span className="font-medium text-zinc-950 dark:text-white">
                    {item.value}
                  </span>
                  {copied ? (
                    <Check className="w-3 h-3 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3 h-3 text-zinc-400" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Visual Inspection */}
      {lightboxAsset && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxAsset.title}
          onClick={() => setLightboxAsset(null)}
        >
          <div
            className="max-w-5xl w-full rounded-2xl border border-zinc-800 bg-[#0B0C0E] text-zinc-100 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-mono-spec text-[11px] text-zinc-400">
                  {lightboxAsset.sourceLabel} · {lightboxAsset.filename}
                </div>
                <h3 className="text-sm font-semibold text-white truncate">
                  {lightboxAsset.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxAsset(null)}
                aria-label="Sulge eelvaade"
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-black flex items-center justify-center max-h-[70vh] overflow-hidden p-4">
              {lightboxAsset.composite ? (
                <div className="w-full max-w-4xl aspect-[16/9] rounded overflow-hidden">
                  <PhotoluminescentSceneComposite
                    scene={lightboxAsset.composite.scene}
                    dosageGramsPerKg={lightboxAsset.composite.dosageGramsPerKg}
                    nightMode={lightboxAsset.composite.nightMode}
                    alt={lightboxAsset.title}
                  />
                </div>
              ) : (
                <img
                  src={lightboxAsset.src}
                  alt={lightboxAsset.title}
                  referrerPolicy="no-referrer"
                  className={`max-h-[64vh] w-auto object-contain rounded ${
                    lightboxAsset.rotate180 ? 'rotate-180' : ''
                  }`}
                />
              )}
            </div>

            <div className="px-5 py-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-zinc-400">{lightboxAsset.usageNote}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopyImageAsset(lightboxAsset)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-zinc-700 text-zinc-200 hover:bg-zinc-800 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {feedbackKey === `asset-cp-${lightboxAsset.id}` ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {feedbackKey === `asset-cp-${lightboxAsset.id}`
                      ? 'Kopeeritud'
                      : 'Kopeeri pilt'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadImageAsset(lightboxAsset)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#38F2FF] text-[#050505] hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Laadi alla</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
