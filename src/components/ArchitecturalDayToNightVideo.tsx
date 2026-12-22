import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Moon,
  Loader2,
} from 'lucide-react';
import {
  ARCHITECTURAL_SCENES,
  ArchitecturalSceneId,
  DEFAULT_MILLION_GLOW_PALETTE,
  drawArchitecturalGlowOverlay,
} from './PhotoluminescentSceneComposite';

export interface VideoScenePreset {
  id: ArchitecturalSceneId;
  shortLabel: string;
  title: string;
  subtitle: string;
  isOutdoor: boolean;
  /** Shows electric light ON charging the mineral wall, then switching OFF into full darkness */
  isLightSwitchDemo?: boolean;
  /** Normalized warm window zones [x, y, w, h] that softly illuminate at dusk before shutting off */
  warmWindowZones?: Array<{ x: number; y: number; w: number; h: number }>;
  /** Normalized sky top fraction for golden-hour & dusk atmospheric sky grading */
  skyHorizonY?: number;
}

export const DAY_TO_NIGHT_VIDEO_SCENES: VideoScenePreset[] = [
  {
    id: 'villa-day',
    shortLabel: 'Modernne Villa',
    title: 'Modernne põhjamaine villa · Päev → Täispimedus',
    subtitle: 'Arhitektuurne fassaadikrohv (1,0–1,6 mm) · reaalne mõõtkava',
    isOutdoor: true,
    skyHorizonY: 0.42,
    warmWindowZones: [
      { x: 0.435, y: 0.44, w: 0.34, h: 0.28 },
      { x: 0.275, y: 0.31, w: 0.068, h: 0.145 },
    ],
  },
  {
    id: 'mirror-bath',
    shortLabel: 'Peegel (Valgus kustub)',
    title: 'Taustavalgusega peegel · Valgus kustub → Järelhelendus',
    subtitle: 'Peegli tagavalgus laeb krohvi — tule kustutamisel jääb peegli ümber eriti ere helendus',
    isOutdoor: false,
    isLightSwitchDemo: true,
  },
  {
    id: 'facade-sconce',
    shortLabel: 'Fassaadivalgustid',
    title: 'Fassaadi seinavalgustid · Valgus kustub → Valgusmälu',
    subtitle: 'Seinalampide valguskoonused jäävad täispimeduses 0 W kristallidena fassaadile',
    isOutdoor: true,
    isLightSwitchDemo: true,
    skyHorizonY: 0.22,
  },
  {
    id: 'garden-wall',
    shortLabel: 'Aia Disain',
    title: 'Aia tugimüürid ja pinginišš · Päev → Täispimedus',
    subtitle: 'Krohvitud aiamüürid ja istutuskastid helendavad pimedas ilma elektrikaabliteta',
    isOutdoor: true,
    skyHorizonY: 0.26,
  },
  {
    id: 'facade-day',
    shortLabel: 'Fassaad (3 m)',
    title: 'Tume mineraalkrohviga fassaad · 3 m lähivaade',
    subtitle: '1,0–1,6 mm glowsand kristalltäppide täpne visuaalne mõõtkava',
    isOutdoor: true,
    skyHorizonY: 0.125,
    warmWindowZones: [{ x: 0.115, y: 0.27, w: 0.195, h: 0.63 }],
  },
  {
    id: 'white-living',
    shortLabel: 'Valge Elutuba',
    title: 'Valge kvartskrohv elutoas · Päev → Täispimedus',
    subtitle: 'Päeval hele põhjamaine sein, täispimeduses vaikne 0 W täheväli',
    isOutdoor: false,
  },
  {
    id: 'kitchen',
    shortLabel: 'Köök (LED-mälu)',
    title: 'Minimalistlik köök · Kapialune LED kustub → Täispimedus',
    subtitle: 'Töövalgus laeb ülemise krohvivöö — pimedas jääb töötasapinna kohale järelhelendus',
    isOutdoor: false,
    isLightSwitchDemo: true,
  },
  {
    id: 'blue-spa',
    shortLabel: 'Sinine Spa',
    title: 'Kiltkivisinine spa & terrass · Päev → Täispimedus',
    subtitle: 'Fjord Blue mineraalkrohv 0 W fotoluminestsentsiga',
    isOutdoor: false,
  },
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function formatClockTime(progress: number): string {
  // 16:00 (960 min) -> 00:30 (1470 min)
  const totalMinutes = Math.round(960 + progress * 510);
  const hours = Math.floor(totalMinutes / 60) % 24;
  const mins = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

function getPhaseLabel(progress: number, isLightSwitchDemo?: boolean): string {
  if (isLightSwitchDemo) {
    if (progress < 0.56) return 'Valgusti põleb · Laeb mineraalkrohvi (0% helendus)';
    if (progress < 0.74) return 'Valgus kustub · Ruum langeb täispimedusse';
    return 'Täispimedus · Valgusmälu helendab eriti eredalt';
  }
  if (progress < 0.3) return 'Päevavalgus · UV-laadimine';
  if (progress < 0.54) return 'Loojang · Loomulik kivi (ei helenda)';
  if (progress < 0.76) return 'Hämarik · Valgus kustub (ei helenda)';
  return 'Täispimedus · 0 W Glowsand helendus';
}

// Deterministic subtle sky stars for outdoor deep night sky
const SKY_STARS = Array.from({ length: 42 }, (_, idx) => {
  const a = Math.sin(idx * 12.9898 + 4.1414) * 43758.5453;
  const b = Math.sin(idx * 78.233 + 1.618) * 43758.5453;
  const c = Math.sin(idx * 45.164 + 2.718) * 43758.5453;
  return {
    x: a - Math.floor(a),
    y: (b - Math.floor(b)) * 0.24,
    alpha: 0.25 + (c - Math.floor(c)) * 0.55,
    size: 0.8 + (c - Math.floor(c)) * 0.9,
  };
});

export interface ArchitecturalDayToNightVideoProps {
  initialScene?: ArchitecturalSceneId;
  dosageGramsPerKg: number;
  onDosageChange?: (grams: 15 | 30) => void;
  glowPalette?: string[];
  /** Compact mode when rendered directly inside the homepage hero canvas */
  embeddedInHero?: boolean;
  isPlayingExternal?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  className?: string;
}

export const ArchitecturalDayToNightVideo: React.FC<
  ArchitecturalDayToNightVideoProps
> = ({
  initialScene = 'villa-day',
  dosageGramsPerKg = 15,
  onDosageChange,
  glowPalette = DEFAULT_MILLION_GLOW_PALETTE,
  embeddedInHero = false,
  isPlayingExternal,
  onPlayingChange,
  className = '',
}) => {
  const matchedInitial =
    DAY_TO_NIGHT_VIDEO_SCENES.find((s) => s.id === initialScene)?.id ??
    'villa-day';

  const [sceneId, setSceneId] = useState<ArchitecturalSceneId>(matchedInitial);
  const [internalPlaying, setInternalPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [progress, setProgress] = useState<number>(0);
  const [imageReady, setImageReady] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordError, setRecordError] = useState<string | null>(null);

  const isPlaying =
    typeof isPlayingExternal === 'boolean' ? isPlayingExternal : internalPlaying;

  const setPlaying = useCallback(
    (next: boolean) => {
      setInternalPlaying(next);
      onPlayingChange?.(next);
    },
    [onPlayingChange]
  );

  // Sync when parent swaps scene in hero
  useEffect(() => {
    const valid = DAY_TO_NIGHT_VIDEO_SCENES.find((s) => s.id === initialScene);
    if (valid) {
      setSceneId(valid.id);
    }
  }, [initialScene]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowBufferRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);
  const progressRef = useRef<number>(0);
  const speedRef = useRef<number>(1);
  const playingRef = useRef<boolean>(isPlaying);
  const dosageRef = useRef<number>(dosageGramsPerKg);
  const paletteRef = useRef<string[]>(glowPalette);
  const sceneIdRef = useRef<ArchitecturalSceneId>(sceneId);
  const recordingRef = useRef<boolean>(false);

  speedRef.current = speed;
  playingRef.current = isPlaying;
  dosageRef.current = dosageGramsPerKg;
  paletteRef.current = glowPalette;
  sceneIdRef.current = sceneId;

  const preset = useMemo(
    () =>
      DAY_TO_NIGHT_VIDEO_SCENES.find((s) => s.id === sceneId) ??
      DAY_TO_NIGHT_VIDEO_SCENES[0],
    [sceneId]
  );
  const presetRef = useRef<VideoScenePreset>(preset);
  presetRef.current = preset;

  const sceneCfg = ARCHITECTURAL_SCENES[sceneId];

  // Preload crisp 1376x768 photographic plate
  useEffect(() => {
    setImageReady(false);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      loadedImageRef.current = img;
      setImageReady(true);
    };
    img.src = sceneCfg.imageSrc;
  }, [sceneCfg.imageSrc]);

  const drawFrame = useCallback((p: number, timeSec: number) => {
    const canvas = canvasRef.current;
    const img = loadedImageRef.current;
    if (!canvas || !img) return;

    const width = 1376;
    const height = 768;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!glowBufferRef.current) {
      glowBufferRef.current = document.createElement('canvas');
      glowBufferRef.current.width = width;
      glowBufferRef.current.height = height;
    }
    const gBuf = glowBufferRef.current;
    const gCtx = gBuf.getContext('2d');
    if (!gCtx) return;

    const activeSceneId = sceneIdRef.current;
    const activePreset = presetRef.current;

    // Physically realistic curves:
    // For light-switch demos (backlit mirror, facade sconces, kitchen LED), keep lights ON charging until 0.56,
    // then switch OFF swiftly into pitch darkness so the charged light-memory imprint emerges dramatically!
    const isSwitch = Boolean(activePreset.isLightSwitchDemo);
    const sunsetWeight = isSwitch
      ? 0
      : smoothstep(0.22, 0.44, p) * (1 - smoothstep(0.48, 0.68, p));
    const duskWeight = isSwitch
      ? smoothstep(0.54, 0.72, p)
      : smoothstep(0.44, 0.72, p);
    const fullDarknessWeight = isSwitch
      ? smoothstep(0.62, 0.78, p)
      : smoothstep(0.66, 0.88, p);
    const glowStrength = isSwitch
      ? smoothstep(0.7, 0.86, p)
      : smoothstep(0.76, 0.94, p);

    // Subtle locked-tripod cinema push-in (1.00 -> 1.032) applied uniformly to photo + grading + glowsand
    const zoom = 1 + p * 0.032;
    const panX = (width * (zoom - 1)) * 0.5;
    const panY = (height * (zoom - 1)) * 0.45;

    ctx.save();
    ctx.clearRect(0, 0, width, height);
    ctx.translate(-panX, -panY);
    ctx.scale(zoom, zoom);

    // 1. Base architectural photograph dropping all the way to authentic full darkness (brightness ~0.11)
    const brightness = Math.max(
      0.11,
      1 - duskWeight * 0.54 - fullDarknessWeight * 0.35
    );
    const contrast = 1 + sunsetWeight * 0.06 + fullDarknessWeight * 0.18;
    const saturate = Math.max(
      0.32,
      1 + sunsetWeight * 0.14 - duskWeight * 0.3 - fullDarknessWeight * 0.38
    );
    ctx.filter = `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(3)}) saturate(${saturate.toFixed(3)})`;
    ctx.drawImage(img, 0, 0, width, height);
    ctx.filter = 'none';

    // 2. Golden Hour warm low-angle sunlight sweep (0% glow during this phase)
    if (sunsetWeight > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'soft-light';
      const sunGrad = ctx.createLinearGradient(0, 0, width * 0.85, height);
      sunGrad.addColorStop(0, `rgba(255, 162, 72, ${(sunsetWeight * 0.58).toFixed(3)})`);
      sunGrad.addColorStop(0.55, `rgba(228, 108, 46, ${(sunsetWeight * 0.4).toFixed(3)})`);
      sunGrad.addColorStop(1, `rgba(42, 24, 48, ${(sunsetWeight * 0.28).toFixed(3)})`);
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    // 3. Dusk fading into genuine pitch darkness (täispimedus)
    if (duskWeight > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      const topAlpha = Math.min(0.95, duskWeight * 0.48 + fullDarknessWeight * 0.46);
      const midAlpha = Math.min(0.92, duskWeight * 0.38 + fullDarknessWeight * 0.5);
      skyGrad.addColorStop(0, `rgba(4, 9, 22, ${topAlpha.toFixed(3)})`);
      skyGrad.addColorStop(0.5, `rgba(5, 10, 20, ${midAlpha.toFixed(3)})`);
      skyGrad.addColorStop(1, `rgba(3, 6, 12, ${Math.min(0.94, midAlpha + 0.06).toFixed(3)})`);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // Deep pitch-black veil across the scene once true darkness sets in
      if (fullDarknessWeight > 0.01) {
        ctx.fillStyle = `rgba(2, 4, 9, ${(fullDarknessWeight * 0.58).toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
      }

      // Outdoor night sky darkening above horizon + faint real stars only in full darkness
      if (activePreset.isOutdoor && activePreset.skyHorizonY) {
        const hy = activePreset.skyHorizonY * height;
        const horizonGrad = ctx.createLinearGradient(0, 0, 0, hy * 1.15);
        horizonGrad.addColorStop(
          0,
          `rgba(1, 3, 9, ${Math.min(0.96, duskWeight * 0.45 + fullDarknessWeight * 0.52).toFixed(3)})`
        );
        horizonGrad.addColorStop(
          0.75,
          `rgba(4, 10, 24, ${Math.min(0.9, duskWeight * 0.32 + fullDarknessWeight * 0.48).toFixed(3)})`
        );
        horizonGrad.addColorStop(1, 'rgba(4, 10, 24, 0)');
        ctx.fillStyle = horizonGrad;
        ctx.fillRect(0, 0, width, hy * 1.15);

        if (fullDarknessWeight > 0.35) {
          ctx.save();
          for (const star of SKY_STARS) {
            if (star.y > activePreset.skyHorizonY * 0.72) continue;
            const twinkle = 0.78 + 0.22 * Math.sin(timeSec * 1.7 + star.x * 20);
            ctx.fillStyle = `rgba(218, 232, 255, ${(
              star.alpha *
              fullDarknessWeight *
              0.42 *
              twinkle
            ).toFixed(3)})`;
            ctx.fillRect(star.x * width, star.y * height, star.size, star.size);
          }
          ctx.restore();
        }
      }
    }

    // 4. Evening interior lights turn on briefly during dusk and switch OFF when full night arrives
    if (activePreset.warmWindowZones && duskWeight > 0.08) {
      const briefEveningLight =
        smoothstep(0.45, 0.62, p) * (1 - smoothstep(0.68, 0.82, p));
      if (briefEveningLight > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (const wz of activePreset.warmWindowZones) {
          const cx = (wz.x + wz.w * 0.5) * width;
          const cy = (wz.y + wz.h * 0.5) * height;
          const rx = wz.w * width * 0.6;
          const grad = ctx.createRadialGradient(cx, cy, rx * 0.08, cx, cy, rx);
          grad.addColorStop(
            0,
            `rgba(255, 194, 118, ${(briefEveningLight * 0.28).toFixed(3)})`
          );
          grad.addColorStop(
            0.55,
            `rgba(255, 148, 62, ${(briefEveningLight * 0.12).toFixed(3)})`
          );
          grad.addColorStop(1, 'rgba(255, 140, 50, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(
            wz.x * width - rx * 0.3,
            wz.y * height - rx * 0.3,
            wz.w * width + rx * 0.6,
            wz.h * height + rx * 0.6
          );
        }
        ctx.restore();
      }
    }

    // 5. Realistic-scale 1.0–1.6 mm Million Glow photoluminescent emergence strictly on plaster walls
    drawArchitecturalGlowOverlay(
      gCtx,
      width,
      height,
      activeSceneId,
      dosageRef.current,
      glowStrength > 0.02,
      paletteRef.current,
      null,
      {
        glowStrengthOverride: glowStrength,
        skipSceneDim: true,
        shimmerPhase: timeSec,
      }
    );

    ctx.save();
    ctx.globalCompositeOperation = glowStrength > 0.02 ? 'screen' : 'source-over';
    ctx.drawImage(gBuf, 0, 0, width, height);
    ctx.restore();

    ctx.restore();
  }, []);

  // Main 60 fps animation loop
  useEffect(() => {
    if (!imageReady) return;
    let rafId = 0;
    let lastTs = performance.now();
    let uiSyncAccumulator = 0;

    // Draw initial frame immediately
    drawFrame(progressRef.current, lastTs * 0.001);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (playingRef.current) {
        // 14 seconds for a smooth hyper-realistic day-to-night cycle at 1x
        const cycleDuration = 14 / speedRef.current;
        let next = progressRef.current + dt / cycleDuration;
        if (next >= 1) {
          if (recordingRef.current) {
            next = 1;
          } else {
            // Brief 1.4s dwell at deep night before looping cleanly back to daylight
            next = 0;
          }
        }
        progressRef.current = next;
        uiSyncAccumulator += dt;
        if (uiSyncAccumulator >= 0.06) {
          uiSyncAccumulator = 0;
          setProgress(next);
        }
      }

      drawFrame(progressRef.current, now * 0.001);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [imageReady, drawFrame]);

  // Redraw immediately when dosage or palette changes while paused
  useEffect(() => {
    if (imageReady) {
      drawFrame(progressRef.current, performance.now() * 0.001);
    }
  }, [dosageGramsPerKg, glowPalette, imageReady, drawFrame]);

  const handleScrub = (val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    progressRef.current = clamped;
    setProgress(clamped);
    drawFrame(clamped, performance.now() * 0.001);
  };

  const handleRestart = () => {
    progressRef.current = 0;
    setProgress(0);
    setPlaying(true);
  };

  const handleRecordWebm = async () => {
    const canvas = canvasRef.current;
    if (!canvas || isRecording) return;
    setRecordError(null);

    if (
      typeof MediaRecorder === 'undefined' ||
      typeof canvas.captureStream !== 'function'
    ) {
      setRecordError('Sinu brauser ei toeta video eksporti.');
      return;
    }

    try {
      setIsRecording(true);
      recordingRef.current = true;
      progressRef.current = 0;
      setProgress(0);
      setPlaying(true);

      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const stream = canvas.captureStream(30);
      const recorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 6_000_000,
      });
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      const donePromise = new Promise<Blob>((resolve) => {
        recorder.onstop = () => {
          resolve(new Blob(chunks, { type: mimeType }));
        };
      });

      recorder.start();
      const recordMs = Math.round((14 / speedRef.current) * 1000);
      await new Promise((r) => setTimeout(r, recordMs));
      recorder.stop();
      const blob = await donePromise;

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `million-glow-paev-oo-${sceneIdRef.current}-${dosageRef.current}g.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch {
      setRecordError('Video salvestamine ebaõnnestus.');
    } finally {
      recordingRef.current = false;
      setIsRecording(false);
    }
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#05070B] select-none ${className}`}
    >
      {/* 1376x768 hyper-realistic day-to-night canvas */}
      <canvas
        ref={canvasRef}
        aria-label={preset.title}
        className="w-full h-full object-cover object-center block"
      />

      {!imageReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#05070B] text-zinc-400 text-xs">
          Laadin arhitektuurikaadrit...
        </div>
      )}

      {/* Top subtle timecode & daylight/night phase readout when standalone */}
      {!embeddedInHero && (
        <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
          <div className="px-3.5 py-2 rounded-md bg-black/60 backdrop-blur-md border border-white/15">
            <p className="text-xs font-medium text-[#F4F4F0]">{preset.title}</p>
            <p className="text-[11px] text-zinc-300 mt-0.5">{preset.subtitle}</p>
          </div>
          <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-md bg-black/60 backdrop-blur-md border border-white/15 font-mono-spec tabular-nums text-xs text-[#F4F4F0]">
            {progress < 0.56 ? (
              <Sun className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-[#38F2FF]" aria-hidden="true" />
            )}
            <span>{formatClockTime(progress)}</span>
            <span className="text-zinc-500" aria-hidden="true">
              ·
            </span>
            <span className="text-zinc-300">
              {getPhaseLabel(progress, preset.isLightSwitchDemo)}
            </span>
          </div>
        </div>
      )}

      {/* Bottom Video Control Bar */}
      <div
        className={`absolute left-0 right-0 bottom-0 z-20 ${
          embeddedInHero
            ? 'px-4 sm:px-8 pb-4 pt-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent'
            : 'p-4 sm:p-5 bg-gradient-to-t from-black/90 via-black/65 to-transparent'
        }`}
      >
        <div className={embeddedInHero ? 'max-w-[1200px] mx-auto' : ''}>
          {/* Scene Switcher & Timecode Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {DAY_TO_NIGHT_VIDEO_SCENES.map((item) => {
                const active = item.id === sceneId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSceneId(item.id)}
                    className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#38F2FF] text-[#050505]'
                        : 'bg-black/55 text-zinc-200 border border-white/15 hover:bg-black/80'
                    }`}
                  >
                    {item.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 font-mono-spec tabular-nums text-xs text-zinc-200">
              {progress < 0.56 ? (
                <Sun className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#38F2FF]" aria-hidden="true" />
              )}
              <span className="text-[#F4F4F0] font-medium">
                {formatClockTime(progress)}
              </span>
              <span className="text-zinc-500 hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-zinc-300 hidden sm:inline">
                {getPhaseLabel(progress, preset.isLightSwitchDemo)}
              </span>
            </div>
          </div>

          {/* Timeline Scrubber */}
          <div className="relative flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round(progress * 1000)}
              onChange={(e) => handleScrub(Number(e.target.value) / 1000)}
              aria-label="Aja liugur päevast öösse"
              className="w-full h-1.5 accent-[#38F2FF] bg-white/20 rounded-lg cursor-pointer"
            />
          </div>

          {/* Phase Jump Markers + Playback Controls */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying(!isPlaying)}
                className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-md text-xs font-semibold bg-[#F4F4F0] text-[#050505] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Paus</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Mängi</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-md text-xs font-medium bg-black/55 text-zinc-200 border border-white/15 hover:bg-black/80 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title="Alusta päevavalgusest"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Algusest</span>
              </button>

              <button
                type="button"
                onClick={() => setSpeed(speed === 1 ? 2 : 1)}
                className="px-2.5 min-h-[38px] rounded-md text-xs font-mono-spec tabular-nums font-medium bg-black/55 text-zinc-200 border border-white/15 hover:bg-black/80 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title="Kiirus"
              >
                {speed}×
              </button>

              {/* Quick phase buttons */}
              <div className="hidden md:flex items-center gap-1 ml-1 text-[11px] text-zinc-300">
                {[
                  { label: '16:00 Päev', p: 0.05 },
                  { label: '19:30 Loojang', p: 0.42 },
                  { label: '21:15 Hämarik', p: 0.64 },
                  { label: '23:45 Täispimedus', p: 0.96 },
                ].map((pt) => (
                  <button
                    key={pt.label}
                    type="button"
                    onClick={() => handleScrub(pt.p)}
                    className="px-2 py-1 rounded hover:bg-white/10 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {pt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {onDosageChange && (
                <div className="inline-flex items-center rounded-md bg-black/60 border border-white/15 p-0.5">
                  <button
                    type="button"
                    onClick={() => onDosageChange(15)}
                    className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      dosageGramsPerKg === 15
                        ? 'bg-[#38F2FF] text-[#050505]'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    15 g/kg
                  </button>
                  <button
                    type="button"
                    onClick={() => onDosageChange(30)}
                    className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      dosageGramsPerKg === 30
                        ? 'bg-[#38F2FF] text-[#050505]'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    30 g/kg MAX
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleRecordWebm}
                disabled={isRecording}
                className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-md text-xs font-medium bg-black/55 text-zinc-100 border border-white/20 hover:bg-black/80 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isRecording ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    <span>Salvestan...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Laadi video (.webm)</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {recordError && (
            <p className="mt-2 text-xs text-rose-300">{recordError}</p>
          )}
        </div>
      </div>
    </div>
  );
};
