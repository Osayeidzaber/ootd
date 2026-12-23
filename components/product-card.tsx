"use client";
import { useEffect, useRef, useState, ViewTransition } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart";
import { flyToBag } from "./fly-to-bag";
import { Img } from "./img";
import { Product, taka } from "@/lib/products";

const ease = [0.16, 1, 0.3, 1] as const;

/** Shop card with quick add: the plus opens the size picker over the photo. */
export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const photo = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState<string | null>(null);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(null), 1800);
    return () => clearTimeout(t);
  }, [added]);

  const pick = (size: string) => {
    add({ slug: p.slug, size, variant: p.variants?.[0], qty: 1 });
    flyToBag(photo.current);
    setAdded(size);
    setOpen(false);
  };

  return (
    <article className="group flex h-full min-w-0 flex-col" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-panel">
        <Link ref={photo} href={`/product/${p.slug}`} aria-label={p.name} className="absolute inset-0 block">
          <ViewTransition name={`photo-${p.slug}`} share="morph" default="none">
          <div className="absolute inset-0 overflow-hidden rounded-xl">
          <Img
            src={p.image}
            alt=""
            fill
            sizes="(min-width:1024px) 25vw, 50vw"
            style={p.pos ? { objectPosition: p.pos } : undefined}
            className={`object-cover ${p.status === "out" ? "grayscale" : ""}`}
          />
          </div>
          </ViewTransition>
        </Link>

        {p.isNew && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-small font-medium text-void">New</span>
        )}

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.22, ease } }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.14 } }}
              className="absolute inset-x-1 top-1 max-h-[calc(100%-0.5rem)] overflow-y-auto origin-top-right rounded-lg bg-panel p-2 shadow-deep"
            >
              <p className="flex min-h-11 items-center pl-1 pr-12 text-small font-medium leading-tight text-ink">{p.category === "Footwear" ? "Pick EU size" : "Pick a size"}</p>
              <div className="mt-1 grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-1">
                {p.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => pick(s)}
                    className="press min-h-11 whitespace-nowrap rounded-lg border border-black/15 text-small tabular-nums text-ink hover:border-ink hover:bg-ink hover:text-void"
                  >
                    {s.replace("EU ", "")}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {p.status !== "out" && (
          <button
            type="button"
            onClick={() => (p.sizes.length === 1 ? pick(p.sizes[0]) : setOpen((o) => !o))}
            aria-expanded={open}
            aria-label={open ? "Close size picker" : `Quick add ${p.name}`}
            className="press absolute right-2 top-2 grid size-11 place-items-center rounded-full bg-ink text-void shadow-deep-sm"
          >
            <svg
              viewBox="0 0 16 16"
              aria-hidden
              className={`size-4 transition-transform duration-300 ease-out ${open ? "rotate-45" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              {added ? <path d="M3 8.5l3.5 3.5L13 4.5" /> : <path d="M8 2.5v11M2.5 8h11" />}
            </svg>
          </button>
        )}
      </div>

      <div className="mt-3.5 flex flex-col gap-x-4 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="text-body font-semibold leading-snug text-ink">
          <Link href={`/product/${p.slug}`} className="underline-offset-4 hover:underline">
            {p.name}
          </Link>
        </h3>
        <p className="shrink-0 text-body font-semibold tabular-nums text-ink">{taka(p.price)}</p>
      </div>
      <p className="mt-1 text-small text-ash" aria-live="polite">
        {added ? `Added to bag, ${added}` : p.sizes.length > 1 ? `${p.fit[0][1]}, ${p.sizes[0]} to ${p.sizes.at(-1)}` : p.fit[0][1]}
      </p>
    </article>
  );
}
