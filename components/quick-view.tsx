"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { useCart } from "./cart";
import { flyToBag } from "./fly-to-bag";
import { MorphingDialog, MorphingDialogContainer, MorphingDialogContent, MorphingDialogTrigger, useMorphingDialog } from "./ui/morphing-dialog";
import { taka, type Product } from "@/lib/products";

const transition = { duration: 0.5, ease: [0.16, 1, 0.3, 1] } as const;

function Photo({ p, sizes, className }: { p: Product; sizes: string; className: string }) {
  const { uniqueId } = useMorphingDialog();
  return (
    <motion.div layoutId={`photo-${uniqueId}`} className={`relative overflow-hidden ${className}`}>
      <Image src={p.image} alt="" fill sizes={sizes} style={p.pos ? { objectPosition: p.pos } : undefined} className="object-cover" />
    </motion.div>
  );
}

function Panel({ p }: { p: Product }) {
  const { add } = useCart();
  const { setIsOpen } = useMorphingDialog();
  const [added, setAdded] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} className="grid max-h-[88svh] overflow-y-auto sm:grid-cols-2">
      <Photo p={p} sizes="(min-width:640px) 28rem, 100vw" className="h-[38svh] sm:h-auto sm:min-h-[34rem]" />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.35, delay: 0.15 } }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        className="flex flex-col p-6 sm:p-8"
      >
        <h2 className="pr-10 font-display text-[2.75rem] leading-[0.92]">{p.name}</h2>
        <p className="mt-3 text-lead font-semibold tabular-nums">{taka(p.price)}</p>
        <p className="mt-4 text-pretty text-body text-ash">{p.note}</p>
        {p.status !== "out" && (
          <>
            <p className="mt-6 text-small font-medium" aria-live="polite">
              {added ? `Added to bag, ${added}` : "Tap a size to add it to your bag"}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    add({ slug: p.slug, size: s, variant: p.variants?.[0], qty: 1 });
                    flyToBag(ref.current);
                    setAdded(s);
                  }}
                  className={`press min-h-11 min-w-12 rounded-full border px-4 text-small tabular-nums ${added === s ? "border-ink bg-ink text-void" : "border-black/20 hover:border-ink"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </>
        )}
        <Link href={`/product/${p.slug}`} onClick={() => setIsOpen(false)} className="mt-auto inline-flex min-h-11 items-center self-start pt-6 text-body font-medium underline underline-offset-4">
          Full details and size chart
        </Link>
      </motion.div>
      <button type="button" onClick={() => setIsOpen(false)} aria-label="Close" className="press absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-ink text-void">
        <svg viewBox="0 0 16 16" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <path d="M3 3l10 10M13 3 3 13" />
        </svg>
      </button>
    </div>
  );
}

export function QuickView({ p, children }: { p: Product; children?: ReactNode }) {
  return (
    <MorphingDialog transition={transition}>
      <MorphingDialogTrigger label={`Quick view ${p.name}`} className="group block w-full overflow-hidden rounded-xl bg-panel text-left">
        <Photo p={p} sizes="(min-width:1024px) 25vw, 50vw" className="aspect-[3/4]" />
        {children}
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent label={p.name} className="relative w-full max-w-4xl rounded-2xl bg-void">
          <Panel p={p} />
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  );
}
