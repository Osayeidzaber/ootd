import type { Metadata } from "next";
import { Shop } from "@/components/shop";

export const instant = false;
export const metadata: Metadata = { title: "Shop — OOTD Cross Borders" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return (
    <section className="shell pt-12 md:pt-16">
      <Shop initialQuery={q} />
    </section>
  );
}
