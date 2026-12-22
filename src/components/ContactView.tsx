import { ArrowRight, Check, Info } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { SubmittedEnquiry } from '../types';

interface ContactViewProps {
  submittedEnquiries: SubmittedEnquiry[];
  onSubmitEnquiry: (enquiry: SubmittedEnquiry) => void;
  onNavigateEnquiry: () => void;
  onNavigateFaq: () => void;
}

export function ContactView({
  submittedEnquiries,
  onSubmitEnquiry,
  onNavigateEnquiry,
  onNavigateFaq,
}: ContactViewProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedEnquiry | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please share a brief message before submitting.');
      return;
    }
    setError(null);

    const submission: SubmittedEnquiry = {
      id: `CON-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      kind: 'General Contact',
      fullName: fullName.trim(),
      email: email.trim(),
      enquiryType: subject,
      notes: message.trim(),
      items: [],
    };
    onSubmitEnquiry(submission);
    setLastSubmitted(submission);
    setFullName('');
    setEmail('');
    setMessage('');
  };

  const contactHistory = submittedEnquiries.filter(
    (entry) => entry.kind === 'General Contact'
  );

  return (
    <section className="py-14 lg:py-20 px-page-margin animate-fade-in">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="font-body text-label-sm uppercase tracking-widest text-primary mb-2">
            Write to AURELIA
          </p>
          <h1 className="font-headline text-display-md-mobile md:text-display-lg text-on-surface text-balance">
            Contact Us
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-4 leading-relaxed">
            Reach out with general questions, editorial requests, or handbag styling guidance. For specific handbag availability or finishes, visit our Product Enquiry page.
          </p>
        </div>

        <div className="mb-10 p-4 bg-surface-container-low border border-outline-variant rounded-sm flex items-start gap-3">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" strokeWidth={1.7} />
          <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
            <strong className="text-on-surface font-medium">Integration Note:</strong>{' '}
            Submissions are validated and stored locally in your browser for demonstration. To receive live emails after deployment on Vercel, connect this form to Formspree, EmailJS, Web3Forms, or a serverless mail API (such as Resend).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            {lastSubmitted ? (
              <div className="p-8 bg-surface-container-low border border-outline-variant rounded-sm flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 text-success font-body text-label-sm uppercase tracking-widest">
                  <Check className="w-4 h-4" strokeWidth={2} />
                  <span>Message Saved Locally · Ref {lastSubmitted.id}</span>
                </div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Thank you for writing, {lastSubmitted.fullName}.
                </h2>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  Your message regarding <span className="text-on-surface">{lastSubmitted.enquiryType}</span> has been validated and recorded in your browser history.
                </p>
                <button
                  type="button"
                  onClick={() => setLastSubmitted(null)}
                  className="self-start mt-2 px-5 py-2.5 bg-primary text-on-primary font-body text-label-sm uppercase tracking-widest rounded-sm hover:bg-on-surface transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5 bg-surface-container-low/60 border border-outline-variant rounded-sm p-6 md:p-8"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Meera Kulkarni"
                      className="h-11 px-3.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="h-11 px-3.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-subject"
                    className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
                  >
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="h-11 px-3.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none cursor-pointer"
                  >
                    <option>General Question</option>
                    <option>Styling Guidance</option>
                    <option>Handbag Care Question</option>
                    <option>Editorial or Collaboration</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="font-body text-label-sm uppercase tracking-widest text-on-surface-variant"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question or message…"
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
                  Send Message
                </button>
              </form>
            )}

            {contactHistory.length > 0 && (
              <div className="mt-10 pt-8 border-t border-outline-variant">
                <h2 className="font-body text-label-md uppercase tracking-widest text-primary mb-4">
                  Recent Saved Messages
                </h2>
                <div className="divide-y divide-outline-variant border-y border-outline-variant">
                  {contactHistory.map((item) => (
                    <div key={item.id} className="py-3 flex justify-between gap-4">
                      <div>
                        <p className="font-headline text-lg text-on-surface">
                          {item.enquiryType} · {item.id}
                        </p>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {item.createdAt}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 bg-surface-container-low border border-outline-variant rounded-sm flex flex-col gap-3">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Enquiring About a Specific Handbag?
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                Use our dedicated Product Enquiry page to attach specific silhouettes, finishes, and sizing notes.
              </p>
              <a
                href="/enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateEnquiry();
                }}
                className="self-start inline-flex items-center gap-1.5 font-body text-label-sm uppercase tracking-widest text-primary underline underline-offset-4 hover:text-on-surface"
              >
                Open Product Enquiry
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-6 border border-outline-variant rounded-sm flex flex-col gap-3">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Quick Answers
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                Explore guidance on handbag styles, suede and silk satin care, INR pricing, and how private enquiries work.
              </p>
              <a
                href="/faq"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateFaq();
                }}
                className="self-start inline-flex items-center gap-1.5 font-body text-label-sm uppercase tracking-widest text-primary underline underline-offset-4 hover:text-on-surface"
              >
                Visit the FAQ Page
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
