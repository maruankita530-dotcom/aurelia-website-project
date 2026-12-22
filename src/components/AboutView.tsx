import { ArrowRight } from 'lucide-react';
import { BRAND_TAGLINE, IMG_MARGAUX_STRUCTURED } from '../data/catalog';
import type { BagCategory } from '../types';
import { EditorialImage } from './EditorialImage';

interface AboutViewProps {
  onNavigateShop: (category?: BagCategory) => void;
  onNavigateJournal: () => void;
  onNavigateEnquiry: () => void;
}

export function AboutView({
  onNavigateShop,
  onNavigateJournal,
  onNavigateEnquiry,
}: AboutViewProps) {
  return (
    <div className="animate-fade-in">
      <section className="py-14 lg:py-20 px-page-margin">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="md:col-span-6 flex flex-col gap-6">
            <p className="font-body text-label-sm uppercase tracking-widest text-primary">
              About AURELIA · {BRAND_TAGLINE}
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-lg text-on-surface text-balance">
              Romantic European elegance shaped into timeless handbags.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
              AURELIA is a curated women’s handbag catalogue celebrating feminine proportion, tactile softness, and unhurried elegance. Every piece across our seven silhouettes—shoulder, crossbody, mini, structured, hobo, tote, and evening—is conceived to feel effortless across sunlit mornings and candlelit evenings.
            </p>
            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              Our visual palette stays deliberately romantic and quiet: antique ivory, warm cream, dusty rose, muted blush, deep burgundy, chocolate brown, and soft sage—paired with brushed antique brass hardware.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="/shop"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateShop();
                }}
                className="px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors inline-flex items-center gap-2"
              >
                Explore Handbag Catalogue
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateEnquiry();
                }}
                className="font-body text-label-md uppercase tracking-widest text-on-surface underline underline-offset-4 hover:text-primary transition-colors"
              >
                Send a Product Enquiry
              </a>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="aspect-[3/4] w-full max-w-md mx-auto overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
              <EditorialImage
                src={IMG_MARGAUX_STRUCTURED}
                alt="Margaux structured deep burgundy box-leather top-handle handbag standing on a warm limestone plinth"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-16 lg:py-20 px-page-margin bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface mb-10">
            Our Design Philosophy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col gap-3">
              <span className="font-headline text-headline-md text-primary tabular-nums">
                01.
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Handbags Only
              </h3>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                By focusing strictly on seven classic handbag silhouettes, AURELIA keeps every detail refined—from strap drop comfort to balanced interior depth.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-headline text-headline-md text-primary tabular-nums">
                02.
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Timeless Palette
              </h3>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Muted ivory, cream, dusty rose, sage, chocolate brown, and burgundy pair effortlessly with denim, linen, tailored wool, and festive silks.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-headline text-headline-md text-primary tabular-nums">
                03.
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Catalogue-First Approach
              </h3>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Rather than rushed automated checkouts, every piece begins with a thoughtful enquiry covering finishes, measurements, care, and indicative INR pricing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Brand Description & Links */}
      <section className="py-16 lg:py-20 px-page-margin">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Editorial Inspiration in The AURELIA Journal
          </h2>
          <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
            Whether you are selecting your first structured top-handle bag or pairing an evening satin clutch with candlelight attire, our journal shares practical guidance on proportion, leather care, and timeless styling.
          </p>
          <a
            href="/journal"
            onClick={(e) => {
              e.preventDefault();
              onNavigateJournal();
            }}
            className="inline-flex items-center gap-2 font-body text-label-md uppercase tracking-widest text-primary underline underline-offset-4 hover:text-on-surface transition-colors"
          >
            Read The AURELIA Journal
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
