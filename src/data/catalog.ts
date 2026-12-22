import type { BagCategory, BagItem, CollectionItem } from '../types';

export const BRAND_NAME = 'AURELIA';
export const BRAND_TAGLINE = 'A Little Romance in Every Detail.';

export const IMG_HERO_CAMPAIGN =
  '/src/assets/images/hero_atelier_bag_1797912843533.jpg';
export const IMG_ISABELLE_SHOULDER =
  '/src/assets/images/bag_isabelle_shoulder_1797913098242.jpg';
export const IMG_CELINE_HOBO =
  '/src/assets/images/bag_celine_hobo_1797912843577.jpg';
export const IMG_ATELIER_TOTE =
  '/src/assets/images/bag_atelier_tote_1797912843809.jpg';
export const IMG_CAMILLE_CROSSBODY =
  '/src/assets/images/bag_camille_crossbody_1797912844538.jpg';
export const IMG_MARGAUX_STRUCTURED =
  '/src/assets/images/bag_margaux_structured_1797912845058.jpg';
export const IMG_ELOISE_EVENING =
  '/src/assets/images/bag_eloise_evening_1797912845530.jpg';

export const STITCH_EDITORIAL_CAMPAIGN =
  'https://lh3.googleusercontent.com/aida/ALJJyrDtwod-AWNeSODhH0S0Zos1y6_WwsdOZvRkglkWqcAUO43Rt9aHJ6WqGTrykKZ-LEKxBQhlYljikPO74cQZLy_x1L96pCAxnAfgTTnS1WSoeGzrWUiypC24H1JbVk5_yihaXtm0NA8tMw-CzdEKRyz1jWFSmtDkP1fSU8jFevY0Zq7dPS1WRkzdO9bSb1GBfZ0HpwNyzjJrVL6ZZZT7sIZXdaYuxtATYs8Gr7Kz8bQzyI_3g_dYyAu2VHCFgQ';

export const STITCH_ELOISE_EVENING =
  'https://lh3.googleusercontent.com/aida/ALJJyrBYvipbkSuX_Xut5EZJRf4FQAdTtBuJ-P-88-UAf4UDaiNezdY53cLZ-2_KN_6UXGCqEiFNR52EJqD9YjguivJpGnwwdD8BekOfWzH7K2zzBKmUztt7j7lU32vcqPgjqrvgzqHEQiiE0JS6Rtu1tL-MjeS-TX811m1RXW3s4iHyxNWDiq4M5gUwxNZb41BJqpcitqfDkZxM8ia5-FjKNGA_ZQksmI7rNeM8mNPU6rjrbYfVJ7rLiLIxxxJS';

export const BAG_CATEGORIES: BagCategory[] = [
  'Shoulder Bags',
  'Crossbody Bags',
  'Mini Bags',
  'Structured Bags',
  'Hobo Bags',
  'Tote Bags',
  'Evening Bags',
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'daytime-ease',
    title: 'Daytime Ease',
    subtitle: 'Soft silhouettes for unhurried mornings',
    description:
      'Supple suede hobos, canvas-and-leather totes, and sleek baguette shoulder bags crafted to carry everyday essentials with effortless poise.',
    image: IMG_CELINE_HOBO,
    alt: 'Warm cream and soft sage suede hobo shoulder handbag draped over antique ivory linen',
    categories: ['Hobo Bags', 'Tote Bags', 'Shoulder Bags'],
  },
  {
    id: 'atelier-classics',
    title: 'Atelier Classics',
    subtitle: 'Architectural poise and enduring craft',
    description:
      'Structured top-handle bags and diamond-quilted crossbodies finished in dusty rose, deep burgundy, and warm chocolate tones with brushed brass hardware.',
    image: IMG_MARGAUX_STRUCTURED,
    alt: 'Deep burgundy structured box calfskin top-handle handbag standing on a warm limestone plinth',
    categories: ['Structured Bags', 'Crossbody Bags'],
  },
  {
    id: 'evening-poise',
    title: 'Evening Poise',
    subtitle: 'Luminous textures for candlelit hours',
    description:
      'Pleated duchesse silk satin clutches and delicate miniature evening bags conceived for weddings, soirées, and intimate dinner reservations.',
    image: IMG_ELOISE_EVENING,
    alt: 'Muted blush duchesse silk satin evening clutch with antique brass kiss-lock clasp beside candlelight',
    categories: ['Evening Bags', 'Mini Bags'],
  },
];

