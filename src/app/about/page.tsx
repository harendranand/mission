import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Leaf, ShieldCheck, HeartHandshake } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description: site.description,
};

const VALUES = [
  { icon: Leaf, title: "Rooted in Ayurveda", body: "Classical formulations using time-honoured herbs and traditional methods." },
  { icon: ShieldCheck, title: "Made to standard", body: "Manufactured to ISO & GMP quality, 100% Ayurvedic, made in India." },
  { icon: HeartHandshake, title: "Service first", body: "Profits support the mission's free health camps and women's development work." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <header className="text-center">
        <p className="deva text-gold bg-maroon mx-auto inline-block rounded-full px-4 py-1 text-sm font-semibold">
          {site.tagline}
        </p>
        <h1 className="font-display text-maroon mt-4 text-4xl font-bold">About {site.name}</h1>
        <p className="text-muted-foreground mx-auto mt-3 max-w-2xl">{site.description}</p>
      </header>

      <div className="relative mt-10 aspect-[16/7] overflow-hidden rounded-xl border shadow-sm">
        <Image src="/hero.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </div>

      <div className="prose-neutral mt-10 space-y-4 leading-relaxed">
        <p>
          {site.name} is the wellness initiative of{" "}
          <strong>{site.legalName}</strong> — a registered society dedicated to
          women&apos;s development and community health. Inspired by Sant Shiromani
          Sadguru Satyanath ji Maharaj of Kashi, our work blends Sanatan tradition
          with practical, everyday wellness.
        </p>
        <p>
          From the Bharat Mata Mandir at Vandematram Dham to free health camps under
          Mission Tiranga, the mission spans faith, health and service. The Satyadham
          Herbal range — oils, churna and herbal supplements — funds and furthers that
          work, guided by the belief that{" "}
          <span className="deva text-maroon font-semibold">
            “आयुर्वेद अपनाएं, रोग-व्याधि से मुक्ति पाएं”
          </span>
          .
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {VALUES.map((v) => (
          <div key={v.title} className="bg-card rounded-xl border p-5 shadow-sm">
            <v.icon className="text-herb size-7" />
            <h3 className="font-display text-maroon mt-3 font-semibold">{v.title}</h3>
            <p className="text-muted-foreground mt-1 text-sm">{v.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/shop">Shop the range</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/organizations">Explore the mission</Link>
        </Button>
      </div>
    </div>
  );
}
