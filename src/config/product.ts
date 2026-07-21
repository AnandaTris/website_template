/**
 * Product configuration — the single file to edit when promoting a new product.
 *
 * Every section of the site (hero, silence scene, features, colorways, specs,
 * pricing, metadata) reads from the `product` export below. Swap the object,
 * keep the shape, and the whole site re-themes itself around the new product.
 */

export type Colorway = {
  name: string;
  /** Swatch color, and base body color for the vector fallback render */
  body: string;
  /** Rim-light / glow tint used behind the render */
  glow: string;
  /**
   * Product photo for this finish (path in /public or a full URL).
   * When set it replaces the built-in vector render for this colorway.
   */
  image?: string;
};

export type Feature = {
  title: string;
  body: string;
  /** Picks the animated ornament drawn inside the card */
  visual: "anc" | "immersive" | "battery" | "fit";
  stat?: { value: string; label: string };
};

export type SpecGroup = {
  group: string;
  rows: { label: string; value: string }[];
};

export type Environment = {
  /** Short eyebrow label, e.g. "In flight" */
  name: string;
  headline: string;
  body: string;
  /** Full URL (e.g. Unsplash CDN) or a path in /public */
  image: string;
  /** Photographer credit shown small in the corner */
  credit?: string;
};

export type ProductConfig = {
  brand: string;
  name: string;
  generation?: string;
  /** Compact name used in the sticky buy bar */
  shortName: string;
  /** Hero headline */
  tagline: string;
  /** Hero supporting line */
  subline: string;
  price: { amount: number; currency: string; note?: string };
  buyUrl: string;
  /**
   * Optional path to a real product photo (e.g. "/product.png" in /public).
   * When set, it replaces the built-in stylized render everywhere.
   */
  heroImage?: string;
  /** The scroll-driven story: lines fade through as the waveform stills */
  silence: { lines: string[]; closing: string };
  /** Captions for the zoom-and-color scroll journey */
  journey: {
    /** Shown while the camera pushes in on the product */
    zoomCaption: string;
    /** Full-screen line that opens the environments scene */
    environmentsIntro: string;
  };
  /** Scroll-through scenes of the product out in the world */
  environments: Environment[];
  features: Feature[];
  colorways: Colorway[];
  specs: SpecGroup[];
  footnote: string;
};

export const product: ProductConfig = {
  brand: "Bose",
  name: "QuietComfort Ultra Earbuds",
  generation: "2nd generation",
  shortName: "QC Ultra Earbuds II",
  tagline: "Quiet, perfected.",
  subline:
    "World-class noise cancellation, immersive spatial audio, and a fit that disappears. The loudest thing about them is everything you stop hearing.",
  price: { amount: 299, currency: "$", note: "or 4 payments of $74.75" },
  buyUrl: "#buy",
  silence: {
    lines: [
      "The world is loud.",
      "Planes. Trains. Open offices.",
      "Then you put them in.",
    ],
    closing: "Silence.",
  },
  journey: {
    zoomCaption: "Take a closer look.",
    environmentsIntro: "Wherever the world gets loud.",
  },
  environments: [
    {
      name: "In flight",
      headline: "Quiet at 40,000 feet.",
      body: "Engine drone disappears before the seatbelt sign does.",
      image:
        "https://images.unsplash.com/photo-1716922928730-8571b025d16c?auto=format&fit=crop&w=1800&q=70",
      credit: "Dan Barrett / Unsplash",
    },
    {
      name: "In the city",
      headline: "Quiet in the crowd.",
      body: "Rush hour, on mute. Aware Mode when you want the street back.",
      image:
        "https://images.unsplash.com/photo-1761301006152-0396c08f3b8a?auto=format&fit=crop&w=1800&q=70",
      credit: "Maxim Klimashin / Unsplash",
    },
    {
      name: "At work",
      headline: "Quiet where focus lives.",
      body: "An open office, closed off. Calls that sound like a studio.",
      image:
        "https://images.unsplash.com/photo-1758598304642-54de59f8de4a?auto=format&fit=crop&w=1800&q=70",
      credit: "Vitaly Gariev / Unsplash",
    },
    {
      name: "In motion",
      headline: "Quiet that keeps pace.",
      body: "A fit that holds through the last mile. IPX4 for the weather.",
      image:
        "https://images.unsplash.com/photo-1758521960921-7d5eab7cf50a?auto=format&fit=crop&w=1800&q=70",
      credit: "Vitaly Gariev / Unsplash",
    },
  ],
  features: [
    {
      title: "World-class noise cancellation",
      body: "CustomTune measures the shape of your ear the moment you put them in, then bends the anti-noise to match. What reaches your eardrum is your music — and almost nothing else.",
      visual: "anc",
      stat: { value: "Quiet · Aware · Immersion", label: "listening modes" },
    },
    {
      title: "Immersive Audio",
      body: "Sound lifts out of your head and into the room. Head-tracked spatial audio keeps the stage fixed in front of you, so turning your head feels like turning in your seat.",
      visual: "immersive",
    },
    {
      title: "All-day power",
      body: "Six hours on a charge, a full day with the case — now with Qi wireless charging. Twenty minutes in the case buys you two more hours.",
      visual: "battery",
      stat: { value: "24 hrs", label: "total with case" },
    },
    {
      title: "A fit that disappears",
      body: "Three eartip sizes, three stability bands, nine combinations. The right one holds still through a sprint and vanishes on an overnight flight.",
      visual: "fit",
      stat: { value: "9", label: "fit combinations" },
    },
  ],
  colorways: [
    { name: "Black", body: "#1b1b1f", glow: "#a9c1e8", image: "/products/black.jpg?v=2" },
    { name: "White Smoke", body: "#d9d7d2", glow: "#e8e4da", image: "/products/white-smoke.jpg?v=2" },
    { name: "Deep Plum", body: "#3c2440", glow: "#c9a0d8", image: "/products/deep-plum.jpg?v=2" },
    { name: "Lunar Blue", body: "#2a3550", glow: "#8fb2e8", image: "/products/lunar-blue.jpg?v=2" },
  ],
  specs: [
    {
      group: "Sound",
      rows: [
        { label: "Noise cancellation", value: "Adaptive, with CustomTune calibration" },
        { label: "Modes", value: "Quiet, Aware, Immersion" },
        { label: "Spatial audio", value: "Bose Immersive Audio, head-tracked" },
        { label: "Codecs", value: "aptX Adaptive, AAC, SBC" },
      ],
    },
    {
      group: "Battery",
      rows: [
        { label: "Earbuds", value: "Up to 6 hours" },
        { label: "With charging case", value: "Up to 24 hours" },
        { label: "Quick charge", value: "20 min → 2 hours" },
        { label: "Case charging", value: "USB-C and Qi wireless" },
      ],
    },
    {
      group: "Design",
      rows: [
        { label: "Weight", value: "6.2 g per earbud" },
        { label: "Water resistance", value: "IPX4" },
        { label: "Bluetooth", value: "5.3, multipoint" },
        { label: "In the box", value: "3 eartip sizes, 3 stability bands, USB-C cable" },
      ],
    },
  ],
  footnote:
    "Battery life varies with settings, usage, and environment. Immersive Audio reduces battery life.",
};
