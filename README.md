# SHERIEZ FASHION

A premium, responsive fashion e-commerce website built with semantic HTML5, CSS3 and vanilla JavaScript. Prices are in UGX for shoppers in Uganda.

## Files

- `index.html` — Page structure, inline SVG icon sprite, accessible sections and dialogs
- `style.css` — Brand design tokens, three-column editorial showcase, responsive layouts, light/dark themes
- `script.js` — Product catalog, search/filtering, cart, wishlist, product detail, carousel, validation, theme
- `config.js` — Configurable WhatsApp number, support email, address, delivery fee, payment and social links
- `images/` — Local fashion photography and favicon (temporary `images/_candidates/` can be removed before deployment)

## Features Implemented

- Full-width sticky navigation with search, category links, cart count, wishlist count, account panel, theme toggle and mobile menu
- Edge-to-edge three-column showcase: deep-purple left promotion, central editorial hero with service benefits, pale-pink/lavender right promotion
- Five category cards, six "THE SHERIEZ EDIT" collections, full-width orange/gold flash sale bar
- Four featured product cards by default, expandable to a 12-piece catalog with category, collection and sale filters
- Product detail modal with image gallery, size and colour selection, add-to-cart validation
- Cart drawer (quantity adjust, remove, UGX subtotal) and wishlist drawer, both persisted in `localStorage`
- Testimonial carousel (five clearly labelled demonstration reviews), newsletter and contact form validation
- Uganda-ready pricing in UGX, configurable WhatsApp contact, checkout preview structured for Mobile Money integration
- Keyboard accessibility: skip link, focus-trapped dialogs, Esc to close, arrow-key carousel, visible focus states

## Requires Backend / Configuration

- `config.js`: WhatsApp number, support email, business address/hours, delivery fee, payment provider flags, social URLs, `ads` and `footerAd` promo banners (tag, headline, text, ctaLabel, ctaHref, optional image, accent)
- Real newsletter subscription storage and email delivery
- Contact form message delivery
- Customer accounts and authentication
- Mobile Money / legitimate payment provider integration and order fulfilment
- Verified customer testimonials to replace the demonstration reviews
- Delivery fee calculation and order tracking

No real payment, delivery tracking, order submission or email subscription is performed by this front-end.

## Running Locally

Open `index.html` directly, or serve the folder:

```powershell
python -m http.server 8765
```
Then visit `http://127.0.0.1:8765/`.
Add-Content README.md "`n- 2027-01-01: Kicked off the new year with a daily commit."