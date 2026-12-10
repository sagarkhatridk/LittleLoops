export const categories = [
  {
    id: 'cat-1',
    slug: 'flower-bouquets',
    name: 'Flower Bouquets',
    shortDescription: 'Everlasting handmade blooms stitched to brighten desks, shelves, and thoughtful gift moments.',
    description:
      'Delicate tulips, daisies, and roses crafted petal by petal from soft yarn. Made to stay in bloom through every season.',
    image: '/images/cat-bouquets.jpg',
    featuredOrder: 1,
  },
  {
    id: 'cat-2',
    slug: 'soft-toys',
    name: 'Soft Toys',
    shortDescription: 'Gentle amigurumi companions with warm expressions and comforting handmade texture.',
    description:
      'Small-batch crochet teddy bears, bunnies, and sleepy keepsakes designed for nurseries, bookshelves, and heartfelt gifting.',
    image: '/images/cat-toys.jpg',
    featuredOrder: 2,
  },
  {
    id: 'cat-3',
    slug: 'crochet-bags',
    name: 'Crochet Bags',
    shortDescription: 'Everyday totes, shoulder bags, and pouches woven for unhurried errands and sunny walks.',
    description:
      'Lightweight yet sturdy hand-crocheted bags in warm neutrals, pairing airy stitch patterns with practical daily proportions.',
    image: '/images/cat-bags.jpg',
    featuredOrder: 3,
  },
  {
    id: 'cat-4',
    slug: 'accessories',
    name: 'Accessories',
    shortDescription: 'Little wearable accents — floral keychains, soft scrunchies, and delicate hair pieces.',
    description:
      'Small everyday joys crafted with fine cotton and soft acrylic yarns, easy to tuck into a pocket or wrap as a sweet token.',
    image: '/images/cat-accessories.jpg',
    featuredOrder: 4,
  },
  {
    id: 'cat-5',
    slug: 'clothing',
    name: 'Clothing',
    shortDescription: 'Slow-made cardigans, breezy tops, and cozy layers with timeless hand-worked drape.',
    description:
      'Relaxed knit-inspired crochet garments designed in soothing cream and earth tones for effortless, breathable layering.',
    image: '/images/cat-clothing.jpg',
    featuredOrder: 5,
  },
  {
    id: 'cat-6',
    slug: 'home-decor',
    name: 'Home Decor',
    shortDescription: 'Tactile coasters, cushions, and table accents that bring quiet warmth to living spaces.',
    description:
      'Thoughtful textile accents crafted to soften coffee tables, reading corners, and sunlit dining nooks.',
    image: '/images/cat-decor.jpg',
    featuredOrder: 6,
  },
];

export function getCategoryBySlug(slug) {
  return categories.find((cat) => cat.slug === slug) || null;
}
