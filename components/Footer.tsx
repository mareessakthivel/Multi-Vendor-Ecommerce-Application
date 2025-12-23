import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-black/5 bg-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
        <div className="space-y-2">
          <div className="text-base font-semibold text-slate-900">OpenCart</div>
          <p className="text-sm text-slate-600">
            A modern multi-vendor ecommerce UI starter inspired by leading marketplaces.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="font-semibold text-slate-900">Explore</div>
            <ul className="space-y-1 text-slate-600">
              <li>
                <Link href="#" className="hover:text-slate-900">
                  Deals
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-slate-900">
                  New arrivals
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-slate-900">
                  Top sellers
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-semibold text-slate-900">Support</div>
            <ul className="space-y-1 text-slate-600">
              <li>
                <Link href="#" className="hover:text-slate-900">
                  Help center
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-slate-900">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-slate-900">
                  Shipping
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-black/10 bg-slate-50 p-5">
          <div className="text-sm font-semibold text-slate-900">Seller spotlight</div>
          <p className="mt-1 text-sm text-slate-600">
            Highlight a vendor, store policy, or marketplace announcement here.
          </p>
          <Link
            href="#"
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-black/10 hover:bg-slate-50"
          >
            Learn more
          </Link>
        </div>
      </div>

      <div className="border-t border-black/5">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} OpenCart. All rights reserved.</div>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-slate-800">
              Terms
            </Link>
            <Link href="#" className="hover:text-slate-800">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
