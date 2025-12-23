import CategoryNav from "@/components/CategoryNav";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProductCard, { type Product } from "@/components/ProductCard";
import { demoProducts } from "@/lib/demoCatalog";

const featured: Product[] = demoProducts.slice(0, 4).map((p) => ({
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

const deals: Product[] = demoProducts.slice(4, 8).map((p) => ({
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

function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        ) : null}
      </div>

      <a
        href="#"
        className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900"
      >
        View all
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <CategoryNav />

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
          <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_10%_10%,rgba(59,130,246,0.18),transparent_40%),radial-gradient(900px_circle_at_90%_20%,rgba(16,185,129,0.18),transparent_40%),radial-gradient(900px_circle_at_50%_100%,rgba(244,63,94,0.12),transparent_45%)]" />
          <div className="relative grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Marketplace-ready UI
              </div>

              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Shop across multiple sellers in one smooth, modern experience.
              </h1>

              <p className="max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                A Flipkart-inspired storefront layout with a clean header, category navigation,
                product grids, and deal sections — ready for multi-vendor features in the next steps.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#featured"
                  className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-900/10"
                >
                  Explore featured
                </a>
                <a
                  href="#deals"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-black/10 hover:bg-slate-50"
                >
                  Today's deals
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 text-xs text-slate-600 sm:max-w-md">
                <div className="rounded-2xl border border-black/10 bg-white/70 p-3">
                  <div className="text-sm font-semibold text-slate-900">10k+</div>
                  Products ready
                </div>
                <div className="rounded-2xl border border-black/10 bg-white/70 p-3">
                  <div className="text-sm font-semibold text-slate-900">Fast</div>
                  Responsive UI
                </div>
                <div className="rounded-2xl border border-black/10 bg-white/70 p-3">
                  <div className="text-sm font-semibold text-slate-900">Multi</div>
                  Seller-first
                </div>
              </div>
            </div>

            <div className="grid gap-3 md:content-center">
              <div className="rounded-2xl border border-black/10 bg-white/80 p-4 shadow-sm">
                <div className="text-xs font-semibold text-slate-500">Quick filters</div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  {[
                    "Under ₹999",
                    "Best Rated",
                    "New Arrivals",
                    "Free Delivery",
                    "Top Brands",
                    "Cashback",
                  ].map((t) => (
                    <button
                      key={t}
                      type="button"
                      className="rounded-xl border border-black/10 bg-white px-3 py-2 text-left font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-black/10 bg-slate-900 p-5 text-white shadow-sm">
                <div className="text-sm font-semibold">Deal of the day</div>
                <div className="mt-1 text-2xl font-bold tracking-tight">Up to 60% off</div>
                <div className="mt-2 text-sm text-white/80">
                  Limited-time discounts across categories.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured */}
        <section id="featured" className="mt-10">
          <SectionHeader
            title="Featured for you"
            subtitle="Handpicked picks with strong ratings across sellers"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Deals */}
        <section id="deals" className="mt-10">
          <SectionHeader
            title="Today's deals"
            subtitle="Limited stock offers — updated throughout the day"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {deals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Value props */}
        <section className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Seller-aware experience",
              desc: "Products show seller info and can be grouped per vendor in later steps.",
            },
            {
              title: "Fast, responsive layout",
              desc: "Optimized grids, sticky header, and mobile-first navigation patterns.",
            },
            {
              title: "Ready for scale",
              desc: "UI components built to plug into Supabase + role-based flows next.",
            },
          ].map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
            >
              <div className="text-base font-semibold tracking-tight text-slate-900">
                {v.title}
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{v.desc}</p>
            </div>
          ))}
        </section>
      </main>

      <Footer />

      {/* Next step: Implement authentication system with role-based access control (Shopper, Seller, Admin) using Supabase Auth. */}
    </div>
  );
}
