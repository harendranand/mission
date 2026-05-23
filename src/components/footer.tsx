import Link from "next/link";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { DISCLAIMER } from "@/lib/products";

export function Footer() {
  return (
    <footer className="bg-jali mt-16 text-cream/90">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-cream/10 text-gold">
              <Leaf className="size-4" />
            </span>
            <span className="font-display text-lg font-bold text-cream">{site.name}</span>
          </div>
          <p className="deva mt-3 text-gold">{site.tagline}</p>
          <p className="mt-1 text-sm text-cream/70">{site.subline}</p>
        </div>

        <div>
          <h4 className="font-display mb-3 font-semibold text-gold">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/shop" className="hover:text-gold">All Products</Link></li>
            <li><Link href="/shop?category=Joint+%26+Pain" className="hover:text-gold">Joint &amp; Pain</Link></li>
            <li><Link href="/shop?category=Diabetic+Care" className="hover:text-gold">Diabetic Care</Link></li>
            <li><Link href="/shop?category=Hair+Care" className="hover:text-gold">Hair Care</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display mb-3 font-semibold text-gold">Mission</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/organizations" className="hover:text-gold">Organizations</Link></li>
            <li><Link href="/gallery" className="hover:text-gold">Gallery</Link></li>
            <li><Link href="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display mb-3 font-semibold text-gold">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>{site.phones.slice(0, 2).join(", ")}</span>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-gold">
                {site.email}
              </a>
            </li>
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span className="text-cream/70">{site.addresses[0]}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto max-w-6xl px-4 py-5">
          <p className="text-[11px] leading-relaxed text-cream/60">{DISCLAIMER}</p>
          <p className="mt-3 text-xs text-cream/70">
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
