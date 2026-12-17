"use client";
import Link from "next/link";
import Image from "next/image";
import { categories, products } from "@/lib/products";
import { Glare, Heading, Rise } from "./motion";

const covers: Record<string, string> = {
  Bottoms: "/products/pleated-gray-trouser.jpg",
  Jackets: "/products/cropped-leather.jpg",
  Footwear: "/products/studded-boots.jpg",
  Accessories: "/products/leather-belt.jpg",
};

/** Compact 4-column category strip — smaller footprint, crisp hover motion. */
export function Departments() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-14 sm:px-6">
      <div className="flex items-baseline justify-between gap-4 border-b border-black/10 pb-3.5">
        <h2 className="font-serif text-[clamp(1.6rem,2.8vw,2.2rem)] tracking-[-0.02em] text-ink">
          <Heading text="Shop by category" />
        </h2>
        <Link href="/shop" className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash hover:text-ink">
          All departments →
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c).length;
          return (
            <Rise key={c} i={i}>
              <Link href={`/shop?c=${c}`} className="group block">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-xl border border-black/10 bg-panel transition-shadow duration-300 group-hover:shadow-deep-sm">
                  <Glare>
                    <div className="relative size-full">
                      <Image
                        src={covers[c]}
                        alt={c}
                        fill
                        sizes="(min-width:1024px) 24vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                      <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between text-white">
                        <div>
                          <h3 className="font-serif text-[1.1rem] leading-none">{c}</h3>
                          <p className="mt-0.5 font-mono text-[0.68rem] text-white/80">{count} pcs</p>
                        </div>
                        <span
                          aria-hidden
                          className="grid size-7 place-items-center rounded-full bg-white/90 text-[0.75rem] text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45 group-hover:scale-105"
                        >
                          →
                        </span>
                      </div>
                    </div>
                  </Glare>
                </div>
              </Link>
            </Rise>
          );
        })}
      </div>
    </section>
  );
}
