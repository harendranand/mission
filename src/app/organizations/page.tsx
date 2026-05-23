import type { Metadata } from "next";
import { orgs } from "@/lib/orgs";
import { OrgCard } from "@/components/org-card";

export const metadata: Metadata = {
  title: "Organizations",
  description: "The organizations behind the mission — temple, Ayurveda, women's development and seva.",
};

export default function OrganizationsPage() {
  const sorted = [...orgs].sort((a, b) => a.order - b.order);
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="font-display text-maroon text-3xl font-bold">Our Organizations</h1>
        <p className="text-muted-foreground mx-auto mt-2 max-w-2xl">
          One mission across faith, health and service — a temple to Mother India,
          an Ayurvedic medicine line, a women&apos;s society, a charitable trust and
          a healthy-living movement.
        </p>
      </header>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {sorted.map((o) => (
          <OrgCard key={o.slug} org={o} />
        ))}
      </div>
    </div>
  );
}
