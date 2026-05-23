// Product catalog. Plain data — edit prices, names, and images freely.
// Medical claims are intentionally framed as traditional Ayurvedic wellness
// support (see DISCLAIMER) — not treatment claims. Have a legal review before
// going live with real sales.

export const DISCLAIMER =
  "Traditional Ayurvedic wellness product. Not a substitute for professional medical advice, diagnosis or treatment. Results vary from person to person. Consult a qualified physician for any medical condition.";

export type ProductForm = "Capsule" | "Oil" | "Churna" | "Atta" | "Tablet";

export type Product = {
  slug: string;
  name: string;
  hindiName?: string;
  category: Category;
  form: ProductForm;
  shortDesc: string;
  description: string;
  benefits: string[];
  price: number; // INR — demo placeholder
  mrp?: number; // strike-through reference price
  packSize: string;
  /** Real product photo path under /public, or null to render a branded placeholder. */
  image: string | null;
  rating: number;
  reviews: number;
  inStock: boolean;
  featured?: boolean;
  certifications: string[];
};

export const CATEGORIES = [
  "Joint & Pain",
  "Diabetic Care",
  "Kidney & Liver",
  "Women's Health",
  "Hair Care",
  "Sleep & Calm",
  "Daily Wellness",
] as const;
export type Category = (typeof CATEGORIES)[number];

const ISO_GMP = ["100% Ayurvedic", "ISO Certified", "GMP Quality", "Make in India"];

