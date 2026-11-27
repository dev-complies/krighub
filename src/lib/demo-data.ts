export interface DemoProject {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverUrl: string;
  tags: string[];
  status: "PUBLISHED" | "DRAFT" | "ARCHIVED";
  isPublic: boolean;
  featured: boolean;
  media: {
    id: string;
    url: string;
    type: "image" | "video";
    caption: string;
    provider: "B2_CLOUD" | "GOOGLE_DRIVE";
  }[];
  views: number;
  updatedAt: string;
}

export interface DemoCreator {
  username: string;
  fullName: string;
  displayName: string;
  professions: string[];
  bio: string;
  city: string;
  state: string;
  country: string;
  yearsExperience: number;
  rating?: number;
  reviewCount?: number;
  avatarUrl: string;
  bannerUrl: string;
  skills: string[];
  templateId: "EDITORIAL_MINIMAL" | "CINEMATIC_DARK" | "MODERN_GRID";
  isPublic: boolean;
  showEmail: boolean;
  showPhone: boolean;
  contactEmail: string;
  contactPhone: string;
  socialLinks: {
    instagram?: string;
    youtube?: string;
    linkedin?: string;
    behance?: string;
    website?: string;
  };
  projects: DemoProject[];
}

export const DEMO_CREATOR: DemoCreator = {
  username: "rahulfilms",
  fullName: "Rahul Deshmukh",
  displayName: "Rahul Deshmukh",
  professions: ["Cinematographer", "Wedding Filmmaker", "Photographer"],
  bio: "Visual storyteller based in Mumbai & Udaipur. Crafting editorial wedding films, architectural documentaries, and commercial campaigns across India.",
  city: "Mumbai",
  state: "Maharashtra",
  country: "India",
  yearsExperience: 7,
  rating: 4.9,
  reviewCount: 24,
  avatarUrl:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  bannerUrl:
    "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80",
  skills: [
    "Cinematography",
    "Color Grading",
    "DaVinci Resolve",
    "Editorial Photography",
    "Drone Aerials",
    "Documentary Direction",
  ],
  templateId: "EDITORIAL_MINIMAL",
  isPublic: true,
  showEmail: true,
  showPhone: false,
  contactEmail: "studio@rahulfilms.in",
  contactPhone: "+91 98200 12345",
  socialLinks: {
    instagram: "https://instagram.com/rahulfilms",
    youtube: "https://youtube.com/@rahulfilms",
    linkedin: "https://linkedin.com/in/rahulfilms",
    behance: "https://behance.net/rahulfilms",
    website: "https://rahulfilms.in",
  },
  projects: [
    {
      id: "proj-1",
      title: "The Royal Wedding — Udaipur",
      slug: "the-royal-wedding-udaipur",
      category: "Wedding Photography",
      description:
        "Three-day heritage wedding documentation at City Palace, Udaipur. Shot on 35mm primes with natural twilight grading.",
      coverUrl:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
      tags: ["Udaipur", "Wedding", "Editorial", "35mm"],
      status: "PUBLISHED",
      isPublic: true,
      featured: true,
      views: 1240,
      updatedAt: "2026-11-18",
      media: [
        {
          id: "m1",
          url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80",
          type: "image",
          caption: "Courtyard ceremony at dusk",
          provider: "B2_CLOUD",
        },
        {
          id: "m2",
          url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=80",
          type: "image",
          caption: "Bridal portrait in natural window light",
          provider: "B2_CLOUD",
        },
        {
          id: "m3",
          url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80",
          type: "image",
          caption: "Evening celebration",
          provider: "GOOGLE_DRIVE",
        },
      ],
    },
    {
      id: "proj-2",
      title: "Monsoon in Konkan",
      slug: "monsoon-in-konkan",
      category: "Documentary Film",
      description:
        "A visual essay exploring coastal architecture, laterite stone homes, and monsoon rhythms along the Konkan belt.",
      coverUrl:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      tags: ["Documentary", "Konkan", "Monsoon", "16mm"],
      status: "PUBLISHED",
      isPublic: true,
      featured: true,
      views: 890,
      updatedAt: "2026-11-10",
      media: [
        {
          id: "m4",
          url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80",
          type: "image",
          caption: "Morning mist over the Western Ghats",
          provider: "B2_CLOUD",
        },
        {
          id: "m5",
          url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=80",
          type: "image",
          caption: "Coastal ridge at first light",
          provider: "B2_CLOUD",
        },
      ],
    },
    {
      id: "proj-3",
      title: "Kala Ghoda Studio Campaign",
      slug: "kala-ghoda-studio-campaign",
      category: "Commercial & Brand",
      description:
        "Autumn-winter lookbook and behind-the-scenes reel for an independent textile house in South Mumbai.",
      coverUrl:
        "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80",
      tags: ["Fashion", "Mumbai", "Campaign"],
      status: "PUBLISHED",
      isPublic: true,
      featured: false,
      views: 615,
      updatedAt: "2026-10-29",
      media: [
        {
          id: "m6",
          url: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1400&q=80",
          type: "image",
          caption: "Lookbook frame 01",
          provider: "GOOGLE_DRIVE",
        },
      ],
    },
  ],
};

