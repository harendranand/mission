"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, Leaf } from "lucide-react";
import { useCart, cartCount } from "@/lib/cart-store";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/organizations", label: "Organizations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Updates" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const open = useCart((s) => s.open);
  const count = useCart((s) => cartCount(s.items));
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="bg-background/95 sticky top-0 z-40 border-b backdrop-blur">
      <div className="bg-jali py-1.5 text-center text-xs font-medium text-cream/90">
        <span className="deva">{site.tagline}</span>
        <span className="mx-2 text-gold">•</span>
        100% Ayurvedic · ISO &amp; GMP · Make in India
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <SheetHeader>
              <SheetTitle className="font-display text-maroon">{site.name}</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col p-3">
              {NAV.map((n) => (
                <SheetClose asChild key={n.href}>
                  <Link
                    href={n.href}
                    className="hover:bg-accent rounded-md px-3 py-2.5 text-sm font-medium"
                  >
                    {n.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <Link href="/" className="flex items-center gap-2">
          <span className="bg-maroon grid size-9 place-items-center rounded-full text-gold">
            <Leaf className="size-5" />
          </span>
          <span className="leading-none">
            <span className="font-display text-maroon block text-lg font-bold">
              {site.name}
            </span>
            <span className="text-muted-foreground text-[10px] tracking-wide uppercase">
              Ayurvedic Wellness
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="hover:bg-accent hover:text-primary rounded-md px-3 py-2 text-sm font-medium"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="relative ml-auto md:ml-0"
          onClick={open}
          aria-label="Open cart"
        >
          <ShoppingBag className="size-5" />
          {mounted && count > 0 && (
            <span className="bg-primary text-primary-foreground absolute -top-0.5 -right-0.5 grid size-5 place-items-center rounded-full text-[10px] font-bold">
              {count}
            </span>
          )}
        </Button>
      </div>
    </header>
  );
}
