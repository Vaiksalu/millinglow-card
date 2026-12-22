import React, { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useMillionGlowStore } from '../../context/MillionGlowStore';
import { formatEur } from '../../data/storeCatalog';
import { useBrandTheme } from './useBrandTheme';

export const WebsiteCartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    navigateSite,
    openProductPage,
  } = useMillionGlowStore();

  const bt = useBrandTheme();

  // Close drawer on Escape key (WCAG 2.1.1 Keyboard)
  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <button
        type="button"
        aria-label="Close shopping cart"
        onClick={() => setCartOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px] cursor-pointer"
      />

      <div
        className="relative z-10 w-full max-w-md h-full flex flex-col border-l shadow-2xl transition-colors"
        style={{
          backgroundColor: bt.bg,
          borderColor: bt.border,
          color: bt.text,
        }}
      >
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between"
          style={{ borderColor: bt.border }}
        >
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="text-base font-semibold tracking-tight"
            >
              Cart ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close shopping cart"
            className="w-11 h-11 rounded-lg inline-flex items-center justify-center cursor-pointer transition-colors border"
            style={{ borderColor: bt.borderStrong, backgroundColor: bt.surface }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {cart.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="text-sm leading-relaxed" style={{ color: bt.muted }}>
                Your cart is currently empty. Start with a Material Sample Kit or
                browse luminous stone finishes in the shop.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigateSite('shop');
                }}
                className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-lg text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: bt.ctaBg, color: bt.ctaText }}
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 pb-4 border-b"
                style={{ borderColor: bt.border }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    openProductPage(item.slug, item.variantId);
                  }}
                  aria-label={`View product: ${item.name}`}
                  className="w-20 h-20 rounded-xl overflow-hidden shrink-0 cursor-pointer border"
                  style={{ borderColor: bt.border }}
                >
                  <img
                    src={item.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      openProductPage(item.slug, item.variantId);
                    }}
                    className="text-left text-sm font-semibold leading-snug hover:underline cursor-pointer line-clamp-2 min-h-[44px] inline-flex items-center"
                  >
                    {item.name}
                  </button>
                  {item.variantLabel && (
                    <p className="mt-0.5 text-xs" style={{ color: bt.muted }}>
                      {item.variantLabel}
                    </p>
                  )}
                  <p
                    className="mt-0.5 font-mono-spec text-[11px]"
                    style={{ color: bt.subtle }}
                  >
                    {item.unitLabel}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div
                      className="inline-flex items-center rounded-lg border"
                      style={{
                        borderColor: bt.borderStrong,
                        backgroundColor: bt.surface,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.key, -1)}
                        aria-label={`Decrease quantity: ${item.name}`}
                        className="w-11 h-11 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="px-2.5 text-xs font-mono-spec tabular-nums font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.key, 1)}
                        aria-label={`Increase quantity: ${item.name}`}
                        className="w-11 h-11 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono-spec text-sm font-semibold tabular-nums">
                        {formatEur(item.priceEur * item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove item: ${item.name}`}
                        className="w-11 h-11 rounded-lg inline-flex items-center justify-center cursor-pointer transition-colors"
                        style={{ color: bt.subtle }}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div
            className="px-5 py-4 border-t space-y-3"
            style={{
              borderColor: bt.border,
              backgroundColor: bt.surface,
            }}
          >
            <div className="flex items-center justify-between text-sm">
              <span style={{ color: bt.muted }}>Subtotal (incl. VAT)</span>
              <span className="font-mono-spec text-base font-semibold tabular-nums">
                {formatEur(cartSubtotal)}
              </span>
            </div>
            <p className="text-xs" style={{ color: bt.subtle }}>
              Choose shipping and complete guest checkout on the next step.
            </p>
            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                navigateSite('checkout');
              }}
              className="w-full min-h-[48px] px-4 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
              style={{ backgroundColor: bt.ctaBg, color: bt.ctaText }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
