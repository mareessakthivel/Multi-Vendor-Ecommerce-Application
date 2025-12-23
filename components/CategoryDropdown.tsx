"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type Category = { label: string; slug: string; accentClassName: string };

const defaultCategories: Category[] = [
  { label: "Electronics", slug: "electronics", accentClassName: "bg-sky-500" },
  { label: "Fashion", slug: "fashion", accentClassName: "bg-fuchsia-500" },
  { label: "Home", slug: "home", accentClassName: "bg-emerald-500" },
  { label: "Beauty", slug: "beauty", accentClassName: "bg-rose-500" },
];

export default function CategoryDropdown({ categories = defaultCategories }: { categories?: Category[] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const items = useMemo(() => categories, [categories]);

  return (
    <div ref={wrapRef} className="relative hidden sm:block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        Category
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute left-0 top-[calc(100%+10px)] z-50 w-56 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-lg"
        >
          <div className="p-2">
            {items.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${c.accentClassName}`} />
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
