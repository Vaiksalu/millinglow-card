import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  Mail,
  Moon,
  RotateCcw,
  Sun,
} from 'lucide-react';
import {
  GeometricWordmarkGroup,
  Group6LogoGroup,
  OPEN_HEX_M_PATH,
  OPEN_HEX_W_PATH,
} from './GeometricTypography';
import {
  downloadSvgElement,
  getGlowHex,
  getLogoInkHex,
  getNightSurfaceHex,
  GLOW_ACCENTS,
  GlowAccent,
  LogoInkTone,
  NightSurface,
} from './MillionGlowLogos';

export type SignatureLogoVariant =
  | 'horizontal'
  | 'horizontal-tagline'
  | 'stacked'
  | 'icon'
  | 'interlocked';

export type SignatureSurfaceMode =
  | 'dark-card'
  | 'white-card'
  | 'transparent-dark'
  | 'transparent-light';

type SignatureLayoutStyle = 'stacked-block' | 'side-by-side';

interface EmailSignatureLogoKitProps {
  glowAccent: GlowAccent;
  onChangeGlowAccent: (accent: GlowAccent) => void;
  nightSurface: NightSurface;
  logoInk: LogoInkTone;
  onChangeLogoInk: (ink: LogoInkTone) => void;
  defaultEmail?: string;
  defaultCompany?: string;
}

interface VariantMeta {
  id: SignatureLogoVariant;
  label: string;
  hint: string;
  viewBox: [number, number, number, number];
  defaultWidthPx: number;
}

const VARIANT_SPECS: VariantMeta[] = [
  {
    id: 'horizontal',
    label: 'Põhilogo',
    hint: 'Klassikaline horisontaalne',
    viewBox: [0, 0, 420, 92],
    defaultWidthPx: 180,
  },
  {
    id: 'horizontal-tagline',
    label: 'Logo + loosung',
    hint: 'AWAKE THE NIGHT',
    viewBox: [0, 0, 420, 108],
    defaultWidthPx: 196,
  },
  {
    id: 'stacked',
    label: 'Vertikaalne',
    hint: 'Märk teksti kohal',
    viewBox: [0, 0, 340, 176],
    defaultWidthPx: 156,
  },
  {
    id: 'icon',
    label: 'Ikoonimärk',
    hint: 'Veerupäis · 1:1',
    viewBox: [0, 0, 104, 104],
    defaultWidthPx: 54,
  },
  {
    id: 'interlocked',
    label: 'GLO ★ ILLION',
    hint: 'Kompaktne lukustus',
    viewBox: [0, 0, 286, 106],
    defaultWidthPx: 150,
  },
];

const SURFACE_MODES: {
  id: SignatureSurfaceMode;
  label: string;
  note: string;
}[] = [
  {
    id: 'dark-card',
    label: 'Must kaart',
    note: 'Töötab kindlalt nii heledas kui tumedas postkastis',
  },
  {
    id: 'white-card',
    label: 'Valge kaart',
    note: 'Kaitseb tumedat logo Dark Mode ümberpööramise eest',
  },
  {
    id: 'transparent-dark',
    label: 'Läbipaistev (tume)',
    note: 'Rangelt monokroomne hele-tausta PNG',
  },
  {
    id: 'transparent-light',
    label: 'Läbipaistev (hele)',
    note: 'Tumedate e-kirjade ja uudiskirjade jaoks',
  },
];

const WIDTH_PRESETS = [140, 180, 220, 260];
const ICON_WIDTH_PRESETS = [44, 54, 68, 84];

interface SignatureLogoSvgProps {
  variant: SignatureLogoVariant;
  surfaceMode: SignatureSurfaceMode;
  glowAccent: GlowAccent;
  nightSurface: NightSurface;
  logoInk: LogoInkTone;
  className?: string;
  width?: number;
  height?: number;
}

const SignatureLogoSvg: React.FC<SignatureLogoSvgProps> = ({
  variant,
  surfaceMode,
  glowAccent,
  nightSurface,
  logoInk,
  className = '',
  width,
  height,
}) => {
  const spec = VARIANT_SPECS.find((v) => v.id === variant) ?? VARIANT_SPECS[0];
  const [vx, vy, vw, vh] = spec.viewBox;

  const isDarkLogo =
    surfaceMode === 'dark-card' || surfaceMode === 'transparent-light';
  const hasCard = surfaceMode === 'dark-card' || surfaceMode === 'white-card';

  const cardBg =
    surfaceMode === 'dark-card'
      ? getNightSurfaceHex(nightSurface)
      : '#FFFFFF';
  const cardBorder =
    surfaceMode === 'dark-card'
      ? 'rgba(255,255,255,0.12)'
      : 'rgba(16,24,32,0.14)';

  const darkInkHex = getLogoInkHex(logoInk);
  const wordFill = isDarkLogo ? '#F4F4F0' : darkInkHex;
  // Strict Million Glow rule: light/monochrome surfaces NEVER use a cyan/colored accent
  const emblemFill = isDarkLogo ? getGlowHex(glowAccent, 'night') : darkInkHex;
  const taglineFill = isDarkLogo ? getGlowHex(glowAccent, 'night') : darkInkHex;
  const taglineOpacity = isDarkLogo ? 0.94 : 0.68;

  const cornerRadius = variant === 'icon' ? 18 : 14;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`${vx} ${vy} ${vw} ${vh}`}
      width={width}
      height={height}
      className={className}
      role="img"
      aria-label={`Million Glow e-posti signatuuri logo — ${spec.label}`}
      shapeRendering="geometricPrecision"
    >
      {hasCard && (
        <rect
          x="1"
          y="1"
          width={vw - 2}
          height={vh - 2}
          rx={cornerRadius}
          fill={cardBg}
          stroke={cardBorder}
          strokeWidth="1.5"
        />
      )}

      {variant === 'horizontal' && (
        <g>
          <g transform="translate(26, 17.5) scale(0.89)" fill={emblemFill}>
            <path d={OPEN_HEX_M_PATH} />
            <path d={OPEN_HEX_W_PATH} />
          </g>
          <GeometricWordmarkGroup
            fill={wordFill}
            transform="translate(96, 33.5) scale(1.05)"
          />
        </g>
      )}

      {variant === 'horizontal-tagline' && (
        <g>
          <g transform="translate(26, 20) scale(1.06)" fill={emblemFill}>
            <path d={OPEN_HEX_M_PATH} />
            <path d={OPEN_HEX_W_PATH} />
          </g>
          <GeometricWordmarkGroup
            fill={wordFill}
            transform="translate(102, 27) scale(1.03)"
          />
          <text
            x="103"
            y="76"
            fill={taglineFill}
            fillOpacity={taglineOpacity}
            fontFamily="Montserrat, 'Avenir Next', 'Century Gothic', 'Segoe UI', Arial, sans-serif"
            fontSize="12.5"
            fontWeight="600"
            letterSpacing="4.6"
          >
            AWAKE THE NIGHT
          </text>
        </g>
      )}

      {variant === 'stacked' && (
        <g>
          <g transform="translate(141, 18) scale(1.12)" fill={emblemFill}>
            <path d={OPEN_HEX_M_PATH} />
            <path d={OPEN_HEX_W_PATH} />
          </g>
          <GeometricWordmarkGroup
            fill={wordFill}
            transform="translate(34, 108) scale(0.96)"
          />
          <text
            x="170"
            y="154"
            textAnchor="middle"
            fill={taglineFill}
            fillOpacity={taglineOpacity}
            fontFamily="Montserrat, 'Avenir Next', 'Century Gothic', 'Segoe UI', Arial, sans-serif"
            fontSize="11.5"
            fontWeight="600"
            letterSpacing="4.4"
          >
            AWAKE THE NIGHT
          </text>
        </g>
      )}

      {variant === 'icon' && (
        <g transform="translate(26, 20) scale(1)" fill={emblemFill}>
          <path d={OPEN_HEX_M_PATH} />
          <path d={OPEN_HEX_W_PATH} />
        </g>
      )}

      {variant === 'interlocked' && (
        <Group6LogoGroup
          wordFill={wordFill}
          hexFill={emblemFill}
          transform="translate(31.5, 21)"
        />
      )}
    </svg>
  );
};

