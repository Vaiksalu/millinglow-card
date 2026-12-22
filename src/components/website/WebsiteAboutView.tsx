import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useMillionGlowStore } from '../../context/MillionGlowStore';
import { REAL_PHOTOS } from '../../data/storeCatalog';
import { PhotoluminescentSceneComposite } from '../PhotoluminescentSceneComposite';
import { useBrandTheme, ViewportTier } from './useBrandTheme';

interface WebsiteAboutViewProps {
  viewport?: ViewportTier;
}

export const WebsiteAboutView: React.FC<WebsiteAboutViewProps> = ({
  viewport = 'desktop',
}) => {
  const { brandContent, navigateSite, openProductPage } = useMillionGlowStore();
  const bt = useBrandTheme();
  const isMobile = viewport === 'mobile';
  const isTablet = viewport === 'tablet';

  return (
    <div>
      <section
        className="border-b transition-colors"
        style={{
          backgroundColor: bt.bandObsidian,
          borderColor: bt.border,
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p
              className="font-brand-tag text-[11px] tracking-[0.2em]"
              style={{ color: bt.subtle }}
            >
              {brandContent.companyName} · {brandContent.signatureLine}
            </p>
            <h1
              className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-balance"
              style={{ color: bt.text }}
            >
              To bring wonder back to the night.
            </h1>
            <p
              className="mt-4 text-base sm:text-lg leading-[1.68]"
              style={{ color: bt.muted }}
            >
              Million Glow creates natural photoluminescent mineral finishes and Firefly Stones that store daylight and release a quiet, zero-electricity architectural glow after dark.
            </p>
          </div>
        </div>
      </section>

      <section
        className="transition-colors"
        style={{ backgroundColor: bt.bandMidnight }}
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div
            className={`grid gap-10 lg:gap-12 items-center ${
              isMobile || isTablet ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
            }`}
          >
            <div className={isMobile || isTablet ? '' : 'lg:col-span-6 space-y-4'}>
              <h2
                className="text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.15]"
                style={{ color: bt.text }}
              >
                Light that works with darkness
              </h2>
              <p
                className="text-[15px] sm:text-base leading-[1.7]"
                style={{ color: bt.muted }}
              >
                Instead of overpowering the night with floodlights, Million Glow embeds photoluminescent mineral grains into authentic 1.00–1.60 mm natural stone plaster. By day, facades and pathways read as calm stone; after dark, subtle luminous points appear with zero wiring and zero power draw.
              </p>

              <div
                className={`pt-4 flex flex-wrap items-center gap-3.5 ${
                  isMobile ? 'flex-col items-stretch' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    openProductPage('naidiskomplekt-mosaiikviimistlus')
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-md text-sm font-semibold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: bt.ctaBg,
                    color: bt.ctaText,
                  }}
                >
                  <span>Order Sample Kit</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateSite('lab')}
                  className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-md text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    borderColor: bt.borderStrong,
                    backgroundColor: bt.surface,
                    color: bt.text,
                  }}
                >
                  <span>Open Experience Lab</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateSite('pro')}
                  className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-md text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    borderColor: bt.border,
                    color: bt.muted,
                  }}
                >
                  <span>For Professionals</span>
                </button>
              </div>
            </div>

            <div
              className={`${
                isMobile || isTablet ? '' : 'lg:col-span-6'
              } grid grid-cols-1 sm:grid-cols-2 gap-4`}
            >
              <figure
                className="rounded-xl border overflow-hidden"
                style={{ borderColor: bt.border, backgroundColor: bt.surface }}
              >
                <div className="aspect-[4/3] bg-black overflow-hidden">
                  <img
                    src={REAL_PHOTOS.fourBoardsNight}
                    alt="Four real Million Glow mineral sample boards glowing in darkness"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption
                  className="px-4 py-2.5 text-xs font-mono-spec"
                  style={{ color: bt.muted }}
                >
                  Real sample boards · Darkness
                </figcaption>
              </figure>

              <figure
                className="rounded-xl border overflow-hidden"
                style={{ borderColor: bt.border, backgroundColor: bt.surface }}
              >
                <div className="aspect-[4/3] bg-black overflow-hidden">
                  <PhotoluminescentSceneComposite
                    scene="bathroom"
                    dosageGramsPerKg={15}
                    nightMode={true}
                    alt="Minimalist Nordic spa bathroom with 15 g/kg dark mineral plaster wall glowing softly after dark"
                  />
                </div>
                <figcaption
                  className="px-4 py-2.5 text-xs font-mono-spec"
                  style={{ color: bt.muted }}
                >
                  Interior Spa Bathroom · 15 g/kg Mineral Plaster
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
