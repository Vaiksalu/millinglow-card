import React from 'react';
import { MillionGlowLogoSvg } from '../MillionGlowLogos';
import { useMillionGlowStore, WebsitePage } from '../../context/MillionGlowStore';
import { useBrandTheme, ViewportTier } from './useBrandTheme';

interface WebsiteFooterProps {
  viewport?: ViewportTier;
}

const FOOTER_LINKS: { id: WebsitePage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'lab', label: 'Experience Lab' },
  { id: 'pro', label: 'Professionals' },
  { id: 'about', label: 'About' },
];

export const WebsiteFooter: React.FC<WebsiteFooterProps> = ({
  viewport = 'desktop',
}) => {
  const {
    glowAccent,
    logoInk,
    digitalGlow,
    wordmarkStyle,
    brandContent,
    navigateSite,
  } = useMillionGlowStore();
  const bt = useBrandTheme();
  const isMobile = viewport === 'mobile';

  return (
    <footer
      className="border-t transition-colors duration-200"
      style={{
        backgroundColor: bt.isNight ? bt.bandObsidian : bt.surfaceAlt,
        borderColor: bt.border,
        color: bt.muted,
      }}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div
          className={`flex gap-8 ${
            isMobile
              ? 'flex-col items-start'
              : 'flex-col sm:flex-row sm:items-center sm:justify-between'
          }`}
        >
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => navigateSite('home')}
              aria-label="Million Glow home"
              className="inline-flex items-center min-h-[44px] shrink-0 cursor-pointer"
            >
              <MillionGlowLogoSvg
                concept="open-hex"
                variant="horizontal"
                wordmarkStyle={wordmarkStyle}
                theme={bt.isNight ? 'night' : 'day'}
                glowAccent={glowAccent}
                logoInk={logoInk}
                digitalGlow={!bt.isNight && digitalGlow}
                idSuffix="site-footer"
                className="h-7 w-auto"
              />
            </button>
            <p className="text-xs" style={{ color: bt.subtle }}>
              {brandContent.signatureLine}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm font-medium"
          >
            {FOOTER_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateSite(item.id)}
                className="inline-flex items-center min-h-[44px] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                style={{ color: bt.text }}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div
          className="mt-8 pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs"
          style={{ borderColor: bt.border, color: bt.subtle }}
        >
          <span>
            © {new Date().getFullYear()} {brandContent.companyName}
          </span>
          <a
            href={`mailto:${brandContent.contactEmail}`}
            className="hover:underline"
            style={{ color: bt.muted }}
          >
            {brandContent.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
};
