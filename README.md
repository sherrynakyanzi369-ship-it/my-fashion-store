# MY FASHION STORE

An elegant, responsive fashion e-commerce website built with plain HTML5, CSS3 and JavaScript (no frameworks).
This project is also a learning journey: every phase is documented so the code can be understood, explained and maintained.

## Live Project Goal

Customers can browse fashion products, search and filter them, view product details, add items to a cart,
change quantities, remove items, and go through a simple checkout. The cart is saved in the browser with
Local Storage, so it survives a page refresh.

## Technologies Used

- **HTML5** - page structure and content
- **CSS3** - styling, layout, animations and responsiveness
- **JavaScript** - interactivity, product rendering, cart logic
- **Local Storage** - saving the cart in the browser
- **Git & GitHub** - version control and backup (Phase 8)
- **VS Code** - development environment

No React, Angular, Vue, Bootstrap or Tailwind CSS. The goal is to learn the fundamentals first.

## File Structure

```
MY_FASHION_STORE/
├── index.html      # The structure of the website (one page, several sections)
├── style.css       # All styling, layout and responsive rules
├── script.js       # All interactivity: products, search, filter, cart, checkout
├── images/         # Every image used by the website
└── README.md       # This documentation file
```

## How To Open The Project

1. Open VS Code.
2. Choose **File > Open Folder** and select the `MY_FASHION_STORE` folder.
3. Open `index.html` in a browser, or install the **Live Server** extension in VS Code,
   right-click `index.html` and choose **Open with Live Server** (recommended - it auto-refreshes).

## Build Phases

- [x] Phase 1 - Project setup and folder organization
- [x] Phase 2 - HTML structure
- [x] Phase 3 - CSS styling and website design
- [x] Phase 4 - JavaScript functionality
- [x] Phase 5 - Shopping cart and Local Storage
- [x] Phase 6 - Checkout and contact functionality
- [x] Phase 7 - Testing and debugging
- [ ] Phase 8 - Git and GitHub version control
- [ ] Phase 9 - Final improvements and deployment preparation

## Quality Checks Completed (Phase 7)

- Responsive layout tested at 320, 375, 768, 1024 and 1440 px wide
- No horizontal overflow, console errors or missing local files
- Keyboard: skip link, mobile menu focus, focus trap in the cart and checkout, Esc to close, focus returns to the trigger
- Screen-reader basics: landmarks, heading order, form labels, image alt text and ARIA references
- Text colours meet WCAG AA contrast (including muted text)
- Cart survives a page refresh; placing a demo order clears it
- Checkout, contact and newsletter validation + success messages

### Known placeholders (for Phase 9)

- 9 footer/help/social links still use `href="#"` (no pages yet)
- Checkout, contact and newsletter are demos (no server or payment)
- `images/_candidates/` is temporary and should be deleted before deployment
- Images can be compressed further for a faster first load

## Planned Features

1. Hero section with a strong fashion statement
2. Navigation bar: Home, Shop, About Us, Contact
3. Categories: Women, Men, Shoes, Bags, Accessories
4. Product grid with image, name and price
5. Live product search
6. Category filtering
7. Add to Cart
8. Cart panel with quantities and totals
9. Increase / decrease quantity
10. Remove products from the cart
11. Cart saved in Local Storage
12. Checkout section
13. Contact form
14. Fully responsive design (mobile, tablet, desktop)
15. Footer with links and social media information

## Design Direction

Modern fashion boutique: elegant typography, a consistent neutral and accent colour palette,
generous whitespace, clean product cards, smooth hover effects and clear focus states.

## Author

Built by a beginner web development student, guided step by step.
Add responsive mobile menu

- **2026-12-28:** Daily progress check-in.
- Added daily progress tracking on 2026-12-28.
change Added daily progress tracking on 2026-12-28. to Updated README with daily progress tracking on 2026-12-28.
Add-Content README.md "`n- 2026-12-29: Continued improving my-fashion-store and maintaining daily GitHub streak."
