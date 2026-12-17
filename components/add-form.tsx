"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "./cart";
import { SizeChartButton } from "./size-chart";
import { taka, type Product } from "@/lib/products";

export function AddForm({ p }: { p: Product }) {
  const { add, lines } = useCart();
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [variant, setVariant] = useState<string | null>(p.variants ? p.variants[0] : null);
  const [needsSize, setNeedsSize] = useState(false);
  const sizeRef = useRef<HTMLDivElement>(null);
  const out = p.status === "out";

  const existingQty = lines
    .filter((l) => l.slug === p.slug && l.size === (size ?? undefined) && l.variant === (variant ?? undefined))
    .reduce((s, l) => s + l.qty, 0);

  const handleAdd = () => {
    if (!size) {
      setNeedsSize(true);
      sizeRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setNeedsSize(false);
    add({ slug: p.slug, size, variant: variant ?? undefined, qty: 1 });
  };

  return (
    <div ref={sizeRef}>
      {p.variants && p.variants.length > 0 && (
        <div className="mb-5">
          <p className="text-small text-ash">Color</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {p.variants.map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={variant === v}
                onClick={() => setVariant(v)}
                className={`press min-h-11 rounded-full border px-4 py-2 text-small transition-colors ${
                  variant === v ? "border-ink bg-ink text-void" : "border-black/15 text-ink hover:border-ink"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-4">
        <p className="text-small text-ash">Size</p>
        <SizeChartButton product={p} />
      </div>

      <div className="mt-2 flex flex-wrap gap-2">
        {p.sizes.map((s) => (
          <button
            key={s}
            type="button"
            disabled={out}
            aria-pressed={size === s}
            onClick={() => {
              setSize(s);
              setNeedsSize(false);
            }}
            className={`press min-h-11 min-w-12 rounded-full border px-4 py-2 text-small transition-colors disabled:opacity-40 ${
              size === s
                ? "border-ink bg-ink text-void"
                : needsSize
                  ? "border-few text-ink"
                  : "border-black/15 text-ink hover:border-ink"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {needsSize && (
        <p role="alert" className="mt-2 text-small text-few">
          Select a size first.
        </p>
      )}

      <div className="mt-7" aria-live="polite">
        {existingQty > 0 ? (
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/cart"
              className="press inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-7 py-3 text-small font-medium text-void hover:bg-black/80"
            >
              In bag ({existingQty}) · Checkout →
            </Link>
            <button
              type="button"
              onClick={handleAdd}
              className="press min-h-12 rounded-full border border-black/15 px-5 py-3 text-small text-ink hover:border-ink"
            >
              +1
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={out}
            onClick={handleAdd}
            className="press min-h-12 w-full rounded-full bg-ink px-6 py-3.5 text-small font-medium text-void hover:bg-black/80 disabled:opacity-40 sm:w-auto sm:min-w-56"
          >
            {out ? "Closed" : `Add to bag · ${taka(p.price)}`}
          </button>
        )}
      </div>
    </div>
  );
}
