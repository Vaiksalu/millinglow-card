import React, { useEffect, useMemo, useRef } from 'react';
import facadeCleanDayImg from '../assets/images/facade_exterior_clean_day_1797261768464.jpg';
import facadeCleanTwilightImg from '../assets/images/facade_exterior_clean_twilight_1797261769679.jpg';
import interiorKitchenImg from '../assets/images/interior_kitchen_mineral_1797261773292.jpg';
import interiorBathroomImg from '../assets/images/interior_bathroom_mineral_1797261772762.jpg';
import interiorEntrywayImg from '../assets/images/interior_entryway_mineral_1797261771995.jpg';
import urbanPlazaImg from '../assets/images/urban_plaza_mineral_1797262181954.jpg';
import playgroundMineralImg from '../assets/images/playground_mineral_1797262181899.jpg';
import resilienceShelterImg from '../assets/images/resilience_shelter_mineral_1797262184774.jpg';
import heroModernVillaDayImg from '../assets/images/hero_modern_villa_day_1797262675528.jpg';
import heroModernVillaTwilightImg from '../assets/images/hero_modern_villa_twilight_1797262677389.jpg';
import plasterWhiteLivingImg from '../assets/images/plaster_white_living_villa_1797262679361.jpg';
import plasterBlueSpaImg from '../assets/images/plaster_blue_coastal_spa_1797262679243.jpg';
import plasterMulticolorHallImg from '../assets/images/plaster_multicolor_arch_hall_1797262682003.jpg';
import heroMirrorBacklightBathImg from '../assets/images/hero_mirror_backlight_bath_1797263979819.jpg';
import heroFacadeSconceDetailImg from '../assets/images/hero_facade_sconce_detail_1797263980540.jpg';
import heroGardenLandscapeWallImg from '../assets/images/hero_garden_landscape_wall_1797263981766.jpg';

export const ARCHITECTURAL_SCENE_IMAGES = {
  facadeDay: facadeCleanDayImg,
  facadeTwilight: facadeCleanTwilightImg,
  kitchen: interiorKitchenImg,
  bathroom: interiorBathroomImg,
  entryway: interiorEntrywayImg,
  urban: urbanPlazaImg,
  playground: playgroundMineralImg,
  shelter: resilienceShelterImg,
  villaDay: heroModernVillaDayImg,
  villaTwilight: heroModernVillaTwilightImg,
  whiteLiving: plasterWhiteLivingImg,
  blueSpa: plasterBlueSpaImg,
  multicolorHall: plasterMulticolorHallImg,
  mirrorBath: heroMirrorBacklightBathImg,
  facadeSconce: heroFacadeSconceDetailImg,
  gardenWall: heroGardenLandscapeWallImg,
} as const;

export type ArchitecturalSceneId =
  | 'facade-day'
  | 'facade-night'
  | 'villa-day'
  | 'villa-night'
  | 'mirror-bath'
  | 'facade-sconce'
  | 'garden-wall'
  | 'white-living'
  | 'blue-spa'
  | 'multicolor-hall'
  | 'kitchen'
  | 'bathroom'
  | 'entryway'
  | 'urban'
  | 'playground'
  | 'shelter';

