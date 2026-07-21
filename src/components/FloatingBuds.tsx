"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { type Colorway } from "@/config/product";
import { ProductVisual } from "./ProductVisual";

/** Product render with a slow idle bob, for keeping the earbuds on screen. */
export function FloatingBuds({
  colorway,
  className,
  delay = 0,
}: {
  colorway: Colorway;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -12, 0], rotate: [0, -2.5, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <ProductVisual colorway={colorway} className="relative h-full w-full" />
    </motion.div>
  );
}

/** Product render that drifts and tilts with scroll as it crosses the viewport. */
export function ParallaxBuds({
  colorway,
  className,
}: {
  colorway: Colorway;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, -5]);

  return (
    <motion.div
      ref={ref}
      style={reduce ? undefined : { y, rotate }}
      className={className}
    >
      <ProductVisual colorway={colorway} className="relative h-full w-full" />
    </motion.div>
  );
}
