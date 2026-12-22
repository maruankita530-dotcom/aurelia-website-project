import type { MouseEvent } from 'react';
import { BRAND_TAGLINE } from '../data/catalog';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-surface-container-low text-on-surface border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-12 text-center flex flex-col items-center gap-3">
        <a
          href="/"
          onClick={(e) => handleLink(e, 'home')}
          className="font-wordmark text-wordmark-lg text-primary leading-none hover:opacity-85 transition-opacity"
        >
          Aurelia
        </a>
        <p className="font-headline italic text-lg text-on-surface-variant">
          {BRAND_TAGLINE}
        </p>
        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-body text-body-sm text-on-surface-variant pt-1"
        >
          <a
            href="/shop"
            onClick={(e) => handleLink(e, 'shop')}
            className="underline hover:text-primary transition-colors"
          >
            Handbag Catalogue
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="/about"
            onClick={(e) => handleLink(e, 'about')}
            className="underline hover:text-primary transition-colors"
          >
            About AURELIA
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="/journal"
            onClick={(e) => handleLink(e, 'journal')}
            className="underline hover:text-primary transition-colors"
          >
            The AURELIA Journal
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="/faq"
            onClick={(e) => handleLink(e, 'faq')}
            className="underline hover:text-primary transition-colors"
          >
            Handbag FAQ
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="/enquiry"
            onClick={(e) => handleLink(e, 'enquiry')}
            className="underline hover:text-primary transition-colors"
          >
            Product Enquiry
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="/contact"
            onClick={(e) => handleLink(e, 'contact')}
            className="underline hover:text-primary transition-colors"
          >
            Contact
          </a>
        </nav>
        <p className="font-body text-body-sm text-on-surface-variant pt-2">
          © 2026 AURELIA Handbags · Boutique Catalogue &amp; Private Enquiries
        </p>
      </div>
    </footer>
  );
}
