"use client";
import { useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart";
import { useDialog } from "./use-dialog";
import { SlidingNumber } from "./ui/sliding-number";
import { bySlug, taka } from "@/lib/products";

const ease = [0.16, 1, 0.3, 1] as const;

export function BagDrawer() {
  const { lines, setQty, remove, undo, removed, bagOpen, setBagOpen } = useCart();
  const ref = useRef<HTMLElement>(null);
  const close = useCallback(() => setBagOpen(false), [setBagOpen]);
  useDialog(bagOpen, close, ref);

  const items = lines.flatMap((l, i) => {
    const p = bySlug(l.slug);
    return p ? [{ ...l, i, p }] : [];
  });
  const subtotal = items.reduce((s, x) => s + x.p.price * x.qty, 0);

  return (
    <>
      <div
        aria-hidden
        onClick={close}
        className={`fixed inset-0 z-50 bg-black/55 transition-opacity ${bagOpen ? "opacity-100 duration-300" : "pointer-events-none opacity-0 duration-200"}`}
      />
      <aside
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        inert={!bagOpen}
        data-bag-panel={bagOpen ? "open" : "closed"}
        className={`fixed inset-x-0 bottom-0 z-50 flex h-[86svh] flex-col rounded-t-2xl bg-void transition-transform ease-out sm:inset-y-0 sm:left-auto sm:h-auto sm:w-[28rem] sm:rounded-none ${
          bagOpen ? "duration-500" : "translate-y-full duration-250 sm:translate-x-full sm:translate-y-0"
        }`}
      >
        <div className="flex items-center justify-between py-3 pl-5 pr-3">
          <h2 className="font-display text-[2rem] leading-none">Your bag</h2>
          <button type="button" onClick={close} aria-label="Close bag" className="press grid size-11 place-items-center rounded-full hover:bg-raise">
            <svg viewBox="0 0 16 16" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M3 3l10 10M13 3 3 13" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5">
          {items.length === 0 && (
            <div className="py-10">
              <p className="text-body text-ash">Nothing in here yet.</p>
              <Link href="/shop" onClick={close} className="press mt-5 inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-body font-semibold text-void">
                Shop all pieces
              </Link>
            </div>
          )}
          <ul>
            <AnimatePresence initial={false}>
              {items.map((x) => (
                <motion.li
                  key={`${x.slug}-${x.size}-${x.variant ?? ""}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1, transition: { duration: 0.35, ease } }}
                  exit={{ height: 0, opacity: 0, transition: { duration: 0.22, ease } }}
                  className="overflow-hidden"
                >
                  <div className="flex gap-4 border-t border-black/10 py-4">
                    <Link href={`/product/${x.slug}`} onClick={close} aria-label={x.p.name} className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-lg bg-panel">
                      <Image src={x.p.image} alt="" fill sizes="80px" className="object-cover" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-body font-semibold leading-snug">{x.p.name}</p>
                      <p className="mt-0.5 text-small text-ash">{[x.variant, x.size].filter(Boolean).join(", ")}</p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="-ml-3 flex items-center">
                          <button type="button" aria-label={`One less ${x.p.name}`} onClick={() => setQty(x.i, x.qty - 1)} className="press grid size-11 place-items-center rounded-full text-lead hover:bg-raise">
                            −
                          </button>
                          <span className="min-w-6 text-center text-body font-medium">
                            <SlidingNumber value={x.qty} />
                          </span>
                          <button type="button" aria-label={`One more ${x.p.name}`} onClick={() => setQty(x.i, x.qty + 1)} className="press grid size-11 place-items-center rounded-full text-lead hover:bg-raise">
                            +
                          </button>
                        </div>
                        <button type="button" onClick={() => remove(x.i)} className="min-h-11 px-2 text-small text-ash underline underline-offset-4 hover:text-ink">
                          Remove
                        </button>
                      </div>
                    </div>
                    <p className="shrink-0 text-body font-semibold tabular-nums">{taka(x.p.price * x.qty)}</p>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {removed && (
            <div className="pop flex items-center justify-between border-t border-black/10 py-2 text-small text-ash">
              <span className="min-w-0 truncate">Removed {bySlug(removed.line.slug)?.name}</span>
              <button type="button" onClick={undo} className="min-h-11 shrink-0 px-2 font-semibold text-ink underline underline-offset-4">
                Undo
              </button>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-black/10 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
            <div className="flex items-end justify-between">
              <span className="text-body text-ash">Subtotal, before delivery</span>
              <span className="font-display text-[2.25rem] leading-none">
                <SlidingNumber value={subtotal} prefix="৳" />
              </span>
            </div>
            <Link href="/cart" onClick={close} className="btn-slide mt-4 flex min-h-13 items-center justify-center rounded-full bg-ink text-body font-semibold text-void">
              Check out
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
