"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories, products, taka } from "@/lib/products";
import { QuickView } from "@/components/quick-view";
import { IG, IG_EXTRAS } from "@/components/chrome";

const filters = ["All", ...categories];
const ease = [0.16, 1, 0.3, 1] as const;

export default function LookbookPage() {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <section className="shell pb-20 pt-12 md:pt-16">
      <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end">
        <div>
          <h1 className="hero-title font-display text-display text-ink">Lookbook</h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a
            href={IG}
            target="_blank"
            rel="noreferrer"
            className="btn-slide group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-small font-medium text-void"
          >
            <span>@ootd.cross_borders</span>
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
          <a
            href={IG_EXTRAS}
            target="_blank"
            rel="noreferrer"
            className="btn-outline inline-flex min-h-11 items-center rounded-full border border-black/15 bg-panel px-5 py-2.5 text-small text-ink"
          >
            @ootd.extrass_ ↗
          </a>
        </div>
      </div>


      {/* Animated layoutId filter pill bar */}
      <div role="tablist" aria-label="Filter lookbook" className="mt-6 flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={`relative min-h-11 rounded-full px-4 py-2 text-small transition-colors ${
                active ? "text-void" : "text-ash hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="lookbook-pill"
                  transition={{ duration: 0.3, ease }}
                  className="absolute inset-0 rounded-full bg-ink"
                />
              )}
              <span className="relative z-10">{f}</span>
            </button>
          );
        })}
      </div>

      {/* Animated editorial lookbook grid */}
      <motion.div layout className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease, delay: Math.min(i, 6) * 0.04 } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
              transition={{ layout: { duration: 0.32, ease } }}
            >
              <QuickView p={p}>
                <span className="flex items-baseline justify-between gap-3 px-3 py-3">
                  <span className="truncate text-small font-medium">{p.name}</span>
                  <span className="shrink-0 text-small tabular-nums">{taka(p.price)}</span>
                </span>
              </QuickView>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
