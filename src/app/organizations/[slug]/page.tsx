import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getOrg, orgs } from "@/lib/orgs";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return orgs.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const o = getOrg(slug);
  if (!o) return {};
  return { title: o.name, description: o.short };
}

export default async function OrgPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const o = getOrg(slug);
  if (!o) notFound();

  return (
    <article>
      <section className="relative h-[44vh] min-h-[300px]">
        {o.image ? (
          <Image src={o.image} alt={o.name} fill priority sizes="100vw" className="object-cover" />
        ) : (
          <div className="bg-jali h-full w-full" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-4xl px-4 pb-8 text-white">
            <p className="deva text-gold font-semibold">{o.hindiName}</p>
            <h1 className="font-display text-4xl font-bold">{o.name}</h1>
            <p className="mt-1 text-white/85">{o.short}</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-lg leading-relaxed">{o.description}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {o.href ? (
            <Button asChild>
              <Link href={o.href}>
                Visit the store <ArrowRight />
              </Link>
            </Button>
          ) : (
            <Button asChild>
              <Link href="/contact">Get in touch</Link>
            </Button>
          )}
          <Button variant="outline" asChild>
            <Link href="/organizations">All organizations</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
