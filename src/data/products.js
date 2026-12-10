export const products = [
  // Flower Bouquets
  {
    id: 'prod-01',
    slug: 'blush-tulip-bouquet',
    name: 'Blush Tulip Bouquet',
    category: 'Flower Bouquets',
    categorySlug: 'flower-bouquets',
    price: 899,
    shortDescription: 'Hand-stitched blush tulips wrapped in natural kraft paper with linen ribbon.',
    description:
      'A charming handmade crochet tulip bouquet, thoughtfully created to bring a little colour and warmth to your space. Each petal is shaped by hand and arranged with soft sage leaves for a gentle, everlasting display.',
    images: [
      '/images/prod-blush-tulip.jpg',
      '/images/hero-bouquet.jpg',
      '/images/craft-stitching.jpg',
    ],
    colors: [
      { name: 'Pink', hex: '#E3B2AE' },
      { name: 'White', hex: '#F6F2EA' },
      { name: 'Purple', hex: '#B7A6C4' },
    ],
    materials: 'Soft acrylic yarn, floral stem wire, natural kraft wrap & cotton ribbon',
    dimensions: 'Approx. 30 cm height × 18 cm bouquet width (illustrative)',
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    createdAt: '2026-10-12',
  },
  {
    id: 'prod-02',
    slug: 'daisy-dream-bouquet',
    name: 'Daisy Dream Bouquet',
    category: 'Flower Bouquets',
    categorySlug: 'flower-bouquets',
    price: 799,
    shortDescription: 'Cheerful cream daisies with golden centres and sage crochet foliage.',
    description:
      'Brightening bedside tables and study corners, the Daisy Dream Bouquet pairs crisp cream petals with warm honey-yellow centres. A light, joyful keepsake that never wilts.',
    images: [
      '/images/prod-daisy-dream.jpg',
      '/images/cat-bouquets.jpg',
      '/images/craft-materials.jpg',
    ],
    colors: [
      { name: 'Cream', hex: '#F5EFE4' },
      { name: 'Butter', hex: '#E6C87A' },
      { name: 'Blush', hex: '#DFB6B2' },
    ],
    materials: 'Combed cotton-blend yarn, bendable stems, linen twine',
    dimensions: 'Approx. 28 cm height × 16 cm bouquet width (illustrative)',
    isFeatured: true,
    isBestSeller: false,
    isNew: true,
    createdAt: '2026-11-18',
  },
  {
    id: 'prod-03',
    slug: 'sunlit-rose-bouquet',
    name: 'Sunlit Rose Bouquet',
    category: 'Flower Bouquets',
    categorySlug: 'flower-bouquets',
    price: 1099,
    shortDescription: 'Layered terracotta and ivory crochet roses crafted for milestone moments.',
    description:
      'Hand-rolled crochet rosebuds in warm terracotta and ivory tones, accented with delicate eucalyptus-inspired crochet leaves. Thoughtfully made for anniversaries, birthdays, and quiet celebrations.',
    images: [
      '/images/prod-sunlit-rose.jpg',
      '/images/hero-bouquet.jpg',
      '/images/editorial-gift-banner.jpg',
    ],
    colors: [
      { name: 'Terracotta', hex: '#B88970' },
      { name: 'Ivory', hex: '#F5EFE6' },
      { name: 'Dusty Rose', hex: '#C99B93' },
    ],
    materials: 'Soft milk-cotton yarn, wrapped wire stems, jute ribbon',
    dimensions: 'Approx. 32 cm height × 20 cm bouquet width (illustrative)',
    isFeatured: false,
    isBestSeller: false,
    isNew: true,
    createdAt: '2026-11-28',
  },

  // Soft Toys
  {
    id: 'prod-04',
    slug: 'little-teddy',
    name: 'Little Teddy',
    category: 'Soft Toys',
    categorySlug: 'soft-toys',
    price: 949,
    shortDescription: 'A pocket-sized caramel teddy bear with hand-embroidered eyes and a linen scarf.',
    description:
      'Stitched in tight, even amigurumi loops for a velvety soft finish, Little Teddy is a gentle companion for shelves, desks, and thoughtful gift boxes. Finished with a tiny removable linen ribbon.',
    images: [
      '/images/prod-little-teddy.jpg',
      '/images/cat-toys.jpg',
      '/images/craft-hands.jpg',
    ],
    colors: [
      { name: 'Caramel', hex: '#B98D68' },
      { name: 'Oatmeal', hex: '#E4D8C5' },
      { name: 'Cocoa', hex: '#7A5B47' },
    ],
    materials: 'Soft cotton-acrylic blend, hypoallergenic polyfill, hand-stitched cotton thread',
    dimensions: 'Approx. 20 cm seated height (illustrative)',
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    createdAt: '2026-09-20',
  },
  {
    id: 'prod-05',
    slug: 'honey-bunny',
    name: 'Honey Bunny',
    category: 'Soft Toys',
    categorySlug: 'soft-toys',
    price: 999,
    shortDescription: 'Floppy-eared cream crochet bunny wearing a sage knit collar.',
    description:
      'Crafted with extra-soft yarn and long, gentle ears made for holding, Honey Bunny brings a calm storybook charm to any room. Every detail is embroidered by hand.',
    images: [
      '/images/prod-honey-bunny.jpg',
      '/images/cat-toys.jpg',
      '/images/editorial-gift-banner.jpg',
    ],
    colors: [
      { name: 'Cream', hex: '#F3ECE0' },
      { name: 'Warm Sand', hex: '#D8C3A5' },
      { name: 'Blush', hex: '#E0B8B3' },
    ],
    materials: 'Fine milk-cotton yarn, soft fiberfill, sage cotton collar',
    dimensions: 'Approx. 24 cm height including ears (illustrative)',
    isFeatured: false,
    isBestSeller: true,
    isNew: false,
    createdAt: '2026-10-04',
  },
  {
    id: 'prod-06',
    slug: 'sleepy-lamb',
    name: 'Sleepy Lamb',
    category: 'Soft Toys',
    categorySlug: 'soft-toys',
    price: 1049,
    shortDescription: 'Textured bobble-stitch crochet lamb with a peaceful stitched smile.',
    description:
      'Worked in tactile bobble stitches to mimic soft fleece, Sleepy Lamb is a comforting keepsake made slowly over several hours. Ideal for nursery shelves and serene gift hampers.',
    images: [
      '/images/prod-sleepy-lamb.jpg',
      '/images/cat-toys.jpg',
      '/images/craft-stitching.jpg',
    ],
    colors: [
      { name: 'Ivory', hex: '#F6F1E7' },
      { name: 'Warm Taupe', hex: '#B4A292' },
    ],
    materials: 'Textured cotton-blend yarn, soft polyfill stuffing',
    dimensions: 'Approx. 19 cm height × 14 cm width (illustrative)',
    isFeatured: false,
    isBestSeller: false,
    isNew: true,
    createdAt: '2026-12-01',
  },

  // Crochet Bags
  {
    id: 'prod-07',
    slug: 'cloud-shoulder-bag',
    name: 'Cloud Shoulder Bag',
    category: 'Crochet Bags',
    categorySlug: 'crochet-bags',
    price: 1499,
    shortDescription: 'Softly gathered cream shoulder bag with a wide, comfortable strap.',
    description:
      'Inspired by quiet morning walks, the Cloud Shoulder Bag features a supple, puffed crochet stitch that holds your daily essentials—phone, notebook, and keys—without losing its gentle silhouette.',
    images: [
      '/images/prod-cloud-bag.jpg',
      '/images/cat-bags.jpg',
      '/images/craft-stitching.jpg',
    ],
    colors: [
      { name: 'Cloud Cream', hex: '#F3ECE1' },
      { name: 'Sage', hex: '#87917A' },
      { name: 'Mocha', hex: '#8A6F5A' },
    ],
    materials: 'Sturdy braided cotton cord yarn, unbleached cotton lining',
    dimensions: 'Approx. 28 cm width × 22 cm height, 26 cm strap drop (illustrative)',
    isFeatured: true,
    isBestSeller: false,
    isNew: true,
    createdAt: '2026-11-22',
  },
  {
    id: 'prod-08',
    slug: 'everyday-crochet-tote',
    name: 'Everyday Crochet Tote',
    category: 'Crochet Bags',
    categorySlug: 'crochet-bags',
    price: 1699,
    shortDescription: 'Roomy market-style crochet tote in warm sand with reinforced handles.',
    description:
      'Designed for books, farmers-market mornings, and weekend cafés, the Everyday Crochet Tote balances airy diamond stitchwork with a dense, durable base and comfortable shoulder straps.',
    images: [
      '/images/prod-everyday-tote.jpg',
      '/images/cat-bags.jpg',
      '/images/craft-materials.jpg',
    ],
    colors: [
      { name: 'Warm Sand', hex: '#D9C5AC' },
      { name: 'Espresso', hex: '#493A33' },
      { name: 'Oatmeal', hex: '#EAE0D2' },
    ],
    materials: '100% heavy-gauge cotton yarn',
    dimensions: 'Approx. 36 cm width × 38 cm height (illustrative)',
    isFeatured: false,
    isBestSeller: true,
    isNew: false,
    createdAt: '2026-09-15',
  },
  {
    id: 'prod-09',
    slug: 'meadow-drawstring-pouch',
    name: 'Meadow Drawstring Pouch',
    category: 'Crochet Bags',
    categorySlug: 'crochet-bags',
    price: 749,
    shortDescription: 'Compact floral-motif drawstring pouch for trinkets, earbuds, or lip balm.',
    description:
      'A sweet little pouch featuring delicate meadow-flower stitching and braided tie cords. Tuck it inside your everyday tote or carry it solo for quick coffee runs.',
    images: [
      '/images/prod-meadow-pouch.jpg',
      '/images/cat-bags.jpg',
      '/images/editorial-gift-banner.jpg',
    ],
    colors: [
      { name: 'Sage & Cream', hex: '#87917A' },
      { name: 'Blush & Ivory', hex: '#D6A49B' },
    ],
    materials: 'Soft mercerized cotton yarn',
    dimensions: 'Approx. 16 cm width × 18 cm height (illustrative)',
    isFeatured: false,
    isBestSeller: false,
    isNew: false,
    createdAt: '2026-10-25',
  },

  // Accessories
  {
    id: 'prod-10',
    slug: 'daisy-keychain',
    name: 'Daisy Keychain',
    category: 'Accessories',
    categorySlug: 'accessories',
    price: 299,
    shortDescription: 'Petite double-sided crochet daisy charm on a brushed brass keyring.',
    description:
      'A cheerful everyday accent for keys, totes, or backpacks. Each Daisy Keychain is tightly stitched in smooth cotton yarn so it keeps its crisp petal shape through daily use.',
    images: [
      '/images/prod-daisy-keychain.jpg',
      '/images/cat-accessories.jpg',
      '/images/craft-materials.jpg',
    ],
    colors: [
      { name: 'Ivory & Honey', hex: '#F3ECE1' },
      { name: 'Blush & Cream', hex: '#E0B4AF' },
      { name: 'Sage & Cream', hex: '#87917A' },
    ],
    materials: 'Combed cotton yarn, antique brass-tone clasp',
    dimensions: 'Approx. 6.5 cm flower diameter (illustrative)',
    isFeatured: true,
    isBestSeller: false,
    isNew: false,
    createdAt: '2026-10-08',
  },
  {
    id: 'prod-11',
    slug: 'soft-bloom-scrunchie',
    name: 'Soft Bloom Scrunchie',
    category: 'Accessories',
    categorySlug: 'accessories',
    price: 349,
    shortDescription: 'Ruffled crochet hair scrunchie that feels gentle on hair and wrists.',
    description:
      'Crocheted around a soft elastic band with a delicate scalloped edge, the Soft Bloom Scrunchie adds subtle handmade texture to low buns and half-up hairstyles.',
    images: [
      '/images/prod-bloom-scrunchie.jpg',
      '/images/cat-accessories.jpg',
      '/images/craft-stitching.jpg',
    ],
    colors: [
      { name: 'Dusty Rose', hex: '#C7968E' },
      { name: 'Oatmeal', hex: '#E5DACB' },
      { name: 'Sage', hex: '#87917A' },
    ],
    materials: 'Lightweight cotton-bamboo yarn, covered elastic core',
    dimensions: 'Approx. 12 cm outer diameter (illustrative)',
    isFeatured: false,
    isBestSeller: false,
    isNew: true,
    createdAt: '2026-11-30',
  },
  {
    id: 'prod-12',
    slug: 'pearl-petal-headband',
    name: 'Pearl Petal Headband',
    category: 'Accessories',
    categorySlug: 'accessories',
    price: 499,
    shortDescription: 'Tie-back open-work crochet bandana headband in airy lace stitches.',
    description:
      'An effortless, breathable crochet kerchief headband with slim tie straps. Designed for sunny afternoons, reading in the garden, or keeping curls softly tucked back.',
    images: [
      '/images/prod-petal-headband.jpg',
      '/images/cat-accessories.jpg',
      '/images/craft-hands.jpg',
    ],
    colors: [
      { name: 'Cream', hex: '#F4EDE2' },
      { name: 'Terracotta', hex: '#B88970' },
      { name: 'Sage', hex: '#87917A' },
    ],
    materials: 'Fine 100% cotton lace-weight yarn',
    dimensions: 'Approx. 34 cm triangle width, 28 cm ties each side (illustrative)',
    isFeatured: false,
    isBestSeller: false,
    isNew: false,
    createdAt: '2026-10-19',
  },

  // Clothing
  {
    id: 'prod-13',
    slug: 'cozy-cardigan',
    name: 'Cozy Cardigan',
    category: 'Clothing',
    categorySlug: 'clothing',
    price: 2899,
    shortDescription: 'Relaxed drop-shoulder crochet cardigan with natural coconut-shell buttons.',
    description:
      'Slowly hand-crocheted for an heirloom feel, the Cozy Cardigan features a comforting textured stitch, generous sleeves, and warm wooden buttons. Effortless over linen dresses or everyday tees.',
    images: [
      '/images/prod-cozy-cardigan.jpg',
      '/images/cat-clothing.jpg',
      '/images/craft-stitching.jpg',
    ],
    colors: [
      { name: 'Oatmeal', hex: '#E8DDD0' },
      { name: 'Warm Clay', hex: '#B88970' },
      { name: 'Sage', hex: '#87917A' },
    ],
    materials: 'Soft cotton-acrylic yarn, natural wooden buttons',
    dimensions: 'Relaxed fit — approx. 56 cm chest width × 54 cm length (illustrative)',
    isFeatured: true,
    isBestSeller: false,
    isNew: false,
    createdAt: '2026-09-28',
  },
  {
    id: 'prod-14',
    slug: 'sunday-crochet-top',
    name: 'Sunday Crochet Top',
    category: 'Clothing',
    categorySlug: 'clothing',
    price: 1899,
    shortDescription: 'Breezy square-neck crochet camisole top with delicate scalloped hem.',
    description:
      'Made for slow Sundays and warm afternoons, this breathable cotton crochet top pairs a clean square neckline with subtle open-work floral motifs along the hem.',
    images: [
      '/images/prod-sunday-top.jpg',
      '/images/cat-clothing.jpg',
      '/images/craft-materials.jpg',
    ],
    colors: [
      { name: 'Ivory', hex: '#F6F0E6' },
      { name: 'Blush', hex: '#DFB6B0' },
    ],
    materials: '100% soft combed cotton yarn',
    dimensions: 'Approx. 46 cm chest width × 44 cm length (illustrative)',
    isFeatured: false,
    isBestSeller: false,
    isNew: true,
    createdAt: '2026-11-15',
  },
  {
    id: 'prod-15',
    slug: 'oatmeal-knit-vest',
    name: 'Oatmeal Layering Vest',
    category: 'Clothing',
    categorySlug: 'clothing',
    price: 1799,
    shortDescription: 'Sleeveless V-neck crochet vest crafted for effortless transitional layering.',
    description:
      'A versatile, softly structured crochet vest with ribbed trim and a relaxed V-neckline. Layer it over crisp cotton shirts for workdays or cozy evenings indoors.',
    images: [
      '/images/prod-oatmeal-vest.jpg',
      '/images/cat-clothing.jpg',
      '/images/craft-hands.jpg',
    ],
    colors: [
      { name: 'Oatmeal', hex: '#E4D8C7' },
      { name: 'Espresso', hex: '#493A33' },
    ],
    materials: 'Soft cotton-wool blend yarn',
    dimensions: 'Approx. 50 cm chest width × 52 cm length (illustrative)',
    isFeatured: false,
    isBestSeller: false,
    isNew: false,
    createdAt: '2026-10-30',
  },

  // Home Decor
  {
    id: 'prod-16',
    slug: 'handmade-daisy-coasters',
    name: 'Handmade Daisy Coasters',
    category: 'Home Decor',
    categorySlug: 'home-decor',
    price: 449,
    shortDescription: 'Set of four absorbent cotton daisy coasters for tea and coffee rituals.',
    description:
      'Bring a gentle touch of spring to your morning coffee table. This set of four thick cotton crochet coasters protects wooden surfaces while adding quiet handmade charm.',
    images: [
      '/images/prod-daisy-coasters.jpg',
      '/images/cat-decor.jpg',
      '/images/craft-materials.jpg',
    ],
    colors: [
      { name: 'Cream & Honey', hex: '#F4EDE2' },
      { name: 'Sage & Cream', hex: '#87917A' },
      { name: 'Terracotta & Cream', hex: '#B88970' },
    ],
    materials: '100% absorbent mercerized cotton yarn (set of 4)',
    dimensions: 'Approx. 11 cm diameter each (illustrative)',
    isFeatured: false,
    isBestSeller: true,
    isNew: false,
    createdAt: '2026-09-10',
  },
  {
    id: 'prod-17',
    slug: 'cozy-crochet-cushion',
    name: 'Cozy Crochet Cushion',
    category: 'Home Decor',
    categorySlug: 'home-decor',
    price: 1399,
    shortDescription: 'Textured waffle-and-bobble crochet cushion cover in warm cream.',
    description:
      'Designed to soften reading chairs and neutral sofas, this handmade cushion cover features rich geometric crochet texture on the front and wooden button closures at the back.',
    images: [
      '/images/prod-cozy-cushion.jpg',
      '/images/cat-decor.jpg',
      '/images/craft-stitching.jpg',
    ],
    colors: [
      { name: 'Cream', hex: '#F3ECE1' },
      { name: 'Sand', hex: '#D5C2AA' },
      { name: 'Sage', hex: '#87917A' },
    ],
    materials: 'Heavyweight cotton yarn cover with wooden buttons (cushion insert included)',
    dimensions: 'Approx. 40 cm × 40 cm square (illustrative)',
    isFeatured: false,
    isBestSeller: false,
    isNew: false,
    createdAt: '2026-10-02',
  },
  {
    id: 'prod-18',
    slug: 'linen-table-runner',
    name: 'Heirloom Table Runner',
    category: 'Home Decor',
    categorySlug: 'home-decor',
    price: 1599,
    shortDescription: 'Open-work botanical crochet table runner with delicate tasseled ends.',
    description:
      'A graceful centerpiece for dining tables and consoles. Hand-worked in breathable natural cotton with subtle lace medallions and soft hand-tied tassels.',
    images: [
      '/images/prod-table-runner.jpg',
      '/images/cat-decor.jpg',
      '/images/editorial-gift-banner.jpg',
    ],
    colors: [
      { name: 'Natural Cream', hex: '#EFE6D8' },
      { name: 'Warm Sand', hex: '#D8C5AD' },
    ],
    materials: '100% natural unbleached cotton cord',
    dimensions: 'Approx. 140 cm length × 34 cm width (illustrative)',
    isFeatured: false,
    isBestSeller: false,
    isNew: true,
    createdAt: '2026-12-03',
  },
];

export function formatPriceINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function getProductsByCategorySlug(categorySlug) {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(limit = 6) {
  return products.filter((p) => p.isFeatured).slice(0, limit);
}

export function getBestSellerProducts(limit = 4) {
  return products.filter((p) => p.isBestSeller).slice(0, limit);
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return [];
  const sameCategory = products.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = products.filter(
    (p) => p.categorySlug !== product.categorySlug && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}
