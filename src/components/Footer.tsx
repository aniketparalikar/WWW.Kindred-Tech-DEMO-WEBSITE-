import { STORE_INFO, type FilterKey } from '../data/catalog';

interface FooterProps {
  onQuickFilter: (filter: FilterKey) => void;
  onOpenHelp: () => void;
}

export function Footer({ onQuickFilter, onOpenHelp }: FooterProps) {
  return (
    <footer className="bg-surface border-t border-outline-variant py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-headline-sm font-semibold text-on-surface">
            {STORE_INFO.name}
          </span>
          <span className="font-body text-body-md text-on-surface-variant">
            Simple phones &amp; everyday accessories · {STORE_INFO.hours}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-lg">
          <a
            href="#phones"
            onClick={() => onQuickFilter('all')}
            className="font-label text-label-md font-bold uppercase text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Phones
          </a>
          <a
            href="#accessories"
            onClick={() => onQuickFilter('all')}
            className="font-label text-label-md font-bold uppercase text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Accessories
          </a>
          <button
            type="button"
            onClick={onOpenHelp}
            className="font-label text-label-md font-bold uppercase text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Setup Help
          </button>
        </div>
      </div>
    </footer>
  );
}
