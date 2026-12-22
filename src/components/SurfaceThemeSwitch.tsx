import React from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  getGlowHex,
  GlowAccent,
  LOGO_INK_TONES,
  LogoInkTone,
  SurfaceTheme,
} from './MillionGlowLogos';

interface SurfaceThemeSwitchProps {
  value: SurfaceTheme;
  onChange: (next: SurfaceTheme) => void;
  glowAccent?: GlowAccent;
  inkTone?: LogoInkTone;
  onChangeInkTone?: (next: LogoInkTone) => void;
  size?: 'sm' | 'md';
  className?: string;
}

export const SurfaceThemeSwitch: React.FC<SurfaceThemeSwitchProps> = ({
  value,
  onChange,
  glowAccent = 'cyan',
  inkTone = 'black',
  onChangeInkTone,
  size = 'sm',
  className = '',
}) => {
  const activeNightAccent = getGlowHex(glowAccent, 'night');
  const btnPad = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-2.5 py-2 text-xs';
  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5';

  const surfaceSwitch = (
    <div
      className={`inline-grid grid-cols-3 gap-1 p-1 rounded-xl bg-zinc-200/75 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 ${
        onChangeInkTone ? '' : className
      }`}
      role="group"
      aria-label="Pinnarežiimi valik: Öö, Päev, Mono"
    >
      <button
        type="button"
        onClick={() => onChange('night')}
        className={`inline-flex items-center justify-center gap-1 rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer ${btnPad} ${
          value === 'night'
            ? 'bg-[#050505] shadow-sm'
            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
        }`}
        style={value === 'night' ? { color: activeNightAccent } : undefined}
      >
        <Moon className={iconSize} aria-hidden="true" />
        <span>Öö</span>
      </button>
      <button
        type="button"
        onClick={() => onChange('day')}
        className={`inline-flex items-center justify-center gap-1 rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer ${btnPad} ${
          value === 'day'
            ? 'bg-white text-zinc-950 shadow-sm'
            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
        }`}
      >
        <Sun className={iconSize} aria-hidden="true" />
        <span>Päev</span>
      </button>
      <button
        type="button"
        onClick={() => onChange('mono')}
        className={`inline-flex items-center justify-center rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer ${btnPad} ${
          value === 'mono'
            ? 'bg-white text-zinc-950 shadow-sm'
            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
        }`}
      >
        Mono
      </button>
    </div>
  );

  if (!onChangeInkTone) {
    return surfaceSwitch;
  }

  return (
    <div className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
      {surfaceSwitch}
      <div
        className="inline-grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-200/75 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
        role="group"
        aria-label="Logo ja fondi värv: Must (#050505) või Öösinine (#101820)"
        title="Logo ja fondi värv (Must #050505 / Öösinine #101820)"
      >
        {LOGO_INK_TONES.map((tone) => {
          const active = inkTone === tone.id;
          return (
            <button
              key={tone.id}
              type="button"
              onClick={() => onChangeInkTone(tone.id)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${btnPad} ${
                active
                  ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0"
                style={{ backgroundColor: tone.hex }}
                aria-hidden="true"
              />
              <span>{tone.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

