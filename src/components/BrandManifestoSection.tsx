import React, { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  getGlowHex,
  getLogoInkHex,
  getSurfacePalette,
  GlowAccent,
  LOGO_CONCEPTS,
  LogoConceptId,
  LogoInkTone,
  MillionGlowLogoSvg,
  NightSurface,
  PRIMARY_CONCEPT_IDS,
  SurfaceTheme,
} from './MillionGlowLogos';
import { SurfaceThemeSwitch } from './SurfaceThemeSwitch';

interface BrandManifestoSectionProps {
  concept: LogoConceptId;
  onChangeConcept: (concept: LogoConceptId) => void;
  theme: SurfaceTheme;
  glowAccent: GlowAccent;
  nightSurface: NightSurface;
  logoInk: LogoInkTone;
  digitalGlow: boolean;
}

type ShortVariantId = 'recommended' | 'minimal';

const SHORT_VARIANTS: Record<
  ShortVariantId,
  {
    label: string;
    badge: string;
    mission: string;
    vision: string;
    note: string;
  }
> = {
  recommended: {
    label: 'Soovitatud põhikombinatsioon',
    badge: 'Investor & Koduleht · Põhivalik',
    mission: 'To bring wonder back to the night.',
    vision: 'Create a million glowing moments around the world.',
    note: 'Seob korraga Million Glow nime, helendavad kivid, Firefly Stones kontseptsiooni, tähistaeva turismi ja elamused alates fassaadimaterjalidest kuni Pugliani.',
  },
  minimal: {
    label: 'Lühivariant (Wake the Night)',
    badge: 'Kampaania & Manifest',
    mission: 'Wake the Night.',
    vision: 'A world illuminated by nature, not electricity.',
    note: 'Tugev lühislogan fassaaditahvlitele, pakenditele, animatsiooni lõppkaadrisse ja loodussäästliku positsioneerimise rõhutamiseks.',
  },
};

const FULL_ESTONIAN_TEXT = `MISSIOON
Million Glow loob tooteid ja elamusi, mis muudavad pimeduse taas maagiliseks.
Me ühendame innovatsiooni, disaini ja looduse, et tuua valgus sinna, kus elektrit ei ole vaja. Meie eesmärk on luua kestlikke lahendusi, mis aitavad inimestel kogeda rohkem imetlust, rohkem tähistaevast ja rohkem hetki, mis jäävad meelde kogu eluks.
Million Glow aitab inimestel avastada maailma, kus valgus ei võitle pimedusega, vaid eksisteerib sellega harmoonias.

VISIOON
Meie visioon on saada maailma juhtivaks brändiks, mis loob uusi viise öö kogemiseks.
Soovime luua miljoneid helendavaid hetki üle maailma – kodudes, aedades, linnades, turismiobjektidel ja looduses. Näeme tulevikku, kus inimesed vaatavad rohkem tähti kui tänavalampe, kus öine keskkond on sama inspireeriv kui päevane ning kus Million Glow on saanud kvaliteetse, innovaatilise ja emotsionaalse öödisaini sümboliks.
Me ei loo lihtsalt tooteid. Me loome maailma, kus öö särab.`;