export const BAGS: BagItem[] = [
  {
    id: 'isabelle-shoulder-baguette',
    name: 'Isabelle Shoulder Baguette',
    seoTitle: 'Isabelle Shoulder Baguette in Cream & Rose | AURELIA',
    seoDescription:
      'Explore the Isabelle curved shoulder baguette handbag in warm cream and dusty rose pebbled leather with brushed brass clasp. Price: ₹6,950.',
    category: 'Shoulder Bags',
    collection: 'daytime-ease',
    priceInr: 6950,
    image: IMG_ISABELLE_SHOULDER,
    alt: 'Isabelle curved warm cream and dusty rose leather baguette shoulder handbag with antique brass clasp on a limestone plinth',
    shortDescription:
      'Curved two-tone pebbled leather baguette resting softly beneath the arm with a slender arched shoulder strap.',
    editorialNote:
      'Sculpted with a softly rounded gusset and contrasting dusty rose flap, the Isabelle elevates simple linen shirts, tailored blazers, and romantic midi dresses alike.',
    stylingNote:
      'Wear tucked beneath the shoulder with neutral knitwear or tonal rose tailoring for cafés, museum visits, and intimate evening drinks.',
    colorways: [
      { name: 'Warm Cream & Dusty Rose', hex: '#D8B9B5' },
      { name: 'Antique Ivory', hex: '#F5EFE7' },
      { name: 'Chocolate Brown', hex: '#4A332B' },
    ],
    specs: {
      material: 'Fine-grain calfskin-effect leather with matte edge paint',
      lining: 'Unbleached cotton-linen twill lining',
      hardware: 'Brushed antique brass magnetic turn clasp',
      dimensions: '26 × 14 × 7 cm',
      strapDrop: '24 cm contoured shoulder strap',
      capacity: 'Phone, compact wallet, keys, sunglasses, lipstick',
      care: 'Wipe gently with a dry soft cloth and store upright in its dust bag.',
    },
  },
  {
    id: 'claire-suede-hobo',
    name: 'Claire Suede Hobo',
    seoTitle: 'Claire Suede Hobo Bag in Cream & Soft Sage | AURELIA',
    seoDescription:
      'Discover the Claire supple suede hobo shoulder bag in warm cream and soft sage with brass buckle ring. Ideal for everyday styling. Price: ₹7,400.',
    category: 'Hobo Bags',
    collection: 'daytime-ease',
    priceInr: 7400,
    image: IMG_CELINE_HOBO,
    alt: 'Claire supple warm cream and soft sage suede hobo shoulder handbag resting on antique ivory linen',
    shortDescription:
      'Relaxed calf suede shaped for effortless shoulder drape and generous daily ease.',
    editorialNote:
      'Cut from supple panels with softly piped seams, the Claire settles gracefully beneath the arm and tempers crisp daytime tailoring with understated warmth.',
    stylingNote:
      'Pair with straight-leg denim, striped cotton button-downs, and leather loafers for unhurried errands or weekday commutes.',
    colorways: [
      { name: 'Warm Cream & Sage', hex: '#A6A58C' },
      { name: 'Antique Ivory', hex: '#EDE3D8' },
      { name: 'Espresso Suede', hex: '#5A4139' },
    ],
    specs: {
      material: 'Soft brushed suede-finish leather',
      lining: 'Unbleached herringbone linen interior',
      hardware: 'Brushed antique brass buckle and D-ring',
      dimensions: '33 × 28 × 12 cm',
      strapDrop: '26 cm adjustable wide shoulder strap',
      capacity: 'Tablet, paperback book, small water bottle, pouch, wallet',
      care: 'Brush lightly with a soft suede block and keep dry inside its fabric sleeve.',
    },
  },
  {
    id: 'solene-atelier-tote',
    name: 'Solène Atelier Tote',
    seoTitle: 'Solène Canvas & Leather Atelier Tote Bag | AURELIA',
    seoDescription:
      'Browse the Solène heavy cotton canvas and chocolate leather tote bag, proportioned for laptops, books and daily carry. Price: ₹6,200.',
    category: 'Tote Bags',
    collection: 'daytime-ease',
    priceInr: 6200,
    image: IMG_ATELIER_TOTE,
    alt: 'Solène structured ivory cotton canvas and saddle-stitched chocolate brown leather tote handbag on travertine',
    shortDescription:
      'Heavyweight ivory cotton canvas anchored by saddle-stitched chocolate leather handles and reinforced base.',
    editorialNote:
      'Tailored to hold a 14-inch laptop, hardcover notebook, and everyday essentials upright without bowing. A dependable companion for college mornings, studios, and train journeys.',
    stylingNote:
      'Let the warm chocolate leather handles ground crisp white poplin, neutral trench coats, and relaxed weekend knitwear.',
    colorways: [
      { name: 'Ivory & Chocolate', hex: '#4A332B' },
      { name: 'Oatmeal & Burgundy', hex: '#632C3B' },
    ],
    specs: {
      material: 'Heavyweight 18oz cotton canvas & smooth contrast leather trim',
      lining: 'Structured linen-blend lining with padded sleeve',
      hardware: 'Antique brass rivets and protective base studs',
      dimensions: '38 × 30 × 15 cm',
      strapDrop: '24 cm rolled leather top handles',
      capacity: '14-inch laptop, hardcover book, bottle, umbrella, daily pouch',
      care: 'Spot clean canvas with cool water; condition leather handles seasonally.',
    },
  },
  {
    id: 'camille-quilted-crossbody',
    name: 'Camille Quilted Crossbody',
    seoTitle: 'Camille Quilted Dusty Rose Crossbody Bag | AURELIA',
    seoDescription:
      'View the Camille diamond-quilted dusty rose crossbody bag with woven antique brass chain strap. Hands-free weekend elegance. Price: ₹8,450.',
    category: 'Crossbody Bags',
    collection: 'atelier-classics',
    priceInr: 8450,
    image: IMG_CAMILLE_CROSSBODY,
    alt: 'Camille diamond-quilted dusty rose crossbody handbag with leather-woven antique brass chain strap on limestone',
    shortDescription:
      'Diamond-quilted dusty rose lambskin-feel body suspended from a leather-woven antique brass chain.',
    editorialNote:
      'Designed for hands-free weekend brunches and gallery afternoons, the Camille wears effortlessly long at hip height or doubled neatly along the shoulder.',
    stylingNote:
      'Style against flowing ivory linen dresses, pleated midi skirts, or soft floral prints so the dusty rose quilting catches natural daylight.',
    colorways: [
      { name: 'Dusty Rose', hex: '#D8B9B5' },
      { name: 'Antique Ivory', hex: '#F5EFE7' },
      { name: 'Deep Burgundy', hex: '#632C3B' },
    ],
    specs: {
      material: 'Quilted smooth soft-touch leather',
      lining: 'Tonal muted blush interior with slip pocket',
      hardware: 'Leather-threaded brushed antique brass chain',
      dimensions: '23 × 15 × 7 cm',
      strapDrop: '54 cm crossbody / 29 cm doubled shoulder',
      capacity: 'Smartphone, cardholder, sunglasses, lip balm, compact mirror',
      care: 'Avoid resting heavy objects atop the quilted surface; store flat in dust bag.',
    },
  },
  {
    id: 'margaux-top-handle',
    name: 'Margaux Top-Handle Bag',
    seoTitle: 'Margaux Burgundy Structured Top-Handle Bag | AURELIA',
    seoDescription:
      'Explore the Margaux deep burgundy structured top-handle handbag with antique brass padlock clasp. Refined formal silhouette. Price: ₹12,800.',
    category: 'Structured Bags',
    collection: 'atelier-classics',
    priceInr: 12800,
    image: IMG_MARGAUX_STRUCTURED,
    alt: 'Margaux deep burgundy structured box-leather top-handle handbag with antique brass turn-lock clasp on a warm stone pedestal',
    shortDescription:
      'Architectural trapezoid silhouette in deep burgundy smooth box leather with antique brass turn-lock clasp.',
    editorialNote:
      'Precision hand-finished edges and poised upright structure lend instant polish to formal presentations, gallery openings, and celebratory occasions.',
    stylingNote:
      'Carry by the top handle alongside cream blazers, tailored wool coats, or silk sarees and evening gowns in ivory and champagne.',
    colorways: [
      { name: 'Deep Burgundy', hex: '#632C3B' },
      { name: 'Chocolate Brown', hex: '#4A332B' },
      { name: 'Dusty Rose', hex: '#D8B9B5' },
    ],
    specs: {
      material: 'Structured smooth box-finish leather',
      lining: 'Velvety taupe micro-suede lining with inner zip pocket',
      hardware: 'Sculpted turn-lock clasp and padlock in aged brass',
      dimensions: '27 × 20 × 11 cm',
      strapDrop: '10 cm top handle; detachable 48 cm shoulder strap',
      capacity: 'Small notebook, wallet, phone, sunglasses, perfume roller',
      care: 'Buff gently with dry flannel cloth and store stuffed upright.',
    },
  },
  {
    id: 'eloise-satin-clutch',
    name: 'Éloïse Satin Clutch',
    seoTitle: 'Éloïse Muted Blush Silk Satin Evening Clutch | AURELIA',
    seoDescription:
      'Discover the Éloïse muted blush duchesse silk satin evening clutch with pearl-accent antique brass kiss-lock clasp. Price: ₹5,800.',
    category: 'Evening Bags',
    collection: 'evening-poise',
    priceInr: 5800,
    image: STITCH_ELOISE_EVENING,
    fallbackImage: IMG_ELOISE_EVENING,
    alt: 'Éloïse muted blush duchesse silk satin evening clutch handbag with vintage-inspired brass kiss-lock clasp',
    shortDescription:
      'Luminous duchesse silk satin softly pleated beneath a sculpted antique brass kiss-lock frame.',
    editorialNote:
      'Crafted to reflect candlelight gently without harsh glare, the Éloïse tucks into the palm as a soft evening pouch or carries neatly on its concealable curb chain.',
    stylingNote:
      'Pair with satin slip dresses, lace eveningwear, or burgundy velvet accents for weddings, receptions, and candlelit dinners.',
    colorways: [
      { name: 'Muted Blush Satin', hex: '#E8D5D1' },
      { name: 'Burgundy Silk', hex: '#632C3B' },
      { name: 'Antique Ivory Satin', hex: '#F5EFE7' },
    ],
    specs: {
      material: 'Heavyweight duchesse silk-blend satin',
      lining: 'Ivory satin lining with interior card slip',
      hardware: 'Engraved antique brass kiss-lock frame with pearl details',
      dimensions: '22 × 13 × 6 cm',
      strapDrop: 'Concealable 45 cm fine curb chain',
      capacity: 'Smartphone, lipstick, slim cardholder, small keys',
      care: 'Keep away from perfume sprays and moisture; store in soft velvet sleeve.',
    },
  },
  {
    id: 'colette-dusty-rose-satchel',
    name: 'Colette Dusty Rose Top-Handle',
    seoTitle: 'Colette Dusty Rose Structured Satchel Bag | AURELIA',
    seoDescription:
      'View the Colette dusty rose structured grained leather top-handle bag featured in The AURELIA Journal styling guide. Price: ₹11,400.',
    category: 'Structured Bags',
    collection: 'atelier-classics',
    priceInr: 11400,
    image: IMG_HERO_CAMPAIGN,
    imageObjectPosition: '32% 50%',
    alt: 'Colette dusty rose structured grained leather top-handle handbag on a warm travertine plinth in morning sunlight',
    shortDescription:
      'Fine pebbled dusty rose structured satchel uniting day-to-night proportion with timeless flap geometry.',
    editorialNote:
      'Featured in our From Day to Night styling essay, the Colette transitions seamlessly from sunlit morning appointments to romantic dinner tables.',
    stylingNote:
      'Balance monochromatic beige, ivory, or soft grey separates with the Colette’s subtle dusty rose warmth.',
    colorways: [
      { name: 'Dusty Rose', hex: '#D8B9B5' },
      { name: 'Warm Taupe', hex: '#8B716E' },
    ],
    specs: {
      material: 'Fine-grain structured pebbled leather',
      lining: 'Antique ivory smooth interior lining',
      hardware: 'Recessed brushed brass rings and base studs',
      dimensions: '25 × 18 × 10 cm',
      strapDrop: '9 cm top handle; 50 cm detachable strap',
      capacity: 'Phone, wallet, sunglasses, compact, small diary',
      care: 'Store upright stuffed with acid-free tissue to preserve crisp flap lines.',
    },
  },
  {
    id: 'noemi-ribbon-mini',
    name: 'Noémi Silk-Trim Mini Bag',
    seoTitle: 'Noémi Muted Blush Mini Evening Frame Bag | AURELIA',
    seoDescription:
      'Explore the Noémi miniature blush silk-trim frame bag with sculpted brass clasp for weddings and evenings. Price: ₹4,650.',
    category: 'Mini Bags',
    collection: 'evening-poise',
    priceInr: 4650,
    image: IMG_ELOISE_EVENING,
    imageObjectPosition: '35% 65%',
    alt: 'Noémi muted blush miniature pleated silk evening frame bag illuminated on warm cream stone',
    shortDescription:
      'A poetic scaled-down silhouette finished with gathered blush satin and an heirloom-inspired brass clasp.',
    editorialNote:
      'Intended solely for cherished evening essentials, the Noémi acts as a quiet sculptural accent alongside delicate jewellery and flowing fabrics.',
    stylingNote:
      'Carry as a refined focal point against dark espresso, burgundy, or deep navy formal ensembles.',
    colorways: [
      { name: 'Muted Blush', hex: '#E8D5D1' },
      { name: 'Soft Sage', hex: '#A6A58C' },
    ],
    specs: {
      material: 'Pleated duchesse satin with tonal smooth trim',
      lining: 'Ivory silk-feel interior lining',
      hardware: 'Sculpted antique brass kiss-lock frame',
      dimensions: '17 × 11 × 5 cm',
      strapDrop: 'Optional fine 48 cm brass chain',
      capacity: 'Cards, keys, lipstick, mints',
      care: 'Handle gently with clean dry hands; store wrapped in tissue.',
    },
  },
  {
    id: 'beatrice-petite-crossbody',
    name: 'Béatrice Petite Mini Crossbody',
    seoTitle: 'Béatrice Petite Quilted Mini Crossbody Bag | AURELIA',
    seoDescription:
      'Discover the Béatrice petite dusty rose quilted mini crossbody bag with antique brass chain for light travel and soirées. Price: ₹5,950.',
    category: 'Mini Bags',
    collection: 'daytime-ease',
    priceInr: 5950,
    image: IMG_CAMILLE_CROSSBODY,
    imageObjectPosition: '50% 60%',
    alt: 'Béatrice petite dusty rose diamond-quilted mini crossbody bag with brass chain strap on warm stone',
    shortDescription:
      'Featherweight quilted miniature crafted for museum strolls, theatre nights, and effortless light travel.',
    editorialNote:
      'All the tactile softness of the Camille refined into a compact everyday jewel box that layers smoothly over wool coats and flowing cotton dresses.',
    stylingNote:
      'Slip across a light trench coat or evening cardigan when you prefer traveling lightly without compromising polish.',
    colorways: [
      { name: 'Dusty Rose', hex: '#D8B9B5' },
      { name: 'Chocolate Brown', hex: '#4A332B' },
    ],
    specs: {
      material: 'Diamond-quilted supple soft leather',
      lining: 'Warm cream cotton sateen interior',
      hardware: 'Woven antique brass chain strap',
      dimensions: '18 × 12 × 6 cm',
      strapDrop: '55 cm fixed crossbody chain',
      capacity: 'Slim cardholder, phone, keys, lip tint',
      care: 'Wipe lightly with a soft dry cloth after evening wear.',
    },
  },
];

export function formatPriceInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
