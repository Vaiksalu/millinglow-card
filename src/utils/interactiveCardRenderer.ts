import {
  GROUP6_GLO_PATHS,
  GROUP6_ILLION_PATHS,
  GROUP6_M_PATH,
  GROUP6_W_PATH,
  OPEN_HEX_M_PATH,
  OPEN_HEX_W_PATH,
  REFINED_WORDMARK_GLYPHS,
} from '../components/GeometricTypography';
import {
  CardAspectSpec,
  CardCopyConfig,
  CardGlowPaletteSpec,
  CardLogoLockupId,
  CardMotifId,
} from '../data/greetingCardPresets';

export interface InteractiveSpark {
  /** Normalized 0..1 coordinates */
  x: number;
  y: number;
  vx: number;
  vy: number;
  bornAt: number;
  life: number;
  size: number;
  colorIdx: number;
}

export interface InteractiveMeteor {
  x0: number;
  y0: number;
  dx: number;
  dy: number;
  bornAt: number;
  duration: number;
  colorIdx: number;
}

interface CrystalGrain {
  x: number;
  y: number;
  size: number;
  colorIdx: number;
  phase: number;
  speed: number;
  brightness: number;
  driftX: number;
  driftY: number;
}

interface BokehOrb {
  x: number;
  y: number;
  radius: number;
  colorIdx: number;
  phase: number;
  speed: number;
  driftY: number;
}

/**
 * Shared exact normalized anchor coordinates for the interactive Million Glow star.
 * On 16:9 widescreen, uses an editorial 2-column split (visual on left, typography on right).
 * On portrait/square, places the star cleanly in the open upper sky with zero top-logo clutter.
 */
export function getTreeStarAnchorNorm(
  motif: CardMotifId,
  isWide: boolean,
  isTall: boolean
): { x: number; y: number } {
  if (isWide) {
    if (motif === 'crystal-spruce') return { x: 0.285, y: 0.148 };
    if (motif === 'hex-portal') return { x: 0.27, y: 0.5 };
    if (motif === 'snowglobe-orb') return { x: 0.27, y: 0.2 };
    return { x: 0.27, y: 0.175 };
  }
  if (motif === 'crystal-spruce') {
    return { x: 0.5, y: isTall ? 0.125 : 0.132 };
  }
  if (motif === 'hex-portal') {
    return { x: 0.5, y: isTall ? 0.24 : 0.25 };
  }
  if (motif === 'snowglobe-orb') {
    return { x: 0.5, y: isTall ? 0.145 : 0.15 };
  }
  return { x: 0.5, y: isTall ? 0.13 : 0.14 };
}

function fract(v: number): number {
  return v - Math.floor(v);
}

function hash(n: number): number {
  return fract(Math.sin(n * 127.1 + 311.7) * 43758.5453123);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean,
    16
  );
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function mixHex(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const b = Math.round(lerp(b1, b2, t));
  return `rgb(${r}, ${g}, ${b})`;
}

function parseTranslate(transform?: string): [number, number] {
  if (!transform) return [0, 0];
  const m = /translate\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/.exec(transform);
  if (!m) return [0, 0];
  return [parseFloat(m[1]), parseFloat(m[2])];
}

const REFINED_PARSED = REFINED_WORDMARK_GLYPHS.map((g) => ({
  d: g.d,
  translate: parseTranslate(g.transform),
}));

const AMBIENT_CRYSTALS: CrystalGrain[] = Array.from({ length: 210 }, (_, i) => {
  const r1 = hash(i * 3.17 + 1.3);
  const r2 = hash(i * 7.91 + 4.7);
  const r3 = hash(i * 11.43 + 9.2);
  const r4 = hash(i * 5.29 + 2.1);
  return {
    x: r1,
    y: r2,
    size: 0.85 + Math.pow(r3, 2.2) * 2.5,
    colorIdx: i % 4,
    phase: r4 * Math.PI * 2,
    speed: 0.45 + r3 * 1.25,
    brightness: 0.34 + r3 * 0.66,
    driftX: (hash(i * 17.3) - 0.5) * 0.008,
    driftY: 0.009 + hash(i * 23.7) * 0.015,
  };
});

const BOKEH_ORBS: BokehOrb[] = Array.from({ length: 18 }, (_, i) => ({
  x: hash(i * 19.3 + 2.1),
  y: hash(i * 29.7 + 6.4),
  radius: 18 + hash(i * 13.7 + 1.1) * 44,
  colorIdx: i % 4,
  phase: hash(i * 8.3) * Math.PI * 2,
  speed: 0.35 + hash(i * 5.1) * 0.55,
  driftY: 0.006 + hash(i * 11.9) * 0.01,
}));

const WINTER_SNOW: CrystalGrain[] = Array.from({ length: 64 }, (_, i) => ({
  x: hash(i * 31.1 + 4.2),
  y: hash(i * 41.7 + 9.8),
  size: 1.0 + hash(i * 14.3) * 1.8,
  colorIdx: i % 4,
  phase: hash(i * 9.1) * Math.PI * 2,
  speed: 0.7 + hash(i * 3.9) * 1.1,
  brightness: 0.3 + hash(i * 6.7) * 0.55,
  driftX: (hash(i * 21.3) - 0.5) * 0.012,
  driftY: 0.018 + hash(i * 16.7) * 0.024,
}));

interface CrystalSpruceGrain {
  /** Normalized 0 (apex tip) -> 1 (base) */
  u: number;
  /** Signed horizontal normalized position (-1..1) within bough width at u */
  nx: number;
  /** Vertical bough scallop offset */
  nyDip: number;
  /** 0 = cyan/frost outer crest, 1 = warm champagne-gold inner fairy light, 2 = pearl core sparkle */
  role: 0 | 1 | 2;
  size: number;
  phase: number;
  speed: number;
  isStar: boolean;
  /** 0..1 radial edge factor (1 = outer tip, 0 = trunk center) */
  edge: number;
}

const CRYSTAL_SPRUCE_TIERS = 10;

const CRYSTAL_SPRUCE_GRAINS: CrystalSpruceGrain[] = (() => {
  const list: CrystalSpruceGrain[] = [];
  for (let i = 0; i < 780; i++) {
    // Biased distribution: denser toward wider lower boughs so density looks rich & uniform
    const rA = hash(i * 4.71 + 1.3);
    const u = Math.pow(rA, 0.62);
    const tierF = u * CRYSTAL_SPRUCE_TIERS;
    const tierFrac = tierF - Math.floor(tierF);

    // Signed radial offset, sculpted slightly outward along bough scallops
    const rB = hash(i * 9.13 + 5.7);
    const sign = hash(i * 13.37 + 2.9) > 0.5 ? 1 : -1;
    const radialMag = Math.pow(rB, 0.56);
    const boughScallop = 0.64 + 0.36 * Math.pow(tierFrac, 0.78);
    const nx = sign * radialMag * boughScallop;
    const edge = Math.min(1, Math.abs(nx));

    // Droop downward as branches extend outward
    const nyDip = Math.pow(edge, 1.35) * 0.042 * (0.35 + 0.65 * u) + (hash(i * 17.9) - 0.5) * 0.02;

    // Outer bough fringes carry vivid cyan photoluminescence / white frost; inner pockets hold warm champagne gold
    const roleRoll = hash(i * 23.17 + 7.1);
    let role: 0 | 1 | 2;
    if (edge > 0.56) {
      role = roleRoll < 0.74 ? 0 : roleRoll < 0.92 ? 2 : 1;
    } else if (edge < 0.34) {
      role = roleRoll < 0.58 ? 1 : roleRoll < 0.84 ? 2 : 0;
    } else {
      role = roleRoll < 0.46 ? 0 : roleRoll < 0.8 ? 1 : 2;
    }

    const sizeRoll = hash(i * 31.7 + 3.1);
    const size = 0.95 + Math.pow(sizeRoll, 2.0) * 2.55;
    const isStar = sizeRoll > 0.935 && (role === 1 || edge > 0.62);

    list.push({
      u,
      nx,
      nyDip,
      role,
      size,
      phase: hash(i * 11.1 + 8.4) * Math.PI * 2,
      speed: 0.9 + hash(i * 6.3 + 1.9) * 1.6,
      isStar,
      edge,
    });
  }
  return list;
})();

interface SnowdriftSparkle {
  x: number;
  /** Ridge layer: 0 = far hill, 1 = midground hill, 2 = foreground hill */
  layer: 0 | 1 | 2;
  /** Offset below ridge line (0..1) */
  depth: number;
  role: 0 | 1; // 0 = cyan/frost, 1 = champagne gold
  size: number;
  phase: number;
  speed: number;
}

const SNOWDRIFT_SPARKLES: SnowdriftSparkle[] = Array.from({ length: 340 }, (_, i) => ({
  x: hash(i * 7.13 + 2.4),
  layer: (i % 5 === 0 ? 0 : i % 3 === 0 ? 1 : 2) as 0 | 1 | 2,
  depth: Math.pow(hash(i * 15.7 + 9.1), 1.45),
  role: (hash(i * 27.3 + 4.8) < 0.68 ? 0 : 1) as 0 | 1,
  size: 0.8 + Math.pow(hash(i * 19.1 + 6.2), 2.1) * 2.2,
  phase: hash(i * 12.7 + 3.3) * Math.PI * 2,
  speed: 0.8 + hash(i * 5.9 + 1.1) * 1.5,
}));

const TREE_HALO_DUST = Array.from({ length: 76 }, (_, i) => ({
  u: Math.pow(hash(i * 8.3 + 1.7), 0.72),
  side: hash(i * 14.9 + 5.1) > 0.5 ? 1 : -1,
  spread: 0.92 + hash(i * 21.7 + 3.4) * 0.78,
  size: 0.85 + Math.pow(hash(i * 16.3 + 7.2), 1.9) * 1.9,
  phase: hash(i * 10.7 + 2.8) * Math.PI * 2,
  speed: 0.45 + hash(i * 6.1 + 4.3) * 0.85,
  isGold: hash(i * 29.3 + 1.9) > 0.42,
}));

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];
  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function drawSpacedCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  letterSpacing: number
) {
  drawSpacedText(ctx, text, centerX, y, letterSpacing, 'center');
}

function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  anchorX: number,
  y: number,
  letterSpacing: number,
  align: 'center' | 'left' = 'center',
  wordExtra = 0
) {
  const chars = Array.from(text);
  const totalWidth =
    chars.reduce(
      (acc, ch) => acc + ctx.measureText(ch).width + (ch === ' ' ? wordExtra : 0),
      0
    ) +
    Math.max(0, chars.length - 1) * letterSpacing;
  let cursorX = align === 'center' ? anchorX - totalWidth / 2 : anchorX;
  const prevAlign = ctx.textAlign;
  ctx.textAlign = 'left';
  for (const ch of chars) {
    ctx.fillText(ch, cursorX, y);
    cursorX += ctx.measureText(ch).width + letterSpacing + (ch === ' ' ? wordExtra : 0);
  }
  ctx.textAlign = prevAlign;
}

/**
 * Draws a signature Million Glow 60° vertical mineral rhombus ornament (matching Brand60Elements HEX_RHOMBUS_V).
 */
function drawBrand60RhombusOrnament(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  halfH: number,
  color: string,
  dayAlpha: number,
  nightWake: number
) {
  const halfW = halfH * 0.577; // Exact 60° angle geometry (tan 30° ≈ 0.577)
  ctx.save();
  ctx.translate(x, y);

  // Daylight sculpted frosted mineral facet
  if (dayAlpha > 0.03) {
    ctx.beginPath();
    ctx.moveTo(0, -halfH);
    ctx.lineTo(halfW, 0);
    ctx.lineTo(0, halfH);
    ctx.lineTo(-halfW, 0);
    ctx.closePath();

    const df = ctx.createLinearGradient(-halfW, -halfH * 0.6, halfW, halfH * 0.6);
    df.addColorStop(0, `rgba(255, 253, 246, ${(dayAlpha * 0.88).toFixed(3)})`);
    df.addColorStop(0.5, `rgba(236, 224, 202, ${(dayAlpha * 0.72).toFixed(3)})`);
    df.addColorStop(1, `rgba(90, 96, 102, ${(dayAlpha * 0.52).toFixed(3)})`);
    ctx.fillStyle = df;
    ctx.fill();
    ctx.strokeStyle = `rgba(16, 24, 32, ${(dayAlpha * 0.28).toFixed(3)})`;
    ctx.lineWidth = Math.max(0.65, halfH * 0.08);
    ctx.stroke();

    // Vertical facet ridge line
    ctx.strokeStyle = `rgba(255, 255, 255, ${(dayAlpha * 0.68).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(0, -halfH * 0.75);
    ctx.lineTo(0, halfH * 0.75);
    ctx.stroke();
  }

  // Night luminous photoluminescent 60° crystal facet
  if (nightWake > 0.02) {
    const [cr, cg, cb] = hexToRgb(color);
    const haloR = halfH * 2.4;
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, haloR);
    halo.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${(nightWake * 0.52).toFixed(3)})`);
    halo.addColorStop(0.5, `rgba(${cr}, ${cg}, ${cb}, ${(nightWake * 0.16).toFixed(3)})`);
    halo.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, haloR, 0, Math.PI * 2);
    ctx.fill();

    // Left sunlit facet & right deeper facet for crisp architectural 3D diamond look
    ctx.beginPath();
    ctx.moveTo(0, -halfH);
    ctx.lineTo(0, halfH);
    ctx.lineTo(-halfW, 0);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 255, 255, ${(nightWake * 0.88).toFixed(3)})`;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -halfH);
    ctx.lineTo(halfW, 0);
    ctx.lineTo(0, halfH);
    ctx.closePath();
    ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${(nightWake * 0.92).toFixed(3)})`;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -halfH);
    ctx.lineTo(halfW, 0);
    ctx.lineTo(0, halfH);
    ctx.lineTo(-halfW, 0);
    ctx.closePath();
    ctx.strokeStyle = `rgba(255, 255, 255, ${(nightWake * 0.72).toFixed(3)})`;
    ctx.lineWidth = Math.max(0.7, halfH * 0.09);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draws an airy 60° Open-Hex geometric snowflake derived directly from Million Glow's 60° crystal system.
 */
function drawBrand60Snowflake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  color: string,
  alpha: number
) {
  if (alpha <= 0.015) return;
  const [cr, cg, cb] = hexToRgb(color);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.65, radius * 0.065);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    ctx.beginPath();
    ctx.moveTo(ca * radius * 0.24, sa * radius * 0.24);
    ctx.lineTo(ca * radius, sa * radius);
    ctx.stroke();

    // 60° crystalline side chevrons at 64% arm length
    const bx = ca * radius * 0.64;
    const by = sa * radius * 0.64;
    const bLen = radius * 0.28;
    ctx.beginPath();
    ctx.moveTo(bx + Math.cos(a + Math.PI / 3) * bLen, by + Math.sin(a + Math.PI / 3) * bLen);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx + Math.cos(a - Math.PI / 3) * bLen, by + Math.sin(a - Math.PI / 3) * bLen);
    ctx.stroke();
  }

  // Inner Open-Hex crystalline core ring
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const px = Math.cos(a) * radius * 0.26;
    const py = Math.sin(a) * radius * 0.26;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws Million Glow's signature 60° Hexagonal Crystal Ripple expanding from the star on wish ignition.
 */
