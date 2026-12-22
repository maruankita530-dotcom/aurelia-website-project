import type { FaqItem } from '../types';

export const FAQ_TOPICS: FaqItem['topic'][] = [
  'Choosing the Right Handbag',
  'Handbag Styles',
  'Materials & Craft',
  'Handbag Care',
  'Styling Handbags',
  'Product Enquiries',
  'Pricing & Ordering',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-choose-first',
    topic: 'Choosing the Right Handbag',
    question: 'How do I choose the right handbag for everyday use?',
    answer:
      'Start by listing the items you carry daily—such as a phone, wallet, sunglasses, diary, or laptop—and choose a silhouette with comfortable strap drop and balanced empty weight. Soft neutrals like warm cream, antique ivory, dusty rose, chocolate brown, and burgundy pair effortlessly across most outfits.',
    relatedLink: {
      label: 'Read: The Art of Choosing the Perfect Handbag',
      route: 'article',
      articleId: 'choosing-the-perfect-handbag',
    },
  },
  {
    id: 'faq-choose-size',
    topic: 'Choosing the Right Handbag',
    question: 'Which handbag size works best for college or office days?',
    answer:
      'A structured tote bag measuring roughly 36–40 cm wide comfortably carries a 14-inch laptop, hardcover book, water bottle, and small pouch while holding its upright shape. Check the interior dimensions listed on each product detail page before sending an enquiry.',
    relatedLink: {
      label: 'Explore Tote Bags',
      route: 'shop',
      category: 'Tote Bags',
    },
  },
  {
    id: 'faq-styles-overview',
    topic: 'Handbag Styles',
    question: 'What handbag styles are included in the AURELIA catalogue?',
    answer:
      'The AURELIA collection focuses exclusively on seven timeless handbag silhouettes: Shoulder Bags, Crossbody Bags, Mini Bags, Structured Bags, Hobo Bags, Tote Bags, and Evening Bags. Every category is curated to balance feminine proportion with practical daily comfort.',
    relatedLink: {
      label: 'Read: 7 Timeless Styles Every Woman Should Know',
      route: 'article',
      articleId: 'seven-timeless-styles',
    },
  },
  {
    id: 'faq-styles-difference',
    topic: 'Handbag Styles',
    question: 'What is the difference between a hobo bag and a structured bag?',
    answer:
      'A hobo bag has a supple, crescent-shaped body that drapes softly beneath the shoulder for relaxed everyday dressing. A structured bag features firmer panels, flat base studs, and crisp edges that stand upright—lending architectural poise to formal meetings, lunches, and gallery visits.',
    relatedLink: {
      label: 'Browse Structured Bags',
      route: 'shop',
      category: 'Structured Bags',
    },
  },
  {
    id: 'faq-materials-used',
    topic: 'Materials & Craft',
    question: 'What materials are used across AURELIA handbags?',
    answer:
      'Depending on the silhouette, our catalogue features smooth box-finish and fine-grain pebbled leathers, soft brushed suede-finish panels, heavyweight 18oz cotton canvas, duchesse silk-blend satin for evening clutches, linen-blend linings, and brushed antique brass-tone hardware. Exact material notes are documented on every product page.',
  },
  {
    id: 'faq-materials-hardware',
    topic: 'Materials & Craft',
    question: 'Why does AURELIA use brushed antique brass-tone hardware?',
    answer:
      'Muted antique brass harmonizes softly with warm neutrals—antique ivory, dusty rose, soft sage, and deep burgundy—creating a quiet vintage-inspired finish without harsh mirror glare.',
  },
  {
    id: 'faq-care-storage',
    topic: 'Handbag Care',
    question: 'How should I store my handbags to keep their shape?',
    answer:
      'Lightly stuff each handbag with acid-free tissue paper, fasten zippers or clasps gently, tuck chain straps inside so they do not mark exterior panels, and store upright inside a breathable cotton dust bag away from direct sunlight and damp corners.',
  },
  {
    id: 'faq-care-suede-satin',
    topic: 'Handbag Care',
    question: 'How do I care for suede hobo bags and satin evening clutches?',
    answer:
      'For suede finishes, gently brush surface dust in one direction with a soft suede block and avoid wearing in heavy rain. For duchesse satin clutches, handle with clean dry hands and keep away from perfume sprays, oils, and moisture.',
  },
  {
    id: 'faq-styling-day-night',
    topic: 'Styling Handbags',
    question: 'How can I style a handbag from day to night?',
    answer:
      'Choose versatile mid-sized silhouettes like a curved shoulder baguette, quilted crossbody, or compact dusty rose top-handle bag. Carry them casually with denim or linen by day, then transition to evening by pairing with soft silk, pearl accents, or tucking in the chain strap.',
    relatedLink: {
      label: 'Read: From Day to Night Styling Guide',
      route: 'article',
      articleId: 'day-to-night-styling',
    },
  },
  {
    id: 'faq-styling-colours',
    topic: 'Styling Handbags',
    question: 'Which handbag colours go with the most outfits?',
    answer:
      'Warm cream, antique ivory, and chocolate brown anchor neutral wardrobes effortlessly, while dusty rose adds a soft romantic accent against pastels and denim. Deep burgundy acts as a sophisticated alternative to stark black for both daytime tailoring and evening wear.',
  },
  {
    id: 'faq-enquiry-how',
    topic: 'Product Enquiries',
    question: 'How do I enquire about a handbag from the catalogue?',
    answer:
      'Open any handbag detail page, select your preferred colourway, and choose "Enquire About This Handbag" or add multiple pieces to your Enquiry Bag. Submit the Product Enquiry form with your contact details and preferred questions—no payment is collected online.',
    relatedLink: {
      label: 'Go to Product Enquiry',
      route: 'enquiry',
    },
  },
  {
    id: 'faq-enquiry-multiple',
    topic: 'Product Enquiries',
    question: 'Can I enquire about more than one handbag at a time?',
    answer:
      'Yes. You can add several handbags and finishes into your Enquiry Bag drawer from any product page or catalogue card, review them together, and attach the entire selection to a single enquiry submission.',
  },
  {
    id: 'faq-pricing-inr',
    topic: 'Pricing & Ordering',
    question: 'What currency are AURELIA catalogue prices shown in?',
    answer:
      'All indicative catalogue prices across the AURELIA website are displayed in Indian Rupees (₹). Final availability, custom colourway confirmation, and delivery terms are confirmed directly after an enquiry.',
  },
  {
    id: 'faq-pricing-checkout',
    topic: 'Pricing & Ordering',
    question: 'Does AURELIA offer direct online checkout or payment?',
    answer:
      'No. AURELIA is a curated handbag catalogue and private enquiry website rather than a full e-commerce checkout store. There is no online payment gateway on this site—every request begins as a personal product enquiry.',
  },
];
