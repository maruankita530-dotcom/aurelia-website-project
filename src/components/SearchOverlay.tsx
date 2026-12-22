import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BAGS, formatPriceInr } from '../data/catalog';
import { JOURNAL_ARTICLES } from '../data/journal';
import type { BagItem, JournalArticle } from '../types';
import { EditorialImage } from './EditorialImage';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBag: (bag: BagItem) => void;
  onSelectArticle: (article: JournalArticle) => void;
  onExploreShop: (query: string) => void;
}

export function SearchOverlay({
  isOpen,
  onClose,
  onSelectBag,
  onSelectArticle,
  onExploreShop,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchingBags = useMemo(() => {
    if (!trimmed) return BAGS.slice(0, 4);
    return BAGS.filter(
      (b) =>
        b.name.toLowerCase().includes(trimmed) ||
        b.category.toLowerCase().includes(trimmed) ||
        b.shortDescription.toLowerCase().includes(trimmed) ||
        b.colorways.some((c) => c.name.toLowerCase().includes(trimmed))
    ).slice(0, 6);
  }, [trimmed]);

  const matchingArticles = useMemo(() => {
    if (!trimmed) return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(trimmed) ||
        a.excerpt.toLowerCase().includes(trimmed) ||
        a.series.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/35 backdrop-blur-[2px] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search Aurelia handbag catalogue and journal"
      onClick={onClose}
    >
      <div
        className="w-full bg-surface border-b border-outline-variant shadow-sm animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-5xl mx-auto px-page-margin py-8">
          <div className="flex items-center gap-4 border-b border-outline pb-4">
            <Search className="w-5 h-5 text-primary shrink-0" strokeWidth={1.6} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && query.trim()) {
                  onExploreShop(query.trim());
                  onClose();
                }
              }}
              placeholder="Search handbags, styles, tones, or journal essays…"
              className="flex-1 bg-transparent font-headline text-2xl md:text-3xl text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="w-10 h-10 inline-flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 max-h-[65vh] overflow-y-auto">
            <div className="md:col-span-2 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-body text-label-md uppercase tracking-widest text-primary">
                  {trimmed ? 'Matching Handbags' : 'Featured Silhouettes'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    onExploreShop(query.trim());
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 font-body text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary cursor-pointer"
                >
                  View in Shop
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {matchingBags.length === 0 ? (
                <p className="font-body text-body-md text-on-surface-variant py-6">
                  No handbags matched &ldquo;{query}&rdquo;. Try searching for shoulder, tote, suede, burgundy, or evening clutch.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {matchingBags.map((bag) => (
                    <a
                      key={bag.id}
                      href={`/shop/${bag.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectBag(bag);
                        onClose();
                      }}
                      className="flex items-center gap-4 p-2.5 bg-surface-container-low/60 border border-outline-variant rounded-sm hover:border-primary transition-colors text-left"
                    >
                      <div className="w-16 h-20 shrink-0 overflow-hidden rounded-sm bg-surface-container">
                        <EditorialImage
                          src={bag.image}
                          fallbackSrc={bag.fallbackImage}
                          objectPosition={bag.imageObjectPosition}
                          alt={bag.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-body text-[11px] uppercase tracking-widest text-on-surface-variant truncate">
                          {bag.category}
                        </p>
                        <p className="font-headline text-headline-sm text-on-surface leading-tight truncate">
                          {bag.name}
                        </p>
                        <p className="font-body text-body-sm text-primary tabular-nums mt-0.5">
                          {formatPriceInr(bag.priceInr)}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4 border-t md:border-t-0 md:border-l border-outline-variant pt-6 md:pt-0 md:pl-8">
              <h3 className="font-body text-label-md uppercase tracking-widest text-primary">
                The AURELIA Journal
              </h3>
              {matchingArticles.length === 0 ? (
                <p className="font-body text-body-sm text-on-surface-variant">
                  No essays matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <div className="flex flex-col divide-y divide-outline-variant/60">
                  {matchingArticles.map((article) => (
                    <a
                      key={article.id}
                      href={`/journal/${article.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(article);
                        onClose();
                      }}
                      className="py-3 first:pt-0 text-left group"
                    >
                      <p className="font-body text-[11px] uppercase tracking-widest text-on-surface-variant">
                        {article.series} · {article.readTime}
                      </p>
                      <p className="font-headline text-lg text-on-surface group-hover:text-primary transition-colors leading-snug mt-0.5">
                        {article.title}
                      </p>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
