export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'about'
  | 'journal'
  | 'article'
  | 'faq'
  | 'enquiry'
  | 'contact';

export type BagCategory =
  | 'Shoulder Bags'
  | 'Crossbody Bags'
  | 'Mini Bags'
  | 'Structured Bags'
  | 'Hobo Bags'
  | 'Tote Bags'
  | 'Evening Bags';

export type CollectionId =
  | 'daytime-ease'
  | 'evening-poise'
  | 'atelier-classics';

export interface BagColorway {
  name: string;
  hex: string;
}

export interface BagItem {
  id: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  category: BagCategory;
  collection: CollectionId;
  priceInr: number;
  image: string;
  fallbackImage?: string;
  alt: string;
  imageObjectPosition?: string;
  shortDescription: string;
  editorialNote: string;
  stylingNote: string;
  colorways: BagColorway[];
  specs: {
    material: string;
    lining: string;
    hardware: string;
    dimensions: string;
    strapDrop: string;
    capacity: string;
    care: string;
  };
}

export interface CollectionItem {
  id: CollectionId;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  fallbackImage?: string;
  alt: string;
  categories: BagCategory[];
}

export interface JournalInlineSegment {
  type: 'text' | 'shop-link' | 'article-link' | 'faq-link';
  value: string;
  category?: BagCategory;
  articleId?: string;
}

export type JournalBlock =
  | { type: 'paragraph'; segments: JournalInlineSegment[]; lead?: boolean }
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | {
      type: 'figure';
      src: string;
      fallbackSrc?: string;
      fallbackObjectPosition?: string;
      alt: string;
      caption: string;
      aspect?: 'portrait' | 'landscape';
    }
  | { type: 'quote'; text: string };

export interface JournalArticle {
  id: string;
  seoTitle: string;
  seoDescription: string;
  series: 'Styling Notes' | 'Care & Craft' | "Collector's Guide";
  title: string;
  headlineDisplay: string;
  excerpt: string;
  author: string;
  readTime: string;
  publishedDate: string;
  datePublishedIso: string;
  coverImage: string;
  coverFallbackImage?: string;
  coverFallbackPosition?: string;
  coverAlt: string;
  blocks: JournalBlock[];
  previousArticleId: string;
  nextArticleId: string;
  ctaLabel: string;
  ctaCategory?: BagCategory;
}

export interface FaqItem {
  id: string;
  topic:
    | 'Choosing the Right Handbag'
    | 'Handbag Styles'
    | 'Materials & Craft'
    | 'Handbag Care'
    | 'Styling Handbags'
    | 'Product Enquiries'
    | 'Pricing & Ordering';
  question: string;
  answer: string;
  relatedLink?: {
    label: string;
    route: PageRoute;
    category?: BagCategory;
    articleId?: string;
  };
}

export interface EnquiryItem {
  bagId: string;
  colorway: string;
  quantity: number;
}

export interface SubmittedEnquiry {
  id: string;
  createdAt: string;
  kind: 'Product Enquiry' | 'General Contact';
  fullName: string;
  email: string;
  phone?: string;
  enquiryType: string;
  notes: string;
  items: Array<{
    name: string;
    colorway: string;
    quantity: number;
    priceInr: number;
  }>;
}
