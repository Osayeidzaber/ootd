"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { categories, products } from "@/lib/products";
import { ProductCard } from "./product-card";

const tabs: string[] = ["All", ...categories];

export function Shop({ initial = "All" }: { initial?: string }) {
  const router = useRouter();
  const [tab, setTab] = useState(tabs.includes(initial) ? initial : "All");

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("c");
    if (c && tabs.includes(c)) setTab(c);
  }, []);

  const selectTab = (next: string) => {
    setTab(next);
    router.replace(next === "All" ? "/shop" : `/shop?c=${next}`, { scroll: false });
  };

  const list = useMemo(
    () => products.filter((p) => (tab === "All" ? true : p.category === tab)),
    [tab],
  );

  return (
    <>
      <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-6 sm:flex-row sm:items-end">
        <h1 className="font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none text-ink">
          {tab === "All" ? "Shop" : tab}
        </h1>

        <div role="tablist" aria-label="Filter by category" className="flex flex-wrap items-center gap-5">
          {tabs.map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectTab(t)}
                className={`min-h-11 text-small transition-colors ${
                  active ? "text-ink underline underline-offset-4" : "text-ash hover:text-ink"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <h2 className="sr-only">Products</h2>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
