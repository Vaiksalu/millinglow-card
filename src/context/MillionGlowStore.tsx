import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  GlowAccent,
  LOGO_CONCEPTS,
  LogoConceptId,
  LogoInkTone,
  NightSurface,
  SurfaceTheme,
  WordmarkStyle,
} from '../components/MillionGlowLogos';
import {
  INITIAL_LAUNCH_CONFIRMATIONS,
  INITIAL_PRODUCTS,
  LaunchConfirmationItem,
  ProductSpec,
  SHIPPING_OPTIONS,
  WebsiteGlowToneId,
} from '../data/storeCatalog';

export type WorkspaceView = 'vault' | 'studio' | 'lab' | 'cards' | 'signature' | 'elements' | 'brandbook' | 'web' | 'website' | 'admin';
export type WebsitePage =
  | 'home'
  | 'shop'
  | 'product'
  | 'lab'
  | 'pro'
  | 'blog'
  | 'about'
  | 'checkout';

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  variantId?: string;
  variantLabel?: string;
  priceEur: number;
  quantity: number;
  image: string;
  unitLabel: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  company?: string;
  shippingId: string;
  shippingLabel: string;
  shippingCostEur: number;
  subtotalEur: number;
  totalEur: number;
  paymentMethod: string;
  isTestOrder: boolean;
  items: CartItem[];
}

export interface ProjectInquiry {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company: string;
  project: string;
  areaSqm: string;
  timeline: string;
  materialNote: string;
  source: string;
}

export interface PrefilledInquiryData {
  materialNote: string;
  projectHint?: string;
  source: string;
}

export interface HeroSlideCopy {
  headline: string;
  subtitle: string;
}

export interface HeroSlideMetaItem {
  id: string;
  label: string;
  category: string;
}

export const HERO_BANNER_SLIDE_META: HeroSlideMetaItem[] = [
  { id: 'villa', label: 'Modern Villa', category: 'Exterior Facade · Anthracite' },
  { id: 'mirror-bath', label: 'Mirror & Light Memory', category: 'Bathroom · Backlight Off' },
  { id: 'facade-sconce', label: 'Facade Sconces', category: 'Facade Detail · Light Memory' },
  { id: 'garden-wall', label: 'Garden Design', category: 'Landscape · Retaining Walls & Bench' },
  { id: 'facade', label: 'Facade · 3 m', category: 'Exterior Facade · 3 m Scale' },
  { id: 'white-living', label: 'White Living Room', category: 'Interior · White Quartz' },
  { id: 'kitchen', label: 'Kitchen · LED Memory', category: 'Interior · Kitchen Backsplash' },
  { id: 'blue-spa', label: 'Blue Spa', category: 'Interior · Fjord Blue' },
  { id: 'multicolor-hall', label: 'Multicolor Hall', category: 'Interior · Natural Stone Mix' },
];

export const DEFAULT_HERO_SLIDE_COPY: Record<string, HeroSlideCopy> = {
  villa: {
    headline: 'What if your home never vanished into the night?',
    subtitle:
      'Refined anthracite mineral stone by day. A quiet 0 W starfield in full darkness — guiding you home without a single floodlight.',
  },
  'mirror-bath': {
    headline: 'The light goes out. The surface remembers.',
    subtitle:
      'Midnight trips to the bathroom need not blind you — the mirror backlight charges the surrounding stone for a calm afterglow.',
  },
  'facade-sconce': {
    headline: 'Switch off the facade lights. The architecture stays.',
    subtitle:
      'Evening wall sconces charge the mineral plaster directly — once turned off, soft light cones linger in darkness at 0 W.',
  },
  'garden-wall': {
    headline: 'A garden that needs no cables after dark.',
    subtitle:
      'Plastered retaining walls, planters, and bench niches trace a safe nocturnal rhythm without trenching or light pollution.',
  },
  facade: {
    headline: 'Pure stone up close. Quiet starlight after dark.',
    subtitle:
      '1.0–1.6 mm natural stone and photoluminescent crystals at a true 3-meter viewing distance — architectural, calm, and maintenance-free for 20+ years.',
  },
  'white-living': {
    headline: 'A white mineral wall that breathes with the night.',
    subtitle:
      'Crisp Nordic quartz plaster by day; a restful, eye-friendly shimmer once the lights go out.',
  },
  kitchen: {
    headline: 'A midnight glass of water without switching on the ceiling light.',
    subtitle:
      'Under-cabinet task lighting charges the kitchen backsplash every evening — leaving a gentle afterglow that protects your sleep.',
  },
  'blue-spa': {
    headline: 'Silence, water, and light without electricity.',
    subtitle:
      'Moisture-resistant slate-blue mineral stone for spas and saunas where you want total calm after heat — free of harsh fixtures.',
  },
  'multicolor-hall': {
    headline: 'Find your way along stairs and hallways in total darkness.',
    subtitle:
      'Multi-tone natural stone plaster softly marks the path at night — reassuring for children and guests without motion sensors.',
  },
};

