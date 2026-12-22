import React from 'react';
import { ExperienceLabView } from '../ExperienceLabView';
import { useMillionGlowStore } from '../../context/MillionGlowStore';
import { WebsiteAboutView } from './WebsiteAboutView';
import { WebsiteBlogView } from './WebsiteBlogView';
import { WebsiteCartDrawer } from './WebsiteCartDrawer';
import { WebsiteCheckoutView } from './WebsiteCheckoutView';
import { WebsiteFooter } from './WebsiteFooter';
import { WebsiteHeader } from './WebsiteHeader';
import { WebsiteHomeView } from './WebsiteHomeView';
import { WebsiteProductView } from './WebsiteProductView';
import { WebsiteProView } from './WebsiteProView';
import { WebsiteShopView } from './WebsiteShopView';
import { useBrandTheme } from './useBrandTheme';

export const WebsiteShell: React.FC = () => {
  const {
    sitePage,
    previewDevice,
    concept,
    theme,
    setTheme,
    glowAccent,
    nightSurface,
    logoInk,
    navigateSite,
    openProductPage,
    openProWithPrefill,
    syncGlowFromLabTone,
  } = useMillionGlowStore();

  const bt = useBrandTheme();
  const isMobilePreview = previewDevice === 'mobile';
  const isTabletPreview = previewDevice === 'tablet';

  const renderPage = () => {
    switch (sitePage) {
      case 'home':
        return <WebsiteHomeView viewport={previewDevice} />;
      case 'shop':
        return <WebsiteShopView viewport={previewDevice} />;
      case 'product':
        return <WebsiteProductView viewport={previewDevice} />;
      case 'lab':
        return (
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            <ExperienceLabView
              concept={concept}
              theme={theme}
              onChangeTheme={setTheme}
              glowAccent={glowAccent}
              nightSurface={nightSurface}
              logoInk={logoInk}
              publicMode
              onOpenShop={() => navigateSite('shop')}
              onOpenSampleKit={() =>
                openProductPage('naidiskomplekt-mosaiikviimistlus')
              }
              onOpenProductWithTone={(slug, variantId) =>
                openProductPage(slug, variantId)
              }
              onOpenProWithPrefill={(materialNote, source) =>
                openProWithPrefill({ materialNote, source })
              }
              onSyncGlowTone={syncGlowFromLabTone}
            />
          </div>
        );
      case 'pro':
        return <WebsiteProView viewport={previewDevice} />;
      case 'blog':
        return <WebsiteBlogView viewport={previewDevice} />;
      case 'about':
        return <WebsiteAboutView viewport={previewDevice} />;
      case 'checkout':
        return <WebsiteCheckoutView viewport={previewDevice} />;
      default:
        return <WebsiteHomeView viewport={previewDevice} />;
    }
  };

  const content = (
    <div
      className="font-website min-h-screen flex flex-col transition-colors duration-300"
      style={{
        backgroundColor: bt.bg,
        color: bt.text,
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:inline-flex focus:items-center focus:px-4 focus:min-h-[44px] focus:rounded-lg focus:text-sm focus:font-semibold"
        style={{
          backgroundColor: bt.ctaBg,
          color: bt.ctaText,
        }}
      >
        Skip to main content
      </a>

      <WebsiteHeader viewport={previewDevice} />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {renderPage()}
      </main>

      <WebsiteFooter viewport={previewDevice} />
      <WebsiteCartDrawer />
    </div>
  );

  if (isMobilePreview || isTabletPreview) {
    return (
      <div
        className="py-6 px-3 sm:px-6 flex justify-center min-h-screen transition-colors duration-300"
        style={{
          backgroundColor: bt.isNight ? '#040608' : '#E3E3DC',
        }}
      >
        <div
          className={`w-full overflow-hidden border shadow-2xl ${
            isMobilePreview
              ? 'max-w-[390px] rounded-[28px]'
              : 'max-w-[768px] rounded-[24px]'
          }`}
          style={{ borderColor: bt.borderStrong }}
        >
          {content}
        </div>
      </div>
    );
  }

  return content;
};
