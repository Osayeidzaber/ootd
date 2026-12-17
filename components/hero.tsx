"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Img } from "./img";
import { Count, useReady } from "./motion";
import { IG, IG_EXTRAS } from "./chrome";
import { products, taka } from "@/lib/products";

const featured = [
  { slug: "accordion-woolen-trouser", tag: "1.3K LIKES · VIRAL DROP", code: "CB-01" },
  { slug: "pleated-gray-striped-trouser", tag: "TAILORED PINSTRIPE", code: "CB-02" },
  { slug: "chinese-traditional-jacket", tag: "MANDARIN COLLAR", code: "CB-03" },
  { slug: "studded-pointed-chelsea-boots", tag: "MICROFIBER LEATHER", code: "CB-04" },
].map((item) => ({ ...item, product: products.find((p) => p.slug === item.slug)! }));

const ease = [0.16, 1, 0.3, 1] as const;

/** Asymmetric editorial lookbook split hero with manual pause control and zero entry stall. */
export function Hero() {
  const ready = useReady();
  const [active, setActive] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const isPaused = hoverPaused || userPaused;

  useEffect(() => {
    if (!ready || isPaused) return;
    const t = setTimeout(() => setActive((n) => (n + 1) % featured.length), 4800);
    return () => clearTimeout(t);
  }, [ready, isPaused, active]);

  const current = featured[active];

  return (
    <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-6 lg:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        {/* Left editorial column */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease } }}>
          {/* Authentic OOTD Identity Strip */}
          <div className="inline-flex flex-wrap items-center gap-3 rounded-xl border border-white/12 bg-panel/80 px-3.5 py-2">
            <span className="paper-badge inline-flex items-center rounded-md px-2 py-0.5">
              <Image src="/brand/logo-mark.png" alt="OOTD" width={54} height={24} className="h-4 w-auto object-contain" />
            </span>
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink/90">
              Outfit Of The Day 🇧🇩
            </span>
            <span className="h-3 w-px bg-white/15" />
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-gold">Estd. 2023</span>
          </div>

          {/* High-contrast Serif + Sans Headline */}
          <h1 className="mt-7 text-balance text-[clamp(2.85rem,6.5vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.03em] text-ink">
            Bringing{" "}
            <span className="font-serif font-normal italic tracking-[-0.01em] text-gold">worldwide</span>{" "}
            fashion to BD.
          </h1>

          {/* Concise bio copy without straggler wrap */}
          <p className="mt-6 max-w-[48ch] text-pretty text-lead text-ink/75">
            Preorder-based cross-border curation: wide-leg woolen trousers, embroidered raw denim, cropped outerwear, and pointed Chelsea boots flown in for Bangladesh.
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              className="press inline-flex min-h-12 items-center gap-3 rounded-xl bg-ink px-6 py-3.5 font-mono text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-void hover:bg-gold"
            >
              Explore Collection
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/#preorder"
              className="press inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/15 bg-panel/70 px-6 py-3.5 font-mono text-[0.78rem] uppercase tracking-[0.12em] text-ink hover:border-gold/50 hover:text-gold"
            >
              How Preorder Works
            </Link>
          </div>

          {/* Verified Instagram metrics */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-7">
            <div>
              <p className="text-[1.65rem] font-bold tabular-nums leading-none sm:text-[2rem]">
                <Count to={16.1} suffix="K" decimals={1} />
              </p>
              <p className="mt-1.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash">IG Followers</p>
            </div>
            <div>
              <p className="text-[1.65rem] font-bold tabular-nums leading-none sm:text-[2rem]">
                <Count to={116} suffix="+" />
              </p>
              <p className="mt-1.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash">Curated Drops</p>
            </div>
            <div>
              <p className="text-[1.65rem] font-bold tabular-nums leading-none sm:text-[2rem]">
                <Count to={2023} />
              </p>
              <p className="mt-1.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash">Estd. in BD</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.74rem] text-ash">
            <a href={IG} target="_blank" rel="noreferrer" className="hover:text-gold">
              @ootd.cross_borders ✓
            </a>
            <span aria-hidden>·</span>
            <a href={IG_EXTRAS} target="_blank" rel="noreferrer" className="hover:text-gold">
              Sister page: @ootd.extrass_ ↗
            </a>
          </div>
        </motion.div>

        {/* Right Editorial Lookbook Frame + Vertical Thumbnail Rail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: 0.08 } }}
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocus={() => setHoverPaused(true)}
          onBlur={() => setHoverPaused(false)}
          className="grid grid-cols-[1fr_4.5rem] gap-3 sm:grid-cols-[1fr_5.5rem] sm:gap-4"
        >
          {/* Main framed lookbook showcase */}
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/12 bg-panel shadow-deep">
            <Link href={`/product/${current.product.slug}`} className="group relative block aspect-[3/4] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.product.slug}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.5, ease } }}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.22 } }}
                  className="absolute inset-0"
                >
                  <Img
                    src={current.product.image}
                    alt={current.product.name}
                    fill
                    priority
                    sizes="(min-width:1024px) 38vw, 80vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top boarding-pass tag */}
              <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                <span className="rounded-md bg-void/85 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-gold backdrop-blur-md">
                  {current.tag}
                </span>
                <span className="rounded-md bg-void/85 px-2.5 py-1 font-mono text-[0.7rem] text-ink/90 backdrop-blur-md">
                  {current.code} ✈️
                </span>
              </div>

              {/* Bottom editorial caption overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/85 to-transparent p-4 pt-16 sm:p-5">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-gold">
                  {current.product.category} · Preorder Open
                </p>
                <div className="mt-1 flex items-end justify-between gap-3">
                  <p className="text-balance text-lead font-semibold leading-snug text-ink">{current.product.name}</p>
                  <span className="shrink-0 font-mono text-body font-semibold tabular-nums text-ink">{taka(current.product.price)}</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Vertical thumbnail rail switcher + explicit Pause button */}
          <div className="flex flex-col justify-between gap-2.5">
            {featured.map((item, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={item.product.slug}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Preview ${item.product.name}`}
                  aria-pressed={isSelected}
                  className={`group relative flex-1 overflow-hidden rounded-xl border transition-all duration-300 ${
                    isSelected ? "border-gold ring-1 ring-gold/40" : "border-white/10 opacity-60 hover:opacity-95"
                  }`}
                >
                  <Img src={item.product.image} alt="" fill sizes="96px" className="object-cover" />
                  <span className="absolute bottom-1 right-1 rounded bg-void/85 px-1.5 py-0.5 font-mono text-[0.7rem] text-ink">
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-pressed={userPaused}
              aria-label={userPaused ? "Resume lookbook slideshow" : "Pause lookbook slideshow"}
              className="press grid min-h-11 place-items-center rounded-xl border border-white/12 bg-panel font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ash hover:border-gold/50 hover:text-gold"
            >
              {userPaused ? "Play" : "Pause"}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
