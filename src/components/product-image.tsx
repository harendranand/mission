import Image from "next/image";
import { Leaf } from "lucide-react";

/** Fills its (relative) parent. Renders a branded placeholder when no photo. */
export function ProductImage({
  src,
  alt,
  name,
  sizes = "(max-width: 768px) 50vw, 25vw",
  priority = false,
}: {
  src: string | null;
  alt: string;
  name: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }
  return (
    <div className="from-cream to-accent absolute inset-0 grid place-items-center bg-gradient-to-br">
      <div className="px-4 text-center">
        <Leaf className="text-herb/70 mx-auto size-10" />
        <p className="font-display text-maroon/80 mt-2 text-sm leading-tight font-semibold">
          {name}
        </p>
        <p className="text-muted-foreground mt-0.5 text-[10px] tracking-wide uppercase">
          Satyadham Herbal
        </p>
      </div>
    </div>
  );
}
