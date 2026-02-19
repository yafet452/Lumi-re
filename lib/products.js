// ═══════════════════════════════════════════════════════════
// LUMIÈRE — Product Data Store
// ═══════════════════════════════════════════════════════════

export const collections = [
  { slug: 'rings', name: 'Rings', description: 'Timeless bands and statement rings crafted with precision.', image: '/collections/rings.jpg', count: 3 },
  { slug: 'necklaces', name: 'Necklaces', description: 'Elegant chains and pendants that catch the light.', image: '/collections/necklaces.jpg', count: 3 },
  { slug: 'earrings', name: 'Earrings', description: 'From subtle studs to dramatic drops.', image: '/collections/earrings.jpg', count: 3 },
  { slug: 'bracelets', name: 'Bracelets', description: 'Wrist pieces that make a quiet statement.', image: '/collections/bracelets.jpg', count: 3 },
];

export const products = [
  // ── RINGS ──
  {
    id: '1', slug: 'aurora-diamond-ring', name: 'Aurora Diamond Ring',
    price: 4250, compareAtPrice: 4800, collection: 'rings',
    images: ['/products/ring-1.jpg', '/products/ring-1b.jpg', '/products/ring-1c.jpg'],
    variants: [
      { id: 'v1a', name: 'Size', options: ['5', '6', '7', '8', '9'] },
      { id: 'v1b', name: 'Metal', options: ['18K Gold', 'Platinum', 'Rose Gold'] },
    ],
    description: 'The Aurora Diamond Ring captures the ethereal dance of northern lights in a sculpted band of precious metal, crowned with a brilliant-cut 1.2ct diamond.',
    metafields: { weight: '6.2g', dimensions: '2mm band width', material: '18K Gold, VS1 Diamond', care: 'Clean with a soft cloth. Avoid chemicals.' },
    rating: 4.9, reviewCount: 124, badge: 'Best Seller',
  },
  {
    id: '2', slug: 'eternal-band', name: 'Eternal Pavé Band',
    price: 2100, compareAtPrice: null, collection: 'rings',
    images: ['/products/ring-2.jpg', '/products/ring-2b.jpg'],
    variants: [
      { id: 'v2a', name: 'Size', options: ['5', '6', '7', '8'] },
      { id: 'v2b', name: 'Metal', options: ['White Gold', 'Yellow Gold'] },
    ],
    description: 'A continuous circle of micro-pavé diamonds that symbolizes forever. Delicate yet durable, designed for everyday luxury.',
    metafields: { weight: '3.8g', dimensions: '1.5mm band width', material: '14K Gold, SI1 Diamonds', care: 'Store separately. Avoid impact.' },
    rating: 4.7, reviewCount: 89, badge: null,
  },
  {
    id: '3', slug: 'solstice-signet', name: 'Solstice Signet Ring',
    price: 1850, compareAtPrice: 2200, collection: 'rings',
    images: ['/products/ring-3.jpg', '/products/ring-3b.jpg'],
    variants: [
      { id: 'v3a', name: 'Size', options: ['6', '7', '8', '9', '10'] },
      { id: 'v3b', name: 'Metal', options: ['18K Gold', 'Sterling Silver'] },
    ],
    description: 'A modern take on the classic signet, featuring a hand-engraved sunburst motif. Bold, architectural, and deeply personal.',
    metafields: { weight: '8.1g', dimensions: '12mm face', material: '18K Gold', care: 'Polish with jewelers cloth monthly.' },
    rating: 4.8, reviewCount: 56, badge: 'New',
  },

  // ── NECKLACES ──
  {
    id: '4', slug: 'celestial-pendant', name: 'Celestial Diamond Pendant',
    price: 3600, compareAtPrice: null, collection: 'necklaces',
    images: ['/products/necklace-1.jpg', '/products/necklace-1b.jpg', '/products/necklace-1c.jpg'],
    variants: [
      { id: 'v4a', name: 'Chain Length', options: ['16"', '18"', '20"'] },
      { id: 'v4b', name: 'Metal', options: ['18K Gold', 'Platinum'] },
    ],
    description: 'A radiant star-cut diamond suspended on an impossibly fine chain. The pendant catches and disperses light like a personal constellation.',
    metafields: { weight: '4.5g', dimensions: '10mm pendant', material: '18K Gold, VS2 Diamond', care: 'Store flat. Clean with warm soapy water.' },
    rating: 5.0, reviewCount: 201, badge: 'Best Seller',
  },
  {
    id: '5', slug: 'serpentine-chain', name: 'Serpentine Gold Chain',
    price: 1950, compareAtPrice: 2300, collection: 'necklaces',
    images: ['/products/necklace-2.jpg', '/products/necklace-2b.jpg'],
    variants: [
      { id: 'v5a', name: 'Length', options: ['16"', '18"', '22"', '24"'] },
      { id: 'v5b', name: 'Metal', options: ['18K Gold', 'Rose Gold'] },
    ],
    description: 'Fluid, sinuous links that drape like liquid gold. A foundational piece that layers beautifully or stands alone with quiet confidence.',
    metafields: { weight: '12g', dimensions: '3mm width', material: '18K Gold', care: 'Avoid sleeping in chain. Store unclasped.' },
    rating: 4.6, reviewCount: 78, badge: null,
  },
  {
    id: '6', slug: 'eclipse-choker', name: 'Eclipse Pearl Choker',
    price: 2800, compareAtPrice: null, collection: 'necklaces',
    images: ['/products/necklace-3.jpg', '/products/necklace-3b.jpg'],
    variants: [
      { id: 'v6a', name: 'Size', options: ['14"', '15"', '16"'] },
    ],
    description: 'South Sea pearls graduated in size along a gold wire frame. Modern architecture meets ocean treasure.',
    metafields: { weight: '18g', dimensions: '8-12mm pearls', material: '18K Gold, South Sea Pearls', care: 'Wipe with damp cloth after wearing.' },
    rating: 4.8, reviewCount: 45, badge: 'New',
  },

  // ── EARRINGS ──
  {
    id: '7', slug: 'cascade-drops', name: 'Cascade Diamond Drops',
    price: 3200, compareAtPrice: 3600, collection: 'earrings',
    images: ['/products/earring-1.jpg', '/products/earring-1b.jpg'],
    variants: [
      { id: 'v7a', name: 'Metal', options: ['18K Gold', 'White Gold', 'Platinum'] },
    ],
    description: 'Three graduated diamonds descend in a waterfall of brilliance. Moves with you, catches every angle of light.',
    metafields: { weight: '5.6g per pair', dimensions: '35mm drop', material: '18K Gold, VS1 Diamonds', care: 'Remove before showering.' },
    rating: 4.9, reviewCount: 167, badge: 'Best Seller',
  },
  {
    id: '8', slug: 'luna-studs', name: 'Luna Pearl Studs',
    price: 890, compareAtPrice: null, collection: 'earrings',
    images: ['/products/earring-2.jpg', '/products/earring-2b.jpg'],
    variants: [
      { id: 'v8a', name: 'Pearl Size', options: ['6mm', '8mm', '10mm'] },
      { id: 'v8b', name: 'Metal', options: ['18K Gold', 'Sterling Silver'] },
    ],
    description: 'Perfectly round Akoya pearls set on minimalist gold posts. The earring that goes with everything.',
    metafields: { weight: '2.1g per pair', dimensions: '6-10mm', material: '18K Gold, Akoya Pearls', care: 'Last to put on, first to remove.' },
    rating: 4.7, reviewCount: 312, badge: null,
  },
  {
    id: '9', slug: 'prism-hoops', name: 'Prism Geometric Hoops',
    price: 1650, compareAtPrice: 1900, collection: 'earrings',
    images: ['/products/earring-3.jpg', '/products/earring-3b.jpg'],
    variants: [
      { id: 'v9a', name: 'Size', options: ['Small (20mm)', 'Medium (30mm)', 'Large (40mm)'] },
      { id: 'v9b', name: 'Metal', options: ['18K Gold', 'Rose Gold'] },
    ],
    description: 'Hexagonal hoops with faceted surfaces that create a prism effect. Geometric precision meets organic beauty.',
    metafields: { weight: '4.2g per pair', dimensions: '20-40mm', material: '18K Gold', care: 'Store in pouch to avoid scratches.' },
    rating: 4.6, reviewCount: 93, badge: 'New',
  },

  // ── BRACELETS ──
  {
    id: '10', slug: 'infinity-bangle', name: 'Infinity Gold Bangle',
    price: 2400, compareAtPrice: null, collection: 'bracelets',
    images: ['/products/bracelet-1.jpg', '/products/bracelet-1b.jpg', '/products/bracelet-1c.jpg'],
    variants: [
      { id: 'v10a', name: 'Size', options: ['Small', 'Medium', 'Large'] },
      { id: 'v10b', name: 'Metal', options: ['18K Gold', 'Rose Gold'] },
    ],
    description: 'A seamless oval bangle with an infinity twist detail. Slides on effortlessly and stays put — no clasp needed.',
    metafields: { weight: '22g', dimensions: '65mm interior', material: '18K Gold', care: 'Polish monthly. Remove before exercise.' },
    rating: 4.8, reviewCount: 134, badge: 'Best Seller',
  },
  {
    id: '11', slug: 'constellation-tennis', name: 'Constellation Tennis Bracelet',
    price: 5200, compareAtPrice: 5800, collection: 'bracelets',
    images: ['/products/bracelet-2.jpg', '/products/bracelet-2b.jpg'],
    variants: [
      { id: 'v11a', name: 'Length', options: ['6.5"', '7"', '7.5"'] },
      { id: 'v11b', name: 'Metal', options: ['18K Gold', 'Platinum'] },
    ],
    description: 'Forty-two round brilliant diamonds set in a continuous line of light. The definitive evening bracelet.',
    metafields: { weight: '15g', dimensions: '3mm width', material: '18K Gold, VS1 Diamonds (4.2ct total)', care: 'Professional cleaning recommended yearly.' },
    rating: 5.0, reviewCount: 67, badge: null,
  },
  {
    id: '12', slug: 'woven-cuff', name: 'Woven Gold Cuff',
    price: 3100, compareAtPrice: null, collection: 'bracelets',
    images: ['/products/bracelet-3.jpg', '/products/bracelet-3b.jpg'],
    variants: [
      { id: 'v12a', name: 'Size', options: ['Small', 'Medium', 'Large'] },
    ],
    description: 'Hand-woven gold wire creates an organic texture that is completely unique to each piece. A wearable sculpture.',
    metafields: { weight: '28g', dimensions: '25mm width', material: '18K Gold', care: 'Avoid bending. Store on bracelet cushion.' },
    rating: 4.9, reviewCount: 41, badge: 'New',
  },
];

