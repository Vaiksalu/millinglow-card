import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Moon,
  Package,
  Sun,
  Truck,
} from 'lucide-react';
import { MWStarSwatchIcon } from '../GeometricTypography';
import { MillionGlowIcon, MillionGlowIconId } from '../MillionGlowIcons';
import { useMillionGlowStore } from '../../context/MillionGlowStore';
import {
  formatEur,
  getStatusDisplayText,
  WEBSITE_GLOW_TONES,
} from '../../data/storeCatalog';
import {
  RhombusBulletIcon,
  RhombusDosageLegend,
  RhombusInlineSep,
  RhombusSectionDivider,
} from './Brand60Elements';
import { useBrandTheme, ViewportTier } from './useBrandTheme';

interface WebsiteProductViewProps {
  viewport?: ViewportTier;
}

type GalleryMode = 'day' | 'night' | 'macro';

export const WebsiteProductView: React.FC<WebsiteProductViewProps> = ({
  viewport = 'desktop',
}) => {
  const {
    theme,
    products,
    selectedProductSlug,
    selectedVariantId,
    navigateSite,
    addToCart,
    openProWithPrefill,
  } = useMillionGlowStore();

  const bt = useBrandTheme();
  const isMobile = viewport === 'mobile';
  const isTablet = viewport === 'tablet';

  const product =
    products.find((p) => p.slug === selectedProductSlug) ?? products[0];

  const [galleryMode, setGalleryMode] = useState<GalleryMode>(
    bt.isNight ? 'night' : 'day'
  );
  const [activeVariantId, setActiveVariantId] = useState<string | undefined>(
    () => {
      if (
        selectedVariantId &&
        product.variants?.some((v) => v.id === selectedVariantId)
      ) {
        return selectedVariantId;
      }
      return product.variants?.[0]?.id;
    }
  );
  const [qty, setQty] = useState(1);
  const [interestSubmitted, setInterestSubmitted] = useState(false);

  useEffect(() => {
    setGalleryMode(theme === 'night' ? 'night' : 'day');
  }, [theme]);

  useEffect(() => {
    if (
      selectedVariantId &&
      product.variants?.some((v) => v.id === selectedVariantId)
    ) {
      setActiveVariantId(selectedVariantId);
    } else {
      setActiveVariantId(product.variants?.[0]?.id);
    }
    setQty(1);
    setInterestSubmitted(false);
  }, [product.id, selectedVariantId]);

  const activeVariant = product.variants?.find((v) => v.id === activeVariantId);
  const activeVariantTone = activeVariant
    ? WEBSITE_GLOW_TONES.find((t) => t.id === activeVariant.glowToneId)
    : undefined;
  const effectivePrice = activeVariant ? activeVariant.priceEur : product.priceEur;
  const effectiveStock = activeVariant ? activeVariant.stock : product.stock;
  const isVariantSoldOut = Boolean(activeVariant && activeVariant.stock <= 0);
  const isProductSoldOut = product.status === 'sold-out' || isVariantSoldOut;
  const isDevOrProject =
    product.status === 'in-development' || product.status === 'project-only';
  const canBuyNow = !isProductSoldOut && !isDevOrProject && effectivePrice !== null;

  const useVariantNightSwatch = Boolean(
    galleryMode === 'night' && activeVariantTone?.swatchImage
  );

  const activeImageSrc =
    galleryMode === 'day'
      ? product.dayImage
      : galleryMode === 'night'
      ? activeVariantTone?.swatchImage ?? product.nightImage
      : product.macroImage;

  const activeImageAlt =
    galleryMode === 'day'
      ? product.dayImageAlt
      : galleryMode === 'night'
      ? activeVariantTone
        ? `${product.name} — ${activeVariantTone.name} (${activeVariantTone.code}) real photograph in darkness`
        : product.nightImageAlt
      : product.macroImageAlt;

  const activeImageKind =
    galleryMode === 'macro'
      ? 'Real Macro Photo · 1.00–1.60 mm'
      : useVariantNightSwatch && activeVariantTone
      ? `Real Material Photo · ${activeVariantTone.name} (${activeVariantTone.code})`
      : (galleryMode === 'day' ? product.dayImageKind : product.nightImageKind) ===
        'concept'
      ? 'Architectural Concept'
      : 'Real Material Photo';

  const shouldRotate =
    galleryMode === 'night' &&
    !useVariantNightSwatch &&
    product.nightImageRotate180;

  const primaryCtaLabel = isProductSoldOut
    ? 'Notify Me When Back'
    : product.status === 'in-development'
    ? 'Request a Sample'
    : product.status === 'project-only'
    ? 'Request Project Quote'
    : product.status === 'sample-for-sale'
    ? 'Order Sample'
    : 'Add to Cart';

  const handlePrimaryCta = () => {
    if (canBuyNow) {
      addToCart(product, activeVariant?.id, qty);
      return;
    }
    if (isProductSoldOut) {
      openProWithPrefill({
        materialNote: `${product.name}${
          activeVariant ? ` (${activeVariant.label})` : ''
        } — please notify me when the next batch is ready`,
        projectHint: 'Restock / Next Batch Notification',
        source: 'Product Page',
      });
      setInterestSubmitted(true);
      return;
    }
    openProWithPrefill({
      materialNote: product.name,
      projectHint: product.collection,
      source: 'Product Page',
    });
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-24 sm:py-12">
      <button
        type="button"
        onClick={() => navigateSite('shop')}
        className="inline-flex items-center gap-2 min-h-[44px] px-2 -ml-2 rounded-lg text-xs sm:text-sm font-medium mb-6 cursor-pointer hover:underline"
        style={{ color: bt.muted }}
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to Shop</span>
      </button>

      <div
        className={`grid gap-8 lg:gap-12 items-start ${
          isMobile || isTablet ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        {/* Left: Day / Night / Macro Gallery */}
        <div
          className={`${
            viewport === 'desktop' ? 'lg:col-span-7 lg:sticky lg:top-24' : ''
          } space-y-4`}
        >
          <div
            className="relative aspect-[4/3] rounded-2xl overflow-hidden border"
            style={{
              borderColor: bt.border,
              backgroundColor: bt.nightBgHex,
            }}
          >
            <img
              src={activeImageSrc}
              alt={activeImageAlt}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${
                shouldRotate ? 'rotate-180 scale-[1.28]' : ''
              }`}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
              <span className="font-mono-spec text-[11px] text-[#F4F4F0]">
                {activeImageKind}
              </span>
              <button
                type="button"
                onClick={() =>
                  setGalleryMode((prev) => (prev === 'night' ? 'day' : 'night'))
                }
                className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-lg bg-black/85 border border-white/25 text-[#F4F4F0] text-xs font-semibold cursor-pointer hover:bg-black whitespace-nowrap"
              >
                {galleryMode === 'night' ? (
                  <>
                    <Sun className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Day View</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Night View</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {(
              [
                {
                  id: 'day' as GalleryMode,
                  label: 'Daylight',
                  src: product.dayImage,
                  alt: product.dayImageAlt,
                  rot: false,
                },
                {
                  id: 'night' as GalleryMode,
                  label: activeVariantTone
                    ? `Dark · ${activeVariantTone.name}`
                    : 'In the Dark',
                  src: activeVariantTone?.swatchImage ?? product.nightImage,
                  alt: activeVariantTone
                    ? `${activeVariantTone.name} real photograph in darkness`
                    : product.nightImageAlt,
                  rot: Boolean(
                    !activeVariantTone?.swatchImage &&
                      product.nightImageRotate180
                  ),
                },
                {
                  id: 'macro' as GalleryMode,
                  label: 'Close-up',
                  src: product.macroImage,
                  alt: product.macroImageAlt,
                  rot: false,
                },
              ] as const
            ).map((thumb) => {
              const active = galleryMode === thumb.id;
              return (
                <button
                  key={thumb.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGalleryMode(thumb.id)}
                  className="rounded-xl overflow-hidden border text-left cursor-pointer transition-colors"
                  style={{
                    borderColor: active ? bt.accent : bt.border,
                    backgroundColor: bt.surface,
                  }}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={thumb.src}
                      alt={thumb.alt}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        thumb.rot ? 'rotate-180 scale-[1.28]' : ''
                      }`}
                    />
                  </div>
                  <div
                    className="px-2.5 py-2 text-xs font-medium truncate"
                    style={{ color: active ? bt.text : bt.muted }}
                  >
                    {thumb.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div
          className={`${
            viewport === 'desktop' ? 'lg:col-span-5' : ''
          } space-y-6`}
        >
          <div>
            <p
              className="flex flex-wrap items-center gap-2"
              style={{ color: bt.subtle }}
            >
              <span className="font-brand-tag text-[10.5px] tracking-[0.16em]">
                {product.collection}
              </span>
              <RhombusInlineSep color={bt.isNight ? bt.accent : bt.subtle} size="xs" />
              <span className="font-mono-spec text-xs">
                {isVariantSoldOut
                  ? 'Selected option is sold out'
                  : getStatusDisplayText(product.status, effectiveStock)}
              </span>
            </p>
            <h1 className="mt-2 text-2xl sm:text-[28px] font-semibold tracking-tight leading-[1.16] text-balance">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-mono-spec text-2xl sm:text-3xl font-semibold tabular-nums">
                {effectivePrice !== null
                  ? formatEur(effectivePrice)
                  : 'Project Quote'}
              </span>
              <span className="text-sm" style={{ color: bt.subtle }}>
                / {product.unitLabel}
              </span>
            </div>

            <p
              className="mt-4 text-sm sm:text-[15px] leading-[1.65]"
              style={{ color: bt.muted }}
            >
              {product.description}
            </p>
          </div>

          {/* Confirmed Glow Tones */}
          <div className="pt-5 border-t" style={{ borderColor: bt.border }}>
            <h2
              className="font-brand-tag text-[10.5px] tracking-[0.14em] mb-3"
              style={{ color: bt.subtle }}
            >
              Confirmed Glow Tones (Real Material Photos)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {product.confirmedTones.map((toneId) => {
                const tone = WEBSITE_GLOW_TONES.find((t) => t.id === toneId);
                if (!tone) return null;
                return (
                  <div
                    key={tone.id}
                    className="flex items-center gap-2.5 p-2 rounded-xl border"
                    style={{
                      borderColor: bt.border,
                      backgroundColor: bt.surface,
                      color: bt.text,
                    }}
                  >
                    <img
                      src={tone.swatchImage}
                      alt={`${tone.name} real material photo`}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-lg object-cover shrink-0 border border-white/10"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">
                        {tone.name}
                      </div>
                      <div
                        className="font-mono-spec text-[10px]"
                        style={{ color: bt.subtle }}
                      >
                        {tone.code}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Variant Selector */}
          {product.variants && product.variants.length > 0 && (
            <div className="pt-5 border-t" style={{ borderColor: bt.border }}>
              <h2
                className="font-brand-tag text-[10.5px] tracking-[0.14em] mb-3"
                style={{ color: bt.subtle }}
              >
                Select Base Stone &amp; Glow Tone
              </h2>
              <div className="space-y-2">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant?.id;
                  const outOfStock = variant.stock <= 0;
                  const toneInfo = WEBSITE_GLOW_TONES.find(
                    (t) => t.id === variant.glowToneId
                  );
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveVariantId(variant.id)}
                      className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      style={{
                        borderColor: selected ? bt.accent : bt.border,
                        backgroundColor: selected ? bt.surface : 'transparent',
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {toneInfo ? (
                          <img
                            src={toneInfo.swatchImage}
                            alt={`${toneInfo.name} swatch`}
                            referrerPolicy="no-referrer"
                            className="w-9 h-9 rounded-lg object-cover shrink-0 border border-white/10"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border border-white/10 bg-black/20">
                            <MWStarSwatchIcon
                              glowColor={variant.glowHex}
                              active={selected}
                              frameColor={bt.text}
                              size={20}
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-sm font-semibold">
                            {toneInfo && (
                              <MWStarSwatchIcon
                                glowColor={variant.glowHex}
                                active={selected}
                                frameColor={bt.text}
                                size={15}
                              />
                            )}
                            <span className="truncate">{variant.label}</span>
                          </div>
                          <div
                            className="font-mono-spec text-[11px]"
                            style={{
                              color: outOfStock
                                ? bt.isNight
                                  ? '#FDE047'
                                  : '#78350F'
                                : bt.subtle,
                            }}
                          >
                            {outOfStock
                              ? 'Sold out'
                              : `In stock (${variant.stock}) · ${variant.sku}`}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono-spec text-sm font-semibold tabular-nums shrink-0">
                        {formatEur(variant.priceEur)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Purchase Action Row */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              {canBuyNow && (
                <div
                  className="inline-flex items-center rounded-lg border h-12"
                  style={{ borderColor: bt.borderStrong, backgroundColor: bt.surface }}
                >
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="min-w-[44px] h-full inline-flex items-center justify-center text-sm font-bold cursor-pointer"
                  >
                    −
                  </button>
                  <span className="px-2 text-sm font-mono-spec tabular-nums font-semibold">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQty((q) => Math.min(Math.max(1, effectiveStock), q + 1))
                    }
                    aria-label="Increase quantity"
                    className="min-w-[44px] h-full inline-flex items-center justify-center text-sm font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handlePrimaryCta}
                className="flex-1 h-12 px-5 rounded-lg text-sm font-semibold cursor-pointer transition-opacity hover:opacity-90 border whitespace-nowrap"
                style={
                  canBuyNow
                    ? {
                        backgroundColor: bt.ctaBg,
                        color: bt.ctaText,
                        borderColor: 'transparent',
                      }
                    : {
                        borderColor: bt.isNight ? bt.accent : bt.text,
                        color: bt.isNight ? bt.accent : bt.text,
                        backgroundColor: 'transparent',
                      }
                }
              >
                {primaryCtaLabel}
              </button>
            </div>

            {interestSubmitted && (
              <p
                role="status"
                className="text-xs font-medium"
                style={{ color: bt.isNight ? '#86EFAC' : '#14532D' }}
              >
                Redirected to the inquiry form with your selected product details.
              </p>
            )}

            <div
              className="rounded-xl border p-3.5 space-y-2 text-xs"
              style={{
                borderColor: bt.border,
                backgroundColor: bt.surface,
                color: bt.muted,
              }}
            >
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Delivery: {product.deliveryEstimate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Availability:{' '}
                  {isVariantSoldOut
                    ? 'Selected option is sold out'
                    : getStatusDisplayText(product.status, effectiveStock)}
                </span>
              </div>

              <div
                className="pt-3 mt-1 border-t grid grid-cols-3 gap-2"
                style={{ borderColor: bt.border }}
                aria-label="Material characteristics"
              >
                {(
                  [
                    { icon: 'zero-electricity' as MillionGlowIconId, label: '0 W Passive' },
                    { icon: 'mineral-grain' as MillionGlowIconId, label: 'Real Stone' },
                    { icon: 'weather-endurance' as MillionGlowIconId, label: 'Enduring' },
                  ] as const
                ).map((prop) => (
                  <div
                    key={prop.icon}
                    className="flex items-center gap-2 min-w-0"
                  >
                    <MillionGlowIcon
                      name={prop.icon}
                      size={22}
                      strokeWidth={1.3}
                      color={bt.text}
                      accentColor={bt.accent}
                    />
                    <span
                      className="text-[11px] truncate"
                      style={{ color: bt.muted }}
                    >
                      {prop.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Package Contents, Uses, Coverage & Installation */}
          <div
            className="pt-5 border-t space-y-5 text-sm"
            style={{ borderColor: bt.border }}
          >
            <div>
              <h2
                className="font-brand-tag text-[10.5px] tracking-[0.14em] mb-2.5"
                style={{ color: bt.subtle }}
              >
                What’s Included
              </h2>
              <ul className="space-y-1.5">
                {product.packageContents.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <Check
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: bt.accent }}
                      aria-hidden="true"
                    />
                    <span style={{ color: bt.muted }}>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2
                className="font-brand-tag text-[10.5px] tracking-[0.14em] mb-2.5"
                style={{ color: bt.subtle }}
              >
                Suitable Applications
              </h2>
              <ul className="space-y-1.5">
                {product.suitableUses.map((use) => (
                  <li key={use} className="flex items-start gap-2.5">
                    <RhombusBulletIcon color={bt.isNight ? bt.accent : bt.text} />
                    <span style={{ color: bt.muted }}>{use}</span>
                  </li>
                ))}
              </ul>
            </div>

            {product.coverageInfo && (
              <div>
                <h2
                  className="font-brand-tag text-[10.5px] tracking-[0.14em] mb-1.5"
                  style={{ color: bt.subtle }}
                >
                  Coverage &amp; Grain Size
                </h2>
                <p style={{ color: bt.muted }}>{product.coverageInfo}</p>
              </div>
            )}

            {product.installationInfo && (
              <div>
                <h2
                  className="font-brand-tag text-[10.5px] tracking-[0.14em] mb-1.5"
                  style={{ color: bt.subtle }}
                >
                  Application Notes
                </h2>
                <p style={{ color: bt.muted }}>{product.installationInfo}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rombi värvi- ja doseerimissüsteemi kood (1 romb = 5 g/kg) */}
      <div className="mt-14 space-y-8">
        <RhombusSectionDivider
          lineColor={bt.border}
          accentColor={bt.isNight ? bt.accent : bt.text}
        />
        <RhombusDosageLegend
          isNight={bt.isNight}
          surfaceBg={bt.isNight ? '#090B0E' : bt.surfaceAlt}
          cardBg={bt.isNight ? '#10141A' : bt.surface}
          borderColor={bt.border}
          textColor={bt.text}
          mutedColor={bt.muted}
          accentColor={bt.isNight ? bt.accent : bt.text}
        />
      </div>

      {/* Compact Mobile Sticky Buy Bar */}
      <div
        className={`${
          isMobile ? 'sticky' : 'fixed md:hidden'
        } bottom-0 inset-x-0 z-30 border-t px-4 py-2.5 flex items-center justify-between gap-3 backdrop-blur-md`}
        style={{
          backgroundColor: bt.headerBg,
          borderColor: bt.border,
          color: bt.text,
        }}
      >
        <div className="min-w-0">
          <div className="font-mono-spec text-base font-semibold tabular-nums leading-none">
            {effectivePrice !== null ? formatEur(effectivePrice) : 'Quote'}
          </div>
          <div className="text-[11px] truncate mt-0.5" style={{ color: bt.subtle }}>
            {activeVariant ? activeVariant.label : product.unitLabel}
          </div>
        </div>

        <button
          type="button"
          onClick={handlePrimaryCta}
          className="px-4 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border"
          style={
            canBuyNow
              ? {
                  backgroundColor: bt.ctaBg,
                  color: bt.ctaText,
                  borderColor: 'transparent',
                }
              : {
                  borderColor: bt.isNight ? bt.accent : bt.text,
                  color: bt.isNight ? bt.accent : bt.text,
                  backgroundColor: 'transparent',
                }
          }
        >
          {primaryCtaLabel}
        </button>
      </div>
    </div>
  );
};
