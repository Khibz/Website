/* ==========================================================================
   KHIBZ — STORE CATALOGUE
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to manage the shop.
   Everything here is SAMPLE content: change names, prices, stock, sizes,
   colours, descriptions and images to match your real inventory.

   IMAGES
   - `img` can be either:
       * an Unsplash photo id, e.g. "1571908599407-cdb918ed83bf"
       * a path to your own photo, e.g. "assets/images/products/noor-1.jpg"
       * any full https:// image URL
   - Optional crop hints (Unsplash images only):
       fx / fy = focal point (0–1), z = zoom (1 = no zoom)

   PRICES are whole numbers in the currency set in SETTINGS.
   `compareAt` = original price before discount (leave out if not on sale).

   STOCK is per size. 0 = sold out in that size.
   ========================================================================== */

window.KHIBZ_SETTINGS = {
  brand: "KHIBZ",
  tagline: "The Philosophy of Modern Modesty.",
  currency: "Rs.",
  locale: "en-PK",

  announcement: "Complimentary delivery on orders above Rs. 10,000 across Pakistan",

  deliveryFee: 250,            // flat delivery charge
  freeDeliveryFrom: 10000,     // set to 0 to always charge delivery

  // Contact placeholders — replace with real details
  whatsapp: "923000000000",    // international format, digits only
  email: "Umekhiba@gmail.com",
  phone: "+92 300 0000000",
  city: "Lahore, Pakistan",
  instagram: "khibz",          // handle without @
  instagramUrl: "https://instagram.com/khibz",

  // Shows a small "sample product" note on product pages until real stock is added
  showSampleNotice: true,

  sizes: ["XS", "S", "M", "L", "XL"]
};

/* -------------------------------------------------------------------------- */
/* COLLECTIONS                                                                 */
/* -------------------------------------------------------------------------- */
window.KHIBZ_COLLECTIONS = [
  {
    slug: "contemporary-kurtas",
    name: "Contemporary Kurtas",
    short: "Kurtas",
    intro: "Clean lines and considered necklines. The kurta, pared back for every day.",
    img: "1604436607823-d721dfe2df46", fy: 0.38
  },
  {
    slug: "modern-shalwar-kameez",
    name: "Modern Shalwar Kameez",
    short: "Shalwar Kameez",
    intro: "The three-piece suit, recut with a straighter shoulder and a lighter hand.",
    img: "1773439878338-c61b0fe9ed48", fy: 0.4
  },
  {
    slug: "co-ord-sets",
    name: "Co-ord Sets",
    short: "Co-ords",
    intro: "Matching tops and trousers that move from errands to evening without a change.",
    img: "1766994063823-ed214f883548", fy: 0.45
  },
  {
    slug: "wide-leg-trousers",
    name: "Wide-Leg Trousers",
    short: "Trousers",
    intro: "Fluid, generous trousers that sit as easily under a kurta as on their own.",
    img: "1733209484732-6b094322a89f", fy: 0.7
  },
  {
    slug: "traditional-reimagined",
    name: "Traditional Silhouettes, Reimagined",
    short: "Reimagined",
    intro: "Anarkalis, kalidars and chikan work — familiar shapes, read through a modern eye.",
    img: "1756483510820-4b9302a27556", fy: 0.35
  },
  {
    slug: "occasion-wear",
    name: "Occasion Wear",
    short: "Occasion",
    intro: "For mehndis, dinners and the evenings that ask for a little more.",
    img: "1571908599407-cdb918ed83bf", fy: 0.45
  }
];

