import Link from "next/link";
import { Img } from "./img";
import { Product, statusLabel, taka } from "@/lib/products";

const tone = { in: "bg-void/85 text-gold border border-gold/30", few: "bg-void/85 text-few border border-few/40", out: "bg-void/85 text-ash border border-white/15" };

export function StatusPill({ p }: { p: Product }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] backdrop-blur-md ${tone[p.status]}`}>
      <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${p.status === "in" ? "bg-gold" : p.status === "few" ? "bg-few" : "bg-ash"}`} />
      {statusLabel[p.status]}
    </span>
  );
}

/** Architectural editorial product card with persistent mobile size preview and balanced typography. */
export function ProductCard({ p }: { p: Product }) {
  return (
    <Link
      href={`/product/${p.slug}`}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-raise">
        <Img
          src={p.image}
          alt={p.name}
          fill
          sizes="(min-width:1024px) 30vw, 50vw"
          style={p.pos ? { objectPosition: p.pos } : undefined}
          className={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${p.status === "out" ? "opacity-55 grayscale" : ""}`}
        />

        {/* Top badges (>= 0.7rem readable floor) */}
        <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1.5">
          <span className="rounded bg-void/85 px-2 py-0.5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink/90 backdrop-blur-md">
            {p.category}
          </span>
          {p.isNew && (
            <span className="rounded bg-gold px-2 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-void">
              New
            </span>
          )}
        </div>

        {/* Desktop hover quick-size preview */}
        <div className="absolute inset-x-2.5 bottom-2.5 hidden translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:block">
          <div className="flex flex-wrap items-center justify-center gap-1 rounded-lg bg-void/88 px-2 py-1.5 backdrop-blur-md">
            {p.sizes.slice(0, 5).map((s) => (
              <span key={s} className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[0.7rem] text-ink/90">
                {s}
              </span>
            ))}
          </div>
        </div>

        {p.status === "out" && (
          <span
            aria-hidden
            className="stamp absolute inset-0 m-auto grid h-fit w-fit place-items-center rounded-md border-2 border-ink bg-void/70 px-4 py-1 font-mono text-lead font-bold tracking-[0.18em] text-ink backdrop-blur-sm"
          >
            CLOSED
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <h3 className="text-balance text-small font-semibold leading-snug text-ink transition-colors group-hover:text-gold sm:text-[0.95rem]">
            {p.name}
          </h3>
          <p className="mt-1 truncate font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ash">
            {p.fit
              .slice(0, 2)
              .map(([, v]) => v)
              .join(" · ")}
          </p>
          {/* Persistent size availability on touch screens */}
          <p className="mt-1.5 truncate font-mono text-[0.7rem] text-ink/65 sm:hidden">{p.sizes.join(" · ")}</p>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/8 pt-2.5">
          <p className="font-mono text-small font-bold tabular-nums text-ink">{taka(p.price)}</p>
          <span className="whitespace-nowrap font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ash group-hover:text-gold">
            Preorder →
          </span>
        </div>
      </div>
    </Link>
  );
}
