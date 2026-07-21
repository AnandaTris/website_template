import { product } from "@/config/product";

const columns = [
  { title: "Shop", links: ["Headphones", "Earbuds", "Speakers", "Accessories"] },
  { title: "Support", links: ["Product help", "Warranty", "Order status", "Contact"] },
  { title: "Company", links: ["About", "Careers", "Newsroom", "Sustainability"] },
];

export function Footer() {
  return (
    <footer className="border-t border-white/8 px-6 pb-24 pt-14">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <p className="font-display text-sm font-bold tracking-[0.35em] uppercase">
            {product.brand}
          </p>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-xs font-medium tracking-widest uppercase text-fog">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-fog/80 transition-colors hover:text-mist"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-14 border-t border-white/8 pt-6 text-xs text-fog/60">
          Concept template for demonstration. Not affiliated with {product.brand}.
          Product names are trademarks of their respective owners.
        </p>
      </div>
    </footer>
  );
}
