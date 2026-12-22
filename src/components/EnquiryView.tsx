import { ArrowRight, Check, Info } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { BAGS, formatPriceInr } from '../data/catalog';
import type { EnquiryItem, SubmittedEnquiry } from '../types';

interface EnquiryViewProps {
  enquiryItems: EnquiryItem[];
  preselectedBagId?: string | null;
  submittedEnquiries: SubmittedEnquiry[];
  onSubmitEnquiry: (enquiry: SubmittedEnquiry) => void;
  onOpenEnquiryDrawer: () => void;
  onNavigateShop: () => void;
  onNavigateFaq: () => void;
}

export function EnquiryView({
  enquiryItems,
  preselectedBagId,
  submittedEnquiries,
  onSubmitEnquiry,
  onOpenEnquiryDrawer,
  onNavigateShop,
  onNavigateFaq,
}: EnquiryViewProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedBagId, setSelectedBagId] = useState(
    preselectedBagId ?? BAGS[0].id
  );
  const [enquiryType, setEnquiryType] = useState('Availability & Colourway Details');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedEnquiry | null>(null);

  const enrichedBagItems = enquiryItems
    .map((entry) => {
      const bag = BAGS.find((b) => b.id === entry.bagId);
      if (!bag) return null;
      return {
        name: bag.name,
        colorway: entry.colorway,
        quantity: entry.quantity,
        priceInr: bag.priceInr,
      };
    })
    .filter(
      (
        item
      ): item is {
        name: string;
        colorway: string;
        quantity: number;
        priceInr: number;
      } => item !== null
    );

  const directBag = BAGS.find((b) => b.id === selectedBagId) ?? BAGS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (notes.trim().length < 8) {
      setError('Please include a brief note describing your handbag enquiry.');
      return;
    }
    setError(null);

    const itemsToAttach =
      enrichedBagItems.length > 0
        ? enrichedBagItems
        : [
            {
              name: directBag.name,
              colorway: directBag.colorways[0]?.name ?? 'Signature',
              quantity: 1,
              priceInr: directBag.priceInr,
            },
          ];

    const submission: SubmittedEnquiry = {
      id: `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      kind: 'Product Enquiry',
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      enquiryType,
      notes: notes.trim(),
      items: itemsToAttach,
    };

    onSubmitEnquiry(submission);
    setLastSubmitted(submission);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  const productSubmissions = submittedEnquiries.filter(
    (entry) => entry.kind === 'Product Enquiry'
  );

  return (
    <section className="py-14 lg:py-20 px-page-margin animate-fade-in">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="font-body text-label-sm uppercase tracking-widest text-primary mb-2">
            Catalogue Request
          </p>
          <h1 className="font-headline text-display-md-mobile md:text-display-lg text-on-surface text-balance">
            Product Enquiry
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-4 leading-relaxed">
            AURELIA is a catalogue and private enquiry destination—no checkout or online payment is required. Select the handbag silhouettes you wish to ask about below.
          </p>
        </div>

        {/* Honest Form Backend Notice */}
        <div className="mb-10 p-4 bg-surface-container-low border border-outline-variant rounded-sm flex items-start gap-3">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" strokeWidth={1.7} />
          <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
            <strong className="text-on-surface font-medium">Local Submission Demo:</strong>{' '}
            This static catalogue validates and saves enquiries locally in your browser. To receive live emails after deployment, connect this form endpoint to an external service such as Formspree, EmailJS, Web3Forms, or Resend.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            {lastSubmitted ? (
              <div className="p-8 bg-surface-container-low border border-outline-variant rounded-sm flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 text-success font-body text-label-sm uppercase tracking-widest">
                  <Check className="w-4 h-4" strokeWidth={2} />
                  <span>Enquiry Saved Locally · Ref {lastSubmitted.id}</span>
                </div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Thank you, {lastSubmitted.fullName}.
                </h2>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  Your product enquiry regarding <span className="text-on-surface">{lastSubmitted.enquiryType}</span> has been validated and recorded in your browser history.
                </p>
                <div className="pt-4 border-t border-outline-variant">
                  <h3 className="font-body text-label-sm uppercase tracking-widest text-primary mb-2">
                    Handbags Included
                  </h3>
                  <ul className="space-y-1.5 font-body text-body-sm text-on-surface">
                    {lastSubmitted.items.map((item, idx) => (
                      <li key={idx} className="flex justify-between gap-4">
                        <span>
                          {item.quantity} × {item.name} ({item.colorway})
                        </span>
                        <span className="tabular-nums shrink-0">
                          {formatPriceInr(item.priceInr * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setLastSubmitted(null)}
                    className="px-5 py-2.5 bg-primary text-on-primary font-body text-label-sm uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors cursor-pointer"
                  >
                    New Enquiry
                  </button>
                  <button
                    type="button"
                    onClick={onNavigateShop}
                    className="px-5 py-2.5 border border-outline-variant text-on-surface font-body text-label-sm uppercase tracking-widest rounded-sm hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 md:p-8 bg-surface-container-low/60 border border-outline-variant rounded-sm flex flex-col gap-5"
              >
                {enrichedBagItems.length > 0 ? (
                  <div className="p-4 bg-surface border border-outline-variant rounded-sm flex items-start justify-between gap-4">
                    <div>
                      <p className="font-body text-label-sm uppercase tracking-widest text-primary mb-1">
                        Attached from Enquiry Bag
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {enrichedBagItems
                          .map((i) => `${i.quantity} × ${i.name} (${i.colorway})`)
                          .join(' · ')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenEnquiryDrawer}
                      className="font-body text-label-sm uppercase tracking-widest text-primary underline shrink-0 cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="enquiry-bag-select"
                      className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
                    >
                      Handbag of Interest
                    </label>
                    <select
                      id="enquiry-bag-select"
                      value={selectedBagId}
                      onChange={(e) => setSelectedBagId(e.target.value)}
                      className="h-11 px-3.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none cursor-pointer"
                    >
                      {BAGS.map((bag) => (
                        <option key={bag.id} value={bag.id}>
                          {bag.name} — {bag.category} ({formatPriceInr(bag.priceInr)})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="prod-enquiry-name"
                      className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
                    >
                      Full Name *
                    </label>
                    <input
                      id="prod-enquiry-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ananya Deshmukh"
                      className="h-11 px-3.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="prod-enquiry-email"
                      className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
                    >
                      Email Address *
                    </label>
                    <input
                      id="prod-enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="h-11 px-3.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="prod-enquiry-phone"
                      className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
                    >
                      Phone (Optional)
                    </label>
                    <input
                      id="prod-enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91"
                      className="h-11 px-3.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="prod-enquiry-type"
                      className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
                    >
                      Enquiry Topic
                    </label>
                    <select
                      id="prod-enquiry-type"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="h-11 px-3.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none cursor-pointer"
                    >
                      <option>Availability &amp; Colourway Details</option>
                      <option>Sizing &amp; Strap Drop Question</option>
                      <option>Material &amp; Care Guidance</option>
                      <option>Indicative Pricing &amp; Ordering</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="prod-enquiry-notes"
                    className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
                  >
                    Message &amp; Preferred Details *
                  </label>
                  <textarea
                    id="prod-enquiry-notes"
                    rows={4}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your preferred colourway, occasion, or questions about this handbag…"
                    className="p-3.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none resize-y"
                  />
                </div>

                {error && (
                  <p className="font-body text-body-sm text-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="self-start px-8 py-3.5 bg-primary text-on-primary font-body text-label-md uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors cursor-pointer"
                >
                  Submit Product Enquiry
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-8">
            <div className="pb-6 border-b border-outline-variant">
              <h2 className="font-headline text-headline-md text-on-surface mb-3">
                How Enquiries Work
              </h2>
              <ol className="space-y-3 font-body text-body-sm text-on-surface-variant leading-relaxed">
                <li>
                  <span className="text-primary font-medium">01. Select pieces</span> — Browse all seven handbag categories and choose your preferred finishes.
                </li>
                <li>
                  <span className="text-primary font-medium">02. Send details</span> — Submit your enquiry with notes on occasion, sizing, or delivery city.
                </li>
                <li>
                  <span className="text-primary font-medium">03. Personal confirmation</span> — Availability, final INR pricing, and next steps are confirmed offline with no automated checkout.
                </li>
              </ol>
            </div>

            <div>
              <h2 className="font-body text-label-md uppercase tracking-widest text-primary mb-2">
                Helpful Resources
              </h2>
              <div className="flex flex-col gap-2">
                <a
                  href="/faq"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateFaq();
                  }}
                  className="inline-flex items-center gap-1.5 font-body text-body-sm text-on-surface hover:text-primary underline underline-offset-4"
                >
                  Read Frequently Asked Questions
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateShop();
                  }}
                  className="inline-flex items-center gap-1.5 font-body text-body-sm text-on-surface hover:text-primary underline underline-offset-4"
                >
                  Browse Full Handbag Catalogue
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {productSubmissions.length > 0 && (
              <div className="pt-6 border-t border-outline-variant">
                <h2 className="font-body text-label-md uppercase tracking-widest text-primary mb-3">
                  Saved Enquiry History
                </h2>
                <div className="divide-y divide-outline-variant border-y border-outline-variant">
                  {productSubmissions.map((item) => (
                    <div key={item.id} className="py-3">
                      <p className="font-headline text-lg text-on-surface">
                        {item.id} · {item.enquiryType}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {item.createdAt} · {item.items.reduce((s, i) => s + i.quantity, 0)} piece(s)
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