interface NormRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface NormEllipse {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

type NormPolygon = [number, number][];

/** Localized light-memory charge zone where electric/architectural light fell onto mineral plaster */
export type LightChargeZone =
  | {
      kind: 'ring';
      cx: number;
      cy: number;
      innerRx: number;
      innerRy: number;
      spread: number; // radial falloff outside inner rim in normalized ellipse units
      boost: number;
    }
  | {
      kind: 'cone-vertical';
      cx: number;
      cy: number;
      upHeight: number;
      downHeight: number;
      spreadSlope: number; // horizontal expansion per vertical unit
      baseWidth: number;
      boost: number;
    }
  | {
      kind: 'band';
      x: number;
      y: number;
      w: number;
      falloffY: number;
      boost: number;
    };

interface SceneOpticsConfig {
  id: ArchitecturalSceneId;
  imageSrc: string;
  defaultAlt: string;
  labelEt: string;
  distanceLabel: string;
  /** Physical wall region rectangles in normalized [0..1] image coordinates */
  wallRects?: NormRect[];
  /** Optional perspective or curved wall polygons in normalized [0..1] coordinates */
  wallPolygons?: NormPolygon[];
  /** Foreground objects that occlude the mineral plaster wall */
  excludeRects?: NormRect[];
  excludePolygons?: NormPolygon[];
  excludeEllipses?: NormEllipse[];
  /** Localized high-lux light-charging zones (e.g., behind backlit mirror, wall sconces, under-cabinet LED) */
  lightChargeZones?: LightChargeZone[];
  /** Ambient baseline charge on unlit wall areas when lightChargeZones are present (0..1) */
  ambientChargeFloor?: number;
  /** Base pinpoint count at 30 g/kg MAX across the visible wall area */
  maxStarCountAt30g: number;
  /** Min/max pinpoint draw size in px on a 1376×768 optical buffer (1.0–1.6 mm calibrated) */
  minPointPx: number;
  maxPointPx: number;
  /** How much to dim the base photo when in night mode */
  nightDimAlpha: number;
  /** Subtle ambient cool blue-black tint over the plaster wall in night mode */
  wallNightTintAlpha: number;
  /** Optional optical brightness multiplier */
  glowIntensity?: number;
  /** When true, verifies every star pixel & 4px margin is dark mineral plaster on the base photo */
  pixelLockDarkPlaster?: boolean;
  /** Suppresses harsh white pinpoint cores for realistic distant architectural viewing */
  softDistantOptics?: boolean;
  seed: number;
}

export const ARCHITECTURAL_SCENES: Record<ArchitecturalSceneId, SceneOpticsConfig> = {
  'facade-day': {
    id: 'facade-day',
    imageSrc: facadeCleanDayImg,
    defaultAlt:
      'Põhjamaine tume mineraalkrohviga fassaad päevavalguses (1,0–1,6 mm, 3,5 m vaatekaugus)',
    labelEt: 'Fassaad · Päevavalgus',
    distanceLabel: '3,5 m · Õues',
    wallRects: [
      { x: 0.0, y: 0.118, w: 0.097, h: 0.818 },
      { x: 0.097, y: 0.118, w: 0.233, h: 0.122 },
      { x: 0.33, y: 0.118, w: 0.67, h: 0.818 },
    ],
    maxStarCountAt30g: 9800,
    minPointPx: 0.85,
    maxPointPx: 1.55,
    nightDimAlpha: 0.68,
    wallNightTintAlpha: 0.28,
    seed: 1091,
  },
  'facade-night': {
    id: 'facade-night',
    imageSrc: facadeCleanTwilightImg,
    defaultAlt:
      'Põhjamaine tume mineraalkrohviga fassaad täispimeduses peene 1,0–1,6 mm glowsand-helendusega',
    labelEt: 'Fassaad · Täispimedus',
    distanceLabel: '3,5 m · Täispimedus',
    wallRects: [
      { x: 0.0, y: 0.175, w: 0.141, h: 0.733 },
      { x: 0.292, y: 0.175, w: 0.708, h: 0.733 },
    ],
    maxStarCountAt30g: 10400,
    minPointPx: 0.85,
    maxPointPx: 1.55,
    nightDimAlpha: 0.42,
    wallNightTintAlpha: 0.18,
    seed: 1503,
  },
  kitchen: {
    id: 'kitchen',
    imageSrc: interiorKitchenImg,
    defaultAlt:
      'Minimalistlik köök tumeda mineraalmosaiikkrohviga tagaseinal (1,0–1,6 mm glowsand)',
    labelEt: 'Köök · Sisedisain',
    distanceLabel: '2,2 m · Köök',
    wallRects: [{ x: 0.134, y: 0.068, w: 0.796, h: 0.63 }],
    excludeRects: [
      { x: 0.275, y: 0.562, w: 0.045, h: 0.14 },
      { x: 0.459, y: 0.633, w: 0.094, h: 0.072 },
    ],
    lightChargeZones: [
      { kind: 'band', x: 0.14, y: 0.072, w: 0.78, falloffY: 0.24, boost: 1.9 },
    ],
    ambientChargeFloor: 0.45,
    maxStarCountAt30g: 5800,
    minPointPx: 1.0,
    maxPointPx: 1.85,
    nightDimAlpha: 0.56,
    wallNightTintAlpha: 0.24,
    seed: 2219,
  },
  bathroom: {
    id: 'bathroom',
    imageSrc: interiorBathroomImg,
    defaultAlt:
      'Põhjamaine spa-vannituba tumeda niiskuskindla mineraalkrohviga seinal (1,0–1,6 mm glowsand)',
    labelEt: 'Vannituba · Sisedisain',
    distanceLabel: '2,2 m · Vannituba',
    wallRects: [{ x: 0.032, y: 0.0, w: 0.935, h: 0.896 }],
    excludeEllipses: [{ cx: 0.388, cy: 0.29, rx: 0.09, ry: 0.16 }],
    excludeRects: [
      { x: 0.373, y: 0.508, w: 0.062, h: 0.064 },
      { x: 0.292, y: 0.584, w: 0.173, h: 0.365 },
      { x: 0.58, y: 0.686, w: 0.326, h: 0.265 },
    ],
    maxStarCountAt30g: 6800,
    minPointPx: 1.0,
    maxPointPx: 1.85,
    nightDimAlpha: 0.58,
    wallNightTintAlpha: 0.22,
    seed: 3187,
  },
  entryway: {
    id: 'entryway',
    imageSrc: interiorEntrywayImg,
    defaultAlt:
      'Kaasaegne esik ja koridor tumeda mineraalkrohviga aktsentseinal (1,0–1,6 mm glowsand)',
    labelEt: 'Esik · Sisedisain',
    distanceLabel: '2,5 m · Esik',
    wallRects: [{ x: 0.141, y: 0.045, w: 0.637, h: 0.83 }],
    excludeRects: [
      { x: 0.132, y: 0.272, w: 0.095, h: 0.365 },
      { x: 0.412, y: 0.595, w: 0.064, h: 0.15 },
      { x: 0.384, y: 0.728, w: 0.314, h: 0.195 },
    ],
    maxStarCountAt30g: 6200,
    minPointPx: 0.95,
    maxPointPx: 1.75,
    nightDimAlpha: 0.62,
    wallNightTintAlpha: 0.24,
    seed: 4409,
  },
  urban: {
    id: 'urban',
    imageSrc: urbanPlazaImg,
    defaultAlt:
      'Linnakeskkond: tume mineraalkrohviga tugimüür ja jalakäijate ala õhtuhämaruses (1,0–1,6 mm glowsand)',
    labelEt: 'Linnakeskkond · Avalik ruum',
    distanceLabel: '3,5 m · Linnaruum',
    wallPolygons: [
      [
        [0.0, 0.515],
        [0.105, 0.455],
        [0.39, 0.3],
        [0.94, 0.0],
        [1.0, 0.0],
        [1.0, 0.855],
        [0.918, 0.822],
        [0.918, 0.742],
        [0.225, 0.618],
        [0.105, 0.604],
        [0.0, 0.578],
      ],
    ],
    excludeRects: [{ x: 0.15, y: 0.515, w: 0.088, h: 0.16 }],
    maxStarCountAt30g: 9400,
    minPointPx: 0.85,
    maxPointPx: 1.55,
    nightDimAlpha: 0.34,
    wallNightTintAlpha: 0.18,
    seed: 5519,
  },
  playground: {
    id: 'playground',
    imageSrc: playgroundMineralImg,
    defaultAlt:
      'Laste mänguväljak: kaarjas tume mineraalkrohviga mängusein Põhjamaa hämaruses (1,0–1,6 mm glowsand)',
    labelEt: 'Laste mänguväljak · 0 W turvalisus',
    distanceLabel: '3,2 m · Mänguväljak',
    wallPolygons: [
      [
        [0.036, 0.486],
        [0.072, 0.468],
        [0.155, 0.504],
        [0.248, 0.514],
        [0.44, 0.506],
        [0.642, 0.468],
        [0.768, 0.422],
        [0.878, 0.372],
        [0.942, 0.365],
        [0.942, 0.765],
        [0.678, 0.725],
        [0.678, 0.615],
        [0.448, 0.605],
        [0.295, 0.625],
        [0.216, 0.704],
        [0.212, 0.86],
        [0.184, 0.872],
        [0.036, 0.808],
      ],
    ],
    excludeRects: [
      { x: 0.354, y: 0.525, w: 0.114, h: 0.13 },
      { x: 0.79, y: 0.495, w: 0.21, h: 0.505 },
    ],
    excludePolygons: [
      [
        [0.602, 0.755],
        [0.89, 0.398],
        [0.946, 0.398],
        [0.946, 0.535],
        [0.678, 0.795],
      ],
    ],
    maxStarCountAt30g: 7600,
    minPointPx: 0.9,
    maxPointPx: 1.65,
    nightDimAlpha: 0.4,
    wallNightTintAlpha: 0.2,
    seed: 6637,
  },
  shelter: {
    id: 'shelter',
    imageSrc: resilienceShelterImg,
    defaultAlt:
      'Varjendi ja trepikoja sissepääs: elektrivaba 0 W mineraalkrohviga turvasein pimenduse ja elektrikatkestuse olukorraks',
    labelEt: 'Kriisikindlus · Varjend & Trepikoda',
    distanceLabel: '2,8 m · 0 W Pimendus',
    wallRects: [
      { x: 0.132, y: 0.0, w: 0.26, h: 0.092 },
      { x: 0.392, y: 0.0, w: 0.496, h: 0.878 },
    ],
    wallPolygons: [
      [
        [0.888, 0.22],
        [1.0, 0.145],
        [1.0, 0.76],
        [0.888, 0.702],
      ],
    ],
    maxStarCountAt30g: 8600,
    minPointPx: 0.95,
    maxPointPx: 1.75,
    nightDimAlpha: 0.68,
    wallNightTintAlpha: 0.24,
    seed: 7741,
  },
  'villa-day': {
    id: 'villa-day',
    imageSrc: heroModernVillaDayImg,
    defaultAlt:
      'Kaasaegne põhjamaine luksusvilla männimetsa ja peegeldava basseini ääres, fassaadil 1,0–1,6 mm mineraalkrohv päevavalguses',
    labelEt: 'Modernne Villa · Päev',
    distanceLabel: 'Arhitektuur · Päevavalgus',
    wallPolygons: [
      // Main upper sunlit mineral plaster facade block
      [
        [0.352, 0.208],
        [0.638, 0.354],
        [0.638, 0.394],
        [0.408, 0.436],
        [0.408, 0.514],
        [0.352, 0.514],
      ],
      // Left recessed dark plaster overhang fascia
      [
        [0.198, 0.282],
        [0.346, 0.208],
        [0.346, 0.258],
        [0.198, 0.326],
      ],
      // Lower cantilevered horizontal fascia beam above glass living room
      [
        [0.41, 0.418],
        [0.816, 0.332],
        [0.888, 0.418],
        [0.888, 0.452],
        [0.816, 0.39],
        [0.41, 0.452],
      ],
      // Right upper roof cantilever fascia
      [
        [0.596, 0.288],
        [0.816, 0.222],
        [0.878, 0.31],
        [0.878, 0.342],
        [0.816, 0.272],
        [0.596, 0.316],
      ],
      // Ground-level dark mineral plaster wall behind pool deck
      [
        [0.344, 0.52],
        [0.432, 0.52],
        [0.432, 0.692],
        [0.344, 0.678],
      ],
    ],
    maxStarCountAt30g: 6800,
    minPointPx: 0.72,
    maxPointPx: 1.32,
    nightDimAlpha: 0.62,
    wallNightTintAlpha: 0.28,
    glowIntensity: 0.9,
    softDistantOptics: true,
    seed: 8101,
  },
  'villa-night': {
    id: 'villa-night',
    imageSrc: heroModernVillaTwilightImg,
    defaultAlt:
      'Kaasaegne põhjamaine luksusvilla täispimeduses, fassaadil 1,0–1,6 mm helendav mineraalkrohv',
    labelEt: 'Modernne Villa · Täispimedus',
    distanceLabel: 'Arhitektuur · 0 W Täispimedus',
    wallPolygons: [
      // Left upper cantilevered gable plaster wall (strictly inset from sky & soffit)
      [
        [0.068, 0.285],
        [0.161, 0.095],
        [0.161, 0.334],
        [0.068, 0.404],
      ],
      // Broad main upper cantilevered facade fascia (strictly inset from roofline & window rim)
      [
        [0.168, 0.096],
        [0.672, 0.431],
        [0.672, 0.474],
        [0.168, 0.334],
      ],
      // Left recessed dark plaster side wall beside balcony
      [
        [0.114, 0.422],
        [0.141, 0.422],
        [0.141, 0.586],
        [0.114, 0.586],
      ],
      // Left cantilevered balcony slab fascia
      [
        [0.114, 0.588],
        [0.241, 0.625],
        [0.241, 0.676],
        [0.114, 0.618],
      ],
      // Front cantilevered balcony slab beam (strictly above lower glass door & rock cliff)
      [
        [0.247, 0.625],
        [0.67, 0.55],
        [0.67, 0.562],
        [0.247, 0.676],
      ],
    ],
    maxStarCountAt30g: 7400,
    minPointPx: 0.78,
    maxPointPx: 1.42,
    nightDimAlpha: 0.38,
    wallNightTintAlpha: 0.16,
    glowIntensity: 0.92,
    pixelLockDarkPlaster: true,
    softDistantOptics: true,
    seed: 8209,
  },
  'mirror-bath': {
    id: 'mirror-bath',
    imageSrc: heroMirrorBacklightBathImg,
    defaultAlt:
      'Spa-vannituba ümmarguse taustavalgusega peegliga tumedal mineraalkrohvseinal — valguse kustutamisel jääb krohv peegli ümber eriti eredalt helendama',
    labelEt: 'Peegel & Valgusmälu · Vannituba',
    distanceLabel: '2,0 m · Peegli tagavalguse järelhelendus',
    wallRects: [{ x: 0.224, y: 0.0, w: 0.572, h: 0.93 }],
    excludeEllipses: [{ cx: 0.503, cy: 0.288, rx: 0.121, ry: 0.217 }],
    excludeRects: [
      { x: 0.262, y: 0.602, w: 0.492, h: 0.242 },
      { x: 0.386, y: 0.582, w: 0.312, h: 0.088 },
    ],
    lightChargeZones: [
      {
        kind: 'ring',
        cx: 0.503,
        cy: 0.288,
        innerRx: 0.119,
        innerRy: 0.214,
        spread: 0.52,
        boost: 2.8,
      },
    ],
    ambientChargeFloor: 0.24,
    maxStarCountAt30g: 9600,
    minPointPx: 0.92,
    maxPointPx: 1.75,
    nightDimAlpha: 0.58,
    wallNightTintAlpha: 0.24,
    glowIntensity: 1.0,
    seed: 8411,
  },
  'facade-sconce': {
    id: 'facade-sconce',
    imageSrc: heroFacadeSconceDetailImg,
    defaultAlt:
      'Põhjamaine mineraalkrohviga fassaad üles-alla seinavalgustitega — valguse kustutamisel jäävad valguskoonused krohvil eriti eredalt helendama',
    labelEt: 'Fassaadivalgustid · Valgusmälu',
    distanceLabel: '3,2 m · Fassaadi valguskoonused',
    wallRects: [
      { x: 0.181, y: 0.0, w: 0.645, h: 0.876 },
      { x: 0.826, y: 0.228, w: 0.132, h: 0.46 },
    ],
    excludeRects: [
      { x: 0.18, y: 0.0, w: 0.113, h: 0.205 },
      { x: 0.391, y: 0.312, w: 0.02, h: 0.084 },
      { x: 0.674, y: 0.312, w: 0.02, h: 0.084 },
    ],
    lightChargeZones: [
      {
        kind: 'cone-vertical',
        cx: 0.401,
        cy: 0.354,
        upHeight: 0.3,
        downHeight: 0.4,
        spreadSlope: 0.34,
        baseWidth: 0.016,
        boost: 2.75,
      },
      {
        kind: 'cone-vertical',
        cx: 0.684,
        cy: 0.354,
        upHeight: 0.3,
        downHeight: 0.4,
        spreadSlope: 0.34,
        baseWidth: 0.016,
        boost: 2.75,
      },
    ],
    ambientChargeFloor: 0.26,
    maxStarCountAt30g: 10200,
    minPointPx: 0.88,
    maxPointPx: 1.65,
    nightDimAlpha: 0.56,
    wallNightTintAlpha: 0.22,
    glowIntensity: 1.0,
    seed: 8537,
  },
  'garden-wall': {
    id: 'garden-wall',
    imageSrc: heroGardenLandscapeWallImg,
    defaultAlt:
      'Põhjamaine aiadisain tumeda mineraalkrohviga tugimüüride, istutuskastide ja integreeritud seedripuidust pingiga — 0 W helendus täispimeduses',
    labelEt: 'Aia Disain · Tugimüürid & Pinginišš',
    distanceLabel: 'Maastik · 0 W Aiatee & Müürid',
    wallPolygons: [
      // Foreground left planter wall face
      [
        [0.0, 0.875],
        [0.386, 0.682],
        [0.386, 0.808],
        [0.118, 1.0],
        [0.0, 1.0],
      ],
      // Mid-left terraced retaining wall beside bench
      [
        [0.318, 0.562],
        [0.448, 0.58],
        [0.448, 0.68],
        [0.318, 0.625],
      ],
      // Far-left upper garden retaining wall
      [
        [0.105, 0.5],
        [0.345, 0.47],
        [0.345, 0.506],
        [0.105, 0.542],
      ],
      // Central architectural bench backrest wall
      [
        [0.388, 0.456],
        [0.878, 0.484],
        [0.878, 0.618],
        [0.648, 0.628],
        [0.454, 0.592],
        [0.454, 0.566],
        [0.388, 0.556],
      ],
      // Foreground right planter front face
      [
        [0.601, 0.686],
        [0.804, 0.712],
        [0.804, 0.892],
        [0.601, 0.818],
      ],
      // Foreground right planter side face
      [
        [0.804, 0.712],
        [0.878, 0.6],
        [0.878, 0.728],
        [0.804, 0.902],
      ],
      // Far right retaining wall
      [
        [0.878, 0.556],
        [1.0, 0.576],
        [1.0, 0.74],
        [0.878, 0.712],
      ],
    ],
    excludeRects: [
      { x: 0.518, y: 0.48, w: 0.116, h: 0.18 },
      { x: 0.648, y: 0.45, w: 0.218, h: 0.175 },
    ],
    maxStarCountAt30g: 9200,
    minPointPx: 0.82,
    maxPointPx: 1.52,
    nightDimAlpha: 0.54,
    wallNightTintAlpha: 0.2,
    glowIntensity: 0.95,
    seed: 8693,
  },
  'white-living': {
    id: 'white-living',
    imageSrc: plasterWhiteLivingImg,
    defaultAlt:
      'Valge kvartskrohv (Biały 2 · 1,0–1,6 mm) kaasaegses valgusküllases elutoas',
    labelEt: 'Valge kvartskrohv · Elutuba',
    distanceLabel: '2,8 m · Valge baas',
    wallRects: [{ x: 0.156, y: 0.056, w: 0.844, h: 0.77 }],
    excludeRects: [
      { x: 0.194, y: 0.476, w: 0.058, h: 0.365 },
      { x: 0.222, y: 0.64, w: 0.525, h: 0.22 },
      { x: 0.83, y: 0.492, w: 0.17, h: 0.36 },
    ],
    maxStarCountAt30g: 6800,
    minPointPx: 0.95,
    maxPointPx: 1.75,
    nightDimAlpha: 0.72,
    wallNightTintAlpha: 0.38,
    seed: 9103,
  },
  'blue-spa': {
    id: 'blue-spa',
    imageSrc: plasterBlueSpaImg,
    defaultAlt:
      'Kiltkivisinine mineraalkrohv (Fjord Blue · 1,0–1,6 mm) põhjamaises rannikuvilla spa-ruumis',
    labelEt: 'Sinine mineraalkrohv · Spa & Terrass',
    distanceLabel: '2,6 m · Sinine baas',
    wallRects: [{ x: 0.299, y: 0.076, w: 0.652, h: 0.606 }],
    excludeRects: [{ x: 0.594, y: 0.656, w: 0.032, h: 0.032 }],
    maxStarCountAt30g: 6600,
    minPointPx: 0.95,
    maxPointPx: 1.75,
    nightDimAlpha: 0.6,
    wallNightTintAlpha: 0.28,
    seed: 9209,
  },
  'multicolor-hall': {
    id: 'multicolor-hall',
    imageSrc: plasterMulticolorHallImg,
    defaultAlt:
      'Kirju mitmevärviline looduskivi mosaiikkrohv (liiv, kvartsvalge, hall ja basalt · 1,0–1,6 mm) elutoas',
    labelEt: 'Kirju looduskivikrohv · Elu- ja söögituba',
    distanceLabel: '2,6 m · Kirju mosaiik',
    wallRects: [
      { x: 0.236, y: 0.0, w: 0.404, h: 0.88 },
      { x: 0.64, y: 0.164, w: 0.178, h: 0.455 },
    ],
    excludeRects: [
      { x: 0.268, y: 0.678, w: 0.33, h: 0.22 },
      { x: 0.316, y: 0.584, w: 0.048, h: 0.1 },
    ],
    maxStarCountAt30g: 6400,
    minPointPx: 0.95,
    maxPointPx: 1.75,
    nightDimAlpha: 0.66,
    wallNightTintAlpha: 0.34,
    seed: 9311,
  },
};

// Calibrated directly to real 10 cm / 30 cm / 1 m dark-room photographs (PYG lime-emerald, PSB aqua-turquoise, PBL cobalt-blue)
export const DEFAULT_MILLION_GLOW_PALETTE = ['#70F53A', '#1CCEC8', '#2476E0'];

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function isPointInPolygon(px: number, py: number, poly: NormPolygon): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isPointInsideWall(cfg: SceneOpticsConfig, nx: number, ny: number): boolean {
  let inside = false;
  if (cfg.wallRects) {
    for (let i = 0; i < cfg.wallRects.length; i++) {
      const r = cfg.wallRects[i];
      if (nx >= r.x && nx <= r.x + r.w && ny >= r.y && ny <= r.y + r.h) {
        inside = true;
        break;
      }
    }
  }
  if (!inside && cfg.wallPolygons) {
    for (let i = 0; i < cfg.wallPolygons.length; i++) {
      if (isPointInPolygon(nx, ny, cfg.wallPolygons[i])) {
        inside = true;
        break;
      }
    }
  }
  if (!inside) return false;

  if (cfg.excludeRects) {
    for (let i = 0; i < cfg.excludeRects.length; i++) {
      const r = cfg.excludeRects[i];
      if (nx >= r.x && nx <= r.x + r.w && ny >= r.y && ny <= r.y + r.h) {
        return false;
      }
    }
  }

  if (cfg.excludePolygons) {
    for (let i = 0; i < cfg.excludePolygons.length; i++) {
      if (isPointInPolygon(nx, ny, cfg.excludePolygons[i])) {
        return false;
      }
    }
  }

  if (cfg.excludeEllipses) {
    for (let i = 0; i < cfg.excludeEllipses.length; i++) {
      const e = cfg.excludeEllipses[i];
      const dx = (nx - e.cx) / e.rx;
      const dy = (ny - e.cy) / e.ry;
      if (dx * dx + dy * dy <= 1.0) {
        return false;
      }
    }
  }

  return true;
}

interface PinpointStar {
  x: number;
  y: number;
  size: number;
  brightness: number;
  colorIdx: number;
  isSubtleDaySpeck: boolean;
}

const sceneStarCache = new Map<ArchitecturalSceneId, PinpointStar[]>();

function getScenePinpoints(sceneId: ArchitecturalSceneId): PinpointStar[] {
  const cached = sceneStarCache.get(sceneId);
  if (cached) return cached;

  const cfg = ARCHITECTURAL_SCENES[sceneId];
  const rand = mulberry32(cfg.seed);
  const stars: PinpointStar[] = [];

  // Pre-compute bounding box of all wall rects & polygons for uniform sampling
  let minX = 1;
  let minY = 1;
  let maxX = 0;
  let maxY = 0;
  if (cfg.wallRects) {
    for (const r of cfg.wallRects) {
      if (r.x < minX) minX = r.x;
      if (r.y < minY) minY = r.y;
      if (r.x + r.w > maxX) maxX = r.x + r.w;
      if (r.y + r.h > maxY) maxY = r.y + r.h;
    }
  }
  if (cfg.wallPolygons) {
    for (const poly of cfg.wallPolygons) {
      for (const [px, py] of poly) {
        if (px < minX) minX = px;
        if (py < minY) minY = py;
        if (px > maxX) maxX = px;
        if (py > maxY) maxY = py;
      }
    }
  }

  const targetCount = Math.round(cfg.maxStarCountAt30g * 1.75);
  let attempts = 0;
  const maxAttempts = targetCount * 6;

  while (stars.length < targetCount && attempts < maxAttempts) {
    attempts++;
    const nx = minX + rand() * (maxX - minX);
    const ny = minY + rand() * (maxY - minY);
    if (!isPointInsideWall(cfg, nx, ny)) continue;

    // Physical mineral grain distribution: most 1.0–1.3 mm (fine), few 1.4–1.6 mm facets facing camera
    const sizeCurve = Math.pow(rand(), 1.9);
    const brightCurve = 0.28 + Math.pow(rand(), 1.45) * 0.72;
    stars.push({
      x: nx,
      y: ny,
      size: sizeCurve,
      brightness: brightCurve,
      colorIdx: Math.floor(rand() * 12),
      isSubtleDaySpeck: rand() < 0.42,
    });
  }

  sceneStarCache.set(sceneId, stars);
  return stars;
}

// Micro-pinpoint sprite cache (ultra-sharp 10×10 optical kernel — calibrated to real 1 m & 30 cm photos with zero foggy bloom)
const pinpointSpriteCache = new Map<string, HTMLCanvasElement>();

function getPinpointSprite(hex: string): HTMLCanvasElement {
  const cached = pinpointSpriteCache.get(hex);
  if (cached) return cached;

  const [r, g, b] = hexToRgb(hex);
  const size = 10;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const grad = ctx.createRadialGradient(cx, cx, 0, cx, cx, cx);
    // Razor-sharp saturated mineral crystal fragment + minimal sub-pixel edge (zero atmospheric halo)
    grad.addColorStop(0.0, `rgba(${Math.min(255, r + 48)}, ${Math.min(255, g + 48)}, ${Math.min(255, b + 48)}, 1)`);
    grad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, 0.96)`);
    grad.addColorStop(0.46, `rgba(${r}, ${g}, ${b}, 0.14)`);
    grad.addColorStop(0.72, `rgba(${r}, ${g}, ${b}, 0.02)`);
    grad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  pinpointSpriteCache.set(hex, c);
  return c;
}

function isDarkMineralPixel(
  data: Uint8ClampedArray,
  imgW: number,
  imgH: number,
  x: number,
  y: number
): boolean {
  if (x < 0 || y < 0 || x >= imgW || y >= imgH) return false;
  const idx = (y * imgW + x) * 4;
  const r = data[idx];
  const g = data[idx + 1];
  const b = data[idx + 2];
  // Verified twilight dark charcoal plaster pixels: sRGB(2..35, 20..56, 36..82)
  // Cleanly separates from twilight blue sky (r~62, g~126, b~195), warm soffit (r~132), and windows (r~194)
  return r < 52 && g < 72 && b < 98 && r - b < 12;
}

function isPointSafeOnDarkPlaster(
  baseImageData: ImageData | null | undefined,
  nx: number,
  ny: number
): boolean {
  if (!baseImageData) return true;
  const w = baseImageData.width;
  const h = baseImageData.height;
  const cx = Math.round(nx * (w - 1));
  const cy = Math.round(ny * (h - 1));
  const data = baseImageData.data;
  // Require the star AND a 4px surrounding safety ring to lie strictly on dark mineral plaster
  const m = 4;
  return (
    isDarkMineralPixel(data, w, h, cx, cy) &&
    isDarkMineralPixel(data, w, h, cx - m, cy) &&
    isDarkMineralPixel(data, w, h, cx + m, cy) &&
    isDarkMineralPixel(data, w, h, cx, cy - m) &&
    isDarkMineralPixel(data, w, h, cx, cy + m)
  );
}

export function drawArchitecturalGlowOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  sceneId: ArchitecturalSceneId,
  dosageGramsPerKg: number,
  nightMode: boolean,
  glowPalette: string[],
  baseImageData?: ImageData | null,
  options?: {
    glowStrengthOverride?: number;
    skipSceneDim?: boolean;
    shimmerPhase?: number;
  }
) {
  ctx.clearRect(0, 0, width, height);
  const cfg = ARCHITECTURAL_SCENES[sceneId];
  const clampedGrams = Math.max(0, Math.min(30, dosageGramsPerKg));
  const palette =
    glowPalette && glowPalette.length > 0 ? glowPalette : DEFAULT_MILLION_GLOW_PALETTE;
  const glowStrength = options?.glowStrengthOverride ?? (nightMode ? 1 : 0);

  // 1. In night mode, apply realistic pitch-dark shadow across the scene + deep mineral darkening on the wall
  if (nightMode && !options?.skipSceneDim) {
    if (cfg.nightDimAlpha > 0) {
      ctx.fillStyle = `rgba(2, 3, 6, ${Math.min(0.86, cfg.nightDimAlpha * 1.08) * glowStrength})`;
      ctx.fillRect(0, 0, width, height);
    }

    if (cfg.wallNightTintAlpha > 0) {
      ctx.save();
      ctx.beginPath();
      if (cfg.wallRects) {
        for (const r of cfg.wallRects) {
          ctx.rect(r.x * width, r.y * height, r.w * width, r.h * height);
        }
      }
      if (cfg.wallPolygons) {
        for (const poly of cfg.wallPolygons) {
          if (poly.length > 0) {
            ctx.moveTo(poly[0][0] * width, poly[0][1] * height);
            for (let i = 1; i < poly.length; i++) {
              ctx.lineTo(poly[i][0] * width, poly[i][1] * height);
            }
            ctx.closePath();
          }
        }
      }
      ctx.clip();
      ctx.fillStyle = `rgba(1, 2, 4, ${Math.min(0.58, cfg.wallNightTintAlpha * 1.25) * glowStrength})`;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
  }

  if (clampedGrams <= 0.1) return;

  const stars = getScenePinpoints(sceneId);
  const activeCount = Math.round((clampedGrams / 30) * stars.length);
  const scaleRatio = width / 1376;
  const intensity = cfg.glowIntensity ?? 1.0;
  const checkPixels = Boolean(cfg.pixelLockDarkPlaster && baseImageData);

  if (!nightMode || glowStrength <= 0.02) {
    // Daylight: crisp natural ivory/off-white mineral flecks (barely noticeable from 2–3.5 m, calibrated to real 10 cm / 1 m photos)
    ctx.save();
    for (let i = 0; i < activeCount; i++) {
      const st = stars[i];
      if (!st.isSubtleDaySpeck) continue;
      if (checkPixels && !isPointSafeOnDarkPlaster(baseImageData, st.x, st.y)) continue;
      const px = st.x * width;
      const py = st.y * height;
      const dot = Math.max(0.65, (0.68 + st.size * 0.48) * scaleRatio);
      ctx.fillStyle = `rgba(238, 234, 224, ${(0.07 + st.brightness * 0.11).toFixed(3)})`;
      ctx.fillRect(px, py, dot, dot);
    }
    ctx.restore();
    return;
  }

  // Night mode: mathematically exact 1.0–1.6 mm photoluminescent pinpoint starlight (ZERO artificial fog/halo!)
  const sprites = palette.map((hex) => getPinpointSprite(hex));
  const shimmerPhase = options?.shimmerPhase ?? 0;
  const hasChargeZones = Boolean(
    cfg.lightChargeZones && cfg.lightChargeZones.length > 0
  );
  const ambientFloor = cfg.ambientChargeFloor ?? 1.0;

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  for (let i = 0; i < activeCount; i++) {
    const st = stars[i];
    if (checkPixels && !isPointSafeOnDarkPlaster(baseImageData, st.x, st.y)) continue;

    // Localized light-charging multiplier: areas hit by direct lamp/mirror backlight glow far brighter!
    let chargeMultiplier = 1.0;
    if (hasChargeZones && cfg.lightChargeZones) {
      let maxZoneEnergy = 0;
      for (let z = 0; z < cfg.lightChargeZones.length; z++) {
        const zone = cfg.lightChargeZones[z];
        if (zone.kind === 'ring') {
          const dx = (st.x - zone.cx) / zone.innerRx;
          const dy = (st.y - zone.cy) / zone.innerRy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist >= 0.98 && dist <= 1 + zone.spread) {
            const norm = 1 - (dist - 0.98) / (zone.spread + 0.02);
            const falloff = norm * norm;
            if (falloff * zone.boost > maxZoneEnergy) {
              maxZoneEnergy = falloff * zone.boost;
            }
          }
        } else if (zone.kind === 'cone-vertical') {
          const dy = st.y - zone.cy;
          const absDx = Math.abs(st.x - zone.cx);
          if (dy < -0.028 && -dy <= zone.upHeight) {
            const hNorm = (-dy - 0.028) / (zone.upHeight - 0.028);
            const halfW = zone.baseWidth + (-dy) * zone.spreadSlope;
            if (absDx <= halfW) {
              const radial = 1 - absDx / halfW;
              const axial = 1 - hNorm;
              const energy = Math.pow(radial, 1.35) * Math.pow(axial, 1.1) * zone.boost;
              if (energy > maxZoneEnergy) maxZoneEnergy = energy;
            }
          } else if (dy > 0.028 && dy <= zone.downHeight) {
            const hNorm = (dy - 0.028) / (zone.downHeight - 0.028);
            const halfW = zone.baseWidth + dy * zone.spreadSlope;
            if (absDx <= halfW) {
              const radial = 1 - absDx / halfW;
              const axial = 1 - hNorm;
              const energy = Math.pow(radial, 1.35) * Math.pow(axial, 1.1) * zone.boost;
              if (energy > maxZoneEnergy) maxZoneEnergy = energy;
            }
          }
        } else if (zone.kind === 'band') {
          if (
            st.x >= zone.x &&
            st.x <= zone.x + zone.w &&
            st.y >= zone.y &&
            st.y <= zone.y + zone.falloffY
          ) {
            const norm = 1 - (st.y - zone.y) / zone.falloffY;
            const energy = norm * norm * zone.boost;
            if (energy > maxZoneEnergy) maxZoneEnergy = energy;
          }
        }
      }
      chargeMultiplier = ambientFloor + maxZoneEnergy;
      // Outside directly charged zones, dimmer ambient grains drop below visual threshold realistically
      if (maxZoneEnergy < 0.08 && st.brightness < 0.36) continue;
    }

    const px = st.x * width;
    const py = st.y * height;
    const sprite = sprites[st.colorIdx % sprites.length];

    // Natural perspective falloff on receding distant villa fascia
    const perspectiveFade = cfg.softDistantOptics
      ? Math.max(0.58, 1 - Math.max(0, st.x - 0.16) * 0.52)
      : 1.0;

    // Ultra-subtle natural atmospheric scintillation when playing video
    const microShimmer =
      shimmerPhase > 0
        ? 0.92 + 0.08 * Math.sin(shimmerPhase * 1.9 + i * 0.73)
        : 1.0;

    // Exact optical scale calibrated to real 1 m / 30 cm / 10 cm photos: crisp 1.0–1.6 mm pinpoints, zero oversized bloom
    const chargeSizeBoost = hasChargeZones
      ? Math.min(1.18, 0.9 + chargeMultiplier * 0.12)
      : 1.0;
    const drawPx =
      (cfg.minPointPx + st.size * (cfg.maxPointPx - cfg.minPointPx)) *
      scaleRatio *
      (cfg.softDistantOptics ? 1.55 : 1.72) *
      (0.78 + 0.22 * perspectiveFade) *
      chargeSizeBoost;

    ctx.globalAlpha = Math.min(
      0.98,
      (0.26 + st.brightness * 0.74) *
        intensity *
        perspectiveFade *
        glowStrength *
        microShimmer *
        Math.min(1.75, chargeMultiplier)
    );
    ctx.drawImage(sprite, px - drawPx * 0.5, py - drawPx * 0.5, drawPx, drawPx);

    // Crisp colored crystalline micro-facet for top camera-facing grains (preserving saturated hue like real 1 m photo)
    const coreThreshold = cfg.softDistantOptics
      ? 0.87
      : hasChargeZones && chargeMultiplier > 1.15
      ? 0.62
      : 0.82;
    if (st.brightness > coreThreshold && glowStrength > 0.25) {
      const hexColor = palette[st.colorIdx % palette.length];
      ctx.globalAlpha = Math.min(
        0.92,
        (st.brightness - (coreThreshold - 0.18)) *
          (cfg.softDistantOptics ? 0.52 : 0.78) *
          intensity *
          glowStrength *
          Math.min(1.35, chargeMultiplier)
      );
      const core = Math.max(0.75, (cfg.softDistantOptics ? 0.78 : 0.92) * scaleRatio);
      ctx.fillStyle = hexColor;
      ctx.fillRect(px - core * 0.5, py - core * 0.5, core, core);
    }
  }

  ctx.restore();
}

const sceneBaseImageDataCache = new Map<string, ImageData>();

export interface PhotoluminescentSceneCompositeProps {
  scene: ArchitecturalSceneId;
  dosageGramsPerKg?: number;
  nightMode?: boolean;
  glowPalette?: string[];
  alt?: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Renders a clean architectural mineral-plaster photograph with a mathematically calibrated
 * 1.0–1.6 mm photoluminescent pinpoint overlay locked 1:1 (1376×768 + object-cover) to the photo.
 * Eliminates edge overflow across every screen ratio and ensures natural optical realism.
 */
export const PhotoluminescentSceneComposite: React.FC<PhotoluminescentSceneCompositeProps> = ({
  scene,
  dosageGramsPerKg = 15,
  nightMode = true,
  glowPalette = DEFAULT_MILLION_GLOW_PALETTE,
  alt,
  className = '',
  imgClassName = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cfg = ARCHITECTURAL_SCENES[scene];

  const paletteKey = useMemo(() => glowPalette.join(','), [glowPalette]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = 1376;
    const height = 768;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;

    const renderWithData = (imgData?: ImageData | null) => {
      if (cancelled) return;
      drawArchitecturalGlowOverlay(
        ctx,
        width,
        height,
        scene,
        dosageGramsPerKg,
        nightMode,
        glowPalette,
        imgData
      );
    };

    if (!cfg.pixelLockDarkPlaster) {
      renderWithData(null);
      return;
    }

    const cached = sceneBaseImageDataCache.get(cfg.imageSrc);
    if (cached) {
      renderWithData(cached);
      return;
    }

    // Clear immediately while loading pixel-exact mask so previous scene never flashes
    ctx.clearRect(0, 0, width, height);

    // Load base photo pixel data once for 100% pixel-exact plaster surface locking
    const probe = new Image();
    probe.crossOrigin = 'anonymous';
    probe.referrerPolicy = 'no-referrer';
    probe.onload = () => {
      if (cancelled) return;
      try {
        const off = document.createElement('canvas');
        off.width = width;
        off.height = height;
        const octx = off.getContext('2d');
        if (octx) {
          octx.drawImage(probe, 0, 0, width, height);
          const data = octx.getImageData(0, 0, width, height);
          sceneBaseImageDataCache.set(cfg.imageSrc, data);
          renderWithData(data);
          return;
        }
      } catch {
        // Fallback if canvas readback is blocked
      }
      renderWithData(null);
    };
    probe.src = cfg.imageSrc;

    return () => {
      cancelled = true;
    };
  }, [scene, dosageGramsPerKg, nightMode, paletteKey, glowPalette, cfg.imageSrc, cfg.pixelLockDarkPlaster]);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#04060A] ${className}`}>
      <img
        src={cfg.imageSrc}
        alt={alt || cfg.defaultAlt}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover object-center select-none transition-[filter] duration-500 ${
          nightMode ? 'brightness-[0.22] contrast-[1.18] saturate-[0.40]' : ''
        } ${imgClassName}`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 w-full h-full object-cover object-center ${imgClassName}`}
      />
    </div>
  );
};

