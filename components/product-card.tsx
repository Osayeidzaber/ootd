import Link from "next/link";
import { Img } from "./img";
import { Product, taka } from "@/lib/products";

/** Minimal gallery product card — just the photo, title, and price. */
export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="group block min-w-0">
      <div className="relative aspect-[3/4] overflow-hidden bg-raise">
        <Img
          src={p.image}
          alt={p.name}
          fill
          sizes="(min-width:1024px) 30vw, 50vw"
          style={p.pos ? { objectPosition: p.pos } : undefined}
          className={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${p.status === "out" ? "opacity-50 grayscale" : ""}`}
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <h3 className="text-balance text-small leading-snug text-ink group-hover:underline underline-offset-4">
          {p.name}
        </h3>
        <p className="shrink-0 text-small tabular-nums text-ash">{taka(p.price)}</p>
      </div>
    </Link>
  );
}