function drawBrand60HexRipple(
  ctx: CanvasRenderingContext2D,
  starX: number,
  starY: number,
  width: number,
  height: number,
  scaleFactor: number,
  waveProgress: number,
  palette: CardGlowPaletteSpec
) {
  if (waveProgress <= 0.01 || waveProgress >= 0.99) return;
  const maxR = Math.hypot(width, height) * 0.95;
  const curR = waveProgress * maxR;
  const ringAlpha = Math.sin(waveProgress * Math.PI);
  const [ar, ag, ab] = hexToRgb(palette.accent);
  const [sr, sg, sb] = hexToRgb(palette.secondary);

  ctx.save();
  // Soft radial energy pulse
  const ringGrad = ctx.createRadialGradient(
    starX,
    starY,
    Math.max(0, curR - 95 * scaleFactor),
    starX,
    starY,
    curR + 28 * scaleFactor
  );
  ringGrad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0)`);
  ringGrad.addColorStop(0.72, `rgba(${ar}, ${ag}, ${ab}, ${(ringAlpha * 0.26).toFixed(3)})`);
  ringGrad.addColorStop(0.92, `rgba(${sr}, ${sg}, ${sb}, ${(ringAlpha * 0.42).toFixed(3)})`);
  ringGrad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
  ctx.fillStyle = ringGrad;
  ctx.beginPath();
  ctx.arc(starX, starY, curR + 28 * scaleFactor, 0, Math.PI * 2);
  ctx.fill();

  // Dual razor-clean 60° Open-Hex crystal prism outlines radiating along the 60° brand axis
  for (let k = 0; k < 2; k++) {
    const r = Math.max(10, curR * (1 - k * 0.12));
    ctx.beginPath();
    for (let v = 0; v < 6; v++) {
      const ang = (Math.PI / 3) * v - Math.PI / 2;
      const vx = starX + Math.cos(ang) * r;
      const vy = starY + Math.sin(ang) * r;
      if (v === 0) ctx.moveTo(vx, vy);
      else ctx.lineTo(vx, vy);
    }
    ctx.closePath();
    ctx.strokeStyle =
      k === 0
        ? `rgba(${ar}, ${ag}, ${ab}, ${(ringAlpha * 0.52).toFixed(3)})`
        : `rgba(${sr}, ${sg}, ${sb}, ${(ringAlpha * 0.32).toFixed(3)})`;
    ctx.lineWidth = (k === 0 ? 1.65 : 1.0) * scaleFactor;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draws the Heroic "Make a Wish" Shooting Star sweeping gracefully across the sky
 * when the user touches the tree-top star, leaving a lingering trail of glowing
 * photoluminescent cyan, champagne-gold, and 60° diamond stardust particles.
 */
function drawHeroWishShootingStar(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  scaleFactor: number,
  isWide: boolean,
  effectiveWish: number,
  timeSec: number,
  palette: CardGlowPaletteSpec
) {
  if (effectiveWish <= 0.008 || effectiveWish >= 0.92) return;

  const flightU = smoothstep(0.01, 0.36, effectiveWish);
  const trailGlobalFade = 1 - smoothstep(0.56, 0.9, effectiveWish);
  if (flightU <= 0.005 || trailGlobalFade <= 0.005) return;

  const [ar, ag, ab] = hexToRgb(palette.accent);
  const [sr, sg, sb] = hexToRgb(palette.secondary);

  // Sweeping celestial quadratic Bezier arc across the upper heavens above the tree crown
  const p0x = width * (isWide ? 0.94 : 0.96);
  const p0y = height * (isWide ? 0.08 : 0.055);
  const p1x = width * (isWide ? 0.54 : 0.52);
  const p1y = height * (isWide ? 0.025 : 0.012);
  const p2x = width * (isWide ? 0.05 : 0.04);
  const p2y = height * (isWide ? 0.25 : 0.21);

  const evalArc = (u: number) => {
    const inv = 1 - u;
    return {
      x: inv * inv * p0x + 2 * inv * u * p1x + u * u * p2x,
      y: inv * inv * p0y + 2 * inv * u * p1y + u * u * p2y,
    };
  };

  ctx.save();

  // 1. Lingering glowing stardust particle wake left behind along the shooting star's path
  const particleCount = 62;
  for (let i = 0; i < particleCount; i++) {
    const pu = 0.025 + (i / (particleCount - 1)) * 0.94;
    if (flightU < pu) continue;

    // Age since comet passed this point (0 at spawn -> grows smoothly as wish progresses)
    const passedAtWish = 0.01 + pu * 0.35;
    const age = Math.max(0, effectiveWish - passedAtWish);
    const localFade = Math.max(0, 1 - age / 0.58) * trailGlobalFade;
    if (localFade <= 0.01) continue;

    const base = evalArc(pu);
    const h1 = hash(i * 17.3 + 4.1);
    const h2 = hash(i * 29.7 + 9.3);
    const h3 = hash(i * 43.1 + 1.7);

    // Gentle gravity drift + shimmering dispersion as the stardust hangs in the night air
    const spreadX = (h1 - 0.5) * 32 * scaleFactor * (0.25 + age * 2.2);
    const spreadY = (h2 - 0.32) * 26 * scaleFactor * (0.25 + age * 2.0) + age * 46 * scaleFactor;
    const px = base.x + spreadX;
    const py = base.y + spreadY;

    const twinkle = 0.52 + 0.48 * Math.sin(timeSec * (4.2 + h3 * 4.5) + i * 1.9);
    const alpha = Math.min(1, localFade * twinkle * (0.68 + h3 * 0.45));
    const size = (1.2 + h3 * 2.4) * scaleFactor * (0.65 + 0.35 * localFade);
    const color =
      i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? palette.secondary : palette.accent;

    if (i % 7 === 0) {
      // Million Glow 60° crystalline diamond spark in the wake
      const dH = size * 2.2;
      const dW = dH * 0.577;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.shadowColor = palette.accent;
      ctx.shadowBlur = 9 * scaleFactor;
      ctx.beginPath();
      ctx.moveTo(px, py - dH);
      ctx.lineTo(px + dW, py);
      ctx.lineTo(px, py + dH);
      ctx.lineTo(px - dW, py);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else {
      drawFacetedCrystal(ctx, px, py, size, color, alpha, i % 5 === 0);
    }
  }

  // 2. Curved multi-layered comet ribbon & incandescent star head while flying across the sky
  if (flightU > 0.01 && flightU < 0.995) {
    const headAlpha = Math.sin(flightU * Math.PI);
    const tailLen = 0.34 * Math.sin(Math.min(1, flightU * 1.25) * Math.PI * 0.5);
    const tailStart = Math.max(0, flightU - tailLen);
    const segs = 18;

    ctx.lineCap = 'round';
    for (let s = 0; s < segs; s++) {
      const t0 = tailStart + (s / segs) * (flightU - tailStart);
      const t1 = tailStart + ((s + 1) / segs) * (flightU - tailStart);
      const frac = (s + 1) / segs; // 0 at tail tip -> 1 at bright comet head
      const a = evalArc(t0);
      const b = evalArc(t1);

      // Outer photoluminescent cyan atmospheric tail
      ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(frac * frac * headAlpha * 0.44).toFixed(3)})`;
      ctx.lineWidth = (1.4 + frac * 10.5) * scaleFactor;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Warm champagne-gold inner ribbon
      ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, ${(frac * frac * headAlpha * 0.72).toFixed(3)})`;
      ctx.lineWidth = (0.8 + frac * 4.8) * scaleFactor;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Incandescent pearl-white center filament
      ctx.strokeStyle = `rgba(255, 255, 255, ${(frac * frac * frac * headAlpha * 0.96).toFixed(3)})`;
      ctx.lineWidth = (0.5 + frac * 2.1) * scaleFactor;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Dazzling shooting-star head flare + 60° crystalline core
    const head = evalArc(flightU);
    const haloR = 46 * scaleFactor;
    const halo = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, haloR);
    halo.addColorStop(0, `rgba(255, 255, 255, ${(headAlpha * 0.98).toFixed(3)})`);
    halo.addColorStop(0.24, `rgba(${sr}, ${sg}, ${sb}, ${(headAlpha * 0.72).toFixed(3)})`);
    halo.addColorStop(0.55, `rgba(${ar}, ${ag}, ${ab}, ${(headAlpha * 0.34).toFixed(3)})`);
    halo.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(head.x, head.y, haloR, 0, Math.PI * 2);
    ctx.fill();

    // Crisp 4-point star flare
    const flareLen = 28 * scaleFactor * headAlpha;
    ctx.save();
    ctx.translate(head.x, head.y);
    ctx.rotate(-0.22);
    ctx.strokeStyle = `rgba(255, 255, 255, ${(headAlpha * 0.92).toFixed(3)})`;
    ctx.lineWidth = 1.6 * scaleFactor;
    ctx.beginPath();
    ctx.moveTo(-flareLen, 0);
    ctx.lineTo(flareLen, 0);
    ctx.moveTo(0, -flareLen * 0.78);
    ctx.lineTo(0, flareLen * 0.78);
    ctx.stroke();
    ctx.restore();

    // Luminous 60° diamond core
    const coreH = 8.5 * scaleFactor * headAlpha;
    const coreW = coreH * 0.577;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(head.x, head.y - coreH);
    ctx.lineTo(head.x + coreW, head.y);
    ctx.lineTo(head.x, head.y + coreH);
    ctx.lineTo(head.x - coreW, head.y);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draws Million Glow's bespoke 60° Chamfered Architectural Frame with tiny 60° mineral diamond pins
 * and whisper-subtle 60° corner facet hairlines — giving every card unmistakable brand craft.
 */
function drawBrand60ArchitecturalFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  framePad: number,
  scaleFactor: number,
  effectiveDarkness: number,
  accentHex: string
) {
  const [ar, ag, ab] = hexToRgb(accentHex);
  const x0 = framePad;
  const y0 = framePad;
  const x1 = width - framePad;
  const y1 = height - framePad;
  const ch = Math.max(12, 22 * scaleFactor); // 60° architectural corner chamfer
  const chY = ch * 0.577;

  ctx.save();
  // Subtle 60° corner architectural facet hairlines (whisper-light editorial craft)
  const facetAlpha = effectiveDarkness > 0.5 ? 0.065 * effectiveDarkness : 0.055 * (1 - effectiveDarkness);
  ctx.strokeStyle =
    effectiveDarkness > 0.5
      ? `rgba(${ar}, ${ag}, ${ab}, ${facetAlpha.toFixed(3)})`
      : `rgba(16, 24, 32, ${facetAlpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.75, 0.9 * scaleFactor);
  // Bottom-right subtle 60° architectural miter echo
  const echoLen = Math.min(width, height) * 0.14;
  ctx.beginPath();
  ctx.moveTo(x1 - echoLen, y1);
  ctx.lineTo(x1, y1 - echoLen * 0.577);
  ctx.moveTo(x0, y0 + echoLen * 0.577);
  ctx.lineTo(x0 + echoLen, y0);
  ctx.stroke();

  // Main 60° chamfered hairline perimeter (leaving clean breathing space around top-right toggle)
  const lineAlpha =
    effectiveDarkness > 0.5
      ? 0.12 + effectiveDarkness * 0.08
      : (1 - effectiveDarkness) * 0.15;
  ctx.strokeStyle =
    effectiveDarkness > 0.5
      ? `rgba(${ar}, ${ag}, ${ab}, ${(lineAlpha * 0.72).toFixed(3)})`
      : `rgba(16, 24, 32, ${lineAlpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(1, 1.15 * scaleFactor);

  const toggleGap = 54 * scaleFactor;
  ctx.beginPath();
  ctx.moveTo(x0 + ch, y0);
  ctx.lineTo(x1 - toggleGap, y0);
  ctx.moveTo(x1, y0 + toggleGap);
  ctx.lineTo(x1, y1 - chY);
  ctx.lineTo(x1 - ch, y1);
  ctx.lineTo(x0 + ch, y1);
  ctx.lineTo(x0, y1 - chY);
  ctx.lineTo(x0, y0 + chY);
  ctx.closePath();
  ctx.stroke();

  // Signature tiny 60° vertical mineral diamond pins at bottom-left & bottom-right chamfer anchors
  const pinH = 5.2 * scaleFactor;
  const pinW = pinH * 0.577;
  const pinColor =
    effectiveDarkness > 0.5
      ? `rgba(${ar}, ${ag}, ${ab}, ${(0.45 + effectiveDarkness * 0.4).toFixed(3)})`
      : `rgba(16, 24, 32, ${((1 - effectiveDarkness) * 0.34).toFixed(3)})`;
  ctx.fillStyle = pinColor;
  const pins = [
    [x0 + ch * 0.5, y0 + chY * 0.5],
    [x0 + ch * 0.5, y1 - chY * 0.5],
    [x1 - ch * 0.5, y1 - chY * 0.5],
  ];
  for (const [px, py] of pins) {
    ctx.beginPath();
    ctx.moveTo(px, py - pinH);
    ctx.lineTo(px + pinW, py);
    ctx.lineTo(px, py + pinH);
    ctx.lineTo(px - pinW, py);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draws the EXACT official Million Glow vector logo on Canvas with strictly uniform scaling (zero distortion).
 * Coordinates match MillionGlowLogos.tsx 1:1.
 */
function drawOfficialMillionGlowLogo(
  ctx: CanvasRenderingContext2D,
  params: {
    cx: number;
    cy: number;
    scale: number;
    lockup: CardLogoLockupId;
    darkness: number;
    accentColor: string;
    glowWake: number;
  }
) {
  const { cx, cy, scale, lockup, darkness, accentColor, glowWake } = params;
  const wordColor = mixHex('#101820', '#F4F4F0', darkness);
  const facetColor = mixHex('#101820', accentColor, darkness);

  ctx.save();

  if (lockup === 'horizontal') {
    const vbW = 368;
    const vbH = 64;
    ctx.translate(cx - (vbW * scale) / 2, cy - (vbH * scale) / 2);
    ctx.scale(scale, scale);

    ctx.save();
    if (glowWake > 0.05) {
      ctx.shadowColor = accentColor;
      ctx.shadowBlur = 12 * glowWake;
    }
    ctx.fillStyle = facetColor;
    ctx.fill(new Path2D(OPEN_HEX_M_PATH));
    ctx.fill(new Path2D(OPEN_HEX_W_PATH));
    ctx.restore();

    ctx.save();
    ctx.translate(74, 20.5);
    ctx.fillStyle = wordColor;
    for (const glyph of REFINED_PARSED) {
      ctx.save();
      if (glyph.translate[0] !== 0 || glyph.translate[1] !== 0) {
        ctx.translate(glyph.translate[0], glyph.translate[1]);
      }
      ctx.fill(new Path2D(glyph.d));
      ctx.restore();
    }
    ctx.restore();
  } else if (lockup === 'stacked') {
    const vbW = 320;
    const vbH = 178;
    ctx.translate(cx - (vbW * scale) / 2, cy - (vbH * scale) / 2);
    ctx.scale(scale, scale);

    ctx.save();
    ctx.translate(103, 10);
    ctx.scale(0.84, 0.84);
    ctx.translate(18, -7);
    ctx.translate(14.64, 6.48);
    ctx.scale(1.36, 1.36);
    if (glowWake > 0.05) {
      ctx.shadowColor = accentColor;
      ctx.shadowBlur = 12 * glowWake;
    }
    ctx.fillStyle = facetColor;
    ctx.fill(new Path2D(OPEN_HEX_M_PATH));
    ctx.fill(new Path2D(OPEN_HEX_W_PATH));
    ctx.restore();

    ctx.save();
    ctx.translate(29.82, 112);
    ctx.scale(0.92, 0.92);
    ctx.fillStyle = wordColor;
    for (const glyph of REFINED_PARSED) {
      ctx.save();
      if (glyph.translate[0] !== 0 || glyph.translate[1] !== 0) {
        ctx.translate(glyph.translate[0], glyph.translate[1]);
      }
      ctx.fill(new Path2D(glyph.d));
      ctx.restore();
    }
    ctx.restore();

    ctx.save();
    ctx.font = '700 9.2px "Montserrat", sans-serif';
    ctx.fillStyle = facetColor;
    ctx.textBaseline = 'alphabetic';
    drawSpacedCenteredText(ctx, 'AWAKE THE NIGHT', 160, 160, 1.6);
    ctx.restore();
  } else {
    const vbW = 223;
    const vbH = 64;
    ctx.translate(cx - (vbW * scale) / 2, cy - (vbH * scale) / 2);
    ctx.scale(scale, scale);

    ctx.fillStyle = wordColor;
    for (const d of GROUP6_GLO_PATHS) ctx.fill(new Path2D(d));
    for (const d of GROUP6_ILLION_PATHS) ctx.fill(new Path2D(d));

    ctx.save();
    if (glowWake > 0.05) {
      ctx.shadowColor = accentColor;
      ctx.shadowBlur = 12 * glowWake;
    }
    ctx.fillStyle = facetColor;
    ctx.fill(new Path2D(GROUP6_M_PATH));
    ctx.fill(new Path2D(GROUP6_W_PATH));
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Draws the subtle minimalist top-right Sun <-> Moon icon toggle on Canvas (for Video & PNG export)
 */
function drawCanvasDayNightToggle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scaleFactor: number,
  darkness: number,
  accentColor: string
) {
  const radius = 19 * scaleFactor;
  ctx.save();
  ctx.translate(cx, cy);

  ctx.fillStyle =
    darkness > 0.5
      ? `rgba(8, 12, 20, ${(0.28 + darkness * 0.18).toFixed(3)})`
      : `rgba(255, 255, 255, ${((1 - darkness) * 0.48).toFixed(3)})`;
  ctx.strokeStyle =
    darkness > 0.5
      ? `rgba(255, 255, 255, ${(0.14 + darkness * 0.08).toFixed(3)})`
      : `rgba(16, 24, 32, ${((1 - darkness) * 0.16).toFixed(3)})`;
  ctx.lineWidth = 1.15 * scaleFactor;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const sunAlpha = 1 - smoothstep(0.15, 0.7, darkness);
  if (sunAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = sunAlpha * 0.72;
    ctx.rotate(darkness * Math.PI * 0.5);
    const s = 0.85 + sunAlpha * 0.15;
    ctx.scale(s, s);
    ctx.strokeStyle = '#101820';
    ctx.lineWidth = 1.6 * scaleFactor;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 3.6 * scaleFactor, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 6.0 * scaleFactor, Math.sin(a) * 6.0 * scaleFactor);
      ctx.lineTo(Math.cos(a) * 8.2 * scaleFactor, Math.sin(a) * 8.2 * scaleFactor);
      ctx.stroke();
    }
    ctx.restore();
  }

  const moonAlpha = smoothstep(0.3, 0.85, darkness);
  if (moonAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = moonAlpha * 0.88;
    ctx.rotate(-(1 - moonAlpha) * Math.PI * 0.5);
    const s = 0.85 + moonAlpha * 0.15;
    ctx.scale(s, s);
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.6 * scaleFactor;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const rM = 7.2 * scaleFactor;
    ctx.beginPath();
    ctx.arc(0, 0, rM, -Math.PI * 0.42, Math.PI * 0.88, false);
    ctx.quadraticCurveTo(
      -1.0 * scaleFactor,
      1.0 * scaleFactor,
      Math.cos(-Math.PI * 0.42) * rM,
      Math.sin(-Math.PI * 0.42) * rM
    );
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Draws a refined, clearly visible unlit sculptural Christmas tree directly beneath the Million Glow star
 * in Daylight mode — ensuring the star unmistakably crowns a Nordic spruce waiting to be awakened.
 */
function drawDaylightUnlitChristmasTree(
  ctx: CanvasRenderingContext2D,
  params: {
    cx: number;
    topY: number;
    baseY: number;
    maxRadius: number;
    scaleFactor: number;
    dayAlpha: number;
    inSnowglobe?: boolean;
  }
) {
  const {
    cx,
    topY,
    baseY,
    maxRadius,
    scaleFactor,
    dayAlpha,
    inSnowglobe = false,
  } = params;
  if (dayAlpha <= 0.01) return;

  const treeH = baseY - topY;
  ctx.save();

  // Soft snow-shadow ground anchor beneath the spruce
  const ground = ctx.createRadialGradient(
    cx,
    baseY + 4 * scaleFactor,
    maxRadius * 0.06,
    cx,
    baseY + 4 * scaleFactor,
    maxRadius * 1.18
  );
  ground.addColorStop(0, `rgba(16, 24, 32, ${(dayAlpha * 0.11).toFixed(3)})`);
  ground.addColorStop(1, 'rgba(16, 24, 32, 0)');
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.ellipse(
    cx,
    baseY + 4 * scaleFactor,
    maxRadius * 1.12,
    maxRadius * 0.16,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // Layered sculptural Nordic evergreen silhouette (5 tiered bough cones in soft warm stone slate)
  const layers = inSnowglobe ? 4 : 5;
  for (let i = 0; i < layers; i++) {
    const tTop = i === 0 ? 0 : (i * 0.72) / layers;
    const tBot = (i + 1.08) / (layers + 0.08);
    const y0 = topY + tTop * treeH;
    const y1 = topY + Math.min(1, tBot) * treeH;
    const halfW = Math.pow((i + 1) / layers, 0.94) * maxRadius;
    const dip = halfW * 0.14;

    const fillGrad = ctx.createLinearGradient(cx - halfW, y0, cx + halfW, y1);
    fillGrad.addColorStop(0, `rgba(16, 24, 32, ${(dayAlpha * (0.045 + i * 0.008)).toFixed(3)})`);
    fillGrad.addColorStop(0.5, `rgba(22, 34, 44, ${(dayAlpha * (0.095 + i * 0.012)).toFixed(3)})`);
    fillGrad.addColorStop(1, `rgba(16, 24, 32, ${(dayAlpha * (0.04 + i * 0.006)).toFixed(3)})`);

    ctx.fillStyle = fillGrad;
    ctx.beginPath();
    ctx.moveTo(cx, y0);
    ctx.lineTo(cx + halfW, y1);
    ctx.quadraticCurveTo(cx, y1 - dip, cx - halfW, y1);
    ctx.closePath();
    ctx.fill();

    // Crisp architectural evergreen bough arc
    ctx.strokeStyle = `rgba(16, 24, 32, ${(dayAlpha * 0.24).toFixed(3)})`;
    ctx.lineWidth = Math.max(0.85, 1.15 * scaleFactor);
    ctx.beginPath();
    ctx.moveTo(cx - halfW, y1);
    ctx.quadraticCurveTo(cx, y1 - dip * 1.35, cx + halfW, y1);
    ctx.stroke();

    // Subtle unlit mineral crystal droplets at bough tips (waiting to ignite!)
    ctx.fillStyle = `rgba(16, 24, 32, ${(dayAlpha * 0.28).toFixed(3)})`;
    const dotR = Math.max(1.0, (1.5 + (1 - i / layers) * 0.5) * scaleFactor);
    ctx.beginPath();
    ctx.arc(cx - halfW * 0.94, y1 - dip * 0.12, dotR, 0, Math.PI * 2);
    ctx.arc(cx + halfW * 0.94, y1 - dip * 0.12, dotR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Delicate center spire line visually anchoring the tree right up to the Million Glow star
  const spineGrad = ctx.createLinearGradient(cx, topY - 4 * scaleFactor, cx, baseY);
  spineGrad.addColorStop(0, `rgba(16, 24, 32, ${(dayAlpha * 0.3).toFixed(3)})`);
  spineGrad.addColorStop(0.7, `rgba(16, 24, 32, ${(dayAlpha * 0.14).toFixed(3)})`);
  spineGrad.addColorStop(1, `rgba(16, 24, 32, ${(dayAlpha * 0.06).toFixed(3)})`);
  ctx.strokeStyle = spineGrad;
  ctx.lineWidth = Math.max(0.8, 1.0 * scaleFactor);
  ctx.beginPath();
  ctx.moveTo(cx, topY - 4 * scaleFactor);
  ctx.lineTo(cx, baseY + 2 * scaleFactor);
  ctx.stroke();

  // Faint unlit spiral garland hint matching the exact nighttime 3D stardust ribbon
  ctx.strokeStyle = `rgba(16, 24, 32, ${(dayAlpha * 0.12).toFixed(3)})`;
  ctx.lineWidth = Math.max(0.75, 0.95 * scaleFactor);
  ctx.beginPath();
  for (let i = 0; i <= 64; i++) {
    const u = i / 64;
    const ang = u * Math.PI * 2 * 3.8;
    const r = Math.pow(u, 0.94) * maxRadius * 0.88;
    const px = cx + Math.sin(ang) * r;
    const py = topY + u * treeH + Math.cos(ang) * r * 0.13;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.restore();
}

function drawFacetedCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
  alpha: number,
  withSpikes = false
) {
  if (alpha <= 0.01) return;
  const [r, g, b] = hexToRgb(color);

  const haloR = radius * (withSpikes ? 5.8 : 4.2);
  const grad = ctx.createRadialGradient(x, y, 0, x, y, haloR);
  grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.5).toFixed(3)})`);
  grad.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.14).toFixed(3)})`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, haloR, 0, Math.PI * 2);
  ctx.fill();

  if (withSpikes && radius > 1.8) {
    ctx.save();
    ctx.translate(x, y);
    const spikeLen = radius * 5.2;
    const gH = ctx.createLinearGradient(-spikeLen, 0, spikeLen, 0);
    gH.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
    gH.addColorStop(0.5, `rgba(255, 255, 255, ${(alpha * 0.72).toFixed(3)})`);
    gH.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    ctx.strokeStyle = gH;
    ctx.lineWidth = Math.max(0.7, radius * 0.32);
    ctx.beginPath();
    ctx.moveTo(-spikeLen, 0);
    ctx.lineTo(spikeLen, 0);
    ctx.stroke();

    const gV = ctx.createLinearGradient(0, -spikeLen, 0, spikeLen);
    gV.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
    gV.addColorStop(0.5, `rgba(255, 255, 255, ${(alpha * 0.72).toFixed(3)})`);
    gV.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    ctx.strokeStyle = gV;
    ctx.beginPath();
    ctx.moveTo(0, -spikeLen);
    ctx.lineTo(0, spikeLen);
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 0.96).toFixed(3)})`;
  ctx.beginPath();
  ctx.moveTo(0, -radius * 1.18);
  ctx.lineTo(radius * 0.72, 0);
  ctx.lineTo(0, radius * 1.18);
  ctx.lineTo(-radius * 0.72, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Draws the living invitation aura (daylight) and celestial diffraction halo (night)
 * around the tree-top Million Glow star, plus the exact 52x64 emblem for Video/PNG export.
 */
function drawTreeTopMillionGlowStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  darkness: number,
  glowWake: number,
  accent: string,
  secondary: string,
  timeSec: number,
  drawEmblemPaths: boolean,
  pulseBoost = 0
) {
  const [r, g, b] = hexToRgb(accent);
  const [sr, sg, sb] = hexToRgb(secondary);
  const breathe = 0.9 + 0.1 * Math.sin(timeSec * 2.1);

  ctx.save();
  ctx.translate(x, y);

  // Living light-source glow in Daylight (soft breathing core, dual ripples, and gentle orbiting light motes)
  if (darkness < 0.85) {
    const dayAlpha = 1 - darkness;
    const warmHalo = ctx.createRadialGradient(0, 0, 2 * scale, 0, 0, 62 * scale * breathe);
    warmHalo.addColorStop(0, `rgba(${sr}, ${sg}, ${sb}, ${(dayAlpha * 0.28).toFixed(3)})`);
    warmHalo.addColorStop(0.32, `rgba(${r}, ${g}, ${b}, ${(dayAlpha * 0.14).toFixed(3)})`);
    warmHalo.addColorStop(0.68, `rgba(16, 24, 32, ${(dayAlpha * 0.04).toFixed(3)})`);
    warmHalo.addColorStop(1, 'rgba(16, 24, 32, 0)');
    ctx.fillStyle = warmHalo;
    ctx.beginPath();
    ctx.arc(0, 0, 62 * scale * breathe, 0, Math.PI * 2);
    ctx.fill();

    // Subtle daylight 60° shimmer rays hinting at the sleeping light inside the star
    for (let ray = 0; ray < 3; ray++) {
      ctx.save();
      ctx.rotate((ray * Math.PI) / 3 + Math.sin(timeSec * 0.45) * 0.03);
      const len = (ray === 0 ? 44 : 32) * scale * breathe;
      const rg = ctx.createLinearGradient(-len, 0, len, 0);
      rg.addColorStop(0, 'rgba(16, 24, 32, 0)');
      rg.addColorStop(0.5, `rgba(16, 24, 32, ${(dayAlpha * 0.16 * breathe).toFixed(3)})`);
      rg.addColorStop(1, 'rgba(16, 24, 32, 0)');
      ctx.strokeStyle = rg;
      ctx.lineWidth = 0.9 * scale;
      ctx.beginPath();
      ctx.moveTo(-len, 0);
      ctx.lineTo(len, 0);
      ctx.stroke();
      ctx.restore();
    }

    // Dual silky expanding invitation rings
    for (let ring = 0; ring < 2; ring++) {
      const ringWave = (timeSec * 0.36 + ring * 0.5) % 1;
      const ringR = (24 + ringWave * 44) * scale;
      const ringFade = (1 - ringWave) * (1 - ringWave);
      ctx.strokeStyle = `rgba(16, 24, 32, ${(dayAlpha * ringFade * 0.2).toFixed(3)})`;
      ctx.lineWidth = 1.15 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, ringR, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 6 delicate daylight motes drifting around the pulsing star
    for (let m = 0; m < 6; m++) {
      const ang = (m * Math.PI) / 3 + timeSec * (0.28 + (m % 2) * 0.1);
      const orbitR = (30 + Math.sin(timeSec * 1.4 + m * 1.7) * 9) * scale;
      const mx = Math.cos(ang) * orbitR;
      const my = Math.sin(ang) * orbitR;
      const moteA = dayAlpha * (0.18 + 0.22 * Math.sin(timeSec * 2.1 + m * 1.3));
      ctx.fillStyle = m % 2 === 0
        ? `rgba(16, 24, 32, ${moteA.toFixed(3)})`
        : `rgba(${r}, ${g}, ${b}, ${(moteA * 1.4).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(mx, my, (1.3 + (m % 2) * 0.5) * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Click / wish touch radiant ignition ring directly around the star
  if (pulseBoost > 0.02) {
    const pHalo = ctx.createRadialGradient(0, 0, 0, 0, 0, (56 + pulseBoost * 48) * scale);
    pHalo.addColorStop(0, `rgba(255, 255, 255, ${(pulseBoost * 0.65).toFixed(3)})`);
    pHalo.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${(pulseBoost * 0.32).toFixed(3)})`);
    pHalo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    ctx.fillStyle = pHalo;
    ctx.beginPath();
    ctx.arc(0, 0, (56 + pulseBoost * 48) * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(pulseBoost * 0.9).toFixed(3)})`;
    ctx.lineWidth = 2.4 * scale;
    ctx.beginPath();
    ctx.arc(0, 0, (28 + pulseBoost * 46) * scale, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Nighttime celestial bloom + 60° diffraction rays
  if (glowWake > 0.01) {
    const haloR = 78 * scale * breathe;
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, haloR);
    halo.addColorStop(0, `rgba(255, 255, 255, ${(glowWake * 0.62).toFixed(3)})`);
    halo.addColorStop(0.28, `rgba(${sr}, ${sg}, ${sb}, ${(glowWake * 0.38).toFixed(3)})`);
    halo.addColorStop(0.62, `rgba(${r}, ${g}, ${b}, ${(glowWake * 0.16).toFixed(3)})`);
    halo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, haloR, 0, Math.PI * 2);
    ctx.fill();

    for (let ray = 0; ray < 3; ray++) {
      ctx.save();
      ctx.rotate((ray * Math.PI) / 3 + Math.sin(timeSec * 0.38) * 0.025);
      const len = (ray === 0 ? 68 : 48) * scale * breathe;
      const rg = ctx.createLinearGradient(-len, 0, len, 0);
      rg.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
      rg.addColorStop(0.5, `rgba(255, 255, 255, ${(glowWake * 0.84).toFixed(3)})`);
      rg.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.strokeStyle = rg;
      ctx.lineWidth = (ray === 0 ? 1.5 : 1.0) * scale;
      ctx.beginPath();
      ctx.moveTo(-len, 0);
      ctx.lineTo(len, 0);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Authentic, strictly undistorted 52x64 Million Glow Open Hex emblem (for Video / PNG export)
  if (drawEmblemPaths) {
    ctx.save();
    const emblemScale = 0.78 * scale * (1 + pulseBoost * 0.1);
    ctx.translate(-26 * emblemScale, -32 * emblemScale);
    ctx.scale(emblemScale, emblemScale);
    if (glowWake > 0.05) {
      ctx.shadowColor = accent;
      ctx.shadowBlur = 18 * scale;
    }
    ctx.fillStyle = mixHex('#101820', accent, darkness);
    ctx.fill(new Path2D(OPEN_HEX_M_PATH));
    ctx.fill(new Path2D(OPEN_HEX_W_PATH));
    ctx.restore();
  }

  ctx.restore();
}

function drawAuroraVeil(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: CardGlowPaletteSpec,
  alpha: number,
  timeSec: number,
  intensity = 1
) {
  if (alpha <= 0.01) return;
  const [ar, ag, ab] = hexToRgb(palette.accent);
  const [tr, tg, tb] = hexToRgb(palette.auroraTint);
  const [sr, sg, sb] = hexToRgb(palette.secondary);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  const ribbons = [
    { yBase: 0.22, amp: 0.05, freq: 1.7, speed: 0.28, h: 0.24, rgb: [ar, ag, ab], op: 0.16 * intensity },
    { yBase: 0.29, amp: 0.04, freq: 2.2, speed: -0.22, h: 0.22, rgb: [tr, tg, tb], op: 0.13 * intensity },
    { yBase: 0.16, amp: 0.03, freq: 1.3, speed: 0.19, h: 0.18, rgb: [sr, sg, sb], op: 0.09 * intensity },
  ];

  for (let r = 0; r < ribbons.length; r++) {
    const rb = ribbons[r];
    const [cr, cg, cb] = rb.rgb;
    const steps = 28;
    const bandH = height * rb.h;

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = u * width;
      const wave =
        Math.sin(u * Math.PI * rb.freq + timeSec * rb.speed + r * 1.4) *
          height *
          rb.amp +
        Math.cos(u * Math.PI * 3.1 - timeSec * 0.18 + r) * height * 0.016;
      const y = height * rb.yBase + wave;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const u = i / steps;
      const x = u * width;
      const wave =
        Math.sin(u * Math.PI * rb.freq + timeSec * rb.speed + r * 1.4) *
          height *
          rb.amp +
        Math.cos(u * Math.PI * 3.1 - timeSec * 0.18 + r) * height * 0.016;
      const edgeFade = Math.sin(u * Math.PI);
      const y = height * rb.yBase + wave - bandH * (0.45 + 0.55 * edgeFade);
      ctx.lineTo(x, y);
    }
    ctx.closePath();

    const grad = ctx.createLinearGradient(
      0,
      height * rb.yBase - bandH,
      0,
      height * rb.yBase + height * 0.06
    );
    grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, 0)`);
    grad.addColorStop(0.58, `rgba(${cr}, ${cg}, ${cb}, ${(alpha * rb.op * 0.65).toFixed(3)})`);
    grad.addColorStop(0.86, `rgba(${cr}, ${cg}, ${cb}, ${(alpha * rb.op).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
    ctx.fillStyle = grad;
    ctx.fill();
  }

  ctx.restore();
}

function drawFairyTaleSpruceBody(
  ctx: CanvasRenderingContext2D,
  params: {
    cx: number;
    topY: number;
    baseY: number;
    maxRadius: number;
    scaleFactor: number;
    palette: CardGlowPaletteSpec;
    glowWake: number;
    treeCascade: number;
    timeSec: number;
    compact?: boolean;
  }
) {
  const {
    cx,
    topY,
    baseY,
    maxRadius,
    scaleFactor,
    palette,
    glowWake,
    treeCascade,
    timeSec,
    compact = false,
  } = params;
  const treeH = baseY - topY;
  const [ar, ag, ab] = hexToRgb(palette.accent);
  const [sr, sg, sb] = hexToRgb(palette.secondary);

  // Soft snow-reflection aura appears once the cascading light reaches the lower branches
  const baseWake = smoothstep(0.62, 1.0, treeCascade) * glowWake;
  if (baseWake > 0.01) {
    const baseGlow = ctx.createRadialGradient(
      cx,
      baseY,
      maxRadius * 0.08,
      cx,
      baseY,
      maxRadius * 1.45
    );
    baseGlow.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, ${(baseWake * 0.22).toFixed(3)})`);
    baseGlow.addColorStop(0.55, `rgba(${sr}, ${sg}, ${sb}, ${(baseWake * 0.07).toFixed(3)})`);
    baseGlow.addColorStop(1, 'rgba(5, 5, 8, 0)');
    ctx.fillStyle = baseGlow;
    ctx.beginPath();
    ctx.ellipse(cx, baseY + 4 * scaleFactor, maxRadius * 1.45, maxRadius * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tiered boughs awaken organically one tier at a time from the star downward
  const tiers = compact ? 5 : 6;
  ctx.save();
  for (let tier = 0; tier < tiers; tier++) {
    const t = (tier + 0.9) / (tiers + 0.35);
    const tierStart = t * 0.62;
    const tierWake = smoothstep(tierStart, tierStart + 0.28, treeCascade);
    if (tierWake <= 0.01) continue;
    const yTip = topY + t * treeH;
    const spread = Math.pow(t, 0.92) * maxRadius * (0.72 + 0.28 * tierWake);
    const droop = spread * 0.16;

    const grad = ctx.createLinearGradient(cx - spread, yTip, cx + spread, yTip);
    grad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0)`);
    grad.addColorStop(0.25, `rgba(${ar}, ${ag}, ${ab}, ${(tierWake * 0.28).toFixed(3)})`);
    grad.addColorStop(0.5, `rgba(255, 255, 255, ${(tierWake * 0.42).toFixed(3)})`);
    grad.addColorStop(0.75, `rgba(${sr}, ${sg}, ${sb}, ${(tierWake * 0.28).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${sr}, ${sg}, ${sb}, 0)`);

    ctx.strokeStyle = grad;
    ctx.lineWidth = (1.1 + (1 - t) * 0.5) * scaleFactor;
    ctx.beginPath();
    ctx.moveTo(cx - spread, yTip + droop);
    ctx.quadraticCurveTo(cx, yTip - droop * 0.95, cx + spread, yTip + droop);
    ctx.stroke();

    const tipFlare = Math.sin(tierWake * Math.PI) * (1 - smoothstep(0.9, 1.0, treeCascade));
    drawFacetedCrystal(
      ctx,
      cx - spread * 0.94,
      yTip + droop * 0.92,
      (1.6 + (1 - t) * 0.6 + tipFlare * 1.1) * scaleFactor,
      palette.colors[tier % palette.colors.length],
      tierWake * (0.68 + 0.32 * Math.sin(timeSec * 1.6 + tier)),
      tipFlare > 0.35
    );
    drawFacetedCrystal(
      ctx,
      cx + spread * 0.94,
      yTip + droop * 0.92,
      (1.6 + (1 - t) * 0.6 + tipFlare * 1.1) * scaleFactor,
      palette.colors[(tier + 2) % palette.colors.length],
      tierWake * (0.68 + 0.32 * Math.sin(timeSec * 1.6 + tier + 2.1)),
      tipFlare > 0.35
    );
  }
  ctx.restore();

  // Flowing starlight ribbon cascading organically from the Million Glow star down the spruce
  const spiralCount = compact ? 115 : 178;
  const spin = timeSec * 0.38;
  const ribbonTipU = Math.min(1, treeCascade * 1.12);

  if (ribbonTipU > 0.02) {
    ctx.save();
    ctx.beginPath();
    let started = false;
    let leadX = cx;
    let leadY = topY;
    for (let i = 0; i <= 96; i++) {
      const u = i / 96;
      if (u > ribbonTipU) break;
      const turns = 4.6;
      const angle = u * Math.PI * 2 * turns + spin;
      const r = Math.pow(u, 0.94) * maxRadius * 0.96;
      const px = cx + Math.sin(angle) * r;
      const py = topY + u * treeH + Math.cos(angle) * r * 0.14;
      leadX = px;
      leadY = py;
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    const ribGrad = ctx.createLinearGradient(cx, topY, cx, baseY);
    ribGrad.addColorStop(0, `rgba(255, 255, 255, ${(glowWake * 0.42).toFixed(3)})`);
    ribGrad.addColorStop(0.5, `rgba(${ar}, ${ag}, ${ab}, ${(glowWake * 0.28).toFixed(3)})`);
    ribGrad.addColorStop(1, `rgba(${sr}, ${sg}, ${sb}, ${(glowWake * 0.16).toFixed(3)})`);
    ctx.strokeStyle = ribGrad;
    ctx.lineWidth = 1.35 * scaleFactor;
    ctx.stroke();
    ctx.restore();

    // Bright leading stardust head gliding down the branches while the wish is cascading
    if (treeCascade > 0.04 && treeCascade < 0.96) {
      const headAlpha = Math.sin(treeCascade * Math.PI);
      drawFacetedCrystal(
        ctx,
        leadX,
        leadY,
        3.6 * scaleFactor,
        palette.secondary,
        headAlpha * 0.95,
        true
      );
    }
  }

  // Individual 3D spruce particles ignite one by one from star apex (u=0) to base (u=1) with an organic flare bloom
  for (let i = 0; i < spiralCount; i++) {
    const u = (i + 0.5) / spiralCount;
    const microJitter = hash(i * 19.3) * 0.08;
    const startThreshold = u * 0.68 + microJitter;
    const wake = smoothstep(startThreshold, startThreshold + 0.22, treeCascade);
    if (wake <= 0.01) continue;

    // Brief organic ignition bloom as the wave reaches this exact particle
    const ignitionFlare =
      Math.sin(wake * Math.PI) * (1 - smoothstep(0.92, 1.0, treeCascade));

    const arm = i % 2;
    const turns = arm === 0 ? 4.6 : 3.8;
    const jitter = (hash(i * 11.7) - 0.5) * 0.42;
    const angle = u * Math.PI * 2 * turns + arm * Math.PI + spin + jitter;
    const radiusJitter = 0.84 + hash(i * 7.3) * 0.26;
    const coneR = Math.pow(u, 0.94) * maxRadius * radiusJitter * (0.85 + 0.15 * wake);

    const zDepth = Math.cos(angle);
    const depthFactor = 0.45 + 0.55 * ((zDepth + 1) * 0.5);
    const px = cx + Math.sin(angle) * coneR;
    const py = topY + u * treeH + zDepth * coneR * 0.14 - (1 - wake) * 8 * scaleFactor;

    const isOrnament = i % 11 === 0 && zDepth > 0.15;
    const twinkle = 0.62 + 0.38 * Math.sin(timeSec * (1.2 + (i % 5) * 0.35) + i * 1.7);
    const baseSize = isOrnament
      ? (2.6 + hash(i * 5.3) * 1.1) * scaleFactor
      : (1.05 + hash(i * 9.1) * 1.45) * scaleFactor;

    const color =
      ignitionFlare > 0.45
        ? palette.secondary
        : isOrnament
        ? palette.secondary
        : palette.colors[(i + arm) % palette.colors.length];

    drawFacetedCrystal(
      ctx,
      px,
      py,
      baseSize * (0.72 + 0.42 * depthFactor) * (1 + ignitionFlare * 0.58),
      color,
      Math.min(1, wake * depthFactor * twinkle * (isOrnament ? 1 : 0.9) + ignitionFlare * 0.35),
      isOrnament || ignitionFlare > 0.52
    );
  }
}

function drawAuroraForestHorizon(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  scaleFactor: number,
  palette: CardGlowPaletteSpec,
  glowWake: number,
  timeSec: number
) {
  const [ar, ag, ab] = hexToRgb(palette.accent);
  const [sr, sg, sb] = hexToRgb(palette.secondary);
  const horizonY = height * 0.96;

  ctx.save();
  ctx.fillStyle = `rgba(${Math.round(ar * 0.12)}, ${Math.round(ag * 0.16)}, ${Math.round(ab * 0.22)}, ${(glowWake * 0.45).toFixed(3)})`;
  ctx.beginPath();
  ctx.moveTo(0, height);
  for (let i = 0; i <= 20; i++) {
    const u = i / 20;
    const y =
      height * 0.87 -
      Math.sin(u * Math.PI * 2.2 + 0.5) * height * 0.028 -
      Math.cos(u * Math.PI * 5.1) * height * 0.012;
    ctx.lineTo(u * width, y);
  }
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  const treePositions = [
    { x: 0.07, h: 0.24, w: 0.065, back: false },
    { x: 0.15, h: 0.31, w: 0.08, back: false },
    { x: 0.24, h: 0.19, w: 0.055, back: true },
    { x: 0.34, h: 0.14, w: 0.045, back: true },
    { x: 0.67, h: 0.15, w: 0.048, back: true },
    { x: 0.77, h: 0.22, w: 0.062, back: true },
    { x: 0.85, h: 0.32, w: 0.082, back: false },
    { x: 0.93, h: 0.23, w: 0.065, back: false },
  ];

  for (let idx = 0; idx < treePositions.length; idx++) {
    const tr = treePositions[idx];
    const tx = tr.x * width;
    const th = tr.h * height;
    const tw = tr.w * width;
    const topY = horizonY - th;

    ctx.fillStyle = tr.back
      ? `rgba(8, 15, 22, ${(glowWake * 0.72).toFixed(3)})`
      : `rgba(4, 7, 12, ${(glowWake * 0.92).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(tx, topY);
    for (let tier = 1; tier <= 4; tier++) {
      const f = tier / 4;
      const y = topY + f * th;
      const half = f * tw;
      ctx.lineTo(tx + half, y);
      if (tier < 4) ctx.lineTo(tx + half * 0.46, y - th * 0.04);
    }
    ctx.lineTo(tx - tw, horizonY);
    for (let tier = 3; tier >= 1; tier--) {
      const f = tier / 4;
      const y = topY + f * th;
      const half = f * tw;
      ctx.lineTo(tx - half * 0.46, y - th * 0.04);
      ctx.lineTo(tx - half, y);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(glowWake * (tr.back ? 0.18 : 0.36)).toFixed(3)})`;
    ctx.lineWidth = 1.1 * scaleFactor;
    ctx.stroke();

    if (!tr.back) {
      drawFacetedCrystal(
        ctx,
        tx,
        topY,
        2.1 * scaleFactor,
        idx % 2 === 0 ? palette.accent : palette.secondary,
        glowWake * (0.7 + 0.3 * Math.sin(timeSec * 1.8 + idx)),
        true
      );
    }
  }

  const hGrad = ctx.createLinearGradient(0, horizonY, width, horizonY);
  hGrad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0)`);
  hGrad.addColorStop(0.5, `rgba(${sr}, ${sg}, ${sb}, ${(glowWake * 0.28).toFixed(3)})`);
  hGrad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
  ctx.strokeStyle = hGrad;
  ctx.lineWidth = 1.5 * scaleFactor;
  ctx.beginPath();
  ctx.moveTo(width * 0.08, horizonY);
  ctx.lineTo(width * 0.92, horizonY);
  ctx.stroke();
  ctx.restore();
}

function drawCrystalSnowglobe(
  ctx: CanvasRenderingContext2D,
  cx: number,
  starY: number,
  minDim: number,
  scaleFactor: number,
  palette: CardGlowPaletteSpec,
  glowWake: number,
  treeCascade: number,
  timeSec: number,
  isWide: boolean
) {
  const orbR = minDim * (isWide ? 0.32 : 0.215);
  const cy = starY + orbR * 0.62;
  const [ar, ag, ab] = hexToRgb(palette.accent);
  const [sr, sg, sb] = hexToRgb(palette.secondary);

  ctx.save();

  const outerHalo = ctx.createRadialGradient(cx, cy, orbR * 0.72, cx, cy, orbR * 1.48);
  outerHalo.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, ${(glowWake * 0.18).toFixed(3)})`);
  outerHalo.addColorStop(0.55, `rgba(${sr}, ${sg}, ${sb}, ${(glowWake * 0.06).toFixed(3)})`);
  outerHalo.addColorStop(1, 'rgba(5, 5, 8, 0)');
  ctx.fillStyle = outerHalo;
  ctx.beginPath();
  ctx.arc(cx, cy, orbR * 1.48, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
  ctx.clip();

  const innerGrad = ctx.createRadialGradient(
    cx - orbR * 0.25,
    cy - orbR * 0.3,
    orbR * 0.05,
    cx,
    cy,
    orbR
  );
  innerGrad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, ${(glowWake * 0.14).toFixed(3)})`);
  innerGrad.addColorStop(0.75, `rgba(6, 12, 20, ${(glowWake * 0.55).toFixed(3)})`);
  innerGrad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, ${(glowWake * 0.22).toFixed(3)})`);
  ctx.fillStyle = innerGrad;
  ctx.fillRect(cx - orbR, cy - orbR, orbR * 2, orbR * 2);

  drawFairyTaleSpruceBody(ctx, {
    cx,
    topY: starY + 22 * scaleFactor,
    baseY: cy + orbR * 0.68,
    maxRadius: orbR * 0.55,
    scaleFactor: scaleFactor * 0.85,
    palette,
    glowWake,
    treeCascade,
    timeSec,
    compact: true,
  });

  for (let i = 0; i < 42; i++) {
    const snowWake = smoothstep((i / 42) * 0.55, 0.35 + (i / 42) * 0.55, treeCascade);
    if (snowWake <= 0.01) continue;
    const ang = hash(i * 9.3) * Math.PI * 2 + timeSec * (0.28 + hash(i * 4.1) * 0.35);
    const rad = (0.18 + hash(i * 15.7) * 0.78) * orbR;
    const sx = cx + Math.cos(ang) * rad;
    const sy = cy + Math.sin(ang * 0.7 + i) * rad * 0.85;
    drawFacetedCrystal(
      ctx,
      sx,
      sy,
      (0.9 + hash(i * 3.1) * 1.1) * scaleFactor,
      palette.colors[i % palette.colors.length],
      snowWake * 0.78
    );
  }
  ctx.restore();

  const rimWake = smoothstep(0.18, 0.72, treeCascade);
  ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(rimWake * 0.42).toFixed(3)})`;
  ctx.lineWidth = 1.6 * scaleFactor;
  ctx.beginPath();
  ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = `rgba(255, 255, 255, ${(rimWake * 0.52).toFixed(3)})`;
  ctx.lineWidth = 2.4 * scaleFactor;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, orbR * 0.91, -Math.PI * 0.78, -Math.PI * 0.44);
  ctx.stroke();

  const pedY = cy + orbR + 10 * scaleFactor;
  const pedGrad = ctx.createLinearGradient(cx - orbR * 0.55, pedY, cx + orbR * 0.55, pedY);
  pedGrad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0)`);
  pedGrad.addColorStop(0.5, `rgba(${sr}, ${sg}, ${sb}, ${(rimWake * 0.55).toFixed(3)})`);
  pedGrad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
  ctx.strokeStyle = pedGrad;
  ctx.lineWidth = 1.5 * scaleFactor;
  ctx.beginPath();
  ctx.moveTo(cx - orbR * 0.55, pedY);
  ctx.lineTo(cx + orbR * 0.55, pedY);
  ctx.stroke();

  ctx.restore();
}

function drawHexPortal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  minDim: number,
  scaleFactor: number,
  palette: CardGlowPaletteSpec,
  glowWake: number,
  treeCascade: number,
  timeSec: number,
  isWide: boolean
) {
  const [ar, ag, ab] = hexToRgb(palette.accent);
  const [sr, sg, sb] = hexToRgb(palette.secondary);

  ctx.save();
  const ringCount = 6;
  for (let idx = 0; idx < ringCount; idx++) {
    const t = idx / (ringCount - 1);
    const ringWake = smoothstep(t * 0.62, t * 0.62 + 0.3, treeCascade);
    if (ringWake <= 0.01) continue;

    const pulse = 1 + 0.035 * Math.sin(timeSec * 0.9 - idx * 0.7);
    const rad = minDim * (isWide ? 0.1 + t * 0.34 : 0.09 + t * 0.28) * pulse * (0.88 + 0.12 * ringWake);
    const rot = -Math.PI / 2 + Math.sin(timeSec * 0.22 + idx * 0.35) * 0.09 * (idx % 2 === 0 ? 1 : -1);

    ctx.beginPath();
    for (let v = 0; v < 6; v++) {
      const ang = (Math.PI / 3) * v + rot;
      const vx = cx + Math.cos(ang) * rad;
      const vy = cy + Math.sin(ang) * rad;
      if (v === 0) ctx.moveTo(vx, vy);
      else ctx.lineTo(vx, vy);
    }
    ctx.closePath();

    const op = ringWake * glowWake * (0.28 - t * 0.18);
    ctx.strokeStyle =
      idx % 2 === 0
        ? `rgba(${ar}, ${ag}, ${ab}, ${op.toFixed(3)})`
        : `rgba(${sr}, ${sg}, ${sb}, ${op.toFixed(3)})`;
    ctx.lineWidth = (1.6 - t * 0.6) * scaleFactor;
    ctx.stroke();

    for (let v = 0; v < 6; v++) {
      const ang = (Math.PI / 3) * v + rot;
      const vx = cx + Math.cos(ang) * rad;
      const vy = cy + Math.sin(ang) * rad;
      const twinkle = 0.6 + 0.4 * Math.sin(timeSec * 1.5 + v * 1.1 + idx);
      drawFacetedCrystal(
        ctx,
        vx,
        vy,
        (2.3 - t * 0.85) * scaleFactor,
        palette.colors[(v + idx) % palette.colors.length],
        ringWake * twinkle * (0.9 - t * 0.3),
        idx < 2 && v % 2 === 0
      );
    }
  }
  ctx.restore();
}

function drawShootingStars(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  scaleFactor: number,
  palette: CardGlowPaletteSpec,
  glowWake: number,
  timeSec: number,
  customMeteors: InteractiveMeteor[]
) {
  if (glowWake <= 0.05) return;

  const drawSingleMeteor = (
    x0: number,
    y0: number,
    dx: number,
    dy: number,
    u: number,
    color: string,
    strength = 1
  ) => {
    if (u <= 0 || u >= 1) return;
    const headX = (x0 + dx * u) * width;
    const headY = (y0 + dy * u) * height;
    const tailLen = 0.14 * Math.sin(u * Math.PI);
    const tailX = (x0 + dx * Math.max(0, u - tailLen)) * width;
    const tailY = (y0 + dy * Math.max(0, u - tailLen)) * height;
    const fade = Math.sin(u * Math.PI) * glowWake * strength;
    const [r, g, b] = hexToRgb(color);

    ctx.save();
    const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
    grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, ${(fade * 0.55).toFixed(3)})`);
    grad.addColorStop(1, `rgba(255, 255, 255, ${(fade * 0.95).toFixed(3)})`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.1 * scaleFactor;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(headX, headY);
    ctx.stroke();

    drawFacetedCrystal(ctx, headX, headY, 2.7 * scaleFactor, color, fade, true);
    ctx.restore();
  };

  const cycles = [
    { period: 6.4, offset: 0.9, x0: 0.14, y0: 0.11, dx: 0.36, dy: 0.15, colorIdx: 1 },
    { period: 8.8, offset: 4.1, x0: 0.86, y0: 0.14, dx: -0.34, dy: 0.17, colorIdx: 0 },
  ];
  for (const c of cycles) {
    const local = ((timeSec + c.offset) % c.period) / 1.35;
    if (local >= 0 && local <= 1) {
      drawSingleMeteor(
        c.x0,
        c.y0,
        c.dx,
        c.dy,
        local,
        palette.colors[c.colorIdx % palette.colors.length],
        0.92
      );
    }
  }

  for (const m of customMeteors) {
    const u = (timeSec - m.bornAt) / m.duration;
    if (u >= 0 && u <= 1) {
      drawSingleMeteor(
        m.x0,
        m.y0,
        m.dx,
        m.dy,
        u,
        palette.colors[m.colorIdx % palette.colors.length],
        1.0
      );
    }
  }
}

