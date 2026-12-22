import React, { useState } from 'react';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { MillionGlowLogoSvg } from '../MillionGlowLogos';
import { useMillionGlowStore, WebsitePage } from '../../context/MillionGlowStore';
import { useBrandTheme, ViewportTier } from './useBrandTheme';

interface WebsiteHeaderProps {
  viewport?: ViewportTier;
}

const NAV_ITEMS: { id: WebsitePage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'lab', label: 'Experience Lab' },
  { id: 'pro', label: 'Professionals' },
  { id: 'blog', label: 'Blog & News' },
  { id: 'about', label: 'About' },
];

export const WebsiteHeader: React.FC<WebsiteHeaderProps> = ({
  viewport = 'desktop',
}) => {
  const {
    sitePage,
    navigateSite,
    setTheme,
    glowAccent,
    logoInk,
    digitalGlow,
    wordmarkStyle,
    cartCount,
    setCartOpen,
  } = useMillionGlowStore();

  const bt = useBrandTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isMobilePreview = viewport === 'mobile';
  const isTabletPreview = viewport === 'tablet';
  const showDesktopNav = !isMobilePreview;

  const isActive = (id: WebsitePage) =>
    sitePage === id || (id === 'shop' && sitePage === 'product');

  const handleNav = (page: WebsitePage) => {
    setMobileMenuOpen(false);
    navigateSite(page);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: bt.headerBg,
        borderColor: bt.border,
        color: bt.text,
      }}
    >
      <div
        className={`max-w-[1200px] mx-auto flex items-center justify-between gap-4 lg:gap-8 ${
          isMobilePreview ? 'px-4 h-16' : 'px-5 sm:px-8 h-16 sm:h-20'
        }`}
      >
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          aria-label="Million Glow home"
          className="flex items-center shrink-0 py-1.5 min-h-[44px] min-w-[44px] cursor-pointer"
        >
          <MillionGlowLogoSvg
            concept="open-hex"
            variant="horizontal"
            wordmarkStyle={wordmarkStyle}
            theme={bt.isNight ? 'night' : 'day'}
            glowAccent={glowAccent}
            logoInk={logoInk}
            digitalGlow={!bt.isNight && digitalGlow}
            idSuffix="site-header"
            className={isMobilePreview ? 'h-6 w-auto' : 'h-7 sm:h-8 w-auto'}
          />
        </button>

        {/* Zone 2: Clean Single-Line Navigation */}
        {showDesktopNav && (
          <nav
            aria-label="Primary navigation"
            className={`${
              isTabletPreview ? 'flex gap-5' : 'hidden lg:flex gap-7'
            } items-center text-[13px] font-medium`}
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className="inline-flex items-center min-h-[44px] whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:opacity-100"
                  style={{
                    color: active ? bt.text : bt.muted,
                    borderBottom: active
                      ? `1.5px solid ${bt.accent}`
                      : '1.5px solid transparent',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Zone 3: Day/Night Toggle + Cart + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setTheme(bt.isNight ? 'day' : 'night')}
            aria-label={bt.isNight ? 'Switch to daylight mode' : 'Switch to night mode'}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-md border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0"
            style={{
              borderColor: bt.borderStrong,
              color: bt.text,
              backgroundColor: 'transparent',
            }}
          >
            {bt.isNight ? (
              <>
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                {!isMobilePreview && <span>Day</span>}
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                {!isMobilePreview && <span>Night</span>}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-md text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
            style={{
              backgroundColor: bt.ctaBg,
              color: bt.ctaText,
            }}
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Cart</span>
            <span className="font-mono-spec tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className={`${
              isMobilePreview
                ? 'inline-flex'
                : isTabletPreview
                ? 'hidden'
                : 'inline-flex lg:hidden'
            } items-center justify-center w-10 h-10 rounded-md border cursor-pointer transition-colors`}
            style={{
              borderColor: bt.border,
              color: bt.text,
              backgroundColor: 'transparent',
            }}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`${
            isMobilePreview ? 'block' : 'lg:hidden'
          } border-t px-4 py-4 space-y-1`}
          style={{
            backgroundColor: bt.bg,
            borderColor: bt.border,
          }}
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className="w-full px-3 py-3 min-h-[44px] rounded-md text-sm font-medium transition-colors flex items-center justify-between text-left cursor-pointer"
                style={{
                  backgroundColor: active ? bt.surface : 'transparent',
                  color: active ? bt.text : bt.muted,
                }}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
