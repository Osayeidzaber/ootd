"use client";
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Img } from "./img";
import { useDialog } from "./use-dialog";

export function ProductZoom({
  src,
  alt,
  pos,
  statusText,
  isOut,
}: {
  src: string;
  alt: string;
  pos?: string;
  statusText: string;
  isOut: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setZoomed(false);
  }, []);

  useDialog(open, close, dialogRef, closeRef);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Inspect ${alt} full screen`}
        className="group relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-[1.5rem] border border-white/12 bg-panel text-left shadow-deep"
      >
        <Img
          src={src}
          alt={alt}
          style={pos ? { objectPosition: pos } : undefined}
          fill
          priority
          sizes="(min-width:1024px) 48vw, 100vw"
          className={`object-cover transition-transform duration-500 group-hover:scale-[1.02] ${isOut ? "opacity-50 grayscale" : ""}`}
        />
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="rounded-md bg-void/85 px-3 py-1 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-gold backdrop-blur-md">
            {statusText}
          </span>
          <span className="paper-badge inline-flex items-center rounded-md px-2 py-1">
            <Image src="/brand/logo-mark.png" alt="OOTD" width={48} height={20} className="h-3.5 w-auto object-contain" />
          </span>
        </div>
        <span className="absolute bottom-4 right-4 rounded-lg bg-void/85 px-3 py-1.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink backdrop-blur-md">
          Inspect ⊕
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4 backdrop-blur-md"
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Full-size preview of ${alt}`}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-panel"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-pressed={zoomed}
                  className="min-h-11 rounded-xl border border-white/15 bg-void px-3.5 font-mono text-[0.74rem] uppercase tracking-[0.1em] text-ink hover:border-gold hover:text-gold"
                >
                  {zoomed ? "1× Fit" : "2× Zoom"}
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close zoom preview"
                  className="grid size-11 place-items-center rounded-xl bg-void text-small text-ink hover:bg-gold hover:text-void"
                >
                  ✕
                </button>
              </div>
              <div className="relative flex-1 overflow-auto">
                <div
                  onClick={() => setZoomed((z) => !z)}
                  className={`relative mx-auto transition-all duration-300 ${
                    zoomed ? "h-[180%] w-[180%] cursor-zoom-out" : "h-full w-full cursor-zoom-in"
                  }`}
                >
                  <Image src={src} alt={alt} fill sizes="90vw" className="object-contain" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
