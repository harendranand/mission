"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { products, CATEGORIES } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/utils";

export function ShopBrowser() {
  const params = useSearchParams();
  const category = params.get("category") ?? undefined;
  const list = category ? products.filter((p) => p.category === category) : products;

  return (
    <>
      <nav className="mb-8 flex flex-wrap gap-2">
        <Chip label="All" href="/shop" active={!category} />
        {CATEGORIES.map((c) => (
          <Chip
            key={c}
            label={c}
            href={`/shop?category=${encodeURIComponent(c)}`}
            active={category === c}
          />
        ))}
      </nav>

      {list.length === 0 ? (
        <p className="text-muted-foreground">No products in this category yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </>
  );
}

function Chip({ label, href, active }: { label: string; href: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
        active ? "bg-maroon border-maroon text-cream" : "border-border hover:bg-accent",
      )}
    >
      {label}
    </Link>
  );
}
