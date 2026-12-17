"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart";
import { Img } from "@/components/img";
import { IG, IG_DM } from "@/components/chrome";
import { bySlug, taka } from "@/lib/products";

const DELIVERY = { dhaka: 80, outside: 150 } as const;
const DRAFT_KEY = "ootd-checkout-draft";
const SLIP_KEY = "ootd-last-order";

type Zone = keyof typeof DELIVERY;
type Draft = { name: string; phone: string; ig: string; address: string; zone: Zone };
type OrderSlip = {
  code: string;
  createdAt: string;
  customer: Draft;
  items: { slug: string; name: string; size?: string; variant?: string; qty: number; price: number }[];
  subtotal: number;
  delivery: number;
  total: number;
};

const emptyDraft: Draft = { name: "", phone: "", ig: "", address: "", zone: "dhaka" };

const fieldClass = (hasError?: boolean) =>
  `w-full rounded-xl border bg-void/85 px-4 py-3 text-small text-ink placeholder:text-ash focus:outline-none ${
    hasError ? "border-few focus:border-few" : "border-black/15 focus:border-black/60"
  }`;

function normalizeBdPhone(raw: string) {
  return raw.replace(/[\s\-().]/g, "");
}

function formatSlipText(slip: OrderSlip) {
  const lines = [
    `OOTD CROSS BORDERS — PREORDER SLIP`,
    `Ref: ${slip.code}`,
    `────────────────────`,
    ...slip.items.map((x) => {
      const spec = [x.variant, x.size ?? "One size"].filter(Boolean).join(" / ");
      return `• ${x.name} (${spec}) × ${x.qty} — ${taka(x.price * x.qty)}`;
    }),
    `────────────────────`,
    `Subtotal: ${taka(slip.subtotal)}`,
    `Delivery (${slip.customer.zone === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"}): ${taka(slip.delivery)}`,
    `Total: ${taka(slip.total)}`,
    ``,
    `Name: ${slip.customer.name}`,
    `Phone: ${slip.customer.phone}`,
    `Instagram: ${slip.customer.ig}`,
    `Address: ${slip.customer.address}`,
  ];
  return lines.join("\n");
}

