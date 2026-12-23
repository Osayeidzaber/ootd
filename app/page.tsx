import Link from "next/link";
import Image from "next/image";
import { bySlug, products, taka } from "@/lib/products";
import { Hero } from "@/components/hero";
import { ProductCard } from "@/components/product-card";
import { Departments } from "@/components/departments";
import { InstaGrid } from "@/components/insta-grid";
import { Heading, Rise, Wipe } from "@/components/motion";
import { IG_DM } from "@/components/chrome";

const steps = [
  ["Pick your piece and size", "Every piece has its own size chart. Add what you want to your bag."],
  ["Send us your order slip", "Checkout writes the slip for you. Send it on Instagram and we confirm the terms for that batch."],
  ["We fly it to Dhaka", "Allow 14–21 days for sourcing and air freight, then a courier brings it to your door."],
];

export default function Home() {
  const feature = bySlug("pleated-gray-striped-trouser")!;
  const fresh = products.filter((p) => p.isNew).slice(0, 4);
  const rest = products.filter((p) => !p.isNew).slice(0, 4);

  return (
    <>
      <Hero />
      <Departments />

      <section className="shell pt-14 md:pt-20">
        <h2 className="font-display text-title">
          <Heading text="New in" />
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">
          {fresh.map((p, i) => (
            <Rise key={p.slug} i={i}>
              <ProductCard p={p} />
            </Rise>
          ))}
        </div>
      </section>

      <section className="on-ink mt-14 grid bg-ink text-void md:mt-20 lg:grid-cols-2">
        <Wipe className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[34rem]">
          <div className="relative size-full bg-white">
            <Image src={feature.image} alt={feature.name} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-top" />
          </div>
        </Wipe>
        <div className="flex flex-col justify-between gap-8 px-[clamp(1.25rem,4vw,4rem)] py-10 lg:py-14">
          <h2 className="font-display text-title">
            <Heading text="Pinstripe, cut very wide." />
          </h2>
          <div>
            <p className="max-w-[46ch] text-pretty text-body text-void/75">{feature.note}</p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/20 pt-5">
              {feature.fit.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-small text-void/65">{k}</dt>
                  <dd className="mt-1 text-body font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link href={`/product/${feature.slug}`} className="press inline-flex min-h-12 items-center whitespace-nowrap rounded-full bg-void px-8 text-body font-semibold text-ink hover:bg-white">
                Choose your size
              </Link>
              <p className="text-lead font-semibold tabular-nums">{taka(feature.price)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell pt-14 md:pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-title">
            <Heading text="Leather, boots and denim" />
          </h2>
          <Link href="/shop" className="inline-flex min-h-11 shrink-0 items-center text-body font-medium underline underline-offset-4">
            Shop all {products.length}
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-5 lg:grid-cols-4">
          {rest.map((p, i) => (
            <Rise key={p.slug} i={i}>
              <ProductCard p={p} />
            </Rise>
          ))}
        </div>
      </section>

      <section id="preorder" className="mt-14 scroll-mt-16 bg-raise py-12 md:mt-20 md:py-16">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-[16ch] font-display text-title">
              <Heading text="How your preorder gets here" />
            </h2>
            <a
              href={IG_DM}
              target="_blank"
              rel="noreferrer"
              className="btn-outline inline-flex min-h-12 items-center whitespace-nowrap rounded-full border border-black/25 px-6 text-body font-medium"
            >
              Ask us on Instagram
            </a>
          </div>
          <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-8">
            {steps.map(([title, body], i) => (
              <li key={title}>
                <Rise i={i}>
                  <h3 className="max-w-[14ch] font-display text-[1.75rem] leading-none">{title}</h3>
                  <p className="mt-3 max-w-[38ch] text-pretty text-body text-ash">{body}</p>
                </Rise>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <InstaGrid />
    </>
  );
}
