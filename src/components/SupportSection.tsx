import { BookOpen, Headphones, ShieldCheck } from 'lucide-react';
import type { HelpTab } from './SetupHelpModal';

interface SupportSectionProps {
  onOpenHelp: (tab: HelpTab) => void;
}

export function SupportSection({ onOpenHelp }: SupportSectionProps) {
  return (
    <section id="help" className="bg-surface py-section md:py-section-lg scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="max-w-prose flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-semibold text-on-surface text-balance">
            Need a hand choosing or setting up?
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Real people answer our support line every day—no automated mazes or rushed scripts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl pt-gutter-md border-t border-outline-variant">
          <div className="flex flex-col items-start gap-gutter-sm">
            <Headphones className="w-7 h-7 text-primary" strokeWidth={1.8} aria-hidden="true" />
            <h3 className="font-title text-title-lg font-bold text-on-surface">
              Free 1-on-1 Setup Call
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              We walk you through moving your contacts, photos, and favorite apps at your own pace.
            </p>
            <button
              type="button"
              onClick={() => onOpenHelp('call')}
              className="mt-gutter-xs font-label text-label-md font-bold text-primary underline underline-offset-4 hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
            >
              Book a setup call
            </button>
          </div>

          <div className="flex flex-col items-start gap-gutter-sm">
            <ShieldCheck className="w-7 h-7 text-primary" strokeWidth={1.8} aria-hidden="true" />
            <h3 className="font-title text-title-lg font-bold text-on-surface">
              30-Day Home Trial
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Try any phone or accessory at home. Return it for a full refund with zero restocking
              fees.
            </p>
            <button
              type="button"
              onClick={() => onOpenHelp('trial')}
              className="mt-gutter-xs font-label text-label-md font-bold text-primary underline underline-offset-4 hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
            >
              Read our return promise
            </button>
          </div>

          <div className="flex flex-col items-start gap-gutter-sm">
            <BookOpen className="w-7 h-7 text-primary" strokeWidth={1.8} aria-hidden="true" />
            <h3 className="font-title text-title-lg font-bold text-on-surface">
              Large-Print Quick Guides
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Every order includes an illustrated, easy-to-read paper booklet right in the box.
            </p>
            <button
              type="button"
              onClick={() => onOpenHelp('guide')}
              className="mt-gutter-xs font-label text-label-md font-bold text-primary underline underline-offset-4 hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
            >
              Preview the booklet
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
