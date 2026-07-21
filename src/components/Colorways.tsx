"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { product } from "@/config/product";
import { ProductVisual } from "./ProductVisual";
import { Reveal } from "./Reveal";

export function Colorways() {
  const [selected, setSelected] = useState(product.colorways[0]);

  return (
    <section id="finishes" className="mx-auto max-w-5xl px-6 py-28 md:py-40">
      <Reveal className="text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-fog">Finishes</p>
        <h2 className="font-display mt-4 text-4xl font-bold tracking-tight text-balance md:text-6xl">
          {product.colorways.length} finishes. One obsession.
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 flex flex-col items-center">
        <div className="relative h-72 w-72 md:h-96 md:w-96">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <ProductVisual colorway={selected} className="relative h-full w-full" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center gap-3" role="group" aria-label="Choose a finish">
          {product.colorways.map((colorway) => (
            <button
              key={colorway.name}
              type="button"
              onClick={() => setSelected(colorway)}
              aria-pressed={selected.name === colorway.name}
              title={colorway.name}
              className={`h-9 w-9 rounded-full border-2 transition-all duration-300 ${
                selected.name === colorway.name
                  ? "scale-110 border-lunar"
                  : "border-white/15 hover:border-white/40"
              }`}
              style={{ background: colorway.body }}
            >
              <span className="sr-only">{colorway.name}</span>
            </button>
          ))}
        </div>

        <p className="mt-4 h-5 text-sm text-fog" aria-live="polite">
          {selected.name}
        </p>
      </Reveal>
    </section>
  );
}
