"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { categories, products } from "@/lib/products";
import { ProductCard } from "./product-card";
import { Dropdown, itemClass } from "./dropdown";

const tabs: string[] = ["All", ...categories];
const sorts = { featured: "Featured", low: "Price: low → high", high: "Price: high → low" } as const;
type Sort = keyof typeof sorts;
const ease = [0.16, 1, 0.3, 1] as const;

export function Shop({ initialQuery = "" }: { initialQuery?: string }) {
  const params = useSearchParams();
  const c = params.get("c") ?? "";
  const sp = params.get("s") ?? "";
  const tab = tabs.includes(c) ? c : "All";
  const sort: Sort = sp in sorts ? (sp as Sort) : "featured";
  const [query, setQuery] = useState(initialQuery);

  const sync = (nextTab: string, nextQ: string, nextSort: Sort) => {
    const next = new URLSearchParams();
    if (nextTab !== "All") next.set("c", nextTab);
    if (nextQ.trim()) next.set("q", nextQ.trim());
    if (nextSort !== "featured") next.set("s", nextSort);
    const qs = next.toString();
    window.history.replaceState(null, "", qs ? `/shop?${qs}` : "/shop");
  };

  const list = useMemo(() => {
    let l = products.filter((p) => (tab === "All" ? true : p.category === tab));
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      l = l.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.note.toLowerCase().includes(q));
    }
    return sort === "featured" ? l : [...l].sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
  }, [tab, query, sort]);

  return (
    <>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-display text-ink">
            {tab === "All" ? "All pieces" : tab}
          </h1>
          <p className="mt-3 text-body text-ash" aria-live="polite">
            {list.length} {list.length === 1 ? "piece" : "pieces"} open for preorder
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:flex-none">
            <label htmlFor="shop-search" className="sr-only">
              Search pieces
            </label>
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                sync(tab, e.target.value, sort);
              }}
              placeholder="Search pieces"
              className="min-h-11 w-full rounded-full border border-black/12 bg-panel px-4 py-2 text-small text-ink placeholder:text-ash focus:border-ink sm:w-64"
            />
          </div>
          <Dropdown
            align="right"
            label={<><span className="text-ash">Sort:</span> {sorts[sort]}</>}
            className="min-h-11 rounded-full border border-black/12 bg-panel px-4 py-2 text-small"
          >
            {(close) =>
              (Object.keys(sorts) as Sort[]).map((s) => (
                <button
                  key={s}
                  role="menuitem"
                  onClick={() => {
                    sync(tab, query, s);
                    close();
                  }}
                  className={itemClass}
                >
                  {sorts[s]} {sort === s && <span aria-hidden>✓</span>}
                </button>
              ))
            }
          </Dropdown>
        </div>
      </div>

      <div className="under-header sticky top-16 z-20 -mx-[clamp(1.25rem,3vw,3rem)] mt-8 border-y border-black/10 bg-void px-[clamp(1.25rem,3vw,3rem)] py-3">
      <div role="tablist" aria-label="Filter by category" className="no-scrollbar flex gap-1 overflow-x-auto">
        {tabs.map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                sync(t, query, sort);
              }}
              className={`press relative min-h-11 shrink-0 rounded-full px-4 text-body font-medium transition-colors ${active ? "text-void" : "text-ash hover:text-ink"}`}
            >
              {active && (
                <motion.span layoutId="shop-pill" transition={{ duration: 0.35, ease }} className="absolute inset-0 rounded-full bg-ink" />
              )}
              <span className="relative">{t}</span>
            </button>
          );
        })}
      </div>
      </div>

      <h2 className="sr-only">Products</h2>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <motion.div
              key={p.slug}
              layout="position"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.4, ease }}
            >
              <ProductCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {list.length === 0 && (
        <div className="mt-10 rounded-2xl border border-black/10 bg-panel p-10 text-center">
          <p className="text-body text-ash">No pieces match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              sync("All", "", "featured");
            }}
            className="press mt-4 min-h-11 rounded-full bg-ink px-5 py-2 text-small text-void"
          >
            Reset
          </button>
        </div>
      )}
    </>
  );
}
