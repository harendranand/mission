import Link from "next/link";
import Image from "next/image";
import { Leaf, ArrowRight } from "lucide-react";
import type { Org } from "@/lib/orgs";

export function OrgCard({ org }: { org: Org }) {
  const href = org.href ?? `/organizations/${org.slug}`;
  return (
    <Link
      href={href}
      className="group bg-card relative block aspect-square overflow-hidden rounded-xl border shadow-sm"
    >
      {org.image ? (
        <Image
          src={org.image}
          alt={org.name}
          fill
          sizes="(max-width: 768px) 50vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="bg-jali grid h-full place-items-center">
          <Leaf className="size-10 text-gold/70" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <h3 className="font-display leading-tight font-bold">{org.name}</h3>
        <p className="text-xs text-white/80">{org.short}</p>
        <span className="text-gold mt-1 inline-flex items-center gap-1 text-xs font-semibold opacity-0 transition-opacity group-hover:opacity-100">
          {org.href ? "Shop now" : "Learn more"} <ArrowRight className="size-3" />
        </span>
      </div>
    </Link>
  );
}