export default function CartPage() {
  const { lines, ready, setQty, remove, undo, removed, removedCount, clear, replaceAll } = useCart();
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({});
  const [slip, setSlip] = useState<OrderSlip | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const fallbackRef = useRef<HTMLTextAreaElement>(null);

  // Restore saved draft & persistent Order Slip from localStorage (survives IG in-app WebView reloads — F2)
  useEffect(() => {
    try {
      const savedDraft = sessionStorage.getItem(DRAFT_KEY);
      if (savedDraft) setDraft({ ...emptyDraft, ...JSON.parse(savedDraft) });
      const savedSlip = localStorage.getItem(SLIP_KEY);
      if (savedSlip) setSlip(JSON.parse(savedSlip));
    } catch {}
  }, []);

  const updateDraft = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((prev) => {
      const next = { ...prev, [key]: value };
      try {
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const items = lines.flatMap((l, i) => {
    const p = bySlug(l.slug);
    return p ? [{ ...l, p, i }] : [];
  });
  const subtotal = items.reduce((s, x) => s + x.p.price * x.qty, 0);
  const activeStep = slip ? 1 : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof Draft, string>> = {};
    if (!draft.name.trim()) nextErrors.name = "Enter your full name for the courier label.";
    const cleanPhone = normalizeBdPhone(draft.phone);
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanPhone)) {
      nextErrors.phone = "Enter a valid Bangladeshi mobile number (e.g. 01712 345678).";
    }
    const cleanIg = draft.ig.trim();
    if (!/^@?[a-zA-Z0-9._]{1,30}$/.test(cleanIg)) {
      nextErrors.ig = "Enter a valid Instagram handle without spaces (e.g. @yourhandle).";
    }
    if (draft.address.trim().length < 8) nextErrors.address = "Include house/road, area, and city for delivery.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const delivery = DELIVERY[draft.zone];
    const orderSlip: OrderSlip = {
      code: "OOTD-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
      createdAt: new Date().toLocaleDateString("en-BD", { day: "numeric", month: "short", year: "numeric" }),
      customer: {
        ...draft,
        phone: cleanPhone,
        ig: cleanIg.startsWith("@") ? cleanIg : `@${cleanIg}`,
      },
      items: items.map((x) => ({
        slug: x.slug,
        name: x.p.name,
        size: x.size,
        variant: x.variant,
        qty: x.qty,
        price: x.p.price,
      })),
      subtotal,
      delivery,
      total: subtotal + delivery,
    };

    try {
      localStorage.setItem(SLIP_KEY, JSON.stringify(orderSlip));
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {}
    setSlip(orderSlip);
    setCopyState("idle");
    clear();
  };

  const handleCopySlip = async () => {
    if (!slip) return;
    try {
      await navigator.clipboard.writeText(formatSlipText(slip));
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 3500);
    } catch {
      setCopyState("failed");
      fallbackRef.current?.focus();
      fallbackRef.current?.select();
    }
  };

  const handleEditOrder = () => {
    if (!slip) return;
    // Restore both the cart items and the customer form draft cleanly (F2)
    replaceAll(slip.items.map((x) => ({ slug: x.slug, size: x.size, variant: x.variant, qty: x.qty })));
    setDraft(slip.customer);
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(slip.customer));
      localStorage.removeItem(SLIP_KEY);
    } catch {}
    setSlip(null);
  };

  const dismissSlip = () => {
    try {
      localStorage.removeItem(SLIP_KEY);
    } catch {}
    setSlip(null);
  };

  // Accurate 2-step stepper matching actual screens (F12)
  const Stepper = (
    <ol aria-label="Preorder steps" className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[0.74rem] uppercase tracking-[0.12em]">
      {["01 Bag & Delivery", "02 Order Slip & DM"].map((t, i) => (
        <li key={t} aria-current={activeStep === i ? "step" : undefined} className="flex items-center gap-2">
          <span className={activeStep === i ? "font-semibold text-gold" : i < activeStep ? "text-ink" : "text-ash"}>{t}</span>
          {i < 1 && (
            <span aria-hidden className="text-black/25">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );

  if (slip) {
    const slipText = formatSlipText(slip);
    return (
      <section className="mx-auto max-w-3xl px-5 pt-12 sm:px-6 md:pt-16">
        <div className="border-b border-black/10 pb-6">
          <h1 className="font-serif text-[clamp(2.2rem,5vw,3.5rem)] leading-tight text-ink">
            Air-Cargo Order Slip <span className="italic text-gold">ready.</span>
          </h1>
          {Stepper}
        </div>

        <div className="mt-8 rounded-[1.5rem] border border-black/20 bg-panel p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-black/15 pb-4 font-mono text-[0.74rem] uppercase tracking-[0.14em]">
            <span className="text-gold">REF: {slip.code}</span>
            <span className="text-ash">{slip.createdAt} · GLOBAL ✈ DAC</span>
          </div>

          <p className="mt-4 text-small text-ink/80">
            No payment is charged on this website. Copy your itemized slip below and paste it into our Instagram DM (
            <span className="text-gold">@ootd.cross_borders</span>) so we can confirm availability and per-batch payment terms before locking your slot.
          </p>

          {/* Itemized order summary */}
          <ul className="mt-6 divide-y divide-black/10 border-y border-black/10">
            {slip.items.map((item) => (
              <li key={`${item.slug}-${item.size}-${item.variant ?? ""}`} className="flex items-center justify-between gap-4 py-3 text-small">
                <div>
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="font-mono text-[0.72rem] text-ash">
                    {[item.variant, `Size ${item.size ?? "One size"}`, `Qty ${item.qty}`].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <span className="font-mono font-semibold tabular-nums text-ink">{taka(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 grid gap-2 font-mono text-[0.76rem] sm:grid-cols-2">
            <div>
              <dt className="text-ash">Recipient</dt>
              <dd className="text-ink">
                {slip.customer.name} ({slip.customer.ig})
              </dd>
            </div>
            <div>
              <dt className="text-ash">Phone &amp; Zone</dt>
              <dd className="text-ink">
                {slip.customer.phone} · {slip.customer.zone === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-ash">Delivery Address</dt>
              <dd className="text-ink">{slip.customer.address}</dd>
            </div>
          </dl>

          <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 font-mono">
            <span className="text-small uppercase tracking-[0.12em] text-ash">Total (incl. {taka(slip.delivery)} courier)</span>
            <span className="text-lead font-bold tabular-nums text-gold">{taka(slip.total)}</span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleCopySlip}
              className="press min-h-12 rounded-xl bg-ink px-5 py-3.5 font-mono text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-void hover:bg-black/80"
            >
              {copyState === "copied" ? "✓ Order Slip Copied" : "1. Copy Order Slip"}
            </button>
            <a
              href={IG_DM}
              target="_blank"
              rel="noreferrer"
              className="press inline-flex min-h-12 items-center justify-center rounded-xl border border-black/30 bg-black/5 px-5 py-3.5 font-mono text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-gold hover:bg-black/80 hover:text-void"
            >
              2. Paste in IG DM ↗
            </a>
          </div>

          {/* Explicit status & selectable fallback for IG in-app browsers that block clipboard API (F2) */}
          <div aria-live="polite" className="mt-4">
            {copyState === "failed" && (
              <p className="mb-2 text-[0.82rem] text-few">
                Your browser blocked automatic copying — tap and copy the text box below instead:
              </p>
            )}
            <details open={copyState === "failed"} className="rounded-xl border border-black/10 bg-void/70 p-3">
              <summary className="cursor-pointer font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash hover:text-ink">
                View raw copyable text
              </summary>
              <textarea
                ref={fallbackRef}
                readOnly
                rows={8}
                value={slipText}
                onFocus={(e) => e.currentTarget.select()}
                className="mt-2.5 w-full rounded-lg border border-black/10 bg-panel p-3 font-mono text-[0.74rem] text-ink/90 focus:border-gold focus:outline-none"
              />
            </details>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4 text-small">
            <button
              type="button"
              onClick={handleEditOrder}
              className="min-h-11 font-mono text-[0.74rem] uppercase tracking-[0.1em] text-ink/85 underline underline-offset-4 hover:text-gold"
            >
              ← Edit order details
            </button>
            <div className="flex items-center gap-4">
              <a href={IG} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center font-mono text-[0.72rem] text-ash hover:text-ink">
                @ootd.cross_borders ↗
              </a>
              <Link href="/shop" onClick={dismissSlip} className="min-h-11 inline-flex items-center font-mono text-[0.72rem] text-gold hover:underline">
                Start new preorder →
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-6 md:pt-16">
      <div className="border-b border-black/10 pb-6">
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-none text-ink">Preorder Bag</h1>
        {Stepper}
      </div>

      {!ready ? (
        <div className="mt-10 space-y-3" aria-busy="true" aria-label="Loading your bag">
          {[0, 1].map((k) => (
            <div key={k} className="skeleton h-32 rounded-2xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-black/10 bg-panel p-12 text-center">
          <p className="font-serif text-[1.8rem] text-ink">Your preorder bag is empty.</p>
          <p className="mt-2 text-small text-ash">Explore our latest cross-border drops to reserve your pieces.</p>
          <Link
            href="/shop"
            className="press mt-6 inline-flex min-h-12 items-center whitespace-nowrap rounded-xl bg-ink px-6 py-3.5 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-void hover:bg-black/80"
          >
            Explore Collection →
          </Link>
          {removed && (
            <button onClick={undo} className="mt-4 inline-flex min-h-11 items-center font-mono text-[0.74rem] text-gold underline underline-offset-4 hover:text-ink">
              Undo remove ({bySlug(removed.line.slug)?.name})
            </button>
          )}
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <ul className="space-y-3">
            {items.map((x) => (
              <li key={`${x.slug}-${x.size}-${x.variant ?? ""}`} className="flex gap-4 rounded-2xl border border-black/10 bg-panel p-3.5">
                <Link href={`/product/${x.slug}`} className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden rounded-xl sm:w-28">
                  <Img src={x.p.image} alt={x.p.name} fill sizes="112px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col py-0.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-gold">{x.p.category}</p>
                      <Link href={`/product/${x.slug}`} className="mt-0.5 block truncate font-semibold text-ink hover:text-gold">
                        {x.p.name}
                      </Link>
                      <p className="mt-0.5 font-mono text-[0.74rem] text-ash">
                        {[x.variant, x.size ? `Size ${x.size}` : "One size", "Est. 14–21 days"].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    <p className="shrink-0 font-mono text-small font-bold tabular-nums text-ink">{taka(x.p.price * x.qty)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                    <div className="inline-flex items-center gap-1 rounded-xl border border-black/12 bg-void p-1 font-mono text-[0.8rem]">
                      <button
                        type="button"
                        aria-label={`Decrease quantity for ${x.p.name}`}
                        onClick={() => setQty(x.i, x.qty - 1)}
                        className="grid size-11 place-items-center rounded-lg hover:bg-black/10"
                      >
                        −
                      </button>
                      <span className="min-w-7 text-center tabular-nums">{x.qty}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity for ${x.p.name}`}
                        onClick={() => setQty(x.i, x.qty + 1)}
                        className="grid size-11 place-items-center rounded-lg hover:bg-black/10"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(x.i)}
                      className="min-h-11 px-2 font-mono text-[0.74rem] uppercase tracking-[0.1em] text-ash hover:text-gold"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
            {removed && (
              <li className="pop flex items-center justify-between rounded-2xl border border-dashed border-black/20 px-5 py-3 font-mono text-[0.75rem] text-ash">
                <span>
                  Removed {bySlug(removed.line.slug)?.name}
                  {removedCount > 1 ? ` (+${removedCount - 1} more)` : ""}
                </span>
                <button type="button" onClick={undo} className="min-h-11 px-2 font-semibold text-gold hover:underline">
                  Undo
                </button>
              </li>
            )}
          </ul>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="h-fit space-y-4 rounded-[1.5rem] border border-black/12 bg-panel p-6 lg:sticky lg:top-24"
          >
            <div className="flex items-center justify-between border-b border-black/10 pb-3 font-mono text-[0.72rem] uppercase tracking-[0.14em]">
              <span className="text-gold">Preorder Dispatch Sheet</span>
              <span className="text-ash">BD 🇧🇩</span>
            </div>

            <div>
              <label htmlFor="checkout-name" className="mb-1.5 block font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink/85">
                Full Name
              </label>
              <input
                id="checkout-name"
                name="name"
                autoComplete="name"
                value={draft.name}
                onChange={(e) => updateDraft("name", e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "err-name" : undefined}
                placeholder="e.g. Rafiqul Islam"
                className={fieldClass(Boolean(errors.name))}
              />
              {errors.name && (
                <p id="err-name" className="mt-1.5 text-[0.8rem] text-few">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="checkout-phone" className="mb-1.5 block font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink/85">
                Phone Number (Bangladesh)
              </label>
              <input
                id="checkout-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={draft.phone}
                onChange={(e) => updateDraft("phone", e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "err-phone" : undefined}
                placeholder="01712 345678"
                className={fieldClass(Boolean(errors.phone))}
              />
              {errors.phone && (
                <p id="err-phone" className="mt-1.5 text-[0.8rem] text-few">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="checkout-ig" className="mb-1.5 block font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink/85">
                Instagram Handle
              </label>
              <input
                id="checkout-ig"
                name="ig"
                value={draft.ig}
                onChange={(e) => updateDraft("ig", e.target.value)}
                aria-invalid={Boolean(errors.ig)}
                aria-describedby={errors.ig ? "err-ig" : undefined}
                placeholder="@yourhandle"
                className={fieldClass(Boolean(errors.ig))}
              />
              {errors.ig && (
                <p id="err-ig" className="mt-1.5 text-[0.8rem] text-few">
                  {errors.ig}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="checkout-address" className="mb-1.5 block font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink/85">
                Delivery Address
              </label>
              <textarea
                id="checkout-address"
                name="address"
                rows={3}
                autoComplete="street-address"
                value={draft.address}
                onChange={(e) => updateDraft("address", e.target.value)}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? "err-address" : undefined}
                placeholder="House, road, area & city"
                className={`${fieldClass(Boolean(errors.address))} resize-none`}
              />
              {errors.address && (
                <p id="err-address" className="mt-1.5 text-[0.8rem] text-few">
                  {errors.address}
                </p>
              )}
            </div>

            {/* Native radio group for full keyboard Arrow-key navigation (F8) */}
            <fieldset>
              <legend className="mb-1.5 block font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink/85">Delivery Area</legend>
              <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-void p-1">
                {(["dhaka", "outside"] as const).map((z) => (
                  <label
                    key={z}
                    className={`press grid min-h-11 cursor-pointer place-items-center whitespace-nowrap rounded-lg py-2 font-mono text-[0.74rem] uppercase tracking-[0.1em] ${
                      draft.zone === z ? "bg-gold font-semibold text-void" : "text-ash hover:text-ink"
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery-zone"
                      value={z}
                      checked={draft.zone === z}
                      onChange={() => updateDraft("zone", z)}
                      className="sr-only"
                    />
                    {z === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Honest per-batch policy matching PRODUCT.md (F1) */}
            <div className="border-t border-dashed border-black/15 pt-4 text-[0.82rem] leading-relaxed text-ink/80">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-gold">Preorder Terms</p>
              <ul className="mt-2 space-y-1 text-ash">
                <li>• No payment is charged on this website.</li>
                <li>• Payment and deposit terms vary per batch and are confirmed directly in Instagram DM before your slot is locked.</li>
                <li>• Cross-border transit is typically 14–21 days, followed by local BD courier delivery.</li>
              </ul>
            </div>

            <dl className="space-y-2 border-t border-black/10 pt-4 font-mono text-[0.78rem]">
              <div className="flex justify-between">
                <dt className="text-ash">Subtotal</dt>
                <dd className="tabular-nums">{taka(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ash">BD Courier</dt>
                <dd className="tabular-nums">{taka(DELIVERY[draft.zone])}</dd>
              </div>
              <div className="flex justify-between pt-2 text-body font-bold text-ink">
                <dt>Total</dt>
                <dd className="tabular-nums text-gold">{taka(subtotal + DELIVERY[draft.zone])}</dd>
              </div>
            </dl>

            <button
              type="submit"
              className="press min-h-12 w-full whitespace-nowrap rounded-xl bg-ink px-4 py-4 font-mono text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-void hover:bg-black/80"
            >
              Generate Order Slip →
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
