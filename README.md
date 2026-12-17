# LeeySport

A football store built with Vite + React + Tailwind CSS: shirts for 18 clubs across 5 leagues, boots, balls and training wear.

## Features

- Home page with hero, category tiles, new arrivals, sale and brands
- Shop pages with filters (league, kit type, brand, size, price, sale) and sorting
- Product pages with size picker, quantity, wishlist and related items
- Search across clubs, brands and product types
- Shopping bag with quantity controls, free-shipping progress and discount code `WELCOME10`
- Demo checkout with form validation and an order confirmation (no real payments)
- Wishlist, bag and discount saved in `localStorage`
- Product images are drawn in code (SVG), so the site needs no image files and works offline

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Push to GitHub

```bash
git init
git add .
git commit -m "LeeySport store"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/leeysport.git
git push -u origin main
```

## Deploy on Render (Static Site)

- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

The site uses hash routes (`#/shop/boots`), so no rewrite rules are needed.

## Customising

All products live in `src/data/products.js`. Add a club by adding a row to the `CLUBS` list, or add boots, balls and training items to their lists.