/**
 * Evaluates smooth rolling Nordic snowdrift hill heights for the Crystal Spruce scene.
 */
function sampleSnowdriftRidgeY(
  u: number,
  layer: 0 | 1 | 2,
  height: number,
  isWide: boolean
): number {
  const baseFrac = isWide
    ? layer === 0
      ? 0.835
      : layer === 1
      ? 0.875
      : 0.915
    : layer === 0
    ? 0.865
    : layer === 1
    ? 0.905
    : 0.94;
  const amp = height * (isWide ? 0.042 : 0.028);
  if (layer === 0) {
    return (
      height * baseFrac -
      Math.sin(u * Math.PI * 2.1 + 0.45) * amp * 0.95 -
      Math.cos(u * Math.PI * 3.8 - 0.8) * amp * 0.48
    );
  }
  if (layer === 1) {
    return (
      height * baseFrac -
      Math.sin(u * Math.PI * 2.6 - 0.7) * amp * 0.82 +
      Math.cos(u * Math.PI * 4.5 + 0.4) * amp * 0.36
    );
  }
  return (
    height * baseFrac -
    Math.sin(u * Math.PI * 3.1 + 1.2) * amp * 0.72 -
    Math.cos(u * Math.PI * 1.7 - 0.4) * amp * 0.45
  );
}

