"use client";

import { motion, useReducedMotion } from "framer-motion";
import { product, type Feature } from "@/config/product";
import { ParallaxBuds } from "./FloatingBuds";
import { Reveal } from "./Reveal";

function AncRings({ animate }: { animate: boolean }) {
  return (
    <div className="relative flex h-28 items-center justify-center">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute h-14 w-14 rounded-full border border-lunar/40"
          animate={animate ? { scale: [1, 2.1], opacity: [0.55, 0] } : undefined}
          transition={{ duration: 3.2, repeat: Infinity, delay: i * 1.05, ease: "easeOut" }}
          style={animate ? undefined : { scale: 1 + i * 0.55, opacity: 0.4 - i * 0.12 }}
        />
      ))}
      <div className="h-2.5 w-2.5 rounded-full bg-lunar" />
    </div>
  );
}

function ImmersiveOrbit({ animate }: { animate: boolean }) {
  return (
    <div className="relative flex h-28 items-center justify-center">
      <div className="h-2.5 w-2.5 rounded-full bg-mist" />
      <motion.div
        className="absolute h-24 w-24 rounded-full border border-white/10"
        animate={animate ? { rotate: 360 } : undefined}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-lunar" />
      </motion.div>
      <div className="absolute h-16 w-16 rounded-full border border-white/8" />
    </div>
  );
}

function BatteryBar({ animate }: { animate: boolean }) {
  return (
    <div className="flex h-28 flex-col items-start justify-center gap-3 pr-2">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
        <motion.div
          className="h-full rounded-full bg-lunar"
          initial={animate ? { width: "6%" } : { width: "100%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <p className="text-[11px] tracking-widest text-fog uppercase">
        20 min in the case · 2 hrs back
      </p>
    </div>
  );
}

function FitArcs() {
  return (
    <div className="flex h-28 items-center justify-center">
      <svg viewBox="0 0 120 60" className="h-16 w-32" aria-hidden>
        {[46, 34, 22].map((r, i) => (
          <path
            key={r}
            d={`M ${60 - r} 56 A ${r} ${r} 0 0 1 ${60 + r} 56`}
            fill="none"
            stroke={i === 1 ? "var(--color-lunar)" : "rgba(255,255,255,0.14)"}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}

function Ornament({ visual, animate }: { visual: Feature["visual"]; animate: boolean }) {
  switch (visual) {
    case "anc":
      return <AncRings animate={animate} />;
    case "immersive":
      return <ImmersiveOrbit animate={animate} />;
    case "battery":
      return <BatteryBar animate={animate} />;
    case "fit":
      return <FitArcs />;
  }
}

const spans = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4"];

export function FeatureBento() {
  const reduce = useReducedMotion();

  return (
    <section
      id="features"
      className="relative mx-auto max-w-5xl px-6 py-28 md:py-40"
    >
      <ParallaxBuds
        colorway={product.colorways[1]}
        className="pointer-events-none absolute top-8 right-0 hidden h-72 w-72 lg:block"
      />
      <Reveal>
        <p className="text-xs tracking-[0.3em] uppercase text-fog">Features</p>
        <h2 className="font-display mt-4 max-w-2xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
          Engineered around nothing.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-fog">
          Every part of {product.shortName} exists to remove something — noise,
          weight, friction — until only the music is left.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-4 md:grid-cols-6">
        {product.features.map((feature, i) => (
          <Reveal
            key={feature.title}
            delay={i * 0.08}
            className={spans[i % spans.length]}
          >
            <motion.article
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex h-full flex-col rounded-3xl border border-white/8 bg-panel p-8 transition-colors duration-300 hover:border-white/16"
            >
              <Ornament visual={feature.visual} animate={!reduce} />
              <h3 className="font-display mt-6 text-xl font-semibold tracking-tight">
                {feature.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fog">
                {feature.body}
              </p>
              {feature.stat && (
                <p className="mt-6 border-t border-white/8 pt-4 text-sm">
                  <span className="font-display font-semibold text-lunar">
                    {feature.stat.value}
                  </span>
                  <span className="ml-2 text-xs text-fog">{feature.stat.label}</span>
                </p>
              )}
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
