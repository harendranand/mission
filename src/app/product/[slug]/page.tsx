import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { getProduct, products, DISCLAIMER } from "@/lib/products";
import { site, waLink, inr } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/product-image";
import { ProductCard } from "@/components/product-card";
import { AddToCart } from "@/components/add-to-cart";
import { Stars } from "@/components/stars";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: p.name, description: p.shortDesc };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const related = products
    .filter((x) => x.category === p.category && x.slug !== p.slug)
    .slice(0, 4);

  const waMessage = `नमस्ते ${site.name}! I'd like to order *${p.name}* (${p.packSize}) — ${inr(p.price)}. Please confirm availability. 🙏`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="text-muted-foreground mb-6 text-sm">
        <Link href="/shop" className="hover:text-primary">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span>{p.category}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="bg-accent relative aspect-square overflow-hidden rounded-xl border">
          <ProductImage
            src={p.image}
            alt={p.name}
            name={p.name}
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        <div>
          <Badge variant="gold">{p.category}</Badge>
          <h1 className="font-display text-maroon mt-3 text-3xl font-bold">{p.name}</h1>
          {p.hindiName && (
            <p className="deva text-muted-foreground mt-1 text-lg">{p.hindiName}</p>
          )}
          <div className="mt-3 flex items-center gap-2">
            <Stars rating={p.rating} />
            <span className="text-muted-foreground text-sm">
              {p.rating} · {p.reviews} reviews
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-maroon text-3xl font-bold">{inr(p.price)}</span>
            {p.mrp && p.mrp > p.price && (
              <>
                <span className="text-muted-foreground text-lg line-through">
                  {inr(p.mrp)}
                </span>
                <Badge variant="secondary">
                  {Math.round((1 - p.price / p.mrp) * 100)}% off
                </Badge>
              </>
            )}
          </div>
          <p className="text-muted-foreground mt-1 text-sm">
            {p.packSize} · {p.form} · {p.inStock ? "In stock" : "Out of stock"}
          </p>

          <p className="mt-5 leading-relaxed">{p.description}</p>

          <ul className="mt-5 space-y-2">
            {p.benefits.map((b) => (
              <li key={b} className="flex gap-2 text-sm">
                <Check className="text-herb mt-0.5 size-4 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <AddToCart
              item={{
                slug: p.slug,
                name: p.name,
                price: p.price,
                image: p.image,
                packSize: p.packSize,
              }}
              size="lg"
              className="flex-1"
            />
            <Button variant="whatsapp" size="lg" className="flex-1" asChild>
              <a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> Buy on WhatsApp
              </a>
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {p.certifications.map((c) => (
              <Badge key={c} variant="herb">
                <ShieldCheck /> {c}
              </Badge>
            ))}
          </div>

          <p className="bg-accent/60 text-muted-foreground mt-6 rounded-lg border p-3 text-xs leading-relaxed">
            {DISCLAIMER}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-maroon mb-6 text-2xl font-bold">
            You may also like
          </h2>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
