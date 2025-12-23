"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

function formatMoney(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CartPage() {
  const { items, subtotal, removeItem, setQuantity, clear } = useCart();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Cart</h1>
            <p className="mt-1 text-sm text-slate-600">Items you added to cart.</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-black/10 hover:bg-slate-50"
            >
              Continue shopping
            </Link>
            {items.length ? (
              <button
                type="button"
                onClick={() => clear()}
                className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
              >
                Clear cart
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-black/10 bg-white p-5 text-sm text-slate-600 shadow-sm">
                Your cart is empty.
              </div>
            ) : (
              items.map((i) => (
                <div
                  key={i.id}
                  className="flex gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={i.imageUrl}
                    alt={i.title}
                    className="h-20 w-28 rounded-xl object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="line-clamp-2 text-sm font-semibold text-slate-900">{i.title}</div>
                    <div className="mt-1 text-xs text-slate-500">
                      Sold by <span className="font-medium text-slate-700">{i.seller}</span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <div className="text-sm font-bold text-slate-900">{formatMoney(i.price)}</div>

                      <div className="ml-auto flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setQuantity(i.id, i.quantity - 1)}
                          className="rounded-lg border border-black/10 bg-white px-2 py-1 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                        >
                          −
                        </button>
                        <div className="w-10 text-center text-sm font-semibold text-slate-900">
                          {i.quantity}
                        </div>
                        <button
                          type="button"
                          onClick={() => setQuantity(i.id, i.quantity + 1)}
                          className="rounded-lg border border-black/10 bg-white px-2 py-1 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                        >
                          +
                        </button>

                        <button
                          type="button"
                          onClick={() => removeItem(i.id)}
                          className="rounded-lg px-2 py-1 text-sm font-semibold text-rose-700 hover:bg-rose-50"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="h-fit rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Price details</div>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-700">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatMoney(subtotal)}</span>
            </div>
            <button
              type="button"
              disabled={items.length === 0}
              className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:opacity-60"
            >
              Checkout (next step)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
