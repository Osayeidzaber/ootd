import Link from "next/link";
import { products } from "@/lib/products";
import { Hero } from "@/components/hero";
import { ProductCard } from "@/components/product-card";
import { IG } from "@/components/chrome";

export default function Home() {
  const featured = products.slice(0, 6);

  return (
    <>
      <Hero />

      {/* Selected Pieces — clean gallery grid, zero hype badges */}
      <section className="mx-auto max-w-6xl px-5 pt-20 sm:px-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-[1.75rem] text-ink">Selected pieces</h2>
          <Link href="/shop" className="text-small text-ash hover:text-ink">
            View all ({products.length}) →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* Quiet Preorder Note — plain editorial typography, no card clutter */}
      <section id="preorder" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-28 sm:px-6">
        <div className="grid gap-8 border-t border-black/10 pt-10 md:grid-cols-3 md:gap-12">
          <div>
            <h2 className="text-small font-medium text-ink">Preorder based</h2>
            <p className="mt-2 text-pretty text-small text-ash">
              Sourced internationally to order. Allow 14–21 days for arrival into Dhaka.
            </p>
          </div>
          <div>
            <h2 className="text-small font-medium text-ink">Confirmed on Instagram</h2>
            <p className="mt-2 text-pretty text-small text-ash">
              Build your bag here, then send your order slip to{" "}
              <a href={IG} target="_blank" rel="noreferrer" className="text-ink underline underline-offset-4">
                @ootd.cross_borders
              </a>{" "}
              to confirm sizing and batch terms.
            </p>
          </div>
          <div>
            <h2 className="text-small font-medium text-ink">Bangladesh delivery</h2>
            <p className="mt-2 text-pretty text-small text-ash">
              Doorstep courier nationwide — ৳80 inside Dhaka, ৳150 outside Dhaka.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
