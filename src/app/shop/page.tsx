import { Suspense } from "react";
import type { Metadata } from "next";
import { products } from "@/lib/products";
import { ShopBrowser } from "@/components/shop-browser";

export const metadata: Metadata = {
  title: "Shop Ayurvedic Products",
  description: "Browse the full Satyadham Herbal range of Ayurvedic wellness products.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-6">
        <h1 className="font-display text-maroon text-3xl font-bold">Shop</h1>
        <p className="text-muted-foreground mt-1">
          Traditional Ayurvedic wellness — {products.length} products.
        </p>
      </header>
      <Suspense fallback={<p className="text-muted-foreground">Loading products…</p>}>
        <ShopBrowser />
      </Suspense>
    </div>
  );
}
