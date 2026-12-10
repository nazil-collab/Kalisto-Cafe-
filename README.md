# Kalisto Cafe website

React + Vite site for Kalisto Cafe, Pottakuzhi Road, Kaloor, Kochi.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Where things live

- `src/data/services.js` – phone, Instagram, address, Google links, signature items and prices
- `src/data/reviews.js` – the three reviews in the carousel
- `src/data/navigation.js` – navbar links
- `public/kalisto-cafe-menu.pdf` – the full menu (replace this file to update it)
- `src/assets/images/` – logo and food photos
- `src/components/common/Loader.jsx` – the intro (spinning ring, logo flies to the top left)

The Google review button uses a Google Maps search for "Kalisto Cafe Kaloor Kochi".
Swap `reviewsHref` in `src/data/services.js` for the cafe's own Google review link
(Google Business Profile > "Ask for reviews") when you have it.
