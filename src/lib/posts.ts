// Blog / updates content, ported from the old WordPress posts + the event
// image archive. Plain data — add or edit freely.

export type PostType = "video" | "event" | "article" | "gallery";

export type Post = {
  slug: string;
  title: string;
  hindiTitle?: string;
  date: string; // ISO
  org?: string; // organization slug (links to its page if it still exists)
  orgName: string; // label always shown
  type: PostType;
  cover: string; // image URL (local /public path or remote yt thumbnail)
  excerpt: string;
  youtube?: string; // 11-char video id
  images?: string[];
  body: string[];
  verses?: string[];
};

const yt = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export const posts: Post[] = [
  {
    slug: "naam-daan-delhi-aagaman",
    title: "Sadguru's grace — Naam-daan & Delhi aagaman",
    hindiTitle: "सदगुरु सत्यनाथ जी की कृपा — नाम-दान व दिल्ली आगमन",
    date: "2026-04-12",
    orgName: "Satdham",
    type: "article",
    cover: "/gallery/satsang.jpg",
    excerpt:
      "21 से 51 सप्ताह नाम-दान लेकर भजन करने से लाखों धर्म-प्रेमियों ने रोग-व्याधि से लाभ पाया। अब दिल्ली में शीघ्र आगमन।",
    body: [
      "21 से 51 सप्ताह नाम-दान लेकर आस्था और विश्वास के साथ भजन करने से लाखों धर्म प्रेमी सज्जनों ने रोग-व्याधि से पूर्ण लाभ प्राप्त कर सुखी जीवन व्यतीत कर रहे हैं।",
      "सदगुरु सत्यनाथ जी अनवरत 21 वर्षों से काशी क्षेत्र में अपने भक्तों पर कृपा करते आ रहे हैं। अब आपके दिल्ली शहर में शीघ्र आगमन होने वाला है — आप जुड़कर हर तरह के रोग और समस्या से छुटकारा पा सकते हैं।",
    ],
    verses: [
      "देवताओं का अवतार पापियों के नाश के लिए होता है, जबकि संत-सदगुरु का अवतार पापियों का नहीं — पाप के नाश के लिए होता है।",
      "संत शरण को जाइए, तजि ममता अभिमान। ज्यों ज्यों पद आगे बढ़े, कोटि यज्ञ समान॥",
    ],
  },
  {
    slug: "divya-upchar-aapbeeti",
    title: "Divya Upchar — a devotee's testimony",
    hindiTitle: "दिव्य उपचार — एक आपबीती",
    date: "2026-04-18",
    orgName: "Satdham",
    type: "video",
    youtube: "fmY5j1_L2aM",
    cover: yt("fmY5j1_L2aM"),
    excerpt:
      "सत्येन्द्र मिश्रा जी की आपबीती — सदगुरु सत्यनाथ जी की कृपा से दिव्य उपचार का अनुभव।",
    body: [
      "इस वीडियो में सत्येन्द्र मिश्रा जी अपनी आपबीती साझा कर रहे हैं — किस प्रकार नाम-दान साधना और सदगुरु की कृपा से उन्हें रोग-व्याधि में लाभ मिला।",
    ],
  },
  {
    slug: "meethi-meethi-badariya",
    title: "Meethi Meethi Badariya — seva geet",
    hindiTitle: "मीठी मीठी बदरिया — सेवा गीत",
    date: "2026-04-20",
    orgName: "Satdham",
    type: "video",
    youtube: "rrUVILavF_U",
    cover: yt("rrUVILavF_U"),
    excerpt: "करुणा सत्पंथी जी के स्वर में एक मधुर सेवा गीत — सदगुरु को समर्पित।",
    body: [
      "करुणा सत्पंथी जी की मधुर आवाज़ में सदगुरु को समर्पित यह सेवा गीत — भक्ति और कृतज्ञता का भाव लिए।",
    ],
  },
  {
    slug: "do-pal-ki-zindagi",
    title: "Do Pal Ki Zindagi — bhajan",
    hindiTitle: "दो पल की जिन्दगी",
    date: "2026-04-22",
    orgName: "Satdham",
    type: "video",
    youtube: "ib4H713Wteo",
    cover: yt("ib4H713Wteo"),
    excerpt: "जीवन की क्षणभंगुरता पर एक भावपूर्ण भजन — सत्संग व साधना का संदेश।",
    body: [
      "यह भजन जीवन की क्षणभंगुरता का स्मरण कराता है और सत्संग, साधना व सेवा की ओर प्रेरित करता है।",
    ],
  },
  {
    slug: "he-vidhata-he-prabhu",
    title: "He Vidhata • He Prabhu — bhajan",
    hindiTitle: "हे विधाता • हे प्रभु",
    date: "2026-04-25",
    orgName: "Satdham",
    type: "video",
    youtube: "RVAiupN_m3w",
    cover: yt("RVAiupN_m3w"),
    excerpt: "विधाता और प्रभु को समर्पित एक भक्ति रचना।",
    body: ["विधाता और प्रभु की स्तुति में एक भावपूर्ण भक्ति रचना।"],
  },
  {
    slug: "naam-patit-pavan",
    title: "Naam Patit Pavan — bhajan",
    hindiTitle: "नाम पतित पावन",
    date: "2026-04-27",
    orgName: "Satdham",
    type: "video",
    youtube: "9GCq2s3Je6c",
    cover: yt("9GCq2s3Je6c"),
    excerpt: "नाम की महिमा पर आधारित एक भजन — पतित पावन प्रभु के नाम का गुणगान।",
    body: ["नाम की महिमा और उसकी पावन शक्ति का गुणगान करता यह भजन।"],
  },
  {
    slug: "jati-dharm-se-upar-manavta",
    title: "Humanity above caste & creed",
    hindiTitle: "जाति-धर्म से ऊपर मानवता",
    date: "2026-04-29",
    org: "satyoga",
    orgName: "Satyoga",
    type: "video",
    youtube: "3fPQ1S2XmRQ",
    cover: yt("3fPQ1S2XmRQ"),
    excerpt:
      "एक टीम-चर्चा — जाति और धर्म से ऊपर मानवता का संदेश। कबीर की वाणी के साथ।",
    body: [
      "इस चर्चा में टीम के सदस्य जाति-धर्म से ऊपर उठकर मानवता के मूल्यों पर विचार साझा करते हैं।",
    ],
    verses: ["जाति न पूछो साधु की, पूछ लीजिए ज्ञान। — कबीर"],
  },
  {
    slug: "satyadham-herbal-ayurveda",
    title: "Adopt Ayurveda — the Satyadham Herbal range",
    hindiTitle: "आयुर्वेद अपनाएं — सत्यधाम हर्बल",
    date: "2026-04-15",
    org: "satyadham-herbal",
    orgName: "Satyadham Herbal",
    type: "article",
    cover: "/brand/satyadham-herbal-banner.png",
    excerpt:
      "तेल, चूर्ण व हर्बल औषधियाँ — 'आयुर्वेद अपनाएं, रोग-व्याधि से मुक्ति पाएं।' ISO व GMP गुणवत्ता के साथ।",
    body: [
      "Satyadham Herbal, the manufacturing wing under Poorvanchal Mahila Samaj Kalyan Sangh, offers a growing range of traditional Ayurvedic products — pain-relief, diabetes, kidney-stone, digestive and daily-wellness preparations.",
      "Every product is made to ISO & GMP standards, 100% Ayurvedic and made in India, guided by the belief that 'आयुर्वेद अपनाएं, रोग-व्याधि से मुक्ति पाएं'.",
    ],
  },
  {
    slug: "mission-tiranga-mahayagya",
    title: "Mission Tiranga Mahayagya — 21 May 2026",
    hindiTitle: "मिशन तिरंगा महायज्ञ — 21 मई 2026",
    date: "2026-05-10",
    orgName: "Mission Tiranga",
    type: "event",
    cover: "/gallery/mahayagya-poster.jpg",
    excerpt:
      "स्वच्छ एवं स्वस्थ भारत अभियान — काली मंदिर परिसर, डी.डी.यू. दिल्ली। दिनांक 21 मई 2026, सायं 4 से रात्रि 10 बजे तक।",
    body: [
      "स्वच्छ एवं स्वस्थ भारत अभियान के अंतर्गत 'मिशन तिरंगा महायज्ञ' का आयोजन — दिनांक 21 मई 2026, सायं 4 बजे से रात्रि 10 बजे तक, काली मंदिर परिसर, डी.डी.यू. मार्ग, दिल्ली।",
      "Powered by Ganpati Bala Ji Trust, Poorvanchal Mahila Samaj Kalyan Sangh & Satyadham Seva Sansthan. आप सभी सादर आमंत्रित हैं।",
    ],
    verses: ["रोग-व्याधि का एक निदान — सत्योग आयुर्वेद नाम-दान।"],
  },
  {
    slug: "nishulk-swasthya-shivir",
    title: "Free health check-up camp",
    hindiTitle: "निःशुल्क स्वास्थ्य जाँच शिविर",
    date: "2026-05-21",
    orgName: "Mission Tiranga",
    type: "event",
    cover: "/gallery/health-camp.jpg",
    excerpt:
      "महायज्ञ के साथ निःशुल्क स्वास्थ्य जाँच — हीमोग्लोबिन, कोलेस्ट्रॉल, RBS, यूरिक व शुगर टेस्ट।",
    images: ["/gallery/health-camp.jpg"],
    body: [
      "मिशन तिरंगा महायज्ञ के अवसर पर एक निःशुल्क स्वास्थ्य जाँच शिविर आयोजित किया गया — जिसमें हीमोग्लोबिन, कोलेस्ट्रॉल, RBS, यूरिक एसिड व शुगर की जाँच की गई।",
      "Conducted with Dr. Divakar Singh & Dr. Amar Singh (Naturopath) in association with Dr. Lal Path Labs — सेवा भाव से समर्पित।",
    ],
  },
  {
    slug: "tiranga-swabhiman-yatra",
    title: "Tiranga Swabhiman Yatra",
    hindiTitle: "तिरंगा स्वाभिमान यात्रा",
    date: "2026-04-08",
    orgName: "Mission Tiranga",
    type: "event",
    cover: "/gallery/tiranga-yatra.jpg",
    images: ["/gallery/tiranga-yatra.jpg", "/gallery/flag-hoisting.jpg", "/gallery/rally.jpg"],
    excerpt:
      "गणतंत्र दिवस पर भारत माता मंदिर वंदेमातरम् धाम से तिरंगा स्वाभिमान यात्रा — 'पूर्वांचली हूँ, डरूँगा नहीं, भागूँगा नहीं।'",
    body: [
      "गणतंत्र दिवस के अवसर पर भारत माता मंदिर, वंदेमातरम् धाम से 'तिरंगा स्वाभिमान यात्रा' निकाली गई — राष्ट्र-गौरव और स्वच्छ-स्वस्थ भारत के संदेश के साथ।",
      "सत्य-सनातन की पहचान, देश का गौरव-देश का मान — मिशन तिरंगा सबकी शान।",
    ],
  },
  {
    slug: "bharat-mata-mandir-darshan",
    title: "Bharat Mata Mandir — Vandematram Dham darshan",
    hindiTitle: "भारत माता मंदिर — वंदेमातरम् धाम दर्शन",
    date: "2026-04-11",
    org: "vandematram-dham",
    orgName: "Vandematram Dham",
    type: "gallery",
    cover: "/gallery/mandir-interior.jpg",
    images: [
      "/gallery/mandir-interior.jpg",
      "/gallery/puja.jpg",
      "/gallery/satsang.jpg",
      "/gallery/honour.jpg",
      "/gallery/flag-hoisting.jpg",
    ],
    excerpt:
      "वंदेमातरम् धाम के भारत माता मंदिर के दर्शन — जहाँ की दीवारों पर अंकित है सर्वधर्म-समभाव का संदेश।",
    body: [
      "वंदेमातरम् धाम स्थित भारत माता मंदिर — भारत माता, शिव और बुद्ध के दर्शन एक ही परिसर में। मंदिर की दीवारें सर्वधर्म-समभाव और राष्ट्र-भक्ति के संदेशों से अंकित हैं।",
      "मूल मंदिर बुलानाला, वाराणसी (काशी) में तथा इसकी अनुकृति सीताराम बाजार, दिल्ली में स्थित है।",
    ],
  },
];

export function getPostsSorted() {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function recentPosts(n = 3) {
  return getPostsSorted().slice(0, n);
}
