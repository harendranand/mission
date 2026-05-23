import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Reach ${site.name} — order on WhatsApp, call us, or visit Vandematram Dham.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="font-display text-maroon text-3xl font-bold">Contact Us</h1>
        <p className="text-muted-foreground mt-2">
          We&apos;re here to help — order or ask about any product.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-card space-y-5 rounded-xl border p-6 shadow-sm">
          <div className="flex gap-3">
            <Phone className="text-herb mt-1 size-5 shrink-0" />
            <div>
              <h3 className="font-semibold">Call / WhatsApp</h3>
              {site.phones.map((p) => (
                <p key={p} className="text-muted-foreground text-sm">{p}</p>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <Mail className="text-herb mt-1 size-5 shrink-0" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <a href={`mailto:${site.email}`} className="text-muted-foreground hover:text-primary text-sm break-all">
                {site.email}
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <MapPin className="text-herb mt-1 size-5 shrink-0" />
            <div>
              <h3 className="font-semibold">Visit</h3>
              {site.addresses.map((a) => (
                <p key={a} className="text-muted-foreground mt-1 text-sm">{a}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-jali flex flex-col items-center justify-center gap-4 rounded-xl p-8 text-center text-cream">
          <MessageCircle className="size-12 text-gold" />
          <h3 className="font-display text-xl font-bold text-cream">Order on WhatsApp</h3>
          <p className="text-sm text-cream/80">
            The fastest way to order — message us and we&apos;ll confirm availability
            and delivery.
          </p>
          <Button variant="whatsapp" size="lg" asChild>
            <a
              href={waLink(`नमस्ते ${site.name}! I have a question about your products.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle /> Chat on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
