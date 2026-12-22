import React, { useMemo, useState } from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { useMillionGlowStore } from '../../context/MillionGlowStore';
import {
  formatEur,
  getStatusActionLabel,
  getStatusDisplayText,
  ProductSpec,
} from '../../data/storeCatalog';
import {
  RhombusDosageLegend,
  RhombusInlineSep,
  RhombusSectionDivider,
} from './Brand60Elements';
import { useBrandTheme, ViewportTier } from './useBrandTheme';

interface WebsiteShopViewProps {
  viewport?: ViewportTier;
}

export const WebsiteShopView: React.FC<WebsiteShopViewProps> = ({
  viewport = 'desktop',
}) => {
  const {
    setTheme,
    products,
    navigateSite,
    openProductPage,
    addToCart,
    openProWithPrefill,
  } = useMillionGlowStore();

  const bt = useBrandTheme();
  const isMobile = viewport === 'mobile';
  const isTablet = viewport === 'tablet';
  const [activeCollection, setActiveCollection] = useState<string>('All');

  const collections = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.collection)));
    return ['All', ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeCollection === 'All') return products;
    return products.filter((p) => p.collection === activeCollection);
  }, [products, activeCollection]);

  const handleAction = (product: ProductSpec) => {
    const hasVariants = Boolean(product.variants && product.variants.length > 0);
    if (
      product.status === 'in-development' ||
      product.status === 'project-only'
    ) {
      openProWithPrefill({
        materialNote: product.name,
        projectHint: product.collection,
        source: 'Shop',
      });
      return;
    }
    if (product.status === 'sold-out' || hasVariants) {
      openProductPage(product.slug);
      return;
    }
    addToCart(product);
  };

  return (
    <div>
      <section
        className="transition-colors"
        style={{ backgroundColor: bt.bandObsidian }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-18">
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-8 border-b"
        style={{ borderColor: bt.border }}
      >
        <div>
          <p
            className="mb-2 font-brand-tag text-[10.5px] tracking-[0.2em]"
            style={{ color: bt.accent }}
          >
            Collection
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.14] text-balance">
            Materials &amp; Sample Kits
          </h1>
          <p
            className="mt-2.5 text-sm leading-relaxed max-w-lg"
            style={{ color: bt.muted }}
          >
            Order a real mineral sample kit or select your luminous stone finish.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setTheme(bt.isNight ? 'day' : 'night')}
          className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-md text-xs font-medium border self-start sm:self-auto cursor-pointer transition-colors whitespace-nowrap"
          style={{
            borderColor: bt.borderStrong,
            backgroundColor: 'transparent',
            color: bt.text,
          }}
        >
          {bt.isNight ? (
            <>
              <Sun className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>View in Daylight</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>View in the Dark</span>
            </>
          )}
        </button>
      </div>

      {/* Clean Collection Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2 py-7"
        role="tablist"
        aria-label="Product collections"
      >
        {collections.map((col) => {
          const active = activeCollection === col;
          return (
            <button
              key={col}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCollection(col)}
              className="px-4 min-h-[44px] rounded-md text-xs font-medium border cursor-pointer transition-colors whitespace-nowrap"
              style={
                active
                  ? {
                      backgroundColor: bt.ctaBg,
                      color: bt.ctaText,
                      borderColor: 'transparent',
                      fontWeight: 600,
                    }
                  : {
                      backgroundColor: 'transparent',
                      color: bt.muted,
                      borderColor: bt.border,
                    }
              }
            >
              {col}
            </button>
          );
        })}
      </div>

      {/* Image-Led Minimalist Product Grid */}
      <div
        className={`grid gap-x-6 gap-y-10 sm:gap-x-8 sm:gap-y-12 ${
          isMobile
            ? 'grid-cols-1'
            : isTablet
            ? 'grid-cols-2'
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {filteredProducts.map((product) => {
          const hasVariants = Boolean(
            product.variants && product.variants.length > 0
          );
          const actionLabel = getStatusActionLabel(product.status, hasVariants);
          const statusText = getStatusDisplayText(product.status, product.stock);
          const isSoldOut = product.status === 'sold-out';
          const isDev =
            product.status === 'in-development' ||
            product.status === 'project-only';
          const displayImage = bt.isNight ? product.nightImage : product.dayImage;
          const displayAlt = bt.isNight ? product.nightImageAlt : product.dayImageAlt;
          const shouldRotate = bt.isNight && product.nightImageRotate180;

          return (
            <article
              key={product.id}
              className="flex flex-col justify-between group"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openProductPage(product.slug)}
                  className="block w-full aspect-[4/3] rounded-lg overflow-hidden border cursor-pointer"
                  style={{
                    backgroundColor: bt.surface,
                    borderColor: bt.border,
                  }}
                >
                  <img
                    src={displayImage}
                    alt={displayAlt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                      shouldRotate ? 'rotate-180 scale-[1.28]' : ''
                    } ${isSoldOut ? 'opacity-65' : ''}`}
                  />
                </button>

                <div className="pt-4 space-y-1.5">
                  <div
                    className="flex items-center justify-between gap-2 text-xs"
                    style={{ color: bt.subtle }}
                  >
                    <span className="font-brand-tag text-[10px] tracking-[0.14em] truncate">
                      {product.collection}
                    </span>
                    <span className="font-mono-spec text-[11px] shrink-0">
                      {statusText}
                    </span>
                  </div>

                  <h3 className="text-base font-medium leading-snug tracking-[-0.01em]">
                    <button
                      type="button"
                      onClick={() => openProductPage(product.slug)}
                      className="text-left hover:underline cursor-pointer"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <p
                    className="text-xs sm:text-sm leading-relaxed line-clamp-2"
                    style={{ color: bt.muted }}
                  >
                    {product.summary}
                  </p>
                </div>
              </div>

              <div
                className="mt-5 pt-4 border-t flex items-center justify-between gap-3"
                style={{ borderColor: bt.border }}
              >
                <div>
                  <div className="font-mono-spec text-sm sm:text-base font-medium tabular-nums">
                    {product.priceEur !== null
                      ? `${hasVariants ? 'from ' : ''}${formatEur(product.priceEur)}`
                      : 'Project Quote'}
                  </div>
                  <div className="text-[11px]" style={{ color: bt.subtle }}>
                    {product.unitLabel}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAction(product)}
                    className="px-4 min-h-[44px] rounded-md text-xs font-semibold text-center cursor-pointer transition-opacity hover:opacity-90 border whitespace-nowrap"
                    style={
                      isSoldOut
                        ? {
                            borderColor: bt.border,
                            color: bt.muted,
                            backgroundColor: 'transparent',
                            fontWeight: 500,
                          }
                        : isDev
                        ? {
                            borderColor: bt.borderStrong,
                            color: bt.text,
                            backgroundColor: 'transparent',
                            fontWeight: 500,
                          }
                        : {
                            backgroundColor: bt.ctaBg,
                            color: bt.ctaText,
                            borderColor: bt.isNight
                              ? 'transparent'
                              : 'rgba(16, 24, 32, 0.25)',
                          }
                    }
                  >
                    {isSoldOut ? 'View Details' : actionLabel}
                  </button>

                  <button
                    type="button"
                    onClick={() => openProductPage(product.slug)}
                    aria-label={`Open product page: ${product.name}`}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-md border cursor-pointer transition-colors shrink-0 hover:opacity-80"
                    style={{
                      borderColor: bt.border,
                      color: bt.text,
                      backgroundColor: 'transparent',
                    }}
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
        </div>
      </section>

      {/* Compact Text-Led Sample, Delivery & Project Guidance Band + Rombi Dosage Legend */}
      <section
        className="border-t transition-colors"
        style={{
          borderColor: bt.border,
          backgroundColor: bt.bandMidnight,
        }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-10 sm:pt-12 space-y-8">
          <RhombusDosageLegend
            isNight={bt.isNight}
            surfaceBg={bt.isNight ? '#090B0E' : bt.surfaceAlt}
            cardBg={bt.isNight ? '#10141A' : bt.surface}
            borderColor={bt.border}
            textColor={bt.text}
            mutedColor={bt.muted}
            accentColor={bt.isNight ? bt.accent : bt.text}
          />
          <RhombusSectionDivider
            lineColor={bt.border}
            accentColor={bt.isNight ? bt.accent : bt.text}
          />
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="space-y-1.5">
            <p
              className="flex items-center gap-2"
              style={{ color: bt.accent }}
            >
              <span className="font-mono-spec text-[11px]">01</span>
              <RhombusInlineSep color={bt.accent} size="xs" />
              <span className="font-brand-tag text-[10.5px] tracking-[0.16em]">Real Samples</span>
            </p>
            <h2 className="text-sm font-semibold tracking-[-0.01em]">
              Test stone in your own light
            </h2>
            <p className="text-xs leading-relaxed" style={{ color: bt.muted }}>
              Sample kits include real 1.00–1.60 mm mineral stone swatches so you can compare daylight texture and night glow before ordering.
            </p>
          </div>

          <div
            className="space-y-1.5 md:border-l md:pl-8"
            style={{ borderColor: bt.border }}
          >
            <p
              className="flex items-center gap-2"
              style={{ color: bt.subtle }}
            >
              <span className="font-mono-spec text-[11px]">02</span>
              <RhombusInlineSep color={bt.isNight ? bt.accent : bt.subtle} size="xs" />
              <span className="font-brand-tag text-[10.5px] tracking-[0.16em]">Dispatch &amp; Delivery</span>
            </p>
            <h2 className="text-sm font-semibold tracking-[-0.01em]">
              Tracked shipping across Europe
            </h2>
            <p className="text-xs leading-relaxed" style={{ color: bt.muted }}>
              In-stock sample kits and Firefly Stones ship within 2–4 business days. Made-to-order M9 mosaic batches ship in 5–10 business days.
            </p>
          </div>

          <div
            className="space-y-1.5 md:border-l md:pl-8 flex flex-col justify-between gap-3"
            style={{ borderColor: bt.border }}
          >
            <div className="space-y-1.5">
              <p
                className="flex items-center gap-2"
                style={{ color: bt.subtle }}
              >
                <span className="font-mono-spec text-[11px]">03</span>
                <RhombusInlineSep color={bt.isNight ? bt.accent : bt.subtle} size="xs" />
                <span className="font-brand-tag text-[10.5px] tracking-[0.16em]">Architectural Projects</span>
              </p>
              <h2 className="text-sm font-semibold tracking-[-0.01em]">
                Custom grain ratios &amp; facade boards
              </h2>
              <p className="text-xs leading-relaxed" style={{ color: bt.muted }}>
                Specifying a facade, courtyard or hospitality surface? Request tailored sample boards and volume pricing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateSite('pro')}
              className="inline-flex items-center gap-1.5 self-start text-xs font-semibold hover:underline cursor-pointer"
              style={{ color: bt.isNight ? bt.accent : bt.text }}
            >
              <span>Professionals &amp; project quotes</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