/**
 * Million Glow Signature "Kristallkuusk" Scene:
 * - Daylight: Warm alabaster winter sky with diagonal golden sunbeams, rolling sunlit crystal snowdrifts,
 *   and a dense sculptural frosted snow-crystal pine crowned by the Million Glow Open-Hex star.
 * - Night: Deep Nordic midnight sky with silky cyan aurora ribbons, luminous photoluminescent cyan &
 *   champagne-gold snowdrifts, and a cascading star-to-roots sparkling crystal pine awakening on wish.
 */
function drawCrystalSpruceScene(
  ctx: CanvasRenderingContext2D,
  params: {
    width: number;
    height: number;
    minDim: number;
    scaleFactor: number;
    isWide: boolean;
    isTall: boolean;
    starX: number;
    starY: number;
    effectiveDarkness: number;
    glowWake: number;
    treeCascade: number;
    skyCascade: number;
    timeSec: number;
    palette: CardGlowPaletteSpec;
  }
) {
  const {
    width,
    height,
    minDim,
    scaleFactor,
    isWide,
    isTall,
    starX,
    starY,
    effectiveDarkness,
    glowWake,
    treeCascade,
    skyCascade,
    timeSec,
    palette,
  } = params;

  const dayAlpha = 1 - effectiveDarkness;
  const [ar, ag, ab] = hexToRgb(palette.accent);
  const [sr, sg, sb] = hexToRgb(palette.secondary);
  const [tr, tg, tb] = hexToRgb(palette.auroraTint);

  // 1. Atmospheric Nordic Sky Gradient (Warm Sunlit Alabaster Mist -> Deep Twilight Teal-Obsidian)
  const skyTop = mixHex('#C7BEB2', '#020B12', effectiveDarkness);
  const skyMid = mixHex('#E7E0D6', '#041A24', effectiveDarkness);
  const skyBot = mixHex('#D7D0C5', '#01070C', effectiveDarkness);
  const skyGrad = ctx.createLinearGradient(0, 0, width * 0.6, height);
  skyGrad.addColorStop(0, skyTop);
  skyGrad.addColorStop(0.54, skyMid);
  skyGrad.addColorStop(1, skyBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Daylight Diagonal Sunbeams & Warm Golden Horizon Bloom
  if (dayAlpha > 0.01) {
    ctx.save();
    // Soft luminous mist around the tree & right editorial space
    const mist = ctx.createRadialGradient(
      width * (isWide ? 0.56 : 0.5),
      height * (isWide ? 0.42 : 0.34),
      minDim * 0.06,
      width * (isWide ? 0.52 : 0.5),
      height * 0.48,
      minDim * 0.98
    );
    mist.addColorStop(0, `rgba(255, 250, 242, ${(dayAlpha * 0.58).toFixed(3)})`);
    mist.addColorStop(0.6, `rgba(246, 238, 224, ${(dayAlpha * 0.22).toFixed(3)})`);
    mist.addColorStop(1, 'rgba(200, 190, 176, 0)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, 0, width, height);

    // 3 gentle diagonal winter sunbeams sweeping from upper-left across the frosted pine
    const beams = [
      { x0: -width * 0.08, y0: height * 0.04, x1: width * 0.48, y1: height * 0.78, w: minDim * 0.19, op: 0.28 },
      { x0: width * 0.06, y0: -height * 0.06, x1: width * 0.56, y1: height * 0.62, w: minDim * 0.14, op: 0.22 },
      { x0: -width * 0.04, y0: height * 0.24, x1: width * 0.42, y1: height * 0.88, w: minDim * 0.12, op: 0.18 },
    ];
    for (let i = 0; i < beams.length; i++) {
      const bm = beams[i];
      const sway = Math.sin(timeSec * 0.35 + i * 1.6) * 10 * scaleFactor;
      const bg = ctx.createLinearGradient(bm.x0, bm.y0, bm.x1, bm.y1);
      bg.addColorStop(0, `rgba(255, 245, 222, ${(dayAlpha * bm.op).toFixed(3)})`);
      bg.addColorStop(0.55, `rgba(255, 248, 232, ${(dayAlpha * bm.op * 0.55).toFixed(3)})`);
      bg.addColorStop(1, 'rgba(255, 248, 232, 0)');
      ctx.strokeStyle = bg;
      ctx.lineWidth = bm.w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bm.x0, bm.y0 + sway);
      ctx.lineTo(bm.x1, bm.y1 + sway * 0.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 3. Night Silky Cyan Aurora Ribbons & Deep Starfield
  if (skyCascade > 0.01) {
    ctx.save();
    // Subtle deep cyan glow behind the tree
    const nightBackGlow = ctx.createRadialGradient(
      starX,
      isWide ? height * 0.48 : height * 0.32,
      minDim * 0.04,
      starX,
      isWide ? height * 0.48 : height * 0.32,
      minDim * 0.82
    );
    nightBackGlow.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, ${(skyCascade * 0.22).toFixed(3)})`);
    nightBackGlow.addColorStop(0.45, `rgba(${tr}, ${tg}, ${tb}, ${(skyCascade * 0.09).toFixed(3)})`);
    nightBackGlow.addColorStop(1, 'rgba(2, 11, 18, 0)');
    ctx.fillStyle = nightBackGlow;
    ctx.fillRect(0, 0, width, height);

    // Sweeping translucent silk aurora ribbons arching behind the crystal spruce toward the upper-right sky
    ctx.globalCompositeOperation = 'screen';
    const silkBands = [
      { yBase: isWide ? 0.24 : 0.19, slope: -0.14, amp: 0.048, freq: 1.5, speed: 0.24, h: 0.21, rgb: [ar, ag, ab], op: 0.28 },
      { yBase: isWide ? 0.34 : 0.26, slope: -0.18, amp: 0.042, freq: 1.9, speed: -0.19, h: 0.18, rgb: [tr, tg, tb], op: 0.22 },
      { yBase: isWide ? 0.18 : 0.14, slope: -0.09, amp: 0.032, freq: 1.2, speed: 0.16, h: 0.15, rgb: [160, 248, 255], op: 0.16 },
    ];
    for (let b = 0; b < silkBands.length; b++) {
      const sbnd = silkBands[b];
      const [cr, cg, cb] = sbnd.rgb;
      const steps = 32;
      const bandH = height * sbnd.h;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = u * width;
        const wave =
          Math.sin(u * Math.PI * sbnd.freq + timeSec * sbnd.speed + b * 1.5) * height * sbnd.amp +
          Math.cos(u * Math.PI * 2.9 - timeSec * 0.15 + b) * height * 0.015;
        const y = height * (sbnd.yBase + u * sbnd.slope) + wave;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let i = steps; i >= 0; i--) {
        const u = i / steps;
        const x = u * width;
        const wave =
          Math.sin(u * Math.PI * sbnd.freq + timeSec * sbnd.speed + b * 1.5) * height * sbnd.amp +
          Math.cos(u * Math.PI * 2.9 - timeSec * 0.15 + b) * height * 0.015;
        const arch = 0.38 + 0.62 * Math.sin(u * Math.PI);
        const y = height * (sbnd.yBase + u * sbnd.slope) + wave - bandH * arch;
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      const agd = ctx.createLinearGradient(0, height * 0.02, 0, height * 0.44);
      agd.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, 0)`);
      agd.addColorStop(0.45, `rgba(${cr}, ${cg}, ${cb}, ${(skyCascade * sbnd.op * 0.65).toFixed(3)})`);
      agd.addColorStop(0.8, `rgba(${cr}, ${cg}, ${cb}, ${(skyCascade * sbnd.op).toFixed(3)})`);
      agd.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
      ctx.fillStyle = agd;
      ctx.fill();
    }
    ctx.restore();

    // Fine deep midnight stars awakening radially outward from the star
    for (let i = 0; i < AMBIENT_CRYSTALS.length; i++) {
      const g = AMBIENT_CRYSTALS[i];
      if (g.y > 0.86) continue;
      const dist = Math.min(1, Math.hypot(g.x - starX / width, g.y - starY / height) / 1.15);
      const wake = smoothstep(dist * 0.56, dist * 0.56 + 0.32, skyCascade);
      if (wake <= 0.01) continue;
      const twinkle = 0.52 + 0.48 * Math.sin(timeSec * g.speed + g.phase);
      const quietX = isWide ? 0.7 : 0.5;
      const quietY = isWide ? 0.5 : 0.68;
      const quietDist = Math.hypot(g.x - quietX, g.y - quietY);
      const quiet = quietDist < 0.24 ? 0.35 : 0.92;
      drawFacetedCrystal(
        ctx,
        g.x * width,
        g.y * height,
        g.size * scaleFactor * 0.85,
        i % 3 === 0 ? palette.secondary : palette.accent,
        wake * g.brightness * twinkle * quiet,
        i % 37 === 0 && g.y < 0.45
      );
    }
  }

  // 4. Rolling Nordic Snowdrifts — Back & Mid Layers (behind the hero crystal spruce)
  const drawSnowdriftLayer = (layer: 0 | 1 | 2) => {
    const steps = 40;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const y = sampleSnowdriftRidgeY(u, layer, height, isWide);
      ctx.lineTo(u * width, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();

    const minRidgeY = height * (isWide ? 0.78 : 0.82);
    const hillGrad = ctx.createLinearGradient(0, minRidgeY, 0, height);
    if (layer === 0) {
      hillGrad.addColorStop(0, mixHex('#F7F3EC', '#07222F', effectiveDarkness));
      hillGrad.addColorStop(0.42, mixHex('#DDD6CB', '#03121B', effectiveDarkness));
      hillGrad.addColorStop(1, mixHex('#BFB7AB', '#01070C', effectiveDarkness));
    } else if (layer === 1) {
      hillGrad.addColorStop(0, mixHex('#FFFDF9', '#092B3A', effectiveDarkness));
      hillGrad.addColorStop(0.38, mixHex('#E4DDD2', '#041621', effectiveDarkness));
      hillGrad.addColorStop(1, mixHex('#C6BEB2', '#01080E', effectiveDarkness));
    } else {
      hillGrad.addColorStop(0, mixHex('#FFFFFF', '#0B3344', effectiveDarkness));
      hillGrad.addColorStop(0.35, mixHex('#E9E2D8', '#051A26', effectiveDarkness));
      hillGrad.addColorStop(1, mixHex('#CFC7BB', '#020A10', effectiveDarkness));
    }
    ctx.fillStyle = hillGrad;
    ctx.fill();

    // Sunlit warm-white / photoluminescent cyan ridge crest highlight
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const y = sampleSnowdriftRidgeY(u, layer, height, isWide);
      if (i === 0) ctx.moveTo(u * width, y);
      else ctx.lineTo(u * width, y);
    }
    const ridgeNightGlow = smoothstep(0.45, 0.96, treeCascade) * glowWake;
    if (dayAlpha > 0.02) {
      ctx.strokeStyle = `rgba(255, 252, 244, ${(dayAlpha * (layer === 2 ? 0.92 : 0.65)).toFixed(3)})`;
      ctx.lineWidth = (layer === 2 ? 3.2 : 2.0) * scaleFactor;
      ctx.stroke();
    }
    if (ridgeNightGlow > 0.02) {
      ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(ridgeNightGlow * (layer === 2 ? 0.5 : 0.28)).toFixed(3)})`;
      ctx.lineWidth = (layer === 2 ? 2.8 : 1.7) * scaleFactor;
      ctx.stroke();
    }
    ctx.restore();
  };

  drawSnowdriftLayer(0);
  drawSnowdriftLayer(1);

  // 5. HERO CRYSTAL SNOW PINE TREE (anchored directly to the Million Glow Open-Hex Star)
  const treeTopY = starY + 19 * scaleFactor;
  const treeBaseY = isWide
    ? height * 0.895
    : height * (isTall ? 0.445 : 0.462);
  const treeH = treeBaseY - treeTopY;
  const maxRadius = minDim * (isWide ? 0.335 : 0.235);

  // Soft base reflection glow on the snow directly beneath the spruce
  const snowBaseWake = smoothstep(0.58, 1.0, treeCascade) * glowWake;
  if (dayAlpha > 0.02) {
    ctx.save();
    const dayShadow = ctx.createRadialGradient(
      starX,
      treeBaseY + 6 * scaleFactor,
      maxRadius * 0.12,
      starX,
      treeBaseY + 6 * scaleFactor,
      maxRadius * 1.15
    );
    dayShadow.addColorStop(0, `rgba(68, 60, 52, ${(dayAlpha * 0.22).toFixed(3)})`);
    dayShadow.addColorStop(0.55, `rgba(92, 82, 70, ${(dayAlpha * 0.08).toFixed(3)})`);
    dayShadow.addColorStop(1, 'rgba(92, 82, 70, 0)');
    ctx.fillStyle = dayShadow;
    ctx.beginPath();
    ctx.ellipse(starX, treeBaseY + 5 * scaleFactor, maxRadius * 1.12, maxRadius * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Warm sunlit halo radiating around the crystal spruce
    const dayAura = ctx.createRadialGradient(
      starX,
      treeTopY + treeH * 0.45,
      maxRadius * 0.06,
      starX,
      treeTopY + treeH * 0.45,
      maxRadius * 1.4
    );
    dayAura.addColorStop(0, `rgba(255, 248, 228, ${(dayAlpha * 0.56).toFixed(3)})`);
    dayAura.addColorStop(0.5, `rgba(255, 240, 210, ${(dayAlpha * 0.2).toFixed(3)})`);
    dayAura.addColorStop(1, 'rgba(255, 240, 210, 0)');
    ctx.fillStyle = dayAura;
    ctx.beginPath();
    ctx.arc(starX, treeTopY + treeH * 0.45, maxRadius * 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (snowBaseWake > 0.01) {
    ctx.save();
    const baseAura = ctx.createRadialGradient(
      starX,
      treeBaseY,
      maxRadius * 0.06,
      starX,
      treeBaseY,
      maxRadius * 1.5
    );
    baseAura.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, ${(snowBaseWake * 0.34).toFixed(3)})`);
    baseAura.addColorStop(0.45, `rgba(${sr}, ${sg}, ${sb}, ${(snowBaseWake * 0.14).toFixed(3)})`);
    baseAura.addColorStop(1, 'rgba(2, 11, 18, 0)');
    ctx.fillStyle = baseAura;
    ctx.beginPath();
    ctx.ellipse(starX, treeBaseY + 4 * scaleFactor, maxRadius * 1.5, maxRadius * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sculptural tiered conifer body (visible in both Day & Night so the silhouette has lush 3D volume!)
  ctx.save();
  for (let tier = 0; tier < CRYSTAL_SPRUCE_TIERS; tier++) {
    const t0 = tier === 0 ? 0 : (tier * 0.84) / CRYSTAL_SPRUCE_TIERS;
    const t1 = Math.min(1, (tier + 1.18) / (CRYSTAL_SPRUCE_TIERS + 0.18));
    const y0 = treeTopY + t0 * treeH;
    const y1 = treeTopY + t1 * treeH;
    const hw = Math.pow((tier + 1) / CRYSTAL_SPRUCE_TIERS, 0.96) * maxRadius;
    const droop = hw * 0.18;

    const buildBoughPath = () => {
      ctx.beginPath();
      ctx.moveTo(starX, y0);
      ctx.quadraticCurveTo(starX + hw * 0.48, y0 + (y1 - y0) * 0.56, starX + hw, y1 + droop * 0.32);
      ctx.quadraticCurveTo(starX + hw * 0.62, y1 + droop * 0.04, starX + hw * 0.35, y1 + droop * 0.42);
      ctx.quadraticCurveTo(starX, y1 - droop * 0.14, starX - hw * 0.35, y1 + droop * 0.42);
      ctx.quadraticCurveTo(starX - hw * 0.62, y1 + droop * 0.04, starX - hw, y1 + droop * 0.32);
      ctx.quadraticCurveTo(starX - hw * 0.48, y0 + (y1 - y0) * 0.56, starX, y0);
      ctx.closePath();
    };

    // Daylight sculptural frosted snow-spruce shading
    if (dayAlpha > 0.02) {
      buildBoughPath();
      const dayBoughGrad = ctx.createLinearGradient(starX - hw, y0, starX + hw * 0.8, y1 + droop);
      dayBoughGrad.addColorStop(0, `rgba(255, 253, 248, ${(dayAlpha * 0.88).toFixed(3)})`);
      dayBoughGrad.addColorStop(0.44, `rgba(232, 224, 212, ${(dayAlpha * 0.82).toFixed(3)})`);
      dayBoughGrad.addColorStop(0.76, `rgba(128, 122, 114, ${(dayAlpha * 0.58).toFixed(3)})`);
      dayBoughGrad.addColorStop(1, `rgba(74, 72, 70, ${(dayAlpha * 0.44).toFixed(3)})`);
      ctx.fillStyle = dayBoughGrad;
      ctx.fill();

      // Sunlit pearl-white upper bough crest edge
      ctx.strokeStyle = `rgba(255, 252, 244, ${(dayAlpha * 0.72).toFixed(3)})`;
      ctx.lineWidth = Math.max(0.8, 1.35 * scaleFactor);
      ctx.stroke();
    }

    // Night dark silhouette + organic cascading cyan/gold bough aura
    if (effectiveDarkness > 0.02) {
      buildBoughPath();
      const darkBoughGrad = ctx.createLinearGradient(starX, y0, starX, y1 + droop);
      darkBoughGrad.addColorStop(0, `rgba(7, 26, 36, ${(effectiveDarkness * 0.88).toFixed(3)})`);
      darkBoughGrad.addColorStop(1, `rgba(3, 12, 19, ${(effectiveDarkness * 0.94).toFixed(3)})`);
      ctx.fillStyle = darkBoughGrad;
      ctx.fill();

      const tierU = (tier + 0.5) / CRYSTAL_SPRUCE_TIERS;
      const tierWake = smoothstep(tierU * 0.64, tierU * 0.64 + 0.26, treeCascade);
      if (tierWake > 0.01) {
        const edgeGrad = ctx.createLinearGradient(starX - hw, y1, starX + hw, y1);
        edgeGrad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, ${(tierWake * 0.62).toFixed(3)})`);
        edgeGrad.addColorStop(0.32, `rgba(${sr}, ${sg}, ${sb}, ${(tierWake * 0.44).toFixed(3)})`);
        edgeGrad.addColorStop(0.5, `rgba(255, 248, 224, ${(tierWake * 0.52).toFixed(3)})`);
        edgeGrad.addColorStop(0.68, `rgba(${sr}, ${sg}, ${sb}, ${(tierWake * 0.44).toFixed(3)})`);
        edgeGrad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, ${(tierWake * 0.62).toFixed(3)})`);
        ctx.strokeStyle = edgeGrad;
        ctx.lineWidth = (1.35 + (1 - tierU) * 0.7) * scaleFactor;
        ctx.stroke();

        // Soft glowing bough mist pockets
        const pocketR = hw * 0.55;
        const pGrad = ctx.createRadialGradient(starX, y1 - (y1 - y0) * 0.15, 0, starX, y1, pocketR);
        pGrad.addColorStop(0, `rgba(${sr}, ${sg}, ${sb}, ${(tierWake * 0.16).toFixed(3)})`);
        pGrad.addColorStop(0.6, `rgba(${ar}, ${ag}, ${ab}, ${(tierWake * 0.12).toFixed(3)})`);
        pGrad.addColorStop(1, 'rgba(2, 11, 18, 0)');
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.ellipse(starX, y1, hw * 0.96, (y1 - y0) * 0.46, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();

  // Intense white-cyan light flare right at the exact junction where the Million Glow Star crowns the pine tip!
  const tipFlareAlpha = Math.max(dayAlpha * 0.62, glowWake * 0.92);
  if (tipFlareAlpha > 0.02) {
    ctx.save();
    const flareR = (isWide ? 44 : 34) * scaleFactor;
    const flare = ctx.createRadialGradient(starX, treeTopY, 0, starX, treeTopY, flareR);
    flare.addColorStop(0, `rgba(255, 255, 255, ${(tipFlareAlpha * 0.95).toFixed(3)})`);
    flare.addColorStop(
      0.34,
      effectiveDarkness > 0.4
        ? `rgba(${ar}, ${ag}, ${ab}, ${(tipFlareAlpha * 0.56).toFixed(3)})`
        : `rgba(255, 240, 198, ${(tipFlareAlpha * 0.6).toFixed(3)})`
    );
    flare.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = flare;
    ctx.beginPath();
    ctx.arc(starX, treeTopY, flareR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 780 Frosted Crystal Pine Grains: glistening pearlescent-white/gold in Day -> cascading Cyan & Champagne-Gold in Night!
  for (let i = 0; i < CRYSTAL_SPRUCE_GRAINS.length; i++) {
    const g = CRYSTAL_SPRUCE_GRAINS[i];
    const coneW = Math.pow(g.u, 0.96) * maxRadius;
    const px = starX + g.nx * coneW;
    const py = treeTopY + g.u * treeH + g.nyDip * treeH;
    const twinkle = 0.56 + 0.44 * Math.sin(timeSec * g.speed + g.phase);

    // Daylight sparkling frosted mineral crystals
    if (dayAlpha > 0.03) {
      const rDay = g.size * scaleFactor * (0.72 + 0.34 * twinkle);
      if (g.role === 1) {
        // Warm sunlit champagne gold glint
        ctx.fillStyle = `rgba(255, 232, 174, ${(dayAlpha * (0.48 + 0.45 * twinkle)).toFixed(3)})`;
      } else if (g.edge > 0.52 || g.role === 0) {
        // Crisp sunlit snow-crystal white
        ctx.fillStyle = `rgba(255, 254, 250, ${(dayAlpha * (0.58 + 0.4 * twinkle)).toFixed(3)})`;
      } else {
        // Subtle cool graphite-silver mineral micro-depth grain
        ctx.fillStyle = `rgba(96, 94, 90, ${(dayAlpha * (0.28 + 0.22 * twinkle)).toFixed(3)})`;
      }
      ctx.beginPath();
      ctx.arc(px, py, rDay, 0, Math.PI * 2);
      ctx.fill();

      if (g.isStar && twinkle > 0.68) {
        const sLen = rDay * 3.8;
        ctx.strokeStyle = `rgba(255, 250, 235, ${(dayAlpha * twinkle * 0.72).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.65, 0.85 * scaleFactor);
        ctx.beginPath();
        ctx.moveTo(px - sLen, py);
        ctx.lineTo(px + sLen, py);
        ctx.moveTo(px, py - sLen);
        ctx.lineTo(px, py + sLen);
        ctx.stroke();
      }
    }

    // Night organic star-to-roots cascading photoluminescent crystal awakening!
    if (treeCascade > 0.01) {
      const jitter = hash(i * 19.7) * 0.07;
      const startAt = g.u * 0.68 + jitter;
      const wake = smoothstep(startAt, startAt + 0.22, treeCascade);
      if (wake <= 0.01) continue;

      const ignitionFlare =
        Math.sin(wake * Math.PI) * (1 - smoothstep(0.92, 1.0, treeCascade));

      const color =
        ignitionFlare > 0.48
          ? '#FFF8DC'
          : g.role === 0
          ? palette.accent
          : g.role === 1
          ? palette.secondary
          : '#DDFDFF';

      const crystalR =
        g.size *
        scaleFactor *
        (g.role === 1 ? 0.94 : 0.86) *
        (1 + ignitionFlare * 0.55);

      const alpha = Math.min(
        1,
        wake * (0.55 + 0.45 * twinkle) * (g.role === 2 ? 0.78 : 0.98) + ignitionFlare * 0.36
      );

      // Fast luminous halo + crisp core (4-point star diffraction on highlight crystals)
      if (g.isStar || ignitionFlare > 0.54 || g.size > 2.35) {
        drawFacetedCrystal(ctx, px, py, crystalR, color, alpha, g.isStar || ignitionFlare > 0.56);
      } else {
        const [cr, cg, cb] = hexToRgb(color);
        const haloR = crystalR * 2.8;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, haloR);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.92).toFixed(3)})`);
        grad.addColorStop(0.42, `rgba(${cr}, ${cg}, ${cb}, ${(alpha * 0.58).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, haloR, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Floating luminous dust motes drifting softly outward from the crystal pine boughs
  for (let i = 0; i < TREE_HALO_DUST.length; i++) {
    const d = TREE_HALO_DUST[i];
    const coneW = Math.pow(d.u, 0.94) * maxRadius;
    const drift = Math.sin(timeSec * d.speed + d.phase) * 14 * scaleFactor;
    const lift = Math.cos(timeSec * d.speed * 0.7 + d.phase) * 8 * scaleFactor;
    const px = starX + d.side * coneW * d.spread + drift;
    const py = treeTopY + d.u * treeH + lift;
    const pulse = 0.45 + 0.55 * Math.sin(timeSec * (d.speed + 0.7) + d.phase);

    if (dayAlpha > 0.04) {
      ctx.fillStyle = d.isGold
        ? `rgba(255, 236, 186, ${(dayAlpha * pulse * 0.75).toFixed(3)})`
        : `rgba(255, 255, 255, ${(dayAlpha * pulse * 0.8).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, d.size * scaleFactor, 0, Math.PI * 2);
      ctx.fill();
    }
    const dustNightWake = smoothstep(d.u * 0.65, d.u * 0.65 + 0.25, treeCascade);
    if (dustNightWake > 0.02) {
      drawFacetedCrystal(
        ctx,
        px,
        py,
        d.size * scaleFactor * 0.95,
        d.isGold ? palette.secondary : palette.accent,
        dustNightWake * pulse * 0.85,
        false
      );
    }
  }

  // Signature Million Glow 60° Rhombus Crystal Ornaments nestled gracefully across the spruce boughs
  const brandOrnaments = [
    { u: 0.2, nx: -0.42, s: 7.2, gold: false },
    { u: 0.27, nx: 0.48, s: 7.8, gold: true },
    { u: 0.36, nx: -0.62, s: 8.4, gold: true },
    { u: 0.44, nx: 0.24, s: 7.6, gold: false },
    { u: 0.51, nx: 0.72, s: 9.0, gold: false },
    { u: 0.58, nx: -0.34, s: 8.6, gold: true },
    { u: 0.66, nx: -0.78, s: 9.4, gold: false },
    { u: 0.72, nx: 0.46, s: 9.2, gold: true },
    { u: 0.79, nx: -0.14, s: 8.8, gold: false },
    { u: 0.84, nx: 0.82, s: 9.8, gold: false },
    { u: 0.88, nx: -0.64, s: 9.6, gold: true },
  ];
  for (let i = 0; i < brandOrnaments.length; i++) {
    const o = brandOrnaments[i];
    const coneW = Math.pow(o.u, 0.96) * maxRadius;
    const ox = starX + o.nx * coneW;
    const oy = treeTopY + o.u * treeH + Math.pow(Math.abs(o.nx), 1.3) * 0.038 * treeH;
    const ornWake = smoothstep(o.u * 0.66, o.u * 0.66 + 0.24, treeCascade);
    const pulse = 0.84 + 0.16 * Math.sin(timeSec * 1.4 + i * 1.9);
    drawBrand60RhombusOrnament(
      ctx,
      ox,
      oy,
      o.s * scaleFactor * (isWide ? 1.05 : 0.86),
      o.gold ? palette.secondary : palette.accent,
      dayAlpha * 0.9,
      ornWake * pulse
    );
  }

  // 3 Airy 60° Open-Hex Snowflakes drifting gently in the upper Nordic winter air
  const brandFlakes = [
    { x: isWide ? 0.11 : 0.16, y: isWide ? 0.22 : 0.14, r: 16, spd: 0.12, gold: false },
    { x: isWide ? 0.44 : 0.84, y: isWide ? 0.19 : 0.16, r: 13, spd: -0.1, gold: true },
    { x: isWide ? 0.15 : 0.2, y: isWide ? 0.62 : 0.34, r: 11, spd: 0.08, gold: false },
  ];
  for (let i = 0; i < brandFlakes.length; i++) {
    const fl = brandFlakes[i];
    const fx = fl.x * width + Math.sin(timeSec * 0.4 + i * 2.1) * 8 * scaleFactor;
    const fy = fl.y * height + Math.cos(timeSec * 0.32 + i * 1.7) * 6 * scaleFactor;
    const rot = timeSec * fl.spd + i * 0.7;
    if (dayAlpha > 0.05) {
      drawBrand60Snowflake(ctx, fx, fy, fl.r * scaleFactor, rot, '#FFFFFF', dayAlpha * 0.42);
    }
    if (skyCascade > 0.05) {
      drawBrand60Snowflake(
        ctx,
        fx,
        fy,
        fl.r * scaleFactor,
        rot,
        fl.gold ? palette.secondary : palette.accent,
        skyCascade * 0.34
      );
    }
  }

  // 6. Foreground Snowdrift Layer (wrapping softly over the very bottom of the spruce base!)
  drawSnowdriftLayer(2);

  // 7. Sparkling Snowdrift Micro-Crystals (Sunlit ice crystals in Day -> Photoluminescent Cyan & Gold in Night)
  const driftNightWake = smoothstep(0.52, 0.96, treeCascade);
  for (let i = 0; i < SNOWDRIFT_SPARKLES.length; i++) {
    const sp = SNOWDRIFT_SPARKLES[i];
    const ridgeY = sampleSnowdriftRidgeY(sp.x, sp.layer, height, isWide);
    const py = ridgeY + sp.depth * (height - ridgeY) * 0.92;
    const px = sp.x * width;
    const tw = 0.42 + 0.58 * Math.sin(timeSec * sp.speed + sp.phase);

    if (dayAlpha > 0.04) {
      ctx.fillStyle =
        sp.role === 1
          ? `rgba(255, 238, 194, ${(dayAlpha * tw * 0.8).toFixed(3)})`
          : `rgba(255, 255, 255, ${(dayAlpha * tw * 0.92).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, sp.size * scaleFactor * 0.88, 0, Math.PI * 2);
      ctx.fill();
    }

    if (driftNightWake > 0.02) {
      // Spread illumination outward from the spruce base across the snowhills
      const distFromBase = Math.abs(sp.x - starX / width);
      const localWake = smoothstep(distFromBase * 0.52, distFromBase * 0.52 + 0.38, driftNightWake);
      if (localWake <= 0.01) continue;
      const color = sp.role === 0 ? palette.accent : palette.secondary;
      const [cr, cg, cb] = hexToRgb(color);
      const r = sp.size * scaleFactor * (sp.layer === 2 ? 1.05 : 0.8);
      const haloR = r * 2.6;
      const g = ctx.createRadialGradient(px, py, 0, px, py, haloR);
      g.addColorStop(0, `rgba(255, 255, 255, ${(localWake * tw * 0.9).toFixed(3)})`);
      g.addColorStop(0.45, `rgba(${cr}, ${cg}, ${cb}, ${(localWake * tw * 0.58).toFixed(3)})`);
      g.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, haloR, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export interface RenderCardFrameOptions {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  darkness: number;
  reveal: number;
  /** Optional 0..1 organic wish timeline driving star -> tree -> sky -> greeting cascade */
  wishProgress?: number;
  timeSec: number;
  buttonPress?: number;
  palette: CardGlowPaletteSpec;
  motif: CardMotifId;
  logoLockup?: CardLogoLockupId;
  copy: CardCopyConfig;
  renderTypography: boolean;
  hideCornerToggle?: boolean;
  interactiveSparks?: InteractiveSpark[];
  interactiveMeteors?: InteractiveMeteor[];
}

export function drawGreetingCardFrame({
  ctx,
  width,
  height,
  darkness,
  reveal,
  wishProgress,
  timeSec,
  buttonPress = 0,
  palette,
  motif,
  logoLockup = 'horizontal',
  copy,
  renderTypography,
  hideCornerToggle = false,
  interactiveSparks = [],
  interactiveMeteors = [],
}: RenderCardFrameOptions) {
  const minDim = Math.min(width, height);
  const scaleFactor = minDim / 1080;
  const isWide = width > height * 1.25;
  const isTall = height > width * 1.45;

  const starAnchor = getTreeStarAnchorNorm(motif, isWide, isTall);
  const starX = starAnchor.x * width;
  const starY = starAnchor.y * height;

  const isCrystalSpruce = motif === 'crystal-spruce';

  // Derive smooth organic stages from wishProgress (Shooting Star -> Nightfall -> Glowing Tree -> Greeting)
  const effectiveWish = wishProgress !== undefined ? wishProgress : darkness;
  const effectiveDarkness =
    wishProgress !== undefined ? smoothstep(0.18, 0.56, wishProgress) : darkness;

  // Magical Wish Awakening Engine:
  // 0.00-0.36 Shooting Star arcs across the sky -> 0.18-0.56 Night descends -> 0.30-0.84 Tree glows -> 0.62-1.00 Greeting unfolds
  const glowWake =
    wishProgress !== undefined
      ? smoothstep(0.22, 0.68, effectiveWish)
      : smoothstep(0.14, 0.96, effectiveDarkness);
  const treeCascade =
    wishProgress !== undefined
      ? smoothstep(0.3, 0.84, effectiveWish)
      : smoothstep(0.12, 0.96, effectiveDarkness);
  const skyCascade =
    wishProgress !== undefined
      ? smoothstep(0.34, 0.92, effectiveWish)
      : glowWake;

  if (isCrystalSpruce) {
    drawCrystalSpruceScene(ctx, {
      width,
      height,
      minDim,
      scaleFactor,
      isWide,
      isTall,
      starX,
      starY,
      effectiveDarkness,
      glowWake,
      treeCascade,
      skyCascade,
      timeSec,
      palette,
    });

    // Expanding Million Glow 60° Hexagonal Crystal Ripple igniting as the shooting star sweeps past the star
    const waveProgress =
      wishProgress !== undefined
        ? smoothstep(0.2, 0.68, effectiveWish)
        : smoothstep(0.03, 0.92, effectiveDarkness);
    drawBrand60HexRipple(
      ctx,
      starX,
      starY,
      width,
      height,
      scaleFactor,
      waveProgress,
      palette
    );

    if (glowWake > 0.01) {
      drawShootingStars(
        ctx,
        width,
        height,
        scaleFactor,
        palette,
        skyCascade,
        timeSec,
        interactiveMeteors
      );

      for (const sp of interactiveSparks) {
        const age = timeSec - sp.bornAt;
        if (age < 0 || age > sp.life) continue;
        const u = age / sp.life;
        const alpha = (1 - u) * (1 - u) * Math.max(glowWake, 0.45);
        const sx = (sp.x + sp.vx * age) * width;
        const sy = (sp.y + sp.vy * age) * height;
        drawFacetedCrystal(
          ctx,
          sx,
          sy,
          sp.size * scaleFactor * (1 - u * 0.4),
          palette.colors[sp.colorIdx % palette.colors.length],
          alpha,
          sp.size > 2.4
        );
      }

      // Soft nocturnal reading scrim behind right/lower greeting copy
      const scrimX = isWide ? width * 0.72 : width * 0.5;
      const scrimY = isWide ? height * 0.52 : height * 0.69;
      const scrimR = minDim * (isWide ? 0.58 : 0.48);
      const scrim = ctx.createRadialGradient(scrimX, scrimY, minDim * 0.06, scrimX, scrimY, scrimR);
      scrim.addColorStop(0, `rgba(2, 11, 18, ${(skyCascade * 0.56).toFixed(3)})`);
      scrim.addColorStop(0.68, `rgba(2, 11, 18, ${(skyCascade * 0.24).toFixed(3)})`);
      scrim.addColorStop(1, 'rgba(2, 11, 18, 0)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, width, height);
    }
  } else {
    // 1. Background surface interpolation (Warm Mineral Stone Paper -> Deep Celestial Obsidian)
    const bgTop = mixHex('#F6F5F0', palette.nightBgTop, effectiveDarkness);
    const bgBottom = mixHex('#ECEAE2', palette.nightBgBottom, effectiveDarkness);
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, bgTop);
    bgGrad.addColorStop(1, bgBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle daylight sunlight wash + clearly visible unlit sculptural Christmas tree anchored directly to the star
    if (effectiveDarkness < 0.94) {
      const dayAlpha = 1 - effectiveDarkness;
      const dayGlow = ctx.createRadialGradient(
        starX,
        height * 0.36,
        minDim * 0.04,
        width * 0.5,
        height * 0.45,
        minDim * 0.85
      );
      dayGlow.addColorStop(0, `rgba(255, 255, 255, ${(dayAlpha * 0.62).toFixed(3)})`);
      dayGlow.addColorStop(1, 'rgba(16, 24, 32, 0)');
      ctx.fillStyle = dayGlow;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = `rgba(16, 24, 32, ${(dayAlpha * 0.07).toFixed(3)})`;
      for (let i = 0; i < 130; i++) {
        const gx = AMBIENT_CRYSTALS[i].x * width;
        const gy = AMBIENT_CRYSTALS[i].y * height;
        const gs = (0.7 + (i % 3) * 0.45) * scaleFactor;
        ctx.fillRect(gx, gy, gs, gs);
      }

      if (motif === 'snowglobe-orb') {
        const orbR = minDim * (isWide ? 0.31 : 0.21);
        const cy = starY + orbR * 0.62;
        ctx.save();
        ctx.strokeStyle = `rgba(16, 24, 32, ${(dayAlpha * 0.16).toFixed(3)})`;
        ctx.lineWidth = Math.max(1, 1.4 * scaleFactor);
        ctx.beginPath();
        ctx.arc(starX, cy, orbR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        drawDaylightUnlitChristmasTree(ctx, {
          cx: starX,
          topY: starY + 20 * scaleFactor,
          baseY: cy + orbR * 0.68,
          maxRadius: orbR * 0.56,
          scaleFactor: scaleFactor * 0.88,
          dayAlpha,
          inSnowglobe: true,
        });
      } else if (motif === 'hex-portal') {
        ctx.save();
        for (let idx = 0; idx < 4; idx++) {
          const t = idx / 3;
          const rad = minDim * (isWide ? 0.11 + t * 0.22 : 0.09 + t * 0.16);
          ctx.beginPath();
          for (let v = 0; v < 6; v++) {
            const ang = (Math.PI / 3) * v - Math.PI / 2;
            const vx = starX + Math.cos(ang) * rad;
            const vy = starY + Math.sin(ang) * rad;
            if (v === 0) ctx.moveTo(vx, vy);
            else ctx.lineTo(vx, vy);
          }
          ctx.closePath();
          ctx.strokeStyle = `rgba(16, 24, 32, ${(dayAlpha * (0.16 - t * 0.08)).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.8, 1.15 * scaleFactor);
          ctx.stroke();
        }
        ctx.restore();
      } else {
        // Unlit sculptural Nordic Christmas tree directly crowned by the Million Glow star (pine-constellation & aurora-forest)
        const embTop = starY + 20 * scaleFactor;
        const embBot = isWide ? height * 0.84 : height * (isTall ? 0.44 : 0.455);
        const embSpread = minDim * (isWide ? 0.26 : 0.21);
        drawDaylightUnlitChristmasTree(ctx, {
          cx: starX,
          topY: embTop,
          baseY: embBot,
          maxRadius: embSpread,
          scaleFactor,
          dayAlpha,
        });
      }
    }

    // Expanding luminous wish-wave radiating outward from the Million Glow star as the shooting star crosses
    const waveProgress =
      wishProgress !== undefined
        ? smoothstep(0.2, 0.68, effectiveWish)
        : smoothstep(0.03, 0.92, effectiveDarkness);
    if (waveProgress > 0.01 && waveProgress < 0.99) {
      const maxR = Math.hypot(width, height) * 0.98;
      const curR = waveProgress * maxR;
      const ringAlpha = Math.sin(waveProgress * Math.PI) * 0.82;
      const [ar, ag, ab] = hexToRgb(palette.accent);
      const [sr, sg, sb] = hexToRgb(palette.secondary);

      ctx.save();
      const ringGrad = ctx.createRadialGradient(
        starX,
        starY,
        Math.max(0, curR - 110 * scaleFactor),
        starX,
        starY,
        curR + 30 * scaleFactor
      );
      ringGrad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0)`);
      ringGrad.addColorStop(0.68, `rgba(${ar}, ${ag}, ${ab}, ${(ringAlpha * 0.42).toFixed(3)})`);
      ringGrad.addColorStop(0.88, `rgba(${sr}, ${sg}, ${sb}, ${(ringAlpha * 0.58).toFixed(3)})`);
      ringGrad.addColorStop(0.95, `rgba(255, 255, 255, ${(ringAlpha * 0.72).toFixed(3)})`);
      ringGrad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
      ctx.fillStyle = ringGrad;
      ctx.beginPath();
      ctx.arc(starX, starY, curR + 30 * scaleFactor, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (glowWake > 0.01) {
      const [ar, ag, ab] = hexToRgb(palette.accent);
      const [sr, sg, sb] = hexToRgb(palette.secondary);

      const nightAura = ctx.createRadialGradient(
        starX,
        isWide ? height * 0.46 : height * 0.29,
        minDim * 0.02,
        starX,
        isWide ? height * 0.46 : height * 0.29,
        minDim * 0.74
      );
      nightAura.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, ${(glowWake * 0.16).toFixed(3)})`);
      nightAura.addColorStop(0.5, `rgba(${sr}, ${sg}, ${sb}, ${(glowWake * 0.055).toFixed(3)})`);
      nightAura.addColorStop(1, 'rgba(3, 5, 8, 0)');
      ctx.fillStyle = nightAura;
      ctx.fillRect(0, 0, width, height);

      drawAuroraVeil(
        ctx,
        width,
        height,
        palette,
        skyCascade,
        timeSec,
        motif === 'aurora-forest' ? 1.45 : motif === 'pine-constellation' ? 0.85 : 0.55
      );

      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (const orb of BOKEH_ORBS) {
        const oy = fract(orb.y - timeSec * orb.driftY);
        const ox = fract(orb.x + Math.sin(timeSec * orb.speed + orb.phase) * 0.014);
        const pulse = 0.55 + 0.45 * Math.sin(timeSec * orb.speed + orb.phase);
        const [br, bg, bb] = hexToRgb(palette.colors[orb.colorIdx % palette.colors.length]);
        const rad = orb.radius * scaleFactor;
        const bGrad = ctx.createRadialGradient(ox * width, oy * height, 0, ox * width, oy * height, rad);
        bGrad.addColorStop(0, `rgba(${br}, ${bg}, ${bb}, ${(skyCascade * pulse * 0.11).toFixed(3)})`);
        bGrad.addColorStop(0.6, `rgba(${br}, ${bg}, ${bb}, ${(skyCascade * pulse * 0.04).toFixed(3)})`);
        bGrad.addColorStop(1, `rgba(${br}, ${bg}, ${bb}, 0)`);
        ctx.fillStyle = bGrad;
        ctx.beginPath();
        ctx.arc(ox * width, oy * height, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Ambient night sky stars awaken radially outward from the Million Glow star
      for (let i = 0; i < AMBIENT_CRYSTALS.length; i++) {
        const g = AMBIENT_CRYSTALS[i];
        const distFromStar = Math.hypot(g.x - starAnchor.x, g.y - starAnchor.y);
        const distNorm = Math.min(1, distFromStar / 1.15);
        const stagger = smoothstep(
          distNorm * 0.62,
          distNorm * 0.62 + 0.3,
          skyCascade
        );
        if (stagger <= 0.01) continue;

        const twinkle = 0.55 + 0.45 * Math.sin(timeSec * g.speed + g.phase);
        const color = palette.colors[g.colorIdx % palette.colors.length];
        const quietX = isWide ? 0.68 : 0.5;
        const quietY = isWide ? 0.5 : 0.66;
        const dx = g.x - quietX;
        const dy = g.y - quietY;
        const centerQuiet = Math.sqrt(dx * dx + dy * dy) < 0.23 ? 0.42 : 1.0;

        drawFacetedCrystal(
          ctx,
          g.x * width,
          g.y * height,
          g.size * scaleFactor,
          color,
          stagger * g.brightness * twinkle * centerQuiet,
          i % 29 === 0 && g.y < 0.48
        );
      }

      for (let i = 0; i < WINTER_SNOW.length; i++) {
        const s = WINTER_SNOW[i];
        const py = fract(s.y + timeSec * s.driftY);
        const px = fract(s.x + Math.sin(timeSec * 0.8 + s.phase) * 0.012 + timeSec * s.driftX);
        const pulse = 0.5 + 0.5 * Math.sin(timeSec * s.speed + s.phase);
        drawFacetedCrystal(
          ctx,
          px * width,
          py * height,
          s.size * scaleFactor * 0.85,
          palette.colors[s.colorIdx % palette.colors.length],
          skyCascade * s.brightness * pulse * 0.65
        );
      }

      // Hero Fairy-Tale Motif awakening organically from the Million Glow star down through the tree
      if (motif === 'pine-constellation') {
        const topY = starY + 20 * scaleFactor;
        const baseY = isWide ? height * 0.84 : height * (isTall ? 0.44 : 0.455);
        const maxRadius = minDim * (isWide ? 0.26 : 0.21);
        drawFairyTaleSpruceBody(ctx, {
          cx: starX,
          topY,
          baseY,
          maxRadius,
          scaleFactor,
          palette,
          glowWake,
          treeCascade,
          timeSec,
        });
      } else if (motif === 'aurora-forest') {
        drawAuroraForestHorizon(ctx, width, height, scaleFactor, palette, skyCascade, timeSec);
        const topY = starY + 20 * scaleFactor;
        const baseY = isWide ? height * 0.84 : height * (isTall ? 0.44 : 0.455);
        const maxRadius = minDim * (isWide ? 0.25 : 0.2);
        drawFairyTaleSpruceBody(ctx, {
          cx: starX,
          topY,
          baseY,
          maxRadius,
          scaleFactor,
          palette,
          glowWake,
          treeCascade,
          timeSec,
        });
      } else if (motif === 'snowglobe-orb') {
        drawCrystalSnowglobe(
          ctx,
          starX,
          starY,
          minDim,
          scaleFactor,
          palette,
          glowWake,
          treeCascade,
          timeSec,
          isWide
        );
      } else if (motif === 'hex-portal') {
        drawHexPortal(
          ctx,
          starX,
          starY,
          minDim,
          scaleFactor,
          palette,
          glowWake,
          treeCascade,
          timeSec,
          isWide
        );
      }

      drawShootingStars(
        ctx,
        width,
        height,
        scaleFactor,
        palette,
        skyCascade,
        timeSec,
        interactiveMeteors
      );

      for (const sp of interactiveSparks) {
        const age = timeSec - sp.bornAt;
        if (age < 0 || age > sp.life) continue;
        const u = age / sp.life;
        const alpha = (1 - u) * (1 - u) * Math.max(glowWake, 0.45);
        const sx = (sp.x + sp.vx * age) * width;
        const sy = (sp.y + sp.vy * age) * height;
        drawFacetedCrystal(
          ctx,
          sx,
          sy,
          sp.size * scaleFactor * (1 - u * 0.4),
          palette.colors[sp.colorIdx % palette.colors.length],
          alpha,
          sp.size > 2.4
        );
      }

      // Soft velvet reading scrim behind greeting copy
      const scrimX = isWide ? width * 0.69 : width * 0.5;
      const scrimY = isWide ? height * 0.52 : height * 0.7;
      const scrimR = minDim * (isWide ? 0.58 : 0.5);
      const scrim = ctx.createRadialGradient(scrimX, scrimY, minDim * 0.06, scrimX, scrimY, scrimR);
      scrim.addColorStop(0, `rgba(4, 7, 12, ${(skyCascade * 0.54).toFixed(3)})`);
      scrim.addColorStop(0.68, `rgba(4, 7, 12, ${(skyCascade * 0.25).toFixed(3)})`);
      scrim.addColorStop(1, 'rgba(4, 7, 12, 0)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, width, height);
    }
  }

  // Heroic "Make a Wish" Shooting Star soaring across the heavens with glowing particle wake
  if (wishProgress !== undefined) {
    drawHeroWishShootingStar(
      ctx,
      width,
      height,
      scaleFactor,
      isWide,
      effectiveWish,
      timeSec,
      palette
    );
  }

  // Tree-top Million Glow Star (pulsing light source in daylight + celestial diffraction halo in night)
  const wishIgnitionPulse =
    wishProgress !== undefined && effectiveWish > 0.01 && effectiveWish < 0.36
      ? Math.sin(smoothstep(0.01, 0.36, effectiveWish) * Math.PI)
      : 0;
  drawTreeTopMillionGlowStar(
    ctx,
    starX,
    starY,
    (isWide ? 1.05 : 1.02) * scaleFactor,
    effectiveDarkness,
    glowWake,
    palette.accent,
    palette.secondary,
    timeSec,
    renderTypography,
    Math.max(buttonPress, wishIgnitionPulse)
  );

  // Bespoke Million Glow 60° Chamfered Architectural Brand Frame + 60° mineral corner pins
  const framePad = Math.round(minDim * 0.04);
  drawBrand60ArchitecturalFrame(
    ctx,
    width,
    height,
    framePad,
    scaleFactor,
    effectiveDarkness,
    palette.accent
  );

  if (!renderTypography) return;

  // 3. Harmonized Editorial Typography & Unified Official Logo Lockup (Video, Email JPG & PNG export)
  const useEditorialLeft = isCrystalSpruce && isWide;
  const textColX = useEditorialLeft ? width * 0.525 : isWide ? width * 0.695 : width * 0.5;
  // Constrained sculpted measure so display headlines wrap gracefully into 2 balanced lines
  const maxTextW = useEditorialLeft ? width * 0.355 : isWide ? width * 0.38 : width * 0.78;
  const textAlignMode: CanvasTextAlign = useEditorialLeft ? 'left' : 'center';

  const dayTextOpacity = 1 - smoothstep(0.08, 0.38, effectiveDarkness);
  const nightTextOpacity =
    wishProgress !== undefined
      ? smoothstep(0.58, 0.85, effectiveWish)
      : smoothstep(0.42, 0.82, effectiveDarkness);

  // Top-right subtle small Sun <-> Moon toggle icon (omitted on static email images)
  if (!hideCornerToggle) {
    drawCanvasDayNightToggle(
      ctx,
      width - framePad - 26 * scaleFactor,
      framePad + 26 * scaleFactor,
      scaleFactor,
      effectiveDarkness,
      palette.accent
    );
  }

  // Logo dimensions (shared between Daylight & Night unified lockups)
  const logoScale =
    logoLockup === 'horizontal'
      ? (isWide ? 0.64 : 0.68) * scaleFactor
      : logoLockup === 'stacked'
      ? (isWide ? 0.34 : 0.36) * scaleFactor
      : (isWide ? 0.7 : 0.74) * scaleFactor;
  const logoVbW = logoLockup === 'horizontal' ? 368 : logoLockup === 'stacked' ? 320 : 223;
  const logoVbH = logoLockup === 'stacked' ? 178 : 64;
  const logoH = logoVbH * logoScale;
  const logoCx = useEditorialLeft ? textColX + (logoVbW * logoScale) / 2 : textColX;

  // Optical vertical center of the greeting text block (upper-middle sky) and anchored logo position (cleanly above snowdrifts!)
  const textCenterY = isWide ? height * 0.42 : height * 0.61;
  const anchoredLogoCy = isWide ? height * 0.745 : height * 0.835;

  // --- DAYLIGHT OPENING VIEW (Pure poetic headline centered in upper-middle sky) ---
  if (dayTextOpacity > 0.01) {
    ctx.save();
    ctx.globalAlpha = dayTextOpacity;

    // Quiet whisper cue right beside the pulsing Million Glow star
    if (copy.buttonLabel.trim()) {
      const whisperPulse = 0.58 + 0.3 * Math.sin(timeSec * 2.0);
      ctx.save();
      ctx.globalAlpha = dayTextOpacity * whisperPulse;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `500 italic ${Math.round(21 * scaleFactor)}px "Manrope", sans-serif`;
      ctx.fillStyle = '#1C1E20';
      ctx.fillText(
        copy.buttonLabel,
        starX + 46 * scaleFactor,
        starY + 1 * scaleFactor
      );
      ctx.restore();
    }

    ctx.textAlign = textAlignMode;
    ctx.textBaseline = 'middle';

    const headlineSize = Math.round((useEditorialLeft ? 44 : isWide ? 40 : 42) * scaleFactor);
    ctx.font = `500 ${headlineSize}px "Manrope", sans-serif`;
    ctx.fillStyle = '#1C1E20';
    const openingLines = wrapTextLines(ctx, copy.openingLine, maxTextW);
    const lh = headlineSize * 1.24;
    const textBlockH = openingLines.length * lh;
    const dayStartY = textCenterY - textBlockH / 2;

    openingLines.forEach((line, idx) => {
      ctx.fillText(line, textColX, dayStartY + (idx + 0.5) * lh);
    });

    ctx.restore();
  }

  // --- NIGHT STARLIGHT GREETING VIEW (Sculpted 2-line headline + subtitle + rhombus divider + trade signature) ---
  if (nightTextOpacity > 0.01) {
    const rEyebrow = smoothstep(0.0, 0.24, reveal) * nightTextOpacity;
    const rFirst = smoothstep(0.08, 0.42, reveal) * nightTextOpacity;
    const rSecond = smoothstep(0.32, 0.66, reveal) * nightTextOpacity;
    const rThird = smoothstep(0.48, 0.78, reveal) * nightTextOpacity;
    const rSign = smoothstep(0.62, 0.94, reveal) * nightTextOpacity;

    const hasEyebrow = copy.eyebrow.trim().length > 0;
    const hasP1 = copy.paragraph1.trim().length > 0;
    const hasP2 = copy.paragraph2.trim().length > 0;
    const hasSignOff = copy.signOff.trim().length > 0;
    const isHeadlineFirst = Boolean(copy.headlineFirst);

    const hlSize = Math.round(
      (isHeadlineFirst
        ? useEditorialLeft
          ? 46
          : isWide
          ? 40
          : 40
        : useEditorialLeft
        ? 38
        : isWide
        ? 34
        : 38) * scaleFactor
    );
    const hlLH = hlSize * 1.18;

    const bodySize = Math.round(
      (isHeadlineFirst
        ? useEditorialLeft
          ? 25
          : isWide
          ? 23
          : 26
        : useEditorialLeft
        ? 26
        : isWide
        ? 24
        : 28) * scaleFactor
    );
    const bodyLH = bodySize * 1.48;

    ctx.font = `600 ${hlSize}px "Manrope", sans-serif`;
    const hlMaxW = useEditorialLeft ? width * 0.345 : maxTextW;
    const hlLines = wrapTextLines(ctx, copy.closingHighlight, hlMaxW);

    ctx.font = `400 ${bodySize}px "Manrope", sans-serif`;
    const p1Lines = hasP1 ? wrapTextLines(ctx, copy.paragraph1, maxTextW) : [];
    const p2Lines = hasP2 ? wrapTextLines(ctx, copy.paragraph2, maxTextW) : [];

    const eyebrowH = hasEyebrow ? 34 * scaleFactor : 0;
    const hlBlockH = hlLines.length * hlLH;
    const p1BlockH = p1Lines.length * bodyLH;
    const p2BlockH = p2Lines.length * bodyLH;
    const gapBetweenMain = isHeadlineFirst
      ? hasP1 || hasP2
        ? 18 * scaleFactor
        : 0
      : hasP1 || hasP2
      ? 24 * scaleFactor
      : 0;
    const gapP1P2 = hasP1 && hasP2 ? 12 * scaleFactor : 0;
    const gapBeforeDiv = 34 * scaleFactor;
    const gapAfterDiv = 26 * scaleFactor;
    const signOffH = hasSignOff ? 26 * scaleFactor : 0;
    const senderGap = hasSignOff ? 10 * scaleFactor : 0;
    const senderH = 18 * scaleFactor;

    const totalNightH =
      eyebrowH +
      hlBlockH +
      p1BlockH +
      p2BlockH +
      gapBetweenMain +
      gapP1P2 +
      gapBeforeDiv +
      gapAfterDiv +
      signOffH +
      senderGap +
      senderH;

    let cursorY = textCenterY - totalNightH / 2;

    ctx.save();
    ctx.textAlign = textAlignMode;
    ctx.textBaseline = 'middle';

    if (hasEyebrow) {
      if (rEyebrow > 0.01) {
        ctx.save();
        ctx.globalAlpha = rEyebrow;
        ctx.font = `700 ${Math.round(13 * scaleFactor)}px "Montserrat", sans-serif`;
        ctx.fillStyle = palette.accent;
        if (useEditorialLeft) {
          ctx.fillText(
            copy.eyebrow.toUpperCase(),
            textColX,
            cursorY + 10 * scaleFactor + (1 - rEyebrow) * 14 * scaleFactor
          );
        } else {
          drawSpacedCenteredText(
            ctx,
            copy.eyebrow.toUpperCase(),
            textColX,
            cursorY + 10 * scaleFactor + (1 - rEyebrow) * 14 * scaleFactor,
            3.4 * scaleFactor
          );
        }
        ctx.restore();
      }
      cursorY += eyebrowH;
    }

    const drawHighlightBlock = (alpha: number) => {
      if (alpha > 0.01 && hlLines.length > 0) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = `600 ${hlSize}px "Manrope", sans-serif`;
        ctx.shadowColor = palette.accent;
        ctx.shadowBlur = 22 * scaleFactor;
        ctx.fillStyle = '#F8FAFC';
        const dy = (1 - alpha) * 14 * scaleFactor;
        hlLines.forEach((line, idx) => {
          ctx.fillText(line, textColX, cursorY + (idx + 0.5) * hlLH + dy);
        });
        ctx.restore();
      }
      cursorY += hlBlockH;
    };

    const drawBodyBlocks = (alpha1: number, alpha2: number) => {
      if (hasP1) {
        if (alpha1 > 0.01 && p1Lines.length > 0) {
          ctx.save();
          ctx.globalAlpha = alpha1;
          ctx.font = `400 ${bodySize}px "Manrope", sans-serif`;
          ctx.fillStyle = isHeadlineFirst ? '#DCE8F4' : '#EEF3F9';
          const dy = (1 - alpha1) * 14 * scaleFactor;
          p1Lines.forEach((line, idx) => {
            ctx.fillText(line, textColX, cursorY + (idx + 0.5) * bodyLH + dy);
          });
          ctx.restore();
        }
        cursorY += p1BlockH;
      }

      if (hasP2) {
        cursorY += gapP1P2;
        if (alpha2 > 0.01 && p2Lines.length > 0) {
          ctx.save();
          ctx.globalAlpha = alpha2;
          ctx.font = `400 ${bodySize}px "Manrope", sans-serif`;
          ctx.fillStyle = '#CBD5E1';
          const dy = (1 - alpha2) * 14 * scaleFactor;
          p2Lines.forEach((line, idx) => {
            ctx.fillText(line, textColX, cursorY + (idx + 0.5) * bodyLH + dy);
          });
          ctx.restore();
        }
        cursorY += p2BlockH;
      }
    };

    if (isHeadlineFirst) {
      drawHighlightBlock(rFirst);
      cursorY += gapBetweenMain;
      drawBodyBlocks(rSecond, rThird);
    } else {
      drawBodyBlocks(rFirst, rSecond);
      cursorY += gapBetweenMain;
      drawHighlightBlock(rThird);
    }

    // 60° Rhombus Hairline Divider + Refined Trade Signature
    if (rSign > 0.01) {
      ctx.save();
      ctx.globalAlpha = rSign;
      const dy = (1 - rSign) * 12 * scaleFactor;

      const [ar, ag, ab] = hexToRgb(palette.accent);
      const divY = cursorY + gapBeforeDiv + dy;
      const divW = (useEditorialLeft ? 168 : 144) * scaleFactor;
      const divStart = useEditorialLeft ? textColX : textColX - divW / 2;
      const divMid = useEditorialLeft ? textColX + 6 * scaleFactor : textColX;

      ctx.lineWidth = Math.max(1, 1.15 * scaleFactor);
      if (useEditorialLeft) {
        const lineGrad = ctx.createLinearGradient(divMid + 12 * scaleFactor, divY, divStart + divW, divY);
        lineGrad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.6)`);
        lineGrad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
        ctx.strokeStyle = lineGrad;
        ctx.beginPath();
        ctx.moveTo(divMid + 12 * scaleFactor, divY);
        ctx.lineTo(divStart + divW, divY);
        ctx.stroke();
      } else {
        const gradL = ctx.createLinearGradient(divStart, divY, divMid - 10 * scaleFactor, divY);
        gradL.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0)`);
        gradL.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0.55)`);
        ctx.strokeStyle = gradL;
        ctx.beginPath();
        ctx.moveTo(divStart, divY);
        ctx.lineTo(divMid - 10 * scaleFactor, divY);
        ctx.stroke();

        const gradR = ctx.createLinearGradient(divMid + 10 * scaleFactor, divY, divStart + divW, divY);
        gradR.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.55)`);
        gradR.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
        ctx.strokeStyle = gradR;
        ctx.beginPath();
        ctx.moveTo(divMid + 10 * scaleFactor, divY);
        ctx.lineTo(divStart + divW, divY);
        ctx.stroke();
      }

      const dH = 5.4 * scaleFactor;
      const dW = dH * 0.577;
      ctx.fillStyle = palette.accent;
      ctx.beginPath();
      ctx.moveTo(divMid, divY - dH);
      ctx.lineTo(divMid + dW, divY);
      ctx.lineTo(divMid, divY + dH);
      ctx.lineTo(divMid - dW, divY);
      ctx.closePath();
      ctx.fill();

      let metaY = divY + gapAfterDiv;
      if (hasSignOff) {
        ctx.font = `400 italic ${Math.round(17 * scaleFactor)}px "Manrope", sans-serif`;
        ctx.fillStyle = '#B8C4D0';
        ctx.fillText(copy.signOff, textColX, metaY + 6 * scaleFactor);
        metaY += signOffH + senderGap;
      }

      ctx.font = `700 ${Math.round(13.5 * scaleFactor)}px "Montserrat", sans-serif`;
      ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, 0.9)`;
      drawSpacedText(
        ctx,
        copy.senderName.toUpperCase(),
        textColX,
        metaY + 6 * scaleFactor,
        4.6 * scaleFactor,
        useEditorialLeft ? 'left' : 'center',
        5.5 * scaleFactor
      );
      ctx.restore();
    }

    ctx.restore();
  }

  // Official Undistorted Million Glow Vector Logo — Anchored identically in Daylight & Night right above the snowdrifts
  drawOfficialMillionGlowLogo(ctx, {
    cx: logoCx,
    cy: anchoredLogoCy,
    scale: logoScale,
    lockup: logoLockup,
    darkness: effectiveDarkness,
    accentColor: palette.accent,
    glowWake,
  });
}

export function getVideoChoreographyState(progress: number): {
  darkness: number;
  wishProgress: number;
  reveal: number;
  buttonPress: number;
  phaseLabel: string;
} {
  const buttonPress =
    progress >= 0.16 && progress <= 0.24
      ? Math.sin(((progress - 0.16) / 0.08) * Math.PI)
      : 0;
  // 4-beat Make a Wish choreography:
  // Touch star -> Shooting star arcs across sky with particle trail -> Night descends & tree glows -> Greeting reveals
  const wishProgress = smoothstep(0.18, 0.78, progress);
  const darkness = smoothstep(0.28, 0.54, progress);
  const reveal = smoothstep(0.62, 0.92, progress);

  let phaseLabel = 'Päevavalgus · Make a wish...';
  if (progress >= 0.18 && progress < 0.38) {
    phaseLabel = 'Langev täht lendab üle taeva ✨';
  } else if (progress >= 0.38 && progress < 0.62) {
    phaseLabel = 'Saabub öö · Kuusk ärkab särama';
  } else if (progress >= 0.62 && progress < 0.9) {
    phaseLabel = 'Jõulutervitus tähevalguses';
  } else if (progress >= 0.9) {
    phaseLabel = 'Täispimedus · 0 W tähesära';
  }

  return { darkness, wishProgress, reveal, buttonPress, phaseLabel };
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildOfficialSvgMarkup(lockup: CardLogoLockupId): string {
  const wordmarkPaths = REFINED_WORDMARK_GLYPHS.map((g) =>
    g.transform
      ? `<path d="${g.d}" transform="${g.transform}" />`
      : `<path d="${g.d}" />`
  ).join('');

  if (lockup === 'stacked') {
    return `<svg class="brand-logo brand-logo--stacked" viewBox="0 0 320 178" preserveAspectRatio="xMidYMid meet" fill="none" aria-label="Million Glow — Awake The Night">
      <g class="mg-facets" transform="translate(103, 10) scale(0.84)">
        <g transform="translate(18, -7)">
          <g transform="translate(14.64, 6.48) scale(1.36)">
            <path d="${OPEN_HEX_M_PATH}" />
            <path d="${OPEN_HEX_W_PATH}" />
          </g>
        </g>
      </g>
      <g class="mg-word" transform="translate(29.82, 112) scale(0.92)">${wordmarkPaths}</g>
      <text class="mg-tagline" x="160" y="160" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="9.2" font-weight="700" letter-spacing="1.6">AWAKE THE NIGHT</text>
    </svg>`;
  }

  if (lockup === 'group6') {
    const glo = GROUP6_GLO_PATHS.map((d) => `<path d="${d}" />`).join('');
    const illion = GROUP6_ILLION_PATHS.map((d) => `<path d="${d}" />`).join('');
    return `<svg class="brand-logo brand-logo--group6" viewBox="0 0 223 64" preserveAspectRatio="xMidYMid meet" fill="none" aria-label="Million Glow">
      <g class="mg-word">${glo}${illion}</g>
      <g class="mg-facets">
        <path d="${GROUP6_M_PATH}" />
        <path d="${GROUP6_W_PATH}" />
      </g>
    </svg>`;
  }

  return `<svg class="brand-logo brand-logo--horizontal" viewBox="0 0 368 64" preserveAspectRatio="xMidYMid meet" fill="none" aria-label="Million Glow">
    <g class="mg-facets">
      <path d="${OPEN_HEX_M_PATH}" />
      <path d="${OPEN_HEX_W_PATH}" />
    </g>
    <g class="mg-word" transform="translate(74, 20.5)">${wordmarkPaths}</g>
  </svg>`;
}

/**
 * Self-contained standalone interactive HTML greeting card with:
 * - Single tree-top Million Glow star as primary magical focus (zero double-icon echo)
 * - Responsive widescreen 2-column editorial split & balanced portrait rhythm
 * - Minimalist top-right Sun/Moon icon toggle (no text labels, smoothly animated, synchronized)
 * - Official undistorted Million Glow vector logo as bottom signature
 */
export function buildStandaloneInteractiveCardHtml(params: {
  copy: CardCopyConfig;
  palette: CardGlowPaletteSpec;
  motif: CardMotifId;
  logoLockup: CardLogoLockupId;
  aspect: CardAspectSpec;
}): string {
  const { copy, palette, motif, logoLockup } = params;
  const safeTitle = escapeHtml(`${copy.senderName} — ${copy.closingHighlight}`);
  const officialSvg = buildOfficialSvgMarkup(logoLockup);
  const eyebrowMarkup = copy.eyebrow.trim()
    ? `<p class="brand-tag reveal-item reveal-1">${escapeHtml(copy.eyebrow)}</p>`
    : '';
  const p1Markup = copy.paragraph1.trim()
    ? `<p class="greeting-p reveal-item ${copy.headlineFirst ? 'reveal-3' : 'reveal-2'}">${escapeHtml(copy.paragraph1)}</p>`
    : '';
  const p2Markup = copy.paragraph2.trim()
    ? `<p class="greeting-p reveal-item reveal-3">${escapeHtml(copy.paragraph2)}</p>`
    : '';
  const highlightMarkup = `<h2 class="highlight reveal-item ${copy.headlineFirst ? 'reveal-2' : 'reveal-4'}">${escapeHtml(copy.closingHighlight)}</h2>`;
  const greetingBodyMarkup = copy.headlineFirst
    ? `${highlightMarkup}\n          ${p1Markup}\n          ${p2Markup}`
    : `${p1Markup}\n          ${p2Markup}\n          ${highlightMarkup}`;
  const signOffMarkup = copy.signOff.trim()
    ? `<p class="signoff">${escapeHtml(copy.signOff)}</p>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Montserrat:wght@700&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --accent: ${palette.accent};
      --secondary: ${palette.secondary};
      --aurora: ${palette.auroraTint};
      --night-top: ${palette.nightBgTop};
      --night-bottom: ${palette.nightBgBottom};
    }
    html, body {
      height: 100%;
      font-family: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif;
      background: ${motif === 'crystal-spruce' ? '#DFD8CE' : '#F6F5F0'};
      color: #101820;
      transition: background-color 1.25s cubic-bezier(0.16, 1, 0.3, 1), color 1.25s cubic-bezier(0.16, 1, 0.3, 1);
      overflow-x: hidden;
      cursor: pointer;
    }
    body.lights-off { background: ${motif === 'crystal-spruce' ? '#020B12' : 'var(--night-bottom)'}; color: #F4F4F0; cursor: pointer; }
    #star-canvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; }
    .frame-line {
      position: fixed;
      inset: clamp(12px, 2.2vw, 26px);
      border: 1px solid rgba(16, 24, 32, 0.12);
      pointer-events: none;
      z-index: 2;
      transition: border-color 1.2s ease;
    }
    body.lights-off .frame-line { border-color: rgba(255, 255, 255, 0.09); }

    .corner-toggle {
      position: fixed;
      top: clamp(14px, 2.2vw, 28px);
      right: clamp(14px, 2.2vw, 28px);
      z-index: 20;
      width: 34px;
      height: 34px;
      border-radius: 999px;
      border: 1px solid rgba(16, 24, 32, 0.14);
      background: rgba(246, 245, 240, 0.55);
      backdrop-filter: blur(8px);
      display: grid;
      place-items: center;
      cursor: pointer;
      color: rgba(16, 24, 32, 0.72);
      transition: border-color 0.6s ease, background-color 0.6s ease, color 0.6s ease, transform 0.25s ease;
    }
    .corner-toggle:hover { transform: scale(1.06); border-color: rgba(16, 24, 32, 0.32); color: #101820; }
    body.lights-off .corner-toggle { border-color: rgba(255, 255, 255, 0.16); background: rgba(8, 12, 20, 0.45); color: var(--accent); }
    body.lights-off .corner-toggle:hover { border-color: var(--accent); }
    .toggle-icon { grid-area: 1 / 1; width: 15px; height: 15px; transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.55s ease; }
    .icon-sun { opacity: 1; transform: rotate(0deg) scale(1); }
    .icon-moon { opacity: 0; transform: rotate(-90deg) scale(0.5); }
    body.lights-off .icon-sun { opacity: 0; transform: rotate(90deg) scale(0.5); }
    body.lights-off .icon-moon { opacity: 1; transform: rotate(0deg) scale(1); }

    /* Single iconic Million Glow Star crowning the Christmas tree apex (with 'Make a wish...' whisper beside it) */
    .tree-star-anchor {
      position: fixed;
      left: 50%;
      top: 14%;
      transform: translate(-50%, -50%);
      z-index: 15;
      display: flex;
      align-items: center;
    }
    .tree-star-btn {
      width: 64px;
      height: 72px;
      border: none;
      background: transparent;
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .tree-star-btn:hover { transform: scale(1.12); }
    .tree-star-btn:active { transform: scale(0.95); }
    .tree-star-svg {
      width: 38px;
      height: auto;
      display: block;
      animation: starBreathe 3.4s ease-in-out infinite;
      transition: filter 1.1s ease;
    }
    .tree-star-svg path { fill: #101820; transition: fill 1.1s ease; }
    body.lights-off .tree-star-svg { animation: none; filter: drop-shadow(0 0 18px var(--accent)); }
    body.lights-off .tree-star-svg path { fill: var(--accent); }

    @keyframes starBreathe {
      0%, 100% { transform: scale(1); filter: drop-shadow(0 0 6px rgba(16, 24, 32, 0.14)); }
      50% { transform: scale(1.07); filter: drop-shadow(0 0 14px color-mix(in srgb, var(--accent) 44%, rgba(16, 24, 32, 0.16))); }
    }
    @keyframes wishWhisper {
      0%, 100% { opacity: 0.6; transform: translateX(0); }
      50% { opacity: 0.96; transform: translateX(3px); }
    }

    .wish-cue {
      position: absolute;
      left: calc(100% - 2px);
      top: 50%;
      transform: translateY(-50%);
      border: none;
      background: transparent;
      padding: 6px 4px;
      font-family: 'Manrope', sans-serif;
      font-size: clamp(12px, 2.8vw, 14px);
      font-style: italic;
      font-weight: 500;
      letter-spacing: 0.03em;
      color: rgba(16, 24, 32, 0.8);
      white-space: nowrap;
      cursor: pointer;
      transition: opacity 0.7s ease, transform 0.7s ease, color 0.3s ease;
    }
    .wish-cue span { display: inline-block; animation: wishWhisper 3.4s ease-in-out infinite; }
    .wish-cue:hover { color: #101820; }
    body.lights-off .wish-cue { opacity: 0; transform: translate(10px, -50%); pointer-events: none; }

    .stage {
      position: relative;
      z-index: 1;
      height: 100dvh;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      padding: clamp(24px, 4.5vh, 52px) clamp(22px, 6vw, 54px) clamp(56px, 14vh, 118px);
      text-align: center;
    }
    .content-col {
      width: 100%;
      max-width: 520px;
      height: 46dvh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
    }
    .center-slot { position: relative; width: 100%; margin: auto 0; display: grid; place-items: center; }
    .day-panel, .night-panel {
      grid-area: 1 / 1;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: opacity 0.95s cubic-bezier(0.16, 1, 0.3, 1), transform 0.95s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .day-panel { opacity: 1; transform: translateY(0); }
    body.lights-off .day-panel { opacity: 0; transform: translateY(-14px); pointer-events: none; }
    .night-panel { opacity: 0; transform: translateY(18px); pointer-events: none; }
    body.lights-off .night-panel { opacity: 1; transform: translateY(0); pointer-events: auto; }

    .brand-tag { font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent); margin-bottom: 10px; }
    .opening-line { max-width: 18ch; font-size: clamp(19px, 4.6vw, 34px); font-weight: 600; line-height: 1.24; letter-spacing: -0.02em; text-wrap: balance; }

    /* Greeting emerges slowly AFTER the shooting star arcs across the sky and awakens the glowing tree */
    .reveal-item { opacity: 0; transform: translateY(16px); transition: opacity 1.15s cubic-bezier(0.16, 1, 0.3, 1), transform 1.15s cubic-bezier(0.16, 1, 0.3, 1); }
    body.lights-off .reveal-item { opacity: 1; transform: translateY(0); }
    body.lights-off .reveal-1 { transition-delay: 2.05s; }
    body.lights-off .reveal-2 { transition-delay: 2.25s; }
    body.lights-off .reveal-3 { transition-delay: 2.6s; }
    body.lights-off .reveal-4 { transition-delay: 2.8s; }
    body.lights-off .reveal-5 { transition-delay: 3.05s; }

    .greeting-p { margin-top: 12px; font-size: clamp(14px, 3.6vw, 18.5px); line-height: 1.54; color: #DCE8F4; text-wrap: balance; max-width: 34ch; }
    .greeting-p + .greeting-p { margin-top: 10px; color: #CBD5E1; }
    .highlight { max-width: 16ch; margin-top: ${copy.headlineFirst ? '0' : 'clamp(14px, 2.4vh, 22px)'}; font-size: clamp(21px, 5vw, 34px); font-weight: 600; line-height: 1.18; letter-spacing: -0.018em; color: #F8FAFC; text-wrap: balance; text-shadow: 0 0 24px color-mix(in srgb, var(--accent) 48%, transparent); }
    .signature-lockup {
      margin-top: clamp(18px, 3vh, 28px);
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .sign-divider {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      color: var(--accent);
      margin-bottom: clamp(14px, 2.2vh, 20px);
    }
    .sign-divider-line {
      height: 1px;
      width: clamp(38px, 7vw, 72px);
      background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 55%, transparent));
    }
    .sign-divider-line--right {
      width: clamp(56px, 10vw, 104px);
      background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 55%, transparent), transparent);
    }
    .signoff { margin-top: 0; font-size: clamp(12px, 2.8vw, 13.5px); font-style: italic; color: #B8C4D0; }
    .sender { margin-top: ${copy.signOff.trim() ? '6px' : '0px'}; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: clamp(10px, 2.2vw, 12px); letter-spacing: 0.34em; word-spacing: 0.45em; text-transform: uppercase; color: color-mix(in srgb, var(--accent) 90%, #DCE8F4); }
    .brand-logo-slot { flex-shrink: 0; padding-top: clamp(14px, 2.4vh, 26px); }

    .brand-logo { display: block; flex-shrink: 0; opacity: 0.9; transition: filter 1.2s ease, opacity 1.2s ease; }
    .brand-logo--horizontal { height: clamp(19px, 2.8vw, 26px); width: auto; }
    .brand-logo--stacked { height: clamp(44px, 6.8vw, 62px); width: auto; }
    .brand-logo--group6 { height: clamp(22px, 3.3vw, 29px); width: auto; }
    .brand-logo .mg-word, .brand-logo .mg-facets, .brand-logo .mg-tagline { fill: #101820; transition: fill 1.1s ease; }
    body.lights-off .brand-logo { opacity: 0.96; filter: drop-shadow(0 0 12px color-mix(in srgb, var(--accent) 38%, transparent)); }
    body.lights-off .brand-logo .mg-word { fill: #F4F4F0; }
    body.lights-off .brand-logo .mg-facets, body.lights-off .brand-logo .mg-tagline { fill: var(--accent); }

    /* Widescreen 2-column editorial split: tree left; greeting centered in upper-middle sky & logo anchored cleanly above snowdrifts */
    @media (min-aspect-ratio: 5/4) and (min-width: 780px) {
      .tree-star-anchor { left: ${motif === 'crystal-spruce' ? '28.5%' : '27%'}; top: ${motif === 'crystal-spruce' ? '14.8%' : '17.5%'}; }
      .stage { align-items: flex-end; justify-content: flex-start; padding: clamp(32px, 8vh, 84px) clamp(56px, 8vw, 120px) clamp(78px, 22vh, 200px) 0; ${motif === 'crystal-spruce' ? 'text-align: left;' : ''} }
      .content-col { width: 45%; max-width: 480px; height: 100%; ${motif === 'crystal-spruce' ? 'align-items: flex-start;' : ''} }
      ${motif === 'crystal-spruce' ? '.center-slot { justify-items: start; } .day-panel, .night-panel, .signature-lockup { align-items: flex-start; } .sign-divider-line--left { display: none; }' : ''}
      .opening-line { font-size: clamp(22px, 2.6vw, 35px); max-width: 19ch; }
      .greeting-p { font-size: clamp(14px, 1.4vw, 18px); }
      .highlight { font-size: clamp(23px, 2.65vw, 35px); max-width: 15.5ch; }
    }
  </style>
</head>
<body>
  <canvas id="star-canvas" aria-hidden="true"></canvas>
  <div class="frame-line" aria-hidden="true"></div>

  <button id="corner-toggle" class="corner-toggle" type="button" aria-label="Toggle day and night">
    <svg class="toggle-icon icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
    </svg>
    <svg class="toggle-icon icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
    </svg>
  </button>

  <div class="tree-star-anchor">
    <button id="tree-star-btn" class="tree-star-btn" type="button" aria-label="Make a wish — awaken the light">
      <svg class="tree-star-svg" viewBox="0 0 52 64" preserveAspectRatio="xMidYMid meet" fill="none" aria-hidden="true">
        <path d="${OPEN_HEX_M_PATH}" />
        <path d="${OPEN_HEX_W_PATH}" />
      </svg>
    </button>
    <button id="wish-cue-btn" class="wish-cue" type="button"><span>${escapeHtml(copy.buttonLabel || 'Make a wish...')}</span></button>
  </div>

  <main class="stage">
    <div class="content-col">
      <div class="center-slot">
        <section class="day-panel" aria-label="Opening message">
          <h1 class="opening-line">${escapeHtml(copy.openingLine)}</h1>
        </section>

        <section class="night-panel" aria-label="Holiday greeting">
          ${eyebrowMarkup}
          ${greetingBodyMarkup}
          <div class="signature-lockup reveal-item reveal-5">
            <div class="sign-divider" aria-hidden="true">
              <span class="sign-divider-line sign-divider-line--left"></span>
              <svg width="7" height="11" viewBox="0 0 16 26" fill="currentColor"><path d="M8 0L16 13L8 26L0 13Z"/></svg>
              <span class="sign-divider-line sign-divider-line--right"></span>
            </div>
            ${signOffMarkup}
            <p class="sender">${escapeHtml(copy.senderName)}</p>
          </div>
        </section>
      </div>

      <div class="brand-logo-slot">
        ${officialSvg}
      </div>
    </div>
  </main>

  <script>
    (function () {
      const canvas = document.getElementById('star-canvas');
      const ctx = canvas.getContext('2d');
      const colors = ${JSON.stringify(palette.colors)};
      const motif = ${JSON.stringify(motif)};
      const accent = ${JSON.stringify(palette.accent)};
      const secondary = ${JSON.stringify(palette.secondary)};
      const auroraTint = ${JSON.stringify(palette.auroraTint)};
      let lightsOff = false;
      let wishProgress = 0;
      let lastNow = performance.now();
      const sparks = [];
      const meteors = [];

      function smoothstep(e0, e1, x) {
        const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
        return t * t * (3 - 2 * t);
      }

      function hash(n) {
        const v = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
        return v - Math.floor(v);
      }

      const crystals = Array.from({ length: 190 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        size: 0.85 + Math.pow(Math.random(), 2.1) * 2.3,
        color: colors[i % colors.length],
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 1.15,
        brightness: 0.35 + Math.random() * 0.65,
        drift: 0.01 + Math.random() * 0.016
      }));

      const spruceGrains = Array.from({ length: 640 }, (_, i) => {
        const u = Math.pow(hash(i * 4.71 + 1.3), 0.62);
        const tf = u * 10;
        const frac = tf - Math.floor(tf);
        const sign = hash(i * 13.37 + 2.9) > 0.5 ? 1 : -1;
        const mag = Math.pow(hash(i * 9.13 + 5.7), 0.56);
        const nx = sign * mag * (0.64 + 0.36 * Math.pow(frac, 0.78));
        const edge = Math.min(1, Math.abs(nx));
        const roleRoll = hash(i * 23.17 + 7.1);
        const role = edge > 0.56 ? (roleRoll < 0.74 ? 0 : roleRoll < 0.92 ? 2 : 1) : edge < 0.34 ? (roleRoll < 0.58 ? 1 : roleRoll < 0.84 ? 2 : 0) : (roleRoll < 0.46 ? 0 : roleRoll < 0.8 ? 1 : 2);
        const sRoll = hash(i * 31.7 + 3.1);
        return {
          u, nx, edge, role,
          nyDip: Math.pow(edge, 1.35) * 0.042 * (0.35 + 0.65 * u) + (hash(i * 17.9) - 0.5) * 0.02,
          size: 0.9 + Math.pow(sRoll, 2.0) * 2.4,
          isStar: sRoll > 0.935 && (role === 1 || edge > 0.62),
          phase: hash(i * 11.1 + 8.4) * Math.PI * 2,
          speed: 0.9 + hash(i * 6.3 + 1.9) * 1.6
        };
      });

      const snowSparkles = Array.from({ length: 280 }, (_, i) => ({
        x: hash(i * 7.13 + 2.4),
        layer: i % 5 === 0 ? 0 : i % 3 === 0 ? 1 : 2,
        depth: Math.pow(hash(i * 15.7 + 9.1), 1.45),
        role: hash(i * 27.3 + 4.8) < 0.68 ? 0 : 1,
        size: 0.8 + Math.pow(hash(i * 19.1 + 6.2), 2.1) * 2.1,
        phase: hash(i * 12.7 + 3.3) * Math.PI * 2,
        speed: 0.8 + hash(i * 5.9 + 1.1) * 1.5
      }));

      function hexRgb(hex) {
        const n = parseInt(hex.replace('#', ''), 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }
      function mixHex(a, b, t) {
        const c1 = hexRgb(a), c2 = hexRgb(b);
        return 'rgb(' + Math.round(c1[0] + (c2[0] - c1[0]) * t) + ',' + Math.round(c1[1] + (c2[1] - c1[1]) * t) + ',' + Math.round(c1[2] + (c2[2] - c1[2]) * t) + ')';
      }
      const [ar, ag, ab] = hexRgb(accent);
      const [sr, sg, sb] = hexRgb(secondary);
      const [tr, tg, tb] = hexRgb(auroraTint);

      function isWideViewport() {
        return window.innerWidth >= 780 && window.innerWidth / window.innerHeight >= 1.25;
      }

      function ridgeY(u, layer, h, wide) {
        const bf = wide ? (layer === 0 ? 0.835 : layer === 1 ? 0.875 : 0.915) : (layer === 0 ? 0.865 : layer === 1 ? 0.905 : 0.94);
        const amp = h * (wide ? 0.042 : 0.028);
        if (layer === 0) return h * bf - Math.sin(u * Math.PI * 2.1 + 0.45) * amp * 0.95 - Math.cos(u * Math.PI * 3.8 - 0.8) * amp * 0.48;
        if (layer === 1) return h * bf - Math.sin(u * Math.PI * 2.6 - 0.7) * amp * 0.82 + Math.cos(u * Math.PI * 4.5 + 0.4) * amp * 0.36;
        return h * bf - Math.sin(u * Math.PI * 3.1 + 1.2) * amp * 0.72 - Math.cos(u * Math.PI * 1.7 - 0.4) * amp * 0.45;
      }

      function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      window.addEventListener('resize', resize);
      resize();

      function drawCrystal(x, y, r, color, alpha, spikes) {
        if (alpha <= 0.01) return;
        const [cr, cg, cb] = hexRgb(color);
        const haloR = r * (spikes ? 5.5 : 4.2);
        const grad = ctx.createRadialGradient(x, y, 0, x, y, haloR);
        grad.addColorStop(0, 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (alpha * 0.48).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(' + cr + ',' + cg + ',' + cb + ',0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(x, y, haloR, 0, Math.PI * 2); ctx.fill();
        if (spikes) {
          const len = r * 4.8;
          ctx.strokeStyle = 'rgba(255,255,255,' + (alpha * 0.65).toFixed(3) + ')';
          ctx.lineWidth = Math.max(0.7, r * 0.28);
          ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x + len, y); ctx.moveTo(x, y - len); ctx.lineTo(x, y + len); ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, alpha * 0.96).toFixed(2) + ')';
        ctx.beginPath();
        ctx.moveTo(x, y - r * 1.15); ctx.lineTo(x + r * 0.7, y); ctx.lineTo(x, y + r * 1.15); ctx.lineTo(x - r * 0.7, y);
        ctx.closePath(); ctx.fill();
      }

      function drawDayTree(cx, topY, botY, maxR, dayA) {
        const treeH = botY - topY;
        const gnd = ctx.createRadialGradient(cx, botY + 4, maxR * 0.08, cx, botY + 4, maxR * 1.15);
        gnd.addColorStop(0, 'rgba(16,24,32,' + (dayA * 0.11).toFixed(3) + ')');
        gnd.addColorStop(1, 'rgba(16,24,32,0)');
        ctx.fillStyle = gnd;
        ctx.beginPath(); ctx.ellipse(cx, botY + 4, maxR * 1.1, maxR * 0.16, 0, 0, Math.PI * 2); ctx.fill();

        const layers = 5;
        for (let i = 0; i < layers; i++) {
          const tTop = i === 0 ? 0 : (i * 0.72) / layers;
          const tBot = Math.min(1, (i + 1.08) / (layers + 0.08));
          const y0 = topY + tTop * treeH;
          const y1 = topY + tBot * treeH;
          const hw = Math.pow((i + 1) / layers, 0.94) * maxR;
          const dip = hw * 0.14;
          const fg = ctx.createLinearGradient(cx - hw, y0, cx + hw, y1);
          fg.addColorStop(0, 'rgba(16,24,32,' + (dayA * (0.045 + i * 0.008)).toFixed(3) + ')');
          fg.addColorStop(0.5, 'rgba(22,34,44,' + (dayA * (0.095 + i * 0.012)).toFixed(3) + ')');
          fg.addColorStop(1, 'rgba(16,24,32,' + (dayA * (0.04 + i * 0.006)).toFixed(3) + ')');
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.moveTo(cx, y0); ctx.lineTo(cx + hw, y1); ctx.quadraticCurveTo(cx, y1 - dip, cx - hw, y1); ctx.closePath(); ctx.fill();

          ctx.strokeStyle = 'rgba(16,24,32,' + (dayA * 0.24).toFixed(3) + ')';
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.moveTo(cx - hw, y1); ctx.quadraticCurveTo(cx, y1 - dip * 1.35, cx + hw, y1); ctx.stroke();

          ctx.fillStyle = 'rgba(16,24,32,' + (dayA * 0.28).toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(cx - hw * 0.94, y1 - dip * 0.12, 1.6, 0, Math.PI * 2);
          ctx.arc(cx + hw * 0.94, y1 - dip * 0.12, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(16,24,32,' + (dayA * 0.22).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cx, topY - 4); ctx.lineTo(cx, botY + 2); ctx.stroke();
      }

      function drawCrystalSpruceHtml(w, h, minDim, wide, starX, starY, darkness, treeCascade, skyCascade, t) {
        const dayA = 1 - darkness;
        const sf = minDim / 1080;
        const skyGrad = ctx.createLinearGradient(0, 0, w * 0.6, h);
        skyGrad.addColorStop(0, mixHex('#C7BEB2', '#020B12', darkness));
        skyGrad.addColorStop(0.54, mixHex('#E7E0D6', '#041A24', darkness));
        skyGrad.addColorStop(1, mixHex('#D7D0C5', '#01070C', darkness));
        ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, w, h);

        if (dayA > 0.01) {
          ctx.save();
          const beams = [
            { x0: -w * 0.08, y0: h * 0.04, x1: w * 0.48, y1: h * 0.78, lw: minDim * 0.19, op: 0.28 },
            { x0: w * 0.06, y0: -h * 0.06, x1: w * 0.56, y1: h * 0.62, lw: minDim * 0.14, op: 0.22 }
          ];
          beams.forEach(function (bm) {
            const bg = ctx.createLinearGradient(bm.x0, bm.y0, bm.x1, bm.y1);
            bg.addColorStop(0, 'rgba(255,245,222,' + (dayA * bm.op).toFixed(3) + ')');
            bg.addColorStop(1, 'rgba(255,248,232,0)');
            ctx.strokeStyle = bg; ctx.lineWidth = bm.lw; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(bm.x0, bm.y0); ctx.lineTo(bm.x1, bm.y1); ctx.stroke();
          });
          ctx.restore();
        }

        if (skyCascade > 0.01) {
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          [0.24, 0.34, 0.18].forEach(function (yb, idx) {
            ctx.beginPath();
            for (let i = 0; i <= 28; i++) {
              const u = i / 28;
              const y = h * (yb - u * 0.13) + Math.sin(u * Math.PI * (1.4 + idx * 0.35) + t * (idx % 2 === 0 ? 0.24 : -0.19) + idx) * h * 0.045;
              if (i === 0) ctx.moveTo(u * w, y); else ctx.lineTo(u * w, y);
            }
            for (let i = 28; i >= 0; i--) {
              const u = i / 28;
              const y = h * (yb - u * 0.13) + Math.sin(u * Math.PI * (1.4 + idx * 0.35) + t * (idx % 2 === 0 ? 0.24 : -0.19) + idx) * h * 0.045 - h * 0.18 * (0.4 + 0.6 * Math.sin(u * Math.PI));
              ctx.lineTo(u * w, y);
            }
            ctx.closePath();
            const agd = ctx.createLinearGradient(0, h * 0.02, 0, h * 0.42);
            agd.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
            agd.addColorStop(0.75, 'rgba(' + (idx === 1 ? tr : ar) + ',' + (idx === 1 ? tg : ag) + ',' + (idx === 1 ? tb : ab) + ',' + (skyCascade * (0.26 - idx * 0.05)).toFixed(3) + ')');
            agd.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
            ctx.fillStyle = agd; ctx.fill();
          });
          ctx.restore();

          crystals.forEach(function (c, i) {
            if (c.y > 0.85) return;
            const dist = Math.min(1, Math.hypot(c.x - starX / w, c.y - starY / h) / 1.15);
            const wake = smoothstep(dist * 0.56, dist * 0.56 + 0.32, skyCascade);
            if (wake <= 0.01) return;
            const pulse = 0.55 + 0.45 * Math.sin(t * c.speed + c.phase);
            drawCrystal(c.x * w, c.y * h, c.size * 0.85, i % 3 === 0 ? secondary : accent, wake * c.brightness * pulse * 0.8, i % 36 === 0);
          });
        }

        function drawHill(layer) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(0, h);
          for (let i = 0; i <= 36; i++) { const u = i / 36; ctx.lineTo(u * w, ridgeY(u, layer, h, wide)); }
          ctx.lineTo(w, h); ctx.closePath();
          const hg = ctx.createLinearGradient(0, h * 0.78, 0, h);
          hg.addColorStop(0, mixHex(layer === 2 ? '#FFFFFF' : '#F7F3EC', layer === 2 ? '#0B3344' : '#07222F', darkness));
          hg.addColorStop(0.4, mixHex('#E4DDD2', '#041621', darkness));
          hg.addColorStop(1, mixHex('#C6BEB2', '#01070C', darkness));
          ctx.fillStyle = hg; ctx.fill();
          ctx.beginPath();
          for (let i = 0; i <= 36; i++) { const u = i / 36; const y = ridgeY(u, layer, h, wide); if (i === 0) ctx.moveTo(u * w, y); else ctx.lineTo(u * w, y); }
          if (dayA > 0.02) { ctx.strokeStyle = 'rgba(255,252,244,' + (dayA * (layer === 2 ? 0.9 : 0.6)).toFixed(3) + ')'; ctx.lineWidth = layer === 2 ? 2.8 : 1.8; ctx.stroke(); }
          const rGlow = smoothstep(0.45, 0.95, treeCascade);
          if (rGlow > 0.02) { ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (rGlow * (layer === 2 ? 0.48 : 0.25)).toFixed(3) + ')'; ctx.lineWidth = layer === 2 ? 2.4 : 1.5; ctx.stroke(); }
          ctx.restore();
        }
        drawHill(0); drawHill(1);

        const topY = starY + 19 * Math.max(0.75, sf);
        const botY = wide ? h * 0.895 : h * 0.46;
        const treeH = botY - topY;
        const maxR = minDim * (wide ? 0.335 : 0.235);

        for (let tier = 0; tier < 10; tier++) {
          const t0 = tier === 0 ? 0 : (tier * 0.84) / 10;
          const t1 = Math.min(1, (tier + 1.18) / 10.18);
          const y0 = topY + t0 * treeH, y1 = topY + t1 * treeH;
          const hw = Math.pow((tier + 1) / 10, 0.96) * maxR, droop = hw * 0.18;
          ctx.beginPath();
          ctx.moveTo(starX, y0);
          ctx.quadraticCurveTo(starX + hw * 0.48, y0 + (y1 - y0) * 0.56, starX + hw, y1 + droop * 0.32);
          ctx.quadraticCurveTo(starX + hw * 0.62, y1 + droop * 0.04, starX + hw * 0.35, y1 + droop * 0.42);
          ctx.quadraticCurveTo(starX, y1 - droop * 0.14, starX - hw * 0.35, y1 + droop * 0.42);
          ctx.quadraticCurveTo(starX - hw * 0.62, y1 + droop * 0.04, starX - hw, y1 + droop * 0.32);
          ctx.quadraticCurveTo(starX - hw * 0.48, y0 + (y1 - y0) * 0.56, starX, y0);
          ctx.closePath();
          if (dayA > 0.02) {
            const dg = ctx.createLinearGradient(starX - hw, y0, starX + hw, y1);
            dg.addColorStop(0, 'rgba(255,253,248,' + (dayA * 0.86).toFixed(3) + ')');
            dg.addColorStop(0.55, 'rgba(220,212,200,' + (dayA * 0.78).toFixed(3) + ')');
            dg.addColorStop(1, 'rgba(84,80,76,' + (dayA * 0.48).toFixed(3) + ')');
            ctx.fillStyle = dg; ctx.fill();
            ctx.strokeStyle = 'rgba(255,252,244,' + (dayA * 0.7).toFixed(3) + ')'; ctx.lineWidth = 1.1; ctx.stroke();
          }
          if (darkness > 0.02) {
            ctx.fillStyle = 'rgba(4,16,24,' + (darkness * 0.92).toFixed(3) + ')'; ctx.fill();
            const tw = smoothstep(((tier + 0.5) / 10) * 0.64, ((tier + 0.5) / 10) * 0.64 + 0.26, treeCascade);
            if (tw > 0.01) {
              const eg = ctx.createLinearGradient(starX - hw, y1, starX + hw, y1);
              eg.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (tw * 0.6).toFixed(3) + ')');
              eg.addColorStop(0.5, 'rgba(' + sr + ',' + sg + ',' + sb + ',' + (tw * 0.48).toFixed(3) + ')');
              eg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (tw * 0.6).toFixed(3) + ')');
              ctx.strokeStyle = eg; ctx.lineWidth = 1.4; ctx.stroke();
            }
          }
        }

        const fl = ctx.createRadialGradient(starX, topY, 0, starX, topY, 38);
        fl.addColorStop(0, 'rgba(255,255,255,' + Math.max(dayA * 0.6, darkness * 0.92).toFixed(2) + ')');
        fl.addColorStop(0.4, darkness > 0.4 ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.5)' : 'rgba(255,240,198,0.5)');
        fl.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = fl; ctx.beginPath(); ctx.arc(starX, topY, 38, 0, Math.PI * 2); ctx.fill();

        spruceGrains.forEach(function (g, i) {
          const cw = Math.pow(g.u, 0.96) * maxR;
          const px = starX + g.nx * cw;
          const py = topY + g.u * treeH + g.nyDip * treeH;
          const tw = 0.56 + 0.44 * Math.sin(t * g.speed + g.phase);
          if (dayA > 0.03) {
            ctx.fillStyle = g.role === 1 ? 'rgba(255,232,174,' + (dayA * (0.48 + 0.44 * tw)).toFixed(3) + ')' : g.edge > 0.52 || g.role === 0 ? 'rgba(255,254,250,' + (dayA * (0.58 + 0.38 * tw)).toFixed(3) + ')' : 'rgba(96,94,90,' + (dayA * 0.34).toFixed(3) + ')';
            ctx.beginPath(); ctx.arc(px, py, g.size * (0.68 + 0.32 * tw), 0, Math.PI * 2); ctx.fill();
          }
          if (treeCascade > 0.01) {
            const st = g.u * 0.68 + hash(i * 19.7) * 0.07;
            const wk = smoothstep(st, st + 0.22, treeCascade);
            if (wk <= 0.01) return;
            const flare = Math.sin(wk * Math.PI) * (1 - smoothstep(0.92, 1, treeCascade));
            const col = flare > 0.48 ? '#FFF8DC' : g.role === 0 ? accent : g.role === 1 ? secondary : '#DDFDFF';
            drawCrystal(px, py, g.size * (1 + flare * 0.5), col, Math.min(1, wk * tw + flare * 0.35), g.isStar || flare > 0.55);
          }
        });

        drawHill(2);
        const driftW = smoothstep(0.52, 0.96, treeCascade);
        snowSparkles.forEach(function (sp) {
          const ry = ridgeY(sp.x, sp.layer, h, wide);
          const py = ry + sp.depth * (h - ry) * 0.92;
          const px = sp.x * w;
          const tw = 0.42 + 0.58 * Math.sin(t * sp.speed + sp.phase);
          if (dayA > 0.04) {
            ctx.fillStyle = sp.role === 1 ? 'rgba(255,238,194,' + (dayA * tw * 0.78).toFixed(3) + ')' : 'rgba(255,255,255,' + (dayA * tw * 0.9).toFixed(3) + ')';
            ctx.beginPath(); ctx.arc(px, py, sp.size * 0.85, 0, Math.PI * 2); ctx.fill();
          }
          if (driftW > 0.02) {
            const d = Math.abs(sp.x - starX / w);
            const lw = smoothstep(d * 0.52, d * 0.52 + 0.38, driftW);
            if (lw > 0.01) drawCrystal(px, py, sp.size * 0.85, sp.role === 0 ? accent : secondary, lw * tw * 0.88, false);
          }
        });
      }

      function spawnSparks(px, py, count) {
        const now = performance.now() * 0.001;
        for (let i = 0; i < count; i++) {
          sparks.push({
            x: px + (Math.random() - 0.5) * 0.018,
            y: py + (Math.random() - 0.5) * 0.018,
            vx: (Math.random() - 0.5) * 0.028,
            vy: -0.01 - Math.random() * 0.026,
            born: now,
            life: 1.1 + Math.random() * 0.9,
            size: 1.3 + Math.random() * 1.9,
            color: colors[Math.floor(Math.random() * colors.length)]
          });
        }
        if (sparks.length > 150) sparks.splice(0, sparks.length - 150);
      }

      function drawHeroWishShootingStarHtml(w, h, wide, wp, t) {
        if (wp <= 0.008 || wp >= 0.92) return;
        const flightU = smoothstep(0.01, 0.36, wp);
        const trailFade = 1 - smoothstep(0.56, 0.9, wp);
        if (flightU <= 0.005 || trailFade <= 0.005) return;
        const sf = Math.min(w, h) / 900;
        const p0x = w * (wide ? 0.94 : 0.96), p0y = h * (wide ? 0.08 : 0.055);
        const p1x = w * (wide ? 0.54 : 0.52), p1y = h * (wide ? 0.025 : 0.012);
        const p2x = w * (wide ? 0.05 : 0.04), p2y = h * (wide ? 0.25 : 0.21);
        function evalArc(u) {
          const inv = 1 - u;
          return { x: inv * inv * p0x + 2 * inv * u * p1x + u * u * p2x, y: inv * inv * p0y + 2 * inv * u * p1y + u * u * p2y };
        }
        ctx.save();
        for (let i = 0; i < 60; i++) {
          const pu = 0.025 + (i / 59) * 0.94;
          if (flightU < pu) continue;
          const age = Math.max(0, wp - (0.01 + pu * 0.35));
          const lf = Math.max(0, 1 - age / 0.58) * trailFade;
          if (lf <= 0.01) continue;
          const base = evalArc(pu);
          const h1 = hash(i * 17.3 + 4.1), h2 = hash(i * 29.7 + 9.3), h3 = hash(i * 43.1 + 1.7);
          const px = base.x + (h1 - 0.5) * 30 * sf * (0.25 + age * 2.2);
          const py = base.y + (h2 - 0.32) * 24 * sf * (0.25 + age * 2.0) + age * 44 * sf;
          const tw = 0.52 + 0.48 * Math.sin(t * (4.2 + h3 * 4.5) + i * 1.9);
          const al = Math.min(1, lf * tw * (0.68 + h3 * 0.45));
          const sz = (1.2 + h3 * 2.3) * Math.max(0.75, sf) * (0.65 + 0.35 * lf);
          const col = i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? secondary : accent;
          drawCrystal(px, py, sz, col, al, i % 5 === 0);
        }
        if (flightU > 0.01 && flightU < 0.995) {
          const ha = Math.sin(flightU * Math.PI);
          const tLen = 0.34 * Math.sin(Math.min(1, flightU * 1.25) * Math.PI * 0.5);
          const tStart = Math.max(0, flightU - tLen);
          ctx.lineCap = 'round';
          for (let s = 0; s < 16; s++) {
            const a = evalArc(tStart + (s / 16) * (flightU - tStart));
            const b = evalArc(tStart + ((s + 1) / 16) * (flightU - tStart));
            const fr = (s + 1) / 16;
            ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (fr * fr * ha * 0.44).toFixed(3) + ')';
            ctx.lineWidth = (1.4 + fr * 9.5) * Math.max(0.75, sf);
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            ctx.strokeStyle = 'rgba(' + sr + ',' + sg + ',' + sb + ',' + (fr * fr * ha * 0.74).toFixed(3) + ')';
            ctx.lineWidth = (0.8 + fr * 4.4) * Math.max(0.75, sf);
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            ctx.strokeStyle = 'rgba(255,255,255,' + (fr * fr * fr * ha * 0.96).toFixed(3) + ')';
            ctx.lineWidth = (0.5 + fr * 2.0) * Math.max(0.75, sf);
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
          const head = evalArc(flightU);
          const hr = 42 * Math.max(0.75, sf);
          const hg = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, hr);
          hg.addColorStop(0, 'rgba(255,255,255,' + (ha * 0.98).toFixed(3) + ')');
          hg.addColorStop(0.26, 'rgba(' + sr + ',' + sg + ',' + sb + ',' + (ha * 0.72).toFixed(3) + ')');
          hg.addColorStop(0.56, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (ha * 0.34).toFixed(3) + ')');
          hg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(head.x, head.y, hr, 0, Math.PI * 2); ctx.fill();
          const fl = 24 * Math.max(0.75, sf) * ha;
          ctx.strokeStyle = 'rgba(255,255,255,' + (ha * 0.92).toFixed(3) + ')';
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(head.x - fl, head.y); ctx.lineTo(head.x + fl, head.y); ctx.moveTo(head.x, head.y - fl * 0.78); ctx.lineTo(head.x, head.y + fl * 0.78); ctx.stroke();
        }
        ctx.restore();
      }

      function setNightMode(next) {
        lightsOff = next;
        document.body.classList.toggle('lights-off', lightsOff);
        if (lightsOff) {
          const wide = isWideViewport();
          spawnSparks(wide ? (motif === 'crystal-spruce' ? 0.285 : 0.27) : 0.5, wide ? (motif === 'crystal-spruce' ? 0.148 : 0.175) : 0.135, 22);
        }
      }

      document.getElementById('corner-toggle').addEventListener('click', function () { setNightMode(!lightsOff); });
      document.getElementById('tree-star-btn').addEventListener('click', function () { setNightMode(!lightsOff); });
      document.getElementById('wish-cue-btn').addEventListener('click', function () { setNightMode(true); });

      window.addEventListener('pointermove', function (e) {
        if (!lightsOff) return;
        spawnSparks(e.clientX / window.innerWidth, e.clientY / window.innerHeight, 2);
      });

      window.addEventListener('click', function (e) {
        if (e.target.closest('button')) return;
        const nextOff = !lightsOff;
        if (nextOff) {
          const x = e.clientX / window.innerWidth;
          const y = e.clientY / window.innerHeight;
          spawnSparks(x, y, 12);
        }
        setNightMode(nextOff);
      });

      function frame(now) {
        const dt = Math.min(0.05, (now - lastNow) * 0.001);
        lastNow = now;
        const t = now * 0.001;
        if (lightsOff) {
          wishProgress = Math.min(1, wishProgress + dt / 4.2);
        } else {
          wishProgress = Math.max(0, wishProgress - dt / 1.1);
        }

        const darkness = smoothstep(0.18, 0.56, wishProgress);
        const treeCascade = smoothstep(0.3, 0.84, wishProgress);
        const skyCascade = smoothstep(0.34, 0.92, wishProgress);

        const w = window.innerWidth;
        const h = window.innerHeight;
        const minDim = Math.min(w, h);
        const wide = isWideViewport();
        const starNormX = wide ? (motif === 'crystal-spruce' ? 0.285 : 0.27) : 0.5;
        const starNormY = wide ? (motif === 'crystal-spruce' ? 0.148 : 0.175) : (motif === 'crystal-spruce' ? 0.132 : 0.14);
        const starX = starNormX * w;
        const starY = starNormY * h;
        ctx.clearRect(0, 0, w, h);

        if (motif === 'crystal-spruce') {
          drawCrystalSpruceHtml(w, h, minDim, wide, starX, starY, darkness, treeCascade, skyCascade, t);
        } else if (darkness < 0.94) {
          const dayA = 1 - darkness;
          const topY = starY + 20;
          const botY = wide ? h * 0.84 : h * 0.455;
          const maxR = minDim * (wide ? 0.26 : 0.21);
          drawDayTree(starX, topY, botY, maxR, dayA);
          const warm = ctx.createRadialGradient(starX, starY, 2, starX, starY, 58);
          warm.addColorStop(0, 'rgba(' + sr + ',' + sg + ',' + sb + ',' + (dayA * 0.28).toFixed(3) + ')');
          warm.addColorStop(0.4, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dayA * 0.13).toFixed(3) + ')');
          warm.addColorStop(1, 'rgba(16,24,32,0)');
          ctx.fillStyle = warm; ctx.beginPath(); ctx.arc(starX, starY, 58, 0, Math.PI * 2); ctx.fill();
          for (let ring = 0; ring < 2; ring++) {
            const rw = (t * 0.36 + ring * 0.5) % 1;
            ctx.strokeStyle = 'rgba(16,24,32,' + (dayA * (1 - rw) * (1 - rw) * 0.2).toFixed(3) + ')';
            ctx.beginPath(); ctx.arc(starX, starY, 24 + rw * 42, 0, Math.PI * 2); ctx.stroke();
          }
        }

        const waveP = smoothstep(0.2, 0.68, wishProgress);
        if (waveP > 0.01 && waveP < 0.99) {
          const curR = waveP * Math.hypot(w, h) * 0.95;
          const ra = Math.sin(waveP * Math.PI) * 0.78;
          const rg = ctx.createRadialGradient(starX, starY, Math.max(0, curR - 90), starX, starY, curR + 26);
          rg.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          rg.addColorStop(0.85, 'rgba(255,255,255,' + (ra * 0.65).toFixed(3) + ')');
          rg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = rg;
          ctx.beginPath(); ctx.arc(starX, starY, curR + 26, 0, Math.PI * 2); ctx.fill();
        }

        drawHeroWishShootingStarHtml(w, h, wide, wishProgress, t);

        if (wishProgress > 0.02) {
          if (motif !== 'crystal-spruce' && skyCascade > 0.01) {
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            ctx.beginPath();
            for (let i = 0; i <= 24; i++) {
              const u = i / 24;
              const y = h * 0.22 + Math.sin(u * Math.PI * 1.8 + t * 0.28) * h * 0.05;
              if (i === 0) ctx.moveTo(u * w, y); else ctx.lineTo(u * w, y);
            }
            for (let i = 24; i >= 0; i--) {
              const u = i / 24;
              const y = h * 0.22 + Math.sin(u * Math.PI * 1.8 + t * 0.28) * h * 0.05 - h * 0.22 * Math.sin(u * Math.PI);
              ctx.lineTo(u * w, y);
            }
            ctx.closePath();
            const agd = ctx.createLinearGradient(0, h * 0.02, 0, h * 0.28);
            agd.addColorStop(0, 'rgba(' + tr + ',' + tg + ',' + tb + ',0)');
            agd.addColorStop(0.8, 'rgba(' + tr + ',' + tg + ',' + tb + ',' + (skyCascade * 0.16).toFixed(3) + ')');
            agd.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
            ctx.fillStyle = agd; ctx.fill(); ctx.restore();

            crystals.forEach(function (c, i) {
              const dist = Math.min(1, Math.hypot(c.x - starNormX, c.y - starNormY) / 1.15);
              const wake = smoothstep(dist * 0.62, dist * 0.62 + 0.3, skyCascade);
              if (wake <= 0.01) return;
              const pulse = 0.58 + 0.42 * Math.sin(t * c.speed + c.phase);
              const py = i % 3 === 0 ? (c.y + t * c.drift) % 1 : c.y;
              drawCrystal(c.x * w, py * h, c.size, c.color, wake * c.brightness * pulse, i % 32 === 0);
            });
          }

          const hG = ctx.createRadialGradient(starX, starY, 0, starX, starY, 72);
          hG.addColorStop(0, 'rgba(255,255,255,' + (darkness * 0.56).toFixed(2) + ')');
          hG.addColorStop(0.35, 'rgba(' + sr + ',' + sg + ',' + sb + ',' + (darkness * 0.34).toFixed(2) + ')');
          hG.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = hG; ctx.beginPath(); ctx.arc(starX, starY, 72, 0, Math.PI * 2); ctx.fill();

          if (motif !== 'hex-portal' && motif !== 'crystal-spruce') {
            const topY = starY + 20;
            const baseY = wide ? h * 0.84 : h * 0.455;
            const maxR = minDim * (wide ? 0.26 : 0.21);
            const spin = t * 0.38;
            if (motif === 'snowglobe-orb') {
              const orbR = minDim * (wide ? 0.31 : 0.21);
              ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (smoothstep(0.2, 0.7, treeCascade) * 0.4).toFixed(3) + ')';
              ctx.lineWidth = 1.6;
              ctx.beginPath(); ctx.arc(starX, starY + orbR * 0.62, orbR, 0, Math.PI * 2); ctx.stroke();
            }
            for (let i = 0; i < 168; i++) {
              const u = (i + 0.5) / 168;
              const wake = smoothstep(u * 0.68, u * 0.68 + 0.22, treeCascade);
              if (wake <= 0.01) continue;
              const flare = Math.sin(wake * Math.PI) * (1 - smoothstep(0.92, 1.0, treeCascade));
              const arm = i % 2;
              const ang = u * Math.PI * 2 * (arm === 0 ? 4.4 : 3.6) + arm * Math.PI + spin;
              const r = Math.pow(u, 0.94) * maxR * (0.86 + 0.14 * wake);
              const z = Math.cos(ang);
              const depth = 0.45 + 0.55 * ((z + 1) * 0.5);
              const px = starX + Math.sin(ang) * r;
              const py = topY + u * (baseY - topY) + z * r * 0.14 - (1 - wake) * 7;
              const isOrn = i % 12 === 0 && z > 0.15;
              const tw = 0.65 + 0.35 * Math.sin(t * 1.6 + i);
              drawCrystal(px, py, (isOrn ? 2.6 : 1.45) * depth * (1 + flare * 0.55), flare > 0.45 || isOrn ? secondary : colors[i % colors.length], Math.min(1, wake * depth * tw + flare * 0.35), isOrn || flare > 0.5);
            }
          }

          const autoU = ((t + 1.2) % 6.8) / 1.3;
          const allMeteors = meteors.slice();
          if (skyCascade > 0.4 && autoU >= 0 && autoU <= 1) {
            allMeteors.push({ x0: 0.15, y0: 0.12, dx: 0.36, dy: 0.14, born: t - autoU * 1.3, dur: 1.3, color: secondary });
          }
          allMeteors.forEach(function (m) {
            const u = (t - m.born) / m.dur;
            if (u <= 0 || u >= 1) return;
            const hx = (m.x0 + m.dx * u) * w, hy = (m.y0 + m.dy * u) * h;
            const tl = 0.14 * Math.sin(u * Math.PI);
            const tx = (m.x0 + m.dx * Math.max(0, u - tl)) * w, ty = (m.y0 + m.dy * Math.max(0, u - tl)) * h;
            const fade = Math.sin(u * Math.PI) * skyCascade;
            const grad = ctx.createLinearGradient(tx, ty, hx, hy);
            grad.addColorStop(0, 'rgba(255,255,255,0)');
            grad.addColorStop(1, 'rgba(255,255,255,' + fade.toFixed(2) + ')');
            ctx.strokeStyle = grad; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
            drawCrystal(hx, hy, 2.5, m.color, fade, true);
          });

          for (let i = sparks.length - 1; i >= 0; i--) {
            const sp = sparks[i];
            const age = t - sp.born;
            if (age > sp.life) { sparks.splice(i, 1); continue; }
            const u = age / sp.life;
            drawCrystal((sp.x + sp.vx * age) * w, (sp.y + sp.vy * age) * h, sp.size * (1 - u * 0.4), sp.color, (1 - u) * (1 - u) * Math.max(darkness, 0.5), sp.size > 2.2);
          }

          const scrimX = wide ? w * 0.7 : w * 0.5;
          const scrimY = wide ? h * 0.52 : h * 0.7;
          const scrim = ctx.createRadialGradient(scrimX, scrimY, minDim * 0.08, scrimX, scrimY, minDim * 0.52);
          scrim.addColorStop(0, 'rgba(2,11,18,' + (skyCascade * 0.52).toFixed(2) + ')');
          scrim.addColorStop(1, 'rgba(2,11,18,0)');
          ctx.fillStyle = scrim; ctx.fillRect(0, 0, w, h);
        }

        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    })();
  </script>
</body>
</html>`;
}
