import { ArrowRight, ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FAQ_ITEMS, FAQ_TOPICS } from '../data/faq';
import type { BagCategory, FaqItem, PageRoute } from '../types';

interface FaqViewProps {
  onNavigate: (
    route: PageRoute,
    options?: { category?: BagCategory; articleId?: string }
  ) => void;
}

export function FaqView({ onNavigate }: FaqViewProps) {
  const [selectedTopic, setSelectedTopic] = useState<FaqItem['topic'] | 'All'>('All');
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);

  const filteredItems = useMemo(() => {
    if (selectedTopic === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.topic === selectedTopic);
  }, [selectedTopic]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-14 lg:py-20 px-page-margin animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="font-body text-label-sm uppercase tracking-widest text-primary mb-2">
            Guidance &amp; Care
          </p>
          <h1 className="font-headline text-display-md-mobile md:text-display-lg text-on-surface text-balance">
            Frequently Asked Questions
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-4 leading-relaxed">
            Answers on choosing the right handbag silhouette, caring for suede and silk satin, styling from day to night, INR pricing, and submitting a private enquiry.
          </p>
        </div>

        {/* Topic Filter Controls */}
        <div
          className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-outline-variant"
          role="tablist"
          aria-label="Filter questions by topic"
        >
          {(['All', ...FAQ_TOPICS] as const).map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTopic(topic)}
                className={`px-3.5 py-2 font-body text-label-sm uppercase tracking-widest rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        {/* Accessible Accordion List */}
        <div className="divide-y divide-outline-variant border-y border-outline-variant">
          {filteredItems.map((item) => {
            const isOpen = openIds.includes(item.id);
            const panelId = `panel-${item.id}`;
            return (
              <article key={item.id} className="py-2">
                <h2 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-4 flex items-start justify-between gap-4 text-left group cursor-pointer"
                  >
                    <span className="flex flex-col gap-1">
                      <span className="font-body text-[12px] uppercase tracking-widest text-primary">
                        {item.topic}
                      </span>
                      <span className="font-headline text-xl md:text-2xl text-on-surface group-hover:text-primary transition-colors">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-on-surface-variant shrink-0 mt-2 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>
                </h2>

                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 flex flex-col gap-3"
                >
                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                    {item.answer}
                  </p>
                  {item.relatedLink && (
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(item.relatedLink!.route, {
                          category: item.relatedLink!.category,
                          articleId: item.relatedLink!.articleId,
                        })
                      }
                      className="self-start inline-flex items-center gap-1.5 font-body text-label-sm uppercase tracking-widest text-primary underline underline-offset-4 hover:text-on-surface transition-colors cursor-pointer"
                    >
                      {item.relatedLink.label}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Helpful Next Step CTA */}
        <div className="mt-14 p-8 bg-surface-container-low border border-outline-variant rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Still deciding on a silhouette?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mt-1">
              Share your styling needs or preferred finishes and submit a private handbag enquiry.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/enquiry"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('enquiry');
              }}
              className="px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors whitespace-nowrap"
            >
              Product Enquiry
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="px-6 py-3 border border-outline-variant text-on-surface font-body text-label-md uppercase tracking-widest rounded-sm hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