/* -------------------------------------------------------------------------- */
/* PRODUCTS                                                                    */
/* -------------------------------------------------------------------------- */
window.KHIBZ_PRODUCTS = [
  {
    id: "noor-embroidered-kurta",
    name: "Noor Embroidered Kurta",
    collections: ["contemporary-kurtas"],
    price: 7950,
    compareAt: 9350,
    isNew: true,
    colors: [
      { name: "Powder Blue", hex: "#A9CBD0" },
      { name: "Ivory", hex: "#EFE7DA" }
    ],
    stock: { XS: 3, S: 6, M: 4, L: 2, XL: 0 },
    images: [
      { img: "1604436607823-d721dfe2df46", fy: 0.4 },
      { img: "1604436607823-d721dfe2df46", fx: 0.52, fy: 0.55, z: 1.8 },
      { img: "1604436607823-d721dfe2df46", fx: 0.6, fy: 0.42, z: 2.4 }
    ],
    description:
      "A straight-cut kurta with a V-neckline and an all-over lattice of tonal embroidery. Three-quarter sleeves finish with a soft scalloped edge. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "shahi-paisley-kurta",
    name: "Shahi Paisley Kurta",
    collections: ["contemporary-kurtas"],
    price: 6450,
    isNew: true,
    colors: [{ name: "Mulberry", hex: "#8E2A4E" }],
    stock: { XS: 2, S: 4, M: 5, L: 3, XL: 2 },
    images: [
      { img: "1763559046515-1b98e82bc6d4", fy: 0.45 },
      { img: "1763559046515-1b98e82bc6d4", fx: 0.55, fy: 0.6, z: 1.9 },
      { img: "1763559046515-1b98e82bc6d4", fx: 0.5, fy: 0.42, z: 2.6 }
    ],
    description:
      "An easy, relaxed kurta in a large-scale paisley with a band collar and a short button placket. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "zarin-chikan-kurta",
    name: "Zarin Chikan Kurta",
    collections: ["contemporary-kurtas", "modern-shalwar-kameez", "traditional-reimagined"],
    price: 8900,
    colors: [{ name: "Wine", hex: "#5E1A2B" }],
    stock: { XS: 0, S: 2, M: 3, L: 3, XL: 1 },
    images: [
      { img: "1708534419572-6e6614a53ca1", fy: 0.55 },
      { img: "1708534246055-d7b149acb731", fy: 0.55 },
      { img: "1708534419572-6e6614a53ca1", fx: 0.52, fy: 0.62, z: 2.2 }
    ],
    description:
      "A sheer kurta with white thread-work tracing the neckline, sleeves and hem, worn over a slip. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "mehr-three-piece",
    name: "Mehr Three-Piece Suit",
    collections: ["modern-shalwar-kameez"],
    price: 12500,
    compareAt: 14700,
    isNew: true,
    colors: [{ name: "Dove Grey", hex: "#9C9AA0" }],
    stock: { XS: 2, S: 3, M: 3, L: 2, XL: 2 },
    images: [
      { img: "1773439878338-c61b0fe9ed48", fy: 0.55 },
      { img: "1773439878338-c61b0fe9ed48", fx: 0.52, fy: 0.5, z: 1.8 },
      { img: "1773439878338-c61b0fe9ed48", fx: 0.6, fy: 0.7, z: 2.0 }
    ],
    description:
      "Kameez, straight trouser and dupatta. The kameez carries contrast black embroidery at the front panel and cuffs, matched to a sheer black dupatta. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "sahar-velvet-kalidar",
    name: "Sahar Velvet Kalidar",
    collections: ["traditional-reimagined", "occasion-wear"],
    price: 18900,
    colors: [{ name: "Midnight", hex: "#1E2F5C" }],
    stock: { XS: 1, S: 2, M: 2, L: 1, XL: 0 },
    images: [
      { img: "1756483510820-4b9302a27556", fy: 0.4 },
      { img: "1756483510820-4b9302a27556", fx: 0.5, fy: 0.42, z: 2.0 },
      { img: "1756483510820-4b9302a27556", fx: 0.3, fy: 0.68, z: 2.4 }
    ],
    description:
      "A long, flared kalidar with a fitted bodice. A floral yoke, cuffs and hem are worked in silver thread. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "gul-printed-co-ord",
    name: "Gul Printed Co-ord",
    collections: ["co-ord-sets"],
    price: 8450,
    isNew: true,
    colors: [{ name: "Ink Floral", hex: "#25304A" }],
    stock: { XS: 4, S: 5, M: 6, L: 4, XL: 3 },
    images: [
      { img: "1766994063823-ed214f883548", fy: 0.45 },
      { img: "1766994063823-ed214f883548", fx: 0.55, fy: 0.42, z: 1.9 },
      { img: "1766994063823-ed214f883548", fx: 0.55, fy: 0.75, z: 1.9 }
    ],
    description:
      "A short, band-collar tunic and a matching straight trouser in a deep floral print. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "ikat-co-ord",
    name: "Ikat Co-ord Set",
    collections: ["co-ord-sets"],
    price: 7950,
    compareAt: 9950,
    colors: [{ name: "Saffron Ikat", hex: "#D8613C" }],
    stock: { XS: 2, S: 0, M: 3, L: 4, XL: 2 },
    images: [
      { img: "1769063382610-6be8acb7552f", fy: 0.5 },
      { img: "1769063382610-6be8acb7552f", fx: 0.48, fy: 0.45, z: 1.9 },
      { img: "1769063382610-6be8acb7552f", fx: 0.48, fy: 0.75, z: 2.1 }
    ],
    description:
      "A relaxed shirt-tunic and wide trouser in a bold ikat-style print. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "saba-pleated-set",
    name: "Saba Pleated Set",
    collections: ["co-ord-sets", "wide-leg-trousers"],
    price: 9750,
    isNew: true,
    colors: [
      { name: "Blush", hex: "#EFC2B3" },
      { name: "Sand", hex: "#D9C8B0" }
    ],
    stock: { XS: 3, S: 4, M: 4, L: 2, XL: 1 },
    images: [
      { img: "1733209484732-6b094322a89f", fy: 0.5 },
      { img: "1733209484732-6b094322a89f", fx: 0.53, fy: 0.42, z: 2.0 },
      { img: "1733209484732-6b094322a89f", fx: 0.5, fy: 0.78, z: 2.2 }
    ],
    description:
      "A notch-neck kurta with embroidered sleeves, paired with a finely pleated wide-leg trouser. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "pleated-wide-leg-trouser",
    name: "Pleated Wide-Leg Trouser",
    collections: ["wide-leg-trousers"],
    price: 4250,
    colors: [
      { name: "Blush", hex: "#EFC2B3" },
      { name: "Ivory", hex: "#EFE7DA" },
      { name: "Charcoal", hex: "#2E2A27" }
    ],
    stock: { XS: 5, S: 8, M: 8, L: 6, XL: 4 },
    images: [
      { img: "1733209484732-6b094322a89f", fx: 0.5, fy: 0.78, z: 2.2 },
      { img: "1733209484732-6b094322a89f", fy: 0.6 }
    ],
    description:
      "A high-rise, wide-leg trouser with narrow pressed pleats and a lace-trimmed hem. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "straight-printed-trouser",
    name: "Printed Straight Trouser",
    collections: ["wide-leg-trousers"],
    price: 3850,
    compareAt: 4500,
    colors: [{ name: "Ink Floral", hex: "#25304A" }],
    stock: { XS: 3, S: 5, M: 0, L: 4, XL: 3 },
    images: [
      { img: "1766994063823-ed214f883548", fx: 0.55, fy: 0.78, z: 2.0 },
      { img: "1766994063823-ed214f883548", fy: 0.55 }
    ],
    description:
      "An easy, straight-leg trouser in the Gul floral print. Wear it with the matching tunic or a plain kurta. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "noorjahan-anarkali",
    name: "Noorjahan Anarkali",
    collections: ["occasion-wear", "traditional-reimagined"],
    price: 28500,
    colors: [{ name: "Champagne", hex: "#D8C6A8" }],
    stock: { XS: 1, S: 2, M: 1, L: 1, XL: 0 },
    images: [
      { img: "1571908599407-cdb918ed83bf", fy: 0.5 },
      { img: "1571908599407-cdb918ed83bf", fx: 0.52, fy: 0.42, z: 2.0 },
      { img: "1571908599407-cdb918ed83bf", fx: 0.5, fy: 0.78, z: 2.0 }
    ],
    description:
      "A floor-length anarkali with an open front, lattice and floral embroidery, and a sheer embroidered dupatta. Sample description — replace with the real fabric, fit and care details."
  },
  {
    id: "firoza-formal",
    name: "Firoza Formal",
    collections: ["occasion-wear"],
    price: 34000,
    compareAt: 38000,
    colors: [{ name: "Peacock", hex: "#1F6F86" }],
    stock: { XS: 0, S: 1, M: 2, L: 1, XL: 1 },
    images: [
      { img: "1747847470930-4b672079da40", fy: 0.45 },
      { img: "1747847470930-4b672079da40", fx: 0.58, fy: 0.45, z: 1.9 },
      { img: "1747847470930-4b672079da40", fx: 0.45, fy: 0.8, z: 2.0 }
    ],
    description:
      "A heavily embellished formal with a fitted bodice, flared skirt and matching dupatta. Sample description — replace with the real fabric, fit and care details."
  }
];