export function getProductBySlug(slug) {
  return products.find(p => p.slug === slug) || null;
}

export function getProductsByCollection(collectionSlug) {
  return products.filter(p => p.collection === collectionSlug);
}

export function getCollectionBySlug(slug) {
  return collections.find(c => c.slug === slug) || null;
}

export function searchProducts(query) {
  const q = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.collection.toLowerCase().includes(q)
  );
}

export function getFeaturedProducts() {
  return products.filter(p => p.badge === 'Best Seller');
}

export function getNewArrivals() {
  return products.filter(p => p.badge === 'New');
}

export const testimonials = [
  { id: 1, name: 'Sophie Laurent', text: 'The Aurora ring exceeded every expectation. The craftsmanship is extraordinary — I receive compliments daily.', rating: 5, location: 'Paris, France' },
  { id: 2, name: 'James Chen', text: 'Bought the Celestial Pendant for our anniversary. My wife hasn\'t taken it off since. Worth every penny.', rating: 5, location: 'New York, USA' },
  { id: 3, name: 'Amara Obi', text: 'The packaging alone told me I was in for something special. The Cascade Drops are pure magic.', rating: 5, location: 'London, UK' },
  { id: 4, name: 'Elena Rossi', text: 'I\'ve collected jewelry for years. Lumière\'s quality rivals houses at three times the price.', rating: 5, location: 'Milan, Italy' },
];
