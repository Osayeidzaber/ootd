"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { categories, products } from "@/lib/products";
import { ProductCard } from "./product-card";
import { Dropdown, itemClass } from "./dropdown";

const tabs: string[] = ["All", ...categories];
const label = (t: string) => (t === "All" ? "All Drops" : t);
const blurb: Record<string, string> = {
  All: "The complete cross-border preorder archive—curated worldwide silhouettes flown straight to Bangladesh.",
  Bottoms: "Accordion woolen trousers, pleated pinstripes, vintage suit cuts, and embroidered raw denim.",
  Jackets: "Cropped leather, warm apricot embroidery, and Chinese traditional mandarin-collar outerwear.",
  Footwear: "Pointed-toe studded and silver-buckle Chelsea boots crafted in microfiber leather.",
  Accessories: "Classic western-hardware leather belts designed to finish every monochrome fit.",
};

const sorts = { featured: "Featured", low: "Price: low → high", high: "Price: high → low" } as const;
type Sort = keyof typeof sorts;
const ease = [0.16, 1, 0.3, 1] as const;

export function Shop({ initial = "All" }: { initial?: string }) {
  const router = useRouter();
  const [tab, setTab] = useState(tabs.includes(initial) ? initial : "All");
  const [newOnly, setNewOnly] = useState(initial === "New");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const c = sp.get("c");
    const q = sp.get("q");
    const s = sp.get("s") as Sort | null;
    if (c === "New") {
      setTab("All");
      setNewOnly(true);
    } else if (c && tabs.includes(c)) {
      setTab(c);
      setNewOnly(false);
    }
    if (q) setQuery(q);
    if (s && s in sorts) setSort(s);
  }, []);

  const syncUrl = (nextTab: string, nextNew: boolean, nextQ: string, nextSort: Sort) => {
    const sp = new URLSearchParams();
    if (nextNew) sp.set("c", "New");
    else if (nextTab !== "All") sp.set("c", nextTab);
    if (nextQ.trim()) sp.set("q", nextQ.trim());
    if (nextSort !== "featured") sp.set("s", nextSort);
    const qs = sp.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: products.length };
    for (const c of categories) map[c] = products.filter((p) => p.category === c).length;
    return map;
  }, []);

  const list = useMemo(() => {
    let l = products.filter((p) => (tab === "All" ? true : p.category === tab));
    if (newOnly) l = l.filter((p) => p.isNew);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      l = l.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.note.toLowerCase().includes(q) ||
          p.fit.some(([, v]) => v.toLowerCase().includes(q)),
      );
    }
    return sort === "featured" ? l : [...l].sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
  }, [tab, newOnly, query, sort]);

  const activeTabIdx = tabs.indexOf(tab);
  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = tabs[(activeTabIdx + 1) % tabs.length];
      setTab(next);
      setNewOnly(false);
      syncUrl(next, false, query, sort);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const next = tabs[(activeTabIdx - 1 + tabs.length) % tabs.length];
      setTab(next);
      setNewOnly(false);
      syncUrl(next, false, query, sort);
    }
  };

  const headingText = newOnly ? "New Drops" : label(tab);

  return (
    <>
      {/* Editorial Collection Header */}
      <div className="border-b border-white/10 pb-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={headingText}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease } }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.14 } }}
              >
                <h1 className="text-balance font-serif text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.98] text-ink">{headingText}</h1>
                <p className="mt-3 max-w-[48ch] text-pretty text-small text-ink/75 sm:text-body">
                  {newOnly ? "Latest arrivals open for preorder across trousers, outerwear, and raw denim." : blurb[tab]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="archive-search" className="mb-1.5 block font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ash">
              Search archive
            </label>
            <div className="relative">
              <input
                id="archive-search"
                type="search"
                value={query}
                onChange={(e) => {
                  const v = e.target.value;
                  setQuery(v);
                  syncUrl(tab, newOnly, v, sort);
                }}
                placeholder="Trousers, denim, boots..."
                className="min-h-11 w-full rounded-xl border border-white/15 bg-panel px-4 py-3 pr-11 font-mono text-[0.8rem] text-ink placeholder:text-ash focus:border-gold/60 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    syncUrl(tab, newOnly, "", sort);
                  }}
                  aria-label="Clear search"
                  className="absolute right-0.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center font-mono text-small text-ash hover:text-ink"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Streamlined Filter Bar: 5 tabs + New toggle + Sort, all >=44px touch targets */}
      <div className="sticky top-16 z-20 -mx-5 border-b border-white/10 bg-void/92 px-5 py-3.5 backdrop-blur-xl sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter by department"
            onKeyDown={onTabKeyDown}
            className="flex max-w-full gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none]"
          >
            {tabs.map((t) => {
              const active = !newOnly && tab === t;
              return (
                <button
                  key={t}
                  id={`shop-tab-${t}`}
                  role="tab"
                  aria-selected={active}
                  aria-controls="shop-grid-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => {
                    setTab(t);
                    setNewOnly(false);
                    syncUrl(t, false, query, sort);
                  }}
                  className={`press inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 font-mono text-[0.74rem] uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "border-gold bg-gold font-semibold text-void"
                      : "border-white/10 bg-panel text-ink/80 hover:border-white/25 hover:text-ink"
                  }`}
                >
                  <span>{label(t)}</span>
                  <span className={active ? "text-void/75" : "text-ash"}>({counts[t]})</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={newOnly}
              onClick={() => {
                const next = !newOnly;
                setNewOnly(next);
                if (next) setTab("All");
                syncUrl(next ? "All" : tab, next, query, sort);
              }}
              className={`press min-h-11 rounded-lg border px-3.5 py-2 font-mono text-[0.74rem] uppercase tracking-[0.1em] transition-colors ${
                newOnly ? "border-gold bg-gold font-semibold text-void" : "border-white/12 bg-panel text-ink/80 hover:border-gold/50"
              }`}
            >
              New Only
            </button>

            <Dropdown
              align="right"
              label={
                <>
                  <span className="text-ash">Sort:</span> {sorts[sort]}
                </>
              }
              className="min-h-11 rounded-lg border border-white/12 bg-panel px-3.5 py-2 font-mono text-[0.74rem]"
            >
              {(close) =>
                (Object.keys(sorts) as Sort[]).map((s) => (
                  <button
                    key={s}
                    role="menuitem"
                    onClick={() => {
                      setSort(s);
                      syncUrl(tab, newOnly, query, s);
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
      </div>

      {/* Live results announcement + semantic h2 heading to fix skipped-heading (F14) */}
      <div id="shop-grid-panel" role="tabpanel" aria-labelledby={`shop-tab-${tab}`}>
        <h2 className="sr-only">Products in {headingText}</h2>
        <div className="mt-6 flex items-center justify-between font-mono text-[0.74rem] uppercase tracking-[0.12em] text-ash">
          <span aria-live="polite">
            Showing {list.length} {list.length === 1 ? "piece" : "pieces"}
          </span>
          {(query || newOnly || tab !== "All" || sort !== "featured") && (
            <button
              type="button"
              onClick={() => {
                setTab("All");
                setNewOnly(false);
                setQuery("");
                setSort("featured");
                syncUrl("All", false, "", "featured");
              }}
              className="min-h-11 px-2 text-gold hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        <motion.div layout className="mt-5 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.28, ease, delay: Math.min(i, 8) * 0.03 } }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.14 } }}
                transition={{ layout: { duration: 0.28, ease } }}
              >
                <ProductCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && (
          <div className="mt-8 rounded-2xl border border-white/10 bg-panel p-12 text-center">
            <p className="font-serif text-[1.75rem] text-ink">No matching pieces found.</p>
            <p className="mt-2 text-small text-ash">Try clearing your search or switching departments.</p>
            <button
              onClick={() => {
                setTab("All");
                setNewOnly(false);
                setQuery("");
                setSort("featured");
                syncUrl("All", false, "", "featured");
              }}
              className="press mt-6 min-h-11 rounded-xl bg-ink px-6 py-3 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-void hover:bg-gold"
            >
              Show all drops
            </button>
          </div>
        )}
      </div>
    </>
  );
}
