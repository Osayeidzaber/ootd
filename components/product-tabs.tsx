"use client";
import { useState } from "react";

const tabs = [
  {
    id: "payment",
    label: "Preorder Terms",
    body: "No payment is charged on this website. Payment and deposit terms vary per batch and are confirmed directly in Instagram DM (@ootd.cross_borders) before your preorder slot is locked.",
  },
  {
    id: "timeline",
    label: "Transit Timeline",
    body: "Every piece is sourced internationally to order. Once confirmed in DM, allow 14–21 days for overseas inspection, consolidated air-freight into Dhaka, and local courier dispatch.",
  },
  {
    id: "sizing",
    label: "Sizing & Fit",
    body: "Open the Size guide above for measurements tailored to this piece. Between two sizes? Message @ootd.cross_borders with your height and weight before your slot is locked.",
  },
  {
    id: "shipping",
    label: "BD Delivery",
    body: "Nationwide doorstep courier across Bangladesh once the cross-border batch lands in Dhaka: ৳80 inside Dhaka (1–2 days) and ৳150 outside Dhaka (2–4 days).",
  },
] as const;

export function ProductTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("payment");
  const activeIdx = tabs.findIndex((t) => t.id === active);
  const current = tabs[activeIdx];

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActive(tabs[(activeIdx + 1) % tabs.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActive(tabs[(activeIdx - 1 + tabs.length) % tabs.length].id);
    }
  };

  return (
    <div className="mt-8 rounded-2xl border border-black/10 bg-panel/80 p-5">
      <div role="tablist" aria-label="Product details" onKeyDown={onKeyDown} className="flex flex-wrap gap-1.5 border-b border-black/10 pb-3.5">
        {tabs.map((t) => {
          const isSelected = active === t.id;
          return (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${t.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActive(t.id)}
              className={`press min-h-11 rounded-lg px-3 py-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] transition-colors ${
                isSelected ? "bg-gold font-semibold text-void" : "text-ash hover:bg-black/5 hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div key={current.id} id={`panel-${current.id}`} role="tabpanel" aria-labelledby={`tab-${current.id}`} className="pop mt-4 text-small leading-relaxed text-ink/80">
        {current.body}
      </div>
    </div>
  );
}
