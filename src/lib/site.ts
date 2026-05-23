// Central site configuration. Edit these values to rebrand or update contacts.

export const site = {
  name: "Satyadham Herbal",
  legalName: "Poorvanchal Mahila Samaj Kalyan Sangh",
  tagline: "आस्था है तो रास्ता है",
  taglineEn: "Where there is faith, there is a way",
  subline: "आयुर्वेद अपनाएं, रोग-व्याधि से मुक्ति पाएं",
  description:
    "Online & offline manufacturer and marketer of traditional Ayurvedic wellness products — oils, churna and herbal supplements rooted in Sanatan tradition.",
  // Primary site (kept on harendranand.com per client).
  url: "https://harendranand.com",
  email: "poorvanchalmsksangh84@gmail.com",
  // WhatsApp order destination — international format, no "+". Placeholder until confirmed.
  whatsapp: "919004565215",
  phones: ["9004565215", "8928964932", "9999009270", "9891028498"],
  addresses: [
    "3021 Vandematram Dham, Bharat Mata Mandir, Sitaram Bazar, Delhi 110006",
    "K 61/158 Vandematram Dham, Bharat Mata Mandir, Bulanala, Kashi (Varanasi), U.P.",
  ],
  currency: "INR",
  currencySymbol: "₹",
  // Order flow for this demo: WhatsApp + Cash on Delivery (no online gateway yet).
  checkout: { whatsapp: true, cod: true, online: false },
} as const;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function inr(amount: number) {
  return `${site.currencySymbol}${amount.toLocaleString("en-IN")}`;
}
