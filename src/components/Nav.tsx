"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { product } from "@/config/product";

const links = [
  { label: "Overview", href: "#overview" },
  { label: "Features", href: "#features" },
  { label: "Finishes", href: "#finishes" },
  { label: "Specs", href: "#specs" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  return (
    <motion.header
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-white/8 bg-void/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-13 max-w-5xl items-center justify-between px-6">
        <a
          href="#overview"
          className="font-display text-sm font-bold tracking-[0.35em] uppercase"
        >
          {product.brand}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs text-fog transition-colors hover:text-mist"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={product.buyUrl}
          className="rounded-full bg-mist px-4 py-1.5 text-xs font-medium text-void transition-opacity hover:opacity-85"
        >
          Buy
        </a>
      </nav>
    </motion.header>
  );
}
