import Link from "next/link";
import { Img } from "./img";
import { products, taka } from "@/lib/products";

/** Calm, understated split hero — just the brand line, one link, and the lead piece. */
export function Hero() {
  const lead = products[0];

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-6 md:pt-20">
      <div className="grid items-end gap-10 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <div className="pb-2">
          <h1 className="text-balance font-serif text-[clamp(2.8rem,6vw,4.75rem)] leading-[0.98] tracking-[-0.02em] text-ink">
            Outfit of the day,{" "}
            <span className="italic">across borders.</span>
          </h1>
          <p className="mt-5 max-w-[38ch] text-pretty text-body text-ash">
            Preorder-based worldwide fashion brought to Bangladesh. Estd. 2023.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <Link
              href="/shop"
              className="press inline-flex min-h-11 items-center rounded-full bg-ink px-6 py-2.5 text-small font-medium text-void hover:bg-black/80"
            >
              Shop all
            </Link>
            <Link href="/#preorder" className="min-h-11 inline-flex items-center text-small text-ash hover:text-ink">
              How it works
            </Link>
          </div>
        </div>

        <Link href={`/product/${lead.slug}`} className="group block">
          <div className="relative aspect-[3/4] overflow-hidden bg-raise">
            <Img
              src={lead.image}
              alt={lead.name}
              fill
              priority
              sizes="(min-width:768px) 42vw, 100vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-4 text-small">
            <span className="text-ink group-hover:underline underline-offset-4">{lead.name}</span>
            <span className="shrink-0 tabular-nums text-ash">{taka(lead.price)}</span>
          </div>
        </Link>
      </div>
    </section>
  );
}
