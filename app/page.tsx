import Link from "next/link";
import Image from "next/image";
import { products, taka } from "@/lib/products";
import { Hero } from "@/components/hero";
import { ProductCard } from "@/components/product-card";
import { Departments } from "@/components/departments";
import { InstaGrid } from "@/components/insta-grid";
import { Img } from "@/components/img";
import { Glare, Heading, Rise, Velocity } from "@/components/motion";
import { IG, IG_DM, IG_EXTRAS } from "@/components/chrome";

export default function Home() {
  const leadA = products.find((p) => p.slug === "accordion-woolen-trouser")!;
  const leadB = products.find((p) => p.slug === "cortiez-embroidered-denim")!;
  const grid = products.filter((p) => p.slug !== leadA.slug && p.slug !== leadB.slug).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Kinetic React Bits ScrollVelocity ribbon */}
      <Velocity rows={["OUTFIT OF THE DAY · CROSS BORDERS · ESTD 2023 ·", "WORLDWIDE PREORDER · DHAKA · @OOTD.CROSS_BORDERS ·"]} />

      {/* Compact 4-column Category Strip */}
      <Departments />

      {/* Asymmetric 7/5 Editorial Feature + 6-Piece Archive Grid */}
      <section className="mx-auto max-w-6xl px-5 pt-20 sm:px-6">
        <div className="flex items-baseline justify-between gap-4 border-b border-black/10 pb-4">
          <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] tracking-[-0.02em] text-ink">
            <Heading text="Archive" />
          </h2>
          <Link href="/shop" className="font-mono text-[0.74rem] uppercase tracking-[0.12em] text-ash hover:text-ink">
            All {products.length} pieces →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          <Rise className="lg:col-span-7">
            <Link href={`/product/${leadA.slug}`} className="group block h-full">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-black/10 bg-panel lg:aspect-auto lg:h-[32rem]">
                <Glare>
                  <div className="relative size-full">
                    <Img
                      src={leadA.image}
                      alt={leadA.name}
                      fill
                      sizes="(min-width:1024px) 56vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <div className="absolute inset-x-6 bottom-6 flex items-baseline justify-between gap-4 text-white">
                      <h3 className="font-serif text-[1.75rem] leading-tight sm:text-[2.15rem]">{leadA.name}</h3>
                      <span className="shrink-0 font-mono text-body tabular-nums">{taka(leadA.price)}</span>
                    </div>
                  </div>
                </Glare>
              </div>
            </Link>
          </Rise>

          <Rise i={1} className="lg:col-span-5">
            <Link href={`/product/${leadB.slug}`} className="group block h-full">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-black/10 bg-panel lg:aspect-auto lg:h-[32rem]">
                <Glare>
                  <div className="relative size-full">
                    <Img
                      src={leadB.image}
                      alt={leadB.name}
                      fill
                      sizes="(min-width:1024px) 40vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <div className="absolute inset-x-6 bottom-6 flex items-baseline justify-between gap-4 text-white">
                      <h3 className="font-serif text-[1.6rem] leading-tight sm:text-[1.95rem]">{leadB.name}</h3>
                      <span className="shrink-0 font-mono text-body tabular-nums">{taka(leadB.price)}</span>
                    </div>
                  </div>
                </Glare>
              </div>
            </Link>
          </Rise>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
          {grid.map((p, i) => (
            <Rise key={p.slug} i={i}>
              <ProductCard p={p} />
            </Rise>
          ))}
        </div>
      </section>

      {/* Dedicated @ootd.cross_borders Instagram Feed Grid */}
      <InstaGrid />

      {/* Tight Preorder & Instagram Card with animated buttons (no Magnet) */}
      <section id="preorder" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-20 sm:px-6">
        <div className="grid gap-10 rounded-2xl border border-black/10 bg-panel p-7 shadow-deep-sm sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14">
          <div>
            <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.6rem)] leading-tight tracking-[-0.02em] text-ink">
              <Heading text="Preorder, straight to BD." />
            </h2>
            <ol className="mt-6 space-y-3.5 text-small text-ink">
              <li className="flex items-baseline gap-4">
                <span className="font-mono text-ash">01</span>
                <span>Pick piece &amp; size, then generate your order slip.</span>
              </li>
              <li className="flex items-baseline gap-4">
                <span className="font-mono text-ash">02</span>
                <span>Send slip to @ootd.cross_borders on IG DM for batch terms.</span>
              </li>
              <li className="flex items-baseline gap-4">
                <span className="font-mono text-ash">03</span>
                <span>14–21 days air transit · ৳80 Dhaka / ৳150 nationwide.</span>
              </li>
            </ol>
            <Link
              href="/preorder"
              className="btn-outline mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-black/15 px-5 py-2 text-small text-ink"
            >
              Full preorder &amp; sizing guide →
            </Link>
          </div>

          <div className="flex flex-col gap-3 border-t border-black/10 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <Image src="/brand/logo-mark.png" alt="OOTD" width={88} height={36} className="mb-2 h-7 w-auto object-contain" />
            <a
              href={IG}
              target="_blank"
              rel="noreferrer"
              className="btn-slide group inline-flex min-h-11 w-full items-center justify-between rounded-full bg-ink px-5 py-2.5 text-small font-medium text-void"
            >
              <span>@ootd.cross_borders</span>
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={IG_EXTRAS}
                target="_blank"
                rel="noreferrer"
                className="btn-outline inline-flex min-h-11 items-center justify-center rounded-full border border-black/15 px-4 py-2.5 text-small text-ink"
              >
                @ootd.extrass_ ↗
              </a>
              <a
                href={IG_DM}
                target="_blank"
                rel="noreferrer"
                className="btn-outline inline-flex min-h-11 items-center justify-center rounded-full border border-black/15 px-4 py-2.5 text-small text-ink"
              >
                DM sizing ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
