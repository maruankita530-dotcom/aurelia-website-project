import { ArrowRight } from 'lucide-react';
import {
  BAGS,
  BRAND_TAGLINE,
  COLLECTIONS,
  IMG_HERO_CAMPAIGN,
  formatPriceInr,
} from '../data/catalog';
import { FAQ_ITEMS } from '../data/faq';
import { DEFAULT_ARTICLE_ID, JOURNAL_ARTICLES } from '../data/journal';
import type { BagCategory, CollectionId } from '../types';
import { EditorialImage } from './EditorialImage';

interface HomeViewProps {
  onNavigateShop: (category?: BagCategory, collection?: CollectionId) => void;
  onSelectBag: (bagId: string) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenJournal: () => void;
  onNavigateAbout: () => void;
  onNavigateFaq: () => void;
  onNavigateEnquiry: () => void;
}

export function HomeView({
  onNavigateShop,
  onSelectBag,
  onOpenArticle,
  onOpenJournal,
  onNavigateAbout,
  onNavigateFaq,
  onNavigateEnquiry,
}: HomeViewProps) {
  const featuredBags = BAGS.slice(0, 3);
  const featuredEssay =
    JOURNAL_ARTICLES.find((a) => a.id === DEFAULT_ARTICLE_ID) ??
    JOURNAL_ARTICLES[0];
  const previewFaqs = FAQ_ITEMS.slice(0, 3);

  return (
    <div className="animate-fade-in">
      {/* Campaign Hero */}
      <section className="relative bg-surface-container-low border-b border-outline-variant overflow-hidden">
        <div className="max-w-7xl mx-auto px-page-margin py-14 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center gap-6">
            <p className="font-body text-label-sm uppercase tracking-widest text-primary">
              {BRAND_TAGLINE}
            </p>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Romantic handbags crafted for every chapter of your day.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant leading-relaxed max-w-md">
              Explore seven timeless handbag silhouettes—shoulder, crossbody, mini, structured, hobo, tote, and evening—priced in Indian Rupees (₹) for private catalogue enquiries.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/shop"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateShop();
                }}
                className="px-7 py-3.5 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors inline-flex items-center gap-2"
              >
                Explore Handbag Catalogue
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`/journal/${featuredEssay.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle(featuredEssay.id);
                }}
                className="font-body text-label-md uppercase tracking-widest text-on-surface underline underline-offset-4 hover:text-primary transition-colors"
              >
                Read Styling Essay
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] lg:h-full w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container">
              <EditorialImage
                src={IMG_HERO_CAMPAIGN}
                alt="Editorial photograph of a dusty rose structured leather handbag resting on a warm travertine plinth beside dried botanicals in morning light"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Signature Collections */}
      <section id="collections" className="py-16 lg:py-24 px-page-margin scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-body text-label-sm uppercase tracking-widest text-primary mb-2">
                Curated Moods
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface">
                Signature Handbag Collections
              </h2>
            </div>
            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigateShop();
              }}
              className="inline-flex items-center gap-2 font-body text-label-md uppercase tracking-widest text-on-surface hover:text-primary transition-colors"
            >
              Browse All 7 Categories
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COLLECTIONS.map((col) => (
              <a
                key={col.id}
                href={`/shop?collection=${col.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateShop(undefined, col.id);
                }}
                className="group text-left flex flex-col gap-4"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
                  <EditorialImage
                    src={col.image}
                    fallbackSrc={col.fallbackImage}
                    alt={col.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-headline-md text-on-surface group-hover:text-primary transition-colors">
                    {col.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                    {col.subtitle}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Handbags */}
      <section className="py-16 lg:py-24 px-page-margin bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-body text-label-sm uppercase tracking-widest text-primary mb-2">
                Catalogue Highlights
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface">
                Featured Handbags
              </h2>
            </div>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAbout();
              }}
              className="font-body text-label-md uppercase tracking-widest text-on-surface-variant hover:text-primary underline underline-offset-4 transition-colors"
            >
              Read About AURELIA
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredBags.map((bag) => (
              <a
                key={bag.id}
                href={`/shop/${bag.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectBag(bag.id);
                }}
                className="group text-left flex flex-col gap-4"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface">
                  <EditorialImage
                    src={bag.image}
                    fallbackSrc={bag.fallbackImage}
                    objectPosition={bag.imageObjectPosition}
                    alt={bag.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-body text-[12px] uppercase tracking-widest text-on-surface-variant">
                    {bag.category}
                  </p>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                      {bag.name}
                    </h3>
                    <span className="font-body text-body-md text-on-surface tabular-nums shrink-0 font-medium">
                      {formatPriceInr(bag.priceInr)}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Journal Spotlight */}
      <section className="py-16 lg:py-24 px-page-margin">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
              <EditorialImage
                src={featuredEssay.coverImage}
                fallbackSrc={featuredEssay.coverFallbackImage}
                fallbackObjectPosition={featuredEssay.coverFallbackPosition}
                alt={featuredEssay.coverAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-7 flex flex-col gap-5">
            <p className="font-body text-label-sm uppercase tracking-widest text-primary">
              The AURELIA Journal · {featuredEssay.series}
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
              {featuredEssay.headlineDisplay}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
              {featuredEssay.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href={`/journal/${featuredEssay.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle(featuredEssay.id);
                }}
                className="px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors inline-flex items-center gap-2"
              >
                Read the Full Article
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/journal"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenJournal();
                }}
                className="font-body text-label-md uppercase tracking-widest text-on-surface hover:text-primary underline underline-offset-4 transition-colors"
              >
                Visit The AURELIA Journal
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Brief Q&A Teaser Linking to Full FAQ Page */}
      <section className="py-16 lg:py-20 px-page-margin bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-body text-label-sm uppercase tracking-widest text-primary mb-2">
                Handbag Guide
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface">
                Common Questions
              </h2>
            </div>
            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                onNavigateFaq();
              }}
              className="inline-flex items-center gap-2 font-body text-label-md uppercase tracking-widest text-on-surface hover:text-primary underline underline-offset-4"
            >
              Read All FAQs
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {previewFaqs.map((item) => (
              <div key={item.id} className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {item.question}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
            <p className="font-body text-body-md text-on-surface-variant">
              Looking for sizing measurements, colourways, or care tips for a specific piece?
            </p>
            <a
              href="/enquiry"
              onClick={(e) => {
                e.preventDefault();
                onNavigateEnquiry();
              }}
              className="px-6 py-3 bg-primary text-on-primary font-body text-label-sm uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors"
            >
              Send a Product Enquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