async function renderSvgToPng(
  svgElement: SVGSVGElement,
  displayWidthPx: number,
  pixelRatio = 3
): Promise<{
  dataUrl: string;
  blob: Blob;
  displayWidth: number;
  displayHeight: number;
  exportWidth: number;
  exportHeight: number;
}> {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

  const vbParts = (clone.getAttribute('viewBox') ?? '0 0 420 92')
    .split(/\s+/)
    .map(Number);
  const vbW = vbParts[2] || 420;
  const vbH = vbParts[3] || 92;

  const displayHeight = Math.max(1, Math.round((vbH / vbW) * displayWidthPx));
  const exportWidth = Math.round(displayWidthPx * pixelRatio);
  const exportHeight = Math.round(displayHeight * pixelRatio);

  clone.setAttribute('width', String(exportWidth));
  clone.setAttribute('height', String(exportHeight));

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgString], {
    type: 'image/svg+xml;charset=utf-8',
  });
  const url = URL.createObjectURL(svgBlob);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = exportWidth;
        canvas.height = exportHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, exportWidth, exportHeight);
        const dataUrl = canvas.toDataURL('image/png');
        canvas.toBlob((blob) => {
          URL.revokeObjectURL(url);
          if (!blob) {
            reject(new Error('PNG blob creation failed'));
            return;
          }
          resolve({
            dataUrl,
            blob,
            displayWidth: displayWidthPx,
            displayHeight,
            exportWidth,
            exportHeight,
          });
        }, 'image/png');
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load SVG for PNG rasterization'));
    };
    img.src = url;
  });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

interface NormalizedSignatureContent {
  name: string;
  subtitleParts: string[];
  phone: string;
  email: string;
  website: string;
  tagline: string;
  hasIdentityBlock: boolean;
  hasContactRow: boolean;
  hasWebRow: boolean;
  hasDetailsBlock: boolean;
  hasAnyText: boolean;
  websiteHref: string | null;
  phoneHref: string;
}

function normalizeSignatureContent(input: {
  fullName: string;
  roleTitle: string;
  companyName: string;
  phone: string;
  email: string;
  website: string;
  showTaglineRow: boolean;
}): NormalizedSignatureContent {
  const name = input.fullName.trim();
  const role = input.roleTitle.trim();
  const company = input.companyName.trim();
  const phone = input.phone.trim();
  const email = input.email.trim();
  const website = input.website.trim();
  const tagline = input.showTaglineRow ? 'AWAKE THE NIGHT' : '';

  const subtitleParts = [role, company].filter(Boolean);
  const hasIdentityBlock = Boolean(name || subtitleParts.length > 0);
  const hasContactRow = Boolean(phone || email);
  const hasWebRow = Boolean(website || tagline);
  const hasDetailsBlock = hasContactRow || hasWebRow;
  const hasAnyText = hasIdentityBlock || hasDetailsBlock;

  const websiteHref = website
    ? website.startsWith('http://') || website.startsWith('https://')
      ? website
      : `https://${website}`
    : null;
  const phoneHref = phone.replace(/[^\d+]/g, '');

  return {
    name,
    subtitleParts,
    phone,
    email,
    website,
    tagline,
    hasIdentityBlock,
    hasContactRow,
    hasWebRow,
    hasDetailsBlock,
    hasAnyText,
    websiteHref,
    phoneHref,
  };
}

function buildEmailSignaturePlainText(content: NormalizedSignatureContent): string {
  const lines: string[] = [];
  if (content.name) lines.push(content.name);
  if (content.subtitleParts.length > 0) {
    lines.push(content.subtitleParts.join(' · '));
  }
  const contactParts = [content.phone, content.email].filter(Boolean);
  if (contactParts.length > 0) {
    lines.push(contactParts.join(' · '));
  }
  const webParts = [content.website, content.tagline].filter(Boolean);
  if (webParts.length > 0) {
    lines.push(webParts.join(' · '));
  }
  return lines.join('\n');
}

