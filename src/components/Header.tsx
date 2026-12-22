import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import type { PageRoute } from '../types';

interface HeaderProps {
  activeRoute: PageRoute;
  enquiryCount: number;
  readingProgress?: number;
  onNavigate: (route: PageRoute) => void;
  onOpenSearch: () => void;
  onOpenEnquiryDrawer: () => void;
}

export function Header({
  activeRoute,
  enquiryCount,
  readingProgress = 0,
  onNavigate,
  onOpenSearch,
  onOpenEnquiryDrawer,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isJournalActive = activeRoute === 'journal' || activeRoute === 'article';
  const isShopActive = activeRoute === 'shop' || activeRoute === 'product';

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  const navLinkClass = (active: boolean) =>
    `font-body text-label-md uppercase tracking-widest whitespace-nowrap shrink-0 transition-colors ${
      active
        ? 'text-primary border-b border-primary pb-0.5'
        : 'text-on-surface hover:text-primary'
    }`;

  return (
    <>
      {/* Announcement Strip */}
      <div className="bg-primary text-on-primary px-page-margin py-2 text-center">
        <p className="font-body text-label-sm uppercase tracking-widest">
          Boutique Handbag Catalogue &amp; Private Enquiries — A Little Romance in Every Detail
        </p>
      </div>

      {/* Header & Navigation */}
      <header className="bg-surface/95 backdrop-blur-sm border-b border-outline-variant sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-on-surface hover:text-primary transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" strokeWidth={1.6} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.6} />
            )}
          </button>

          <nav aria-label="Primary Left" className="hidden lg:flex items-center gap-8">
            <a
              href="/"
              onClick={(e) => handleLink(e, 'home')}
              className={navLinkClass(activeRoute === 'home')}
            >
              Home
            </a>
            <a
              href="/shop"
              onClick={(e) => handleLink(e, 'shop')}
              className={navLinkClass(isShopActive)}
            >
              Shop
            </a>
            <a
              href="/about"
              onClick={(e) => handleLink(e, 'about')}
              className={navLinkClass(activeRoute === 'about')}
            >
              About
            </a>
          </nav>

          <a
            href="/"
            onClick={(e) => handleLink(e, 'home')}
            className="font-wordmark text-wordmark-lg-mobile md:text-wordmark-lg text-primary leading-none shrink-0 whitespace-nowrap hover:opacity-85 transition-opacity"
            aria-label="AURELIA Home"
          >
            Aurelia
          </a>

          <div className="flex items-center gap-6 lg:gap-8">
            <nav aria-label="Primary Right" className="hidden lg:flex items-center gap-8">
              <a
                href="/journal"
                onClick={(e) => handleLink(e, 'journal')}
                className={navLinkClass(isJournalActive)}
              >
                Journal
              </a>
              <a
                href="/faq"
                onClick={(e) => handleLink(e, 'faq')}
                className={navLinkClass(activeRoute === 'faq')}
              >
                FAQ
              </a>
              <a
                href="/contact"
                onClick={(e) => handleLink(e, 'contact')}
                className={navLinkClass(
                  activeRoute === 'contact' || activeRoute === 'enquiry'
                )}
              >
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search handbags and journal articles"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={onOpenEnquiryDrawer}
                aria-label={`Product Enquiry bag (${enquiryCount} items)`}
                className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" strokeWidth={1.6} />
                {enquiryCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-on-primary text-[10px] font-medium flex items-center justify-center tabular-nums leading-none">
                    {enquiryCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Reading Progress Hairline on Article Views */}
        {activeRoute === 'article' && (
          <div className="h-[2px] w-full bg-outline-variant/40 overflow-hidden">
            <div
              className="h-full bg-primary transition-[width] duration-150 ease-out"
              style={{ width: `${Math.min(100, Math.max(0, readingProgress))}%` }}
            />
          </div>
        )}

        {/* Mobile Navigation */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-outline-variant bg-surface px-page-margin py-6 flex flex-col gap-4 animate-fade-in"
          >
            <a
              href="/"
              onClick={(e) => handleLink(e, 'home')}
              className={`font-body text-label-lg uppercase tracking-widest py-1 ${
                activeRoute === 'home' ? 'text-primary' : 'text-on-surface'
              }`}
            >
              Home
            </a>
            <a
              href="/shop"
              onClick={(e) => handleLink(e, 'shop')}
              className={`font-body text-label-lg uppercase tracking-widest py-1 ${
                isShopActive ? 'text-primary' : 'text-on-surface'
              }`}
            >
              Shop Handbags
            </a>
            <a
              href="/about"
              onClick={(e) => handleLink(e, 'about')}
              className={`font-body text-label-lg uppercase tracking-widest py-1 ${
                activeRoute === 'about' ? 'text-primary' : 'text-on-surface'
              }`}
            >
              About AURELIA
            </a>
            <a
              href="/journal"
              onClick={(e) => handleLink(e, 'journal')}
              className={`font-body text-label-lg uppercase tracking-widest py-1 ${
                isJournalActive ? 'text-primary' : 'text-on-surface'
              }`}
            >
              The AURELIA Journal
            </a>
            <a
              href="/faq"
              onClick={(e) => handleLink(e, 'faq')}
              className={`font-body text-label-lg uppercase tracking-widest py-1 ${
                activeRoute === 'faq' ? 'text-primary' : 'text-on-surface'
              }`}
            >
              Frequently Asked Questions
            </a>
            <a
              href="/enquiry"
              onClick={(e) => handleLink(e, 'enquiry')}
              className={`font-body text-label-lg uppercase tracking-widest py-1 ${
                activeRoute === 'enquiry' ? 'text-primary' : 'text-on-surface'
              }`}
            >
              Product Enquiry
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, 'contact')}
              className={`font-body text-label-lg uppercase tracking-widest py-1 ${
                activeRoute === 'contact' ? 'text-primary' : 'text-on-surface'
              }`}
            >
              Contact
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
