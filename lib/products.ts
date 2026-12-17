export type Status = "in" | "few" | "out";
export type Category = "Bottoms" | "Jackets" | "Footwear" | "Accessories";

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number; // BDT (Tk)
  image: string;
  status: Status;
  sizes: string[];
  variants?: string[];
  fit: [string, string][]; // real garment specs
  fitNote: string;
  note: string;
  isNew?: boolean;
  pos?: string;
};

export const categories: Category[] = ["Bottoms", "Jackets", "Footwear", "Accessories"];

// Curated preorder pieces and prices from @ootd.cross_borders.
export const products: Product[] = [
  {
    slug: "accordion-woolen-trouser",
    name: "“Accordion Pattern” Loose-Fit Woolen Trouser",
    category: "Bottoms",
    price: 3800,
    image: "/products/accordion-trouser.jpg",
    status: "in",
    sizes: ["S", "M", "L", "XL"],
    fit: [
      ["Fabric", "Heavy wool blend"],
      ["Cut", "Loose wide-leg"],
      ["Drape", "Accordion pleat"],
    ],
    fitNote: "Relaxed wide-leg drape designed to stack lightly over boots or sneakers. Take your usual waist size.",
    note: "Our most-requested silhouette with 1.3K+ likes on Instagram. Deep accordion-pleat drape in heavy charcoal wool blend.",
    isNew: true,
  },
  {
    slug: "pleated-gray-striped-trouser",
    name: "Pleated Gray Striped Trouser",
    category: "Bottoms",
    price: 2500,
    image: "/products/pleated-gray-trouser.jpg",
    status: "in",
    sizes: ["S", "M", "L", "XL"],
    fit: [
      ["Pattern", "Slate pinstripe"],
      ["Cut", "Wide pleated"],
      ["Waist", "Wrap-pleat tab"],
    ],
    fitNote: "Mid-to-high rise tailored waist with generous thigh room. Measured flat with ~0.5 in tolerance.",
    note: "Slate grey tailored pinstripe wide-leg trouser with an asymmetric buttoned wrap-pleat front.",
    isNew: true,
  },
  {
    slug: "chinese-traditional-jacket",
    name: "Chinese Traditional Women’s Jacket",
    category: "Jackets",
    price: 2000,
    image: "/products/chinese-jacket.jpg",
    status: "in",
    sizes: ["S", "M", "L"],
    fit: [
      ["Collar", "Mandarin stand"],
      ["Closure", "Frog buttons"],
      ["Tone", "Cream jacquard"],
    ],
    fitNote: "Regular hip-length silhouette with relaxed sleeves—designed to layer cleanly over a thin knit or tee.",
    note: "Cream off-white textured mandarin-collar jacket finished with traditional knotted frog-button closures.",
    isNew: true,
  },
  {
    slug: "vintage-striped-suit-trouser",
    name: "Vintage Loose-Fit Striped Suit Trouser",
    category: "Bottoms",
    price: 2500,
    image: "/products/striped-suit-trouser.jpg",
    status: "in",
    sizes: ["S", "M", "L", "XL"],
    fit: [
      ["Pattern", "Chalk stripe"],
      ["Cut", "Relaxed suit"],
      ["Hem", "Full puddle"],
    ],
    fitNote: "Longer vintage suit inseam intended to pool cleanly over loafers or Chelsea boots.",
    note: "Vintage-inspired dark charcoal striped suit trouser with an effortless puddle drape over boots or loafers.",
    isNew: true,
  },
  {
    slug: "apricot-womens-jacket",
    name: "Apricot Embroidered Women’s Jacket",
    category: "Jackets",
    price: 2900,
    image: "/products/apricot-jacket.jpg",
    status: "in",
    sizes: ["S", "M", "L"],
    fit: [
      ["Color", "Warm apricot"],
      ["Detail", "Tonal embroidery"],
      ["Cut", "Structured box"],
    ],
    fitNote: "Structured boxy shoulder that hits right at the high hip. Size up for an oversized layered fit.",
    note: "Structured warm apricot jacket with subtle tonal embroidery. Clean transitional outer layer.",
    isNew: true,
  },
  {
    slug: "cortiez-embroidered-denim",
    name: "Cortiez Embroidered Denim Jeans",
    category: "Bottoms",
    price: 4000,
    image: "/products/cortiez-denim.jpg",
    status: "in",
    sizes: ["28", "30", "32", "34", "36"],
    fit: [
      ["Denim", "14oz charcoal"],
      ["Detail", "Pocket embroidery"],
      ["Cut", "Straight baggy"],
    ],
    fitNote: "True-to-waist heavyweight denim with zero stretch. If between waist sizes, pick the larger number.",
    note: "Heavyweight charcoal-black denim featuring high-contrast geometric pocket embroidery.",
    isNew: true,
  },
  {
    slug: "womens-cropped-leather-jacket",
    name: "Women’s Cropped Leather Jacket",
    category: "Jackets",
    price: 2900,
    image: "/products/cropped-leather.jpg",
    status: "in",
    sizes: ["S", "M", "L"],
    fit: [
      ["Cut", "High-waist crop"],
      ["Hardware", "Brushed silver"],
      ["Lining", "Smooth satin"],
    ],
    fitNote: "Cropped cut sits right at the high waist to pair with wide-leg trousers. True to size.",
    note: "Structured black cropped leather jacket with clean collar lines and brushed silver zipper hardware.",
  },
  {
    slug: "studded-pointed-chelsea-boots",
    name: "Studded Pointed-Toe Chelsea Boots",
    category: "Footwear",
    price: 7000,
    image: "/products/studded-boots.jpg",
    status: "in",
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44"],
    fit: [
      ["Material", "Microfiber leather"],
      ["Toe", "Pointed stud"],
      ["Entry", "Elastic gore"],
    ],
    fitNote: "Pointed toe runs slightly narrow at the front—wide feet should size up by 1 EU size.",
    note: "Sharp pointed-toe Chelsea silhouette crafted in black microfiber leather with silver metallic stud accents.",
  },
  {
    slug: "buckle-chelsea-shoes",
    name: "YSL-Style Buckle Chelsea Shoes",
    category: "Footwear",
    price: 6000,
    image: "/products/buckle-boots.jpg",
    status: "in",
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44"],
    fit: [
      ["Material", "Microfiber leather"],
      ["Heel", "3–5 cm mid"],
      ["Sole", "Grippy rubber"],
    ],
    fitNote: "Standard EU sizing with adjustable silver ankle buckle. True to size for medium-width feet.",
    note: "Sleek black microfiber leather Chelsea boots with silver buckle strap, mid heel (3–5 cm), and durable rubber sole.",
  },
  {
    slug: "embroidered-raw-denim",
    name: "Embroidered Raw Denim",
    category: "Bottoms",
    price: 4000,
    image: "/products/raw-denim.jpg",
    status: "in",
    sizes: ["28", "30", "32", "34", "36"],
    fit: [
      ["Denim", "Raw dark indigo"],
      ["Cut", "Wide straight"],
      ["Stitch", "Contrast white"],
    ],
    fitNote: "Unwashed raw indigo denim relaxes ~0.5 in at the waist after wear. Take your exact waist size.",
    note: "Deep raw indigo wide-leg denim with clean contrast stitching and custom embroidery.",
  },
  {
    slug: "classic-leather-belts",
    name: "Classic Western Leather Belts",
    category: "Accessories",
    price: 1200,
    image: "/products/leather-belt.jpg",
    status: "in",
    sizes: ["One size"],
    variants: ["Black", "Espresso"],
    fit: [
      ["Material", "Full-grain feel"],
      ["Buckle", "Silver western"],
      ["Length", "105–110 cm"],
    ],
    fitNote: "Multi-hole strap fits waistlines from 28 in to 36 in comfortably.",
    note: "Classic black and espresso leather belts with vintage engraved silver hardware. ৳1,200 each.",
  },
];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
export const taka = (n: number) => "৳" + n.toLocaleString("en-IN");
export const statusLabel: Record<Status, string> = {
  in: "Preorder open",
  few: "Limited slots",
  out: "Closed",
};
