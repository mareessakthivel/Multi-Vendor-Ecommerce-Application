import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function SellerPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = user?.id
    ? await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle()
    : { data: null };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                Seller Portal
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Protected route. Only Seller (or Admin) can access.
              </p>
            </div>
            <Link
              href="/"
              className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-black/10 hover:bg-slate-50"
            >
              Back to home
            </Link>
          </div>

          <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
            Current role: <span className="font-semibold">{profile?.role ?? "—"}</span>
          </div>

          <div className="mt-6 text-sm text-slate-600">
            Seller tools (catalog, orders, analytics) will be built in later steps.
          </div>
        </div>
      </div>
    </div>
  );
}
