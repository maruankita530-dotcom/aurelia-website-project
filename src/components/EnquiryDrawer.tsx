import { ArrowRight, Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { BAGS, formatPriceInr } from '../data/catalog';
import type { EnquiryItem } from '../types';
import { EditorialImage } from './EditorialImage';

interface EnquiryDrawerProps {
  isOpen: boolean;
  items: EnquiryItem[];
  onClose: () => void;
  onUpdateQuantity: (bagId: string, colorway: string, delta: number) => void;
  onRemoveItem: (bagId: string, colorway: string) => void;
  onProceedToEnquiry: () => void;
  onBrowseShop: () => void;
}

export function EnquiryDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToEnquiry,
  onBrowseShop,
}: EnquiryDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const enriched = items
    .map((entry) => {
      const bag = BAGS.find((b) => b.id === entry.bagId);
      if (!bag) return null;
      return { ...entry, bag };
    })
    .filter((entry): entry is EnquiryItem & { bag: (typeof BAGS)[number] } => entry !== null);

  const indicativeTotal = enriched.reduce(
    (sum, entry) => sum + entry.bag.priceInr * entry.quantity,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/35 backdrop-blur-[2px] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Private Enquiry Selection"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-surface h-full border-l border-outline-variant flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between">
          <div>
            <p className="font-body text-label-sm uppercase tracking-widest text-primary">
              Catalogue Selection
            </p>
            <h2 className="font-headline text-headline-md text-on-surface">
              Enquiry Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry drawer"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {enriched.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
              <p className="font-headline text-headline-sm text-on-surface">
                Your enquiry selection is currently empty.
              </p>
              <p className="font-body text-body-sm text-on-surface-variant max-w-xs">
                Save handbags from the catalogue to ask about finishes, sizing, or indicative INR pricing in one enquiry.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseShop();
                }}
                className="mt-2 px-6 py-3 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors cursor-pointer"
              >
                Explore Handbags
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-outline-variant">
              {enriched.map(({ bag, colorway, quantity }) => (
                <li key={`${bag.id}-${colorway}`} className="py-5 first:pt-0 flex gap-4">
                  <div className="w-20 h-24 shrink-0 overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
                    <EditorialImage
                      src={bag.image}
                      fallbackSrc={bag.fallbackImage}
                      objectPosition={bag.imageObjectPosition}
                      alt={bag.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-headline text-lg text-on-surface leading-snug">
                          {bag.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(bag.id, colorway)}
                          aria-label={`Remove ${bag.name}`}
                          className="text-on-surface-variant hover:text-error transition-colors p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                        </button>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {colorway} · {bag.category}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-outline-variant rounded-sm">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(bag.id, colorway, -1)}
                          aria-label={`Decrease quantity of ${bag.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-body text-body-sm tabular-nums text-on-surface">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(bag.id, colorway, 1)}
                          aria-label={`Increase quantity of ${bag.name}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="font-body text-body-md text-on-surface tabular-nums font-medium">
                        {formatPriceInr(bag.priceInr * quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {enriched.length > 0 && (
          <div className="px-6 py-6 bg-surface-container-low border-t border-outline-variant flex flex-col gap-4">
            <div className="flex items-baseline justify-between">
              <span className="font-body text-label-md uppercase tracking-widest text-on-surface-variant">
                Indicative Total
              </span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {formatPriceInr(indicativeTotal)}
              </span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              This is a catalogue enquiry selection—no online checkout or payment occurs on this site.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onProceedToEnquiry();
              }}
              className="w-full py-3.5 px-6 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Proceed to Product Enquiry
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
