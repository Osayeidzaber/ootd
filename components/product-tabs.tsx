"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const tabs = [
  {
    id: "payment",
    label: "Preorder Terms",
    body: "No payment is charged on this website. Payment and deposit terms vary per batch and are confirmed directly in Instagram DM (@ootd.cross_borders) before your preorder slot is locked.",
  },
  {
    id: "timeline",
    label: "Transit & Delivery",
    body: "Allow 14–21 days for overseas sourcing and consolidated air-freight into Dhaka, followed by doorstep courier delivery nationwide (৳80 inside Dhaka, ৳150 outside Dhaka).",
  },
  {
    id: "sizing",
    label: "Sizing & Fit",
    body: "Open the Size guide above for measurements tailored to this piece. Between two sizes? Message @ootd.cross_borders with your height and weight before confirming.",
  },
] as const;

export function ProductTabs({ fitNote }: { fitNote?: string }) {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("payment");
  const current = tabs.find((t) => t.id === active)!;

  return (
    <div className="mt-8 rounded-2xl border border-black/10 bg-panel p-5">
      <div role="tablist" aria-label="Product details" className="flex flex-wrap gap-1.5 border-b border-black/10 pb-3.5">
        {tabs.map((t) => {
          const isSelected = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(t.id)}
              className={`relative min-h-10 rounded-full px-3.5 py-1.5 text-small transition-colors ${
                isSelected ? "text-void" : "text-ash hover:text-ink"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="pdp-tab-pill"
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-full bg-ink"
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 min-h-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
            className="text-pretty text-small leading-relaxed text-ash"
          >
            {current.id === "sizing" && fitNote ? `${fitNote} ` : ""}
            {current.body}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
