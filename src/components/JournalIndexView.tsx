import { ArrowRight, Bookmark } from 'lucide-react';
import { useMemo, useState } from 'react';
import { JOURNAL_ARTICLES } from '../data/journal';
import type { JournalArticle } from '../types';
import { EditorialImage } from './EditorialImage';

interface JournalIndexViewProps {
  bookmarkedIds: string[];
  onToggleBookmark: (articleId: string) => void;
  onSelectArticle: (articleId: string) => void;
}

type SeriesFilter =
  | 'All'
  | 'Styling Notes'
  | "Collector's Guide"
  | 'Care & Craft'
  | 'Saved';

const FILTERS: SeriesFilter[] = [
  'All',
  'Styling Notes',
  "Collector's Guide",
  'Care & Craft',
  'Saved',
];

export function JournalIndexView({
  bookmarkedIds,
  onToggleBookmark,
  onSelectArticle,
}: JournalIndexViewProps) {
  const [filter, setFilter] = useState<SeriesFilter>('All');

  const filteredArticles = useMemo<JournalArticle[]>(() => {
    if (filter === 'All') return JOURNAL_ARTICLES;
    if (filter === 'Saved') {
      return JOURNAL_ARTICLES.filter((a) => bookmarkedIds.includes(a.id));
    }
    return JOURNAL_ARTICLES.filter((a) => a.series === filter);
  }, [filter, bookmarkedIds]);

  const leadArticle = filteredArticles[0];
  const secondaryArticles = filteredArticles.slice(1);

  return (
    <section className="py-14 lg:py-20 px-page-margin animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="font-body text-label-sm uppercase tracking-widest text-primary mb-2">
            Editorial Guides &amp; Styling Notes
          </p>
          <h1 className="font-headline text-display-md-mobile md:text-display-lg text-on-surface text-balance">
            The AURELIA Journal
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-4 leading-relaxed">
            Original guides on choosing the perfect handbag, styling silhouettes from day to night, and caring for timeless shapes.
          </p>
        </div>

        {/* Series Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 pb-6 mb-10 border-b border-outline-variant"
          role="tablist"
          aria-label="Filter journal essays"
        >
          {FILTERS.map((item) => {
            const active = filter === item;
            const label =
              item === 'Saved' && bookmarkedIds.length > 0
                ? `Saved (${bookmarkedIds.length})`
                : item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`px-4 py-2 font-body text-label-sm uppercase tracking-widest rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        {filteredArticles.length === 0 ? (
          <div className="py-20 text-center bg-surface-container-low border border-outline-variant rounded-sm px-6">
            <h2 className="font-headline text-headline-md text-on-surface mb-2">
              No saved essays yet.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              Bookmark any article in The AURELIA Journal to keep it in your reading list.
            </p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors cursor-pointer"
            >
              View All Essays
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-14">
            {leadArticle && (
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <a
                  href={`/journal/${leadArticle.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectArticle(leadArticle.id);
                  }}
                  className="lg:col-span-6 aspect-[4/3] lg:aspect-[3/4] max-h-[540px] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low block group"
                >
                  <EditorialImage
                    src={leadArticle.coverImage}
                    fallbackSrc={leadArticle.coverFallbackImage}
                    fallbackObjectPosition={leadArticle.coverFallbackPosition}
                    alt={leadArticle.coverAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </a>
                <div className="lg:col-span-6 flex flex-col gap-5">
                  <p className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant">
                    <span className="text-primary">{leadArticle.series}</span> ·{' '}
                    {leadArticle.publishedDate} · {leadArticle.readTime}
                  </p>
                  <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
                    <a
                      href={`/journal/${leadArticle.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(leadArticle.id);
                      }}
                      className="text-left hover:text-primary transition-colors"
                    >
                      {leadArticle.title}
                    </a>
                  </h2>
                  <p className="font-body text-body-lg text-on-surface-variant leading-relaxed max-w-xl">
                    {leadArticle.excerpt}
                  </p>
                  <div className="flex items-center gap-6 pt-2">
                    <a
                      href={`/journal/${leadArticle.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(leadArticle.id);
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors"
                    >
                      Read Full Essay
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(leadArticle.id)}
                      className="inline-flex items-center gap-1.5 font-body text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      <Bookmark
                        className="w-4 h-4"
                        fill={
                          bookmarkedIds.includes(leadArticle.id)
                            ? 'currentColor'
                            : 'none'
                        }
                        strokeWidth={1.6}
                      />
                      <span>
                        {bookmarkedIds.includes(leadArticle.id) ? 'Saved' : 'Save'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            )}

            {secondaryArticles.length > 0 && (
              <div className="pt-12 border-t border-outline-variant grid grid-cols-1 md:grid-cols-2 gap-10">
                {secondaryArticles.map((article) => {
                  const saved = bookmarkedIds.includes(article.id);
                  return (
                    <article key={article.id} className="flex flex-col gap-4 group">
                      <a
                        href={`/journal/${article.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(article.id);
                        }}
                        className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low block"
                      >
                        <EditorialImage
                          src={article.coverImage}
                          fallbackSrc={article.coverFallbackImage}
                          fallbackObjectPosition={article.coverFallbackPosition}
                          alt={article.coverAlt}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </a>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant">
                          <span className="text-primary">{article.series}</span> ·{' '}
                          {article.readTime}
                        </p>
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(article.id)}
                          aria-label={saved ? `Unsave ${article.title}` : `Save ${article.title}`}
                          className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                        >
                          <Bookmark
                            className="w-4 h-4"
                            fill={saved ? 'currentColor' : 'none'}
                            strokeWidth={1.6}
                          />
                        </button>
                      </div>
                      <h3 className="font-headline text-headline-md text-on-surface">
                        <a
                          href={`/journal/${article.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectArticle(article.id);
                          }}
                          className="text-left hover:text-primary transition-colors"
                        >
                          {article.title}
                        </a>
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                        {article.excerpt}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
