"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CartNavItem() {
  const { totalItems } = useCart();

  return (
    <Link
      href="/cart"
      className="relative rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
    >
      Cart
      {totalItems > 0 ? (
        <span className="absolute -right-1 -top-1 rounded-full bg-slate-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
          {totalItems}
        </span>
      ) : null}
    </Link>
  );
}
