import Link from "next/link";
import type { Product } from "@/lib/products";
import { inr } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ProductImage } from "@/components/product-image";
import { AddToCart } from "@/components/add-to-cart";
import { Stars } from "@/components/stars";

export function ProductCard({ product: p }: { product: Product }) {
  return (
    <Card className="group flex flex-col overflow-hidden p-0 transition-shadow hover:shadow-md">
      <Link
        href={`/product/${p.slug}`}
        className="relative block aspect-square overflow-hidden bg-accent"
      >
        <ProductImage src={p.image} alt={p.name} name={p.name} />
        <Badge variant="gold" className="absolute top-2 left-2">
          {p.category}
        </Badge>
        {p.mrp && p.mrp > p.price && (
          <Badge variant="secondary" className="absolute top-2 right-2">
            {Math.round((1 - p.price / p.mrp) * 100)}% off
          </Badge>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <Stars rating={p.rating} />
          <span className="text-muted-foreground text-xs">({p.reviews})</span>
        </div>
        <Link href={`/product/${p.slug}`} className="hover:text-primary">
          <h3 className="font-display leading-tight font-semibold">{p.name}</h3>
        </Link>
        <p className="text-muted-foreground line-clamp-2 text-sm">{p.shortDesc}</p>
        <p className="text-muted-foreground text-xs">{p.packSize}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-maroon text-lg font-bold">{inr(p.price)}</span>
            {p.mrp && p.mrp > p.price && (
              <span className="text-muted-foreground text-xs line-through">
                {inr(p.mrp)}
              </span>
            )}
          </div>
          <AddToCart
            item={{
              slug: p.slug,
              name: p.name,
              price: p.price,
              image: p.image,
              packSize: p.packSize,
            }}
            size="sm"
            label="Add"
          />
        </div>
      </div>
    </Card>
  );
}
