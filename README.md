# KHIBZ — website

*The Philosophy of Modern Modesty.*

The storefront for KHIBZ, a contemporary modest fashion label inspired by Pakistani heritage. It's a static site (plain HTML, CSS and JavaScript) with no build step, so it runs directly on GitHub Pages or any static host.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Shop all (filters, sort, search results) | `shop.html` (`?cat=co-ord-sets`, `?q=kurta`) |
| Collections | `collections.html` |
| A single collection | `collection.html?c=<collection-slug>` |
| Product details | `product.html?id=<product-id>` |
| Our story | `story.html` |
| Contact | `contact.html` |
| Checkout | `checkout.html` |

The bag is a slide-out drawer on every page. It's saved in the browser (`localStorage`), so items are still there after a refresh.

## Editing products, prices, stock and images

Everything about the shop lives in **`assets/js/catalog.js`**:

- **`KHIBZ_SETTINGS`**: currency, delivery charge, free-delivery threshold, WhatsApp number, email, Instagram handle and announcement bar text.
- **`KHIBZ_COLLECTIONS`**: the six collections, with names, intro text and cover images.
- **`KHIBZ_PRODUCTS`**: every product. Each has:
  - `price` and an optional `compareAt` (the original price, which shows a discount)
  - `colors`: a list of `{ name, hex }`
  - `stock`: a quantity per size, e.g. `{ XS: 2, S: 5, M: 0, L: 3, XL: 1 }` (0 means sold out in that size)
  - `images`: a list of images, used as the product gallery
  - `collections`: which collections the product appears in
  - `isNew: true` shows it in New Arrivals
- **`KHIBZ_MEDIA`**: homepage, story and Instagram imagery.

To add a product, copy an existing entry, give it a unique `id` and change the details. No design changes are needed.

### Using your own photos

1. Put the photos in `assets/images/` (for example `assets/images/products/noor-1.jpg`).
2. In `catalog.js`, set `img: "assets/images/products/noor-1.jpg"`.

Portrait photos with a 3:4 ratio work best for products.

## Placeholders to connect later

- **Orders.** "Place order" saves the order in the customer's browser and gives them a button to send it to the WhatsApp number in settings. No payment gateway or order database is connected yet.
- **Newsletter.** The form checks the email address and shows a confirmation. Connect it to Mailchimp, Klaviyo or a similar service.
- **Instagram.** The grid shows sample images that link to the profile. Replace it with a live feed widget if you like.
- **Contact form.** Hands the message to WhatsApp or email.

## Sample content

All products, prices, stock and descriptions are **samples** and not real inventory. Product pages show a small notice saying so until you set `showSampleNotice: false` in settings. Photography is from [Unsplash](https://unsplash.com) (free to use under the Unsplash License) and stands in for KHIBZ's own shoots.

## Publishing on GitHub Pages

In the repository, go to **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`. The site will be published at `https://<username>.github.io/<repo>/`.
