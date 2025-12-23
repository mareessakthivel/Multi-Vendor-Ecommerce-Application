import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";

export type Product = {
  id: string;
  title: string;
  imageUrl: string;
  price: number;
  mrp?: number;
  rating: number; // 0..5
  ratingCount: number;
  seller: string;
  badge?: string;
};

function formatMoney(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function clampRating(r: number) {
  return Math.max(0, Math.min(5, r));
}

export default function ProductCard({ product }: { product: Product }) {
  const rating = clampRating(product.rating);
  const discountPct =
    product.mrp && product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : null;

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      aria-label={product.title}
    >
      <div className="relative aspect-[4/3] bg-slate-50">
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          className="object-cover transition duration-300 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 33vw, 320px"
        />
        {product.badge ? (
          <div className="absolute left-3 top-3 rounded-full bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            {product.badge}
          </div>
        ) : null}
      </div>

      <div className="space-y-2 p-4">
        <div className="line-clamp-2 text-sm font-semibold text-slate-900">
          {product.title}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-800">
            <span aria-hidden="true">★</span>
            <span>{rating.toFixed(1)}</span>
          </div>
          <div className="text-xs text-slate-500">({product.ratingCount.toLocaleString("en-IN")})</div>
          <div className="ml-auto text-xs text-slate-500">
            Sold by <span className="font-medium text-slate-700">{product.seller}</span>
          </div>
        </div>

        <div className="flex items-end gap-2">
          <div className="text-lg font-bold tracking-tight text-slate-900">
            {formatMoney(product.price)}
          </div>
          {product.mrp ? (
            <div className="pb-0.5 text-sm text-slate-400 line-through">
              {formatMoney(product.mrp)}
            </div>
          ) : null}
          {discountPct ? (
            <div className="pb-0.5 text-sm font-semibold text-emerald-700">{discountPct}% off</div>
          ) : null}
        </div>

        <AddToCartButton
          item={{
            id: product.id,
            title: product.title,
            price: product.price,
            imageUrl: product.imageUrl,
            seller: product.seller,
          }}
        />
      </div>
    </Link>
  );
}
