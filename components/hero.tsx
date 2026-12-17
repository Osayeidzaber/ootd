"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import Stack from "./rb/Stack";
import { Img } from "./img";
import { Title } from "./motion";
import { products, taka } from "@/lib/products";

const deck = [
  "accordion-woolen-trouser",
  "pleated-gray-striped-trouser",
  "chinese-traditional-jacket",
  "studded-pointed-chelsea-boots",
].map((slug) => products.find((p) => p.slug === slug)!);

const ease = [0.16, 1, 0.3, 1] as const;

/** Clean kinetic hero: SplitText headline, animated fill-sweep buttons (no Magnet), and pure draggable Stack (no circle stamp). */
export function Hero() {
  const [active, setActive] = useState(0);
  const current = deck[active] ?? deck[0];

  const cards = deck.map((p) => (
    <div key={p.slug} className="relative size-full overflow-hidden bg-panel">
      <Img src={p.image} alt={p.name} fill priority sizes="340px" className="pointer-events-none object-cover" />
    </div>
  ));

  return (
    <section className="mx-auto max-w-6xl overflow-x-clip px-5 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Left: Editorial typography + animated buttons */}
        <div>
          <Title
            text="OOTD"
            className="font-serif text-[clamp(4.5rem,11vw,7.75rem)] leading-[0.86] tracking-[-0.03em] text-ink"
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.65, ease, delay: 0.15 } }}
            className="mt-2 font-serif text-[clamp(1.85rem,3.6vw,2.75rem)] italic leading-tight tracking-[-0.015em] text-ash"
          >
            Cross Borders.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.65, ease, delay: 0.25 } }}
            className="mt-5 max-w-[36ch] text-pretty text-lead text-ink/80"
          >
            Worldwide fashion, curated on preorder for Bangladesh.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.65, ease, delay: 0.35 } }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/shop"
              className="btn-slide group inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-7 py-3 text-small font-medium text-void"
            >
              <span>Shop archive</span>
              <span aria-hidden className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/lookbook"
              className="btn-outline group inline-flex min-h-12 items-center gap-2 rounded-full border border-black/15 bg-panel px-6 py-3 text-small font-medium text-ink"
            >
              <span>Lookbook</span>
              <span aria-hidden className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Right: Clean draggable 3D photo stack — zero circle stamp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.75, ease, delay: 0.2 } }}
          className="relative flex flex-col items-center"
        >
          <div className="relative h-[22rem] w-[17rem] sm:h-[26rem] sm:w-[20rem]">
            <Stack
              cards={cards}
              layout="fan"
              visible={4}
              spread={1.05}
              radius={18}
              frame={6}
              frameColor="#ffffff"
              shadow
              sendToBackOnClick
              autoplay
              autoplayDelay={4500}
              pauseOnHover
              onChange={(i) => setActive(i)}
            />
          </div>

          <div className="mt-7 flex min-h-7 items-center justify-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.24, ease } }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
              >
                <Link
                  href={`/product/${current.slug}`}
                  className="inline-flex items-baseline gap-2.5 text-small text-ink hover:underline underline-offset-4"
                >
                  <span className="font-medium">{current.name}</span>
                  <span className="font-mono text-ash tabular-nums">{taka(current.price)}</span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
