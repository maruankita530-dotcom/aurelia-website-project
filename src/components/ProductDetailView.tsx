import { ArrowLeft, ArrowRight, Check, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BAGS, formatPriceInr } from '../data/catalog';
import type { BagCategory, BagItem } from '../types';
import { EditorialImage } from './EditorialImage';

interface ProductDetailViewProps {
  bag: BagItem;
  isWishlisted: boolean;
  onToggleWishlist: (bagId: string) => void;
  onAddToEnquiry: (bag: BagItem, colorway: string) => void;
  onEnquireNow: (bag: BagItem, colorway: string) => void;
  onNavigateShop: (category?: BagCategory) => void;
  onSelectBag: (bagId: string) => void;
  onNavigateHome: () => void;
  onNavigateFaq: () => void;
}

export function ProductDetailView({
  bag,
  isWishlisted,
  onToggleWishlist,
  onAddToEnquiry,
  onEnquireNow,
  onNavigateShop,
  onSelectBag,
  onNavigateHome,
  onNavigateFaq,
}: ProductDetailViewProps) {
  const [selectedColorway, setSelectedColorway] = useState(
    bag.colorways[0]?.name ?? 'Signature'
  );
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedColorway(bag.colorways[0]?.name ?? 'Signature');
    setJustAdded(false);
  }, [bag]);

  const relatedBags = BAGS.filter((b) => b.id !== bag.id)
    .sort((a, b) => {
      const aScore = a.category === bag.category ? 2 : a.collection === bag.collection ? 1 : 0;
      const bScore = b.category === bag.category ? 2 : b.collection === bag.collection ? 1 : 0;
      return bScore - aScore;
    })
    .slice(0, 3);

  const handleAdd = () => {
    onAddToEnquiry(bag, selectedColorway);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="py-10 lg:py-16 px-page-margin animate-fade-in">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-body text-label-sm uppercase tracking-widest text-on-surface-variant mb-8"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="hover:text-primary transition-colors"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/shop"
            onClick={(e) => {
              e.preventDefault();
              onNavigateShop();
            }}
            className="hover:text-primary transition-colors"
          >
            Handbag Catalogue
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={`/shop?category=${encodeURIComponent(bag.category)}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigateShop(bag.category);
            }}
            className="hover:text-primary transition-colors"
          >
            {bag.category}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-primary">{bag.name}</span>
        </nav>

        {/* Main Contiguous Product Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
              <EditorialImage
                src={bag.image}
                fallbackSrc={bag.fallbackImage}
                objectPosition={bag.imageObjectPosition}
                alt={bag.alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <p className="font-body text-label-sm uppercase tracking-widest text-primary">
                {bag.category} · Catalogue Edition
              </p>
              <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface mt-2 text-balance">
                {bag.name}
              </h1>
              <p className="font-headline text-3xl text-on-surface tabular-nums mt-3">
                {formatPriceInr(bag.priceInr)}
                <span className="font-body text-body-sm text-on-surface-variant ml-2 font-normal">
                  Indicative catalogue price
                </span>
              </p>
            </div>

            <p className="font-body text-body-lg text-on-surface leading-relaxed">
              {bag.editorialNote}
            </p>

            {/* Colourway Swatch Selection */}
            <div className="pt-2">
              <h2 className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant mb-3">
                Preferred Finish — <span className="text-on-surface">{selectedColorway}</span>
              </h2>
              <div className="flex flex-wrap gap-3">
                {bag.colorways.map((swatch) => {
                  const active = selectedColorway === swatch.name;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedColorway(swatch.name)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-sm border font-body text-body-sm transition-colors cursor-pointer ${
                        active
                          ? 'border-primary bg-surface-container-low text-on-surface'
                          : 'border-outline-variant text-on-surface-variant hover:border-primary'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-on-surface/20 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Catalogue Enquiry CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => onEnquireNow(bag, selectedColorway)}
                className="flex-1 py-3.5 px-6 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Enquire About This Handbag
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleAdd}
                className="py-3.5 px-5 border border-primary text-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-surface-container-low transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added
                  </>
                ) : (
                  'Add to Enquiry Bag'
                )}
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(bag.id)}
                aria-label={
                  isWishlisted
                    ? `Remove ${bag.name} from saved`
                    : `Save ${bag.name}`
                }
                className={`w-full sm:w-12 h-12 shrink-0 inline-flex items-center justify-center border rounded-sm transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-primary bg-surface-container text-primary'
                    : 'border-outline-variant text-on-surface hover:border-primary hover:text-primary'
                }`}
              >
                <Heart
                  className="w-5 h-5"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  strokeWidth={1.6}
                />
              </button>
            </div>

            <p className="font-body text-body-sm text-on-surface-variant">
              This is a private catalogue piece—no payment is taken online. Have a question about sizing or care? Visit our{' '}
              <a
                href="/faq"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateFaq();
                }}
                className="text-primary underline hover:text-on-surface"
              >
                Handbag FAQ &amp; Care Guide
              </a>
              .
            </p>

            {/* Specifications */}
            <section className="pt-6 border-t border-outline-variant">
              <h2 className="font-headline text-headline-sm text-on-surface mb-4">
                Dimensions &amp; Material Details
              </h2>
              <dl className="divide-y divide-outline-variant/60 text-body-sm border-y border-outline-variant/60">
                {[
                  ['Material', bag.specs.material],
                  ['Lining', bag.specs.lining],
                  ['Hardware', bag.specs.hardware],
                  ['Dimensions', bag.specs.dimensions],
                  ['Strap Drop', bag.specs.strapDrop],
                  ['Fits Comfortably', bag.specs.capacity],
                  ['Care Note', bag.specs.care],
                ].map(([label, value]) => (
                  <div key={label} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant">
                      {label}
                    </dt>
                    <dd className="sm:col-span-2 text-on-surface">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Styling Note */}
            <section className="p-6 bg-surface-container-low border border-outline-variant rounded-sm">
              <h2 className="font-body text-label-sm uppercase tracking-widest text-primary mb-2">
                How to Style the {bag.name}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                {bag.stylingNote}
              </p>
            </section>

            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigateShop(bag.category);
              }}
              className="inline-flex items-center gap-2 font-body text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors self-start pt-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to {bag.category}
            </a>
          </div>
        </div>

        {/* Related Handbags */}
        <section className="mt-20 pt-14 border-t border-outline-variant">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-body text-label-sm uppercase tracking-widest text-primary mb-1">
                Continue Exploring
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Companion Silhouettes
              </h2>
            </div>
            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigateShop();
              }}
              className="font-body text-label-sm uppercase tracking-widest text-on-surface underline underline-offset-4 hover:text-primary"
            >
              View Full Handbag Catalogue
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {relatedBags.map((rel) => (
              <a
                key={rel.id}
                href={`/shop/${rel.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectBag(rel.id);
                }}
                className="group flex flex-col gap-3"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
                  <EditorialImage
                    src={rel.image}
                    fallbackSrc={rel.fallbackImage}
                    objectPosition={rel.imageObjectPosition}
                    alt={rel.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <p className="font-body text-[12px] uppercase tracking-widest text-on-surface-variant">
                  {rel.category}
                </p>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                    {rel.name}
                  </h3>
                  <span className="font-body text-body-md text-on-surface tabular-nums">
                    {formatPriceInr(rel.priceInr)}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
