"use client";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IG_DM } from "./chrome";
import { useDialog } from "./use-dialog";
import type { Product } from "@/lib/products";

const waistRows: Record<string, [string, string, string]> = {
  S: ["28–29", "40.5", "40"],
  M: ["30–31", "41.5", "42"],
  L: ["32–33", "42.5", "44"],
  XL: ["34–35", "43.0", "46"],
  "28": ["28", "40.5", "39"],
  "30": ["30", "41.0", "41"],
  "32": ["32", "41.5", "43"],
  "34": ["34", "42.0", "45"],
  "36": ["36", "42.5", "47"],
};

const jacketRows: Record<string, [string, string, string]> = {
  S: ["40–42", "22.5–24", "18.0"],
  M: ["42–44", "23.5–25", "18.8"],
  L: ["44–46", "24.5–26", "19.5"],
};

const shoeRows: Record<string, [string, string, string]> = {
  "EU 39": ["24.5 cm", "6", "Standard"],
  "EU 40": ["25.0 cm", "6.5", "Standard"],
  "EU 41": ["25.5 cm", "7.5", "Standard"],
  "EU 42": ["26.0 cm", "8", "Standard"],
  "EU 43": ["26.5 cm", "9", "Standard"],
  "EU 44": ["27.0 cm", "9.5", "Standard"],
};

function getTable(product: Product): { headers: string[]; rows: string[][] } {
  if (product.category === "Bottoms") {
    return {
      headers: ["Size", "Waist (in)", "Length (in)", "Hip (in)"],
      rows: product.sizes.map((s) => [s, ...(waistRows[s] ?? ["—", "—", "—"])]),
    };
  }
  if (product.category === "Jackets") {
    return {
      headers: ["Size", "Chest (in)", "Length (in)", "Shoulder (in)"],
      rows: product.sizes.map((s) => [s, ...(jacketRows[s] ?? ["—", "—", "—"])]),
    };
  }
  if (product.category === "Footwear") {
    return {
      headers: ["EU Size", "Foot Length", "UK", "Fit"],
      rows: product.sizes.map((s) => [s, ...(shoeRows[s] ?? ["—", "—", "—"])]),
    };
  }
  return {
    headers: ["Size", "Length", "Waist Range", "Hardware"],
    rows: [["One size", "105–110 cm", "28–36 in", "Silver western buckle"]],
  };
}

export function SizeChartButton({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const table = getTable(product);

  const close = useCallback(() => setOpen(false), []);
  useDialog(open, close, dialogRef, closeRef);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="min-h-11 px-1 font-mono text-[0.74rem] uppercase tracking-[0.12em] text-gold underline decoration-black/35 underline-offset-4 hover:text-ink"
      >
        Size guide
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="size-chart-title"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[1.5rem] border border-black/15 bg-panel p-6 shadow-deep"
            >
              <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
                <div>
                  <h3 id="size-chart-title" className="font-display text-[1.75rem] leading-tight text-ink">
                    {product.name}
                  </h3>
                  <p className="mt-1 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-gold">
                    {product.category} Sizing Guide
                  </p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close size guide"
                  className="grid size-11 shrink-0 place-items-center rounded-xl bg-black/8 text-small hover:bg-black/20"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left font-mono text-[0.78rem]">
                  <thead>
                    <tr className="border-b border-black/10 text-ash">
                      {table.headers.map((h) => (
                        <th key={h} className="py-2.5 pr-3 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/8">
                    {table.rows.map((r) => (
                      <tr key={r[0]}>
                        {r.map((cell, idx) => (
                          <td key={idx} className={`py-2.5 pr-3 ${idx === 0 ? "font-semibold text-gold" : "text-ink/85"}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-small text-ink/80">{product.fitNote}</p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4">
                <a
                  href={IG_DM}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center rounded-xl bg-ink px-4 py-2.5 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-void hover:bg-black/80"
                >
                  Ask sizing help on DM ↗
                </a>
                <button
                  type="button"
                  onClick={close}
                  className="min-h-11 rounded-xl border border-black/15 px-4 py-2.5 font-mono text-[0.74rem] uppercase tracking-[0.1em] text-ink/80 hover:text-ink"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
