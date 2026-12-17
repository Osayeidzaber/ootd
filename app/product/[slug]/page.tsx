import Link from "next/link";
import { notFound } from "next/navigation";
import { AddForm } from "@/components/add-form";
import { ProductCard } from "@/components/product-card";
import { ProductZoom } from "@/components/product-zoom";
import Image from "next/image";
import { IG_DM } from "@/components/chrome";
import { ProductTabs } from "@/components/product-tabs";
import { Rise } from "@/components/motion";
import { bySlug, products, taka } from "@/lib/products";

export const instant = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  return { title: p ? `${p.name} — OOTD Cross Borders` : "OOTD Cross Borders" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const more = products
    .filter((x) => x.slug !== p.slug)
    .sort((a) => (a.category === p.category ? -1 : 1))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-6 md:pt-14">
      <nav aria-label="Breadcrumb" className="text-small text-ash">
        <Link href="/shop" className="hover:text-ink">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/shop?c=${p.category}`} className="hover:text-ink">
          {p.category}
        </Link>
      </nav>

      <div className="mt-7 grid gap-10 md:grid-cols-[1.08fr_1fr] md:gap-14">
        <div className="md:sticky md:top-24 md:self-start">
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-panel">
            <ProductZoom src={p.image} alt={p.name} pos={p.pos} isOut={p.status === "out"} />
          </div>
          <p className="mt-2.5 text-center font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ash">
            Tap photo to inspect · 2× zoom
          </p>
        </div>

        <Rise className="min-w-0 md:pt-1">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ash">{p.category} · Preorder</p>
          <h1 className="mt-2 text-balance font-serif text-[clamp(2.1rem,4vw,3.1rem)] leading-[1.04] text-ink">{p.name}</h1>
          <p className="mt-3 font-mono text-[1.4rem] font-semibold tabular-nums text-ink">{taka(p.price)}</p>
          <p className="mt-4 max-w-[46ch] text-pretty text-body text-ink/80">{p.note}</p>

          {/* Clean inline hairline spec row */}
          <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-black/10 py-4">
            {p.fit.map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ash">{k}</dt>
                <dd className="mt-0.5 text-small font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7">
            <AddForm p={p} />
          </div>

          <ProductTabs />

          <a
            href={IG_DM}
            target="_blank"
            rel="noreferrer"
            className="group mt-5 flex items-center justify-between gap-4 rounded-2xl border border-black/10 bg-panel p-4 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-deep-sm"
          >
            <span className="flex items-center gap-3">
              <span className="relative size-10 overflow-hidden rounded-xl border border-black/10">
                <Image src="/brand/logo.png" alt="" fill sizes="40px" className="object-cover" />
              </span>
              <span>
                <span className="block text-small font-medium text-ink">Ask about this piece</span>
                <span className="block font-mono text-[0.7rem] text-ash">@ootd.cross_borders · replies fast</span>
              </span>
            </span>
            <span aria-hidden className="text-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
        </Rise>
      </div>

      <section className="mt-24 border-t border-black/10 pt-12">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-[1.75rem] text-ink">More pieces</h2>
          <Link href="/shop" className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash hover:text-ink">
            Shop all →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
          {more.map((x, i) => (
            <Rise key={x.slug} i={i}>
              <ProductCard p={x} />
            </Rise>
          ))}
        </div>
      </section>
    </div>
  );
}
