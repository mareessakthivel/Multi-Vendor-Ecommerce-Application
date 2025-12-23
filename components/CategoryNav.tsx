import Link from "next/link";

export type Category = {
  label: string;
  href: string;
  accentClassName: string;
};

const defaultCategories: Category[] = [
  { label: "Electronics", href: "/category/electronics", accentClassName: "bg-sky-500" },
  { label: "Fashion", href: "/category/fashion", accentClassName: "bg-fuchsia-500" },
  { label: "Home", href: "/category/home", accentClassName: "bg-emerald-500" },
  { label: "Appliances", href: "/category/home", accentClassName: "bg-amber-500" },
  { label: "Beauty", href: "/category/beauty", accentClassName: "bg-rose-500" },
  { label: "Toys", href: "/category/fashion", accentClassName: "bg-violet-500" },
  { label: "Grocery", href: "/category/home", accentClassName: "bg-lime-500" },
  { label: "Sports", href: "/category/fashion", accentClassName: "bg-cyan-500" },
];

type CategoryNavProps = {
  categories?: Category[];
};

export default function CategoryNav({ categories = defaultCategories }: CategoryNavProps) {
  return (
    <div className="border-b border-black/5 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-black/10 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:border-black/15 hover:bg-slate-50 hover:text-slate-900"
            >
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${c.accentClassName}`} />
              {c.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
