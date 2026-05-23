"use client";

import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-store";

type Props = {
  item: { slug: string; name: string; price: number; image: string | null; packSize: string };
  size?: "default" | "sm" | "lg";
  label?: string;
  className?: string;
};

export function AddToCart({ item, size = "default", label = "Add to cart", className }: Props) {
  const add = useCart((s) => s.add);
  return (
    <Button
      size={size}
      className={className}
      onClick={() => add(item)}
      aria-label={`Add ${item.name} to cart`}
    >
      <ShoppingBag />
      {label}
    </Button>
  );
}
