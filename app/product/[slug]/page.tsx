import Link from "next/link";
import { notFound } from "next/navigation";
import { AddForm } from "@/components/add-form";
import { ProductCard } from "@/components/product-card";
import { ProductTabs } from "@/components/product-tabs";
import { ProductZoom } from "@/components/product-zoom";
import { Rise } from "@/components/motion";
import { bySlug, products, statusLabel, taka } from "@/lib/products";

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
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-6 sm:pb-8 md:pt-32">
      {/* Architectural breadcrumb + batch bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ash">
        <nav aria-label="Breadcrumb">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/shop" className="hover:text-ink">
            Collection
          </Link>
          <span className="mx-2">/</span>
          <Link href={`/shop?c=${p.category}`} className="text-gold hover:underline">
            {p.category}
          </Link>
        </nav>
        <span>OOTD · CROSS-BORDER PREORDER ✈️</span>
      </div>

      {/* Editorial Split Studio Layout */}
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
        {/* Left: Interactive Zoom Studio Frame + Trust Bar */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProductZoom src={p.image} alt={p.name} pos={p.pos} statusText={statusLabel[p.status]} isOut={p.status === "out"} />

          <div className="mt-4 grid grid-cols-3 gap-2.5 text-center font-mono text-[0.72rem] uppercase tracking-[0.1em]">
            <div className="rounded-xl border border-white/10 bg-panel px-2 py-3 text-ink/85">In-Hand QC ✓</div>
            <div className="rounded-xl border border-white/10 bg-panel px-2 py-3 text-gold">Air Freight ✈️</div>
            <div className="rounded-xl border border-white/10 bg-panel px-2 py-3 text-ink/85">All BD Delivery 🇧🇩</div>
          </div>
        </div>

        {/* Right: Atelier Preorder Order Sheet */}
        <div className="min-w-0">
          <h1 className="text-balance font-serif text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.04] text-ink">{p.name}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <p className="font-mono text-[1.75rem] font-bold tabular-nums text-ink">{taka(p.price)}</p>
            <span className="rounded-md border border-gold/30 bg-gold/10 px-2.5 py-1 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-gold">
              Preorder · 14–21 Days
            </span>
          </div>

          <p className="mt-5 max-w-[52ch] text-pretty text-body leading-relaxed text-ink/80">{p.note}</p>

          {/* Real Garment Spec Matrix */}
          <dl className="mt-6 grid grid-cols-3 gap-2.5">
            {p.fit.map(([k, v], i) => (
              <Rise key={k} i={i}>
                <div className="rounded-xl border border-white/10 bg-panel px-3.5 py-3">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ash">{k}</dt>
                  <dd className="mt-1 text-small font-semibold text-ink">{v}</dd>
                </div>
              </Rise>
            ))}
          </dl>

          {/* Size selector + Piece-accurate Size Chart Modal + Dual CTA */}
          <div className="mt-8 border-t border-white/10 pt-7">
            <AddForm p={p} />
          </div>

          {/* Tabbed Details Panel (Payment & Policy / Timeline / Sizing / BD Delivery) */}
          <ProductTabs />
        </div>
      </div>

      {/* Related Drops */}
      <section className="mt-28 border-t border-white/10 pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-[2.2rem] leading-none text-ink">
            More from the <span className="italic text-gold">archive.</span>
          </h2>
          <Link href="/shop" className="font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ash hover:text-gold">
            View all →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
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
