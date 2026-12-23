"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart";
import { flyToBag } from "./fly-to-bag";
import { IG_DM } from "./chrome";
import { SizeChartButton } from "./size-chart";
import { taka, type Product } from "@/lib/products";

export function AddForm({ p }: { p: Product }) {
  const { add, lines, setBagOpen } = useCart();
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
    flyToBag(document.querySelector("[data-product-photo]"));
    setTimeout(() => setBagOpen(true), 550);
  };

  return (
    <div ref={sizeRef}>
      {p.variants && p.variants.length > 0 && (
        <div className="mb-5">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash">
            Color {variant ? <span className="text-ink">· {variant}</span> : null}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {p.variants.map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={variant === v}
                onClick={() => setVariant(v)}
                className={`press min-h-11 rounded-full border px-4 py-2 text-small transition-colors ${
                  variant === v ? "border-ink bg-ink text-void" : "border-black/15 bg-panel text-ink hover:border-ink"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash">
          Size {size ? <span className="text-ink">· {size}</span> : null}
        </p>
        <SizeChartButton product={p} />
      </div>

      <div className="mt-2.5 flex flex-wrap gap-2">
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
                  ? "border-few bg-panel text-ink"
                  : "border-black/15 bg-panel text-ink hover:border-ink"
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
        <AnimatePresence mode="popLayout" initial={false}>
          {existingQty > 0 ? (
            <motion.div
              key="in"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.25 } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.14 } }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                href="/cart"
                className="btn-slide group inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-small font-medium text-void"
              >
                <span>In bag ({existingQty}) · Checkout</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <button
                type="button"
                onClick={handleAdd}
                className="btn-outline min-h-12 rounded-full border border-black/15 bg-panel px-5 py-3 text-small text-ink"
              >
                +1
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="add"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.25 } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.14 } }}
              className="grid gap-2.5 sm:grid-cols-[1.25fr_1fr]"
            >
              <button
                type="button"
                disabled={out}
                onClick={handleAdd}
                className="btn-slide group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-small font-medium text-void disabled:opacity-40"
              >
                <span>{out ? "Closed" : `Add to bag · ${taka(p.price)}`}</span>
                {!out && <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>}
              </button>
              <a
                href={IG_DM}
                target="_blank"
                rel="noreferrer"
                className="btn-outline inline-flex min-h-12 items-center justify-center rounded-full border border-black/15 bg-panel px-5 py-3.5 text-small text-ink"
              >
                Ask on IG DM ↗
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
