import { ArrowRight, Bookmark, Check, Share2 } from 'lucide-react';
import { useState } from 'react';
import { JOURNAL_ARTICLES } from '../data/journal';
import type { BagCategory, JournalArticle } from '../types';
import { EditorialImage } from './EditorialImage';

interface JournalArticleViewProps {
  article: JournalArticle;
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
  onBackToJournal: () => void;
  onSelectArticle: (articleId: string) => void;
  onNavigateShop: (category?: BagCategory) => void;
  onNavigateFaq: () => void;
  onNavigateEnquiry: () => void;
}

export function JournalArticleView({
  article,
  isBookmarked,
  onToggleBookmark,
  onBackToJournal,
  onSelectArticle,
  onNavigateShop,
  onNavigateFaq,
  onNavigateEnquiry,
}: JournalArticleViewProps) {
  const [copied, setCopied] = useState(false);

  const previousArticle = JOURNAL_ARTICLES.find(
    (item) => item.id === article.previousArticleId
  );
  const nextArticle = JOURNAL_ARTICLES.find(
    (item) => item.id === article.nextArticleId
  );

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/journal/${article.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="py-14 lg:py-20 px-page-margin animate-fade-in">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
        >
          <a
            href="/journal"
            onClick={(e) => {
              e.preventDefault();
              onBackToJournal();
            }}
            className="hover:text-primary transition-colors"
          >
            The AURELIA Journal
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-primary">{article.series}</span>
        </nav>

        {/* Single H1 Display Headline */}
        <h1 className="font-headline text-display-md-mobile md:text-display-lg text-on-surface text-balance">
          {article.headlineDisplay}
        </h1>

        {/* Byline & Quiet Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-body-sm uppercase tracking-widest text-on-surface-variant">
            {article.author} · {article.readTime}
          </p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onToggleBookmark(article.id)}
              className={`inline-flex items-center gap-1.5 font-body text-label-sm uppercase tracking-widest transition-colors cursor-pointer ${
                isBookmarked
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <Bookmark
                className="w-3.5 h-3.5"
                fill={isBookmarked ? 'currentColor' : 'none'}
                strokeWidth={1.6}
              />
              <span>{isBookmarked ? 'Saved' : 'Save Essay'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 font-body text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-success" strokeWidth={1.8} />
                  <span className="text-success">Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Editorial Body Blocks (H2, H3, Figures, Quotes, Internal Anchor Links) */}
        {article.blocks.map((block, index) => {
          if (block.type === 'figure') {
            return (
              <figure key={index} className="my-4">
                <div
                  className={`${
                    block.aspect === 'landscape'
                      ? 'aspect-[16/10] w-full'
                      : 'aspect-[3/4] max-w-lg mx-auto w-full'
                  } overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low`}
                >
                  <EditorialImage
                    src={block.src}
                    fallbackSrc={block.fallbackSrc}
                    fallbackObjectPosition={block.fallbackObjectPosition}
                    alt={block.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-body text-body-sm text-on-surface-variant mt-2 italic text-center">
                  {block.caption}
                </figcaption>
              </figure>
            );
          }

          if (block.type === 'heading') {
            return (
              <h2
                key={index}
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface pt-4"
              >
                {block.text}
              </h2>
            );
          }

          if (block.type === 'subheading') {
            return (
              <h3
                key={index}
                className="font-headline text-headline-sm md:text-headline-md text-on-surface pt-1"
              >
                {block.text}
              </h3>
            );
          }

          if (block.type === 'quote') {
            return (
              <blockquote
                key={index}
                className="my-6 py-8 border-y border-outline-variant text-center px-4 md:px-10"
              >
                <p className="font-headline italic text-2xl md:text-3xl text-on-surface leading-snug text-balance">
                  &ldquo;{block.text}&rdquo;
                </p>
              </blockquote>
            );
          }

          return (
            <p
              key={index}
              className={`font-body leading-relaxed ${
                block.lead
                  ? 'text-body-lg text-on-surface'
                  : 'text-body-md text-on-surface-variant'
              }`}
            >
              {block.segments.map((segment, segIdx) => {
                if (segment.type === 'shop-link') {
                  return (
                    <a
                      key={segIdx}
                      href={
                        segment.category
                          ? `/shop?category=${encodeURIComponent(segment.category)}`
                          : '/shop'
                      }
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateShop(segment.category);
                      }}
                      className="text-primary underline hover:text-on-surface transition-colors"
                    >
                      {segment.value}
                    </a>
                  );
                }
                if (segment.type === 'article-link' && segment.articleId) {
                  return (
                    <a
                      key={segIdx}
                      href={`/journal/${segment.articleId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(segment.articleId!);
                      }}
                      className="text-primary underline hover:text-on-surface transition-colors"
                    >
                      {segment.value}
                    </a>
                  );
                }
                if (segment.type === 'faq-link') {
                  return (
                    <a
                      key={segIdx}
                      href="/faq"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateFaq();
                      }}
                      className="text-primary underline hover:text-on-surface transition-colors"
                    >
                      {segment.value}
                    </a>
                  );
                }
                return <span key={segIdx}>{segment.value}</span>;
              })}
            </p>
          );
        })}

        {/* Article Call to Action */}
        <div className="mt-6 p-7 bg-surface-container-low border border-outline-variant rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-headline text-headline-sm text-on-surface">
              Find Your Next Signature Silhouette
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Explore catalogue measurements, materials, and indicative INR pricing—or send a private enquiry.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={
                article.ctaCategory
                  ? `/shop?category=${encodeURIComponent(article.ctaCategory)}`
                  : '/shop'
              }
              onClick={(e) => {
                e.preventDefault();
                onNavigateShop(article.ctaCategory);
              }}
              className="px-5 py-2.5 bg-primary text-on-primary font-body text-label-sm uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              {article.ctaLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/enquiry"
              onClick={(e) => {
                e.preventDefault();
                onNavigateEnquiry();
              }}
              className="px-5 py-2.5 border border-outline-variant text-on-surface font-body text-label-sm uppercase tracking-widest rounded-sm hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
            >
              Enquire Now
            </a>
          </div>
        </div>

        {/* Related Journal Articles */}
        <div className="mt-8 pt-8 border-t border-outline-variant">
          <h2 className="font-body text-label-md uppercase tracking-widest text-primary mb-6">
            Continue Reading in The AURELIA Journal
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {previousArticle && (
              <a
                href={`/journal/${previousArticle.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectArticle(previousArticle.id);
                }}
                className="p-5 bg-surface-container-low border border-outline-variant rounded-sm hover:border-primary transition-colors text-left"
              >
                <span className="font-body text-label-sm uppercase tracking-widest text-primary block mb-1">
                  Previous Essay
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {previousArticle.title}
                </h3>
              </a>
            )}
            {nextArticle && (
              <a
                href={`/journal/${nextArticle.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectArticle(nextArticle.id);
                }}
                className="p-5 bg-surface-container-low border border-outline-variant rounded-sm hover:border-primary transition-colors text-left"
              >
                <span className="font-body text-label-sm uppercase tracking-widest text-primary block mb-1">
                  Next Essay
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {nextArticle.title}
                </h3>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
