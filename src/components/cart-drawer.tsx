"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, MessageCircle, Leaf } from "lucide-react";
import { useCart, cartTotal, cartCount } from "@/lib/cart-store";
import { site, waLink, inr } from "@/lib/site";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";

function buildWhatsappOrder(
  items: { name: string; qty: number; price: number; packSize: string }[],
  total: number,
) {
  const lines = items.map(
    (i) => `• ${i.name} (${i.packSize}) × ${i.qty} = ${inr(i.price * i.qty)}`,
  );
  return [
    `नमस्ते ${site.name}! I'd like to order:`,
    "",
    ...lines,
    "",
    `Total: ${inr(total)}`,
    "",
    "Please confirm availability and delivery. 🙏",
  ].join("\n");
}

export function CartDrawer() {
  const { items, isOpen, close, setQty, remove } = useCart();
  const total = cartTotal(items);
  const count = cartCount(items);

  return (
    <Sheet open={isOpen} onOpenChange={(o) => !o && close()}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-maroon">
            Your Cart {count > 0 && `(${count})`}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <Leaf className="text-herb/50 size-12" />
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Button variant="outline" onClick={close} asChild>
              <Link href="/shop">Browse products</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4">
              <ul className="flex flex-col gap-4">
                {items.map((i) => (
                  <li key={i.slug} className="flex gap-3">
                    <div className="bg-accent relative size-16 shrink-0 overflow-hidden rounded-md">
                      {i.image ? (
                        <Image src={i.image} alt={i.name} fill sizes="64px" className="object-cover" />
                      ) : (
                        <span className="grid h-full place-items-center">
                          <Leaf className="text-herb/60 size-6" />
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <span className="text-sm font-semibold">{i.name}</span>
                        <button
                          onClick={() => remove(i.slug)}
                          className="text-muted-foreground hover:text-destructive"
                          aria-label={`Remove ${i.name}`}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <span className="text-muted-foreground text-xs">{i.packSize}</span>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center rounded-md border">
                          <button
                            className="hover:bg-accent grid size-7 place-items-center"
                            onClick={() => setQty(i.slug, i.qty - 1)}
                            aria-label="Decrease"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-7 text-center text-sm">{i.qty}</span>
                          <button
                            className="hover:bg-accent grid size-7 place-items-center"
                            onClick={() => setQty(i.slug, i.qty + 1)}
                            aria-label="Increase"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <span className="text-maroon font-semibold">
                          {inr(i.price * i.qty)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <SheetFooter className="gap-3">
              <div className="flex items-center justify-between text-base">
                <span className="text-muted-foreground">Total</span>
                <span className="text-maroon font-display text-xl font-bold">
                  {inr(total)}
                </span>
              </div>
              <Button variant="whatsapp" className="w-full" asChild>
                <a
                  href={waLink(buildWhatsappOrder(items, total))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle />
                  Order on WhatsApp
                </a>
              </Button>
              <Button variant="outline" className="w-full" onClick={close} asChild>
                <Link href="/checkout">Checkout · Cash on Delivery</Link>
              </Button>
              <p className="text-muted-foreground text-center text-[11px]">
                No online payment — confirm your order on WhatsApp or pay on delivery.
              </p>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