export const products: Product[] = [
  {
    slug: "satdham-pain-relief",
    name: "Satdham Pain Relief",
    hindiName: "सतधाम पेन रिलीफ",
    category: "Joint & Pain",
    form: "Capsule",
    shortDesc: "Ayurvedic support for joint, knee and back comfort.",
    description:
      "A traditional Ayurvedic capsule formulated to support healthy joints and ease everyday stiffness in the knees, back and shoulders. Part of the Satyadham Herbal range, made to GMP standards.",
    benefits: [
      "Supports joint and knee comfort",
      "Helps with everyday stiffness (गठिया, जोड़-दर्द, साइटिका)",
      "Take 2 after meals, twice a day",
      "Avoid dalda, chillies and fried food for best results",
    ],
    price: 499,
    mrp: 699,
    packSize: "60 capsules",
    image: "/products/satdham-pain-relief.jpg",
    rating: 4.6,
    reviews: 128,
    inStock: true,
    featured: true,
    certifications: ISO_GMP,
  },
  {
    slug: "satyadham-herbal-oil",
    name: "Satyadham Herbal Oil",
    hindiName: "सत्यधाम हर्बल तेल",
    category: "Joint & Pain",
    form: "Oil",
    shortDesc: "Warming Ayurvedic massage oil for muscles & joints.",
    description:
      "A classic herbal massage oil blended in the Satyadham tradition to soothe tired muscles and support joint mobility. For external use — massage gently twice a day.",
    benefits: [
      "Soothes muscle and joint discomfort",
      "Warming herbal blend",
      "For external use, massage twice daily",
    ],
    price: 349,
    mrp: 449,
    packSize: "100 ml",
    image: null,
    rating: 4.4,
    reviews: 76,
    inStock: true,
    featured: true,
    certifications: ISO_GMP,
  },
  {
    slug: "satyadham-mix-atta",
    name: "Satyadham Mix Atta",
    hindiName: "सत्यधाम मिक्स आटा",
    category: "Daily Wellness",
    form: "Atta",
    shortDesc: "Multi-grain wellness atta for everyday balance.",
    description:
      "A wholesome multi-grain flour blend designed for daily wellness and a fibre-rich diet. A staple of the Satyadham 'OIL / MIX ATTA' range.",
    benefits: [
      "High-fibre multigrain blend",
      "Supports a balanced daily diet",
      "Everyday family nutrition",
    ],
    price: 299,
    mrp: 360,
    packSize: "1 kg",
    image: null,
    rating: 4.5,
    reviews: 54,
    inStock: true,
    featured: true,
    certifications: ISO_GMP,
  },
  {
    slug: "satyadham-sugar-care",
    name: "Satyadham Sugar Care",
    hindiName: "सत्यधाम शुगर केयर",
    category: "Diabetic Care",
    form: "Churna",
    shortDesc: "Herbal churna to support healthy blood sugar.",
    description:
      "A traditional churna combining time-honoured herbs used in Ayurveda to support healthy blood-sugar balance as part of a managed lifestyle.",
    benefits: [
      "Supports healthy blood-sugar balance",
      "Traditional herbal churna",
      "Pairs with a mindful diet (शुगर)",
    ],
    price: 599,
    mrp: 750,
    packSize: "100 g",
    image: null,
    rating: 4.3,
    reviews: 41,
    inStock: true,
    certifications: ISO_GMP,
  },
  {
    slug: "satyadham-kidney-liver-care",
    name: "Satyadham Kidney & Liver Care",
    hindiName: "सत्यधाम किडनी-लिवर केयर",
    category: "Kidney & Liver",
    form: "Capsule",
    shortDesc: "Ayurvedic support for kidney & liver wellness.",
    description:
      "A herbal capsule blend traditionally used to support kidney and liver wellness and the body's natural detox pathways. Use alongside medical guidance.",
    benefits: [
      "Supports kidney & liver wellness",
      "Traditional cleansing herbs",
      "Use alongside professional care",
    ],
    price: 699,
    mrp: 899,
    packSize: "60 capsules",
    image: null,
    rating: 4.2,
    reviews: 33,
    inStock: true,
    certifications: ISO_GMP,
  },
  {
    slug: "satyadham-stree-care",
    name: "Satyadham Stree Care",
    hindiName: "सत्यधाम स्त्री केयर",
    category: "Women's Health",
    form: "Capsule",
    shortDesc: "Women's wellness & monthly balance support.",
    description:
      "A women's wellness formula from the Satyadham range, blending herbs traditionally used to support hormonal balance and monthly comfort (स्त्री-रोग).",
    benefits: [
      "Supports women's monthly comfort",
      "Traditional balancing herbs",
      "Daily wellness for women",
    ],
    price: 549,
    mrp: 699,
    packSize: "60 capsules",
    image: null,
    rating: 4.5,
    reviews: 62,
    inStock: true,
    certifications: ISO_GMP,
  },
  {
    slug: "satyadham-kesh-oil",
    name: "Satyadham Kesh Oil",
    hindiName: "सत्यधाम केश तेल",
    category: "Hair Care",
    form: "Oil",
    shortDesc: "Herbal hair oil for stronger, fuller hair.",
    description:
      "A nourishing Ayurvedic hair oil traditionally used to reduce hair fall (बालझड़ना) and support a healthy scalp. Massage into the scalp 2–3 times a week.",
    benefits: [
      "Helps reduce hair fall",
      "Nourishes scalp & roots",
      "Classic herbal oil blend",
    ],
    price: 399,
    mrp: 499,
    packSize: "200 ml",
    image: null,
    rating: 4.4,
    reviews: 88,
    inStock: true,
    certifications: ISO_GMP,
  },
  {
    slug: "satyadham-nidra-shanti",
    name: "Satyadham Nidra Shanti",
    hindiName: "सत्यधाम निद्रा शांति",
    category: "Sleep & Calm",
    form: "Tablet",
    shortDesc: "Calming herbs for restful sleep & ease.",
    description:
      "A gentle Ayurvedic blend traditionally used to calm the mind and support restful sleep (अनिद्रा, डिप्रेशन). Non-habit forming herbal support.",
    benefits: [
      "Supports restful sleep",
      "Calms an active mind",
      "Gentle, non-habit-forming herbs",
    ],
    price: 449,
    mrp: 560,
    packSize: "60 tablets",
    image: null,
    rating: 4.3,
    reviews: 47,
    inStock: true,
    certifications: ISO_GMP,
  },
  {
    slug: "satyadham-pathri-care",
    name: "Satyadham Pathri Care",
    hindiName: "सत्यधाम पथरी केयर",
    category: "Kidney & Liver",
    form: "Churna",
    shortDesc: "Herbal churna for kidney-stone wellness.",
    description:
      "A traditional churna of herbs long used in Ayurveda to support the body's natural ability to pass and prevent stones (पथरी), and to support urinary-tract comfort.",
    benefits: [
      "Supports kidney-stone wellness (पथरी)",
      "Soothes urinary-tract comfort",
      "Traditional herbal churna",
    ],
    price: 629,
    mrp: 799,
    packSize: "100 g",
    image: null,
    rating: 4.4,
    reviews: 38,
    inStock: true,
    certifications: ISO_GMP,
  },
  {
    slug: "satyadham-shakti-vitality",
    name: "Satyadham Shakti",
    hindiName: "सत्यधाम शक्ति",
    category: "Daily Wellness",
    form: "Capsule",
    shortDesc: "Ayurvedic strength, stamina & vitality support.",
    description:
      "A revitalising Ayurvedic blend traditionally used to support strength, stamina and everyday vitality (पौरुष, बल) for men and women alike.",
    benefits: [
      "Supports strength & stamina",
      "Everyday vitality & energy",
      "Classical revitalising herbs",
    ],
    price: 799,
    mrp: 999,
    packSize: "60 capsules",
    image: null,
    rating: 4.5,
    reviews: 57,
    inStock: true,
    certifications: ISO_GMP,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function featuredProducts() {
  return products.filter((p) => p.featured);
}
