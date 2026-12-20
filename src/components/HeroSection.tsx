import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA, type FilterKey } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface HeroSectionProps {
  onQuickFilter: (filter: FilterKey) => void;
  onOpenSetupHelp: () => void;
}

export function HeroSection({ onQuickFilter, onOpenSetupHelp }: HeroSectionProps) {
  return (
    <section className="bg-surface py-section md:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
        <div className="border border-outline-variant rounded-lg bg-surface p-gutter-lg md:p-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Copy & Quick-Need Stack */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <h1 className="font-display text-display-lg-mobile md:text-display-lg font-semibold text-on-surface text-balance">
                  Simple phones &amp; helpful gear for every age.
                </h1>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
                  Clear screens, loud speakers, and sturdy everyday accessories—explained in plain
                  English with free phone setup help.
                </p>
              </div>

              {/* Primary & Secondary Capsule CTAs */}
              <div className="flex flex-wrap items-center gap-gutter-md">
                <a
                  href="#catalog"
                  onClick={() => onQuickFilter('easy')}
                  className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-md hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span className="font-label text-label-lg font-bold">Shop easy phones</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenSetupHelp}
                  className="inline-flex items-center justify-center rounded-full bg-surface text-on-surface border border-outline-variant px-gutter-lg py-gutter-md hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-lg font-bold">Free setup help</span>
                </button>
              </div>

              {/* Quick-Jump Need Rows */}
              <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md font-bold uppercase text-on-surface-variant">
                  Start by what you need
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <a
                    href="#catalog"
                    onClick={() => onQuickFilter('easy')}
                    className="group flex items-center justify-between py-gutter-sm px-gutter-md rounded bg-surface-container-low border border-outline-variant hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
                  >
                    <span className="font-title text-title-md font-bold text-on-surface">
                      Big-text &amp; loud-speaker phones
                    </span>
                    <ArrowRight
                      className="w-[18px] h-[18px] text-primary transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="#catalog"
                    onClick={() => onQuickFilter('everyday')}
                    className="group flex items-center justify-between py-gutter-sm px-gutter-md rounded bg-surface-container-low border border-outline-variant hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
                  >
                    <span className="font-title text-title-md font-bold text-on-surface">
                      Everyday smartphones for family
                    </span>
                    <ArrowRight
                      className="w-[18px] h-[18px] text-primary transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="#catalog"
                    onClick={() => onQuickFilter('accessories')}
                    className="group flex items-center justify-between py-gutter-sm px-gutter-md rounded bg-surface-container-low border border-outline-variant hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
                  >
                    <span className="font-title text-title-md font-bold text-on-surface">
                      Cases, cords &amp; bedside docks
                    </span>
                    <ArrowRight
                      className="w-[18px] h-[18px] text-primary transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Tilted Instant-Print Snapshot Showcase */}
            <div className="lg:col-span-7">
              <div className="bg-surface-container rounded-md p-gutter-lg md:p-gutter-xl relative overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-center">
                  {/* Main Tilted Print Frame */}
                  <figure className="sm:col-span-8 bg-surface p-gutter-sm pb-gutter-lg border border-outline-variant rounded-none sm:-rotate-2 transition-transform duration-200 hover:rotate-0">
                    <ProductImage
                      src={HERO_MEDIA.lifestyleImage}
                      alt={HERO_MEDIA.lifestyleAlt}
                      fallbackKind="hero-table"
                      className="w-full aspect-[4/3] object-cover rounded-none"
                    />
                    <figcaption className="pt-gutter-sm font-label text-label-md font-bold text-on-surface-variant">
                      Bright, glare-free screens built for indoor &amp; outdoor reading
                    </figcaption>
                  </figure>

                  {/* Secondary Overlapping Print Frame */}
                  <figure className="sm:col-span-4 bg-surface p-gutter-sm pb-gutter-lg border border-outline-variant rounded-none sm:rotate-2 transition-transform duration-200 hover:rotate-0">
                    <ProductImage
                      src={HERO_MEDIA.familyImage}
                      alt={HERO_MEDIA.familyAlt}
                      fallbackKind="hero-family"
                      className="w-full aspect-square object-cover rounded-none"
                    />
                    <figcaption className="pt-gutter-sm font-label text-label-sm font-bold text-on-surface-variant">
                      Ready to call out of the box
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
