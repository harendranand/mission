// The organizations behind the mission. The 5 homepage "panels" are panel:true,
// matching the client's panel.txt; the rest still get their own pages.

export type Org = {
  slug: string;
  name: string;
  hindiName?: string;
  short: string;
  description: string;
  image: string | null;
  panel: boolean; // shown in the homepage 5-panel grid
  /** If set, the panel links here instead of the org page (e.g. the shop). */
  href?: string;
  order: number;
};

export const orgs: Org[] = [
  {
    slug: "vandematram-dham",
    name: "Vandematram Dham",
    hindiName: "वंदेमातरम् धाम",
    short: "Bharat Mata Mandir",
    description:
      "The Bharat Mata Mandir at Bulanala, Varanasi, with its replica at Sitaram Bazar, Delhi — a temple devoted to Mother India and the spirit of Vande Mataram.",
    image: "/orgs/vandematram-dham.jpg",
    panel: true,
    order: 1,
  },
  {
    slug: "satyadham-herbal",
    name: "Satyadham Herbal",
    hindiName: "सत्यधाम हर्बल",
    short: "Ayurvedic medicines",
    description:
      "Manufacturing and marketing of traditional Ayurvedic wellness products — oils, churna and herbal supplements. Browse the full range in our store.",
    image: "/brand/satyadham-herbal-banner.png",
    panel: true,
    href: "/shop",
    order: 2,
  },
  {
    slug: "pmsksangh",
    name: "PMSK Sangh",
    hindiName: "पूर्वांचल महिला समाज कल्याण संघ",
    short: "Women's development",
    description:
      "Poorvanchal Mahila Samaj Kalyan Sangh — a registered society for women's development and empowerment, and the parent body behind Satyadham Herbal.",
    image: null,
    panel: true,
    order: 3,
  },
  {
    slug: "ganapati-balaji-trust",
    name: "Ganapati Balaji Trust",
    hindiName: "गणपति बालाजी ट्रस्ट",
    short: "Charitable trust",
    description:
      "A charitable trust supporting the mission's social, spiritual and health-camp initiatives across communities.",
    image: null,
    panel: true,
    order: 4,
  },
  {
    slug: "satyoga",
    name: "Satyoga",
    hindiName: "सत्योग",
    short: "Healthy lifestyle",
    description:
      "Satyoga promotes a system of healthy living — yoga, Ayurveda and mindful daily habits for body and mind.",
    image: "/orgs/satyoga.jpg",
    panel: true,
    order: 5,
  },
  // Carried over from the old site — pages exist, but not in the 5-panel grid.
  {
    slug: "satdham",
    name: "Satdham",
    hindiName: "सतधाम",
    short: "Sadguru Satyanath ji",
    description:
      "The spiritual following of Sant Shiromani Sadguru Satyanath ji Maharaj, Kashi — naam-daan sadhana, healing and seva.",
    image: "/orgs/satdham.jpg",
    panel: false,
    order: 6,
  },
  {
    slug: "mission-tiranga",
    name: "Mission Tiranga",
    hindiName: "मिशन तिरंगा",
    short: "Swachh & Swasth Bharat",
    description:
      "A patriotic Swachh evam Swasth Bharat initiative — mahayagya, free health camps and national-pride drives.",
    image: "/orgs/mission-tiranga.png",
    panel: false,
    order: 7,
  },
];

export const panelOrgs = orgs.filter((o) => o.panel).sort((a, b) => a.order - b.order);

export function getOrg(slug: string) {
  return orgs.find((o) => o.slug === slug);
}