function buildEmailSignatureHtml(params: {
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  layout: SignatureLayoutStyle;
  content: NormalizedSignatureContent;
  accentHex: string;
}): string {
  const { logoSrc, logoWidth, logoHeight, layout, content, accentHex } = params;

  const imgTag = `<img src="${logoSrc}" alt="Million Glow" width="${logoWidth}" height="${logoHeight}" style="display: block; border: 0; width: ${logoWidth}px; height: ${logoHeight}px;" />`;
  const logoHtml = content.websiteHref
    ? `<a href="${escapeHtml(content.websiteHref)}" style="text-decoration: none; display: inline-block;">${imgTag}</a>`
    : imgTag;

  if (!content.hasAnyText) {
    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; font-family: Arial, Helvetica, sans-serif;">
  <tr>
    <td style="padding: 0;">
      ${logoHtml}
    </td>
  </tr>
</table>`;
  }

  const blockRows: string[] = [];

  if (content.name) {
    blockRows.push(
      `<div style="font-family: 'Montserrat', Arial, Helvetica, sans-serif; font-size: 14px; font-weight: 700; color: #101820; line-height: 1.3; margin: 0;">${escapeHtml(content.name)}</div>`
    );
  }

  if (content.subtitleParts.length > 0) {
    const topMargin = content.name ? '2px' : '0';
    blockRows.push(
      `<div style="font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #525860; line-height: 1.45; margin: ${topMargin} 0 0 0;">${content.subtitleParts.map(escapeHtml).join(' &middot; ')}</div>`
    );
  }

  if (content.hasContactRow) {
    const contactSegments: string[] = [];
    if (content.phone) {
      contactSegments.push(
        `<a href="tel:${escapeHtml(content.phoneHref)}" style="color: #101820; text-decoration: none;">${escapeHtml(content.phone)}</a>`
      );
    }
    if (content.email) {
      contactSegments.push(
        `<a href="mailto:${escapeHtml(content.email)}" style="color: #101820; text-decoration: none;">${escapeHtml(content.email)}</a>`
      );
    }
    const topMargin = content.hasIdentityBlock ? '8px' : '0';
    blockRows.push(
      `<div style="font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #101820; line-height: 1.55; margin: ${topMargin} 0 0 0;">${contactSegments.join('<span style="color: #9AA0A6;"> &nbsp;&middot;&nbsp; </span>')}</div>`
    );
  }

  if (content.hasWebRow) {
    const webSegments: string[] = [];
    if (content.website && content.websiteHref) {
      webSegments.push(
        `<a href="${escapeHtml(content.websiteHref)}" style="color: #101820; font-weight: 600; text-decoration: none;">${escapeHtml(content.website)}</a>`
      );
    }
    if (content.tagline) {
      webSegments.push(
        `<span style="font-size: 10px; letter-spacing: 1.8px; color: #6B7280; font-weight: 600;">${escapeHtml(content.tagline)}</span>`
      );
    }
    const topMargin = content.hasContactRow
      ? '2px'
      : content.hasIdentityBlock
      ? '8px'
      : '0';
    const separator = `<span style="color: ${escapeHtml(accentHex)}; font-size: 10px; letter-spacing: 1.6px; font-weight: 700;"> &nbsp;&#9670;&nbsp; </span>`;
    blockRows.push(
      `<div style="font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #101820; line-height: 1.55; margin: ${topMargin} 0 0 0;">${webSegments.join(separator)}</div>`
    );
  }

  const contactBlock = blockRows.join('\n      ');

  if (layout === 'side-by-side') {
    return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; font-family: Arial, Helvetica, sans-serif;">
  <tr>
    <td valign="middle" style="padding: 0 16px 0 0; border-right: 1px solid #D8DCE0;">
      ${logoHtml}
    </td>
    <td valign="middle" style="padding: 0 0 0 16px;">
      ${contactBlock}
    </td>
  </tr>
</table>`;
  }

  return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; font-family: Arial, Helvetica, sans-serif;">
  <tr>
    <td style="padding: 0 0 10px 0; border-bottom: 1px solid #D8DCE0;">
      ${contactBlock}
    </td>
  </tr>
  <tr>
    <td style="padding: 12px 0 0 0;">
      ${logoHtml}
    </td>
  </tr>
</table>`;
}

const STORAGE_KEY_EMAIL_SIGNATURE = 'mg_email_signature_state_v1';

interface SavedSignatureState {
  variant: SignatureLogoVariant;
  surfaceMode: SignatureSurfaceMode;
  displayWidth: number;
  layout: SignatureLayoutStyle;
  inboxMode: 'light' | 'dark';
  fullName: string;
  roleTitle: string;
  companyName: string;
  phone: string;
  email: string;
  website: string;
  showTaglineRow: boolean;
}

function loadSavedSignatureState(
  defaultEmail: string,
  defaultCompany: string
): SavedSignatureState {
  const defaults: SavedSignatureState = {
    variant: 'horizontal-tagline',
    surfaceMode: 'dark-card',
    displayWidth: 196,
    layout: 'stacked-block',
    inboxMode: 'light',
    fullName: 'Marek Vaiksalu',
    roleTitle: 'Asutaja & tootearendus',
    companyName: defaultCompany,
    phone: '+372 512 3456',
    email: defaultEmail,
    website: 'millionglow.com',
    showTaglineRow: true,
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_EMAIL_SIGNATURE);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<SavedSignatureState>;
    const validVariants: SignatureLogoVariant[] = [
      'horizontal',
      'horizontal-tagline',
      'stacked',
      'icon',
      'interlocked',
    ];
    const validSurfaces: SignatureSurfaceMode[] = [
      'dark-card',
      'white-card',
      'transparent-dark',
      'transparent-light',
    ];
    return {
      variant:
        parsed.variant && validVariants.includes(parsed.variant)
          ? parsed.variant
          : defaults.variant,
      surfaceMode:
        parsed.surfaceMode && validSurfaces.includes(parsed.surfaceMode)
          ? parsed.surfaceMode
          : defaults.surfaceMode,
      displayWidth:
        typeof parsed.displayWidth === 'number' &&
        Number.isFinite(parsed.displayWidth) &&
        parsed.displayWidth >= 32 &&
        parsed.displayWidth <= 400
          ? parsed.displayWidth
          : defaults.displayWidth,
      layout:
        parsed.layout === 'side-by-side' || parsed.layout === 'stacked-block'
          ? parsed.layout
          : defaults.layout,
      inboxMode:
        parsed.inboxMode === 'dark' || parsed.inboxMode === 'light'
          ? parsed.inboxMode
          : defaults.inboxMode,
      fullName:
        typeof parsed.fullName === 'string'
          ? parsed.fullName
          : defaults.fullName,
      roleTitle:
        typeof parsed.roleTitle === 'string'
          ? parsed.roleTitle
          : defaults.roleTitle,
      companyName:
        typeof parsed.companyName === 'string'
          ? parsed.companyName
          : defaults.companyName,
      phone: typeof parsed.phone === 'string' ? parsed.phone : defaults.phone,
      email: typeof parsed.email === 'string' ? parsed.email : defaults.email,
      website:
        typeof parsed.website === 'string' ? parsed.website : defaults.website,
      showTaglineRow:
        typeof parsed.showTaglineRow === 'boolean'
          ? parsed.showTaglineRow
          : defaults.showTaglineRow,
    };
  } catch {
    return defaults;
  }
}

