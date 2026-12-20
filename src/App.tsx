import { useEffect, useState } from 'react';
import { BagDrawer, type BagItem, type OrderRecord } from './components/BagDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SetupHelpModal, type HelpTab, type SetupBooking } from './components/SetupHelpModal';
import { SupportSection } from './components/SupportSection';
import { STORE_INFO, type FilterKey, type Product } from './data/catalog';

const BAG_STORAGE_KEY = 'kindred_tech_bag_v1';
const ORDERS_STORAGE_KEY = 'kindred_tech_orders_v1';
const BOOKINGS_STORAGE_KEY = 'kindred_tech_bookings_v1';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [bagItems, setBagItems] = useState<BagItem[]>(() =>
    loadFromStorage<BagItem[]>(BAG_STORAGE_KEY, []),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage<OrderRecord[]>(ORDERS_STORAGE_KEY, []),
  );
  const [bookings, setBookings] = useState<SetupBooking[]>(() =>
    loadFromStorage<SetupBooking[]>(BOOKINGS_STORAGE_KEY, []),
  );

  const [bagOpen, setBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [helpTab, setHelpTab] = useState<HelpTab>('call');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore quota errors in restricted browsing modes.
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore quota errors.
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore quota errors.
    }
  }, [bookings]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToBag = (product: Product, optionLabel?: string) => {
    const chosenOption = optionLabel || product.options[0]?.label || 'Standard';
    const key = `${product.id}::${chosenOption}`;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          optionLabel: chosenOption,
          price: product.price,
          qty: 1,
          image: product.image,
          imageAlt: product.imageAlt,
          fallbackKind: product.fallbackKind,
        },
      ];
    });

    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (
    customerDetails: Omit<
      OrderRecord,
      'orderNumber' | 'placedAt' | 'items' | 'subtotal' | 'shipping' | 'total'
    >,
  ): OrderRecord => {
    const subtotal = bagItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal >= STORE_INFO.freeShippingThreshold ? 0 : 7;
    const total = subtotal + shipping;
    const nextNumber = 1042 + orders.length;

    const record: OrderRecord = {
      ...customerDetails,
      orderNumber: `#KT-${nextNumber}`,
      items: bagItems,
      subtotal,
      shipping,
      total,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setOrders((prev) => [record, ...prev]);
    setBagItems([]);
    return record;
  };

  const handleSaveBooking = (booking: Omit<SetupBooking, 'id' | 'createdAt'>) => {
    const entry: SetupBooking = {
      ...booking,
      id: `call-${Date.now()}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    };
    setBookings((prev) => [entry, ...prev]);
  };

  const openHelp = (tab: HelpTab = 'call') => {
    setHelpTab(tab);
    setHelpOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onQuickFilter={setActiveFilter}
      />

      <main id="top" className="flex-1">
        <HeroSection
          onQuickFilter={setActiveFilter}
          onOpenSetupHelp={() => openHelp('call')}
        />

        <CatalogSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          recentlyAddedId={recentlyAddedId}
          onAddToBag={handleAddToBag}
          onSelectProduct={setSelectedProduct}
        />

        <SupportSection onOpenHelp={openHelp} />
      </main>

      <Footer
        onQuickFilter={setActiveFilter}
        onOpenHelp={() => openHelp('call')}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        orders={orders}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onBookSetupCall={() => openHelp('call')}
      />

      <SetupHelpModal
        open={helpOpen}
        initialTab={helpTab}
        bookings={bookings}
        onClose={() => setHelpOpen(false)}
        onSaveBooking={handleSaveBooking}
      />
    </div>
  );
}
