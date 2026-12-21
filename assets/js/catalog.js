/* ==========================================================================
   KHIBZ — STORE CATALOGUE
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to manage the shop.
   Change names, prices, stock, sizes, colours, descriptions and images here.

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
  whatsapp: "923132954863",    // international format, digits only
  email: "Umekhiba@gmail.com",
  phone: "0313 2954863",
  city: "Sukkur, Pakistan",
  instagram: "khibz",          // handle without @
  instagramUrl: "https://instagram.com/khibz",

  // Shows a small "sample product" note on product pages until real stock is added
  showSampleNotice: false,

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
    img: "assets/images/products/gul-e-sindh-shirt-1.jpg"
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
    img: "assets/images/products/shatranj-print-co-ord-1.jpg"
  },
  {
    slug: "wide-leg-trousers",
    name: "Wide-Leg Trousers",
    short: "Trousers",
    intro: "Fluid, generous trousers that sit as easily under a kurta as on their own.",
    img: "assets/images/products/dhoop-chhaon-ombre-set-1.jpg"
  },
  {
    slug: "traditional-reimagined",
    name: "Traditional Silhouettes, Reimagined",
    short: "Reimagined",
    intro: "Anarkalis, kalidars and chikan work — familiar shapes, read through a modern eye.",
    img: "assets/images/products/jamuni-cape-gown-1.jpg"
  },
  {
    slug: "occasion-wear",
    name: "Occasion Wear",
    short: "Occasion",
    intro: "For mehndis, dinners and the evenings that ask for a little more.",
    img: "assets/images/products/sage-bloom-dress-1.jpg"
  }
];

/* -------------------------------------------------------------------------- */
/* PRODUCTS                                                                    */
/* -------------------------------------------------------------------------- */
window.KHIBZ_PRODUCTS = [
  {
    id: "sage-bloom-dress",
    name: "Sage Bloom Dress",
    collections: ["occasion-wear"],
    price: 24500,
    isNew: true,
    colors: [{ name: "Sage & Olive", hex: "#A9BD8C" }],
    stock: { XS: 1, S: 2, M: 2, L: 1, XL: 1 },
    images: [
      { img: "assets/images/products/sage-bloom-dress-1.jpg" },
      { img: "assets/images/products/sage-bloom-dress-2.jpg" }
    ],
    description:
      "A sculpted two-tone dress, split down the centre in olive and soft sage. The structured bodice has a sweetheart neckline edged with a hand-braided trim, and a matching tie defines the waist. Below, the skirt is gathered and draped into soft, voluminous folds that end in a bubble hem."
  },
  {
    id: "noor-e-shab-velvet-gown",
    name: "Noor-e-Shab Velvet Gown",
    collections: ["occasion-wear"],
    price: 38000,
    isNew: true,
    colors: [{ name: "Midnight Black", hex: "#1A1A1C" }],
    stock: { XS: 1, S: 1, M: 2, L: 1, XL: 0 },
    images: [
      { img: "assets/images/products/noor-e-shab-gown-2.jpg" },
      { img: "assets/images/products/noor-e-shab-gown-1.jpg" }
    ],
    description:
      "A statement gown in deep black velvet. A dramatic sculptural sweep rises from the waist over one shoulder like a fan, framing a fitted, strapped bodice. A gathered peplum flows into a full-length skirt for a silhouette made to be noticed."
  },
  {
    id: "jamuni-cape-gown",
    name: "Purple Cape Gown",
    collections: ["occasion-wear", "traditional-reimagined"],
    price: 42000,
    isNew: true,
    colors: [{ name: "Royal Purple", hex: "#4B2C8C" }],
    stock: { XS: 1, S: 2, M: 2, L: 1, XL: 1 },
    images: [
      { img: "assets/images/products/jamuni-cape-gown-1.jpg" }
    ],
    description:
      "A flowing purple gown with a sheer bodice and full sleeves traced in lines of silver beadwork. A draped panel crosses the shoulder like a dupatta and falls into a long cape behind. A pleated waistband sits above a fluid skirt with a front slit that reveals a beaded underlayer."
  },
  {
    id: "gul-e-sindh-shirt",
    name: "Gul-e-Sindh Shirt",
    collections: ["contemporary-kurtas"],
    price: 6950,
    isNew: true,
    colors: [{ name: "White", hex: "#F6F4EF" }],
    stock: { XS: 3, S: 4, M: 4, L: 3, XL: 2 },
    images: [
      { img: "assets/images/products/gul-e-sindh-shirt-1.jpg" },
      { img: "assets/images/products/gul-e-sindh-shirt-2.jpg" }
    ],
    description:
      "A crisp white shirt with full, gathered sleeves and buttoned cuffs. Looped red cord work runs the length of the front placket. On the back, a large appliqué flower in olive, plum and slate blue is outlined in raised red cord."
  },
  {
    id: "shatranj-print-co-ord",
    name: "Shatranj Print Co-ord",
    collections: ["co-ord-sets"],
    price: 14500,
    colors: [{ name: "Black & Ivory", hex: "#1E1E1E" }],
    stock: { XS: 2, S: 3, M: 3, L: 2, XL: 1 },
    images: [
      { img: "assets/images/products/shatranj-print-co-ord-1.jpg" }
    ],
    description:
      "A two-piece set in a bold black and ivory geometric print. The cropped jacket has a wide shawl collar finished with a fine ruffled edge and a statement brooch. It's paired with high-waisted tapered trousers in the same print."
  },
  {
    id: "dhoop-chhaon-ombre-set",
    name: "Dhoop Chhaon Ombré Set",
    collections: ["co-ord-sets", "wide-leg-trousers"],
    price: 12500,
    colors: [{ name: "Ivory to Forest", hex: "#4E6A5C" }],
    stock: { XS: 2, S: 3, M: 3, L: 2, XL: 2 },
    images: [
      { img: "assets/images/products/dhoop-chhaon-ombre-set-1.jpg" }
    ],
    description:
      "A relaxed shirt and wide-leg trouser set, hand-dyed so the colour fades from ivory into deep forest green. The button-down shirt has full sleeves gathered into contrast ivory cuffs, and the trousers repeat the fade at the hem."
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