export const EmailSignatureLogoKit: React.FC<EmailSignatureLogoKitProps> = ({
  glowAccent,
  onChangeGlowAccent,
  nightSurface,
  logoInk,
  onChangeLogoInk,
  defaultEmail = 'info@millionglow.com',
  defaultCompany = 'Million Glow OÜ',
}) => {
  const initialSaved = useMemo(
    () => loadSavedSignatureState(defaultEmail, defaultCompany),
    // Read once on mount so user edits never get overwritten
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [variant, setVariant] = useState<SignatureLogoVariant>(
    initialSaved.variant
  );
  const [surfaceMode, setSurfaceMode] = useState<SignatureSurfaceMode>(
    initialSaved.surfaceMode
  );
  const [displayWidth, setDisplayWidth] = useState<number>(
    initialSaved.displayWidth
  );
  const [layout, setLayout] = useState<SignatureLayoutStyle>(
    initialSaved.layout
  );
  const [inboxMode, setInboxMode] = useState<'light' | 'dark'>(
    initialSaved.inboxMode
  );

  // Editable signature details (any field can be left blank and collapses cleanly)
  const [fullName, setFullName] = useState<string>(initialSaved.fullName);
  const [roleTitle, setRoleTitle] = useState<string>(initialSaved.roleTitle);
  const [companyName, setCompanyName] = useState<string>(
    initialSaved.companyName
  );
  const [phone, setPhone] = useState<string>(initialSaved.phone);
  const [email, setEmail] = useState<string>(initialSaved.email);
  const [website, setWebsite] = useState<string>(initialSaved.website);
  const [showTaglineRow, setShowTaglineRow] = useState<boolean>(
    initialSaved.showTaglineRow
  );

  useEffect(() => {
    const payload: SavedSignatureState = {
      variant,
      surfaceMode,
      displayWidth,
      layout,
      inboxMode,
      fullName,
      roleTitle,
      companyName,
      phone,
      email,
      website,
      showTaglineRow,
    };
    try {
      window.localStorage.setItem(
        STORAGE_KEY_EMAIL_SIGNATURE,
        JSON.stringify(payload)
      );
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, [
    variant,
    surfaceMode,
    displayWidth,
    layout,
    inboxMode,
    fullName,
    roleTitle,
    companyName,
    phone,
    email,
    website,
    showTaglineRow,
  ]);

  const handleResetDetails = () => {
    setFullName('Marek Vaiksalu');
    setRoleTitle('Asutaja & tootearendus');
    setCompanyName(defaultCompany);
    setPhone('+372 512 3456');
    setEmail(defaultEmail);
    setWebsite('millionglow.com');
    setShowTaglineRow(true);
    flashFeedback('Näidisandmed taastatud');
  };

  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);
  const [copiedAction, setCopiedAction] = useState<'rich' | 'html' | 'png' | null>(null);

  const masterSvgWrapRef = useRef<HTMLDivElement>(null);
  const quickPackRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const signatureContent = useMemo(
    () =>
      normalizeSignatureContent({
        fullName,
        roleTitle,
        companyName,
        phone,
        email,
        website,
        showTaglineRow,
      }),
    [fullName, roleTitle, companyName, phone, email, website, showTaglineRow]
  );

  const activeSpec = useMemo(
    () => VARIANT_SPECS.find((v) => v.id === variant) ?? VARIANT_SPECS[0],
    [variant]
  );

  const [, , vbW, vbH] = activeSpec.viewBox;
  const computedDisplayHeight = Math.round((vbH / vbW) * displayWidth);
  const exportWidthPx = displayWidth * 3;
  const exportHeightPx = computedDisplayHeight * 3;

  const isDarkLogo =
    surfaceMode === 'dark-card' || surfaceMode === 'transparent-light';
  const activeAccentHex = getGlowHex(glowAccent, 'night');

  const flashFeedback = (msg: string, action?: 'rich' | 'html' | 'png') => {
    setStatusFeedback(msg);
    if (action) setCopiedAction(action);
    window.setTimeout(() => {
      setStatusFeedback((prev) => (prev === msg ? null : prev));
      setCopiedAction((prev) => (prev === action ? null : prev));
    }, 2400);
  };

  const handleSelectVariant = (next: SignatureLogoVariant) => {
    setVariant(next);
    const nextSpec = VARIANT_SPECS.find((v) => v.id === next);
    if (nextSpec) {
      setDisplayWidth(nextSpec.defaultWidthPx);
    }
    if (next === 'icon') {
      setLayout('side-by-side');
    }
  };

  const handleDownloadActivePng = async () => {
    const svg = masterSvgWrapRef.current?.querySelector('svg');
    if (!svg) return;
    try {
      const rendered = await renderSvgToPng(svg, displayWidth, 3);
      const url = URL.createObjectURL(rendered.blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `million-glow-signatuur-${variant}-${surfaceMode}-${displayWidth}px@3x.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      flashFeedback(
        `PNG alla laetud (${rendered.exportWidth}×${rendered.exportHeight} px · @3x Retina)`,
        'png'
      );
    } catch {
      flashFeedback('PNG eksport ebaõnnestus');
    }
  };

  const handleDownloadActiveSvg = () => {
    const svg = masterSvgWrapRef.current?.querySelector('svg') ?? null;
    downloadSvgElement(
      svg,
      `million-glow-signatuur-${variant}-${surfaceMode}`
    );
    flashFeedback('Vektor-SVG alla laetud');
  };

  const handleCopyRichSignature = async () => {
    const svg = masterSvgWrapRef.current?.querySelector('svg');
    if (!svg) return;
    try {
      const rendered = await renderSvgToPng(svg, displayWidth, 3);
      const html = buildEmailSignatureHtml({
        logoSrc: rendered.dataUrl,
        logoWidth: rendered.displayWidth,
        logoHeight: rendered.displayHeight,
        layout,
        content: signatureContent,
        accentHex: isDarkLogo ? activeAccentHex : '#101820',
      });
      const plainText =
        buildEmailSignaturePlainText(signatureContent) || 'Million Glow';

      if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
        await navigator.clipboard.write([
          new ClipboardItem({
            'text/html': new Blob([html], { type: 'text/html' }),
            'text/plain': new Blob([plainText], { type: 'text/plain' }),
          }),
        ]);
      } else {
        await navigator.clipboard?.writeText(html);
      }
      flashFeedback(
        'Signatuur kopeeritud! Kleebi (Ctrl/Cmd+V) Gmaili, Outlooki või Apple Maili.',
        'rich'
      );
    } catch {
      flashFeedback('Kopeerimine ebaõnnestus — laadi alla PNG ja lisa pildina.');
    }
  };

  const handleCopyHtmlCode = async () => {
    const filename = `million-glow-signatuur-${variant}-${surfaceMode}-${displayWidth}px@3x.png`;
    const html = buildEmailSignatureHtml({
      logoSrc: `https://millionglow.com/email/${filename}`,
      logoWidth: displayWidth,
      logoHeight: computedDisplayHeight,
      layout,
      content: signatureContent,
      accentHex: isDarkLogo ? activeAccentHex : '#101820',
    });
    try {
      await navigator.clipboard?.writeText(html);
      flashFeedback('HTML tabelkood kopeeritud lõikelauale', 'html');
    } catch {
      flashFeedback('HTML kopeerimine ebaõnnestus');
    }
  };

  const quickPackItems: {
    key: string;
    title: string;
    subtitle: string;
    variant: SignatureLogoVariant;
    surfaceMode: SignatureSurfaceMode;
    widthPx: number;
  }[] = [
    {
      key: 'pack-dark-horiz',
      title: 'Universaalne must kaart',
      subtitle: '196 px (@3x) · Sobib kõigile postkastidele',
      variant: 'horizontal-tagline',
      surfaceMode: 'dark-card',
      widthPx: 196,
    },
    {
      key: 'pack-white-horiz',
      title: 'Monokroomne valge kaart',
      subtitle: '180 px (@3x) · Dark-mode kaitsega',
      variant: 'horizontal',
      surfaceMode: 'white-card',
      widthPx: 180,
    },
    {
      key: 'pack-trans-dark',
      title: 'Läbipaistev tume tint',
      subtitle: '180 px (@3x) · Puhtale valgele kirjale',
      variant: 'horizontal',
      surfaceMode: 'transparent-dark',
      widthPx: 180,
    },
    {
      key: 'pack-icon-dark',
      title: 'Open Hex ikoonimärk',
      subtitle: '54×54 px (@3x) · Vasakusse veergu',
      variant: 'icon',
      surfaceMode: 'dark-card',
      widthPx: 54,
    },
  ];

  const handleQuickPackDownload = async (
    item: (typeof quickPackItems)[number],
    format: 'png' | 'svg'
  ) => {
    const svg = quickPackRefs.current[item.key]?.querySelector('svg');
    if (!svg) return;
    if (format === 'svg') {
      downloadSvgElement(
        svg,
        `million-glow-signatuur-${item.variant}-${item.surfaceMode}`
      );
      flashFeedback(`${item.title} — SVG alla laetud`);
      return;
    }
    try {
      const rendered = await renderSvgToPng(svg, item.widthPx, 3);
      const url = URL.createObjectURL(rendered.blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `million-glow-signatuur-${item.variant}-${item.surfaceMode}-${item.widthPx}px@3x.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      flashFeedback(
        `${item.title} — PNG (${rendered.exportWidth}×${rendered.exportHeight} px) alla laetud`
      );
    } catch {
      flashFeedback('PNG eksport ebaõnnestus');
    }
  };

  const widthOptions = variant === 'icon' ? ICON_WIDTH_PRESETS : WIDTH_PRESETS;

  return (
    <section
      id="signatuur"
      className="py-10 sm:py-12"
      aria-labelledby="signature-kit-heading"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            E-posti identiteet · Gmail · Outlook · Apple Mail
          </p>
          <h1
            id="signature-kit-heading"
            className="mt-1.5 text-2xl sm:text-[28px] font-light tracking-[-0.02em] text-zinc-950 dark:text-white"
          >
            E-posti kirja signatuuri logo
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Optimeeritud @3x Retina PNG-eksport ja valmis HTML-signatuur, mis jääb teravaks ning loetavaks nii heledas kui ka tumedas postkastis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownloadActivePng}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-opacity whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
          >
            {copiedAction === 'png' ? (
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>Laadi alla PNG (@3x)</span>
          </button>

          <button
            type="button"
            onClick={handleCopyRichSignature}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedAction === 'rich' ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>Kopeeri signatuur</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadActiveSvg}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>SVG</span>
          </button>
        </div>
      </div>

      {statusFeedback && (
        <div
          role="status"
          className="mt-4 px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-2"
        >
          <Check className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
          <span>{statusFeedback}</span>
        </div>
      )}

      {/* Main Split Workspace: Left Controls, Right Live Email Preview & Asset Inspector */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Control Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* 1. Logo Variant */}
          <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D0F12]">
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
              01 · Logo kuju
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
              {VARIANT_SPECS.map((item) => {
                const active = variant === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectVariant(item.id)}
                    className={`text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'border-zinc-950 dark:border-[#38F2FF] bg-zinc-100 dark:bg-zinc-900 text-zinc-950 dark:text-white'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700'
                    }`}
                  >
                    <div className="text-xs font-semibold leading-tight">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                      {item.hint}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Email Surface / Dark Mode Protection */}
          <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D0F12]">
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-3">
              02 · Taust ja tume režiim
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SURFACE_MODES.map((mode) => {
                const active = surfaceMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSurfaceMode(mode.id)}
                    className={`text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'border-zinc-950 dark:border-[#38F2FF] bg-zinc-100 dark:bg-zinc-900 text-zinc-950 dark:text-white'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700'
                    }`}
                  >
                    <div className="text-xs font-semibold">{mode.label}</div>
                    <div className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
                      {mode.note}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Tone picker: Phosphor for dark variants, Ink for light/mono variants */}
            <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              {isDarkLogo ? (
                <div>
                  <p className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                    Helendustoon (Open Hex &amp; tunnuslause)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {GLOW_ACCENTS.map((accent) => {
                      const active = glowAccent === accent.id;
                      return (
                        <button
                          key={accent.id}
                          type="button"
                          onClick={() => onChangeGlowAccent(accent.id)}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'border-zinc-950 dark:border-white bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white'
                              : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: accent.nightHex }}
                            aria-hidden="true"
                          />
                          <span>{accent.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                    Monokroomne tint (heledal taustal ilma sinise täheta)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'midnight', label: 'Öösinine #101820', hex: '#101820' },
                        { id: 'black', label: 'Sügavmust #050505', hex: '#050505' },
                      ] as const
                    ).map((tone) => {
                      const active = logoInk === tone.id;
                      return (
                        <button
                          key={tone.id}
                          type="button"
                          onClick={() => onChangeLogoInk(tone.id)}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'border-zinc-950 dark:border-white bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white'
                              : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-zinc-400/50 shrink-0"
                            style={{ backgroundColor: tone.hex }}
                            aria-hidden="true"
                          />
                          <span>{tone.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 3. Size & Layout */}
          <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D0F12] space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                  03 · Mõõt e-kirjas
                </p>
                <span className="font-mono-spec text-[11px] tabular-nums text-zinc-600 dark:text-zinc-400">
                  {displayWidth}×{computedDisplayHeight} px · eksport {exportWidthPx}×{exportHeightPx} px
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {widthOptions.map((px) => {
                  const active = displayWidth === px;
                  return (
                    <button
                      key={px}
                      type="button"
                      onClick={() => setDisplayWidth(px)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-mono-spec tabular-nums cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-zinc-950 dark:border-[#38F2FF] bg-zinc-950 dark:bg-[#38F2FF] text-white dark:text-[#050505] font-semibold'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400'
                      }`}
                    >
                      {px} px
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800">
              <p className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                Signatuuri paigutus
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLayout('stacked-block')}
                  className={`px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                    layout === 'stacked-block'
                      ? 'border-zinc-950 dark:border-[#38F2FF] bg-zinc-100 dark:bg-zinc-900 text-zinc-950 dark:text-white'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Logo kõige all
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('side-by-side')}
                  className={`px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                    layout === 'side-by-side'
                      ? 'border-zinc-950 dark:border-[#38F2FF] bg-zinc-100 dark:bg-zinc-900 text-zinc-950 dark:text-white'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Logo vasakul veerus
                </button>
              </div>
            </div>
          </div>

          {/* 4. Sender Details */}
          <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D0F12]">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                04 · Kontaktandmed eelvaates ja kopeerimisel
              </p>
              <button
                type="button"
                onClick={handleResetDetails}
                className="inline-flex items-center gap-1 text-[11px] text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="Taasta näidisandmed"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Taasta näidis</span>
              </button>
            </div>
            <p className="mt-1 mb-3 text-[11px] text-zinc-500 dark:text-zinc-400">
              Muudatused salvestuvad automaatselt. Tühjaks jäetud read koonduvad kokku ilma tühjade vahede ja üleliigsete eraldajateta.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="block">
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Nimi
                </span>
                <input
                  type="text"
                  value={fullName}
                  placeholder="Valikuline"
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 dark:focus:border-[#38F2FF]"
                />
              </label>
              <label className="block">
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Amet / roll
                </span>
                <input
                  type="text"
                  value={roleTitle}
                  placeholder="Valikuline"
                  onChange={(e) => setRoleTitle(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 dark:focus:border-[#38F2FF]"
                />
              </label>
              <label className="block">
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Telefon
                </span>
                <input
                  type="text"
                  value={phone}
                  placeholder="Valikuline"
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 dark:focus:border-[#38F2FF]"
                />
              </label>
              <label className="block">
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  E-post
                </span>
                <input
                  type="email"
                  value={email}
                  placeholder="Valikuline"
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 dark:focus:border-[#38F2FF]"
                />
              </label>
              <label className="block">
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Ettevõte
                </span>
                <input
                  type="text"
                  value={companyName}
                  placeholder="Valikuline"
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 dark:focus:border-[#38F2FF]"
                />
              </label>
              <label className="block">
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Veebileht
                </span>
                <input
                  type="text"
                  value={website}
                  placeholder="Valikuline"
                  onChange={(e) => setWebsite(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 dark:focus:border-[#38F2FF]"
                />
              </label>
            </div>

            <label className="mt-3.5 pt-3.5 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2.5 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showTaglineRow}
                onChange={(e) => setShowTaglineRow(e.target.checked)}
                className="w-3.5 h-3.5 rounded accent-[#101820] dark:accent-[#38F2FF] cursor-pointer"
              />
              <span>Lisa lõpurida „AWAKE THE NIGHT“</span>
            </label>
          </div>
        </div>

        {/* Right Preview Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Isolated Master Logo Stage (Exact export source) */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-white dark:bg-[#0D0F12]">
            <div className="px-5 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                  1:1 signatuurilogo eelvaade
                </span>
              </div>
              <span className="font-mono-spec text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                Kuva {displayWidth}×{computedDisplayHeight} px · PNG @3x ({exportWidthPx}×{exportHeightPx} px)
              </span>
            </div>

            <div
              className="p-8 sm:p-10 flex items-center justify-center min-h-[180px] transition-colors"
              style={
                surfaceMode === 'transparent-light'
                  ? {
                      backgroundColor: '#111418',
                      backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
                      backgroundSize: '14px 14px',
                    }
                  : surfaceMode === 'transparent-dark'
                  ? {
                      backgroundColor: '#F5F5F2',
                      backgroundImage:
                        'radial-gradient(rgba(16,24,32,0.09) 1px, transparent 1px)',
                      backgroundSize: '14px 14px',
                    }
                  : {
                      backgroundColor:
                        inboxMode === 'dark' ? '#16181C' : '#F6F6F3',
                    }
              }
            >
              <div ref={masterSvgWrapRef} className="inline-flex">
                <SignatureLogoSvg
                  variant={variant}
                  surfaceMode={surfaceMode}
                  glowAccent={glowAccent}
                  nightSurface={nightSurface}
                  logoInk={logoInk}
                  width={displayWidth}
                  height={computedDisplayHeight}
                />
              </div>
            </div>
          </div>

          {/* Realistic Email Client Simulator (Light & Dark Inbox) */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-white dark:bg-[#0D0F12]">
            <div className="px-5 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                <Mail className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                <span>E-kirja eelvaade (Gmail / Apple Mail / Outlook)</span>
              </div>

              <div
                className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                role="group"
                aria-label="Postkasti teema"
              >
                <button
                  type="button"
                  onClick={() => setInboxMode('light')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    inboxMode === 'light'
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Sun className="w-3 h-3" aria-hidden="true" />
                  <span>Hele postkast</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInboxMode('dark')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    inboxMode === 'dark'
                      ? 'bg-zinc-800 text-white shadow-xs'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Moon className="w-3 h-3" aria-hidden="true" />
                  <span>Tume postkast</span>
                </button>
              </div>
            </div>

            {/* Simulated Email Body */}
            <div
              className="p-6 sm:p-8 transition-colors"
              style={{
                backgroundColor: inboxMode === 'dark' ? '#181A1F' : '#FFFFFF',
                color: inboxMode === 'dark' ? '#E5E7EB' : '#18181B',
              }}
            >
              {/* Message Meta */}
              <div
                className="pb-4 mb-5 border-b text-xs space-y-1"
                style={{
                  borderColor:
                    inboxMode === 'dark'
                      ? 'rgba(255,255,255,0.09)'
                      : 'rgba(16,24,32,0.1)',
                }}
              >
                <div className="font-semibold text-sm">
                  Näidistahvlid ja helendava krohvi pakkumine — Million Glow
                </div>
                <div
                  style={{
                    color: inboxMode === 'dark' ? '#9CA3AF' : '#6B7280',
                  }}
                >
                  Saatja:{' '}
                  {signatureContent.name && signatureContent.email
                    ? `${signatureContent.name} <${signatureContent.email}>`
                    : signatureContent.name ||
                      signatureContent.email ||
                      'Million Glow <info@millionglow.com>'}
                </div>
              </div>

              {/* Short realistic email copy */}
              <div
                className="text-[13px] leading-relaxed space-y-3 mb-7"
                style={{
                  color: inboxMode === 'dark' ? '#D1D5DB' : '#27272A',
                }}
              >
                <p>Tere,</p>
                <p>
                  Lisan kirjale kokkulepitud näidistahvlite spetsifikatsiooni (Czarny 0 + PSB Lagoon 15 g/kg). 15 kg ämbrid on laos olemas ning saame saata proovitahvlid juba homme.
                </p>
                <p>Parimate soovidega,</p>
              </div>

              {/* Rendered Signature Block — empty fields collapse seamlessly */}
              <div className="pt-1">
                {!signatureContent.hasAnyText ? (
                  <div className="inline-flex">
                    <SignatureLogoSvg
                      variant={variant}
                      surfaceMode={surfaceMode}
                      glowAccent={glowAccent}
                      nightSurface={nightSurface}
                      logoInk={logoInk}
                      width={displayWidth}
                      height={computedDisplayHeight}
                    />
                  </div>
                ) : layout === 'side-by-side' ? (
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-4">
                    <div
                      className="pr-4 sm:border-r shrink-0"
                      style={{
                        borderColor:
                          inboxMode === 'dark'
                            ? 'rgba(255,255,255,0.14)'
                            : '#D8DCE0',
                      }}
                    >
                      <SignatureLogoSvg
                        variant={variant}
                        surfaceMode={surfaceMode}
                        glowAccent={glowAccent}
                        nightSurface={nightSurface}
                        logoInk={logoInk}
                        width={displayWidth}
                        height={computedDisplayHeight}
                      />
                    </div>
                    <div className="min-w-0">
                      {signatureContent.name && (
                        <div className="text-[14px] font-bold leading-snug">
                          {signatureContent.name}
                        </div>
                      )}
                      {signatureContent.subtitleParts.length > 0 && (
                        <div
                          className={`text-[12px] leading-snug ${
                            signatureContent.name ? 'mt-0.5' : ''
                          }`}
                          style={{
                            color: inboxMode === 'dark' ? '#9CA3AF' : '#525860',
                          }}
                        >
                          {signatureContent.subtitleParts.join(' · ')}
                        </div>
                      )}
                      {signatureContent.hasContactRow && (
                        <div
                          className={`text-[12px] leading-relaxed ${
                            signatureContent.hasIdentityBlock ? 'mt-2' : ''
                          }`}
                        >
                          {signatureContent.phone && (
                            <span>{signatureContent.phone}</span>
                          )}
                          {signatureContent.phone && signatureContent.email && (
                            <span className="opacity-45"> · </span>
                          )}
                          {signatureContent.email && (
                            <span>{signatureContent.email}</span>
                          )}
                        </div>
                      )}
                      {signatureContent.hasWebRow && (
                        <div
                          className={`text-[12px] leading-relaxed ${
                            signatureContent.hasContactRow
                              ? 'mt-0.5'
                              : signatureContent.hasIdentityBlock
                              ? 'mt-2'
                              : ''
                          }`}
                        >
                          {signatureContent.website && (
                            <span className="font-semibold">
                              {signatureContent.website}
                            </span>
                          )}
                          {signatureContent.website &&
                            signatureContent.tagline && (
                              <span
                                className="mx-2 text-[10px]"
                                style={{
                                  color:
                                    inboxMode === 'dark' || isDarkLogo
                                      ? activeAccentHex
                                      : '#101820',
                                }}
                              >
                                ◆
                              </span>
                            )}
                          {signatureContent.tagline && (
                            <span
                              className="text-[10px] font-semibold tracking-[0.18em]"
                              style={{
                                color:
                                  inboxMode === 'dark' ? '#9CA3AF' : '#6B7280',
                              }}
                            >
                              {signatureContent.tagline}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div>
                    <div
                      className="pb-3 border-b max-w-md"
                      style={{
                        borderColor:
                          inboxMode === 'dark'
                            ? 'rgba(255,255,255,0.14)'
                            : '#D8DCE0',
                      }}
                    >
                      {signatureContent.name && (
                        <div className="text-[14px] font-bold leading-snug">
                          {signatureContent.name}
                        </div>
                      )}
                      {signatureContent.subtitleParts.length > 0 && (
                        <div
                          className={`text-[12px] leading-snug ${
                            signatureContent.name ? 'mt-0.5' : ''
                          }`}
                          style={{
                            color: inboxMode === 'dark' ? '#9CA3AF' : '#525860',
                          }}
                        >
                          {signatureContent.subtitleParts.join(' · ')}
                        </div>
                      )}
                      {signatureContent.hasContactRow && (
                        <div
                          className={`text-[12px] leading-relaxed ${
                            signatureContent.hasIdentityBlock ? 'mt-2' : ''
                          }`}
                        >
                          {signatureContent.phone && (
                            <span>{signatureContent.phone}</span>
                          )}
                          {signatureContent.phone && signatureContent.email && (
                            <span className="opacity-45"> · </span>
                          )}
                          {signatureContent.email && (
                            <span>{signatureContent.email}</span>
                          )}
                        </div>
                      )}
                      {signatureContent.hasWebRow && (
                        <div
                          className={`text-[12px] leading-relaxed ${
                            signatureContent.hasContactRow
                              ? 'mt-0.5'
                              : signatureContent.hasIdentityBlock
                              ? 'mt-2'
                              : ''
                          }`}
                        >
                          {signatureContent.website && (
                            <span className="font-semibold">
                              {signatureContent.website}
                            </span>
                          )}
                          {signatureContent.website &&
                            signatureContent.tagline && (
                              <span
                                className="mx-2 text-[10px]"
                                style={{
                                  color:
                                    inboxMode === 'dark' || isDarkLogo
                                      ? activeAccentHex
                                      : '#101820',
                                }}
                              >
                                ◆
                              </span>
                            )}
                          {signatureContent.tagline && (
                            <span
                              className="text-[10px] font-semibold tracking-[0.18em]"
                              style={{
                                color:
                                  inboxMode === 'dark' ? '#9CA3AF' : '#6B7280',
                              }}
                            >
                              {signatureContent.tagline}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="mt-3">
                      <SignatureLogoSvg
                        variant={variant}
                        surfaceMode={surfaceMode}
                        glowAccent={glowAccent}
                        nightSurface={nightSurface}
                        logoInk={logoInk}
                        width={displayWidth}
                        height={computedDisplayHeight}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Honest Dark-Mode Contrast Warning if Transparent Dark selected in Dark Inbox */}
              {inboxMode === 'dark' && surfaceMode === 'transparent-dark' && (
                <div className="mt-5 px-3.5 py-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200">
                  Märkus: läbipaistev tume tint sulandub tumedas postkastis taustaga ühte. Kui saajad kasutavad Dark Mode&apos;i, vali ülevalt <strong>Must kaart</strong> või <strong>Valge kaart</strong>.
                </div>
              )}
              {inboxMode === 'light' && surfaceMode === 'transparent-light' && (
                <div className="mt-5 px-3.5 py-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-900">
                  Märkus: läbipaistev hele logo ei paista heledas postkastis välja. Igapäevaseks e-postiks vali <strong>Must kaart</strong> või <strong>Valge kaart</strong>.
                </div>
              )}
            </div>

            {/* Footer Action Bar */}
            <div className="px-5 py-3.5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Gmaili soovitus: laadi alla <strong>PNG (@3x)</strong> ja lisa see Gmaili sätetes (<em>Signature → Lisa pilt</em>) mõõduga <em>Small / Medium</em>.
              </p>
              <button
                type="button"
                onClick={handleCopyHtmlCode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedAction === 'html' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>Kopeeri HTML kood</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick 1-Click Download Pack */}
      <div className="mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800">
        <div className="mb-5">
          <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
            Kiirallalaadimine · Valmis e-posti komplekt
          </p>
          <h2 className="mt-1 text-lg font-light text-zinc-950 dark:text-white">
            4 enimkasutatavat signatuurifaili ühe klõpsuga
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickPackItems.map((item) => (
            <div
              key={item.key}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D0F12] overflow-hidden flex flex-col justify-between"
            >
              <div
                className="h-32 px-5 flex items-center justify-center border-b border-zinc-200 dark:border-zinc-800"
                style={{
                  backgroundColor:
                    item.surfaceMode === 'transparent-dark'
                      ? '#F5F5F2'
                      : item.surfaceMode === 'white-card'
                      ? '#E5E7EB'
                      : '#14171C',
                }}
              >
                <div
                  ref={(el) => {
                    quickPackRefs.current[item.key] = el;
                  }}
                  className="inline-flex items-center justify-center max-w-full"
                >
                  <SignatureLogoSvg
                    variant={item.variant}
                    surfaceMode={item.surfaceMode}
                    glowAccent={glowAccent}
                    nightSurface={nightSurface}
                    logoInk={logoInk}
                    className={
                      item.variant === 'icon'
                        ? 'h-14 w-14'
                        : 'max-h-14 w-auto max-w-full'
                    }
                  />
                </div>
              </div>

              <div className="p-4 flex flex-col gap-3">
                <div>
                  <div className="text-xs font-semibold text-zinc-950 dark:text-white">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    {item.subtitle}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickPackDownload(item, 'png')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-zinc-800 dark:text-white hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3 h-3" aria-hidden="true" />
                    <span>PNG @3x</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickPackDownload(item, 'svg')}
                    className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-lg text-[11px] font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    SVG
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
