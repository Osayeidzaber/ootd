import Link from "next/link";
import Image from "next/image";
import { categories, products } from "@/lib/products";
import { Heading, Rise } from "./motion";

const covers: Record<string, string> = {
  Bottoms: "/products/raw-denim.jpg",
  Jackets: "/products/apricot-jacket.jpg",
  Footwear: "/products/studded-boots.jpg",
  Accessories: "/products/leather-belt.jpg",
};

export function Departments() {
  return (
    <section className="shell pt-14 md:pt-20">
      <h2 className="font-display text-title">
        <Heading text="Shop by category" />
      </h2>
      <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 md:gap-x-5 lg:grid-cols-4">
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c).length;
          return (
            <li key={c}>
              <Rise i={i}>
                <Link href={`/shop?c=${c}`} className="group block">
                  <span className="relative block aspect-square overflow-hidden rounded-xl bg-panel">
                    <Image src={covers[c]} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
                    <span aria-hidden className="absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/15" />
                  </span>
                  <span className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="text-body font-semibold underline-offset-4 group-hover:underline">{c}</span>
                    <span className="shrink-0 text-small text-ash">
                      {count} {count === 1 ? "piece" : "pieces"}
                    </span>
                  </span>
                </Link>
              </Rise>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
