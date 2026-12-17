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
  isOut,
}: {
  src: string;
  alt: string;
  pos?: string;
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
        className="group relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden bg-raise text-left"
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
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Full-size preview of ${alt}`}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[86vh] w-full max-w-3xl flex-col overflow-hidden bg-panel"
            >
              <div className="flex items-center justify-between border-b border-black/10 px-4 py-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-pressed={zoomed}
                  className="min-h-11 px-2 text-small text-ink hover:opacity-70"
                >
                  {zoomed ? "Fit" : "Zoom 2×"}
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close preview"
                  className="grid size-11 place-items-center text-small text-ink hover:opacity-70"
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
