import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, posts } from "@/lib/posts";
import { getOrg } from "@/lib/orgs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { YouTubeFacade } from "@/components/youtube-facade";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt };
}

function fmt(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const org = p.org ? getOrg(p.org) : undefined;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/blog"
        className="text-muted-foreground hover:text-primary mb-6 inline-flex items-center gap-1 text-sm"
      >
        <ArrowLeft className="size-4" /> All updates
      </Link>

      <div className="flex items-center gap-2 text-sm">
        <Badge variant="gold">{p.orgName}</Badge>
        <span className="text-muted-foreground">{fmt(p.date)}</span>
      </div>
      <h1 className="font-display text-maroon mt-3 text-3xl leading-tight font-bold">
        {p.title}
      </h1>
      {p.hindiTitle && <p className="deva text-maroon/80 mt-1 text-xl">{p.hindiTitle}</p>}

      <div className="mt-6">
        {p.youtube ? (
          <YouTubeFacade id={p.youtube} title={p.title} />
        ) : (
          <div className="bg-accent relative aspect-video overflow-hidden rounded-xl border">
            <Image
              src={p.cover}
              alt={p.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className={p.cover.endsWith(".png") ? "object-contain bg-cream" : "object-cover"}
            />
          </div>
        )}
      </div>

      <div className="mt-7 space-y-4 leading-relaxed">
        {p.body.map((para, i) => (
          <p key={i} className="deva">
            {para}
          </p>
        ))}
      </div>

      {p.verses?.map((v, i) => (
        <blockquote
          key={i}
          className="border-gold bg-accent/50 text-maroon deva mt-5 rounded-r-lg border-l-4 px-5 py-4 text-lg italic"
        >
          {v}
        </blockquote>
      ))}

      {p.type === "gallery" && p.images && (
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {p.images.map((src) => (
            <div
              key={src}
              className="bg-accent relative aspect-square overflow-hidden rounded-lg border"
            >
              <Image src={src} alt="" fill sizes="(max-width: 768px) 50vw, 240px" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      <div className="mt-10 flex flex-wrap gap-3 border-t pt-6">
        {org && (
          <Button variant="outline" asChild>
            <Link href={`/organizations/${org.slug}`}>More from {org.name}</Link>
          </Button>
        )}
        {p.org === "satyadham-herbal" && (
          <Button asChild>
            <Link href="/shop">Shop the range</Link>
          </Button>
        )}
        <Button variant="ghost" asChild>
          <Link href="/blog">All updates</Link>
        </Button>
      </div>
    </article>
  );
}
