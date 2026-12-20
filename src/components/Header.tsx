import { useState } from 'react';
import { Menu, Phone, ShoppingBag, Smartphone, X } from 'lucide-react';
import { STORE_INFO, type FilterKey } from '../data/catalog';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onQuickFilter: (filter: FilterKey) => void;
}

export function Header({ bagCount, onOpenBag, onQuickFilter }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavFilter = (filter: FilterKey) => {
    onQuickFilter(filter);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        {/* Left Brand Mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-gutter-sm shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary shrink-0">
            <Smartphone className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="font-headline text-headline-sm font-semibold text-on-surface tracking-tight">
            {STORE_INFO.name}
          </span>
        </a>

        {/* Centered Uppercase Category Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-xl"
        >
          <a
            href="#phones"
            onClick={() => onQuickFilter('all')}
            className="font-label text-label-md font-bold uppercase text-on-surface hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Phones
          </a>
          <a
            href="#accessories"
            onClick={() => onQuickFilter('all')}
            className="font-label text-label-md font-bold uppercase text-on-surface hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Accessories
          </a>
          <a
            href="#catalog"
            onClick={() => onQuickFilter('easy')}
            className="font-label text-label-md font-bold uppercase text-on-surface hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Easy Picks
          </a>
          <a
            href="#help"
            className="font-label text-label-md font-bold uppercase text-on-surface hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Help &amp; Setup
          </a>
        </nav>

        {/* Right Phone & Bag Utility */}
        <div className="flex items-center gap-gutter-md shrink-0">
          <a
            href={STORE_INFO.phoneHref}
            className="hidden lg:inline-flex items-center gap-gutter-xs font-label text-label-md font-bold text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <Phone className="w-[17px] h-[17px] text-primary" strokeWidth={2} aria-hidden="true" />
            <span className="tabular-nums">{STORE_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag with ${bagCount} items`}
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-md sm:px-gutter-lg py-gutter-sm hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={2} aria-hidden="true" />
            <span className="font-label text-label-lg font-bold">
              Bag (<span className="tabular-nums">{bagCount}</span>)
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline-variant bg-surface px-gutter-md py-gutter-md flex flex-col gap-gutter-xs"
        >
          <a
            href="#phones"
            onClick={() => handleNavFilter('all')}
            className="py-gutter-sm px-gutter-sm font-label text-label-lg font-bold uppercase text-on-surface hover:bg-surface-container rounded"
          >
            Phones
          </a>
          <a
            href="#accessories"
            onClick={() => handleNavFilter('all')}
            className="py-gutter-sm px-gutter-sm font-label text-label-lg font-bold uppercase text-on-surface hover:bg-surface-container rounded"
          >
            Accessories
          </a>
          <a
            href="#catalog"
            onClick={() => handleNavFilter('easy')}
            className="py-gutter-sm px-gutter-sm font-label text-label-lg font-bold uppercase text-on-surface hover:bg-surface-container rounded"
          >
            Easy Picks
          </a>
          <a
            href="#help"
            onClick={() => setMobileMenuOpen(false)}
            className="py-gutter-sm px-gutter-sm font-label text-label-lg font-bold uppercase text-on-surface hover:bg-surface-container rounded"
          >
            Help &amp; Setup
          </a>
          <a
            href={STORE_INFO.phoneHref}
            className="mt-gutter-xs pt-gutter-sm border-t border-outline-variant px-gutter-sm inline-flex items-center gap-gutter-sm font-label text-label-lg font-bold text-primary"
          >
            <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="tabular-nums">{STORE_INFO.phoneDisplay}</span>
            <span className="text-on-surface-variant font-normal">· {STORE_INFO.hours}</span>
          </a>
        </nav>
      )}
    </header>
  );
}
