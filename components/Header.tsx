import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "@/components/SignOutButton";
import CartNavItem from "@/components/CartNavItem";
import CategoryDropdown from "@/components/CategoryDropdown";

type HeaderProps = {
  cartCount?: number; // legacy (no longer used)
};

export default async function Header({ cartCount: _cartCount = 0 }: HeaderProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const profile =
    user?.id
      ? (
          await supabase
            .from("profiles")
            .select("role, full_name")
            .eq("id", user.id)
            .maybeSingle()
        ).data
      : null;

  const role = profile?.role ?? null;

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="text-lg font-semibold tracking-tight text-slate-900">OpenCart</span>
          <span className="rounded-full bg-slate-900 px-2 py-0.5 text-xs font-medium text-white">
            multi-vendor
          </span>
          <span className="sr-only">Go to home</span>
        </Link>

        <div className="mx-2 hidden h-6 w-px bg-black/10 sm:block" />

        <CategoryDropdown />

        <div className="flex flex-1 items-center">
          <label className="relative w-full">
            <span className="sr-only">Search products</span>
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M16.2 16.2 21 21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <input
              placeholder="Search for products, brands and more"
              className="w-full rounded-xl border border-black/10 bg-white px-10 py-2.5 text-sm text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-slate-900/20 focus:shadow-[0_0_0_4px_rgba(15,23,42,0.08)]"
            />
          </label>
        </div>

        <nav className="ml-auto hidden items-center gap-2 md:flex">
          {role ? (
            <span className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
              Role: {role}
            </span>
          ) : null}

          <Link
            href="#"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
          >
            Become a Seller
          </Link>

          {user ? (
            <>
              <Link
                href="/account"
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              >
                Account
              </Link>
              <SignOutButton />
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            >
              Sign in
            </Link>
          )}

          <CartNavItem />
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-black/10 bg-white px-2.5 py-2 text-slate-700 shadow-sm hover:bg-slate-50 md:hidden"
          aria-label="Open menu"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
