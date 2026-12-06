/**
 * Gift Shop — celebration gifts catalog
 */

export const CATEGORIES = [
  {
    id: 'birthday',
    label: 'Birthday',
    blurb: 'Bright little rituals for another trip around the sun.',
    image: '/images/products/birthday-bloom-box-1.jpg',
  },
  {
    id: 'anniversary',
    label: 'Anniversary',
    blurb: 'Keepsakes for the years you have built together.',
    image: '/images/products/star-map-1.jpg',
  },
  {
    id: 'wedding',
    label: 'Wedding',
    blurb: 'Heirlooms for the day everything begins.',
    image: '/images/products/wedding-frame-1.jpg',
  },
  {
    id: 'graduation',
    label: 'Graduation',
    blurb: 'For the next chapter and the one who earned it.',
    image: '/images/products/leather-journal-1.jpg',
  },
  {
    id: 'friendship',
    label: 'Friendship',
    blurb: 'Small, honest tokens for your favourite people.',
    image: '/images/products/friendship-bracelets-1.jpg',
  },
  {
    id: 'thank-you',
    label: 'Thank You',
    blurb: 'Gratitude, wrapped with care.',
    image: '/images/products/thank-you-tea-1.jpg',
  },
]

export const RIBBON_COLORS = [
  { id: 'clay', label: 'Clay', hex: '#B5643C' },
  { id: 'sand', label: 'Sand', hex: '#D8C3A5' },
  { id: 'charcoal', label: 'Charcoal', hex: '#2A2724' },
  { id: 'blush', label: 'Blush', hex: '#E7B8A8' },
  { id: 'sage', label: 'Sage', hex: '#8E9C80' },
]

const reviewPool = {
  a: { name: 'Nusrat J.', rating: 5, text: 'Packaging alone made her tear up. The quality is genuinely premium.' },
  b: { name: 'Arif H.', rating: 5, text: 'Ordered on Tuesday, delivered Thursday in Dhaka. Exactly like the photos.' },
  c: { name: 'Tasnia R.', rating: 4, text: 'Beautiful finish. I wish there were even more colour options!' },
  d: { name: 'Sabbir K.', rating: 5, text: 'The personalization was spelled perfectly and looked elegant.' },
  e: { name: 'Mehjabin S.', rating: 5, text: 'Third time ordering from Gift Shop. Never disappoints.' },
  f: { name: 'Rafi A.', rating: 4, text: 'Lovely gift, arrived well protected. Would recommend.' },
}

