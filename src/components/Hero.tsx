"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { product } from "@/config/product";
import { ProductVisual } from "./ProductVisual";

const enter = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.45], [0, -64]);
  const visualScale = useTransform(scrollYProgress, [0, 0.9], [1, 1.14]);
  const visualOpacity = useTransform(scrollYProgress, [0.5, 0.95], [1, 0]);

  return (
    <section ref={ref} id="overview" className="relative h-[170vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20">
        <motion.div
          style={reduce ? undefined : { opacity: textOpacity, y: textY }}
          className="flex flex-col items-center text-center"
        >
          <motion.p
            variants={enter}
            initial={reduce ? false : "hidden"}
            animate="show"
            custom={0}
            className="text-xs tracking-[0.3em] uppercase text-fog"
          >
            {product.name}
            {product.generation ? ` · ${product.generation}` : ""}
          </motion.p>

          <motion.h1
            variants={enter}
            initial={reduce ? false : "hidden"}
            animate="show"
            custom={1}
            className="font-display mt-5 max-w-3xl text-6xl font-bold tracking-tight text-balance md:text-8xl"
          >
            {product.tagline}
          </motion.h1>

          <motion.p
            variants={enter}
            initial={reduce ? false : "hidden"}
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-base leading-relaxed text-fog md:text-lg"
          >
            {product.subline}
          </motion.p>

          <motion.div
            variants={enter}
            initial={reduce ? false : "hidden"}
            animate="show"
            custom={3}
            className="mt-8 flex items-center gap-4"
          >
            <a
              href={product.buyUrl}
              className="rounded-full bg-lunar px-7 py-2.5 text-sm font-semibold text-void transition-opacity hover:opacity-85"
            >
              Buy · {product.price.currency}
              {product.price.amount}
            </a>
            <a
              href="#quiet"
              className="text-sm text-lunar transition-opacity hover:opacity-80"
            >
              How quiet? ↓
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={enter}
          initial={reduce ? false : "hidden"}
          animate="show"
          custom={4}
          className="pointer-events-none mt-2 min-h-0 flex-1 self-stretch"
        >
          <motion.div
            style={reduce ? undefined : { scale: visualScale, opacity: visualOpacity }}
            className="flex h-full justify-center"
          >
            <ProductVisual
              colorway={product.colorways[0]}
              className="relative h-full max-h-[46vh] aspect-square"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
