import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_INFO, type FallbackKind } from '../data/catalog';
import { ProductImage } from './ProductImage';

export interface BagItem {
  key: string;
  productId: string;
  name: string;
  optionLabel: string;
  price: number;
  qty: number;
  image: string;
  imageAlt: string;
  fallbackKind: FallbackKind;
}

export interface OrderRecord {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  paymentMethod: 'card-on-delivery' | 'pay-by-phone' | 'card';
  items: BagItem[];
  subtotal: number;
  shipping: number;
  total: number;
  placedAt: string;
}

type DrawerView = 'bag' | 'checkout' | 'confirmed' | 'orders';

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  orders: OrderRecord[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (
    order: Omit<OrderRecord, 'orderNumber' | 'placedAt' | 'items' | 'subtotal' | 'shipping' | 'total'>,
  ) => OrderRecord;
}

const PAYMENT_LABELS: Record<OrderRecord['paymentMethod'], string> = {
  'card-on-delivery': 'Pay on delivery (card or check)',
  'pay-by-phone': 'Call me to complete payment',
  card: 'Reserve order & pay by invoice',
};

export function BagDrawer({
  open,
  items,
  orders,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: BagDrawerProps) {
  const [view, setView] = useState<DrawerView>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<OrderRecord['paymentMethod']>('card-on-delivery');
  const [errorMsg, setErrorMsg] = useState('');
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (open && view === 'confirmed' && !latestOrder) {
      setView('bag');
    }
  }, [open, view, latestOrder]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const qualifiesFreeShipping = subtotal >= STORE_INFO.freeShippingThreshold || subtotal === 0;
  const shipping = qualifiesFreeShipping ? 0 : 7;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, STORE_INFO.freeShippingThreshold - subtotal);

  const handleCheckoutSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setErrorMsg('Please fill in your name, phone number, street address, and ZIP code.');
      return;
    }
    setErrorMsg('');
    const confirmed = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
    });
    setLatestOrder(confirmed);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setPostalCode('');
    setView('confirmed');
  };

  return (
    <div
      className="backdrop-enter fixed inset-0 z-40 bg-inverse-surface/40 flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <aside className="drawer-enter w-full max-w-md bg-surface text-on-surface h-full border-l border-outline-variant flex flex-col justify-between">
        {/* Top Drawer Header */}
        <div className="px-gutter-lg pt-gutter-lg pb-gutter-md border-b border-outline-variant flex flex-col gap-gutter-sm shrink-0">
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              {view === 'checkout' && (
                <button
                  type="button"
                  onClick={() => {
                    setView('bag');
                    setErrorMsg('');
                  }}
                  aria-label="Back to bag"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant hover:bg-surface-container cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <h2 className="font-headline text-headline-md font-semibold text-on-surface">
                {view === 'bag' && 'Your Bag'}
                {view === 'checkout' && 'Checkout'}
                {view === 'confirmed' && 'Order Confirmed'}
                {view === 'orders' && 'Past Orders'}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close bag"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline-variant hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {orders.length > 0 && (view === 'bag' || view === 'orders') && (
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => setView('bag')}
                className={`font-label text-label-md font-bold pb-1 border-b-2 transition-colors cursor-pointer ${
                  view === 'bag'
                    ? 'text-primary border-primary'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface'
                }`}
              >
                Current Bag ({items.reduce((acc, i) => acc + i.qty, 0)})
              </button>
              <button
                type="button"
                onClick={() => setView('orders')}
                className={`font-label text-label-md font-bold pb-1 border-b-2 transition-colors cursor-pointer ${
                  view === 'orders'
                    ? 'text-primary border-primary'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface'
                }`}
              >
                Saved Orders ({orders.length})
              </button>
            </div>
          )}
        </div>

        {/* Drawer Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
          {view === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-gutter-md py-section">
                  <span className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-primary">
                    <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <p className="font-title text-title-lg font-bold text-on-surface">
                      Your bag is empty
                    </p>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Add a phone or accessory to get started.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-outline-variant bg-surface px-gutter-lg py-gutter-sm font-label text-label-md font-bold text-on-surface hover:bg-surface-container cursor-pointer"
                  >
                    Browse catalog
                  </button>
                </div>
              ) : (
                <>
                  <p className="font-body text-body-md text-on-surface-variant bg-surface-container-low border border-outline-variant rounded px-gutter-md py-gutter-sm">
                    {qualifiesFreeShipping ? (
                      <span className="text-primary font-bold">
                        Your order qualifies for free home delivery &amp; 30-day trial.
                      </span>
                    ) : (
                      <>
                        Add{' '}
                        <span className="font-bold text-on-surface tabular-nums">
                          ${remainingForFreeShipping}
                        </span>{' '}
                        more for free shipping (otherwise $7 flat).
                      </>
                    )}
                  </p>

                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-gutter-md border border-outline-variant rounded p-gutter-md bg-surface"
                    >
                      <div className="w-16 h-16 rounded-sm border border-outline-variant overflow-hidden shrink-0 bg-surface-container">
                        <ProductImage
                          src={item.image}
                          alt={item.imageAlt}
                          fallbackKind={item.fallbackKind}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col gap-gutter-sm">
                        <div className="flex items-start justify-between gap-gutter-sm">
                          <div className="min-w-0">
                            <p className="font-title text-title-md font-bold text-on-surface truncate">
                              {item.name}
                            </p>
                            <p className="font-body text-body-md text-on-surface-variant">
                              {item.optionLabel} ·{' '}
                              <span className="tabular-nums">${item.price}</span> each
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1.5 text-on-surface-variant hover:text-error rounded cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-gutter-sm">
                          <div className="flex items-center gap-gutter-sm">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-9 h-9 rounded-full border border-outline-variant inline-flex items-center justify-center hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                            >
                              <Minus className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <span className="font-title text-title-md font-bold tabular-nums w-6 text-center">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-9 h-9 rounded-full border border-outline-variant inline-flex items-center justify-center hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                            >
                              <Plus className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                          <span className="font-title text-title-md font-bold text-on-surface tabular-nums">
                            ${item.price * item.qty}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </>
          )}

          {view === 'checkout' && (
            <form
              id="kindred-checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="flex flex-col gap-gutter-md"
              noValidate
            >
              <p className="font-body text-body-md text-on-surface-variant">
                Every order includes a 30-day home trial, printed large-type guide, and free setup
                call.
              </p>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md font-bold text-on-surface">
                  Full name
                </span>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Arthur Bennett"
                  className="rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md font-bold text-on-surface">
                  Phone number
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 234-5678"
                  className="rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md font-bold text-on-surface">
                  Delivery street address
                </span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="412 Maple Street, Apt 3B"
                  className="rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md font-bold text-on-surface">
                  Postal / ZIP code
                </span>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="02138"
                  className="rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>

              <fieldset className="flex flex-col gap-gutter-xs pt-gutter-xs">
                <legend className="font-label text-label-md font-bold text-on-surface mb-1">
                  How would you like to pay?
                </legend>
                {(
                  Object.keys(PAYMENT_LABELS) as Array<OrderRecord['paymentMethod']>
                ).map((methodKey) => (
                  <label
                    key={methodKey}
                    className={`flex items-center gap-gutter-sm border rounded p-gutter-sm cursor-pointer transition-colors ${
                      paymentMethod === methodKey
                        ? 'border-primary bg-surface-container-low'
                        : 'border-outline-variant bg-surface hover:bg-surface-container-low'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={methodKey}
                      checked={paymentMethod === methodKey}
                      onChange={() => setPaymentMethod(methodKey)}
                      className="accent-[#134231]"
                    />
                    <span className="font-body text-body-md text-on-surface">
                      {PAYMENT_LABELS[methodKey]}
                    </span>
                  </label>
                ))}
              </fieldset>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded bg-error-container text-on-error-container px-gutter-md py-gutter-sm font-body text-body-md"
                >
                  {errorMsg}
                </p>
              )}
            </form>
          )}

          {view === 'confirmed' && latestOrder && (
            <div className="flex flex-col gap-gutter-md">
              <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-start gap-gutter-sm">
                  <CheckCircle2 className="w-6 h-6 text-success shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-lg font-bold text-on-surface">
                      Order {latestOrder.orderNumber} Confirmed — Preparing Shipment
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Thank you, {latestOrder.customerName}. We saved your receipt here on this
                      device and will call{' '}
                      <span className="tabular-nums font-bold">{latestOrder.phone}</span> if we
                      have any delivery question.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md font-bold uppercase text-on-surface-variant">
                  Receipt summary
                </span>
                {latestOrder.items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-baseline justify-between gap-gutter-sm font-body text-body-md"
                  >
                    <span className="text-on-surface">
                      {item.qty}× {item.name} ({item.optionLabel})
                    </span>
                    <span className="font-bold text-on-surface tabular-nums shrink-0">
                      ${item.price * item.qty}
                    </span>
                  </div>
                ))}
                <div className="border-t border-outline-variant pt-gutter-sm flex items-baseline justify-between font-title text-title-md font-bold">
                  <span>Total</span>
                  <span className="tabular-nums">${latestOrder.total}</span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  Delivering to {latestOrder.address}, {latestOrder.postalCode} ·{' '}
                  {PAYMENT_LABELS[latestOrder.paymentMethod]}
                </p>
              </div>
            </div>
          )}

          {view === 'orders' && (
            <div className="flex flex-col gap-gutter-md">
              {orders.map((order) => (
                <div
                  key={order.orderNumber}
                  className="border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <div className="flex items-baseline justify-between gap-gutter-sm">
                    <span className="font-title text-title-md font-bold text-on-surface tabular-nums">
                      {order.orderNumber}
                    </span>
                    <span className="font-label text-label-md font-bold text-primary">
                      Preparing Shipment
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {order.placedAt} · {order.items.reduce((sum, i) => sum + i.qty, 0)} item(s) ·{' '}
                    <span className="font-bold text-on-surface tabular-nums">${order.total}</span>
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {order.address}, {order.postalCode}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        {view === 'bag' && items.length > 0 && (
          <div className="border-t border-outline-variant p-gutter-lg flex flex-col gap-gutter-md shrink-0 bg-surface">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between text-on-surface-variant font-body text-body-md">
                <span>Shipping</span>
                <span className="tabular-nums font-bold">
                  {shipping === 0 ? 'Free' : `$${shipping}`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md font-bold text-on-surface">Subtotal</span>
                <span className="font-title text-title-lg font-bold text-on-surface tabular-nums">
                  ${total}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setView('checkout')}
              className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-md hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 cursor-pointer"
            >
              <span className="font-label text-label-lg font-bold">Continue to checkout</span>
            </button>
          </div>
        )}

        {view === 'checkout' && (
          <div className="border-t border-outline-variant p-gutter-lg flex flex-col gap-gutter-md shrink-0 bg-surface">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md font-bold text-on-surface">
                Order Total
              </span>
              <span className="font-title text-title-lg font-bold text-on-surface tabular-nums">
                ${total}
              </span>
            </div>
            <button
              type="submit"
              form="kindred-checkout-form"
              className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-md hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 cursor-pointer"
            >
              <span className="font-label text-label-lg font-bold">Place order — ${total}</span>
            </button>
          </div>
        )}

        {(view === 'confirmed' || view === 'orders') && (
          <div className="border-t border-outline-variant p-gutter-lg shrink-0 bg-surface">
            <button
              type="button"
              onClick={() => {
                setView('bag');
                onClose();
              }}
              className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-md hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 cursor-pointer"
            >
              <span className="font-label text-label-lg font-bold">Done shopping</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