/* -------------------------------------------------------------------------- */
/* SITE IMAGERY (non-product) — homepage, story, instagram                     */
/* -------------------------------------------------------------------------- */
window.KHIBZ_MEDIA = {
  hero: { img: "1571908599407-cdb918ed83bf", fy: 0.42 },
  campaign: [
    { img: "1708534246055-d7b149acb731", fy: 0.55 },
    { img: "1773439878338-c61b0fe9ed48", fy: 0.5 }
  ],
  story: { img: "1763559046515-1b98e82bc6d4", fy: 0.4 },
  storyHero: { img: "1756483510820-4b9302a27556", fy: 0.4 },
  storyPage: [
    { img: "1708534419572-6e6614a53ca1", fy: 0.55 },
    { img: "1733209484732-6b094322a89f", fy: 0.5 },
    { img: "1747847470930-4b672079da40", fy: 0.4 }
  ],
  instagram: [
    { img: "1763559046515-1b98e82bc6d4", fy: 0.35 },
    { img: "1773439878338-c61b0fe9ed48", fy: 0.45 },
    { img: "1766994063823-ed214f883548", fy: 0.45 },
    { img: "1756483510820-4b9302a27556", fy: 0.3 },
    { img: "1733209484732-6b094322a89f", fy: 0.45 },
    { img: "1708534246055-d7b149acb731", fy: 0.55 }
  ]
};
