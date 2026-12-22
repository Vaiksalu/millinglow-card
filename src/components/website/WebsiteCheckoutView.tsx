import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import {
  OrderRecord,
  useMillionGlowStore,
} from '../../context/MillionGlowStore';
import { formatEur, SHIPPING_OPTIONS } from '../../data/storeCatalog';
import { useBrandTheme, ViewportTier } from './useBrandTheme';

interface WebsiteCheckoutViewProps {
  viewport?: ViewportTier;
}

interface FormErrors {
  customerName?: string;
  email?: string;
  phone?: string;
  address?: string;
  postalCode?: string;
}

export const WebsiteCheckoutView: React.FC<WebsiteCheckoutViewProps> = ({
  viewport = 'desktop',
}) => {
  const { cart, cartSubtotal, navigateSite, placeOrder, lastOrder } =
    useMillionGlowStore();

  const bt = useBrandTheme();
  const isStacked = viewport === 'mobile' || viewport === 'tablet';

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [shippingId, setShippingId] = useState(SHIPPING_OPTIONS[0].id);
  const [paymentMode, setPaymentMode] = useState<'test-success' | 'test-fail'>(
    'test-success'
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const selectedShipping =
    SHIPPING_OPTIONS.find((s) => s.id === shippingId) ?? SHIPPING_OPTIONS[0];
  const isFreeShipping =
    selectedShipping.freeOverEur !== undefined &&
    cartSubtotal >= selectedShipping.freeOverEur;
  const shippingCost = isFreeShipping ? 0 : selectedShipping.priceEur;
  const totalEur = cartSubtotal + shippingCost;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address for order confirmation.';
    }
    if (phone.trim().length < 6) {
      next.phone = 'Please enter a phone number for delivery notifications.';
    }
    if (shippingId !== 'studio-pickup' && address.trim().length < 4) {
      next.address =
        shippingId === 'omniva'
          ? 'Please enter your preferred Omniva parcel locker location.'
          : 'Please enter a delivery address (street, number, city).';
    }
    if (shippingId === 'dpd-courier' && postalCode.trim().length < 4) {
      next.postalCode = 'Please enter a postal code.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (paymentMode === 'test-fail') {
      setPaymentError(
        'Test payment failed (simulated bank decline). Your cart and details are preserved — retry with the successful test payment option.'
      );
      return;
    }

    const order = placeOrder({
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim() || undefined,
      address:
        shippingId === 'studio-pickup'
          ? 'Studio Pickup (by appointment)'
          : address.trim(),
      postalCode: postalCode.trim(),
      shippingId,
      paymentMethod: 'Test Payment (Preview Gateway)',
      isTestOrder: true,
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const shownOrder = confirmedOrder ?? (cart.length === 0 ? lastOrder : null);
  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
        <div
          className="rounded-2xl border p-6 sm:p-8 space-y-6"
          style={{ backgroundColor: bt.surface, borderColor: bt.border }}
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-7 h-7 shrink-0 mt-0.5"
              style={{ color: bt.isNight ? '#86EFAC' : '#14532D' }}
              aria-hidden="true"
            />
            <div>
              <p className="font-mono-spec text-xs" style={{ color: bt.subtle }}>
                Order Confirmation · Test Payment Succeeded
              </p>
              <h1 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight">
                Thank you! Order {confirmedOrder.id} is confirmed
              </h1>
            </div>
          </div>

          <p style={{ color: bt.muted }}>
            A confirmation summary has been recorded for{' '}
            <strong style={{ color: bt.text }}>{confirmedOrder.email}</strong>.
          </p>

          <div
            className="rounded-xl border p-4 space-y-2.5 text-sm"
            style={{ borderColor: bt.border, backgroundColor: bt.surfaceAlt }}
          >
            {confirmedOrder.items.map((item) => (
              <div
                key={item.key}
                className="flex items-baseline justify-between gap-4"
              >
                <span>
                  {item.name}
                  {item.variantLabel ? ` (${item.variantLabel})` : ''} ×{' '}
                  {item.quantity}
                </span>
                <span className="font-mono-spec font-semibold tabular-nums shrink-0">
                  {formatEur(item.priceEur * item.quantity)}
                </span>
              </div>
            ))}
            <div
              className="pt-2.5 border-t flex justify-between text-xs"
              style={{ borderColor: bt.border, color: bt.muted }}
            >
              <span>Shipping: {confirmedOrder.shippingLabel}</span>
              <span className="font-mono-spec tabular-nums">
                {confirmedOrder.shippingCostEur === 0
                  ? 'Free'
                  : formatEur(confirmedOrder.shippingCostEur)}
              </span>
            </div>
            <div
              className="pt-2 border-t flex justify-between text-base font-semibold"
              style={{ borderColor: bt.border }}
            >
              <span>Total Paid</span>
              <span className="font-mono-spec tabular-nums">
                {formatEur(confirmedOrder.totalEur)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigateSite('shop')}
              className="px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold cursor-pointer"
              style={{ backgroundColor: bt.ctaBg, color: bt.ctaText }}
            >
              Back to Shop
            </button>
            <button
              type="button"
              onClick={() => navigateSite('home')}
              className="px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium border cursor-pointer"
              style={{ borderColor: bt.borderStrong, color: bt.text }}
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="text-xl font-semibold tracking-tight">Your cart is empty</h1>
        <p style={{ color: bt.muted }}>
          Add a Material Sample Kit or luminous finish to your cart before checking out.
          {shownOrder ? ` Last confirmed order: ${shownOrder.id}.` : ''}
        </p>
        <button
          type="button"
          onClick={() => navigateSite('shop')}
          className="px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold cursor-pointer"
          style={{ backgroundColor: bt.ctaBg, color: bt.ctaText }}
        >
          Explore Products
        </button>
      </div>
    );
  }

  const errorColor = bt.isNight ? '#FCA5A5' : '#991B1B';
  const inputStyle = (hasErr?: boolean): React.CSSProperties => ({
    borderColor: hasErr ? errorColor : bt.borderStrong,
    backgroundColor: bt.bg,
    color: bt.text,
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <button
        type="button"
        onClick={() => navigateSite('shop')}
        className="inline-flex items-center gap-2 min-h-[44px] px-2 -ml-2 rounded-lg text-xs sm:text-sm font-medium mb-6 cursor-pointer hover:underline"
        style={{ color: bt.muted }}
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Continue Shopping</span>
      </button>

      <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight mb-2">
        Checkout — Guest Order
      </h1>
      <p className="text-sm mb-8" style={{ color: bt.muted }}>
        No account required. In this preview you can test both successful and
        declined payment flows.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className={`grid gap-8 items-start ${
          isStacked ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        <div className={isStacked ? 'space-y-6' : 'lg:col-span-7 space-y-6'}>
          <fieldset
            className="rounded-2xl border p-5 sm:p-6 space-y-4"
            style={{ backgroundColor: bt.surface, borderColor: bt.border }}
          >
            <legend className="text-base font-semibold px-1">
              1. Customer Details
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="co-name"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="co-name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.customerName)}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle(Boolean(errors.customerName))}
                  placeholder="Alex Morgan"
                />
                {errors.customerName && (
                  <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="co-email"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Email *
                </label>
                <input
                  id="co-email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle(Boolean(errors.email))}
                  placeholder="alex@studio.com"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="co-phone"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Phone *
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle(Boolean(errors.phone))}
                  placeholder="+372 5555 1234"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="co-company"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Company (optional)
                </label>
                <input
                  id="co-company"
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle(false)}
                  placeholder="Architecture Studio Ltd"
                />
              </div>
            </div>
          </fieldset>

          <fieldset
            className="rounded-2xl border p-5 sm:p-6 space-y-4"
            style={{ backgroundColor: bt.surface, borderColor: bt.border }}
          >
            <legend className="text-base font-semibold px-1">
              2. Shipping Method
            </legend>

            <div className="space-y-2.5">
              {SHIPPING_OPTIONS.map((opt) => {
                const selected = shippingId === opt.id;
                const free =
                  opt.freeOverEur !== undefined &&
                  cartSubtotal >= opt.freeOverEur;
                return (
                  <label
                    key={opt.id}
                    className="flex items-start justify-between gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors"
                    style={{
                      borderColor: selected ? bt.accent : bt.border,
                      backgroundColor: selected ? bt.surfaceAlt : 'transparent',
                    }}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="shipping"
                        value={opt.id}
                        checked={selected}
                        onChange={() => setShippingId(opt.id)}
                        className="mt-1"
                      />
                      <div>
                        <div className="text-sm font-semibold">{opt.label}</div>
                        <div
                          className="text-xs mt-0.5"
                          style={{ color: bt.subtle }}
                        >
                          {opt.detail} · {opt.eta}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-spec text-sm font-semibold tabular-nums shrink-0">
                      {free || opt.priceEur === 0
                        ? 'Free'
                        : formatEur(opt.priceEur)}
                    </span>
                  </label>
                );
              })}
            </div>

            {shippingId !== 'studio-pickup' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="co-address"
                    className="block text-xs font-semibold mb-1.5"
                  >
                    {shippingId === 'omniva'
                      ? 'Omniva Parcel Locker Location *'
                      : 'Delivery Address (Street, Building, City) *'}
                  </label>
                  <input
                    id="co-address"
                    type="text"
                    aria-invalid={Boolean(errors.address)}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                    style={inputStyle(Boolean(errors.address))}
                    placeholder={
                      shippingId === 'omniva'
                        ? 'e.g. Tallinn Järve Keskus Parcel Locker'
                        : '10 Pärnu Rd, Tallinn'
                    }
                  />
                  {errors.address && (
                    <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="co-zip"
                    className="block text-xs font-semibold mb-1.5"
                  >
                    Postal Code {shippingId === 'dpd-courier' ? '*' : ''}
                  </label>
                  <input
                    id="co-zip"
                    type="text"
                    aria-invalid={Boolean(errors.postalCode)}
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                    style={inputStyle(Boolean(errors.postalCode))}
                    placeholder="10148"
                  />
                  {errors.postalCode && (
                    <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                      {errors.postalCode}
                    </p>
                  )}
                </div>
              </div>
            )}
          </fieldset>

          <fieldset
            className="rounded-2xl border p-5 sm:p-6 space-y-4"
            style={{ backgroundColor: bt.surface, borderColor: bt.border }}
          >
            <legend className="text-base font-semibold px-1">
              3. Payment (Preview Test Mode)
            </legend>

            <div className="flex items-center gap-2 text-xs" style={{ color: bt.muted }}>
              <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                For live launch, connect Montonio, Maksekeskus, or Stripe
                payment processing here.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className="p-3.5 rounded-xl border cursor-pointer flex items-start gap-2.5"
                style={{
                  borderColor:
                    paymentMode === 'test-success' ? bt.accent : bt.border,
                  backgroundColor:
                    paymentMode === 'test-success' ? bt.surfaceAlt : 'transparent',
                }}
              >
                <input
                  type="radio"
                  name="paymentMode"
                  checked={paymentMode === 'test-success'}
                  onChange={() => setPaymentMode('test-success')}
                  className="mt-0.5"
                />
                <div>
                  <div className="text-sm font-semibold">
                    Successful Test Payment
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: bt.subtle }}>
                    Confirms the order and opens the confirmation view.
                  </div>
                </div>
              </label>

              <label
                className="p-3.5 min-h-[44px] rounded-xl border cursor-pointer flex items-start gap-2.5"
                style={{
                  borderColor:
                    paymentMode === 'test-fail'
                      ? bt.isNight
                        ? '#FDE047'
                        : '#78350F'
                      : bt.border,
                  backgroundColor:
                    paymentMode === 'test-fail' ? bt.surfaceAlt : 'transparent',
                }}
              >
                <input
                  type="radio"
                  name="paymentMode"
                  checked={paymentMode === 'test-fail'}
                  onChange={() => setPaymentMode('test-fail')}
                  className="mt-0.5"
                />
                <div>
                  <div className="text-sm font-semibold">
                    Simulate Payment Decline
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: bt.subtle }}>
                    Shows an error alert while keeping your cart intact.
                  </div>
                </div>
              </label>
            </div>

            {paymentError && (
              <div
                role="alert"
                className="rounded-xl border p-3.5 flex items-start gap-2.5 text-sm font-medium"
                style={{
                  borderColor: errorColor,
                  backgroundColor: bt.isNight ? 'rgba(127, 29, 29, 0.45)' : '#FEF2F2',
                  color: bt.isNight ? '#FEE2E2' : '#7F1D1D',
                }}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{paymentError}</span>
              </div>
            )}
          </fieldset>
        </div>

        {/* Right: Order Summary */}
        <aside
          className={`${
            isStacked ? '' : 'lg:col-span-5 lg:sticky lg:top-24'
          } rounded-2xl border p-5 sm:p-6 space-y-5`}
          style={{ backgroundColor: bt.surface, borderColor: bt.border }}
        >
          <h2 className="text-base font-semibold tracking-tight">Order Summary</h2>

          <div className="space-y-3 text-sm">
            {cart.map((item) => (
              <div
                key={item.key}
                className="flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-medium leading-snug">{item.name}</div>
                  {item.variantLabel && (
                    <div className="text-xs" style={{ color: bt.subtle }}>
                      {item.variantLabel}
                    </div>
                  )}
                  <div className="text-xs" style={{ color: bt.subtle }}>
                    Qty: {item.quantity}
                  </div>
                </div>
                <span className="font-mono-spec font-semibold tabular-nums shrink-0">
                  {formatEur(item.priceEur * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div
            className="pt-4 border-t space-y-2 text-sm"
            style={{ borderColor: bt.border }}
          >
            <div className="flex justify-between">
              <span style={{ color: bt.muted }}>Items</span>
              <span className="font-mono-spec tabular-nums">
                {formatEur(cartSubtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: bt.muted }}>
                Shipping ({selectedShipping.label})
              </span>
              <span className="font-mono-spec tabular-nums">
                {shippingCost === 0 ? 'Free' : formatEur(shippingCost)}
              </span>
            </div>
            <div
              className="pt-2.5 border-t flex justify-between text-lg font-semibold"
              style={{ borderColor: bt.border }}
            >
              <span>Total (incl. VAT)</span>
              <span className="font-mono-spec tabular-nums">
                {formatEur(totalEur)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-5 min-h-[44px] rounded-lg text-sm font-semibold cursor-pointer transition-opacity hover:opacity-90"
            style={{ backgroundColor: bt.ctaBg, color: bt.ctaText }}
          >
            Pay &amp; Confirm Order ({formatEur(totalEur)})
          </button>

          <div className="flex items-center gap-2 text-xs" style={{ color: bt.subtle }}>
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Guest checkout · Preview test mode does not charge your card</span>
          </div>
        </aside>
      </form>
    </div>
  );
};
