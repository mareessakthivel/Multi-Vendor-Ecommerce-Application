export type DemoProduct = {
  id: string;
  title: string;
  categorySlug: "electronics" | "fashion" | "home" | "beauty";
  price: number;
  mrp?: number;
  rating: number;
  ratingCount: number;
  seller: string;
  badge?: string;
  images: string[];
};

export const demoProducts: DemoProduct[] = [
  {
    id: "p1",
    title: "Noise-cancelling Wireless Headphones with 40h Battery",
    categorySlug: "electronics",
    images: [
      "https://picsum.photos/seed/opencart-headphones/1200/900",
      "https://picsum.photos/seed/opencart-headphones-2/1200/900",
      "https://picsum.photos/seed/opencart-headphones-3/1200/900",
    ],
    price: 2999,
    mrp: 4999,
    rating: 4.4,
    ratingCount: 18234,
    seller: "SoundHub",
    badge: "Top Deal",
  },
  {
    id: "p2",
    title: "Premium Running Shoes — Lightweight, Breathable Mesh",
    categorySlug: "fashion",
    images: [
      "https://picsum.photos/seed/opencart-shoes/1200/900",
      "https://picsum.photos/seed/opencart-shoes-2/1200/900",
      "https://picsum.photos/seed/opencart-shoes-3/1200/900",
    ],
    price: 2199,
    mrp: 3499,
    rating: 4.2,
    ratingCount: 9071,
    seller: "StrideStore",
    badge: "Trending",
  },
  {
    id: "p3",
    title: "Minimal Desk Lamp with Warm Light and Touch Control",
    categorySlug: "home",
    images: [
      "https://picsum.photos/seed/opencart-lamp/1200/900",
      "https://picsum.photos/seed/opencart-lamp-2/1200/900",
      "https://picsum.photos/seed/opencart-lamp-3/1200/900",
    ],
    price: 899,
    mrp: 1299,
    rating: 4.5,
    ratingCount: 4412,
    seller: "HomeGlow",
    badge: "New",
  },
  {
    id: "p4",
    title: "Smartwatch with AMOLED Display, Health Tracking & GPS",
    categorySlug: "electronics",
    images: [
      "https://picsum.photos/seed/opencart-watch/1200/900",
      "https://picsum.photos/seed/opencart-watch-2/1200/900",
      "https://picsum.photos/seed/opencart-watch-3/1200/900",
    ],
    price: 4499,
    mrp: 7999,
    rating: 4.3,
    ratingCount: 25633,
    seller: "TechNova",
  },
  {
    id: "d1",
    title: "Ergonomic Office Chair with Lumbar Support",
    categorySlug: "home",
    images: [
      "https://picsum.photos/seed/opencart-chair/1200/900",
      "https://picsum.photos/seed/opencart-chair-2/1200/900",
      "https://picsum.photos/seed/opencart-chair-3/1200/900",
    ],
    price: 6999,
    mrp: 11999,
    rating: 4.1,
    ratingCount: 6120,
    seller: "WorkSpace",
    badge: "Limited",
  },
  {
    id: "d2",
    title: "Stainless Steel Cookware Set (Induction Friendly)",
    categorySlug: "home",
    images: [
      "https://picsum.photos/seed/opencart-cookware/1200/900",
      "https://picsum.photos/seed/opencart-cookware-2/1200/900",
      "https://picsum.photos/seed/opencart-cookware-3/1200/900",
    ],
    price: 2499,
    mrp: 3999,
    rating: 4.0,
    ratingCount: 3102,
    seller: "KitchenKart",
  },
  {
    id: "d3",
    title: "Skincare Essentials Kit — Cleanser, Serum & Moisturizer",
    categorySlug: "beauty",
    images: [
      "https://picsum.photos/seed/opencart-skincare/1200/900",
      "https://picsum.photos/seed/opencart-skincare-2/1200/900",
      "https://picsum.photos/seed/opencart-skincare-3/1200/900",
    ],
    price: 1599,
    mrp: 2299,
    rating: 4.6,
    ratingCount: 11490,
    seller: "GlowLab",
  },
  {
    id: "d4",
    title: "Bluetooth Speaker with Deep Bass and IPX7 Waterproofing",
    categorySlug: "electronics",
    images: [
      "https://picsum.photos/seed/opencart-speaker/1200/900",
      "https://picsum.photos/seed/opencart-speaker-2/1200/900",
      "https://picsum.photos/seed/opencart-speaker-3/1200/900",
    ],
    price: 1299,
    mrp: 2499,
    rating: 4.4,
    ratingCount: 17005,
    seller: "BeatBox",
  },
];

export function getDemoProduct(id: string) {
  return demoProducts.find((p) => p.id === id) ?? null;
}

export function getDemoProductsByCategory(slug: DemoProduct["categorySlug"]) {
  return demoProducts.filter((p) => p.categorySlug === slug);
}
