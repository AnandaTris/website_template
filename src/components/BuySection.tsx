import { product } from "@/config/product";
import { FloatingBuds } from "./FloatingBuds";
import { Reveal } from "./Reveal";

export function BuySection() {
  return (
    <section id="buy" className="relative overflow-hidden px-6 py-32 md:py-44">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 mx-auto h-px max-w-5xl bg-white/8"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(closest-side, ${product.colorways[0].glow}14, transparent)`,
        }}
      />

      <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <FloatingBuds
          colorway={product.colorways[3]}
          className="mb-2 h-44 w-44"
        />
        <h2 className="font-display text-4xl font-bold tracking-tight text-balance md:text-6xl">
          Ready when the world isn&rsquo;t.
        </h2>
        <p className="mt-5 text-base text-fog">
          {product.shortName} · {product.price.currency}
          {product.price.amount}
          {product.price.note ? ` · ${product.price.note}` : ""}
        </p>
        <a
          href={product.buyUrl}
          className="mt-9 rounded-full bg-lunar px-9 py-3 text-sm font-semibold text-void transition-opacity hover:opacity-85"
        >
          Buy {product.shortName}
        </a>
        <p className="mt-4 text-xs text-fog/70">
          Free shipping. Free returns within 90 days.
        </p>
      </Reveal>
    </section>
  );
}
