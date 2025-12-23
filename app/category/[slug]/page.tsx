import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard, { type Product } from "@/components/ProductCard";
import { getDemoProductsByCategory, type DemoProduct } from "@/lib/demoCatalog";

const allowed = new Set<DemoProduct["categorySlug"]>(["electronics", "fashion", "home", "beauty"]);

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const categorySlug = allowed.has(slug as DemoProduct["categorySlug"])
    ? (slug as DemoProduct["categorySlug"])
    : null;

  const items = categorySlug ? getDemoProductsByCategory(categorySlug) : [];

  const products: Product[] = items.map((p) => ({
    id: p.id,
    title: p.title,
    imageUrl: p.images[0]!,
    price: p.price,
    mrp: p.mrp,
    rating: p.rating,
    ratingCount: p.ratingCount,
    seller: p.seller,
    badge: p.badge,
  }));

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Category: {categorySlug ?? "Unknown"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">Browse products in this category.</p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {categorySlug && products.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-black/10 bg-white p-5 text-sm text-slate-600 shadow-sm">
            No products found in this category.
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}
