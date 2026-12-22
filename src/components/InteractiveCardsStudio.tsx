import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Film,
  Globe,
  Image as ImageIcon,
  Link2,
  Loader2,
  Mail,
  Maximize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Sparkles,
  Sun,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import { OPEN_HEX_M_PATH, OPEN_HEX_W_PATH } from './GeometricTypography';
import { MillionGlowLogoSvg } from './MillionGlowLogos';
import { useMillionGlowStore } from '../context/MillionGlowStore';
import {
  CARD_ASPECT_SPECS,
  CARD_GLOW_PALETTES,
  CARD_LOGO_LOCKUPS,
  CARD_MOTIF_SPECS,
  CardAspectId,
  CardCopyConfig,
  CardGlowPaletteId,
  CardLogoLockupId,
  CardMotifId,
  GREETING_CARD_PRESETS,
} from '../data/greetingCardPresets';
import {
  buildStandaloneInteractiveCardHtml,
  drawGreetingCardFrame,
  getTreeStarAnchorNorm,
  getVideoChoreographyState,
  InteractiveMeteor,
  InteractiveSpark,
} from '../utils/interactiveCardRenderer';
import { buildPublicCardUrl } from '../utils/publicCardLink';

type StudioMode = 'interactive' | 'video';

interface SavedCardDraft {
  id: string;
  name: string;
  savedAt: string;
  aspectId: CardAspectId;
  paletteId: CardGlowPaletteId;
  motifId: CardMotifId;
  logoLockup?: CardLogoLockupId;
  copy: CardCopyConfig;
}

interface ReadyExportAsset {
  kind: 'html' | 'png' | 'webm';
  label: string;
  fileName: string;
  mimeType: string;
  blob: Blob;
  blobUrl: string;
  sizeLabel: string;
  htmlSource?: string;
}

function formatByteSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/data:([^;]+)/);
  const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below when Clipboard API is restricted in embedded iframes
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function escapeEmailHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeExternalUrl(raw: string, fallback: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return fallback;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

async function copyRichEmailBlockSafely(
  html: string,
  plainText: string
): Promise<boolean> {
  try {
    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.write === 'function' &&
      typeof ClipboardItem !== 'undefined'
    ) {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([plainText], { type: 'text/plain' }),
        }),
      ]);
      return true;
    }
  } catch {
    // Fallback to DOM selection copy below when Clipboard API is restricted in embedded iframes
  }

  try {
    const container = document.createElement('div');
    container.setAttribute('contenteditable', 'true');
    container.style.position = 'fixed';
    container.style.top = '-9999px';
    container.style.left = '-9999px';
    container.style.opacity = '0';
    container.innerHTML = html;
    document.body.appendChild(container);

    const range = document.createRange();
    range.selectNodeContents(container);
    const selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges();
      selection.addRange(range);
    }
    const ok = document.execCommand('copy');
    if (selection) selection.removeAllRanges();
    document.body.removeChild(container);
    if (ok) return true;
  } catch {
    // Fall through to plain text copy
  }

  return copyTextSafely(plainText);
}

const STORAGE_KEY_DRAFTS = 'mg_interactive_cards_drafts_v2';
const STORAGE_KEY_ACTIVE = 'mg_interactive_cards_active_v8';
const STORAGE_KEY_EMAIL_URL = 'mg_email_card_url_v1';
const VIDEO_DURATION_SEC = 12;

function sanitizeMotifId(raw: unknown): CardMotifId {
  if (CARD_MOTIF_SPECS.some((m) => m.id === raw)) {
    return raw as CardMotifId;
  }
  return 'crystal-spruce';
}

function sanitizeLogoLockup(raw: unknown): CardLogoLockupId {
  if (CARD_LOGO_LOCKUPS.some((l) => l.id === raw)) {
    return raw as CardLogoLockupId;
  }
  return 'horizontal';
}

