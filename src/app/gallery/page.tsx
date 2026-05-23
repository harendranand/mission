import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Moments from satsangs, health camps, mahayagya and seva drives.",
};

const PHOTOS = [
  { src: "/gallery/mandir-interior.jpg", caption: "Bharat Mata Mandir, Vandematram Dham" },
  { src: "/gallery/satsang.jpg", caption: "Satsang — Sadguru Satyanath ji Maharaj" },
  { src: "/gallery/puja.jpg", caption: "Aarti & puja at the temple" },
  { src: "/gallery/mahayagya-poster.jpg", caption: "Mission Tiranga Mahayagya" },
  { src: "/gallery/health-camp.jpg", caption: "Free health check-up camp" },
  { src: "/gallery/tiranga-yatra.jpg", caption: "Tiranga Swabhiman Yatra" },
  { src: "/gallery/flag-hoisting.jpg", caption: "Flag hoisting ceremony" },
  { src: "/gallery/women-awareness.jpg", caption: "Women's awareness drive" },
  { src: "/gallery/honour.jpg", caption: "Honouring community leaders" },
  { src: "/gallery/felicitation.jpg", caption: "Felicitation ceremony" },
  { src: "/gallery/rally.jpg", caption: "Purvanchali community rally" },
];

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="font-display text-maroon text-3xl font-bold">Gallery</h1>
        <p className="text-muted-foreground mt-2">
          Satsangs, free health camps, mahayagya and seva across the mission.
        </p>
      </header>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {PHOTOS.map((p) => (
          <figure
            key={p.src}
            className="group bg-card relative aspect-[4/3] overflow-hidden rounded-xl border shadow-sm"
          >
            <Image
              src={p.src}
              alt={p.caption}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 text-sm font-medium text-white">
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
