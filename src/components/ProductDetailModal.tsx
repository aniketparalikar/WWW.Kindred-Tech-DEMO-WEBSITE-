import { useEffect, useState } from 'react';
import { Check, Headphones, Package, ShoppingBag, X } from 'lucide-react';
import type { Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, optionLabel: string) => void;
  onBookSetupCall: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToBag,
  onBookSetupCall,
}: ProductDetailModalProps) {
  const [selectedOption, setSelectedOption] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedOption(product.options[0]?.label ?? '');
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToBag(product, selectedOption || product.options[0]?.label || 'Standard');
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div
      className="backdrop-enter fixed inset-0 z-50 bg-inverse-surface/45 flex items-center justify-center p-gutter-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="modal-enter w-full max-w-4xl bg-surface text-on-surface border border-outline-variant rounded-lg overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Top Close Strip */}
        <div className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-outline-variant shrink-0">
          <div className="flex items-center gap-gutter-sm font-label text-label-md font-bold uppercase text-on-surface-variant">
            <span>{product.group === 'phones' ? 'Unlocked Mobile Phone' : 'Everyday Accessory'}</span>
            {product.kicker && (
              <>
                <span aria-hidden="true">·</span>
                <span className={product.kickerHighlight ? 'text-secondary' : ''}>
                  {product.kicker}
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline-variant hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Image */}
          <div className="md:col-span-6 flex flex-col gap-gutter-md">
            <div className="rounded border border-outline-variant overflow-hidden bg-surface-container">
              <ProductImage
                src={product.image}
                alt={product.imageAlt}
                fallbackKind={product.fallbackKind}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            {product.compatibility && (
              <p className="font-body text-body-md text-on-surface-variant bg-surface-container-low border border-outline-variant rounded p-gutter-md">
                {product.compatibility}
              </p>
            )}
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-start justify-between gap-gutter-md">
                <h2
                  id="product-modal-title"
                  className="font-headline text-headline-md font-semibold text-on-surface"
                >
                  {product.name}
                </h2>
                <span className="font-title text-headline-sm font-bold text-on-surface tabular-nums shrink-0">
                  ${product.price}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {product.description}
              </p>
            </div>

            {/* Option Selector */}
            {product.options.length > 0 && (
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <span className="font-label text-label-md font-bold uppercase text-on-surface-variant">
                    {product.optionsLabel}
                  </span>
                  <span className="font-body text-body-md font-bold text-on-surface">
                    {selectedOption}
                  </span>
                </div>
                <div className="flex flex-wrap gap-gutter-sm">
                  {product.options.map((opt) => {
                    const active = opt.label === selectedOption;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelectedOption(opt.label)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-gutter-sm rounded-full border px-gutter-md py-gutter-sm text-sm font-bold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          active
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container'
                        }`}
                      >
                        {opt.swatchHex && (
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: opt.swatchHex }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="font-label text-label-md font-bold whitespace-nowrap">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Primary Add Button */}
            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={handleAdd}
                className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-md hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer"
              >
                {justAdded ? (
                  <Check className="w-[18px] h-[18px]" strokeWidth={2.5} aria-hidden="true" />
                ) : (
                  <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
                )}
                <span className="font-label text-label-lg font-bold">
                  {justAdded ? 'Added to bag' : `Add to bag — $${product.price}`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookSetupCall();
                }}
                className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-surface text-on-surface border border-outline-variant px-gutter-lg py-gutter-sm hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 cursor-pointer"
              >
                <Headphones className="w-[17px] h-[17px] text-primary" aria-hidden="true" />
                <span className="font-label text-label-md font-bold">
                  Ask a specialist about this item
                </span>
              </button>
            </div>

            {/* Plain-English Highlights */}
            <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md font-bold text-on-surface">
                Why people like it
              </h3>
              <ul className="flex flex-col gap-gutter-xs">
                {product.highlights.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface-variant"
                  >
                    <Check
                      className="w-4 h-4 text-primary mt-1 shrink-0"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* In The Box */}
            <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md font-bold text-on-surface inline-flex items-center gap-gutter-sm">
                <Package className="w-[18px] h-[18px] text-primary" aria-hidden="true" />
                <span>What&apos;s in the box</span>
              </h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-variant list-disc pl-5">
                {product.inTheBox.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
