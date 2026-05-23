"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

/** Lazy YouTube embed — shows the thumbnail + play button, swaps to an iframe on click. */
export function YouTubeFacade({ id, title }: { id: string; title?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-black shadow-sm">
      {open ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title ?? "YouTube video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group absolute inset-0 cursor-pointer"
          aria-label={`Play: ${title ?? "video"}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt={title ?? ""}
            fill
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover"
          />
          <span className="absolute inset-0 grid place-items-center bg-black/20 transition-colors group-hover:bg-black/35">
            <span className="bg-saffron grid size-16 place-items-center rounded-full text-white shadow-lg transition-transform group-hover:scale-110">
              <Play className="size-7 translate-x-0.5" fill="currentColor" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
