"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { product } from "@/config/product";

/** Apple-style product bar that slides in once the hero has scrolled away. */
export function StickyBuyBar() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > (typeof window === "undefined" ? 800 : window.innerHeight));
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 72 }}
          animate={{ y: 0 }}
          exit={{ y: 72 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/8 bg-void/75 backdrop-blur-xl"
        >
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
            <p className="font-display text-sm font-semibold">
              {product.shortName}
            </p>
            <div className="flex items-center gap-4">
              <p className="text-sm text-fog tabular-nums">
                {product.price.currency}
                {product.price.amount}
              </p>
              <a
                href={product.buyUrl}
                className="rounded-full bg-lunar px-5 py-1.5 text-xs font-semibold text-void transition-opacity hover:opacity-85"
              >
                Buy
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
