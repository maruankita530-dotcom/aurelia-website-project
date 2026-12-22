import { useEffect } from 'react';
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  IMG_HERO_CAMPAIGN,
} from '../data/catalog';
import { FAQ_ITEMS } from '../data/faq';
import type { BagItem, JournalArticle, PageRoute } from '../types';

interface SeoManagerProps {
  route: PageRoute;
  activeBag?: BagItem | null;
  activeArticle?: JournalArticle | null;
}

function setMeta(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(data: Record<string, unknown> | Array<Record<string, unknown>>) {
  let script = document.querySelector<HTMLScriptElement>('#aurelia-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'aurelia-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function absoluteUrl(pathOrUrl: string, origin: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${origin}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

export function SeoManager({ route, activeBag, activeArticle }: SeoManagerProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname}`;

    let title = 'AURELIA Handbags – Romantic Editorial Handbag Catalogue';
    let description =
      "Explore AURELIA's romantic handbag catalogue featuring shoulder, crossbody, tote, hobo, structured, mini and evening bags. Enquire privately today.";
    let ogType = 'website';
    let ogImage = absoluteUrl(IMG_HERO_CAMPAIGN, origin);

    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: BRAND_NAME,
      url: `${origin}/`,
      slogan: BRAND_TAGLINE,
      description:
        "Romantic European-inspired women's handbag catalogue and editorial styling journal featuring shoulder, crossbody, mini, structured, hobo, tote and evening bags.",
    };

    const websiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: `${BRAND_NAME} Handbags`,
      url: `${origin}/`,
      description,
    };

    const schemas: Array<Record<string, unknown>> = [orgSchema];

    if (route === 'home') {
      title = 'AURELIA Handbags – Romantic Editorial Handbag Catalogue';
      description =
        'A Little Romance in Every Detail. Explore curated women’s handbags across seven timeless styles, styling essays, and private product enquiries.';
      schemas.push(websiteSchema);
    } else if (route === 'shop') {
      title = 'Handbag Catalogue – 7 Timeless Styles in INR | AURELIA';
      description =
        'Browse shoulder, crossbody, mini, structured, hobo, tote and evening handbags in Indian Rupees (₹). Filter silhouettes and send a private enquiry.';
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${origin}/shop` },
        ],
      });
    } else if (route === 'product' && activeBag) {
      title = activeBag.seoTitle;
      description = activeBag.seoDescription;
      ogType = 'product';
      ogImage = absoluteUrl(activeBag.fallbackImage ?? activeBag.image, origin);

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${origin}/shop` },
          {
            '@type': 'ListItem',
            position: 3,
            name: activeBag.name,
            item: canonicalUrl,
          },
        ],
      });

      // Strictly factual Product schema: no fabricated ratings, reviews, or stock claims
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: activeBag.name,
        description: activeBag.editorialNote,
        category: activeBag.category,
        material: activeBag.specs.material,
        image: ogImage,
        brand: {
          '@type': 'Brand',
          name: BRAND_NAME,
        },
        offers: {
          '@type': 'Offer',
          price: activeBag.priceInr,
          priceCurrency: 'INR',
          url: canonicalUrl,
        },
      });
    } else if (route === 'about') {
      title = 'About AURELIA – Brand Story & Romantic Design Philosophy';
      description =
        'Learn about AURELIA: A Little Romance in Every Detail. Our heritage-inspired palette, handbag silhouettes, materials, and catalogue-first approach.';
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${origin}/about` },
        ],
      });
    } else if (route === 'journal') {
      title = 'The AURELIA Journal – Handbag Styling & Buying Guides';
      description =
        'Read original editorial essays on choosing the perfect handbag, styling day-to-night outfits, and seven timeless handbag styles every woman should know.';
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'The AURELIA Journal',
            item: `${origin}/journal`,
          },
        ],
      });
    } else if (route === 'article' && activeArticle) {
      title = activeArticle.seoTitle;
      description = activeArticle.seoDescription;
      ogType = 'article';
      ogImage = absoluteUrl(
        activeArticle.coverFallbackImage ?? activeArticle.coverImage,
        origin
      );

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'The AURELIA Journal',
            item: `${origin}/journal`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: activeArticle.title,
            item: canonicalUrl,
          },
        ],
      });

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: activeArticle.title,
        description: activeArticle.seoDescription,
        image: ogImage,
        datePublished: activeArticle.datePublishedIso,
        author: {
          '@type': 'Organization',
          name: 'AURELIA Editorial Atelier',
        },
        publisher: {
          '@type': 'Organization',
          name: BRAND_NAME,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      });
    } else if (route === 'faq') {
      title = 'Frequently Asked Questions – Handbag Guide & Care | AURELIA';
      description =
        'Find answers on choosing the right handbag, seven classic styles, materials, suede and satin care, styling tips, INR pricing, and private enquiries.';
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${origin}/faq` },
        ],
      });
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    } else if (route === 'enquiry') {
      title = 'Product Enquiry – Reserve or Ask About Handbags | AURELIA';
      description =
        'Submit a private product enquiry for any AURELIA handbag. Request colourway details, sizing measurements, and indicative INR pricing confirmation.';
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Product Enquiry',
            item: `${origin}/enquiry`,
          },
        ],
      });
    } else if (route === 'contact') {
      title = 'Contact AURELIA – General Questions & Client Support';
      description =
        'Get in touch with AURELIA for general questions, styling guidance, or collaboration requests. Review our FAQ or send a direct handbag enquiry.';
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Contact',
            item: `${origin}/contact`,
          },
        ],
      });
    }

    document.title = title;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', 'index, follow');
    setCanonical(canonicalUrl);

    setMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', BRAND_NAME);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);

    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    setJsonLd(schemas);
  }, [route, activeBag, activeArticle]);

  return null;
}
