"use client";
import Link from "next/link";
import Image from "next/image";
import { products, taka } from "@/lib/products";
import { Heading, Rise } from "./motion";
import { IG, IG_EXTRAS } from "./chrome";

const feed = products.slice(0, 6);

/** Interactive @ootd.cross_borders Instagram Feed Grid component. */
export function InstaGrid() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-20 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-4">
        <div className="flex items-center gap-3.5">
          <div className="relative size-11 overflow-hidden rounded-full border border-black/15 bg-panel">
            <Image src="/brand/logo.png" alt="OOTD" fill sizes="44px" className="object-cover" />
          </div>
          <div>
            <h2 className="font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] leading-none text-ink">
              <Heading text="From @ootd.cross_borders" />
            </h2>
            <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ash">
              16.1K Followers · Outfit Of The Day 🇧🇩 · @ootd.extrass_
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/lookbook"
            className="btn-outline inline-flex min-h-10 items-center rounded-full border border-black/15 bg-panel px-4 py-2 text-small text-ink"
          >
            Open Lookbook →
          </Link>
          <a
            href={IG}
            target="_blank"
            rel="noreferrer"
            className="btn-slide group inline-flex min-h-10 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-small font-medium text-void"
          >
            <span>Follow on IG</span>
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:grid-cols-6">
        {feed.map((p, i) => (
          <Rise key={p.slug} i={i}>
            <Link
              href={`/product/${p.slug}`}
              className="group relative block aspect-square overflow-hidden rounded-xl border border-black/10 bg-panel"
            >
              <Image
                src={p.image}
                alt={p.name}
                fill
                sizes="(min-width:1024px) 16vw, 33vw"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-black/0 p-2.5 opacity-0 transition-all duration-300 group-hover:bg-black/60 group-hover:opacity-100">
                <p className="line-clamp-2 text-[0.72rem] font-medium leading-tight text-white">{p.name}</p>
                <p className="mt-1 font-mono text-[0.68rem] text-white/80">{taka(p.price)}</p>
              </div>
            </Link>
          </Rise>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between text-[0.78rem] text-ash">
        <span>Tap any post to view sizing &amp; preorder</span>
        <a href={IG_EXTRAS} target="_blank" rel="noreferrer" className="font-mono hover:text-ink">
          Sister page: @ootd.extrass_ ↗
        </a>
      </div>
    </section>
  );
}
