"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Enums } from "@/database.types";

type AppRole = Enums<"app_role">;

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = useMemo(() => searchParams.get("redirect") ?? "/account", [searchParams]);

  const [mode, setMode] = useState<"signin" | "signup">("signin");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<AppRole>("shopper");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
          <div className="border-b border-black/5 p-6">
            <div className="text-lg font-semibold tracking-tight text-slate-900">
              {mode === "signin" ? "Sign in" : "Create your account"}
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {mode === "signin"
                ? "Welcome back. Sign in to continue."
                : "Choose Shopper or Seller. Admin is reserved."}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => {
                  setMode("signin");
                  setError(null);
                  setInfo(null);
                }}
                className={`rounded-xl px-3 py-2 text-sm font-semibold ${
                  mode === "signin"
                    ? "bg-white text-slate-900 shadow-sm ring-1 ring-black/10"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setError(null);
                  setInfo(null);
                }}
                className={`rounded-xl px-3 py-2 text-sm font-semibold ${
                  mode === "signup"
                    ? "bg-white text-slate-900 shadow-sm ring-1 ring-black/10"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Sign up
              </button>
            </div>
          </div>

          <form
            className="space-y-4 p-6"
            onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              setError(null);
              setInfo(null);

              try {
                const supabase = createClient();

                if (mode === "signin") {
                  const { error: signInError } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                  });
                  if (signInError) throw signInError;

                  router.push(redirectTo);
                  router.refresh();
                  return;
                }

                const { data, error: signUpError } = await supabase.auth.signUp({
                  email,
                  password,
                  options: {
                    data: {
                      role, // allowed: shopper/seller (admin ignored server-side)
                      full_name: fullName,
                    },
                  },
                });
                if (signUpError) throw signUpError;

                if (data.session) {
                  router.push(redirectTo);
                  router.refresh();
                } else {
                  setInfo("Account created. Please check your email to confirm your account.");
                }
              } catch (err) {
                const message =
                  err instanceof Error ? err.message : "Something went wrong. Please try again.";
                setError(message);
              } finally {
                setLoading(false);
              }
            }}
          >
            {mode === "signup" ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1">
                  <div className="text-xs font-semibold text-slate-700">Full name</div>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:shadow-[0_0_0_4px_rgba(15,23,42,0.08)]"
                  />
                </label>

                <label className="space-y-1">
                  <div className="text-xs font-semibold text-slate-700">Role</div>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as AppRole)}
                    className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:shadow-[0_0_0_4px_rgba(15,23,42,0.08)]"
                  >
                    <option value="shopper">Shopper</option>
                    <option value="seller">Seller</option>
                  </select>
                </label>
              </div>
            ) : null}

            <label className="space-y-1">
              <div className="text-xs font-semibold text-slate-700">Email</div>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                type="email"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:shadow-[0_0_0_4px_rgba(15,23,42,0.08)]"
              />
            </label>

            <label className="space-y-1">
              <div className="text-xs font-semibold text-slate-700">Password</div>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                type="password"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                required
                className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:shadow-[0_0_0_4px_rgba(15,23,42,0.08)]"
              />
            </label>

            {error ? (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
                {error}
              </div>
            ) : null}

            {info ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                {info}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-60"
            >
              {loading ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
            </button>

            <div className="text-center text-xs text-slate-500">
              By continuing, you agree to our Terms & Privacy Policy.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
