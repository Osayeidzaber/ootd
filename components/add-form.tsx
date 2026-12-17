"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "./cart";
import { IG_DM } from "./chrome";
import { SizeChartButton } from "./size-chart";
import { taka, type Product } from "@/lib/products";
import { AnimatePresence, motion } from "motion/react";

export function AddForm({ p }: { p: Product }) {
  const { add, lines } = useCart();
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [variant, setVariant] = useState<string | null>(p.variants ? p.variants[0] : null);
  const [needsSize, setNeedsSize] = useState(false);
  const sizeRef = useRef<HTMLDivElement>(null);
  const out = p.status === "out";

  // Read live quantity already in bag for the selected size/variant (F11)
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
      {/* Optional Color / Variant selector (e.g. Black / Espresso for Leather Belt — F10) */}
      {p.variants && p.variants.length > 0 && (
        <div className="mb-5">
          <p className="font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ash">
            Color {variant ? <span className="text-ink">· {variant}</span> : null}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {p.variants.map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={variant === v}
                onClick={() => setVariant(v)}
                className={`press min-h-11 rounded-xl border px-4 py-2.5 font-mono text-[0.78rem] font-medium transition-colors ${
                  variant === v
                    ? "border-gold bg-gold font-semibold text-void"
                    : "border-white/12 bg-panel text-ink/85 hover:border-gold/50 hover:text-ink"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Size header + piece-accurate Size guide modal trigger */}
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ash">
          Select Size {size ? <span className="text-ink">· {size}</span> : null}
        </p>
        <SizeChartButton product={p} />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {p.sizes.map((s) => {
          const inBagForSize = lines
            .filter((l) => l.slug === p.slug && l.size === s && l.variant === (variant ?? undefined))
            .reduce((sum, l) => sum + l.qty, 0);
          return (
            <button
              key={s}
              type="button"
              disabled={out}
              aria-pressed={size === s}
              onClick={() => {
                setSize(s);
                setNeedsSize(false);
              }}
              className={`press min-h-11 min-w-14 rounded-xl border px-4 py-2.5 font-mono text-[0.78rem] font-medium transition-colors disabled:opacity-40 ${
                size === s
                  ? "border-gold bg-gold font-semibold text-void"
                  : needsSize
                    ? "border-few/70 bg-panel text-ink hover:border-gold"
                    : "border-white/12 bg-panel text-ink/85 hover:border-gold/50 hover:text-ink"
              }`}
            >
              {s}
              {inBagForSize > 0 ? <span className="ml-1 opacity-75">({inBagForSize})</span> : null}
            </button>
          );
        })}
      </div>

      {needsSize && (
        <p role="alert" className="mt-2.5 font-mono text-[0.74rem] text-few">
          Pick a size above before adding to your preorder bag.
        </p>
      )}

      {/* Mobile inline DM link with >=44px hit height (F9) */}
      <a
        href={IG_DM}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-mono text-[0.74rem] uppercase tracking-[0.12em] text-gold underline decoration-gold/40 underline-offset-4 hover:text-ink sm:hidden"
      >
        Questions? Ask via IG DM ↗
      </a>

      {/* Desktop + sticky mobile preorder CTA bar */}
      <div className="glass-menu fixed inset-x-3 bottom-3 z-30 flex items-center gap-3 rounded-2xl border border-white/15 p-2 pl-4 shadow-[0_-10px_40px_rgb(0_0_0/0.7)] sm:static sm:mt-7 sm:border-0 sm:bg-none sm:p-0 sm:shadow-none">
        <span className="shrink-0 font-mono text-small font-bold tabular-nums text-ink sm:hidden">{taka(p.price)}</span>
        <div className="relative flex-1 overflow-hidden" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {existingQty > 0 ? (
              <motion.div
                key="in"
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1, transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] } }}
                exit={{ y: 18, opacity: 0, transition: { duration: 0.14 } }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold/40 bg-gold/10 px-3.5 py-2"
              >
                <span className="font-mono text-[0.74rem] text-gold">
                  ✓ In bag: {existingQty} ({[variant, size].filter(Boolean).join(" / ")})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="press min-h-11 rounded-lg border border-gold/40 px-3.5 py-2 font-mono text-[0.74rem] uppercase tracking-[0.08em] text-gold hover:bg-gold hover:text-void"
                  >
                    +1
                  </button>
                  <Link
                    href="/cart"
                    className="press inline-flex min-h-11 items-center whitespace-nowrap rounded-lg bg-ink px-4 py-2 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-void hover:bg-gold"
                  >
                    View Bag →
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div key="actions" className="grid gap-2.5 sm:grid-cols-[1.2fr_1fr]">
                <button
                  type="button"
                  disabled={out}
                  onClick={handleAdd}
                  className={`press min-h-12 w-full whitespace-nowrap rounded-xl px-4 py-3.5 font-mono text-[0.76rem] font-semibold uppercase tracking-[0.12em] transition-colors sm:py-4 ${
                    out ? "bg-white/10 text-ash" : "bg-ink text-void hover:bg-gold"
                  }`}
                >
                  {out ? "Batch Closed" : size ? "Add to Preorder Bag" : "Select Size to Preorder"}
                </button>
                <a
                  href={IG_DM}
                  target="_blank"
                  rel="noreferrer"
                  className="press hidden min-h-12 items-center justify-center rounded-xl border border-white/15 bg-panel px-4 py-4 font-mono text-[0.74rem] uppercase tracking-[0.12em] text-ink/85 hover:border-gold/50 hover:text-gold sm:inline-flex"
                >
                  Ask via IG DM ↗
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
