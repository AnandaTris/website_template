"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { product, type Colorway } from "@/config/product";
import { ProductVisual } from "./ProductVisual";

/** Scroll range occupied by the camera push-in, before the colors begin. */
const ZOOM_END = 0.24;

function ColorLayer({
  progress,
  range,
  colorway,
  first,
  last,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  colorway: Colorway;
  first: boolean;
  last: boolean;
}) {
  const [a, b] = range;
  // Half the fade sits before the boundary and half after, so adjacent
  // layers cross mid-fade and their opacities always sum to ~1 — no dip
  // where the product goes dark between finishes.
  const f = 0.15 * (b - a);
  const opacity = useTransform(
    progress,
    first
      ? [0, b - f, b + f]
      : last
        ? [a - f, a + f, 1]
        : [a - f, a + f, b - f, b + f],
    first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0],
  );

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <ProductVisual colorway={colorway} className="relative h-full w-full" />
    </motion.div>
  );
}

function ColorName({
  progress,
  range,
  colorway,
  first,
  last,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  colorway: Colorway;
  first: boolean;
  last: boolean;
}) {
  const [a, b] = range;
  const fade = 0.3 * (b - a);
  const start = first ? ZOOM_END * 0.8 : a;
  const opacity = useTransform(
    progress,
    last ? [start, start + fade, 1] : [start, start + fade, b - fade, b],
    last ? [0, 0.35, 0.35] : [0, 0.35, 0.35, 0],
  );
  const y = useTransform(progress, [start, b], [40, -40]);

  return (
    <motion.p
      style={{ opacity, y, color: colorway.glow }}
      className="font-display absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[13vw] leading-none font-bold tracking-tight whitespace-nowrap select-none md:text-[9vw]"
      aria-hidden
    >
      {colorway.name}
    </motion.p>
  );
}

function ColorLabel({
  progress,
  range,
  colorway,
  index,
  total,
  last,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  colorway: Colorway;
  index: number;
  total: number;
  last: boolean;
}) {
  const [a, b] = range;
  const fade = 0.3 * (b - a);
  const opacity = useTransform(
    progress,
    last ? [a, a + fade, 1] : [a, a + fade, b - fade, b],
    last ? [0, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [a, a + fade], [16, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-x-0 bottom-24 flex flex-col items-center gap-2"
    >
      <div className="flex items-center gap-3">
        <span
          className="h-3.5 w-3.5 rounded-full border border-white/30"
          style={{ background: colorway.body }}
          aria-hidden
        />
        <p className="font-display text-2xl font-semibold tracking-tight">
          {colorway.name}
        </p>
      </div>
      <p className="text-xs tracking-[0.25em] text-fog tabular-nums">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>
    </motion.div>
  );
}

/**
 * The camera scene: scroll pushes in on the product, then each further scroll
 * sweeps it through a finish, with the finish name drifting behind it.
 */
export function ProductJourney() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const colorways = product.colorways;
  const span = (0.98 - ZOOM_END) / colorways.length;
  const segment = (i: number): [number, number] => [
    ZOOM_END + i * span,
    ZOOM_END + (i + 1) * span,
  ];

  const scale = useTransform(scrollYProgress, [0, ZOOM_END, 1], [0.55, 1.15, 1.32]);
  const captionOpacity = useTransform(
    scrollYProgress,
    [0.02, 0.07, 0.16, 0.22],
    [0, 1, 1, 0],
  );

  if (reduce) {
    return (
      <section className="relative flex h-screen items-center justify-center overflow-hidden">
        <p
          className="font-display absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[13vw] leading-none font-bold tracking-tight whitespace-nowrap opacity-30 md:text-[9vw]"
          style={{ color: colorways[0].glow }}
          aria-hidden
        >
          {colorways[0].name}
        </p>
        <ProductVisual
          colorway={colorways[0]}
          className="relative h-[55vh] aspect-square"
        />
        <div className="absolute inset-x-0 bottom-24 flex items-center justify-center gap-3">
          <span
            className="h-3.5 w-3.5 rounded-full border border-white/30"
            style={{ background: colorways[0].body }}
            aria-hidden
          />
          <p className="font-display text-2xl font-semibold tracking-tight">
            {colorways[0].name}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[550vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {colorways.map((colorway, i) => (
          <ColorName
            key={colorway.name}
            progress={scrollYProgress}
            range={segment(i)}
            colorway={colorway}
            first={i === 0}
            last={i === colorways.length - 1}
          />
        ))}

        <motion.div
          style={{ scale }}
          className="relative z-10 h-[55vh] max-h-[80vw] aspect-square"
        >
          {colorways.map((colorway, i) => (
            <ColorLayer
              key={colorway.name}
              progress={scrollYProgress}
              range={segment(i)}
              colorway={colorway}
              first={i === 0}
              last={i === colorways.length - 1}
            />
          ))}
        </motion.div>

        <motion.p
          style={{ opacity: captionOpacity }}
          className="absolute bottom-24 inset-x-0 text-center text-xs tracking-[0.3em] uppercase text-fog"
        >
          {product.journey.zoomCaption}
        </motion.p>

        {colorways.map((colorway, i) => (
          <ColorLabel
            key={colorway.name}
            progress={scrollYProgress}
            range={segment(i)}
            colorway={colorway}
            index={i}
            total={colorways.length}
            last={i === colorways.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
