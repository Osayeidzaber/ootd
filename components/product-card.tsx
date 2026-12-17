import Link from "next/link";
import { Img } from "./img";
import { Glare } from "./motion";
import { Product, taka } from "@/lib/products";

/** Editorial gallery card — outer target stays still while child surface carries hover motion (per animate.md). */
export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="group block min-w-0">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-black/10 bg-panel transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:shadow-deep-sm">
        <Glare>
          <div className="relative size-full">
            <Img
              src={p.image}
              alt={p.name}
              fill
              sizes="(min-width:1024px) 30vw, 50vw"
              style={p.pos ? { objectPosition: p.pos } : undefined}
              className={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${p.status === "out" ? "opacity-50 grayscale" : ""}`}
            />
          </div>
        </Glare>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="text-balance text-small font-medium leading-snug text-ink group-hover:underline underline-offset-4">
          {p.name}
        </h3>
        <p className="shrink-0 font-mono text-small tabular-nums text-ash">{taka(p.price)}</p>
      </div>
    </Link>
  );
}
