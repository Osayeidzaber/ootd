"use client";
import { useState } from "react";
import { IG_DM } from "./chrome";
import { Rise } from "./motion";

const stages = [
  {
    code: "01 · RESERVE",
    title: "Pick piece & confirm size",
    desc: "Add your pieces and size to your preorder bag, then paste the generated Order Slip into our Instagram DM to lock your slot.",
    meta: "Size chart verified via DM",
  },
  {
    code: "02 · AIR FREIGHT ✈️",
    title: "Sourced & flown across borders",
    desc: "We inspect your piece in-hand, pack it into our consolidated shipment, and fly it into Dhaka with customs handled end-to-end.",
    meta: "Typical transit: 14–21 days",
  },
  {
    code: "03 · DELIVERED 🇧🇩",
    title: "Doorstep delivery across BD",
    desc: "Once your batch lands in Dhaka, we dispatch immediately via local courier right to your door anywhere in Bangladesh.",
    meta: "Inside Dhaka & Nationwide",
  },
];

export function CrossBorderSteps() {
  const [zone, setZone] = useState<"dhaka" | "outside">("dhaka");

  return (
    <section id="preorder" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
        {/* Left boarding-pass summary & flattened delivery estimator (no nested bordered card) */}
        <div className="rounded-[1.5rem] border border-black/12 bg-panel p-6 sm:p-8">
          <h2 className="text-balance font-serif text-[2.2rem] leading-[1.06] text-ink sm:text-[2.6rem]">
            How cross-border <span className="italic text-gold">preorder</span> works.
          </h2>
          <p className="mt-3 text-pretty text-small text-ink/75">
            Every piece is curated worldwide and brought to Bangladesh in scheduled air-cargo batches—customs included.
          </p>

          {/* Flattened BD delivery estimator separated by dashed boarding-pass hairline */}
          <div className="mt-6 border-t border-dashed border-black/15 pt-5">
            <div className="flex items-center justify-between font-mono text-[0.72rem] uppercase tracking-[0.14em]">
              <span className="text-gold">Estimate BD Delivery</span>
              <span className="text-ash">GLOBAL ✈ DAC</span>
            </div>

            <fieldset className="mt-3">
              <legend className="sr-only">Delivery zone</legend>
              <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-void p-1">
                {(["dhaka", "outside"] as const).map((z) => (
                  <label
                    key={z}
                    className={`press grid min-h-11 cursor-pointer place-items-center rounded-lg py-2 font-mono text-[0.74rem] uppercase tracking-[0.1em] ${
                      zone === z ? "bg-ink font-semibold text-void" : "text-ash hover:text-ink"
                    }`}
                  >
                    <input
                      type="radio"
                      name="estimator-zone"
                      value={z}
                      checked={zone === z}
                      onChange={() => setZone(z)}
                      className="sr-only"
                    />
                    {z === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"}
                  </label>
                ))}
              </div>
            </fieldset>

            <dl className="mt-4 space-y-2 font-mono text-[0.78rem]">
              <div className="flex justify-between">
                <dt className="text-ash">Cross-border transit</dt>
                <dd className="text-ink">14–21 days ✈️</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ash">Local courier after landing</dt>
                <dd className="text-ink">{zone === "dhaka" ? "1–2 days" : "2–4 days"}</dd>
              </div>
              <div className="flex justify-between border-t border-black/10 pt-2">
                <dt className="text-ash">Delivery charge</dt>
                <dd className="font-semibold text-gold">{zone === "dhaka" ? "৳80" : "৳150"}</dd>
              </div>
            </dl>
          </div>

          <a
            href={IG_DM}
            target="_blank"
            rel="noreferrer"
            className="press mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-black/25 bg-black/5 px-4 py-3.5 text-center font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-gold hover:bg-black/80 hover:text-void"
          >
            Ask about next flight batch ↗
          </a>
        </div>

        {/* Right 3 architectural stage cards */}
        <div className="space-y-4">
          {stages.map((s, i) => (
            <Rise key={s.code} i={i}>
              <div className="rounded-[1.25rem] border border-black/10 bg-panel/80 p-6 transition-colors hover:border-black/20 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-gold">{s.code}</span>
                  <span className="rounded-md bg-void px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ash">
                    {s.meta}
                  </span>
                </div>
                <h3 className="mt-3 text-lead font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-pretty text-small text-ink/75">{s.desc}</p>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}
