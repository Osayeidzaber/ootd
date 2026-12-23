import Link from "next/link";
import { Heading } from "./motion";
import { DirectionAwareHover } from "./ui/direction-aware-hover";
import { products, taka } from "@/lib/products";
import { IG } from "./chrome";

export function InstaGrid() {
  return (
    <section className="shell pt-14 md:pt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-title">
            <Heading text="Seen on Instagram" />
          </h2>
          <p className="mt-2 text-body text-ash">Every piece here was posted on @ootd.cross_borders first.</p>
        </div>
        <a href={IG} target="_blank" rel="noreferrer" className="btn-outline inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-black/20 px-5 text-small font-medium">
          Follow us
        </a>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2 lg:grid-cols-6 lg:gap-3">
        {products.slice(3, 9).map((p) => (
          <Link key={p.slug} href={`/product/${p.slug}`} aria-label={p.name} className="block">
            <DirectionAwareHover imageUrl={p.image} className="aspect-square rounded-lg" childrenClassName="right-3 bottom-3 left-3 hidden lg:block">
              <p className="text-small font-semibold leading-snug">{p.name}</p>
              <p className="mt-0.5 text-small tabular-nums">{taka(p.price)}</p>
            </DirectionAwareHover>
          </Link>
        ))}
      </div>
    </section>
  );
}
