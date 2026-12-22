import { Check, Heart, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  BAG_CATEGORIES,
  BAGS,
  COLLECTIONS,
  formatPriceInr,
} from '../data/catalog';
import type { BagCategory, BagItem, CollectionId } from '../types';
import { EditorialImage } from './EditorialImage';

interface ShopViewProps {
  selectedCategory: BagCategory | 'All' | 'Saved';
  selectedCollection: CollectionId | 'All';
  searchQuery: string;
  wishlistIds: string[];
  onCategoryChange: (cat: BagCategory | 'All' | 'Saved') => void;
  onCollectionChange: (col: CollectionId | 'All') => void;
  onSearchChange: (q: string) => void;
  onSelectBag: (bagId: string) => void;
  onToggleWishlist: (bagId: string) => void;
  onQuickAddEnquiry: (bag: BagItem) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export function ShopView({
  selectedCategory,
  selectedCollection,
  searchQuery,
  wishlistIds,
  onCategoryChange,
  onCollectionChange,
  onSearchChange,
  onSelectBag,
  onToggleWishlist,
  onQuickAddEnquiry,
}: ShopViewProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredBags = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = BAGS.filter((bag) => {
      if (selectedCategory === 'Saved' && !wishlistIds.includes(bag.id)) {
        return false;
      }
      if (
        selectedCategory !== 'All' &&
        selectedCategory !== 'Saved' &&
        bag.category !== selectedCategory
      ) {
        return false;
      }
      if (selectedCollection !== 'All' && bag.collection !== selectedCollection) {
        return false;
      }
      if (q) {
        const hay = `${bag.name} ${bag.category} ${bag.shortDescription} ${bag.colorways
          .map((c) => c.name)
          .join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.priceInr - b.priceInr);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.priceInr - a.priceInr);
    if (sortBy === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [selectedCategory, selectedCollection, searchQuery, sortBy, wishlistIds]);

  const activeCollectionLabel =
    selectedCollection !== 'All'
      ? COLLECTIONS.find((c) => c.id === selectedCollection)?.title
      : null;

  const handleQuickAdd = (bag: BagItem) => {
    onQuickAddEnquiry(bag);
    setRecentlyAddedId(bag.id);
    setTimeout(() => {
      setRecentlyAddedId((cur) => (cur === bag.id ? null : cur));
    }, 1400);
  };

  return (
    <section className="py-14 lg:py-20 px-page-margin animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-body text-label-sm uppercase tracking-widest text-primary mb-2">
              {activeCollectionLabel
                ? `Collection · ${activeCollectionLabel}`
                : 'Catalogue & Private Enquiries'}
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-lg text-on-surface">
              {selectedCategory === 'All'
                ? 'Handbag Catalogue'
                : selectedCategory === 'Saved'
                  ? 'Saved Handbags'
                  : selectedCategory}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant mt-3">
              Curated exclusively across seven classic handbag silhouettes. Select any piece to view full material notes, dimensions, and indicative prices in Indian Rupees (₹).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by style or tone…"
                aria-label="Search handbag catalogue"
                className="w-full h-10 pl-9 pr-8 bg-surface-container-low border border-outline-variant rounded-sm font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort handbags"
              className="h-10 px-3 bg-surface-container-low border border-outline-variant rounded-sm font-body text-body-sm text-on-surface focus:border-primary focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Catalogue Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* All 7 Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-outline-variant">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter by handbag category"
          >
            {(['All', ...BAG_CATEGORIES, 'Saved'] as const).map((cat) => {
              const active = selectedCategory === cat;
              const label =
                cat === 'Saved' && wishlistIds.length > 0
                  ? `Saved (${wishlistIds.length})`
                  : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`px-3.5 py-2 font-body text-label-sm uppercase tracking-widest rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            {selectedCollection !== 'All' && (
              <button
                type="button"
                onClick={() => onCollectionChange('All')}
                className="font-body text-label-sm uppercase tracking-widest text-primary underline underline-offset-4 cursor-pointer"
              >
                Clear Collection
              </button>
            )}
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              {filteredBags.length} {filteredBags.length === 1 ? 'handbag' : 'handbags'}
            </span>
          </div>
        </div>

        {/* Catalogue Grid */}
        {filteredBags.length === 0 ? (
          <div className="py-20 text-center bg-surface-container-low border border-outline-variant rounded-sm px-6">
            <h2 className="font-headline text-headline-md text-on-surface mb-2">
              No handbags match your current selection.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              Try clearing your filter or browsing all seven categories in the catalogue.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onCollectionChange('All');
                onSearchChange('');
              }}
              className="px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors cursor-pointer"
            >
              Show All Handbags
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredBags.map((bag, index) => {
              const saved = wishlistIds.includes(bag.id);
              const added = recentlyAddedId === bag.id;
              return (
                <article key={bag.id} className="flex flex-col h-full group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low mb-4">
                    <a
                      href={`/shop/${bag.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectBag(bag.id);
                      }}
                      className="w-full h-full block"
                      aria-label={`View ${bag.name} details`}
                    >
                      <EditorialImage
                        src={bag.image}
                        fallbackSrc={bag.fallbackImage}
                        objectPosition={bag.imageObjectPosition}
                        alt={bag.alt}
                        loading={index < 3 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </a>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(bag.id)}
                      aria-label={saved ? `Remove ${bag.name} from saved` : `Save ${bag.name}`}
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                        saved
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface/90 text-on-surface border-outline-variant hover:border-primary hover:text-primary'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={saved ? 'currentColor' : 'none'}
                        strokeWidth={1.6}
                      />
                    </button>
                  </div>

                  <div className="flex-1 flex flex-col gap-1.5">
                    <p className="font-body text-[12px] uppercase tracking-widest text-on-surface-variant">
                      {bag.category}
                    </p>
                    <div className="flex items-baseline justify-between gap-3">
                      <h2 className="font-headline text-headline-sm text-on-surface">
                        <a
                          href={`/shop/${bag.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectBag(bag.id);
                          }}
                          className="text-left hover:text-primary transition-colors"
                        >
                          {bag.name}
                        </a>
                      </h2>
                      <span className="font-body text-body-md text-on-surface tabular-nums shrink-0 font-medium">
                        {formatPriceInr(bag.priceInr)}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-variant leading-relaxed line-clamp-2">
                      {bag.shortDescription}
                    </p>

                    <div className="flex items-center gap-1.5 pt-1">
                      {bag.colorways.map((sw) => (
                        <span
                          key={sw.name}
                          title={sw.name}
                          className="w-3 h-3 rounded-full border border-on-surface/20"
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                      <span className="font-body text-[12px] text-on-surface-variant ml-1">
                        {bag.colorways.length}{' '}
                        {bag.colorways.length === 1 ? 'finish' : 'finishes'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-4 mt-4 border-t border-outline-variant/60">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(bag)}
                      className="flex-1 py-2.5 px-4 bg-primary text-on-primary font-body text-label-sm uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {added ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added
                        </>
                      ) : (
                        'Enquire'
                      )}
                    </button>
                    <a
                      href={`/shop/${bag.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectBag(bag.id);
                      }}
                      className="py-2.5 px-4 border border-outline-variant text-on-surface font-body text-label-sm uppercase tracking-widest rounded-sm hover:border-primary hover:text-primary transition-colors text-center"
                    >
                      View Details
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
