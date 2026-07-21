import { product } from "@/config/product";
import { ParallaxBuds } from "./FloatingBuds";
import { Reveal } from "./Reveal";

export function Specs() {
  return (
    <section
      id="specs"
      className="relative mx-auto max-w-5xl px-6 py-28 md:py-40"
    >
      <ParallaxBuds
        colorway={product.colorways[2]}
        className="pointer-events-none absolute top-10 right-0 hidden h-60 w-60 opacity-80 lg:block"
      />
      <Reveal>
        <p className="text-xs tracking-[0.3em] uppercase text-fog">Specs</p>
        <h2 className="font-display mt-4 text-4xl font-bold tracking-tight md:text-6xl">
          The fine print, in full.
        </h2>
      </Reveal>

      <div className="mt-14 space-y-14">
        {product.specs.map((group, i) => (
          <Reveal key={group.group} delay={i * 0.05}>
            <div className="grid gap-4 md:grid-cols-4">
              <h3 className="font-display text-lg font-semibold text-lunar">
                {group.group}
              </h3>
              <dl className="md:col-span-3">
                {group.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-2 gap-4 border-b border-white/8 py-4 first:border-t"
                  >
                    <dt className="text-sm text-fog">{row.label}</dt>
                    <dd className="text-sm tabular-nums">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mt-10 max-w-2xl text-xs leading-relaxed text-fog/70">
          {product.footnote}
        </p>
      </Reveal>
    </section>
  );
}
