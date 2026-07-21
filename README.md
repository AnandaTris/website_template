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
- **`journey`** — captions for the zoom-in scene (`zoomCaption`) and the
  opening line of the environments scene (`environmentsIntro`).
- **`environments`** — the full-bleed photo scenes that crossfade as you
  scroll. Each entry has a `name`, `headline`, `body`, `image` (a full URL or
  a `/public` path), and optional `credit`. The bundled images are
  free-license Unsplash photos served from `images.unsplash.com`; if you use
  another image host, add it to `images.remotePatterns` in `next.config.ts`.
- **`features`** — the bento cards. Each card picks one of four animated
  ornaments via `visual`: `"anc"`, `"immersive"`, `"battery"`, or `"fit"`.
- **`colorways`** — the finishes. Each has an `image` (product photo in
  `/public/products`, shown feathered into the dark background), a `body`
  swatch color, and a `glow` for the ambient light behind it. Remove `image`
  to fall back to the built-in vector render. The bundled photos are
  AI-generated, logo-free studio shots — swap in real product photography by
  replacing the files or paths.
- **`specs`** — grouped spec tables.
- **`heroImage`** — optional. Drop a photo in `/public` (e.g.
  `/public/product.png`), set `heroImage: "/product.png"`, and the real photo
  replaces the built-in stylized render everywhere.

## Structure

- `src/config/product.ts` — the only file you need to touch to swap products
- `src/components/Hero.tsx` — scroll-choreographed hero
- `src/components/ProductJourney.tsx` — scroll zooms into the product, then
  sweeps it through every finish
- `src/components/SilenceScene.tsx` — the signature waveform-to-silence scene
- `src/components/Environments.tsx` — full-bleed photo scenes of the product
  out in the world, crossfading on scroll
- `src/components/FeatureBento.tsx` — animated feature grid
- `src/components/Colorways.tsx` — interactive finish picker
- `src/components/Specs.tsx`, `BuySection.tsx`, `Footer.tsx`
- `src/components/Nav.tsx`, `StickyBuyBar.tsx` — fixed chrome

All motion respects `prefers-reduced-motion`.