export const BrandManifestoSection: React.FC<BrandManifestoSectionProps> = ({
  concept,
  onChangeConcept,
  theme,
  glowAccent,
  nightSurface,
  logoInk,
  digitalGlow,
}) => {
  const [slideTheme, setSlideTheme] = useState<SurfaceTheme>(theme);
  const [slideInk, setSlideInk] = useState<LogoInkTone>(logoInk);
  const [shortVariant, setShortVariant] =
    useState<ShortVariantId>('recommended');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setSlideTheme(theme);
  }, [theme]);

  useEffect(() => {
    setSlideInk(logoInk);
  }, [logoInk]);

  const palette = getSurfacePalette(
    slideTheme,
    glowAccent,
    undefined,
    nightSurface,
    slideInk
  );
  const activeNightAccent = getGlowHex(glowAccent, 'night');
  const activeDayAccent = getGlowHex(glowAccent, 'day');
  const slideInkHex = getLogoInkHex(slideInk);
  const activeShort = SHORT_VARIANTS[shortVariant];

  const primaryConcepts = PRIMARY_CONCEPT_IDS.map(
    (id) => LOGO_CONCEPTS.find((c) => c.id === id)!
  );

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <section
      id="manifest"
      className="py-12 border-t border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            02 · Brändi manifest ja lugu
          </p>
          <h2 className="mt-1.5 text-lg sm:text-[22px] font-light text-zinc-950 dark:text-white">
            Missioon ja visioon koos logoga
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/75 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
            role="group"
            aria-label="Testi logo manifestil"
          >
            {primaryConcepts.map((item) => {
              const active = concept === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeConcept(item.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
          <SurfaceThemeSwitch
            value={slideTheme}
            onChange={setSlideTheme}
            glowAccent={glowAccent}
            inkTone={slideInk}
            onChangeInkTone={setSlideInk}
          />
        </div>
      </div>

      {/* Investor & Website Hero Manifesto Card (Live Logo + Short Mission/Vision) */}
      <div
        className={`rounded-2xl border overflow-hidden transition-colors mb-6 ${
          slideTheme === 'night' ? 'border-zinc-800' : 'border-zinc-300'
        }`}
        style={{ backgroundColor: palette.bg }}
      >
        <div className="p-7 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-current/10">
            <div className="w-52 sm:w-60">
              <MillionGlowLogoSvg
                concept={concept}
                variant="horizontal"
                theme={slideTheme}
                glowAccent={glowAccent}
                logoInk={slideInk}
                digitalGlow={slideTheme === 'day' && digitalGlow}
                idSuffix="manifesto-slide"
                className="w-full h-auto"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className={`inline-flex items-center p-0.5 rounded-lg border ${
                  slideTheme === 'night'
                    ? 'border-white/15 bg-white/5'
                    : 'border-black/15 bg-black/5'
                }`}
                role="group"
                aria-label="Lühiversiooni valik"
              >
                {(['recommended', 'minimal'] as const).map((key) => {
                  const active = shortVariant === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setShortVariant(key)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? slideTheme === 'night'
                            ? 'bg-white text-[#050505]'
                            : 'bg-[#101820] text-white'
                          : slideTheme === 'night'
                          ? 'text-zinc-300 hover:text-white'
                          : 'text-zinc-700 hover:text-black'
                      }`}
                    >
                      {key === 'recommended'
                        ? 'Investor / Koduleht'
                        : 'Wake the Night'}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    `short-${shortVariant}`,
                    `Mission: "${activeShort.mission}"\nVision: "${activeShort.vision}"`
                  )
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  slideTheme === 'night'
                    ? 'border-white/15 text-zinc-200 hover:bg-white/10'
                    : 'border-black/15 text-zinc-800 hover:bg-black/5'
                }`}
              >
                {copiedId === `short-${shortVariant}` ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kopeeritud</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kopeeri EN</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <p
                className="text-[11px] font-mono-spec uppercase tracking-[0.2em]"
                style={{
                  color:
                    slideTheme === 'night'
                      ? activeNightAccent
                      : slideTheme === 'day'
                      ? activeDayAccent
                      : slideInkHex,
                }}
              >
                Mission
              </p>
              <p
                className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.2] text-balance"
                style={{
                  color: slideTheme === 'night' ? '#F4F4F0' : slideInkHex,
                }}
              >
                “{activeShort.mission}”
              </p>
            </div>

            <div>
              <p
                className="text-[11px] font-mono-spec uppercase tracking-[0.2em]"
                style={{
                  color:
                    slideTheme === 'night'
                      ? activeNightAccent
                      : slideTheme === 'day'
                      ? activeDayAccent
                      : slideInkHex,
                }}
              >
                Vision
              </p>
              <p
                className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.2] text-balance"
                style={{
                  color: slideTheme === 'night' ? '#F4F4F0' : slideInkHex,
                }}
              >
                “{activeShort.vision}”
              </p>
            </div>
          </div>

          <div
            className={`mt-8 pt-5 border-t flex flex-wrap items-center justify-between gap-3 text-xs ${
              slideTheme === 'night'
                ? 'border-white/10 text-zinc-400'
                : 'border-black/10 text-zinc-600'
            }`}
          >
            <span className="max-w-2xl leading-relaxed">{activeShort.note}</span>
            <span className="font-mono-spec text-[11px] uppercase tracking-wider shrink-0">
              {activeShort.badge}
            </span>
          </div>
        </div>
      </div>

      {/* Full Estonian Brand Mission & Vision Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                Missioon · Täisversioon
              </span>
              <span
                className="font-mono-spec text-[11px]"
                style={{
                  color:
                    theme === 'night'
                      ? activeNightAccent
                      : theme === 'day'
                      ? activeDayAccent
                      : slideInkHex,
                }}
              >
                ET
              </span>
            </div>
            <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-zinc-950 dark:text-white leading-snug">
              Million Glow loob tooteid ja elamusi, mis muudavad pimeduse taas maagiliseks.
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              <p>
                Me ühendame innovatsiooni, disaini ja looduse, et tuua valgus sinna, kus elektrit ei ole vaja. Meie eesmärk on luua kestlikke lahendusi, mis aitavad inimestel kogeda rohkem imetlust, rohkem tähistaevast ja rohkem hetki, mis jäävad meelde kogu eluks.
              </p>
              <p className="font-medium text-zinc-900 dark:text-zinc-200">
                Million Glow aitab inimestel avastada maailma, kus valgus ei võitle pimedusega, vaid eksisteerib sellega harmoonias.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Innovatsioon · Disain · Looduslik öövalgus</span>
            <button
              type="button"
              onClick={() => handleCopy('full-et', FULL_ESTONIAN_TEXT)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              {copiedId === 'full-et' ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kopeeritud</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kopeeri tekstid</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0C0E] p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                Visioon · Täisversioon
              </span>
              <span
                className="font-mono-spec text-[11px]"
                style={{
                  color:
                    theme === 'night'
                      ? activeNightAccent
                      : theme === 'day'
                      ? activeDayAccent
                      : slideInkHex,
                }}
              >
                ET
              </span>
            </div>
            <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-zinc-950 dark:text-white leading-snug">
              Meie visioon on saada maailma juhtivaks brändiks, mis loob uusi viise öö kogemiseks.
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              <p>
                Soovime luua miljoneid helendavaid hetki üle maailma – kodudes, aedades, linnades, turismiobjektidel ja looduses. Näeme tulevikku, kus inimesed vaatavad rohkem tähti kui tänavalampe, kus öine keskkond on sama inspireeriv kui päevane ning kus Million Glow on saanud kvaliteetse, innovaatilise ja emotsionaalse öödisaini sümboliks.
              </p>
              <p className="font-medium text-zinc-900 dark:text-zinc-200">
                Me ei loo lihtsalt tooteid. Me loome maailma, kus öö särab.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Firefly Stones · Fassaadid · Ööturism &amp; elamused</span>
            <span className="font-mono-spec text-[11px]">MILLION GLOW</span>
          </div>
        </div>
      </div>
    </section>
  );
};