export interface BrandContentState {
  heroTitle: string;
  heroSubtitle: string;
  signatureLine: string;
  companyName: string;
  contactEmail: string;
  showHeroVideo?: boolean;
  heroSlideCopy?: Record<string, HeroSlideCopy>;
}

interface MillionGlowStoreValue {
  // Workspace & Device Preview
  workspaceView: WorkspaceView;
  setWorkspaceView: (view: WorkspaceView) => void;
  previewDevice: 'desktop' | 'tablet' | 'mobile';
  setPreviewDevice: (device: 'desktop' | 'tablet' | 'mobile') => void;

  // Shared Brand Visual Tokens (Synced live between Website, Studio, BrandBook, WebVisuals)
  concept: LogoConceptId;
  setConcept: (concept: LogoConceptId) => void;
  theme: SurfaceTheme;
  setTheme: (theme: SurfaceTheme) => void;
  glowAccent: GlowAccent;
  setGlowAccent: (accent: GlowAccent) => void;
  nightSurface: NightSurface;
  setNightSurface: (surface: NightSurface) => void;
  logoInk: LogoInkTone;
  setLogoInk: (ink: LogoInkTone) => void;
  digitalGlow: boolean;
  setDigitalGlow: React.Dispatch<React.SetStateAction<boolean>>;
  wordmarkStyle: WordmarkStyle;
  setWordmarkStyle: (style: WordmarkStyle) => void;
  logoCompareOpen: boolean;
  setLogoCompareOpen: (open: boolean) => void;

  // Shared Brand Copy
  brandContent: BrandContentState;
  updateBrandContent: (patch: Partial<BrandContentState>) => void;
  updateHeroSlideCopy: (slideId: string, patch: Partial<HeroSlideCopy>) => void;
  resetHeroSlideCopy: () => void;

  // Website Navigation
  sitePage: WebsitePage;
  selectedProductSlug: string | null;
  selectedVariantId: string | null;
  navigateSite: (page: WebsitePage, opts?: { productSlug?: string; variantId?: string }) => void;
  openProductPage: (slug: string, variantId?: string) => void;
  openProWithPrefill: (prefill: PrefilledInquiryData) => void;

  // Manageable Catalog
  products: ProductSpec[];
  addProduct: (product: ProductSpec) => void;
  updateProduct: (id: string, patch: Partial<ProductSpec>) => void;
  deleteProduct: (id: string) => void;
  resetCatalog: () => void;

  // Cart & Orders
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: ProductSpec, variantId?: string, quantity?: number) => boolean;
  updateCartQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  orders: OrderRecord[];
  lastOrder: OrderRecord | null;
  placeOrder: (input: Omit<OrderRecord, 'id' | 'createdAt' | 'items' | 'subtotalEur' | 'totalEur' | 'shippingLabel' | 'shippingCostEur'>) => OrderRecord;

  // Inquiries
  inquiries: ProjectInquiry[];
  prefilledInquiry: PrefilledInquiryData | null;
  setPrefilledInquiry: (data: PrefilledInquiryData | null) => void;
  submitInquiry: (input: Omit<ProjectInquiry, 'id' | 'createdAt'>) => ProjectInquiry;

  // Launch Readiness Confirmations (Admin)
  launchConfirmations: LaunchConfirmationItem[];
  toggleLaunchConfirmation: (id: string) => void;

  // Helpers to map Website Glow Tone <-> Studio Glow Accent
  syncGlowFromLabTone: (tone: WebsiteGlowToneId) => void;
}

const STORAGE_KEY_PRODUCTS = 'mg_store_products_en_v2';
const STORAGE_KEY_CART = 'mg_store_cart_en_v1';
const STORAGE_KEY_CONFIRMATIONS = 'mg_launch_confirmations_en_v1';

const DEFAULT_BRAND_CONTENT: BrandContentState = {
  heroTitle: 'Invisible by day. Alive by night.',
  heroSubtitle: 'Photoluminescent mineral stone. Zero wiring, zero electricity.',
  signatureLine: 'Awake the Night.',
  companyName: 'Million Glow OÜ',
  contactEmail: 'info@millionglow.com',
  showHeroVideo: false,
  heroSlideCopy: DEFAULT_HERO_SLIDE_COPY,
};

