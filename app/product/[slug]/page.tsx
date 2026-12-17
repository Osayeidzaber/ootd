import Link from "next/link";
import { notFound } from "next/navigation";
import { AddForm } from "@/components/add-form";
import { ProductCard } from "@/components/product-card";
import { ProductZoom } from "@/components/product-zoom";
import { IG_DM } from "@/components/chrome";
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

      <div className="mt-8 grid gap-10 md:grid-cols-[1.05fr_1fr] md:gap-16">
        <div className="md:sticky md:top-24 md:self-start">
          <ProductZoom src={p.image} alt={p.name} pos={p.pos} isOut={p.status === "out"} />
        </div>

        <div className="min-w-0 md:pt-2">
          <h1 className="text-balance font-serif text-[clamp(2rem,3.8vw,3rem)] leading-[1.05] text-ink">{p.name}</h1>
          <p className="mt-2 text-lead tabular-nums text-ash">{taka(p.price)}</p>
          <p className="mt-5 max-w-[46ch] text-pretty text-body text-ink/80">{p.note}</p>

          <p className="mt-4 text-small text-ash">
            {p.fit.map(([, v]) => v).join(" · ")}
          </p>

          <div className="mt-8 border-t border-black/10 pt-7">
            <AddForm p={p} />
          </div>

          <div className="mt-10 space-y-2 border-t border-black/10 pt-6 text-small text-ash">
            <p>Preorder based · typically 14–21 days to Dhaka.</p>
            <p>Payment &amp; batch terms confirmed via Instagram DM. Delivery ৳80 Dhaka / ৳150 outside.</p>
            <p className="pt-1">
              <a href={IG_DM} target="_blank" rel="noreferrer" className="text-ink underline underline-offset-4 hover:opacity-70">
                DM @ootd.cross_borders for sizing help ↗
              </a>
            </p>
          </div>
        </div>
      </div>

      <section className="mt-28 border-t border-black/10 pt-12">
        <h2 className="font-serif text-[1.75rem] text-ink">More pieces</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
          {more.map((x) => (
            <ProductCard key={x.slug} p={x} />
          ))}
        </div>
      </section>
    </div>
  );
}
