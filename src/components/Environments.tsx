"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { product, type Environment } from "@/config/product";
import { FloatingBuds } from "./FloatingBuds";

/** Scroll range occupied by the opening line, before the first photo. */
const INTRO_END = 0.16;

function EnvContent({ env }: { env: Environment }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/20" />
      <div className="absolute inset-x-0 bottom-0 p-8 pb-24 md:p-16 md:pb-28">
        <p className="text-xs tracking-[0.3em] uppercase text-mist/70">
          {env.name}
        </p>
        <h3 className="font-display mt-3 max-w-2xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
          {env.headline}
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-mist/75 md:text-base">
          {env.body}
        </p>
      </div>
      {env.credit && (
        <p className="absolute right-4 bottom-4 text-[10px] text-white/35">
          {env.credit}
        </p>
      )}
    </>
  );
}

function EnvLayer({
  progress,
  range,
  env,
  last,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  env: Environment;
  last: boolean;
}) {
  const [a, b] = range;
  const fade = 0.25 * (b - a);
  const opacity = useTransform(
    progress,
    last ? [a, a + fade, 1] : [a, a + fade, b - fade, b],
    last ? [0, 1, 1] : [0, 1, 1, 0],
  );
  const imageScale = useTransform(progress, [a, last ? 1 : b], [1.12, 1]);
  const textY = useTransform(progress, [a, a + fade], [32, 0]);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0 overflow-hidden">
      <motion.div style={{ scale: imageScale }} className="absolute inset-0">
        <Image
          src={env.image}
          alt={`${env.name} — ${env.headline}`}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <motion.div style={{ y: textY }} className="absolute inset-0">
        <EnvContent env={env} />
      </motion.div>
    </motion.div>
  );
}

/**
 * Scroll-through scenes of the product out in the world: full-bleed photos
 * of people wearing earbuds, crossfading as you scroll.
 */
export function Environments() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const introOpacity = useTransform(
    scrollYProgress,
    [0, 0.04, INTRO_END - 0.04, INTRO_END],
    [0, 1, 1, 0],
  );
  const budsOpacity = useTransform(
    scrollYProgress,
    [INTRO_END, INTRO_END + 0.06],
    [0, 1],
  );
  const budsDrift = useTransform(scrollYProgress, [INTRO_END, 1], [30, -30]);

  const environments = product.environments;
  const span = (1 - INTRO_END) / environments.length;
  const segment = (i: number): [number, number] => [
    INTRO_END + i * span,
    INTRO_END + (i + 1) * span,
  ];

  if (reduce) {
    return (
      <section id="environments">
        <div className="flex h-[50vh] items-center justify-center px-6">
          <h2 className="font-display text-center text-4xl font-bold tracking-tight text-balance md:text-6xl">
            {product.journey.environmentsIntro}
          </h2>
        </div>
        {environments.map((env) => (
          <div key={env.name} className="relative h-screen">
            <Image
              src={env.image}
              alt={`${env.name} — ${env.headline}`}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <EnvContent env={env} />
          </div>
        ))}
      </section>
    );
  }

  return (
    <section ref={ref} id="environments" className="relative h-[520vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          style={{ opacity: introOpacity }}
          className="absolute inset-0 flex items-center justify-center px-6"
        >
          <h2 className="font-display max-w-3xl text-center text-4xl font-bold tracking-tight text-balance md:text-7xl">
            {product.journey.environmentsIntro}
          </h2>
        </motion.div>

        {environments.map((env, i) => (
          <EnvLayer
            key={env.name}
            progress={scrollYProgress}
            range={segment(i)}
            env={env}
            last={i === environments.length - 1}
          />
        ))}

        <motion.div
          style={{ opacity: budsOpacity, y: budsDrift }}
          className="pointer-events-none absolute right-10 bottom-28 hidden h-44 w-44 md:block"
        >
          <FloatingBuds
            colorway={product.colorways[0]}
            className="h-full w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
