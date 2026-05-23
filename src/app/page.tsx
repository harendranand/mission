import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Leaf, BadgeCheck, Truck } from "lucide-react";
import { site } from "@/lib/site";
import { featuredProducts } from "@/lib/products";
import { panelOrgs } from "@/lib/orgs";
import { recentPosts } from "@/lib/posts";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { OrgCard } from "@/components/org-card";
import { PostCard } from "@/components/post-card";

const TRUST = [
  { icon: Leaf, label: "100% Ayurvedic" },
  { icon: ShieldCheck, label: "ISO Certified" },
  { icon: BadgeCheck, label: "GMP Quality" },
  { icon: Truck, label: "Pan-India Delivery" },
];

export default function Home() {
  const featured = featuredProducts();
  const recent = recentPosts(3);
  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[72vh] min-h-[460px] w-full">
          <Image
            src="/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-6xl px-4">
              <div className="max-w-xl text-white">
                <p className="deva text-gold text-lg font-semibold">{site.tagline}</p>
                <h1 className="font-display mt-2 text-4xl leading-tight font-bold sm:text-5xl">
                  Ancient Ayurveda,
                  <br /> for modern wellness
                </h1>
                <p className="mt-4 text-white/85">{site.description}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button size="lg" asChild>
                    <Link href="/shop">
                      Shop Ayurveda <ArrowRight />
                    </Link>
                  </Button>
                  <Button size="lg" variant="gold" asChild>
                    <Link href="/organizations">Our Mission</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Trust strip */}
        <div className="bg-maroon text-cream">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-4 sm:grid-cols-4">
            {TRUST.map((t) => (
              <div
                key={t.label}
                className="flex items-center justify-center gap-2 text-sm font-medium"
              >
                <t.icon className="size-5 text-gold" />
                {t.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-primary text-sm font-semibold tracking-wide uppercase">
              Bestsellers
            </p>
            <h2 className="font-display text-maroon text-3xl font-bold">
              Featured remedies
            </h2>
          </div>
          <Button variant="ghost" asChild>
            <Link href="/shop">
              View all <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Organizations — 5 panels */}
      <section className="bg-accent/60">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-7 text-center">
            <p className="text-primary text-sm font-semibold tracking-wide uppercase">
              One mission, many wings
            </p>
            <h2 className="font-display text-maroon text-3xl font-bold">
              Our Organizations
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {panelOrgs.map((o) => (
              <OrgCard key={o.slug} org={o} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest updates */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-primary text-sm font-semibold tracking-wide uppercase">
              From the mission
            </p>
            <h2 className="font-display text-maroon text-3xl font-bold">Latest updates</h2>
          </div>
          <Button variant="ghost" asChild>
            <Link href="/blog">
              All updates <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recent.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>

      {/* Brand feature */}
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border shadow-sm">
          <Image
            src="/brand/satyadham-herbal-banner.png"
            alt="Satyadham Herbal"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="bg-cream object-contain"
          />
        </div>
        <div>
          <h2 className="font-display text-maroon text-3xl font-bold">
            Rooted in tradition, made to standard
          </h2>
          <p className="text-muted-foreground mt-4">
            {site.name} is crafted under {site.legalName} — blending classical
            Ayurvedic formulations with ISO &amp; GMP manufacturing. From joint
            care to daily wellness, every product follows{" "}
            <span className="deva text-maroon font-semibold">
              “आयुर्वेद अपनाएं, रोग-व्याधि से मुक्ति पाएं”
            </span>
            .
          </p>
          <div className="mt-6 flex gap-3">
            <Button asChild>
              <Link href="/shop">Explore the range</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/about">Our story</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
