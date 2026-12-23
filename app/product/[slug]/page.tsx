import { ViewTransition } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddForm } from "@/components/add-form";
import { ProductCard } from "@/components/product-card";
import { Img } from "@/components/img";
import { ProductTabs } from "@/components/product-tabs";
import { Heading, Rise } from "@/components/motion";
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
    .slice(0, 4);

  return (
    <div className="shell pb-16 pt-10 md:pt-14">
      <nav aria-label="Breadcrumb" className="flex items-center justify-between text-small text-ash">
        <div>
          <Link href="/shop" className="hover:text-ink">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <Link href={`/shop?c=${p.category}`} className="hover:text-ink">
            {p.category}
          </Link>
        </div>
        <Link href="/preorder" className="font-mono text-[0.72rem] uppercase tracking-[0.12em] hover:text-ink">
          Preorder guide →
        </Link>
      </nav>

      <div className="mt-7 grid gap-10 md:grid-cols-2 md:gap-10 lg:gap-16">
        <div className="md:sticky md:top-24 md:self-start">
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-panel shadow-deep-sm">
            <ViewTransition name={`photo-${p.slug}`} share="morph" default="none">
              <div data-product-photo className="relative aspect-[4/5]">
                <Img
                  src={p.image}
                  alt={p.name}
                  fill
                  priority
                  sizes="(min-width:768px) 48vw, 100vw"
                  style={p.pos ? { objectPosition: p.pos } : undefined}
                  className={`object-cover ${p.status === "out" ? "opacity-50 grayscale" : ""}`}
                />
              </div>
            </ViewTransition>
          </div>
        </div>

        <div className="min-w-0 md:pt-1">
          <h1 className="font-display text-title text-ink">{p.name}</h1>
          <p className="mt-3 font-mono text-[1.45rem] font-semibold tabular-nums text-ink">{taka(p.price)}</p>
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

          {/* Animated layoutId Product Tabs */}
          <ProductTabs fitNote={p.fitNote} />
        </div>
      </div>

      <section className="mt-24 border-t border-black/10 pt-12">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-title text-ink">
            <Heading text="Complete the fit" />
          </h2>
          <Link href="/shop" className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash hover:text-ink">
            Shop all →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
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