export const DEMO_STORAGE_FILES = [
  {
    id: "f1",
    name: "Udaipur_Ceremony_RAW_0142.ARW",
    folder: "/Weddings/Udaipur",
    sizeBytes: 48_200_000,
    mimeType: "image/x-sony-arw",
    provider: "B2_CLOUD" as const,
    visibility: "PRIVATE" as const,
    updatedAt: "2026-11-18",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "f2",
    name: "Konkan_Master_Grade_4K.mov",
    folder: "/Documentaries/Konkan",
    sizeBytes: 1_840_000_000,
    mimeType: "video/quicktime",
    provider: "B2_CLOUD" as const,
    visibility: "PRIVATE" as const,
    updatedAt: "2026-11-11",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "f3",
    name: "KalaGhoda_Lookbook_Selects.jpg",
    folder: "/Commercial/KalaGhoda",
    sizeBytes: 12_400_000,
    mimeType: "image/jpeg",
    provider: "GOOGLE_DRIVE" as const,
    visibility: "PUBLIC" as const,
    updatedAt: "2026-10-29",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "f4",
    name: "Sangeet_Highlight_Reel_v3.mp4",
    folder: "/Weddings/Udaipur",
    sizeBytes: 620_000_000,
    mimeType: "video/mp4",
    provider: "GOOGLE_DRIVE" as const,
    visibility: "PRIVATE" as const,
    updatedAt: "2026-11-17",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80",
  },
];

export const SUBSCRIPTION_PLANS = [
  {
    code: "FREE",
    name: "Free",
    priceInr: 0,
    description: "Everything you need to launch your creative identity.",
    features: [
      "Professional public profile",
      "Up to 3 public projects",
      "Editorial Minimal template",
      "Profile QR code (PNG & SVG)",
      "Limited Google Drive integration",
    ],
  },
  {
    code: "CREATOR",
    name: "Creator",
    priceInr: 199,
    description: "For active freelancers building a client-ready portfolio.",
    popular: true,
    features: [
      "Up to 25 projects",
      "All 3 portfolio templates",
      "Profile & project analytics",
      "Full Google Drive integration",
      "Enhanced creator branding",
    ],
  },
  {
    code: "PROFESSIONAL",
    name: "Professional",
    priceInr: 499,
    description: "For studios, cinematographers, and full-time creatives.",
    features: [
      "Unlimited project records",
      "All templates + custom branding",
      "Advanced analytics",
      "Quotation generator & PDF export",
      "Private client project sharing",
    ],
  },
];

export const STORAGE_ADDONS = [
  { code: "STORAGE_100GB", name: "100 GB Cloud", quotaGb: 100, priceInr: 199 },
  { code: "STORAGE_500GB", name: "500 GB Cloud", quotaGb: 500, priceInr: 699 },
  { code: "STORAGE_1TB", name: "1 TB Cloud", quotaGb: 1024, priceInr: 1299 },
];
