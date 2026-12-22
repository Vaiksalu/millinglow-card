import React, { useState } from 'react';
import {
  CheckSquare,
  Plus,
  RotateCcw,
  Square,
  Trash2,
} from 'lucide-react';
import {
  DEFAULT_HERO_SLIDE_COPY,
  HERO_BANNER_SLIDE_META,
  useMillionGlowStore,
} from '../context/MillionGlowStore';
import {
  formatEur,
  ProductSpec,
  ProductStatus,
  REAL_PHOTOS,
} from '../data/storeCatalog';

const STATUS_OPTIONS: { value: ProductStatus; label: string }[] = [
  { value: 'sample-for-sale', label: 'Sample for Sale (Order Sample)' },
  { value: 'for-sale', label: 'Available Product (Add to Cart)' },
  { value: 'in-development', label: 'In Development (Request a Sample)' },
  { value: 'project-only', label: 'Project Only (Request Quote)' },
  { value: 'sold-out', label: 'Sold Out' },
];

export const AdminLaunchView: React.FC = () => {
  const {
    theme,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetCatalog,
    orders,
    inquiries,
    launchConfirmations,
    toggleLaunchConfirmation,
    brandContent,
    updateBrandContent,
    updateHeroSlideCopy,
    resetHeroSlideCopy,
    navigateSite,
    openProductPage,
  } = useMillionGlowStore();

  const isNight = theme === 'night';

  const [newName, setNewName] = useState('');
  const [newCollection, setNewCollection] = useState('Mosaic Plaster');
  const [newPrice, setNewPrice] = useState('149');
  const [newUnit, setNewUnit] = useState('15 kg bucket');
  const [newStatus, setNewStatus] = useState<ProductStatus>('for-sale');
  const [newStock, setNewStock] = useState('10');
  const [newSummary, setNewSummary] = useState('');

  const pendingConfirmations = launchConfirmations.filter((c) => !c.confirmed);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const slug = newName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const parsedPrice =
      newStatus === 'in-development' || newStatus === 'project-only'
        ? null
        : Math.max(0, Number(newPrice) || 0);

    const item: ProductSpec = {
      id: `prod-${Date.now()}`,
      slug: `${slug || 'product'}-${Date.now().toString().slice(-4)}`,
      collection: newCollection.trim() || 'New Collection',
      name: newName.trim(),
      summary:
        newSummary.trim() ||
        'Newly added Million Glow surface synced live to the public shop.',
      description:
        newSummary.trim() ||
        'Material added via Store Admin with paired daylight and darkness photography.',
      status: newStatus,
      featured: newStatus === 'for-sale' || newStatus === 'sample-for-sale',
      priceEur: parsedPrice,
      unitLabel: newUnit.trim() || 'unit',
      stock: Math.max(0, Number(newStock) || 0),
      deliveryEstimate: '3–5 business days',
      dayImage: REAL_PHOTOS.mosaicBoardDay,
      dayImageAlt: `${newName.trim()} in daylight`,
      dayImageKind: 'real-photo',
      nightImage: REAL_PHOTOS.mosaicBoardNight,
      nightImageAlt: `${newName.trim()} in darkness`,
      nightImageKind: 'real-photo',
      nightImageRotate180: true,
      macroImage: REAL_PHOTOS.macroStone1,
      macroImageAlt: `${newName.trim()} close-up`,
      confirmedTones: ['blue-green', 'yellow-green', 'pure-blue'],
      packageContents: [`1 × ${newName.trim()} (${newUnit.trim() || 'unit'})`],
      suitableUses: ['Building facades and interior accent walls'],
    };

    addProduct(item);
    setNewName('');
    setNewSummary('');
  };

  const cardClass = `rounded-2xl border p-5 sm:p-6 ${
    isNight
      ? 'bg-[#111820] border-[#212D38] text-[#F3F0E8]'
      : 'bg-[#FAF8F3] border-[#DDD7C9] text-[#121519]'
  }`;

  const inputClass = `w-full rounded-lg border px-3 py-2 text-sm ${
    isNight
      ? 'border-[#273442] bg-[#0B1014] text-[#F3F0E8]'
      : 'border-[#CFC9B9] bg-white text-[#121519]'
  }`;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-10 font-website">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-current/10 pb-6">
        <div>
          <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.18em] opacity-70">
            Admin · Live Synced with Public Website &amp; Shop
          </p>
          <h1 className="mt-1.5 text-xl sm:text-[26px] font-light">
            Launch Checklist &amp; Product Catalog Admin
          </h1>
          <p className="mt-1.5 text-sm opacity-80 max-w-2xl">
            Any updates to products, pricing, stock, or homepage copy take
            effect immediately across the public website and shop.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigateSite('home')}
          className="px-4 py-2.5 min-h-[44px] rounded-lg text-xs sm:text-sm font-semibold cursor-pointer shrink-0 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity"
        >
          Open Public Website
        </button>
      </div>

      {/* 1. Missing Confirmations Needed for Public Launch */}
      <section className={cardClass}>
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
          <div>
            <h2 className="text-base font-medium">
              Pre-Launch Confirmation Checklist ({pendingConfirmations.length}{' '}
              / {launchConfirmations.length} remaining)
            </h2>
            <p className="text-xs opacity-75 mt-1">
              Items to finalize before opening live public e-commerce orders.
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {launchConfirmations.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleLaunchConfirmation(item.id)}
              className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-colors ${
                item.confirmed
                  ? isNight
                    ? 'border-emerald-500/30 bg-emerald-500/5 opacity-70'
                    : 'border-emerald-600/25 bg-emerald-50/60 opacity-75'
                  : isNight
                  ? 'border-[#25323F] bg-[#0B1014] hover:border-[#36E0EE]'
                  : 'border-[#D5CFC0] bg-white hover:border-[#121519]'
              }`}
            >
              {item.confirmed ? (
                <CheckSquare
                  className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <Square
                  className="w-4 h-4 opacity-60 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0">
                <div className="text-sm font-semibold">
                  <span className="opacity-65">{item.category} · </span>
                  <span className={item.confirmed ? 'line-through' : ''}>
                    {item.title}
                  </span>
                </div>
                <p className="text-xs opacity-75 mt-0.5 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Live Brand Copy Sync */}
      <section className={cardClass}>
        <h2 className="text-base font-medium mb-1">
          Live Homepage Copy &amp; Company Details
        </h2>
        <p className="text-xs opacity-75 mb-4">
          Changes update the public hero, footer, and brand views in real time.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="adm-hero-title" className="block text-xs font-semibold mb-1">
              Homepage Headline
            </label>
            <input
              id="adm-hero-title"
              type="text"
              value={brandContent.heroTitle}
              onChange={(e) => updateBrandContent({ heroTitle: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="adm-signature" className="block text-xs font-semibold mb-1">
              Closing Signature
            </label>
            <input
              id="adm-signature"
              type="text"
              value={brandContent.signatureLine}
              onChange={(e) =>
                updateBrandContent({ signatureLine: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="adm-hero-sub" className="block text-xs font-semibold mb-1">
              Homepage Subheadline
            </label>
            <input
              id="adm-hero-sub"
              type="text"
              value={brandContent.heroSubtitle}
              onChange={(e) =>
                updateBrandContent({ heroSubtitle: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="adm-company" className="block text-xs font-semibold mb-1">
              Company Name
            </label>
            <input
              id="adm-company"
              type="text"
              value={brandContent.companyName}
              onChange={(e) =>
                updateBrandContent({ companyName: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="adm-email" className="block text-xs font-semibold mb-1">
              Contact Email
            </label>
            <input
              id="adm-email"
              type="email"
              value={brandContent.contactEmail}
              onChange={(e) =>
                updateBrandContent({ contactEmail: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2 pt-3 border-t border-current/10 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold">
                Avalehe bänneri eraldi video (Päev → Täispimedus)
              </p>
              <p className="text-[11px] opacity-75 mt-0.5">
                Vaikimisi peidetud. Lülita sisse, kui soovid avalehe bännerile eraldi video vaatamise nuppu.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(brandContent.showHeroVideo)}
              onClick={() =>
                updateBrandContent({
                  showHeroVideo: !brandContent.showHeroVideo,
                })
              }
              className={`px-3.5 min-h-[36px] rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                brandContent.showHeroVideo
                  ? 'bg-[#38F2FF] text-[#050505] border-[#38F2FF]'
                  : 'border-current/25 opacity-80 hover:opacity-100'
              }`}
            >
              {brandContent.showHeroVideo ? 'Sees (kuvatud)' : 'Väljas (peidetud)'}
            </button>
          </div>
        </div>

        {/* Per-Slide Editable Hero Banner Headlines & Subtitles (1500 × 600 px) */}
        <div className="mt-6 pt-5 border-t border-current/15">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-semibold">
                Avalehe bännerite pealkirjad (1500 × 600 px · {HERO_BANNER_SLIDE_META.length} vaadet)
              </h3>
              <p className="text-[11px] opacity-75 mt-0.5">
                Igal bänneri slaidil on oma pealkiri ja alatekst. Muudatused uuenevad avalehel koheselt.
              </p>
            </div>
            <button
              type="button"
              onClick={resetHeroSlideCopy}
              className="inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-md text-xs font-medium border border-current/25 hover:opacity-100 opacity-80 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Taasta vaikimisi tekstid</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {HERO_BANNER_SLIDE_META.map((slide, idx) => {
              const copy =
                brandContent.heroSlideCopy?.[slide.id] ??
                DEFAULT_HERO_SLIDE_COPY[slide.id] ?? {
                  headline: '',
                  subtitle: '',
                };
              return (
                <div
                  key={slide.id}
                  className={`rounded-lg border p-3.5 space-y-2.5 ${
                    isNight
                      ? 'border-[#222B37] bg-[#0B0E14]'
                      : 'border-[#E2E8F0] bg-[#FAFAF8]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">
                      {String(idx + 1).padStart(2, '0')} · {slide.label}
                    </span>
                    <span className="text-[10px] font-mono-spec opacity-70">
                      {slide.category}
                    </span>
                  </div>
                  <div>
                    <label
                      htmlFor={`adm-slide-h-${slide.id}`}
                      className="block text-[11px] font-medium opacity-80 mb-1"
                    >
                      Bänneri pealkiri
                    </label>
                    <input
                      id={`adm-slide-h-${slide.id}`}
                      type="text"
                      value={copy.headline}
                      onChange={(e) =>
                        updateHeroSlideCopy(slide.id, { headline: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`adm-slide-s-${slide.id}`}
                      className="block text-[11px] font-medium opacity-80 mb-1"
                    >
                      Alatekst
                    </label>
                    <input
                      id={`adm-slide-s-${slide.id}`}
                      type="text"
                      value={copy.subtitle}
                      onChange={(e) =>
                        updateHeroSlideCopy(slide.id, { subtitle: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Manageable Product Catalog */}
      <section className={cardClass}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-base font-medium">
              Product Catalog ({products.length} products)
            </h2>
            <p className="text-xs opacity-75 mt-0.5">
              Edit pricing, stock, and availability status live or add new
              materials and collections.
            </p>
          </div>
          <button
            type="button"
            onClick={resetCatalog}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-current/20 hover:border-current/50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>
        </div>

        <div className="space-y-3 mb-8">
          {products.map((product) => (
            <div
              key={product.id}
              className={`rounded-xl border p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center ${
                isNight
                  ? 'border-[#1E2933] bg-[#0B1014]'
                  : 'border-[#DFDACD] bg-white'
              }`}
            >
              <div className="md:col-span-4 min-w-0">
                <button
                  type="button"
                  onClick={() => openProductPage(product.slug)}
                  className="text-sm font-bold text-left hover:underline cursor-pointer"
                >
                  {product.name}
                </button>
                <div className="text-xs opacity-70 mt-0.5">
                  {product.collection} · {product.unitLabel}
                </div>
              </div>

              <div className="md:col-span-3">
                <select
                  aria-label={`Status: ${product.name}`}
                  value={product.status}
                  onChange={(e) =>
                    updateProduct(product.id, {
                      status: e.target.value as ProductStatus,
                    })
                  }
                  className={inputClass}
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <input
                  type="number"
                  aria-label={`Price €: ${product.name}`}
                  value={product.priceEur ?? ''}
                  placeholder="Quote"
                  onChange={(e) =>
                    updateProduct(product.id, {
                      priceEur:
                        e.target.value === '' ? null : Number(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-1">
                <input
                  type="number"
                  aria-label={`Stock: ${product.name}`}
                  value={product.stock}
                  min={0}
                  onChange={(e) =>
                    updateProduct(product.id, {
                      stock: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2 flex items-center justify-end gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={product.featured}
                    onChange={(e) =>
                      updateProduct(product.id, { featured: e.target.checked })
                    }
                  />
                  <span>Featured</span>
                </label>
                <button
                  type="button"
                  onClick={() => deleteProduct(product.id)}
                  aria-label={`Delete product: ${product.name}`}
                  className="p-1.5 rounded hover:text-red-500 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Product / Collection Form */}
        <form
          onSubmit={handleAddProduct}
          className={`rounded-xl border p-4 sm:p-5 space-y-4 ${
            isNight
              ? 'border-[#25323F] bg-[#0B1014]'
              : 'border-[#D5CFC0] bg-[#F3F0E8]'
          }`}
        >
          <h3 className="text-sm font-bold flex items-center gap-2">
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add New Material or Collection</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Product name (e.g. M11 Terrazzo Glow)"
              className={inputClass}
            />
            <input
              type="text"
              value={newCollection}
              onChange={(e) => setNewCollection(e.target.value)}
              placeholder="Collection"
              className={inputClass}
            />
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as ProductStatus)}
              className={inputClass}
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="Price (€)"
              className={inputClass}
            />
            <input
              type="text"
              value={newUnit}
              onChange={(e) => setNewUnit(e.target.value)}
              placeholder="Unit (e.g. 25 kg bucket)"
              className={inputClass}
            />
            <input
              type="number"
              value={newStock}
              onChange={(e) => setNewStock(e.target.value)}
              placeholder="Stock"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="Short summary for the shop card"
              className={`flex-1 ${inputClass}`}
            />
            <button
              type="submit"
              className="px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold cursor-pointer shrink-0 bg-[#101820] text-[#F4F4F0] dark:bg-[#38F2FF] dark:text-[#050505] hover:opacity-90 transition-opacity"
            >
              Add to Shop
            </button>
          </div>
        </form>
      </section>

      {/* 4. Test Orders & Project Inquiries Log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className={cardClass}>
          <h2 className="text-sm font-medium mb-3">
            Test Orders ({orders.length})
          </h2>
          {orders.length === 0 ? (
            <p className="text-xs opacity-70">
              No test orders placed yet. Add a product to your cart in the shop
              and complete guest checkout.
            </p>
          ) : (
            <div className="space-y-3 text-xs">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-3 rounded-lg border border-current/10 space-y-1"
                >
                  <div className="flex justify-between font-semibold">
                    <span>
                      {order.id} · {order.customerName}
                    </span>
                    <span className="tabular-nums">
                      {formatEur(order.totalEur)}
                    </span>
                  </div>
                  <div className="opacity-75">
                    {order.email} · {order.shippingLabel} · {order.createdAt}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className={cardClass}>
          <h2 className="text-sm font-medium mb-3">
            Project Inquiries ({inquiries.length})
          </h2>
          {inquiries.length === 0 ? (
            <p className="text-xs opacity-70">
              No project inquiries submitted yet. Try the inquiry form on the
              Professionals page.
            </p>
          ) : (
            <div className="space-y-3 text-xs">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-3 rounded-lg border border-current/10 space-y-1"
                >
                  <div className="flex justify-between font-semibold">
                    <span>
                      {inq.id} · {inq.company} ({inq.name})
                    </span>
                    <span>{inq.areaSqm}</span>
                  </div>
                  <div className="opacity-80">
                    {inq.project} · Timeline: {inq.timeline}
                  </div>
                  <div className="opacity-70">
                    Material: {inq.materialNote} ({inq.source})
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
