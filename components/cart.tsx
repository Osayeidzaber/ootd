"use client";
import { createContext, useContext, useEffect, useState } from "react";

export type Line = { slug: string; size?: string; variant?: string; qty: number };
type Removed = { line: Line; index: number };
type Cart = {
  lines: Line[];
  add: (l: Line) => void;
  replaceAll: (next: Line[]) => void;
  setQty: (i: number, qty: number) => void;
  remove: (i: number) => void;
  undo: () => void;
  removed: Removed | null;
  removedCount: number;
  clear: () => void;
  ready: boolean;
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
};

const STORAGE_KEY = "ootd-cart";
const Ctx = createContext<Cart | null>(null);

function safeRead(): Line[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function safeWrite(next: Line[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private-mode or quota-exceeded fallback: keep state in memory
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [removedStack, setRemovedStack] = useState<Removed[]>([]);
  const [ready, setReady] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    setLines(safeRead());
    setReady(true);

    // Sync multi-tab cart edits cleanly (F12)
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setLines(safeRead());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const save = (next: Line[]) => {
    setLines(next);
    safeWrite(next);
  };

  const removeAt = (i: number) => {
    const target = lines[i];
    if (!target) return;
    setRemovedStack((prev) => [{ line: target, index: i }, ...prev].slice(0, 10));
    save(lines.filter((_, j) => j !== i));
  };

  return (
    <Ctx.Provider
      value={{
        lines,
        removed: removedStack[0] ?? null,
        removedCount: removedStack.length,
        ready,
        bagOpen,
        setBagOpen,
        add: (l) => {
          const i = lines.findIndex((x) => x.slug === l.slug && x.size === l.size && x.variant === l.variant);
          save(i < 0 ? [...lines, l] : lines.map((x, j) => (j === i ? { ...x, qty: x.qty + l.qty } : x)));
        },
        replaceAll: (next) => {
          save(next);
          setRemovedStack([]);
        },
        setQty: (i, qty) => {
          if (qty <= 0) {
            removeAt(i);
            return;
          }
          save(lines.map((x, j) => (j === i ? { ...x, qty } : x)));
        },
        remove: removeAt,
        undo: () => {
          setRemovedStack((prev) => {
            if (prev.length === 0) return prev;
            const [top, ...rest] = prev;
            const next = [...lines];
            next.splice(Math.min(top.index, next.length), 0, top.line);
            save(next);
            return rest;
          });
        },
        clear: () => {
          save([]);
          setRemovedStack([]);
        },
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useCart = () => useContext(Ctx)!;