const MillionGlowStoreContext = createContext<MillionGlowStoreValue | null>(null);

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const MillionGlowStoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [workspaceView, setWorkspaceView] = useState<WorkspaceView>('vault');
  const [previewDevice, setPreviewDevice] = useState<
    'desktop' | 'tablet' | 'mobile'
  >('desktop');

  // Default to deep Obsidian (#050505) 80/15/5 dark-luxury mode; persist user preferences across reloads
  const [concept, setConcept] = useState<LogoConceptId>(LOGO_CONCEPTS[0].id);
  const [theme, setTheme] = useState<SurfaceTheme>(() =>
    loadStorage<SurfaceTheme>('mg_pref_theme_v1', 'night')
  );
  const [glowAccent, setGlowAccent] = useState<GlowAccent>(() =>
    loadStorage<GlowAccent>('mg_pref_glow_accent_v1', 'cyan')
  );
  const [nightSurface, setNightSurface] = useState<NightSurface>(() =>
    loadStorage<NightSurface>('mg_pref_night_surface_v2', 'black')
  );
  const [logoInk, setLogoInk] = useState<LogoInkTone>(() =>
    loadStorage<LogoInkTone>('mg_pref_logo_ink_v1', 'midnight')
  );
  const [digitalGlow, setDigitalGlow] = useState<boolean>(true);
  const [wordmarkStyle, setWordmarkStyle] = useState<WordmarkStyle>('refined-hex-mw');
  const [logoCompareOpen, setLogoCompareOpen] = useState<boolean>(false);

  const [brandContent, setBrandContent] = useState<BrandContentState>(() => {
    const saved = loadStorage<BrandContentState>(
      'mg_pref_brand_content_en_v2',
      DEFAULT_BRAND_CONTENT
    );
    return {
      ...DEFAULT_BRAND_CONTENT,
      ...saved,
      heroSlideCopy: {
        ...DEFAULT_HERO_SLIDE_COPY,
        ...(saved.heroSlideCopy || {}),
      },
    };
  });

  const [sitePage, setSitePage] = useState<WebsitePage>('home');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(
    INITIAL_PRODUCTS[0].slug
  );
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);

  const [products, setProducts] = useState<ProductSpec[]>(() =>
    loadStorage(STORAGE_KEY_PRODUCTS, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() => loadStorage(STORAGE_KEY_CART, []));
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  const [inquiries, setInquiries] = useState<ProjectInquiry[]>([]);
  const [prefilledInquiry, setPrefilledInquiry] = useState<PrefilledInquiryData | null>(null);

  const [launchConfirmations, setLaunchConfirmations] = useState<LaunchConfirmationItem[]>(() =>
    loadStorage(STORAGE_KEY_CONFIRMATIONS, INITIAL_LAUNCH_CONFIRMATIONS)
  );

  // Sync Tailwind dark class globally & persist visual settings
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'night') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('mg_pref_theme_v1', JSON.stringify(theme));
      window.localStorage.setItem('mg_pref_glow_accent_v1', JSON.stringify(glowAccent));
      window.localStorage.setItem('mg_pref_night_surface_v2', JSON.stringify(nightSurface));
      window.localStorage.setItem('mg_pref_logo_ink_v1', JSON.stringify(logoInk));
      window.localStorage.setItem('mg_pref_brand_content_en_v2', JSON.stringify(brandContent));
    } catch {
      // Ignore storage quota errors
    }
  }, [theme, glowAccent, nightSurface, logoInk, brandContent]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_CONFIRMATIONS,
        JSON.stringify(launchConfirmations)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [launchConfirmations]);

  const navigateSite = (
    page: WebsitePage,
    opts?: { productSlug?: string; variantId?: string }
  ) => {
    setWorkspaceView('website');
    if (opts?.productSlug) setSelectedProductSlug(opts.productSlug);
    if (opts?.variantId !== undefined) setSelectedVariantId(opts.variantId);
    setSitePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductPage = (slug: string, variantId?: string) => {
    setWorkspaceView('website');
    setSelectedProductSlug(slug);
    setSelectedVariantId(variantId ?? null);
    setSitePage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProWithPrefill = (prefill: PrefilledInquiryData) => {
    setPrefilledInquiry(prefill);
    setWorkspaceView('website');
    setSitePage('pro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateBrandContent = (patch: Partial<BrandContentState>) => {
    setBrandContent((prev) => ({ ...prev, ...patch }));
  };

  const addProduct = (product: ProductSpec) => {
    setProducts((prev) => [product, ...prev]);
  };

  const updateProduct = (id: string, patch: Partial<ProductSpec>) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const resetCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
  };

  const addToCart = (
    product: ProductSpec,
    variantId?: string,
    quantity = 1
  ): boolean => {
    if (
      product.status === 'sold-out' ||
      product.status === 'in-development' ||
      product.status === 'project-only'
    ) {
      return false;
    }

    const variant = variantId
      ? product.variants?.find((v) => v.id === variantId)
      : product.variants?.[0];

    if (variant) {
      if (variant.stock <= 0) return false;
      const key = `${product.id}__${variant.id}`;
      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key
              ? { ...i, quantity: Math.min(variant.stock, i.quantity + quantity) }
              : i
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            variantId: variant.id,
            variantLabel: variant.label,
            priceEur: variant.priceEur,
            quantity: Math.min(variant.stock, quantity),
            image: product.dayImage,
            unitLabel: product.unitLabel,
          },
        ];
      });
      setCartOpen(true);
      return true;
    }

    if (product.priceEur === null || product.stock <= 0) return false;
    const key = product.id;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key
            ? { ...i, quantity: Math.min(product.stock, i.quantity + quantity) }
            : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          priceEur: product.priceEur!,
          quantity: Math.min(product.stock, quantity),
          image: product.dayImage,
          unitLabel: product.unitLabel,
        },
      ];
    });
    setCartOpen(true);
    return true;
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceEur * item.quantity, 0),
    [cart]
  );

  const placeOrder: MillionGlowStoreValue['placeOrder'] = (input) => {
    const shipping =
      SHIPPING_OPTIONS.find((s) => s.id === input.shippingId) ?? SHIPPING_OPTIONS[0];
    const isFreeShipping =
      shipping.freeOverEur !== undefined && cartSubtotal >= shipping.freeOverEur;
    const shippingCostEur = isFreeShipping ? 0 : shipping.priceEur;
    const totalEur = cartSubtotal + shippingCostEur;

    const record: OrderRecord = {
      ...input,
      id: `MG-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`,
      createdAt: new Date().toLocaleString('en-GB'),
      shippingLabel: shipping.label,
      shippingCostEur,
      subtotalEur: cartSubtotal,
      totalEur,
      items: [...cart],
    };
    setOrders((prev) => [record, ...prev]);
    setLastOrder(record);
    setCart([]);
    return record;
  };

  const submitInquiry: MillionGlowStoreValue['submitInquiry'] = (input) => {
    const record: ProjectInquiry = {
      ...input,
      id: `PRJ-${String(Math.floor(1000 + Math.random() * 9000))}`,
      createdAt: new Date().toLocaleString('en-GB'),
    };
    setInquiries((prev) => [record, ...prev]);
    return record;
  };

  const toggleLaunchConfirmation = (id: string) => {
    setLaunchConfirmations((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, confirmed: !item.confirmed } : item
      )
    );
  };

  const syncGlowFromLabTone = (tone: WebsiteGlowToneId) => {
    if (tone === 'yellow-green') setGlowAccent('green');
    else if (tone === 'pure-blue') setGlowAccent('blue');
    else setGlowAccent('cyan');
  };

  return (
    <MillionGlowStoreContext.Provider
      value={{
        workspaceView,
        setWorkspaceView,
        previewDevice,
        setPreviewDevice,
        concept,
        setConcept,
        theme,
        setTheme,
        glowAccent,
        setGlowAccent,
        nightSurface,
        setNightSurface,
        logoInk,
        setLogoInk,
        digitalGlow,
        setDigitalGlow,
        wordmarkStyle,
        setWordmarkStyle,
        logoCompareOpen,
        setLogoCompareOpen,
        brandContent,
        updateBrandContent,
        updateHeroSlideCopy: (slideId: string, patch: Partial<HeroSlideCopy>) =>
          setBrandContent((prev) => {
            const current =
              prev.heroSlideCopy?.[slideId] ??
              DEFAULT_HERO_SLIDE_COPY[slideId] ?? { headline: '', subtitle: '' };
            return {
              ...prev,
              heroSlideCopy: {
                ...DEFAULT_HERO_SLIDE_COPY,
                ...(prev.heroSlideCopy || {}),
                [slideId]: {
                  ...current,
                  ...patch,
                },
              },
            };
          }),
        resetHeroSlideCopy: () =>
          setBrandContent((prev) => ({
            ...prev,
            heroSlideCopy: { ...DEFAULT_HERO_SLIDE_COPY },
          })),
        sitePage,
        selectedProductSlug,
        selectedVariantId,
        navigateSite,
        openProductPage,
        openProWithPrefill,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetCatalog,
        cart,
        cartCount,
        cartSubtotal,
        cartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        orders,
        lastOrder,
        placeOrder,
        inquiries,
        prefilledInquiry,
        setPrefilledInquiry,
        submitInquiry,
        launchConfirmations,
        toggleLaunchConfirmation,
        syncGlowFromLabTone,
      }}
    >
      {children}
    </MillionGlowStoreContext.Provider>
  );
};

export function useMillionGlowStore(): MillionGlowStoreValue {
  const ctx = useContext(MillionGlowStoreContext);
  if (!ctx) {
    throw new Error('useMillionGlowStore must be used inside MillionGlowStoreProvider');
  }
  return ctx;
}
