# Product Launch Template

An Apple-style, scroll-driven product marketing site built with Next.js,
Tailwind CSS, and Framer Motion. It currently promotes the Bose QuietComfort
Ultra Earbuds II, but the product is fully configurable.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Promote a different product

Everything product-specific lives in one file: [`src/config/product.ts`](src/config/product.ts).
Edit the `product` object — name, tagline, price, story lines, features,
colorways, and specs — and every section of the site updates automatically:

- **`tagline` / `subline`** — the hero headline and supporting copy.
- **`silence.lines` / `silence.closing`** — the scroll-driven story scene.
  Any number of lines works; they pace themselves across the scroll.
- **`features`** — the bento cards. Each card picks one of four animated
  ornaments via `visual`: `"anc"`, `"immersive"`, `"battery"`, or `"fit"`.
- **`colorways`** — the finish picker. `body` tints the product render,
  `glow` tints the ambient light behind it.
- **`specs`** — grouped spec tables.
- **`heroImage`** — optional. Drop a photo in `/public` (e.g.
  `/public/product.png`), set `heroImage: "/product.png"`, and the real photo
  replaces the built-in stylized render everywhere.

## Structure

- `src/config/product.ts` — the only file you need to touch to swap products
- `src/components/Hero.tsx` — scroll-choreographed hero
- `src/components/SilenceScene.tsx` — the signature waveform-to-silence scene
- `src/components/FeatureBento.tsx` — animated feature grid
- `src/components/Colorways.tsx` — interactive finish picker
- `src/components/Specs.tsx`, `BuySection.tsx`, `Footer.tsx`
- `src/components/Nav.tsx`, `StickyBuyBar.tsx` — fixed chrome

All motion respects `prefers-reduced-motion`.