/**
 * Renders the full composite (base architectural photo + calibrated 1.0–1.6 mm pinpoint glow)
 * to a PNG Blob for direct download from Million Glow Studio Hub.
 */
export async function exportSceneCompositePng(
  scene: ArchitecturalSceneId,
  dosageGramsPerKg: number,
  nightMode: boolean,
  glowPalette: string[] = DEFAULT_MILLION_GLOW_PALETTE
): Promise<Blob | null> {
  const cfg = ARCHITECTURAL_SCENES[scene];
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.referrerPolicy = 'no-referrer';

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = cfg.imageSrc;
  });

  const width = 1376;
  const height = 768;
  const out = document.createElement('canvas');
  out.width = width;
  out.height = height;
  const ctx = out.getContext('2d');
  if (!ctx) return null;

  // Sample un-filtered pixel data first if pixelLockDarkPlaster is enabled
  ctx.drawImage(img, 0, 0, width, height);

  let baseImageData: ImageData | null = null;
  if (cfg.pixelLockDarkPlaster) {
    try {
      baseImageData = ctx.getImageData(0, 0, width, height);
    } catch {
      baseImageData = null;
    }
  }

  // Apply realistic full-darkness grading to base photo in night mode (matching live DOM render)
  if (nightMode) {
    ctx.clearRect(0, 0, width, height);
    ctx.filter = 'brightness(0.22) contrast(1.18) saturate(0.40)';
    ctx.drawImage(img, 0, 0, width, height);
    ctx.filter = 'none';
  }

  const overlay = document.createElement('canvas');
  overlay.width = width;
  overlay.height = height;
  const octx = overlay.getContext('2d');
  if (octx) {
    drawArchitecturalGlowOverlay(
      octx,
      width,
      height,
      scene,
      dosageGramsPerKg,
      nightMode,
      glowPalette,
      baseImageData
    );
    ctx.drawImage(overlay, 0, 0);
  }

  return new Promise((resolve) => out.toBlob((blob) => resolve(blob), 'image/png'));
}
