import type { Metadata } from "next";
import { Shop } from "@/components/shop";

export const instant = false;
export const metadata: Metadata = { title: "Shop — OOTD Cross Borders" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  return (
    <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-6 md:pt-16">
      <Shop key={c ?? "All"} initial={c} />
    </section>
  );
}
