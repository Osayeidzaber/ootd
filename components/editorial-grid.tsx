import Link from "next/link";
import { Img } from "./img";
import { Rise } from "./motion";
import { ProductCard } from "./product-card";
import { products, taka } from "@/lib/products";

/** Asymmetric 12-column magazine editorial showcase. */
export function EditorialGrid() {
  const heroPiece = products.find((p) => p.slug === "accordion-woolen-trouser")!;
  const sideTop = products.find((p) => p.slug === "pleated-gray-striped-trouser")!;
  const sideBottom = products.find((p) => p.slug === "chinese-traditional-jacket")!;
  const lower = products
    .filter((p) => !["accordion-woolen-trouser", "pleated-gray-striped-trouser", "chinese-traditional-jacket"].includes(p.slug))
    .slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
        <h2 className="text-balance font-display text-[clamp(2rem,4vw,3.1rem)] leading-tight text-ink">
          Highest-selling <span className="italic text-gold">in-hand</span> pieces.
        </h2>
        <Link
          href="/shop"
          className="whitespace-nowrap font-mono text-[0.75rem] uppercase tracking-[0.14em] text-ink/80 underline decoration-black/35 underline-offset-4 hover:text-gold"
        >
          View full archive ({products.length}) →
        </Link>
      </div>

      {/* Top asymmetric 12-column editorial feature */}
      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        {/* 7-column hero feature card */}
        <Rise className="lg:col-span-7">
          <Link
            href={`/product/${heroPiece.slug}`}
            className="group relative flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-[1.5rem] border border-black/12 bg-panel lg:min-h-[38rem]"
          >
            <Img
              src={heroPiece.image}
              alt={heroPiece.name}
              fill
              sizes="(min-width:1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="absolute left-5 top-5 flex flex-wrap gap-2">
              <span className="rounded-md bg-ink px-2.5 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-void">
                Most Liked · 1.3K+
              </span>
              <span className="rounded-md bg-white/90 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink backdrop-blur-md">
                {heroPiece.sizes.join(" · ")}
              </span>
            </div>
            <div className="relative p-6 sm:p-8">
              <h3 className="text-balance font-display text-[2rem] leading-tight text-white sm:text-[2.5rem]">{heroPiece.name}</h3>
              <p className="mt-2 max-w-[44ch] text-pretty text-small text-white/85">{heroPiece.note}</p>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/20 pt-4">
                <span className="font-mono text-lead font-bold tabular-nums text-white">{taka(heroPiece.price)}</span>
                <span className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-[0.74rem] uppercase tracking-[0.12em] text-white">
                  Inspect &amp; Preorder →
                </span>
              </div>
            </div>
          </Link>
        </Rise>

        {/* 5-column stacked editorial duo */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {[sideTop, sideBottom].map((item, idx) => (
            <Rise key={item.slug} i={idx + 1}>
              <Link
                href={`/product/${item.slug}`}
                className="group grid h-full grid-cols-[0.88fr_1.12fr] overflow-hidden rounded-[1.25rem] border border-black/12 bg-panel transition-colors hover:border-black/25"
              >
                <div className="relative min-h-[14rem] overflow-hidden bg-raise">
                  <Img
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width:1024px) 22vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex min-w-0 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="text-balance text-lead font-semibold leading-snug text-ink group-hover:text-gold">{item.name}</h3>
                    <p className="mt-2 line-clamp-2 text-pretty text-[0.82rem] text-ash">{item.note}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-black/10 pt-3">
                    <span className="font-mono text-small font-bold tabular-nums text-ink">{taka(item.price)}</span>
                    <span className="whitespace-nowrap font-mono text-[0.7rem] uppercase tracking-[0.1em] text-gold">
                      Preorder →
                    </span>
                  </div>
                </div>
              </Link>
            </Rise>
          ))}
        </div>
      </div>

      {/* Lower 4-column archive row */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {lower.map((p, i) => (
          <Rise key={p.slug} i={i}>
            <ProductCard p={p} />
          </Rise>
        ))}
      </div>
    </section>
  );
}
