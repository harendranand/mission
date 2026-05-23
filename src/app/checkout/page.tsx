"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useCart, cartTotal } from "@/lib/cart-store";
import { site, waLink, inr } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const total = cartTotal(items);
  const [placed, setPlaced] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", address: "", pincode: "" });

  const orderMsg = () =>
    [
      `नमस्ते ${site.name}! New Cash-on-Delivery order:`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Address: ${form.address}, ${form.pincode}`,
      "",
      ...items.map((i) => `• ${i.name} (${i.packSize}) × ${i.qty} = ${inr(i.price * i.qty)}`),
      "",
      `Total (COD): ${inr(total)}`,
    ].join("\n");

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    const ref = "SDH" + Date.now().toString().slice(-6);
    setPlaced(ref);
    clear();
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <CheckCircle2 className="text-herb mx-auto size-14" />
        <h1 className="font-display text-maroon mt-4 text-2xl font-bold">
          Order placed!
        </h1>
        <p className="text-muted-foreground mt-2">
          Reference <span className="text-foreground font-semibold">{placed}</span>.
          Our team will call {form.phone || "you"} to confirm your Cash-on-Delivery order.
        </p>
        <p className="text-muted-foreground mt-1 text-sm">
          (Demo: no payment processed. Send the order on WhatsApp to confirm instantly.)
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Button variant="whatsapp" asChild>
            <a
              href={waLink(`Order ${placed} confirmed — ${form.name}, ${form.phone}`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle /> Confirm on WhatsApp
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/shop">Continue shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="font-display text-maroon text-2xl font-bold">Your cart is empty</h1>
        <Button className="mt-6" asChild>
          <Link href="/shop">Browse products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 md:grid-cols-2">
      <div>
        <h1 className="font-display text-maroon text-2xl font-bold">Checkout</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Cash on Delivery — pay when your order arrives.
        </p>
        <form onSubmit={placeOrder} className="mt-6 space-y-4">
          <Field label="Full name">
            <Input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
            />
          </Field>
          <Field label="Phone">
            <Input
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="10-digit mobile"
            />
          </Field>
          <Field label="Delivery address">
            <Input
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="House, street, city"
            />
          </Field>
          <Field label="Pincode">
            <Input
              required
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value })}
              placeholder="6-digit pincode"
            />
          </Field>
          <Button type="submit" size="lg" className="w-full">
            Place order · {inr(total)}
          </Button>
          <Button type="button" variant="whatsapp" size="lg" className="w-full" asChild>
            <a href={waLink(orderMsg())} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> Or order on WhatsApp
            </a>
          </Button>
        </form>
      </div>

      <div className="bg-accent/50 h-fit rounded-xl border p-5">
        <h2 className="font-display text-maroon font-semibold">Order summary</h2>
        <ul className="mt-4 space-y-3">
          {items.map((i) => (
            <li key={i.slug} className="flex justify-between gap-2 text-sm">
              <span>
                {i.name} <span className="text-muted-foreground">× {i.qty}</span>
              </span>
              <span className="font-medium">{inr(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t pt-4">
          <span className="text-muted-foreground">Total</span>
          <span className="text-maroon font-display text-xl font-bold">{inr(total)}</span>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}
