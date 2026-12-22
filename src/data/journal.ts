import type { JournalArticle } from '../types';
import {
  IMG_ATELIER_TOTE,
  IMG_CAMILLE_CROSSBODY,
  IMG_CELINE_HOBO,
  IMG_ELOISE_EVENING,
  IMG_HERO_CAMPAIGN,
  IMG_ISABELLE_SHOULDER,
  IMG_MARGAUX_STRUCTURED,
  STITCH_EDITORIAL_CAMPAIGN,
  STITCH_ELOISE_EVENING,
} from './catalog';

export const DEFAULT_ARTICLE_ID = 'day-to-night-styling';

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'choosing-the-perfect-handbag',
    seoTitle: 'The Art of Choosing the Perfect Handbag | AURELIA Journal',
    seoDescription:
      'Learn how to choose the perfect handbag by proportion, strap comfort, leather grain, capacity and colour palette in The AURELIA Journal.',
    series: "Collector's Guide",
    title: 'The Art of Choosing the Perfect Handbag',
    headlineDisplay: 'The Art of Choosing the Perfect Handbag.',
    excerpt:
      'A thoughtful guide to proportion, strap balance, colour palettes, and how to select a handbag silhouette that stays graceful season after season.',
    author: 'By the AURELIA Editorial Atelier',
    readTime: '6 Minute Read',
    publishedDate: 'Edition 01',
    datePublishedIso: '2026-08-18',
    coverImage: IMG_MARGAUX_STRUCTURED,
    coverAlt:
      'Margaux deep burgundy structured box-leather top-handle handbag standing on a warm limestone pedestal',
    previousArticleId: 'seven-timeless-styles',
    nextArticleId: 'day-to-night-styling',
    ctaLabel: 'Browse Structured & Classic Handbags',
    ctaCategory: 'Structured Bags',
    blocks: [
      {
        type: 'figure',
        src: IMG_MARGAUX_STRUCTURED,
        alt: 'Margaux deep burgundy structured box-leather top-handle handbag with antique brass clasp',
        caption:
          'The Margaux Top-Handle Bag — poised architectural proportions that complement tailoring across every season.',
        aspect: 'portrait',
      },
      {
        type: 'paragraph',
        lead: true,
        segments: [
          {
            type: 'text',
            value:
              'Finding the right handbag rarely begins with chasing a seasonal trend. Instead, it begins by noticing the quiet rhythm of your week—how far you walk, what you carry without fail, and which colours instinctively make you feel composed the moment you step outdoors.',
          },
        ],
      },
      { type: 'heading', text: '1. Begin With Daily Capacity and Lifestyle' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Before falling in love with a clasp or trim, lay out the everyday essentials you actually carry. A daily work or university schedule asks for generous structure and protective base depth, whereas weekend strolls and dinner invitations reward featherweight silhouettes.',
          },
        ],
      },
      { type: 'subheading', text: 'Matching Silhouette to Routine' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value: 'For full notebooks or a 14-inch laptop, look toward upright ',
          },
          { type: 'shop-link', value: 'tote bags', category: 'Tote Bags' },
          {
            type: 'text',
            value:
              ' with reinforced leather handles. When you carry lighter loads—wallet, phone, sunglasses, and a scarf—a softly draped ',
          },
          { type: 'shop-link', value: 'hobo shoulder bag', category: 'Hobo Bags' },
          {
            type: 'text',
            value: ' or sleek ',
          },
          { type: 'shop-link', value: 'shoulder baguette', category: 'Shoulder Bags' },
          {
            type: 'text',
            value: ' maintains effortless comfort from morning through dusk.',
          },
        ],
      },
      { type: 'heading', text: '2. Notice Proportion, Weight, and Strap Drop' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Always judge a handbag both empty and lightly filled. Balanced hardware, flat stitching along the shoulder strap, and well-spaced handles prevent strain across longer afternoons. Strap drop also shapes silhouette: a shorter shoulder drop frames the ribcage neatly over tailored coats, while a crossbody length lands gracefully at the upper hip.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'A well-chosen handbag never competes with your wardrobe; it quietly anchors the entire silhouette with balance and intention.',
      },
      { type: 'heading', text: '3. Understand Materials, Finish, and Longevity' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Texture dictates both mood and upkeep. Smooth box-finish leathers offer crisp formal elegance and develop a gentle sheen when buffed softly, while fine pebbled grains gracefully disguise light daily scuffs.',
          },
        ],
      },
      { type: 'subheading', text: 'Choosing Between Smooth, Suede, and Satin' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Reserve brushed suede for dry autumn and winter days when soft matte depth complements wool and knitwear. Save luminous duchesse satin for candlelit evenings and celebrations inside our ',
          },
          { type: 'shop-link', value: 'evening bags edit', category: 'Evening Bags' },
          {
            type: 'text',
            value:
              '. For detailed maintenance tips, explore the care guidance in our ',
          },
          { type: 'faq-link', value: 'Handbag Care FAQ' },
          { type: 'text', value: '.' },
        ],
      },
      { type: 'heading', text: '4. Build a Cohesive Colour Palette' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'The most versatile handbags inhabit romantic, understated neutrals: antique ivory, warm cream, chocolate brown, dusty rose, soft sage, and deep burgundy. Unlike harsh novelty hues, these shades move fluidly across summer linen, monsoon neutrals, festive silks, and tailored winter wool.',
          },
        ],
      },
      { type: 'heading', text: 'Conclusion' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'When proportion, material, and tone align naturally with your everyday pace, a handbag becomes more than an accessory—it becomes an enduring companion. Continue reading ',
          },
          {
            type: 'article-link',
            value: 'From Day to Night: Styling Your Handbag for Every Occasion',
            articleId: 'day-to-night-styling',
          },
          {
            type: 'text',
            value: ' or explore our ',
          },
          { type: 'shop-link', value: 'complete handbag catalogue' },
          {
            type: 'text',
            value: ' to compare silhouettes up close.',
          },
        ],
      },
    ],
  },
  {
    id: 'day-to-night-styling',
    seoTitle: 'From Day to Night: Styling Your Handbag | AURELIA Journal',
    seoDescription:
      'Discover how to style your handbag from morning college and café errands to brunches, formal meetings, and romantic evening dinners.',
    series: 'Styling Notes',
    title: 'From Day to Night: Styling Your Handbag for Every Occasion',
    headlineDisplay:
      'From Day to Night: Styling Your Handbag for Every Occasion.',
    excerpt:
      'Discover how to style your handbag from morning college and café errands to brunches, formal meetings, and romantic evening dinners.',
    author: 'By the AURELIA Editorial Atelier',
    readTime: '5 Minute Read',
    publishedDate: 'Edition 02',
    datePublishedIso: '2026-09-12',
    coverImage: STITCH_EDITORIAL_CAMPAIGN,
    coverFallbackImage: IMG_HERO_CAMPAIGN,
    coverFallbackPosition: '32% 50%',
    coverAlt:
      'Editorial photograph of a dusty rose structured leather handbag resting in warm morning sunlight',
    previousArticleId: 'choosing-perfect-handbag',
    nextArticleId: 'seven-timeless-styles',
    ctaLabel: 'Explore Day-to-Night Handbags',
    ctaCategory: 'Crossbody Bags',
    blocks: [
      {
        type: 'figure',
        src: STITCH_EDITORIAL_CAMPAIGN,
        fallbackSrc: IMG_HERO_CAMPAIGN,
        fallbackObjectPosition: '32% 50%',
        alt: 'Editorial photograph of a dusty rose structured leather handbag in warm morning light',
        caption:
          'Soft dusty rose leather bridges sunlit daytime tailoring and candlelit evening silhouettes.',
        aspect: 'portrait',
      },
      {
        type: 'paragraph',
        lead: true,
        segments: [
          {
            type: 'text',
            value:
              'Our days rarely stay in one lane. A morning that begins with an iced coffee and a sketchpad often unfolds into an afternoon gallery visit and an impromptu dinner reservation. The secret to looking effortlessly composed through every chapter is knowing how your handbag shifts the energy of what you carry.',
          },
        ],
      },
      { type: 'heading', text: '1. Everyday Handbag Styling' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value: 'For unhurried weekdays, balance structure with softness. A supple ',
          },
          {
            type: 'shop-link',
            value: 'suede hobo bag',
            category: 'Hobo Bags',
          },
          {
            type: 'text',
            value:
              ' in warm cream or soft sage brings relaxed movement to crisp button-downs and straight-leg denim, holding everything you need without feeling stiff.',
          },
        ],
      },
      { type: 'subheading', text: 'Pairing Texture With Everyday Neutrals' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'When your outfit stays simple in ivory, ecru, or indigo, allow tactile brushed suede or a curved ',
          },
          {
            type: 'shop-link',
            value: 'baguette shoulder bag',
            category: 'Shoulder Bags',
          },
          {
            type: 'text',
            value: ' to introduce gentle visual warmth.',
          },
        ],
      },
      { type: 'heading', text: '2. College and Casual Outfits' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Campus mornings and studio days call for generous capacity that still feels romantic. A canvas-and-leather ',
          },
          {
            type: 'shop-link',
            value: 'atelier tote',
            category: 'Tote Bags',
          },
          {
            type: 'text',
            value:
              ' carries a 14-inch laptop, a hardcover book, and a water bottle with ease, while saddle-stitched chocolate-brown leather handles elevate even the simplest knitwear.',
          },
        ],
      },
      { type: 'heading', text: '3. Brunch and Weekend Shopping Looks' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'When your hands are holding fresh blooms or a warm croissant, a ',
          },
          {
            type: 'shop-link',
            value: 'quilted crossbody bag',
            category: 'Crossbody Bags',
          },
          {
            type: 'text',
            value:
              ' in dusty rose or antique ivory becomes indispensable. Let the brass chain strap sit at hip height so the silhouette frames flowing midi dresses or linen sets.',
          },
        ],
      },
      {
        type: 'figure',
        src: STITCH_ELOISE_EVENING,
        fallbackSrc: IMG_ELOISE_EVENING,
        alt: 'Éloïse muted blush silk satin evening clutch handbag with brass clasp',
        caption:
          'The Éloïse Satin Clutch — luminous duchesse silk satin for candlelit dinners and soirées.',
        aspect: 'portrait',
      },
      { type: 'heading', text: '4. Formal Occasions & Gallery Openings' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'For formal presentations, weddings, or cultural evenings, reach for a ',
          },
          {
            type: 'shop-link',
            value: 'structured top-handle bag',
            category: 'Structured Bags',
          },
          {
            type: 'text',
            value:
              '. Carrying a bag by its top handle immediately lends architectural poise, while a deep burgundy or chocolate-brown finish anchors pastel and ivory ensembles.',
          },
        ],
      },
      { type: 'heading', text: '5. Evening and Dinner Styling' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value: 'As dusk settles, scale down and lean into texture. Swap daytime calfskin for an ',
          },
          {
            type: 'shop-link',
            value: 'evening clutch or velvet kiss-lock frame bag',
            category: 'Evening Bags',
          },
          {
            type: 'text',
            value: '. Tuck the chain inside to hold it as a soft pouch, or let a ',
          },
          {
            type: 'shop-link',
            value: 'silk-ribbon mini bag',
            category: 'Mini Bags',
          },
          {
            type: 'text',
            value: ' add a whimsical focal point to your evening look.',
          },
        ],
      },
      { type: 'heading', text: 'Conclusion' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Styling a handbag is never about strict rules—it is about choosing a silhouette that mirrors the mood of your day. Browse our ',
          },
          {
            type: 'shop-link',
            value: 'curated handbag collection',
          },
          {
            type: 'text',
            value: ' to find your next day-to-night companion, or explore ',
          },
          {
            type: 'article-link',
            value: '7 Timeless Styles Every Woman Should Know',
            articleId: 'seven-timeless-styles',
          },
          { type: 'text', value: '.' },
        ],
      },
    ],
  },
  {
    id: 'seven-timeless-styles',
    seoTitle: 'The Handbag Edit: 7 Timeless Styles | AURELIA Journal',
    seoDescription:
      'Discover 7 timeless handbag styles—shoulder, crossbody, mini, structured, hobo, tote and evening bags—and how to style each silhouette.',
    series: 'Care & Craft',
    title: 'The Handbag Edit: 7 Timeless Styles Every Woman Should Know',
    headlineDisplay:
      'The Handbag Edit: 7 Timeless Styles Every Woman Should Know.',
    excerpt:
      'A complete reference to the seven classical handbag silhouettes—shoulder, crossbody, mini, structured, hobo, tote and evening—that build a lasting wardrobe.',
    author: 'By the AURELIA Editorial Atelier',
    readTime: '7 Minute Read',
    publishedDate: 'Edition 03',
    datePublishedIso: '2026-10-04',
    coverImage: IMG_ATELIER_TOTE,
    coverAlt:
      'Solène structured cotton canvas and saddle-stitched chocolate brown leather tote handbag',
    previousArticleId: 'day-to-night-styling',
    nextArticleId: 'choosing-perfect-handbag',
    ctaLabel: 'Browse All 7 Handbag Categories',
    blocks: [
      {
        type: 'figure',
        src: IMG_ATELIER_TOTE,
        alt: 'Solène Atelier Tote crafted from heavyweight ivory cotton canvas and chocolate leather trim',
        caption:
          'Heavyweight cotton canvas reinforced with saddle-stitched chocolate leather defines the enduring carryall.',
        aspect: 'portrait',
      },
      {
        type: 'paragraph',
        lead: true,
        segments: [
          {
            type: 'text',
            value:
              'A thoughtful handbag wardrobe does not require overflowing shelves. Seven classical silhouettes—refined over generations of European leathercraft—quietly answer every setting from university mornings and office desks to candlelit weddings.',
          },
        ],
      },
      { type: 'heading', text: '1. The Curved Shoulder Bag' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Compact, close-fitting, and endlessly chic, a curved baguette silhouette tucks naturally beneath the arm. Explore our ',
          },
          { type: 'shop-link', value: 'shoulder bags', category: 'Shoulder Bags' },
          {
            type: 'text',
            value:
              ' when you want understated Parisian ease that moves cleanly from coffee dates to evening dinners.',
          },
        ],
      },
      {
        type: 'figure',
        src: IMG_ISABELLE_SHOULDER,
        alt: 'Isabelle curved warm cream and dusty rose leather shoulder baguette handbag',
        caption:
          'The Isabelle Shoulder Baguette — clean arched lines framed with dusty rose and antique brass.',
        aspect: 'portrait',
      },
      { type: 'heading', text: '2. The Quilted Crossbody Bag' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Ideal for travel days, weekend markets, and hands-free exploring, ',
          },
          { type: 'shop-link', value: 'crossbody bags', category: 'Crossbody Bags' },
          {
            type: 'text',
            value:
              ' distribute weight evenly across the body. A leather-woven brass chain adds romantic softness against linen dresses and crisp shirting.',
          },
        ],
      },
      { type: 'heading', text: '3. The Poetic Mini Bag' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Held for cards, keys, and a favourite lipstick, ',
          },
          { type: 'shop-link', value: 'mini bags', category: 'Mini Bags' },
          {
            type: 'text',
            value:
              ' distill design down to pure proportion—acting almost like a piece of sculptural jewellery beside tailored evening wear.',
          },
        ],
      },
      { type: 'heading', text: '4. The Structured Top-Handle Bag' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Crisp angles, protective base studs, and a firm upright body give ',
          },
          { type: 'shop-link', value: 'structured bags', category: 'Structured Bags' },
          {
            type: 'text',
            value:
              ' undeniable authority. Deep burgundy or warm chocolate finishes command attention at presentations, formal lunches, and gallery previews.',
          },
        ],
      },
      { type: 'heading', text: '5. The Draped Suede Hobo Bag' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Soft crescent curves balance structured coats and wide-leg trousers. A supple ',
          },
          { type: 'shop-link', value: 'hobo bag', category: 'Hobo Bags' },
          {
            type: 'text',
            value:
              ' moulds gently against the side for days filled with bookshops, commutes, and long walks.',
          },
        ],
      },
      {
        type: 'figure',
        src: IMG_CELINE_HOBO,
        alt: 'Claire supple warm cream and soft sage suede hobo shoulder handbag on ivory linen',
        caption:
          'The Claire Suede Hobo — soft sage trim and unbleached linen lining designed for fluid motion.',
        aspect: 'portrait',
      },
      { type: 'heading', text: '6. The Atelier Carryall Tote' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Upright and generously proportioned, dependable ',
          },
          { type: 'shop-link', value: 'tote bags', category: 'Tote Bags' },
          {
            type: 'text',
            value:
              ' accommodate a laptop, diary, scarf, and water bottle without losing their vertical grace.',
          },
        ],
      },
      { type: 'heading', text: '7. The Evening Clutch & Kiss-Lock Frame' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'As dusk falls, satin and delicate hardware take centre stage. Our ',
          },
          { type: 'shop-link', value: 'evening bags', category: 'Evening Bags' },
          {
            type: 'text',
            value:
              ' catch warm candlelight effortlessly while tucking comfortably inside the palm.',
          },
        ],
      },
      {
        type: 'figure',
        src: IMG_CAMILLE_CROSSBODY,
        alt: 'Camille diamond-quilted dusty rose crossbody bag with woven antique brass chain strap',
        caption:
          'Quilted leather and brushed brass unify the daytime practicality of a crossbody with timeless romantic polish.',
        aspect: 'portrait',
      },
      { type: 'heading', text: 'Conclusion' },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Start with the two silhouettes you reach for most each week, then slowly add complementary tones and evening textures over time. If you are deciding where to begin, read ',
          },
          {
            type: 'article-link',
            value: 'The Art of Choosing the Perfect Handbag',
            articleId: 'choosing-perfect-handbag',
          },
          { type: 'text', value: ' or browse all seven categories in the ' },
          { type: 'shop-link', value: 'AURELIA Handbag Catalogue' },
          { type: 'text', value: '.' },
        ],
      },
    ],
  },
];
