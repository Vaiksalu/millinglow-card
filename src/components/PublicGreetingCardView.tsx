import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { OPEN_HEX_M_PATH, OPEN_HEX_W_PATH } from './GeometricTypography';
import { MillionGlowLogoSvg } from './MillionGlowLogos';
import {
  CARD_GLOW_PALETTES,
} from '../data/greetingCardPresets';
import {
  drawGreetingCardFrame,
  getTreeStarAnchorNorm,
  InteractiveMeteor,
  InteractiveSpark,
} from '../utils/interactiveCardRenderer';
import { PublicCardConfig } from '../utils/publicCardLink';

interface PublicGreetingCardViewProps {
  config: PublicCardConfig;
}

export const PublicGreetingCardView: React.FC<PublicGreetingCardViewProps> = ({
  config,
}) => {
  const { copy, motifId, logoLockup, paletteId } = config;
  const activePalette = useMemo(
    () =>
      CARD_GLOW_PALETTES.find((p) => p.id === paletteId) ??
      CARD_GLOW_PALETTES[0],
    [paletteId]
  );

  const [lightsOff, setLightsOff] = useState<boolean>(false);
  const [viewport, setViewport] = useState<{ w: number; h: number }>(() =>
    typeof window !== 'undefined'
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 1280, h: 720 }
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lightsOffRef = useRef<boolean>(lightsOff);
  const wishProgressRef = useRef<number>(0);
  const sparksRef = useRef<InteractiveSpark[]>([]);
  const meteorsRef = useRef<InteractiveMeteor[]>([]);
  const lastSparkRef = useRef<number>(0);

  lightsOffRef.current = lightsOff;

  useEffect(() => {
    document.title =
      config.presetId === 'crystal-spruce-wish'
        ? 'Christmas Wish from Million Glow'
        : `${copy.senderName.trim() || 'Million Glow Trade'} — ${
            copy.closingHighlight.trim() || 'Merry Christmas & a Glowing New Year!'
          }`;
  }, [config.presetId, copy.closingHighlight, copy.senderName]);

  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const useWideLayout = viewport.w > viewport.h * 1.15;
  const isTallLayout = viewport.h > viewport.w * 1.45;

  const starAnchor = useMemo(
    () => getTreeStarAnchorNorm(motifId, useWideLayout, isTallLayout),
    [motifId, useWideLayout, isTallLayout]
  );

  const spawnStarlightBurst = useCallback(
    (nx: number, ny: number, count: number) => {
      const nowSec = performance.now() * 0.001;
      const list = sparksRef.current;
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

  const handleToggleLights = useCallback(
    (nextOff: boolean) => {
      setLightsOff(nextOff);
      if (nextOff) {
        spawnStarlightBurst(starAnchor.x, starAnchor.y, 24);
      }
    },
    [spawnStarlightBurst, starAnchor.x, starAnchor.y]
  );

  useEffect(() => {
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

      sparksRef.current = sparksRef.current.filter(
        (sp) => timeSec - sp.bornAt <= sp.life
      );
      meteorsRef.current = meteorsRef.current.filter(
        (m) => timeSec - m.bornAt <= m.duration
      );

      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        if (rect.width >= 10 && rect.height >= 10) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.round(rect.width * dpr);
          const h = Math.round(rect.height * dpr);
          if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
          }
          const ctx = canvas.getContext('2d');
          if (ctx) {
            drawGreetingCardFrame({
              ctx,
              width: w,
              height: h,
              darkness: wishProgressRef.current,
              reveal: wishProgressRef.current,
              wishProgress: wishProgressRef.current,
              timeSec,
              palette: activePalette,
              motif: motifId,
              logoLockup,
              copy,
              renderTypography: false,
              interactiveSparks: sparksRef.current,
              interactiveMeteors: meteorsRef.current,
            });
          }
        }
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(rafId);
  }, [activePalette, copy, logoLockup, motifId]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!lightsOff) return;
    const now = performance.now();
    if (now - lastSparkRef.current < 28) return;
    lastSparkRef.current = now;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    spawnStarlightBurst(nx, ny, 2);
  };

  const handleCardSurfaceClick = (e: React.MouseEvent<HTMLElement>) => {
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
  const logoSizeClass =
    logoLockup === 'stacked'
      ? 'block w-auto h-[clamp(36px,9cqmin,62px)]'
      : logoLockup === 'group6'
      ? 'block w-auto h-[clamp(18px,4.6cqmin,30px)]'
      : 'block w-auto h-[clamp(16px,4.1cqmin,28px)]';

  return (
    <main
      onPointerMove={handlePointerMove}
      onClick={handleCardSurfaceClick}
      className="relative w-screen h-[100dvh] overflow-hidden select-none cursor-pointer transition-colors duration-1000"
      style={{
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
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Minimalist Top-Right Day / Night Toggle */}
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
          top: 'clamp(14px, 3cqmin, 28px)',
          right: 'clamp(14px, 3cqmin, 28px)',
          width: 'clamp(34px, 6.4cqmin, 44px)',
          height: 'clamp(34px, 6.4cqmin, 44px)',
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

      {/* Interactive Pulsing Million Glow Tree-Top Star + 'Make a wish...' Whisper */}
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
            width: 'clamp(48px, 11.5cqmin, 72px)',
            height: 'clamp(52px, 12.5cqmin, 76px)',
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
              width: 'clamp(26px, 6.8cqmin, 44px)',
              filter: lightsOff
                ? `drop-shadow(0 0 18px ${activePalette.accent})`
                : `drop-shadow(0 0 9px ${activePalette.accent}44)`,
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
            className={`absolute left-full top-1/2 -translate-y-1/2 -ml-1 px-1.5 py-2 text-left italic font-medium tracking-[0.03em] text-[#101820]/80 hover:text-[#101820] whitespace-nowrap cursor-pointer transition-all duration-700 ease-out ${
              lightsOff
                ? 'opacity-0 translate-x-2 pointer-events-none'
                : 'opacity-100 translate-x-0'
            }`}
            style={{
              fontSize: 'clamp(12px, 2.5cqmin, 17px)',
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
          motifId === 'crystal-spruce' && useWideLayout
            ? 'items-start text-left ml-[49%] w-[45%] justify-between'
            : useWideLayout
            ? 'items-center text-center ml-[42%] w-[51%] justify-between'
            : 'items-center text-center w-full justify-end'
        }`}
        style={
          useWideLayout
            ? {
                paddingTop: 'clamp(28px, 8cqmin, 68px)',
                paddingBottom: 'clamp(56px, 21.5cqmin, 188px)',
                paddingInline: 'clamp(12px, 2.5cqmin, 28px)',
              }
            : {
                paddingBottom: 'clamp(42px, 13.5cqmin, 104px)',
                paddingInline: 'clamp(20px, 5.5cqmin, 44px)',
              }
        }
      >
        <div
          className={`w-full flex flex-col justify-between ${
            motifId === 'crystal-spruce' && useWideLayout
              ? 'items-start h-full'
              : useWideLayout
              ? 'items-center h-full'
              : 'items-center h-[48%]'
          }`}
        >
          <div
            className={`relative w-full max-w-[96%] grid my-auto ${
              motifId === 'crystal-spruce' && useWideLayout
                ? 'place-items-start'
                : 'place-items-center'
            }`}
          >
            {/* DAYLIGHT OPENING LINE */}
            <div
              className={`col-start-1 row-start-1 flex flex-col transition-all duration-700 ease-out ${
                motifId === 'crystal-spruce' && useWideLayout
                  ? 'items-start'
                  : 'items-center'
              } ${
                lightsOff
                  ? 'opacity-0 -translate-y-3 pointer-events-none'
                  : 'opacity-100 translate-y-0'
              }`}
            >
              <h1
                className={`font-semibold tracking-[-0.02em] leading-[1.22] text-[#101820] text-balance max-w-[19ch] ${
                  motifId === 'crystal-spruce' && useWideLayout ? '' : 'mx-auto'
                }`}
                style={{
                  fontSize: useWideLayout
                    ? 'clamp(20px, 4.4cqmin, 44px)'
                    : 'clamp(18px, 4.6cqmin, 33px)',
                }}
              >
                {copy.openingLine}
              </h1>
            </div>

            {/* NIGHT STARLIGHT GREETING REVEAL */}
            <div
              className={`col-start-1 row-start-1 flex flex-col transition-all duration-1000 ease-out ${
                motifId === 'crystal-spruce' && useWideLayout
                  ? 'items-start'
                  : 'items-center'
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
                    fontSize: 'clamp(9px, 1.9cqmin, 12px)',
                    marginBottom: 'clamp(6px, 1.2cqmin, 12px)',
                    transitionDelay: lightsOff ? '2050ms' : '0ms',
                  }}
                >
                  {copy.eyebrow}
                </p>
              )}

              {copy.headlineFirst ? (
                <>
                  <h2
                    className={`font-semibold tracking-[-0.02em] leading-[1.16] text-[#F8FAFC] text-balance max-w-[15.5ch] transition-all duration-1000 ${
                      motifId === 'crystal-spruce' && useWideLayout
                        ? ''
                        : 'mx-auto'
                    } ${
                      lightsOff
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-3'
                    }`}
                    style={{
                      fontSize: useWideLayout
                        ? 'clamp(22px, 4.4cqmin, 46px)'
                        : 'clamp(19px, 4.6cqmin, 33px)',
                      textShadow: `0 0 24px ${activePalette.accent}77`,
                      transitionDelay: lightsOff ? '2150ms' : '0ms',
                    }}
                  >
                    {copy.closingHighlight}
                  </h2>

                  {copy.paragraph1.trim() && (
                    <p
                      className={`leading-[1.52] text-[#DCE8F4]/95 text-balance max-w-[30ch] transition-all duration-1000 ${
                        motifId === 'crystal-spruce' && useWideLayout
                          ? ''
                          : 'mx-auto'
                      } ${
                        lightsOff
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-3'
                      }`}
                      style={{
                        marginTop: 'clamp(8px, 1.7cqmin, 18px)',
                        fontSize: useWideLayout
                          ? 'clamp(13px, 2.75cqmin, 23px)'
                          : 'clamp(13px, 3.0cqmin, 19px)',
                        transitionDelay: lightsOff ? '2450ms' : '0ms',
                      }}
                    >
                      {copy.paragraph1}
                    </p>
                  )}

                  {copy.paragraph2.trim() && (
                    <p
                      className={`leading-[1.52] text-[#CBD5E1] text-balance max-w-[30ch] transition-all duration-1000 ${
                        motifId === 'crystal-spruce' && useWideLayout
                          ? ''
                          : 'mx-auto'
                      } ${
                        lightsOff
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-3'
                      }`}
                      style={{
                        marginTop: 'clamp(6px, 1.1cqmin, 12px)',
                        fontSize: useWideLayout
                          ? 'clamp(12px, 2.6cqmin, 20px)'
                          : 'clamp(12px, 2.85cqmin, 17px)',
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
                        motifId === 'crystal-spruce' && useWideLayout
                          ? ''
                          : 'mx-auto'
                      } ${
                        lightsOff
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-3'
                      }`}
                      style={{
                        fontSize: useWideLayout
                          ? 'clamp(13px, 2.65cqmin, 21px)'
                          : 'clamp(13px, 2.9cqmin, 18px)',
                        transitionDelay: lightsOff ? '2150ms' : '0ms',
                      }}
                    >
                      {copy.paragraph1}
                    </p>
                  )}

                  {copy.paragraph2.trim() && (
                    <p
                      className={`leading-[1.52] text-[#CBD5E1] text-balance max-w-[30ch] transition-all duration-1000 ${
                        motifId === 'crystal-spruce' && useWideLayout
                          ? ''
                          : 'mx-auto'
                      } ${
                        lightsOff
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-3'
                      }`}
                      style={{
                        marginTop: 'clamp(6px, 1.1cqmin, 12px)',
                        fontSize: useWideLayout
                          ? 'clamp(13px, 2.65cqmin, 21px)'
                          : 'clamp(13px, 2.9cqmin, 18px)',
                        transitionDelay: lightsOff ? '2400ms' : '0ms',
                      }}
                    >
                      {copy.paragraph2}
                    </p>
                  )}

                  <h2
                    className={`font-semibold tracking-[-0.02em] leading-[1.18] text-[#F8FAFC] text-balance max-w-[16ch] transition-all duration-1000 ${
                      motifId === 'crystal-spruce' && useWideLayout
                        ? ''
                        : 'mx-auto'
                    } ${
                      lightsOff
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-3'
                    }`}
                    style={{
                      marginTop: 'clamp(10px, 2.1cqmin, 20px)',
                      fontSize: useWideLayout
                        ? 'clamp(18px, 3.6cqmin, 36px)'
                        : 'clamp(17px, 4.0cqmin, 28px)',
                      textShadow: `0 0 22px ${activePalette.accent}77`,
                      transitionDelay: lightsOff ? '2650ms' : '0ms',
                    }}
                  >
                    {copy.closingHighlight}
                  </h2>
                </>
              )}

              {/* 60° Rhombus Hairline Divider + Refined Trade Signature */}
              <div
                className={`flex flex-col transition-all duration-1000 ${
                  motifId === 'crystal-spruce' && useWideLayout
                    ? 'items-start'
                    : 'items-center'
                } ${
                  lightsOff
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-3'
                }`}
                style={{
                  marginTop: 'clamp(16px, 3.2cqmin, 32px)',
                  transitionDelay: lightsOff ? '2850ms' : '0ms',
                }}
              >
                <div
                  className={`flex items-center gap-2.5 ${
                    motifId === 'crystal-spruce' && useWideLayout
                      ? 'justify-start'
                      : 'justify-center'
                  }`}
                  style={{ marginBottom: 'clamp(10px, 2cqmin, 18px)' }}
                  aria-hidden="true"
                >
                  {!(motifId === 'crystal-spruce' && useWideLayout) && (
                    <span
                      className="h-[1px] w-8 sm:w-12"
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
                      motifId === 'crystal-spruce' && useWideLayout
                        ? 'h-[1px] w-16 sm:w-24'
                        : 'h-[1px] w-8 sm:w-12'
                    }
                    style={{
                      background: `linear-gradient(90deg, ${activePalette.accent}99, transparent)`,
                    }}
                  />
                </div>

                {copy.signOff.trim() && (
                  <p
                    className="italic text-[#B8C4D0]"
                    style={{ fontSize: 'clamp(10.5px, 2.1cqmin, 15px)' }}
                  >
                    {copy.signOff}
                  </p>
                )}

                {copy.senderName.trim() && (
                  <p
                    className="font-brand-tag uppercase opacity-90"
                    style={{
                      color: activePalette.accent,
                      fontSize: 'clamp(9.5px, 1.95cqmin, 13.5px)',
                      letterSpacing: '0.32em',
                      wordSpacing: '0.45em',
                      marginTop: copy.signOff.trim()
                        ? 'clamp(4px, 0.7cqmin, 8px)'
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
            style={{ paddingTop: 'clamp(10px, 2cqmin, 20px)' }}
          >
            <div className="relative shrink-0 inline-grid place-items-center">
              <div
                className={`col-start-1 row-start-1 transition-opacity duration-1000 ${
                  lightsOff ? 'opacity-0' : 'opacity-90'
                }`}
              >
                <MillionGlowLogoSvg
                  concept={logoConcept}
                  variant={logoVariant}
                  theme="day"
                  glowAccent={activePalette.logoAccent}
                  logoInk="midnight"
                  className={logoSizeClass}
                />
              </div>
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
                  theme="night"
                  glowAccent={activePalette.logoAccent}
                  logoInk="midnight"
                  className={logoSizeClass}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