export const products = [
  {
    id: 'memory-box',
    name: 'Keepsake Memory Box',
    price: 2490,
    category: 'birthday',
    previewType: 'memory-box',
    badge: 'Bestseller',
    inStock: true,
    tagline: 'A linen box for notes, photos and tiny treasures.',
    description:
      'Our signature keepsake box is wrapped in soft oatmeal linen and finished with a silk ribbon. It arrives ready to fill with polaroids, handwritten notes and the small objects that tell your story — and it is sturdy enough to last for decades on a shelf.',
    details: [
      'Linen-wrapped rigid board, 26 × 20 × 9 cm',
      'Personalized name card set inside the lid',
      'Includes 10 blank memory cards and a ribbon',
    ],
    care: 'Keep away from direct sunlight and moisture. Brush linen gently with a dry cloth.',
    includes: ['Keepsake box', '10 memory cards', 'Silk ribbon', 'Gift tag'],
    images: ['/images/products/memory-box-1.jpg', '/images/products/memory-box-2.jpg'],
    variants: [
      { id: 'oat', label: 'Oatmeal', hex: '#D9CDBA' },
      { id: 'clay', label: 'Clay', hex: '#B5643C' },
      { id: 'sage', label: 'Sage', hex: '#8E9C80' },
    ],
    reviews: [reviewPool.a, reviewPool.b, reviewPool.e],
    defaultWish: 'Happy Birthday — may this year feel soft and bright.',
  },
  {
    id: 'polaroid-strip',
    name: 'Polaroid Photo Strip',
    price: 1290,
    category: 'friendship',
    previewType: 'polaroid',
    inStock: true,
    tagline: 'Three frames, one caption, endless inside jokes.',
    description:
      'Send us three favourite photos and we print them on thick matte instant-style stock, clip them with tiny wooden pegs to natural jute twine and add a caption card in your words. Simple, warm and perfect above a desk.',
    details: [
      'Three 8.8 × 10.7 cm matte prints',
      '60 cm jute twine with wooden pegs',
      'Hand-cut kraft caption card',
    ],
    care: 'Avoid humidity. Wipe prints gently with a dry microfiber cloth.',
    includes: ['3 photo prints', 'Jute twine', 'Wooden pegs', 'Caption card'],
    images: ['/images/products/polaroid-strip-1.jpg', '/images/products/polaroid-strip-2.jpg'],
    variants: [
      { id: 'classic', label: 'Classic white', hex: '#F5F2EC' },
      { id: 'cream', label: 'Warm cream', hex: '#EADFCB' },
    ],
    reviews: [reviewPool.c, reviewPool.f],
    defaultWish: 'Us, always — in soft light and loud laughter.',
  },
  {
    id: 'song-plaque',
    name: 'Song Lyric Plaque',
    price: 2190,
    category: 'anniversary',
    previewType: 'plaque',
    badge: 'New',
    inStock: true,
    tagline: 'Your song, printed on clear acrylic.',
    description:
      'A crystal-clear acrylic plaque printed with a music-player layout of the song that means the most — album art, title and a dedication line — standing on a solid walnut base. It catches the light beautifully on a bedside table.',
    details: [
      '5 mm cast acrylic, 15 × 20 cm',
      'Solid walnut stand with oil finish',
      'UV printed for fade-resistant colour',
    ],
    care: 'Clean acrylic with a soft cloth and water only. Avoid alcohol-based cleaners.',
    includes: ['Acrylic plaque', 'Walnut stand', 'Dedication card'],
    images: ['/images/products/song-plaque-1.jpg', '/images/products/song-plaque-2.jpg'],
    variants: [
      { id: 'walnut', label: 'Walnut base', hex: '#6B4A33' },
      { id: 'oak', label: 'Oak base', hex: '#C9A97F' },
    ],
    reviews: [reviewPool.d, reviewPool.a, reviewPool.f],
    defaultWish: 'This will always be our song.',
  },
  {
    id: 'wish-scroll',
    name: 'Graduation Wish Scroll',
    price: 990,
    category: 'graduation',
    previewType: 'scroll',
    inStock: true,
    tagline: 'A sealed wish for the next chapter.',
    description:
      'A hand-lettered parchment scroll with your message for the graduate, tied with a silk ribbon and tucked into a kraft keepsake tube with a tassel charm. A gift they will unroll again on every milestone after this one.',
    details: [
      'Archival cotton parchment, A4',
      'Calligraphy-style lettering of your wish',
      'Kraft tube with tassel charm',
    ],
    care: 'Store rolled inside its tube. Keep dry.',
    includes: ['Wish scroll', 'Silk ribbon', 'Kraft tube', 'Tassel charm'],
    images: ['/images/products/wish-scroll-1.jpg', '/images/products/wish-scroll-2.jpg'],
    variants: [
      { id: 'clay', label: 'Clay ribbon', hex: '#B5643C' },
      { id: 'navy', label: 'Navy ribbon', hex: '#25324A' },
      { id: 'gold', label: 'Gold ribbon', hex: '#BC9454' },
    ],
    reviews: [reviewPool.e, reviewPool.b],
    defaultWish: 'You did it — go write the next beautiful page.',
  },
  {
    id: 'countdown-candle',
    name: 'Countdown Candle',
    price: 1690,
    category: 'anniversary',
    previewType: 'candle',
    inStock: true,
    tagline: 'Soy wax, amber glass, your words on the label.',
    description:
      'A hand-poured soy candle in amber glass with a wooden lid and a minimal cream label carrying your message. Notes of sandalwood, fig and warm vanilla burn cleanly for about 45 hours of slow evenings.',
    details: [
      '220 g natural soy wax, cotton wick',
      'Approx. 45 hour burn time',
      'Reusable amber glass jar with wooden lid',
    ],
    care: 'Trim wick to 5 mm before each burn. Never leave a burning candle unattended.',
    includes: ['Soy candle', 'Wooden lid', 'Custom label', 'Matches'],
    images: ['/images/products/countdown-candle-1.jpg', '/images/products/countdown-candle-2.jpg'],
    variants: [
      { id: 'sandalwood', label: 'Sandalwood & fig', hex: '#A0703F' },
      { id: 'rose', label: 'Rose & oud', hex: '#B97A72' },
      { id: 'linen', label: 'Fresh linen', hex: '#E5DED2' },
    ],
    reviews: [reviewPool.a, reviewPool.c, reviewPool.d],
    defaultWish: 'Counting down to us.',
  },
  {
    id: 'wax-seal-kit',
    name: 'Wax Seal Kit',
    price: 1890,
    category: 'thank-you',
    previewType: 'wax-seal',
    inStock: true,
    tagline: 'Seal every letter with your own mark.',
    description:
      'Everything you need to finish letters and gift wrap like a boutique: a brass seal engraved with your initial, two colours of sealing wax, a melting spoon and cream envelopes, presented in a kraft box.',
    details: [
      '25 mm brass seal with beechwood handle',
      'Custom single-letter engraving',
      '6 wax sticks, melting spoon, 5 envelopes',
    ],
    care: 'Wipe brass head after use. Store wax away from heat.',
    includes: ['Brass seal', '6 wax sticks', 'Melting spoon', '5 envelopes'],
    images: ['/images/products/wax-seal-kit-1.jpg', '/images/products/wax-seal-kit-2.jpg'],
    variants: [
      { id: 'clay', label: 'Clay wax', hex: '#B5643C' },
      { id: 'cream', label: 'Cream wax', hex: '#EADFCB' },
      { id: 'forest', label: 'Forest wax', hex: '#3F5641' },
    ],
    reviews: [reviewPool.b, reviewPool.e],
    defaultWish: 'Sealed with love — open slowly.',
  },
  {
    id: 'birthday-bloom-box',
    name: 'Birthday Bloom Box',
    price: 2890,
    category: 'birthday',
    badge: 'Bestseller',
    inStock: true,
    tagline: 'Preserved flowers that stay beautiful for a year.',
    description:
      'A round cream hatbox brimming with preserved roses, bunny tails and pampas in peach and clay tones. No water, no wilting — just a soft bouquet that keeps the birthday feeling going for months.',
    details: [
      '18 cm round hatbox with lid',
      'Preserved roses, bunny tails and pampas',
      'Lasts up to 12 months indoors',
    ],
    care: 'Do not water. Keep out of direct sunlight and away from humidity.',
    includes: ['Hatbox', 'Preserved flowers', 'Name tag', 'Message card'],
    images: ['/images/products/birthday-bloom-box-1.jpg', '/images/products/birthday-bloom-box-2.jpg'],
    variants: [
      { id: 'peach', label: 'Peach', hex: '#E9B79A' },
      { id: 'blush', label: 'Blush', hex: '#E7B8A8' },
      { id: 'ivory', label: 'Ivory', hex: '#EFE7DA' },
    ],
    reviews: [reviewPool.e, reviewPool.a, reviewPool.c],
    defaultWish: 'Another year of you — the world is lucky.',
  },
  {
    id: 'wedding-frame',
    name: 'Engraved Wedding Frame',
    price: 3290,
    category: 'wedding',
    inStock: true,
    tagline: 'Natural oak with your names and date, engraved.',
    description:
      'A solid oak frame with your names and wedding date laser-engraved along the lower border. Made to hold your favourite photo from the day and to become one of those objects that quietly outlives every trend.',
    details: [
      'Solid European oak, fits 5 × 7 in photo',
      'Laser engraving of names and date',
      'Stands upright or hangs on the wall',
    ],
    care: 'Dust with a dry cloth. Avoid direct water on the wood.',
    includes: ['Oak frame', 'Glass front', 'Engraving', 'Gift box'],
    images: ['/images/products/wedding-frame-1.jpg', '/images/products/wedding-frame-2.jpg'],
    variants: [
      { id: 'oak', label: 'Natural oak', hex: '#C9A97F' },
      { id: 'walnut', label: 'Walnut', hex: '#6B4A33' },
    ],
    reviews: [reviewPool.d, reviewPool.b],
    defaultWish: 'Rafi & Nusrat · 14.02.2026',
  },
  {
    id: 'vow-books',
    name: 'Vow Book Set',
    price: 1990,
    category: 'wedding',
    badge: 'New',
    inStock: true,
    tagline: 'Two linen-bound books for the words that matter.',
    description:
      'A pair of pocket-sized vow books bound in cream and sage linen with delicate gold foil detail, tied together with silk ribbon. Write your vows, read them on the day, then keep them side by side forever.',
    details: [
      'A6 size, 48 lined ivory pages each',
      'Gold foil detail on linen covers',
      'Silk ribbon and gold gel pen included',
    ],
    care: 'Store flat and dry. Linen covers can be brushed gently.',
    includes: ['2 vow books', 'Silk ribbon', 'Gold pen'],
    images: ['/images/products/vow-books-1.jpg', '/images/products/vow-books-2.jpg'],
    variants: [
      { id: 'cream-sage', label: 'Cream & sage', hex: '#8E9C80' },
      { id: 'cream-blush', label: 'Cream & blush', hex: '#E7B8A8' },
    ],
    reviews: [reviewPool.a, reviewPool.f],
    defaultWish: 'Today, tomorrow and every ordinary day after.',
  },
  {
    id: 'thank-you-tea',
    name: 'Thank You Tea Set',
    price: 1590,
    category: 'thank-you',
    inStock: true,
    tagline: 'Three loose-leaf teas and a note of gratitude.',
    description:
      'A kraft gift box holding three matte tins of loose-leaf tea — a bright Sylhet green, a malty breakfast black and a calming chamomile blend — with a beech tea scoop and a folded card for your thank-you note.',
    details: [
      '3 × 50 g loose-leaf tea tins',
      'Sourced from Sylhet tea gardens',
      'Beechwood scoop and message card',
    ],
    care: 'Store tins sealed in a cool, dry place. Best within 12 months.',
    includes: ['3 tea tins', 'Wooden scoop', 'Message card', 'Gift box'],
    images: ['/images/products/thank-you-tea-1.jpg', '/images/products/thank-you-tea-2.jpg'],
    variants: [
      { id: 'classic', label: 'Classic trio', hex: '#B5643C' },
      { id: 'calm', label: 'Calm trio', hex: '#8E9C80' },
    ],
    reviews: [reviewPool.b, reviewPool.c],
    defaultWish: 'Thank you for everything — truly.',
  },
  {
    id: 'leather-journal',
    name: 'Engraved Leather Journal',
    price: 2290,
    category: 'graduation',
    badge: 'Bestseller',
    inStock: true,
    tagline: 'Full-grain leather, debossed with their initials.',
    description:
      'A full-grain tan leather journal with a wrap strap and debossed initials on the cover, paired with a weighted brass pen. It softens and darkens with every year of use — just like the best stories.',
    details: [
      'Full-grain leather cover, A5',
      '200 pages of 100 gsm ivory paper',
      'Debossed initials, brass pen included',
    ],
    care: 'Condition leather occasionally with a neutral balm. Keep dry.',
    includes: ['Leather journal', 'Brass pen', 'Gift sleeve'],
    images: ['/images/products/leather-journal-1.jpg', '/images/products/leather-journal-2.jpg'],
    variants: [
      { id: 'tan', label: 'Tan', hex: '#A8703F' },
      { id: 'espresso', label: 'Espresso', hex: '#4A3324' },
    ],
    reviews: [reviewPool.d, reviewPool.e, reviewPool.f],
    defaultWish: 'For every big idea still ahead of you.',
  },
  {
    id: 'friendship-bracelets',
    name: 'Friendship Bracelet Duo',
    price: 2690,
    category: 'friendship',
    inStock: true,
    tagline: 'Two dainty gold bracelets — one for you, one for them.',
    description:
      'A matching pair of dainty 18k gold-plated chain bracelets with tiny charms, presented on a cream card inside a kraft jewellery box. Personalize the card so every time they glance at their wrist, they remember who has their back.',
    details: [
      '18k gold-plated stainless steel',
      'Adjustable 16–20 cm length',
      'Tarnish and water resistant',
    ],
    care: 'Remove before swimming. Polish gently with a soft cloth.',
    includes: ['2 bracelets', 'Message card', 'Jewellery box'],
    images: ['/images/products/friendship-bracelets-1.jpg', '/images/products/friendship-bracelets-2.jpg'],
    variants: [
      { id: 'gold', label: 'Gold', hex: '#C9A45C' },
      { id: 'silver', label: 'Silver', hex: '#BFC1C2' },
      { id: 'rose', label: 'Rose gold', hex: '#D4A08A' },
    ],
    reviews: [reviewPool.c, reviewPool.a],
    defaultWish: 'Two of a kind, wherever we are.',
  },
  {
    id: 'ceramic-mug',
    name: 'Hand-lettered Ceramic Mug',
    price: 1190,
    category: 'thank-you',
    inStock: true,
    tagline: 'Speckled stoneware with a little heart.',
    description:
      'A speckled stoneware mug with a clay glazed rim and a small hand-painted heart, glazed and fired in small batches. Every one is slightly different — which is exactly the point.',
    details: [
      '350 ml speckled stoneware',
      'Hand-painted heart, food-safe glaze',
      'Dishwasher and microwave safe',
    ],
    care: 'Dishwasher safe. Avoid sudden temperature changes.',
    includes: ['Ceramic mug', 'Gift box', 'Message card'],
    images: ['/images/products/ceramic-mug-1.jpg', '/images/products/ceramic-mug-2.jpg'],
    variants: [
      { id: 'clay', label: 'Clay rim', hex: '#B5643C' },
      { id: 'sage', label: 'Sage rim', hex: '#8E9C80' },
      { id: 'charcoal', label: 'Charcoal rim', hex: '#2A2724' },
    ],
    reviews: [reviewPool.f, reviewPool.e],
    defaultWish: 'For the mornings you make better.',
  },
  {
    id: 'star-map',
    name: 'Star Map Print',
    price: 2590,
    category: 'anniversary',
    inStock: false,
    tagline: 'The sky exactly as it was on your night.',
    description:
      'A museum-grade print of the stars above any place and date you choose — where you met, got engaged or said yes — set in a thin natural oak frame with a cream mat and a line of your own words.',
    details: [
      'Giclée print on 230 gsm archival paper',
      'Thin oak frame, 30 × 40 cm with mat',
      'Custom location, date and caption',
    ],
    care: 'Hang away from direct sunlight to preserve colour.',
    includes: ['Framed print', 'Hanging kit', 'Certificate card'],
    images: ['/images/products/star-map-1.jpg', '/images/products/star-map-2.jpg'],
    variants: [
      { id: 'navy', label: 'Midnight navy', hex: '#1F2A44' },
      { id: 'charcoal', label: 'Charcoal', hex: '#2A2724' },
    ],
    reviews: [reviewPool.a, reviewPool.d, reviewPool.b],
    defaultWish: 'Under these stars, everything began.',
  },
]

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id)
}

export function averageRating(product) {
  if (!product.reviews?.length) return 0
  return product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
}
