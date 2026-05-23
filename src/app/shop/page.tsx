import Link from "next/link";
import type { Metadata } from "next";
import { products, CATEGORIES } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shop Ayurvedic Products",
  description: "Browse the full Satyadham Herbal range of Ayurvedic wellness products.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const list = category ? products.filter((p) => p.category === category) : products;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-6">
        <h1 className="font-display text-maroon text-3xl font-bold">Shop</h1>
        <p className="text-muted-foreground mt-1">
          Traditional Ayurvedic wellness — {products.length} products.
        </p>
      </header>

      {/* Category filter */}
      <nav className="mb-8 flex flex-wrap gap-2">
        <FilterChip label="All" href="/shop" active={!category} />
        {CATEGORIES.map((c) => (
          <FilterChip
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
    </div>
  );
}

function FilterChip({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
        active
          ? "bg-maroon border-maroon text-cream"
          : "border-border hover:bg-accent",
      )}
    >
      {label}
    </Link>
  );
}
