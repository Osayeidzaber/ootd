"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { categories, products } from "@/lib/products";
import { ProductCard } from "./product-card";
import { Dropdown, itemClass } from "./dropdown";

const tabs: string[] = ["All", ...categories];
const sorts = { featured: "Featured", low: "Price: low → high", high: "Price: high → low" } as const;
type Sort = keyof typeof sorts;

export function Shop({ initial = "All" }: { initial?: string }) {
  const router = useRouter();
  const [tab, setTab] = useState(tabs.includes(initial) ? initial : "All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const c = sp.get("c");
    const q = sp.get("q");
    const s = sp.get("s") as Sort | null;
    if (c && tabs.includes(c)) setTab(c);
    if (q) setQuery(q);
    if (s && s in sorts) setSort(s);
  }, []);

  const sync = (nextTab: string, nextQ: string, nextSort: Sort) => {
    const sp = new URLSearchParams();
    if (nextTab !== "All") sp.set("c", nextTab);
    if (nextQ.trim()) sp.set("q", nextQ.trim());
    if (nextSort !== "featured") sp.set("s", nextSort);
    const qs = sp.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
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
      <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-serif text-[clamp(2.4rem,4.8vw,3.75rem)] leading-none text-ink">
            {tab === "All" ? "Shop" : tab}
          </h1>
          <p className="mt-2 text-small text-ash" aria-live="polite">
            {list.length} {list.length === 1 ? "piece" : "pieces"} · preorder based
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
              placeholder="Search..."
              className="min-h-11 w-full rounded-full border border-black/12 bg-panel px-4 py-2 text-small text-ink placeholder:text-ash focus:border-ink focus:outline-none sm:w-52"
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
                    setSort(s);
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

      {/* Clean category pills */}
      <div role="tablist" aria-label="Filter by category" className="mt-5 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setTab(t);
                sync(t, query, sort);
              }}
              className={`press min-h-11 rounded-full border px-4 py-2 text-small transition-colors ${
                active ? "border-ink bg-ink text-void" : "border-black/12 bg-panel text-ash hover:border-ink hover:text-ink"
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      <h2 className="sr-only">Products</h2>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>

      {list.length === 0 && (
        <div className="mt-10 rounded-2xl border border-black/10 bg-panel p-10 text-center">
          <p className="text-body text-ash">No pieces match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setTab("All");
              setQuery("");
              setSort("featured");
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