function loadSavedDrafts(): SavedCardDraft[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_DRAFTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadActiveState(): Partial<{
  presetId: string;
  aspectId: CardAspectId;
  paletteId: CardGlowPaletteId;
  motifId: CardMotifId;
  logoLockup: CardLogoLockupId;
  copy: CardCopyConfig;
}> | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_ACTIVE);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export const InteractiveCardsStudio: React.FC = () => {
  const { wordmarkStyle, logoInk } = useMillionGlowStore();
  const defaultPreset = GREETING_CARD_PRESETS[0];
  const initialSaved = useMemo(() => loadActiveState(), []);

  const [studioMode, setStudioMode] = useState<StudioMode>('interactive');
  const [presetId, setPresetId] = useState<string>(
    initialSaved?.presetId ?? defaultPreset.id
  );
  const [aspectId, setAspectId] = useState<CardAspectId>(
    initialSaved?.aspectId ?? defaultPreset.defaultAspect
  );
  const [paletteId, setPaletteId] = useState<CardGlowPaletteId>(
    initialSaved?.paletteId ?? defaultPreset.defaultPalette
  );
  const [motifId, setMotifId] = useState<CardMotifId>(() =>
    sanitizeMotifId(initialSaved?.motifId ?? defaultPreset.defaultMotif)
  );
  const [logoLockup, setLogoLockup] = useState<CardLogoLockupId>(() =>
    sanitizeLogoLockup(
      initialSaved?.logoLockup ?? defaultPreset.defaultLogoLockup
    )
  );
  const [copy, setCopy] = useState<CardCopyConfig>(
    initialSaved?.copy ?? defaultPreset.copy
  );

  // Interactive card state (Make a wish -> organic cascade -> poetic reveal)
  const [lightsOff, setLightsOff] = useState<boolean>(false);
  const [fullscreenOpen, setFullscreenOpen] = useState<boolean>(false);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  // Short-video choreography state
  const [videoPlaying, setVideoPlaying] = useState<boolean>(true);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordError, setRecordError] = useState<string | null>(null);

  // Feedback, export artifacts & saved drafts
  const [feedbackKey, setFeedbackKey] = useState<string | null>(null);
  const [readyExport, setReadyExport] = useState<ReadyExportAsset | null>(null);
  const [draftName, setDraftName] = useState<string>('');
  const [savedDrafts, setSavedDrafts] = useState<SavedCardDraft[]>(() =>
    loadSavedDrafts()
  );

  // Side-by-side 16:9 horizontal email-ready image state (native <img> for universal mobile long-press / desktop right-click / drag-to-email)
  const [emailImgMode, setEmailImgMode] = useState<'night' | 'day'>('night');
  const [emailImgDataUrl, setEmailImgDataUrl] = useState<string>('');
  const [emailImgBlobUrl, setEmailImgBlobUrl] = useState<string | null>(null);
  const [emailImgSizeLabel, setEmailImgSizeLabel] = useState<string>('');
  const [emailImgHint, setEmailImgHint] = useState<string | null>(null);
  const [emailLightboxOpen, setEmailLightboxOpen] = useState<boolean>(false);
  const [emailCardUrl, setEmailCardUrl] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY_EMAIL_URL) || '';
    } catch {
      return '';
    }
  });
  const [emailInviteLang, setEmailInviteLang] = useState<'en' | 'et'>('en');
  const [emailInviteIncludeLink, setEmailInviteIncludeLink] = useState<boolean>(true);
  const emailImgBlobRef = useRef<Blob | null>(null);
  const emailImgBlobUrlRef = useRef<string | null>(null);

  const readyExportUrlRef = useRef<string | null>(null);
  const exportPanelRef = useRef<HTMLDivElement | null>(null);
  const isEmbeddedIframe = useMemo(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (readyExportUrlRef.current) {
        URL.revokeObjectURL(readyExportUrlRef.current);
        readyExportUrlRef.current = null;
      }
      if (emailImgBlobUrlRef.current) {
        URL.revokeObjectURL(emailImgBlobUrlRef.current);
        emailImgBlobUrlRef.current = null;
      }
    };
  }, []);

  // Live canvases
  const interactiveBgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fullscreenBgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Smooth animation & interactive starlight particle refs
  const darknessRef = useRef<number>(0);
  const wishProgressRef = useRef<number>(0);
  const lightsOffRef = useRef<boolean>(lightsOff);
  const videoProgressRef = useRef<number>(0);
  const videoPlayingRef = useRef<boolean>(videoPlaying);
  const recordingRef = useRef<boolean>(false);
  const interactiveSparksRef = useRef<InteractiveSpark[]>([]);
  const interactiveMeteorsRef = useRef<InteractiveMeteor[]>([]);
  const lastSparkTimeRef = useRef<number>(0);

  lightsOffRef.current = lightsOff;
  videoPlayingRef.current = videoPlaying;

  const activeAspect = useMemo(
    () =>
      CARD_ASPECT_SPECS.find((a) => a.id === aspectId) ?? CARD_ASPECT_SPECS[0],
    [aspectId]
  );

  const activePalette = useMemo(
    () =>
      CARD_GLOW_PALETTES.find((p) => p.id === paletteId) ??
      CARD_GLOW_PALETTES[0],
    [paletteId]
  );

  const activePaletteRef = useRef(activePalette);
  const activeMotifRef = useRef(motifId);
  const activeLogoLockupRef = useRef(logoLockup);
  const activeCopyRef = useRef(copy);
  const activeAspectRef = useRef(activeAspect);

  activePaletteRef.current = activePalette;
  activeMotifRef.current = motifId;
  activeLogoLockupRef.current = logoLockup;
  activeCopyRef.current = copy;
  activeAspectRef.current = activeAspect;

  const flashFeedback = (key: string) => {
    setFeedbackKey(key);
    window.setTimeout(() => {
      setFeedbackKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  // Spawn glowing starlight brush sparks (photoluminescent UV wand effect)
  const spawnStarlightBurst = useCallback(
    (nx: number, ny: number, count: number) => {
      const nowSec = performance.now() * 0.001;
      const list = interactiveSparksRef.current;
      for (let i = 0; i < count; i++) {
        list.push({
          x: nx + (Math.random() - 0.5) * 0.018,
          y: ny + (Math.random() - 0.5) * 0.018,
          vx: (Math.random() - 0.5) * 0.032,
          vy: -0.012 - Math.random() * 0.03,
          bornAt: nowSec,
          life: 1.0 + Math.random() * 0.9,
          size: 1.3 + Math.random() * 2.1,
          colorIdx: Math.floor(Math.random() * 4),
        });
      }
      if (list.length > 180) {
        list.splice(0, list.length - 180);
      }
    },
    []
  );

  const launchWishStar = useCallback(
    (nx?: number, ny?: number) => {
      const nowSec = performance.now() * 0.001;
      const startX = nx ?? (Math.random() < 0.5 ? 0.14 : 0.86);
      const startY = ny ?? 0.12 + Math.random() * 0.16;
      const dir = startX < 0.5 ? 1 : -1;
      interactiveMeteorsRef.current.push({
        x0: startX,
        y0: startY,
        dx: dir * (0.28 + Math.random() * 0.16),
        dy: 0.11 + Math.random() * 0.1,
        bornAt: nowSec,
        duration: 1.15,
        colorIdx: Math.floor(Math.random() * 4),
      });
      if (interactiveMeteorsRef.current.length > 10) {
        interactiveMeteorsRef.current.shift();
      }
      spawnStarlightBurst(startX, startY, 14);
    },
    [spawnStarlightBurst]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const handleToggleLights = useCallback(
    (nextOff: boolean) => {
      setLightsOff(nextOff);
      if (nextOff) {
        const useWideNow =
          activeAspectRef.current.id === '16:9' &&
          (typeof window === 'undefined' || window.innerWidth >= 640);
        const starAnchor = getTreeStarAnchorNorm(
          activeMotifRef.current,
          useWideNow,
          activeAspectRef.current.id === '9:16'
        );
        spawnStarlightBurst(starAnchor.x, starAnchor.y, 22);
      }
    },
    [spawnStarlightBurst]
  );

  // Persist current workspace configuration
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_ACTIVE,
        JSON.stringify({
          presetId,
          aspectId,
          paletteId,
          motifId,
          logoLockup,
          copy,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [presetId, aspectId, paletteId, motifId, logoLockup, copy]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_DRAFTS,
        JSON.stringify(savedDrafts)
      );
    } catch {
      // ignore
    }
  }, [savedDrafts]);

  // ESC closes fullscreen preview or email image lightbox
  useEffect(() => {
    if (!fullscreenOpen && !emailLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullscreenOpen(false);
        setEmailLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreenOpen, emailLightboxOpen]);

  // Render crisp 16:9 horizontal (1600x900) email-ready card canvas
  const renderHorizontalEmailCanvas = useCallback(
    (mode: 'night' | 'day'): HTMLCanvasElement | null => {
      if (typeof document === 'undefined') return null;
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 900;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      drawGreetingCardFrame({
        ctx,
        width: 1600,
        height: 900,
        darkness: mode === 'night' ? 1 : 0,
        reveal: mode === 'night' ? 1 : 0,
        timeSec: 3.4,
        palette: activePalette,
        motif: motifId,
        logoLockup,
        copy,
        renderTypography: true,
        hideCornerToggle: true,
        interactiveMeteors:
          mode === 'night'
            ? [
                {
                  x0: 0.76,
                  y0: 0.085,
                  dx: -0.24,
                  dy: 0.08,
                  bornAt: 2.95,
                  duration: 1.15,
                  colorIdx: 0,
                },
              ]
            : [],
      });

      return canvas;
    },
    [activePalette, copy, logoLockup, motifId]
  );

  // Keep live side-by-side 16:9 horizontal email <img> synced with all edits and loaded web fonts
  useEffect(() => {
    let cancelled = false;

    const rebuildEmailImage = () => {
      if (cancelled) return;
      try {
        const canvas = renderHorizontalEmailCanvas(emailImgMode);
        if (!canvas) return;
        const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
        const blob = dataUrlToBlob(dataUrl);
        if (emailImgBlobUrlRef.current) {
          URL.revokeObjectURL(emailImgBlobUrlRef.current);
        }
        const blobUrl = URL.createObjectURL(blob);
        emailImgBlobRef.current = blob;
        emailImgBlobUrlRef.current = blobUrl;
        setEmailImgDataUrl(dataUrl);
        setEmailImgBlobUrl(blobUrl);
        setEmailImgSizeLabel(formatByteSize(blob.size));
      } catch {
        // Ignore transient canvas errors
      }
    };

    const timer = window.setTimeout(rebuildEmailImage, 80);
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) rebuildEmailImage();
      });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [emailImgMode, renderHorizontalEmailCanvas]);

  const emailImgFileName = `million-glow-email-card-${emailImgMode}-16x9.jpg`;

  const canShareEmailImage = useMemo(() => {
    if (
      typeof navigator === 'undefined' ||
      typeof navigator.share !== 'function' ||
      !emailImgBlobUrl ||
      !emailImgBlobRef.current
    ) {
      return false;
    }
    try {
      if (typeof navigator.canShare === 'function') {
        const testFile = new File([emailImgBlobRef.current], emailImgFileName, {
          type: 'image/jpeg',
        });
        return navigator.canShare({ files: [testFile] });
      }
      return true;
    } catch {
      return false;
    }
  }, [emailImgBlobUrl, emailImgFileName]);

  const handleCopyEmailImage = async () => {
    setEmailImgHint(null);
    try {
      const canvas = renderHorizontalEmailCanvas(emailImgMode);
      if (!canvas) return;
      const pngBlob = dataUrlToBlob(canvas.toDataURL('image/png'));
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.write === 'function' &&
        typeof ClipboardItem !== 'undefined'
      ) {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': pngBlob }),
        ]);
        flashFeedback('cp-email-img');
        return;
      }
      setEmailImgHint(
        'Selles brauseris hoia pildil sõrme või tee paremklõps → „Kopeeri pilt“ / „Salvesta pilt“.'
      );
    } catch {
      setEmailImgHint(
        'Selles brauseris hoia pildil sõrme või tee paremklõps → „Kopeeri pilt“ / „Salvesta pilt“.'
      );
    }
  };

  const handleShareEmailImage = async () => {
    if (
      !emailImgBlobRef.current ||
      typeof navigator === 'undefined' ||
      typeof navigator.share !== 'function'
    ) {
      return;
    }
    setEmailImgHint(null);
    try {
      const file = new File([emailImgBlobRef.current], emailImgFileName, {
        type: 'image/jpeg',
      });
      await navigator.share({
        title: copy.closingHighlight || 'Million Glow pühadekaart',
        files: [file],
      });
      flashFeedback('share-email-img');
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setEmailImgHint(
        'Jagamine ebaõnnestus. Hoia pildil sõrme ja vali „Salvesta pilt“, et see e-kirja lisada.'
      );
    }
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_EMAIL_URL, emailCardUrl);
    } catch {
      // ignore storage quota errors
    }
  }, [emailCardUrl]);

  const autoRecipientCardUrl = useMemo(() => {
    const base =
      typeof window !== 'undefined' && window.location?.origin
        ? `${window.location.origin}${window.location.pathname.replace(/\/index\.html$/i, '')}`
        : 'https://millionglow.eu';
    return buildPublicCardUrl(base, {
      presetId,
      paletteId,
      motifId,
      logoLockup,
      copy,
    });
  }, [copy, logoLockup, motifId, paletteId, presetId]);

  const resolvedEmailCardUrl = useMemo(
    () => normalizeExternalUrl(emailCardUrl, autoRecipientCardUrl),
    [autoRecipientCardUrl, emailCardUrl]
  );

  const handleCopyRecipientLink = async () => {
    setEmailImgHint(null);
    const ok = await copyTextSafely(resolvedEmailCardUrl);
    if (ok) {
      flashFeedback('cp-card-link');
    } else {
      setEmailImgHint('Lingi kopeerimine ebaõnnestus selles brauseris.');
    }
  };

  const isTempDevUrl = useMemo(
    () => /(?:^https?:\/\/)?ais-dev-[a-z0-9-]+\./i.test(resolvedEmailCardUrl),
    [resolvedEmailCardUrl]
  );

  const buildEmailInvitationArtifacts = useCallback(() => {
    const safeUrl = escapeEmailHtml(resolvedEmailCardUrl);
    const displayUrl = resolvedEmailCardUrl.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    const showFooterUrl =
      emailInviteIncludeLink &&
      !resolvedEmailCardUrl.includes('?') &&
      !/\.run\.app\b/i.test(resolvedEmailCardUrl) &&
      displayUrl.length > 0 &&
      displayUrl.length <= 42;
    const isEt = emailInviteLang === 'et';
    const ctaText = isEt
      ? 'Soovi midagi — ava interaktiivne jõulukaart →'
      : 'Make a wish — Open interactive card →';
    const teaserLine = isEt
      ? 'Puuduta pilti või nuppu, et näha pimeduses ärkavat helendavat kuuske.'
      : 'Click the card below to make a wish and watch the tree awaken in the dark.';
    const headline = copy.closingHighlight.trim() || 'Merry Christmas & a Glowing New Year!';
    const subline = copy.paragraph1.trim() || 'A million reasons to shine.';
    const sender = copy.senderName.trim() || 'Million Glow Trade';
    const signOff = copy.signOff.trim() || (isEt ? 'Soojade soovidega,' : 'With warm wishes,');

    // Create a compact 1200x675 JPEG (~75 KB) for reliable email paste & lightweight HTML
    let imgSrc = emailImgDataUrl;
    try {
      const fullCanvas = renderHorizontalEmailCanvas(emailImgMode);
      if (fullCanvas) {
        const compactCanvas = document.createElement('canvas');
        compactCanvas.width = 1200;
        compactCanvas.height = 675;
        const cctx = compactCanvas.getContext('2d');
        if (cctx) {
          cctx.drawImage(fullCanvas, 0, 0, 1200, 675);
          imgSrc = compactCanvas.toDataURL('image/jpeg', 0.88);
        }
      }
    } catch {
      // Keep existing data URL if compact scaling fails
    }

    const cardImgTag = `<img src="${imgSrc}" alt="${escapeEmailHtml(headline)} — ${escapeEmailHtml(sender)}" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:12px;" />`;

    const imageRow = emailInviteIncludeLink
      ? `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="display:block;text-decoration:none;border:0;">${cardImgTag}</a>`
      : cardImgTag;

    const teaserMarkup = emailInviteIncludeLink
      ? `<br />\n      <span style="font-size:13px;color:#5D707A;">${escapeEmailHtml(teaserLine)}</span>`
      : '';

    const ctaRow = emailInviteIncludeLink
      ? `
  <tr>
    <td style="padding:2px 4px 16px 4px;">
      <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:11px 20px;background-color:#081822;color:#78F3FF;border:1px solid #2A6E7D;border-radius:8px;font-size:13px;font-weight:600;text-decoration:none;letter-spacing:0.01em;">
        ${escapeEmailHtml(ctaText)}
      </a>
    </td>
  </tr>`
      : '';

    const footerLinkMarkup = showFooterUrl
      ? `<br />\n      <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="color:#056C77;text-decoration:underline;">${escapeEmailHtml(displayUrl)}</a>`
      : '';

    const html = `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#142129;">
  <tr>
    <td style="padding:0 0 14px 0;">
      ${imageRow}
    </td>
  </tr>
  <tr>
    <td style="padding:4px 4px 12px 4px;font-size:15px;line-height:1.55;color:#1F2E37;">
      <strong style="font-size:17px;color:#0A1822;">${escapeEmailHtml(headline)}</strong><br />
      <span style="color:#465963;">${escapeEmailHtml(subline)}</span>${teaserMarkup}
    </td>
  </tr>${ctaRow}
  <tr>
    <td style="padding:10px 4px 0 4px;border-top:1px solid #E2E8EC;font-size:12px;line-height:1.55;color:#5A6C76;">
      ${escapeEmailHtml(signOff)}<br />
      <strong style="letter-spacing:0.14em;text-transform:uppercase;color:#0E222E;">${escapeEmailHtml(sender)}</strong>${footerLinkMarkup}
    </td>
  </tr>
</table>`.trim();

    const plainText = emailInviteIncludeLink
      ? [
          headline,
          subline,
          '',
          `${ctaText} ${resolvedEmailCardUrl}`,
          '',
          signOff,
          sender,
        ].join('\n')
      : [headline, subline, '', signOff, sender].join('\n');

    return { html, plainText };
  }, [
    copy.closingHighlight,
    copy.paragraph1,
    copy.senderName,
    copy.signOff,
    emailImgDataUrl,
    emailImgMode,
    emailInviteIncludeLink,
    emailInviteLang,
    renderHorizontalEmailCanvas,
    resolvedEmailCardUrl,
  ]);

  const handleCopyEmailInviteBlock = async () => {
    setEmailImgHint(null);
    const { html, plainText } = buildEmailInvitationArtifacts();
    const ok = await copyRichEmailBlockSafely(html, plainText);
    if (ok) {
      flashFeedback('cp-email-block');
    } else {
      setEmailImgHint(
        'Kopeerimine ebaõnnestus selles brauseris. Proovi nuppu „Kopeeri HTML“ või salvesta ülalolev pilt.'
      );
    }
  };

  const handleCopyEmailInviteHtml = async () => {
    setEmailImgHint(null);
    const { html } = buildEmailInvitationArtifacts();
    const ok = await copyTextSafely(html);
    if (ok) {
      flashFeedback('cp-email-html');
    } else {
      setEmailImgHint('HTML-koodi kopeerimine ebaõnnestus selles brauseris.');
    }
  };

  // Interactive Mode: smooth 60fps organic wish-awakening canvas loop
  useEffect(() => {
    if (studioMode !== 'interactive' && !fullscreenOpen) return;
    let rafId = 0;
    let lastNow = performance.now();

    const renderLoop = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) * 0.001);
      lastNow = now;
      const timeSec = now * 0.001;

      if (lightsOffRef.current) {
        wishProgressRef.current = Math.min(1, wishProgressRef.current + dt / 4.2);
      } else {
        wishProgressRef.current = Math.max(0, wishProgressRef.current - dt / 1.1);
      }
      darknessRef.current = wishProgressRef.current;

      // Prune expired interactive particles cleanly
      interactiveSparksRef.current = interactiveSparksRef.current.filter(
        (sp) => timeSec - sp.bornAt <= sp.life
      );
      interactiveMeteorsRef.current = interactiveMeteorsRef.current.filter(
        (m) => timeSec - m.bornAt <= m.duration
      );

      const targets = [
        interactiveBgCanvasRef.current,
        fullscreenOpen ? fullscreenBgCanvasRef.current : null,
      ];

      for (const canvas of targets) {
        if (!canvas) continue;
        const rect = canvas.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) continue;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.round(rect.width * dpr);
        const h = Math.round(rect.height * dpr);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        const ctx = canvas.getContext('2d');
        if (!ctx) continue;

        drawGreetingCardFrame({
          ctx,
          width: w,
          height: h,
          darkness: darknessRef.current,
          reveal: wishProgressRef.current,
          wishProgress: wishProgressRef.current,
          timeSec,
          palette: activePaletteRef.current,
          motif: activeMotifRef.current,
          logoLockup: activeLogoLockupRef.current,
          copy: activeCopyRef.current,
          renderTypography: false,
          interactiveSparks: interactiveSparksRef.current,
          interactiveMeteors: interactiveMeteorsRef.current,
        });
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(rafId);
  }, [studioMode, fullscreenOpen]);

  // Video Mode: full high-DPI choreographed canvas playback loop
  useEffect(() => {
    if (studioMode !== 'video') return;
    let rafId = 0;
    let lastTs = performance.now();
    let uiAcc = 0;

    const renderVideoLoop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (videoPlayingRef.current) {
        let next = videoProgressRef.current + dt / VIDEO_DURATION_SEC;
        if (next >= 1) {
          next = recordingRef.current ? 1 : 0;
        }
        videoProgressRef.current = next;
        uiAcc += dt;
        if (uiAcc >= 0.05) {
          uiAcc = 0;
          setVideoProgress(next);
        }
      }

      const canvas = videoCanvasRef.current;
      if (canvas) {
        const spec = activeAspectRef.current;
        if (canvas.width !== spec.width || canvas.height !== spec.height) {
          canvas.width = spec.width;
          canvas.height = spec.height;
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const choreo = getVideoChoreographyState(videoProgressRef.current);
          drawGreetingCardFrame({
            ctx,
            width: spec.width,
            height: spec.height,
            darkness: choreo.darkness,
            reveal: choreo.reveal,
            wishProgress: choreo.wishProgress,
            buttonPress: choreo.buttonPress,
            timeSec: now * 0.001,
            palette: activePaletteRef.current,
            motif: activeMotifRef.current,
            logoLockup: activeLogoLockupRef.current,
            copy: activeCopyRef.current,
            renderTypography: true,
          });
        }
      }

      rafId = requestAnimationFrame(renderVideoLoop);
    };

    rafId = requestAnimationFrame(renderVideoLoop);
    return () => cancelAnimationFrame(rafId);
  }, [studioMode]);

  const handleSelectPreset = (id: string) => {
    const found = GREETING_CARD_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(found.id);
    setAspectId(found.defaultAspect);
    setPaletteId(found.defaultPalette);
    setMotifId(found.defaultMotif);
    setLogoLockup(found.defaultLogoLockup);
    setCopy({ ...found.copy });
    setLightsOff(false);
    videoProgressRef.current = 0;
    setVideoProgress(0);
  };

  const handleUpdateCopyField = <K extends keyof CardCopyConfig>(
    key: K,
    value: CardCopyConfig[K]
  ) => {
    setCopy((prev) => ({ ...prev, [key]: value }));
  };

  const triggerDirectDownload = useCallback((url: string, fileName: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, []);

  const stageReadyExport = useCallback(
    (next: Omit<ReadyExportAsset, 'blobUrl' | 'sizeLabel'>): ReadyExportAsset => {
      if (readyExportUrlRef.current) {
        URL.revokeObjectURL(readyExportUrlRef.current);
      }
      const blobUrl = URL.createObjectURL(next.blob);
      readyExportUrlRef.current = blobUrl;
      const asset: ReadyExportAsset = {
        ...next,
        blobUrl,
        sizeLabel: formatByteSize(next.blob.size),
      };
      setReadyExport(asset);
      return asset;
    },
    []
  );

  const canNativeShareFile = useMemo(() => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      return false;
    }
    if (!readyExport) return false;
    try {
      if (typeof navigator.canShare === 'function') {
        const testFile = new File([readyExport.blob], readyExport.fileName, {
          type: readyExport.mimeType,
        });
        return navigator.canShare({ files: [testFile] });
      }
      return true;
    } catch {
      return false;
    }
  }, [readyExport]);

  const handleShareReadyExport = async () => {
    if (!readyExport || typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      return;
    }
    try {
      const file = new File([readyExport.blob], readyExport.fileName, {
        type: readyExport.mimeType,
      });
      await navigator.share({
        title: readyExport.label,
        files: [file],
      });
      flashFeedback('share-file');
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setRecordError('Faili jagamine ebaõnnestus selles brauseris. Proovi otselinki või HTML-koodi kopeerimist.');
    }
  };

  const handleCopyReadyHtml = async () => {
    if (!readyExport?.htmlSource) return;
    const copied = await copyTextSafely(readyExport.htmlSource);
    if (copied) {
      flashFeedback('cp-html');
    } else {
      setRecordError('HTML-koodi kopeerimine ebaõnnestus selles brauseris.');
    }
  };

  const handleDownloadInteractiveHtml = () => {
    setRecordError(null);
    try {
      const html = buildStandaloneInteractiveCardHtml({
        copy,
        palette: activePalette,
        motif: motifId,
        logoLockup,
        aspect: activeAspect,
      });
      const fileName = `million-glow-interactive-card-${presetId}.html`;
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const asset = stageReadyExport({
        kind: 'html',
        label: 'Interaktiivne HTML-kaart',
        fileName,
        mimeType: 'text/html',
        blob,
        htmlSource: html,
      });
      triggerDirectDownload(asset.blobUrl, fileName);
      flashFeedback('dl-html');
    } catch {
      setRecordError('HTML-kaardi loomine ebaõnnestus. Proovi uuesti.');
    }
  };

  const handleDownloadPng = (mode: 'day' | 'night') => {
    setRecordError(null);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = activeAspect.width;
      canvas.height = activeAspect.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setRecordError('PNG pildi loomine ebaõnnestus.');
        return;
      }

      drawGreetingCardFrame({
        ctx,
        width: activeAspect.width,
        height: activeAspect.height,
        darkness: mode === 'night' ? 1 : 0,
        reveal: mode === 'night' ? 1 : 0,
        timeSec: 3.4,
        palette: activePalette,
        motif: motifId,
        logoLockup,
        copy,
        renderTypography: true,
      });

      const dataUrl = canvas.toDataURL('image/png');
      const blob = dataUrlToBlob(dataUrl);
      const fileName = `million-glow-card-${mode}-${aspectId.replace(':', 'x')}.png`;
      const asset = stageReadyExport({
        kind: 'png',
        label: mode === 'night' ? 'PNG-kaart (Öö)' : 'PNG-kaart (Päev)',
        fileName,
        mimeType: 'image/png',
        blob,
      });
      triggerDirectDownload(asset.blobUrl, fileName);
      flashFeedback(`dl-png-${mode}`);
    } catch {
      setRecordError('PNG salvestamine ebaõnnestus. Proovi uuesti.');
    }
  };

  const handleRecordWebm = useCallback(async () => {
    if (isRecording) return;
    setRecordError(null);

    if (typeof MediaRecorder === 'undefined') {
      setRecordError('Sinu brauser ei toeta lühivideo salvestamist.');
      return;
    }

    const recordCanvas = document.createElement('canvas');
    recordCanvas.width = activeAspect.width;
    recordCanvas.height = activeAspect.height;
    const ctx = recordCanvas.getContext('2d');
    if (!ctx || typeof recordCanvas.captureStream !== 'function') {
      setRecordError('Video eksport ei ole selles brauseris saadaval.');
      return;
    }

    try {
      setStudioMode('video');
      setIsRecording(true);
      recordingRef.current = true;
      videoProgressRef.current = 0;
      setVideoProgress(0);
      setVideoPlaying(true);

      const candidateMimes = [
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm',
        'video/mp4',
      ];
      const supportedMime =
        typeof MediaRecorder.isTypeSupported === 'function'
          ? candidateMimes.find((m) => MediaRecorder.isTypeSupported(m))
          : undefined;

      const stream = recordCanvas.captureStream(30);
      const recorder = supportedMime
        ? new MediaRecorder(stream, {
            mimeType: supportedMime,
            videoBitsPerSecond: 6_800_000,
          })
        : new MediaRecorder(stream);
      const resolvedMime = recorder.mimeType || supportedMime || 'video/webm';
      const ext = resolvedMime.includes('mp4') ? 'mp4' : 'webm';
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      const donePromise = new Promise<Blob>((resolve) => {
        recorder.onstop = () => resolve(new Blob(chunks, { type: resolvedMime }));
      });

      const durationMs = VIDEO_DURATION_SEC * 1000;
      const startTime = performance.now();
      let drawRaf = 0;

      const pumpFrames = (now: number) => {
        const elapsed = now - startTime;
        const p = Math.min(1, elapsed / durationMs);
        videoProgressRef.current = p;
        const choreo = getVideoChoreographyState(p);
        drawGreetingCardFrame({
          ctx,
          width: recordCanvas.width,
          height: recordCanvas.height,
          darkness: choreo.darkness,
          reveal: choreo.reveal,
          wishProgress: choreo.wishProgress,
          buttonPress: choreo.buttonPress,
          timeSec: elapsed * 0.001,
          palette: activePaletteRef.current,
          motif: activeMotifRef.current,
          logoLockup: activeLogoLockupRef.current,
          copy: activeCopyRef.current,
          renderTypography: true,
        });
        if (elapsed < durationMs + 150 && recordingRef.current) {
          drawRaf = requestAnimationFrame(pumpFrames);
        }
      };

      recorder.start();
      drawRaf = requestAnimationFrame(pumpFrames);

      await new Promise((r) => window.setTimeout(r, durationMs));
      cancelAnimationFrame(drawRaf);
      recorder.stop();
      const blob = await donePromise;

      const fileName = `million-glow-luhivideo-${aspectId.replace(':', 'x')}.${ext}`;
      const asset = stageReadyExport({
        kind: 'webm',
        label: `Lühivideo (.${ext})`,
        fileName,
        mimeType: resolvedMime,
        blob,
      });
      triggerDirectDownload(asset.blobUrl, fileName);
      flashFeedback('dl-webm');
    } catch {
      setRecordError('Video salvestamine ebaõnnestus. Proovi uuesti.');
    } finally {
      recordingRef.current = false;
      setIsRecording(false);
    }
  }, [activeAspect.height, activeAspect.width, aspectId, isRecording, stageReadyExport, triggerDirectDownload]);

  const handleCopyGreetingText = async () => {
    const plain = [
      copy.openingLine,
      '',
      copy.paragraph1,
      ...(copy.paragraph2.trim() ? [copy.paragraph2] : []),
      '',
      copy.closingHighlight,
      '',
      copy.signOff,
      copy.senderName,
    ].join('\n');
    const ok = await copyTextSafely(plain);
    if (ok) {
      flashFeedback('cp-text');
    }
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const label =
      draftName.trim() ||
      `${copy.closingHighlight.slice(0, 28)} (${aspectId})`;
    const next: SavedCardDraft = {
      id: `draft-${Date.now()}`,
      name: label,
      savedAt: new Date().toLocaleDateString('et-EE'),
      aspectId,
      paletteId,
      motifId,
      logoLockup,
      copy: { ...copy },
    };
    setSavedDrafts((prev) => [next, ...prev]);
    setDraftName('');
    flashFeedback('saved-draft');
  };

  const handleLoadDraft = (draft: SavedCardDraft) => {
    setAspectId(draft.aspectId);
    setPaletteId(draft.paletteId);
    setMotifId(sanitizeMotifId(draft.motifId));
    setLogoLockup(sanitizeLogoLockup(draft.logoLockup));
    setCopy({ ...draft.copy });
    setLightsOff(false);
    flashFeedback(`loaded-${draft.id}`);
  };

  const handleDeleteDraft = (id: string) => {
    setSavedDrafts((prev) => prev.filter((d) => d.id !== id));
  };

  const videoPhaseInfo = getVideoChoreographyState(videoProgress);
  const isWideAspect = aspectId === '16:9';
  const isTallAspect = aspectId === '9:16';
  // On mobile phones, adapt 16:9 interactive preview into a spacious portrait-friendly 4:5 experience (while keeping 16:9 for desktop & all exports!)
  const adaptWideToMobilePortrait = isWideAspect && isMobileViewport;
  const useWideLayout = isWideAspect && !adaptWideToMobilePortrait;
  const stageCssAspect = adaptWideToMobilePortrait ? '4 / 5' : activeAspect.cssAspect;

  /** Official Million Glow vector logo smoothly transitioning Day (monochrome) <-> Night (photoluminescent), container-scaled & strictly undistorted */
  const renderOfficialCardLogo = () => {
    const logoConcept =
      logoLockup === 'stacked'
        ? 'awake-lockup'
        : logoLockup === 'group6'
        ? 'animation-lockup'
        : 'open-hex';
    const logoVariant =
      logoLockup === 'stacked'
        ? 'stacked'
        : logoLockup === 'group6'
        ? 'wordmark'
        : 'horizontal';
    const sizeClass =
      logoLockup === 'stacked'
        ? 'block w-auto h-[clamp(30px,8.2cqmin,54px)]'
        : logoLockup === 'group6'
        ? 'block w-auto h-[clamp(16px,4.2cqmin,27px)]'
        : 'block w-auto h-[clamp(15px,3.9cqmin,26px)]';

    return (
      <div className="relative shrink-0 inline-grid place-items-center">
        {/* Daylight Official Monochrome Logo */}
        <div
          className={`col-start-1 row-start-1 transition-opacity duration-1000 ${
            lightsOff ? 'opacity-0' : 'opacity-90'
          }`}
        >
          <MillionGlowLogoSvg
            concept={logoConcept}
            variant={logoVariant}
            wordmarkStyle={wordmarkStyle}
            theme="day"
            glowAccent={activePalette.logoAccent}
            logoInk={logoInk}
            className={sizeClass}
          />
        </div>
        {/* Nighttime Official Photoluminescent Logo */}
        <div
          className={`col-start-1 row-start-1 transition-opacity duration-1000 ${
            lightsOff ? 'opacity-95' : 'opacity-0'
          }`}
          style={{
            filter: lightsOff
              ? `drop-shadow(0 0 14px ${activePalette.accent}55)`
              : 'none',
          }}
        >
          <MillionGlowLogoSvg
            concept={logoConcept}
            variant={logoVariant}
            wordmarkStyle={wordmarkStyle}
            theme="night"
            glowAccent={activePalette.logoAccent}
            logoInk={logoInk}
            className={sizeClass}
          />
        </div>
      </div>
    );
  };

  /** Reusable interactive card surface (shared between Studio Stage & Fullscreen Modal) */
  const renderInteractiveCardStage = (isModal: boolean) => {
    const starAnchor = getTreeStarAnchorNorm(
      motifId,
      useWideLayout,
      isTallAspect
    );
    const isEditorialLeft = motifId === 'crystal-spruce' && useWideLayout;

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!lightsOff) return;
      const now = performance.now();
      if (now - lastSparkTimeRef.current < 28) return;
      lastSparkTimeRef.current = now;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      spawnStarlightBurst(nx, ny, 2);
    };

    const handleCardSurfaceClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest('button')) return;
      const nextOff = !lightsOff;
      if (nextOff) {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        spawnStarlightBurst(nx, ny, 12);
      }
      handleToggleLights(nextOff);
    };

    return (
      <div
        onPointerMove={handlePointerMove}
        onClick={handleCardSurfaceClick}
        className={`relative overflow-hidden select-none cursor-pointer transition-colors duration-1000 ${
          isModal
            ? useWideLayout
              ? 'w-full max-w-4xl rounded-2xl shadow-2xl'
              : 'h-full max-h-[82vh] w-auto max-w-full rounded-2xl shadow-2xl'
            : 'w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm'
        }`}
        style={{
          aspectRatio: stageCssAspect,
          maxHeight: isModal ? '82vh' : isTallAspect ? '680px' : '640px',
          marginInline: 'auto',
          containerType: 'size',
          backgroundColor: lightsOff
            ? motifId === 'crystal-spruce'
              ? '#020B12'
              : activePalette.nightBgBottom
            : motifId === 'crystal-spruce'
            ? '#DFD8CE'
            : '#F6F5F0',
        }}
      >
        {/* Live Sculptural Daylight Spruce -> Cascading Night 3D Stardust Spruce, Aurora & Shooting Stars Canvas */}
        <canvas
          ref={isModal ? fullscreenBgCanvasRef : interactiveBgCanvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        />

        {/* Compact Minimalist Top-Right Day / Night Toggle (tucked tightly in corner, never overlaps greeting) */}
        <button
          type="button"
          onClick={() => handleToggleLights(!lightsOff)}
          aria-label={lightsOff ? 'Switch to daylight' : 'Switch to night'}
          aria-pressed={lightsOff}
          className={`absolute z-20 grid place-items-center rounded-full border backdrop-blur-sm transition-all duration-700 cursor-pointer hover:scale-105 active:scale-95 ${
            lightsOff
              ? 'border-white/15 bg-black/35 hover:border-white/35'
              : 'border-[#101820]/15 bg-white/50 hover:border-[#101820]/35'
          }`}
          style={{
            top: 'clamp(8px, 2.8cqmin, 18px)',
            right: 'clamp(8px, 2.8cqmin, 18px)',
            width: 'clamp(26px, 6.4cqmin, 36px)',
            height: 'clamp(26px, 6.4cqmin, 36px)',
          }}
        >
          <Sun
            aria-hidden="true"
            className={`col-start-1 row-start-1 w-[50%] h-[50%] text-[#101820]/75 transition-all duration-700 ease-out ${
              lightsOff
                ? 'opacity-0 rotate-90 scale-50'
                : 'opacity-100 rotate-0 scale-100'
            }`}
          />
          <Moon
            aria-hidden="true"
            className={`col-start-1 row-start-1 w-[50%] h-[50%] transition-all duration-700 ease-out ${
              lightsOff
                ? 'opacity-100 rotate-0 scale-100'
                : 'opacity-0 -rotate-90 scale-50'
            }`}
            style={{ color: activePalette.accent }}
          />
        </button>

        {/* Primary Magical Light Source: Crisp Undistorted 52x64 Million Glow Star Crowning Tree Apex + 'Make a wish...' Whisper */}
        <div
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex items-center"
          style={{
            left: `${starAnchor.x * 100}%`,
            top: `${starAnchor.y * 100}%`,
          }}
        >
          <button
            type="button"
            onClick={() => handleToggleLights(!lightsOff)}
            aria-label={
              lightsOff
                ? 'Return to daylight'
                : 'Make a wish — touch the Million Glow star'
            }
            title={lightsOff ? 'Daylight' : copy.buttonLabel || 'Make a wish...'}
            className="grid place-items-center rounded-full cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38F2FF]"
            style={{
              width: 'clamp(42px, 11.5cqmin, 64px)',
              height: 'clamp(46px, 12.5cqmin, 68px)',
            }}
          >
            <svg
              viewBox="0 0 52 64"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              aria-hidden="true"
              className={`h-auto transition-transform duration-700 ease-out group-hover:scale-110 group-active:scale-95 ${
                lightsOff ? '' : 'animate-mg-star-breathe'
              }`}
              style={{
                width: 'clamp(22px, 6.8cqmin, 40px)',
                filter: lightsOff
                  ? `drop-shadow(0 0 16px ${activePalette.accent})`
                  : `drop-shadow(0 0 8px ${activePalette.accent}44)`,
              }}
            >
              <path
                d={OPEN_HEX_M_PATH}
                fill={lightsOff ? activePalette.accent : '#101820'}
                className="transition-colors duration-1000"
              />
              <path
                d={OPEN_HEX_W_PATH}
                fill={lightsOff ? activePalette.accent : '#101820'}
                className="transition-colors duration-1000"
              />
            </svg>
          </button>

          {copy.buttonLabel.trim() && (
            <button
              type="button"
              onClick={() => handleToggleLights(true)}
              aria-hidden={lightsOff}
              tabIndex={lightsOff ? -1 : 0}
              className={`absolute left-full top-1/2 -translate-y-1/2 -ml-1 px-1 py-1 text-left italic font-medium tracking-[0.03em] text-[#101820]/80 hover:text-[#101820] whitespace-nowrap cursor-pointer transition-all duration-700 ease-out ${
                lightsOff
                  ? 'opacity-0 translate-x-2 pointer-events-none'
                  : 'opacity-100 translate-x-0'
              }`}
              style={{
                fontSize: 'clamp(10.5px, 2.5cqmin, 14px)',
              }}
            >
              <span className="inline-block animate-mg-wish-whisper">
                {copy.buttonLabel}
              </span>
            </button>
          )}
        </div>

        {/* Sculpted Editorial Typography (upper-middle sky) + Official Logo Anchored Cleanly Above Snowdrifts (Day & Night) */}
        <div
          className={`relative z-10 h-full flex flex-col ${
            isEditorialLeft
              ? 'items-start text-left ml-[49%] w-[45%] justify-between'
              : useWideLayout
              ? 'items-center text-center ml-[42%] w-[51%] justify-between'
              : 'items-center text-center w-full justify-end'
          }`}
          style={
            useWideLayout
              ? {
                  paddingTop: 'clamp(22px, 8cqmin, 56px)',
                  paddingBottom: 'clamp(42px, 21.5cqmin, 155px)',
                  paddingInline: 'clamp(8px, 2.5cqmin, 24px)',
                }
              : {
                  paddingBottom: 'clamp(34px, 13.5cqmin, 84px)',
                  paddingInline: 'clamp(16px, 5.5cqmin, 40px)',
                }
          }
        >
          {/* Dedicated Breathing Container (upper 48% on Portrait/Square stays open for tree & star) */}
          <div
            className={`w-full flex flex-col justify-between ${
              isEditorialLeft
                ? 'items-start h-full'
                : useWideLayout
                ? 'items-center h-full'
                : 'items-center h-[48%]'
            }`}
          >
            {/* Upper-Middle Morphing Daylight <-> Fairy-Tale Night Greeting Lockup */}
            <div
              className={`relative w-full max-w-[96%] grid my-auto ${
                isEditorialLeft
                  ? 'place-items-start'
                  : 'place-items-center'
              }`}
            >
              {/* DAYLIGHT OPENING VIEW */}
              <div
                className={`col-start-1 row-start-1 flex flex-col transition-all duration-700 ease-out ${
                  isEditorialLeft ? 'items-start' : 'items-center'
                } ${
                  lightsOff
                    ? 'opacity-0 -translate-y-3 pointer-events-none'
                    : 'opacity-100 translate-y-0'
                }`}
              >
                <h2
                  className={`font-semibold tracking-[-0.02em] leading-[1.22] text-[#101820] text-balance max-w-[19ch] ${
                    isEditorialLeft ? '' : 'mx-auto'
                  }`}
                  style={{
                    fontSize: useWideLayout
                      ? 'clamp(14px, 4.3cqmin, 29px)'
                      : 'clamp(15px, 4.5cqmin, 27px)',
                  }}
                >
                  {copy.openingLine}
                </h2>
              </div>

              {/* NIGHT STARLIGHT GREETING REVEAL (Headline + Subtitle -> 60° Rhombus Hairline -> Trade Signature) */}
              <div
                className={`col-start-1 row-start-1 flex flex-col transition-all duration-1000 ease-out ${
                  isEditorialLeft ? 'items-start' : 'items-center'
                } ${
                  lightsOff
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
                style={{ transitionDelay: lightsOff ? '1950ms' : '0ms' }}
              >
                {copy.eyebrow.trim() && (
                  <p
                    className={`font-brand-tag tracking-[0.2em] transition-all duration-1000 ${
                      lightsOff
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-3'
                    }`}
                    style={{
                      color: activePalette.accent,
                      fontSize: 'clamp(8px, 1.9cqmin, 10.5px)',
                      marginBottom: 'clamp(4px, 1.2cqmin, 10px)',
                      transitionDelay: lightsOff ? '2050ms' : '0ms',
                    }}
                  >
                    {copy.eyebrow}
                  </p>
                )}

                {copy.headlineFirst ? (
                  <>
                    <p
                      className={`font-semibold tracking-[-0.02em] leading-[1.16] text-[#F8FAFC] text-balance max-w-[15.5ch] transition-all duration-1000 ${
                        isEditorialLeft ? '' : 'mx-auto'
                      } ${
                        lightsOff
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-3'
                      }`}
                      style={{
                        fontSize: useWideLayout
                          ? 'clamp(15px, 4.35cqmin, 29px)'
                          : 'clamp(16px, 4.5cqmin, 27px)',
                        textShadow: `0 0 24px ${activePalette.accent}77`,
                        transitionDelay: lightsOff ? '2150ms' : '0ms',
                      }}
                    >
                      {copy.closingHighlight}
                    </p>

                    {copy.paragraph1.trim() && (
                      <p
                        className={`leading-[1.52] text-[#DCE8F4]/95 text-balance max-w-[30ch] transition-all duration-1000 ${
                          isEditorialLeft ? '' : 'mx-auto'
                        } ${
                          lightsOff
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-3'
                        }`}
                        style={{
                          marginTop: 'clamp(6px, 1.6cqmin, 14px)',
                          fontSize: useWideLayout
                            ? 'clamp(11px, 2.75cqmin, 16.5px)'
                            : 'clamp(11.5px, 2.95cqmin, 16.5px)',
                          transitionDelay: lightsOff ? '2450ms' : '0ms',
                        }}
                      >
                        {copy.paragraph1}
                      </p>
                    )}

                    {copy.paragraph2.trim() && (
                      <p
                        className={`leading-[1.52] text-[#CBD5E1] text-balance max-w-[30ch] transition-all duration-1000 ${
                          isEditorialLeft ? '' : 'mx-auto'
                        } ${
                          lightsOff
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-3'
                        }`}
                        style={{
                          marginTop: 'clamp(4px, 1.1cqmin, 9px)',
                          fontSize: useWideLayout
                            ? 'clamp(10.5px, 2.65cqmin, 16px)'
                            : 'clamp(11px, 2.85cqmin, 16px)',
                          transitionDelay: lightsOff ? '2650ms' : '0ms',
                        }}
                      >
                        {copy.paragraph2}
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    {copy.paragraph1.trim() && (
                      <p
                        className={`leading-[1.52] text-[#EEF3F9] text-balance max-w-[30ch] transition-all duration-1000 ${
                          isEditorialLeft ? '' : 'mx-auto'
                        } ${
                          lightsOff
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-3'
                        }`}
                        style={{
                          fontSize: useWideLayout
                            ? 'clamp(10.5px, 2.65cqmin, 16px)'
                            : 'clamp(11px, 2.85cqmin, 16px)',
                          transitionDelay: lightsOff ? '2150ms' : '0ms',
                        }}
                      >
                        {copy.paragraph1}
                      </p>
                    )}

                    {copy.paragraph2.trim() && (
                      <p
                        className={`leading-[1.52] text-[#CBD5E1] text-balance max-w-[30ch] transition-all duration-1000 ${
                          isEditorialLeft ? '' : 'mx-auto'
                        } ${
                          lightsOff
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-3'
                        }`}
                        style={{
                          marginTop: 'clamp(4px, 1.1cqmin, 9px)',
                          fontSize: useWideLayout
                            ? 'clamp(10.5px, 2.65cqmin, 16px)'
                            : 'clamp(11px, 2.85cqmin, 16px)',
                          transitionDelay: lightsOff ? '2400ms' : '0ms',
                        }}
                      >
                        {copy.paragraph2}
                      </p>
                    )}

                    <p
                      className={`font-semibold tracking-[-0.02em] leading-[1.18] text-[#F8FAFC] text-balance max-w-[16ch] transition-all duration-1000 ${
                        isEditorialLeft ? '' : 'mx-auto'
                      } ${
                        lightsOff
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-3'
                      }`}
                      style={{
                        marginTop: 'clamp(8px, 2.1cqmin, 16px)',
                        fontSize: useWideLayout
                          ? 'clamp(13px, 3.6cqmin, 24px)'
                          : 'clamp(14px, 3.9cqmin, 23px)',
                        textShadow: `0 0 22px ${activePalette.accent}77`,
                        transitionDelay: lightsOff ? '2650ms' : '0ms',
                      }}
                    >
                      {copy.closingHighlight}
                    </p>
                  </>
                )}

                {/* 60° Rhombus Hairline Divider + Refined Trade Signature */}
                <div
                  className={`flex flex-col transition-all duration-1000 ${
                    isEditorialLeft ? 'items-start' : 'items-center'
                  } ${
                    lightsOff
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3'
                  }`}
                  style={{
                    marginTop: 'clamp(12px, 3.2cqmin, 26px)',
                    transitionDelay: lightsOff ? '2850ms' : '0ms',
                  }}
                >
                  <div
                    className={`flex items-center gap-2.5 ${
                      isEditorialLeft ? 'justify-start' : 'justify-center'
                    }`}
                    style={{ marginBottom: 'clamp(8px, 2cqmin, 16px)' }}
                    aria-hidden="true"
                  >
                    {!isEditorialLeft && (
                      <span
                        className="h-[1px] w-7 sm:w-10"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${activePalette.accent}99)`,
                        }}
                      />
                    )}
                    <svg
                      width="7"
                      height="11"
                      viewBox="0 0 16 26"
                      className="shrink-0"
                      style={{
                        filter: `drop-shadow(0 0 6px ${activePalette.accent}bb)`,
                      }}
                    >
                      <path
                        d="M8 0L16 13L8 26L0 13Z"
                        fill={activePalette.accent}
                      />
                    </svg>
                    <span
                      className={
                        isEditorialLeft
                          ? 'h-[1px] w-14 sm:w-20'
                          : 'h-[1px] w-7 sm:w-10'
                      }
                      style={{
                        background: `linear-gradient(90deg, ${activePalette.accent}99, transparent)`,
                      }}
                    />
                  </div>

                  {copy.signOff.trim() && (
                    <p
                      className="italic text-[#B8C4D0]"
                      style={{ fontSize: 'clamp(9px, 2.1cqmin, 12.5px)' }}
                    >
                      {copy.signOff}
                    </p>
                  )}

                  {copy.senderName.trim() && (
                    <p
                      className="font-brand-tag uppercase opacity-90"
                      style={{
                        color: activePalette.accent,
                        fontSize: 'clamp(8px, 1.9cqmin, 11.5px)',
                        letterSpacing: '0.32em',
                        wordSpacing: '0.45em',
                        marginTop: copy.signOff.trim()
                          ? 'clamp(3px, 0.7cqmin, 6px)'
                          : '0px',
                        textShadow: `0 0 12px ${activePalette.accent}55`,
                      }}
                    >
                      {copy.senderName}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Official Undistorted Million Glow Vector Logo — Anchored Cleanly Above Snowdrifts (Day & Night) */}
            <div
              className="shrink-0"
              style={{ paddingTop: 'clamp(8px, 2cqmin, 18px)' }}
            >
              {renderOfficialCardLogo()}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="py-10 lg:py-12 space-y-10">
      {/* Studio Room Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-7 border-b border-zinc-200 dark:border-zinc-800/80">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-spec text-zinc-500 dark:text-zinc-400">
            <span>Million Glow Stuudio</span>
            <span aria-hidden="true">·</span>
            <span>Interaktiivsed kaardid &amp; lühivideod</span>
            <span aria-hidden="true">·</span>
            <span>HTML · WebM · PNG</span>
          </div>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white text-balance">
            Muinasjutulised jõulukaardid ja interaktiivsed lühivideod
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            Ametliku Million Glow logoga pühadekaardid ja 12-sekundilised lühivideod. Valguse kustumisel ärkavad 3D-spiraalkuusk, virmalised ja langevad tähed — pimedas saab kursorit liigutades maalida tähetolmu ning klikkides lasta soovitähti.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setFullscreenOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-900 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Täisekraani eelvaade</span>
          </button>
          <button
            type="button"
            onClick={() => {
              handleDownloadInteractiveHtml();
              exportPanelRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
              });
            }}
            className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505]"
          >
            {feedbackKey === 'dl-html' ? (
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {feedbackKey === 'dl-html'
                ? 'HTML-kaart valmis'
                : 'Laadi interaktiivne kaart (.html)'}
            </span>
          </button>
        </div>
      </section>

      {/* TOP SIDE-BY-SIDE SHOWCASE: Live Interactive Card (Left) + Horizontal 16:9 Email Image (Right) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Live Interactive Card / Video Stage */}
        <div className="lg:col-span-7 space-y-4">
          {/* Stage Top Control Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-2.5">
            <div
              className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
              role="tablist"
              aria-label="Loomeruumi režiim"
            >
              <button
                type="button"
                role="tab"
                aria-selected={studioMode === 'interactive'}
                onClick={() => setStudioMode('interactive')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  studioMode === 'interactive'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Interaktiivne kaart</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={studioMode === 'video'}
                onClick={() => {
                  setStudioMode('video');
                  videoProgressRef.current = 0;
                  setVideoProgress(0);
                  setVideoPlaying(true);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  studioMode === 'video'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Lühivideo ({VIDEO_DURATION_SEC} s)</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {studioMode === 'interactive' ? (
                <>
                  {lightsOff && (
                    <button
                      type="button"
                      onClick={() => launchWishStar()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#056C77]/40 dark:border-[#38F2FF]/40 text-[#056C77] dark:text-[#38F2FF] hover:bg-[#38F2FF]/10 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Soovitäht ✨</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleToggleLights(!lightsOff)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {lightsOff ? (
                      <>
                        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Valgus sisse</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Kustuta valgus</span>
                      </>
                    )}
                  </button>
                </>
              ) : (
                <span className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400 px-2">
                  {activeAspect.width} × {activeAspect.height} px · 30 fps
                </span>
              )}
            </div>
          </div>

          {/* LIVE STAGE CANVAS */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-[#07080A] p-4 sm:p-6">
            {studioMode === 'interactive' ? (
              <div className="space-y-2.5">
                <div
                  className="mx-auto"
                  style={{
                    maxWidth: adaptWideToMobilePortrait
                      ? '420px'
                      : aspectId === '9:16'
                      ? '380px'
                      : aspectId === '4:5'
                      ? '480px'
                      : aspectId === '1:1'
                      ? '520px'
                      : '100%',
                  }}
                >
                  {renderInteractiveCardStage(false)}
                </div>
                {adaptWideToMobilePortrait && (
                  <p className="text-center text-[11px] text-zinc-500 dark:text-zinc-400">
                    Mobiilis kohandatud püstkompositsioon · Video, PNG ja arvutivaate HTML säilitavad 16:9 formaadi.
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div
                  className="mx-auto rounded-xl overflow-hidden border border-zinc-300 dark:border-zinc-800 bg-[#050505] shadow-md"
                  style={{
                    maxWidth:
                      aspectId === '9:16'
                        ? '360px'
                        : aspectId === '4:5'
                        ? '470px'
                        : aspectId === '1:1'
                        ? '500px'
                        : '100%',
                  }}
                >
                  <canvas
                    ref={videoCanvasRef}
                    className="w-full h-auto block"
                    aria-label="Million Glow interaktiivse lühivideo eelvaade"
                  />
                </div>

                {/* Video Timeline Scrubber & Playback Controls */}
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setVideoPlaying((v) => !v)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] cursor-pointer whitespace-nowrap"
                      >
                        {videoPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Paus</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Esita</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          videoProgressRef.current = 0;
                          setVideoProgress(0);
                          setVideoPlaying(true);
                        }}
                        aria-label="Alusta algusest"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span>{videoPhaseInfo.phaseLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {(videoProgress * VIDEO_DURATION_SEC).toFixed(1)}s /{' '}
                        {VIDEO_DURATION_SEC}.0s
                      </span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={1000}
                    value={Math.round(videoProgress * 1000)}
                    onChange={(e) => {
                      const next = Number(e.target.value) / 1000;
                      videoProgressRef.current = next;
                      setVideoProgress(next);
                      setVideoPlaying(false);
                    }}
                    aria-label="Lühivideo ajajoon"
                    className="w-full accent-[#101820] dark:accent-[#38F2FF] cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Dedicated Horizontal 16:9 Email Image (Native <img> for instant long-press / right-click / drag-to-email) */}
        <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950 dark:text-white">
                <Mail className="w-3.5 h-3.5 text-[#056C77] dark:text-[#38F2FF] shrink-0" aria-hidden="true" />
                <span className="truncate">E-kirja pilt (horisontaalne)</span>
              </div>
              <div className="mt-1 flex items-center gap-1.5 font-mono-spec text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                <span>16:9</span>
                <span aria-hidden="true">·</span>
                <span>1600 × 900 px</span>
                {emailImgSizeLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{emailImgSizeLabel}</span>
                  </>
                )}
              </div>
            </div>

            <div
              className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shrink-0"
              role="group"
              aria-label="E-kirja pildi vaade"
            >
              <button
                type="button"
                onClick={() => setEmailImgMode('night')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  emailImgMode === 'night'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                <Moon className="w-3 h-3" aria-hidden="true" />
                <span>Öö</span>
              </button>
              <button
                type="button"
                onClick={() => setEmailImgMode('day')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  emailImgMode === 'day'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                <Sun className="w-3 h-3" aria-hidden="true" />
                <span>Päev</span>
              </button>
            </div>
          </div>

          {/* Unobstructed native <img> so mobile long-press & desktop right-click / drag-to-email always work directly */}
          <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-[#050A11]">
            {emailImgDataUrl ? (
              <img
                src={emailImgDataUrl}
                alt={`Million Glow horisontaalne jõulukaart e-kirja jaoks (${emailImgMode === 'night' ? 'öövaade' : 'päevavaade'})`}
                referrerPolicy="no-referrer"
                draggable
                className="w-full h-auto block select-auto"
              />
            ) : (
              <div className="aspect-video w-full flex items-center justify-center text-xs text-zinc-400">
                Valmistan e-kirja pilti...
              </div>
            )}
          </div>

          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            E-kirja lisamiseks <span className="font-medium text-zinc-900 dark:text-zinc-200">hoia pildil sõrme</span> (mobiilis) või tee <span className="font-medium text-zinc-900 dark:text-zinc-200">paremklõps</span> (arvutis) → „Salvesta pilt“ või „Kopeeri pilt“.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={emailImgBlobUrl ?? emailImgDataUrl}
              download={emailImgFileName}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Salvesta JPG</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmailImage}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              {feedbackKey === 'cp-email-img' ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {feedbackKey === 'cp-email-img' ? 'Pilt kopeeritud' : 'Kopeeri pilt'}
              </span>
            </button>

            {canShareEmailImage && (
              <button
                type="button"
                onClick={handleShareEmailImage}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] dark:border-[#38F2FF] dark:text-[#38F2FF] hover:bg-[#056C77]/10 dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer whitespace-nowrap"
              >
                {feedbackKey === 'share-email-img' ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>Jaga</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setEmailLightboxOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Suurenda</span>
            </button>
          </div>

          {emailImgHint && (
            <p className="text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
              {emailImgHint}
            </p>
          )}

          {/* ONE-CLICK COPYABLE EMAIL INVITATION BLOCK (Clickable horizontal card + CTA button OR clean Image + Text) */}
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-950 dark:text-white">
                <Link2 className="w-3.5 h-3.5 text-[#056C77] dark:text-[#38F2FF] shrink-0" aria-hidden="true" />
                <span>E-kirja kutseplokk</span>
              </div>

              <div className="flex items-center gap-1.5">
                <div
                  className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shrink-0"
                  role="group"
                  aria-label="Kutseploki režiim"
                >
                  <button
                    type="button"
                    onClick={() => setEmailInviteIncludeLink(true)}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      emailInviteIncludeLink
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                    }`}
                  >
                    Lingiga
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmailInviteIncludeLink(false)}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      !emailInviteIncludeLink
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                    }`}
                  >
                    Ainult pilt + tekst
                  </button>
                </div>

                <div
                  className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shrink-0"
                  role="group"
                  aria-label="Kutseploki keel"
                >
                  <button
                    type="button"
                    onClick={() => setEmailInviteLang('en')}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      emailInviteLang === 'en'
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmailInviteLang('et')}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      emailInviteLang === 'et'
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                    }`}
                  >
                    ET
                  </button>
                </div>
              </div>
            </div>

            {emailInviteIncludeLink && (
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label
                    htmlFor="email-card-link-input"
                    className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    Kaardi avalik link (pikk aadress jääb e-kirjas peitu)
                  </label>
                  <a
                    href={resolvedEmailCardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#056C77] dark:text-[#38F2FF] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Testi linki</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
                <input
                  id="email-card-link-input"
                  type="url"
                  value={emailCardUrl}
                  onChange={(e) => setEmailCardUrl(e.target.value)}
                  placeholder="https://sinu-kaart.netlify.app"
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                />
                {isTempDevUrl && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-amber-700 dark:text-amber-400">
                    Praegu on taga ajutine eelvaate link. Kleebi siia oma avalik link (nt Netlify Dropist) või vali ülal <span className="font-semibold">Ainult pilt + tekst</span>.
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyEmailInviteBlock}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
              >
                {feedbackKey === 'cp-email-block' ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {feedbackKey === 'cp-email-block'
                    ? 'Kutseplokk kopeeritud!'
                    : 'Kopeeri e-kirja plokk'}
                </span>
              </button>

              {emailInviteIncludeLink && (
                <button
                  type="button"
                  onClick={handleCopyRecipientLink}
                  className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {feedbackKey === 'cp-card-link' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {feedbackKey === 'cp-card-link'
                      ? 'Link kopeeritud'
                      : 'Kopeeri link'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopyEmailInviteHtml}
                className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                {feedbackKey === 'cp-email-html' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {feedbackKey === 'cp-email-html'
                    ? 'HTML kopeeritud'
                    : 'Kopeeri HTML'}
                </span>
              </button>
            </div>

            <p className="text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              {emailInviteIncludeLink
                ? 'Pikk URL jääb e-kirjas peitu ilusa pildi ja nupu taha — vajuta „Kopeeri e-kirja plokk“ ja kleebi (Ctrl+V) otse Gmaili või Outlooki.'
                : 'Kleebi (Ctrl+V) otse e-kirja — saaja näeb puhast horisontaalset jõulukaarti ja allkirja ilma ühegi välise lingita.'}
            </p>
          </div>
        </div>
      </section>

      {/* LOWER WORKSPACE: Export Bar, Copy Editor & Drafts (Left) + Templates & Style (Right) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          {/* EXPORT & SHARE BAR */}
          <div
            ref={exportPanelRef}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-brand-tag text-[10px] tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                Eksport &amp; Jagamine
              </span>
              <span className="font-mono-spec text-[11px] text-zinc-500 dark:text-zinc-400">
                {activeAspect.label} · {activePalette.code}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={handleDownloadInteractiveHtml}
                className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[42px] rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
              >
                {feedbackKey === 'dl-html' ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>HTML-kaart</span>
              </button>

              <button
                type="button"
                disabled={isRecording}
                onClick={handleRecordWebm}
                className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[42px] rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] hover:bg-[#056C77]/10 dark:border-[#38F2FF] dark:text-[#38F2FF] dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                {isRecording ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : feedbackKey === 'dl-webm' ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Film className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {isRecording
                    ? `Salvestan ${VIDEO_DURATION_SEC}s...`
                    : 'Video (WebM)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadPng('night')}
                className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[42px] rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                {feedbackKey === 'dl-png-night' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>PNG (Öö)</span>
              </button>

              <button
                type="button"
                onClick={handleCopyGreetingText}
                className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[42px] rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                {feedbackKey === 'cp-text' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{feedbackKey === 'cp-text' ? 'Kopeeritud' : 'Kopeeri tekst'}</span>
              </button>
            </div>

            {readyExport && (
              <div className="rounded-lg border border-[#056C77]/25 dark:border-[#38F2FF]/25 bg-[#056C77]/[0.05] dark:bg-[#38F2FF]/[0.06] p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                      {readyExport.label} valmis ({readyExport.sizeLabel})
                    </p>
                    <p className="font-mono-spec text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
                      {readyExport.fileName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReadyExport(null)}
                    aria-label="Sulge ekspordi riba"
                    className="p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={readyExport.blobUrl}
                    download={readyExport.fileName}
                    className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg text-xs font-semibold bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Salvesta fail</span>
                  </a>

                  {canNativeShareFile && (
                    <button
                      type="button"
                      onClick={handleShareReadyExport}
                      className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg text-xs font-semibold border border-[#056C77] text-[#056C77] dark:border-[#38F2FF] dark:text-[#38F2FF] hover:bg-[#056C77]/10 dark:hover:bg-[#38F2FF]/15 transition-colors cursor-pointer"
                    >
                      {feedbackKey === 'share-file' ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>Jaga / Salvesta failina</span>
                    </button>
                  )}

                  {readyExport.htmlSource && (
                    <button
                      type="button"
                      onClick={handleCopyReadyHtml}
                      className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-zinc-500 dark:hover:border-zinc-500 transition-colors cursor-pointer"
                    >
                      {feedbackKey === 'cp-html' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                      ) : (
                        <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {feedbackKey === 'cp-html'
                          ? 'HTML kopeeritud'
                          : 'Kopeeri HTML-kood'}
                      </span>
                    </button>
                  )}
                </div>

                {isEmbeddedIframe && (
                  <p className="text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                    Eelvaate aknas võib mobiilibrauser automaatse allalaadimise blokeerida. Kasuta nuppu{' '}
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      Salvesta fail
                    </span>
                    ,{' '}
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      Jaga / Salvesta failina
                    </span>{' '}
                    või ava rakendus eraldi brauseri vahekaardil.
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              <span>
                HTML-kaart sisaldab ametlikku vektorlogot, 3D-tähekuuske ja kursorit jälgivat tähetolmu.
              </span>
              <button
                type="button"
                onClick={() => handleDownloadPng('day')}
                className="inline-flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300 hover:underline cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3 h-3" aria-hidden="true" />
                <span>Laadi ka Päeva-PNG</span>
              </button>
            </div>

            {recordError && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                {recordError}
              </p>
            )}
          </div>

          {/* 03. Live Copy Editor */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-brand-tag text-[10px] tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                03 · Tekstid (Reaalajas)
              </span>
              <button
                type="button"
                onClick={() => handleSelectPreset(presetId)}
                className="text-[11px] font-medium text-zinc-500 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
              >
                Taasta malli tekst
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="card-opening-line"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                >
                  Avavaate lause (enne valguse kustutamist)
                </label>
                <textarea
                  id="card-opening-line"
                  rows={2}
                  value={copy.openingLine}
                  onChange={(e) =>
                    handleUpdateCopyField('openingLine', e.target.value)
                  }
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="card-button-label"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                  >
                    Vihje tähe juures (nt Make a wish...)
                  </label>
                  <input
                    id="card-button-label"
                    type="text"
                    value={copy.buttonLabel}
                    onChange={(e) =>
                      handleUpdateCopyField('buttonLabel', e.target.value)
                    }
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="card-eyebrow"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                  >
                    Öövaate ülasilt (Montserrat)
                  </label>
                  <input
                    id="card-eyebrow"
                    type="text"
                    value={copy.eyebrow}
                    onChange={(e) =>
                      handleUpdateCopyField('eyebrow', e.target.value)
                    }
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="card-p1"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                >
                  Tervituse 1. lõik (pimeduses)
                </label>
                <textarea
                  id="card-p1"
                  rows={2}
                  value={copy.paragraph1}
                  onChange={(e) =>
                    handleUpdateCopyField('paragraph1', e.target.value)
                  }
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label
                  htmlFor="card-p2"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                >
                  Tervituse 2. lõik (pimeduses)
                </label>
                <textarea
                  id="card-p2"
                  rows={2}
                  value={copy.paragraph2}
                  onChange={(e) =>
                    handleUpdateCopyField('paragraph2', e.target.value)
                  }
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label
                  htmlFor="card-highlight"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                >
                  Esiletõstetud lõpusoov
                </label>
                <input
                  id="card-highlight"
                  type="text"
                  value={copy.closingHighlight}
                  onChange={(e) =>
                    handleUpdateCopyField('closingHighlight', e.target.value)
                  }
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="card-signoff"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                  >
                    Lõputervitus
                  </label>
                  <input
                    id="card-signoff"
                    type="text"
                    value={copy.signOff}
                    onChange={(e) =>
                      handleUpdateCopyField('signOff', e.target.value)
                    }
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="card-sender"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                  >
                    Saatja nimi
                  </label>
                  <input
                    id="card-sender"
                    type="text"
                    value={copy.senderName}
                    onChange={(e) =>
                      handleUpdateCopyField('senderName', e.target.value)
                    }
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 04. Saved Drafts */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 space-y-3.5">
            <span className="block font-brand-tag text-[10px] tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
              04 · Salvestatud kaardid &amp; mustandid
            </span>

            <form onSubmit={handleSaveDraft} className="flex items-center gap-2">
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Nt: Partnerite jõulukaart 2026..."
                className="flex-1 min-w-0 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {feedbackKey === 'saved-draft' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>Salvesta</span>
              </button>
            </form>

            {savedDrafts.length === 0 ? (
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Salvesta siia eri klientide või kampaaniate kaardivariandid, et saaksid neid hiljem ühe klikiga avada ja eksportida.
              </p>
            ) : (
              <div className="space-y-2">
                {savedDrafts.map((draft) => (
                  <div
                    key={draft.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2"
                  >
                    <button
                      type="button"
                      onClick={() => handleLoadDraft(draft)}
                      className="text-left min-w-0 flex-1 cursor-pointer group"
                    >
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 group-hover:underline truncate">
                        {draft.name}
                      </div>
                      <div className="font-mono-spec text-[10px] text-zinc-500 dark:text-zinc-400">
                        {draft.aspectId} · {draft.savedAt}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteDraft(draft.id)}
                      aria-label={`Kustuta mustand ${draft.name}`}
                      className="p-1.5 rounded-md text-zinc-400 hover:text-red-500 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Templates, Official Logo & Visual Style */}
        <div className="lg:col-span-5 space-y-5">
          {/* 01. Templates */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-brand-tag text-[10px] tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                01 · Valmis mallid
              </span>
              <span className="font-mono-spec text-[11px] text-zinc-400">
                {GREETING_CARD_PRESETS.length} malli
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {GREETING_CARD_PRESETS.map((preset) => {
                const active = preset.id === presetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                      active
                        ? 'border-zinc-900 dark:border-[#38F2FF] bg-zinc-50 dark:bg-[#11151B]'
                        : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-950 dark:text-white">
                        {preset.name}
                      </span>
                      <span className="font-mono-spec text-[10px] text-zinc-500 dark:text-zinc-400 shrink-0">
                        {preset.defaultAspect}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {preset.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 02. Official Logo, Format, Glow Palette & Fairy-Tale Motif */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-5 space-y-5">
            <span className="block font-brand-tag text-[10px] tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
              02 · Ametlik Logo, Formaat &amp; Muinasjutuline Visuaal
            </span>

            {/* Official Million Glow Logo Lockup Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                Million Glow ametlik logo
              </label>
              <div className="grid grid-cols-3 gap-2">
                {CARD_LOGO_LOCKUPS.map((item) => {
                  const active = item.id === logoLockup;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLogoLockup(item.id)}
                      className={`text-left rounded-lg border px-2.5 py-2 transition-colors cursor-pointer ${
                        active
                          ? 'border-zinc-900 dark:border-[#38F2FF] bg-zinc-900 text-white dark:bg-[#131922]'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700'
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold">
                        {item.label}
                      </div>
                      <div
                        className={`text-[10px] leading-tight mt-0.5 ${
                          active
                            ? 'text-zinc-300 dark:text-zinc-400'
                            : 'text-zinc-500 dark:text-zinc-500'
                        }`}
                      >
                        {item.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                Kaardi / video formaat
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CARD_ASPECT_SPECS.map((spec) => {
                  const active = spec.id === aspectId;
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => setAspectId(spec.id)}
                      className={`text-left rounded-lg border px-3 py-2 transition-colors cursor-pointer ${
                        active
                          ? 'border-zinc-900 dark:border-[#38F2FF] bg-zinc-900 text-white dark:bg-[#131922]'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700'
                      }`}
                    >
                      <div className="text-xs font-semibold">{spec.label}</div>
                      <div
                        className={`text-[10.5px] ${
                          active
                            ? 'text-zinc-300 dark:text-zinc-400'
                            : 'text-zinc-500 dark:text-zinc-500'
                        }`}
                      >
                        {spec.usage}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Glow Palette */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                Fotoluminestsentne spekter
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CARD_GLOW_PALETTES.map((pal) => {
                  const active = pal.id === paletteId;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => setPaletteId(pal.id)}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-zinc-900 dark:border-[#38F2FF] bg-zinc-50 dark:bg-[#11151B]'
                          : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-zinc-950 dark:text-white truncate">
                          {pal.label}
                        </div>
                        <div className="font-mono-spec text-[10px] text-zinc-500 dark:text-zinc-400">
                          {pal.code}
                        </div>
                      </div>
                      <span
                        className="w-4 h-4 rounded-full shrink-0 border border-black/20"
                        style={{
                          background: `linear-gradient(135deg, ${pal.accent}, ${pal.secondary})`,
                        }}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fairy-Tale Night Motif */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                Muinasjutuline öömotiiv
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CARD_MOTIF_SPECS.map((m) => {
                  const active = m.id === motifId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMotifId(m.id)}
                      className={`text-left rounded-lg border px-3 py-2 transition-colors cursor-pointer ${
                        active
                          ? 'border-zinc-900 dark:border-[#38F2FF] bg-zinc-50 dark:bg-[#11151B]'
                          : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700'
                      }`}
                    >
                      <div className="text-xs font-semibold text-zinc-950 dark:text-white">
                        {m.label}
                      </div>
                      <div className="mt-0.5 text-[10.5px] leading-snug text-zinc-500 dark:text-zinc-400">
                        {m.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULLSCREEN RECIPIENT PREVIEW LIGHTBOX */}
      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interaktiivse kaardi täisekraani eelvaade"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 max-w-4xl w-full mx-auto pb-3 text-white">
            <span className="font-brand-tag text-[10px] tracking-[0.18em] text-white/75">
              Saaja vaade · {copy.senderName}
            </span>
            <div className="flex items-center gap-2">
              {lightsOff && (
                <button
                  type="button"
                  onClick={() => launchWishStar()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#38F2FF]/45 bg-[#38F2FF]/15 text-xs font-medium text-[#38F2FF] hover:bg-[#38F2FF]/25 transition-colors cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Soovitäht ✨</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/25 bg-white/10 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sulge (ESC)</span>
              </button>
            </div>
          </div>
          <div className="flex-1 max-w-4xl w-full mx-auto flex items-center justify-center min-h-0">
            {renderInteractiveCardStage(true)}
          </div>
        </div>
      )}
      {/* EMAIL IMAGE FULLSCREEN LIGHTBOX (Raw high-res <img> for effortless mobile save) */}
      {emailLightboxOpen && emailImgDataUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Horisontaalse e-kirja pildi täisekraani vaade"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 max-w-5xl w-full mx-auto pb-3 text-white">
            <span className="font-mono-spec text-xs text-white/75 tabular-nums">
              E-kirja pilt · 1600 × 900 px
            </span>
            <div className="flex items-center gap-2">
              <a
                href={emailImgBlobUrl ?? emailImgDataUrl}
                download={emailImgFileName}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#38F2FF] text-[#050505] text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Salvesta JPG</span>
              </a>
              <button
                type="button"
                onClick={() => setEmailLightboxOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/25 bg-white/10 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sulge</span>
              </button>
            </div>
          </div>
          <div className="flex-1 max-w-5xl w-full mx-auto flex flex-col items-center justify-center gap-3 min-h-0">
            <img
              src={emailImgDataUrl}
              alt="Million Glow horisontaalne jõulukaart e-kirja jaoks"
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto max-w-full rounded-xl shadow-2xl select-auto"
            />
            <p className="text-xs text-white/70 text-center">
              Hoia pildil sõrme (mobiilis) või tee paremklõps (arvutis) → „Salvesta pilt“.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
