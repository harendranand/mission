import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Post } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";

const TYPE_LABEL: Record<Post["type"], string> = {
  video: "Video",
  event: "Event",
  article: "Article",
  gallery: "Gallery",
};

function fmt(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function PostCard({ post: p }: { post: Post }) {
  return (
    <Link
      href={`/blog/${p.slug}`}
      className="group bg-card flex flex-col overflow-hidden rounded-xl border shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="bg-accent relative aspect-video overflow-hidden">
        <Image
          src={p.cover}
          alt={p.title}
          fill
          sizes="(max-width: 768px) 100vw, 360px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {p.type === "video" && (
          <span className="absolute inset-0 grid place-items-center">
            <span className="bg-saffron/90 grid size-12 place-items-center rounded-full text-white shadow">
              <Play className="size-5 translate-x-0.5" fill="currentColor" />
            </span>
          </span>
        )}
        <Badge variant="gold" className="absolute top-2 left-2">
          {TYPE_LABEL[p.type]}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-muted-foreground text-xs">
          {p.orgName} · {fmt(p.date)}
        </span>
        <h3 className="font-display group-hover:text-primary leading-tight font-semibold">
          {p.title}
        </h3>
        {p.hindiTitle && <p className="deva text-maroon/80 text-sm">{p.hindiTitle}</p>}
        <p className="text-muted-foreground line-clamp-2 text-sm">{p.excerpt}</p>
      </div>
    </Link>
  );
}
