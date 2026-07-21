"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { product } from "@/config/product";
import { FloatingBuds } from "./FloatingBuds";

/** One story line that fades in and out over a slice of scroll progress. */
function FadeLine({
  progress,
  range,
  final = false,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  final?: boolean;
  children: string;
}) {
  const [start, end] = range;
  const fade = 0.18 * (end - start);
  const opacity = useTransform(
    progress,
    final
      ? [start, start + fade, 1]
      : [start, start + fade, end - fade, end],
    final ? [0, 1, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [start, end], [24, final ? 0 : -24]);

  return (
    <motion.p
      style={{ opacity, y }}
      className={`font-display absolute px-6 text-center font-bold tracking-tight text-balance ${
        final ? "text-6xl md:text-8xl" : "text-4xl text-mist/90 md:text-6xl"
      }`}
    >
      {children}
    </motion.p>
  );
}

/**
 * The signature scene: a living waveform of ambient noise that stills into a
 * single flat, faintly glowing line as you scroll — noise cancellation, told
 * in motion instead of copy.
 */
export function SilenceScene() {
  const ref = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const amplitude = useTransform(scrollYProgress, [0.12, 0.72], [1, 0], {
    clamp: true,
  });
  const budsOpacity = useTransform(scrollYProgress, [0.8, 0.9], [0, 1]);
  const budsY = useTransform(scrollYProgress, [0.8, 0.9], [24, 0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useAnimationFrame((time) => {
    const canvas = canvasRef.current;
    if (!canvas || !inView) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width: w, height: h } = canvas;
    const amp = reduce ? 0 : amplitude.get();
    const t = reduce ? 0 : time / 1000;
    const mid = h / 2;
    const maxAmp = h * 0.32;

    ctx.clearRect(0, 0, w, h);

    const layers = [
      { color: "rgba(242, 242, 245, 0.85)", scale: 1, width: 1.6, phase: 0 },
      { color: "rgba(154, 154, 163, 0.35)", scale: 0.72, width: 1.2, phase: 1.7 },
      { color: "rgba(169, 193, 232, 0.28)", scale: 0.5, width: 1.2, phase: 3.9 },
    ];

    for (const layer of layers) {
      ctx.beginPath();
      ctx.lineWidth = layer.width * (window.devicePixelRatio || 1);
      ctx.strokeStyle = layer.color;
      if (layer === layers[0] && amp < 0.08) {
        ctx.shadowColor = "rgba(169, 193, 232, 0.9)";
        ctx.shadowBlur = 14 * (1 - amp / 0.08);
      } else {
        ctx.shadowBlur = 0;
      }

      for (let x = 0; x <= w; x += 3) {
        const envelope = Math.sin((Math.PI * x) / w);
        const wave =
          Math.sin(x * 0.012 + t * 1.9 + layer.phase) * 0.45 +
          Math.sin(x * 0.027 - t * 1.2 + layer.phase) * 0.25 +
          Math.sin(x * 0.006 + t * 0.6) * 0.3 +
          Math.sin(x * 0.09 + t * 3.4) * 0.1 * amp;
        const y = mid + wave * amp * layer.scale * maxAmp * envelope;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  });

  const { lines, closing } = product.silence;
  const storyEnd = 0.68;
  const slice = storyEnd / lines.length;

  return (
    <section ref={ref} id="quiet" className="relative h-[420vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-x-0 top-1/2 h-[46vh] w-full -translate-y-1/2"
          aria-hidden
        />
        {lines.map((line, i) => (
          <FadeLine
            key={line}
            progress={scrollYProgress}
            range={[0.04 + i * slice, 0.04 + (i + 1) * slice]}
          >
            {line}
          </FadeLine>
        ))}
        <FadeLine progress={scrollYProgress} range={[0.78, 1]} final>
          {closing}
        </FadeLine>
        <motion.div
          style={{ opacity: budsOpacity, y: budsY }}
          className="pointer-events-none absolute top-[10%] inset-x-0 mx-auto h-[20vh] w-[20vh]"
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
