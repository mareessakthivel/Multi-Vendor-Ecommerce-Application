"use client";

import { useCart } from "@/components/CartProvider";

export default function AddToCartButton({
  item,
  className,
}: {
  item: { id: string; title: string; price: number; imageUrl: string; seller: string };
  className?: string;
}) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      className={
        className ??
        "mt-1 inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-900/10"
      }
      onClick={(e) => {
        e.preventDefault(); // important: don't trigger parent <Link>
        e.stopPropagation();
        addItem(item, 1);
      }}
    >
      Add to cart
    </button>
  );
}
