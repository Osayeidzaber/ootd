import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/img";
import { Glare, Heading, Rise, Velocity } from "@/components/motion";
import { IG } from "@/components/chrome";
import { InstaGrid } from "@/components/insta-grid";
import { products, taka } from "@/lib/products";

export const metadata: Metadata = { title: "Lookbook — OOTD Cross Borders" };

const heights = ["aspect-[3/4]", "aspect-[4/5]", "aspect-[2/3]", "aspect-square"];

export default function Lookbook() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-6 md:pt-16">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ash">Lookbook · Vol. 03</p>
        <h1 className="mt-2 font-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
          <Heading text="Worn across borders." />
        </h1>
        <p className="mt-4 max-w-[52ch] text-pretty text-body text-ink/75">
          Every frame from the feed, in one place. Tap a look to see sizing and preorder it.
        </p>
      </section>

      <div className="mt-10">
        <Velocity rows={["LOOKBOOK · OUTFIT OF THE DAY ·", "SHOT IN DHAKA · SOURCED WORLDWIDE ·"]} />
      </div>

      <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-6">
        <div className="columns-2 gap-3 sm:gap-4 lg:columns-3">
          {products.map((p, i) => (
            <Rise key={p.slug} i={i % 3} className="mb-3 break-inside-avoid sm:mb-4">
              <Link href={`/product/${p.slug}`} className="group block">
                <div className={`relative ${heights[i % heights.length]} overflow-hidden rounded-2xl border border-black/10 bg-panel`}>
                  <Glare>
                    <div className="relative size-full">
                      <Img
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(min-width:1024px) 33vw, 50vw"
                        style={p.pos ? { objectPosition: p.pos } : undefined}
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12 text-white opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
                        <p className="text-small font-medium leading-snug">{p.name}</p>
                        <p className="mt-1 font-mono text-[0.72rem] text-white/80">{taka(p.price)}</p>
                      </div>
                    </div>
                  </Glare>
                </div>
              </Link>
            </Rise>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <a
            href={IG}
            target="_blank"
            rel="noreferrer"
            className="btn-slide group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 py-3 text-small font-medium text-void"
          >
            <span>More looks on Instagram</span>
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
        </div>
      </section>

      <InstaGrid />
    </>
  );
}
