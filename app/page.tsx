import Link from "next/link";
import Image from "next/image";
import { categories, products } from "@/lib/products";
import { Hero } from "@/components/hero";
import { HighlightsStrip } from "@/components/highlights";
import { EditorialGrid } from "@/components/editorial-grid";
import { CrossBorderSteps } from "@/components/cross-border-steps";
import { IG, IG_DM, IG_EXTRAS } from "@/components/chrome";
import { Rise } from "@/components/motion";

const categoryMeta: Record<string, { img: string; desc: string }> = {
  Bottoms: { img: "/products/accordion-trouser.jpg", desc: "Accordion woolens, pinstripes, and raw embroidered denim." },
  Jackets: { img: "/products/cropped-leather.jpg", desc: "Cropped leather, warm apricot embroidery, and mandarin collars." },
  Footwear: { img: "/products/studded-boots.jpg", desc: "Pointed-toe studded and silver-buckle Chelsea boots." },
  Accessories: { img: "/products/leather-belt.jpg", desc: "Classic engraved western-buckle leather belts." },
};

export default function Home() {
  return (
    <>
      <Hero />

      {/* Static Editorial Dispatch Bar */}
      <div className="border-y border-white/10 bg-panel/90">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink/85 sm:grid-cols-4 sm:divide-y-0">
          <div className="px-4 py-4 text-center">Preorder Batch Open</div>
          <div className="px-4 py-4 text-center text-gold">14–21 Day Air Freight ✈️</div>
          <div className="px-4 py-4 text-center">Dhaka ৳80 · Nationwide ৳150</div>
          <div className="px-4 py-4 text-center">Confirmed via IG DM</div>
        </div>
      </div>

      {/* Interactive Instagram Story Highlights (Reviews, cross border, Fit game) */}
      <HighlightsStrip />

      {/* Asymmetric 12-column editorial magazine grid */}
      <EditorialGrid />

      {/* Architectural Department Index */}
      <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <h2 className="text-balance font-serif text-[clamp(2rem,4vw,3.1rem)] leading-tight text-ink">
            Curated by <span className="italic text-gold">category.</span>
          </h2>
          <p className="max-w-[38ch] text-pretty text-small text-ash">
            Hand-picked worldwide silhouettes chosen for fabric weight, drape, and lasting cross-border value.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const count = products.filter((p) => p.category === c).length;
            return (
              <Rise key={c} i={i}>
                <Link
                  href={`/shop?c=${c}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-panel transition-colors hover:border-gold/45"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-raise">
                    <Image
                      src={categoryMeta[c].img}
                      alt={c}
                      fill
                      sizes="(min-width:1024px) 25vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <span className="absolute right-3 top-3 rounded bg-void/85 px-2.5 py-1 font-mono text-[0.7rem] text-gold backdrop-blur-md">
                      {count} pcs
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-[1.75rem] leading-none text-ink group-hover:text-gold">{c}</h3>
                      <p className="mt-2 text-pretty text-small text-ash">{categoryMeta[c].desc}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink/85 group-hover:text-gold">
                      Browse {c} →
                    </span>
                  </div>
                </Link>
              </Rise>
            );
          })}
        </div>
      </section>

      {/* Boarding-Pass Cross-Border Preorder Timeline + BD Delivery Estimator */}
      <CrossBorderSteps />

      {/* Sister Label @ootd.extrass_ + Instagram Community CTA */}
      <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-6">
        <div className="wash grid items-center gap-8 rounded-[1.75rem] p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:p-14">
          <div>
            <h2 className="text-balance font-serif text-[clamp(2rem,4vw,3.1rem)] leading-[1.04] text-ink">
              In-hand previews &amp; extra archive finds on <span className="italic text-gold">Instagram.</span>
            </h2>
            <p className="mt-4 max-w-[48ch] text-pretty text-small text-ink/75">
              Join 16.1K followers on <span className="text-ink">@ootd.cross_borders</span> for main preorder batches, and visit our sister page{" "}
              <span className="text-gold">@ootd.extrass_</span> for bonus pieces, styling inspo, and daily extras.
            </p>
            <div className="mt-5 inline-flex items-center gap-3">
              <span className="paper-badge inline-flex items-center rounded-lg px-2.5 py-1">
                <Image src="/brand/logo-mark.png" alt="OOTD" width={64} height={28} className="h-5 w-auto object-contain" />
              </span>
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ash">Outfit Of The Day 🇧🇩 · Estd. 2023</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={IG}
              target="_blank"
              rel="noreferrer"
              className="press flex min-h-12 items-center justify-between rounded-xl bg-ink px-6 py-4 font-mono text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-void hover:bg-gold"
            >
              <span>Follow @ootd.cross_borders</span>
              <span>↗</span>
            </a>
            <a
              href={IG_EXTRAS}
              target="_blank"
              rel="noreferrer"
              className="press flex min-h-12 items-center justify-between rounded-xl border border-gold/40 bg-gold/10 px-6 py-4 font-mono text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-gold hover:bg-gold hover:text-void"
            >
              <span>Explore @ootd.extrass_</span>
              <span>↗</span>
            </a>
            <a
              href={IG_DM}
              target="_blank"
              rel="noreferrer"
              className="press flex min-h-12 items-center justify-between rounded-xl border border-white/15 px-6 py-4 font-mono text-[0.76rem] uppercase tracking-[0.12em] text-ink/85 hover:border-white/40 hover:text-ink"
            >
              <span>DM for size chart &amp; orders</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
