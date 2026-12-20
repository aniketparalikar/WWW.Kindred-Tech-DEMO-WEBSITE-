import { Check, ShoppingBag } from 'lucide-react';
import { PRODUCTS, type FilterKey, type Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface CatalogSectionProps {
  activeFilter: FilterKey;
  onFilterChange: (filter: FilterKey) => void;
  recentlyAddedId: string | null;
  onAddToBag: (product: Product, optionLabel?: string) => void;
  onSelectProduct: (product: Product) => void;
}

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Items' },
  { key: 'easy', label: 'Easy Phones' },
  { key: 'everyday', label: 'Everyday Phones' },
  { key: 'accessories', label: 'Accessories' },
];

export function CatalogSection({
  activeFilter,
  onFilterChange,
  recentlyAddedId,
  onAddToBag,
  onSelectProduct,
}: CatalogSectionProps) {
  const visiblePhones = PRODUCTS.filter(
    (item) =>
      item.group === 'phones' && (activeFilter === 'all' || item.category === activeFilter),
  );

  const visibleAccessories = PRODUCTS.filter(
    (item) =>
      item.group === 'accessories' && (activeFilter === 'all' || item.category === activeFilter),
  );

  return (
    <section
      id="catalog"
      className="bg-surface-container py-section md:py-section-lg border-t border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-section">
        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-semibold text-on-surface text-balance">
              Pick a phone or essential
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Every device ships unlocked with a 30-day home trial and printed large-type guide.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter catalog"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onFilterChange(option.key)}
                  className={`inline-flex items-center justify-center rounded-full border px-gutter-md py-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container-high'
                  }`}
                >
                  <span className="font-label text-label-md font-bold">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 1: New Mobile Phones (3 Columns) */}
        {visiblePhones.length > 0 && (
          <div id="phones" className="flex flex-col gap-gutter-lg scroll-mt-24">
            <div className="flex items-baseline justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
              <h3 className="font-headline text-headline-md font-semibold text-on-surface">
                New Mobile Phones
              </h3>
              <span className="font-label text-label-md font-bold text-on-surface-variant shrink-0">
                Unlocked for any carrier
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {visiblePhones.map((product) => {
                const isAdded = recentlyAddedId === product.id;
                return (
                  <article
                    key={product.id}
                    className="group h-full flex flex-col justify-between bg-surface border border-outline-variant rounded p-gutter-lg gap-gutter-md transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div className="flex flex-col gap-gutter-md">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="block w-full overflow-hidden rounded-sm border border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                        aria-label={`View details for ${product.name}`}
                      >
                        <ProductImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackKind={product.fallbackKind}
                          className="w-full aspect-[4/3] object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      </button>

                      <header className="flex items-start justify-between gap-gutter-md">
                        <div className="flex flex-col gap-gutter-xs">
                          {product.kicker && (
                            <span
                              className={`font-label text-label-sm font-bold uppercase ${
                                product.kickerHighlight
                                  ? 'text-secondary'
                                  : 'text-on-surface-variant'
                              }`}
                            >
                              {product.kicker}
                            </span>
                          )}
                          <h4 className="font-title text-title-lg font-bold text-on-surface">
                            <button
                              type="button"
                              onClick={() => onSelectProduct(product)}
                              className="text-left hover:text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
                            >
                              {product.name}
                            </button>
                          </h4>
                        </div>
                        <span className="font-title text-title-lg font-bold text-on-surface tabular-nums shrink-0">
                          ${product.price}
                        </span>
                      </header>

                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {product.summary}
                      </p>
                    </div>

                    <footer className="pt-gutter-sm flex flex-col gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => onAddToBag(product)}
                        className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-md hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer"
                      >
                        {isAdded ? (
                          <Check className="w-[18px] h-[18px]" strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
                        )}
                        <span className="font-label text-label-lg font-bold">
                          {isAdded ? 'Added to bag' : 'Add to bag'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="w-full py-gutter-xs font-label text-label-md font-bold text-on-surface-variant hover:text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
                      >
                        See details &amp; what&apos;s in the box
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Row 2: Everyday Accessories (4 Columns) */}
        {visibleAccessories.length > 0 && (
          <div id="accessories" className="flex flex-col gap-gutter-lg scroll-mt-24">
            <div className="flex items-baseline justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
              <h3 className="font-headline text-headline-md font-semibold text-on-surface">
                Everyday Accessories
              </h3>
              <span className="font-label text-label-md font-bold text-on-surface-variant shrink-0">
                Built for grip &amp; easy charging
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {visibleAccessories.map((product) => {
                const isAdded = recentlyAddedId === product.id;
                return (
                  <article
                    key={product.id}
                    className="group h-full flex flex-col justify-between bg-surface border border-outline-variant rounded p-gutter-lg gap-gutter-md transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div className="flex flex-col gap-gutter-md">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="block w-full overflow-hidden rounded-sm border border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                        aria-label={`View details for ${product.name}`}
                      >
                        <ProductImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackKind={product.fallbackKind}
                          className="w-full aspect-[4/3] object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      </button>

                      <header className="flex items-start justify-between gap-gutter-sm">
                        <h4 className="font-title text-title-md font-bold text-on-surface">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-left hover:text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h4>
                        <span className="font-title text-title-md font-bold text-on-surface tabular-nums shrink-0">
                          ${product.price}
                        </span>
                      </header>

                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {product.summary}
                      </p>
                    </div>

                    <footer className="pt-gutter-sm">
                      <button
                        type="button"
                        onClick={() => onAddToBag(product)}
                        className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-md py-gutter-sm hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer"
                      >
                        {isAdded ? (
                          <Check className="w-[17px] h-[17px]" strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={2} aria-hidden="true" />
                        )}
                        <span className="font-label text-label-lg font-bold">
                          {isAdded ? 'Added to bag' : 'Add to bag'}
                        </span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
