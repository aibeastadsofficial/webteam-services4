import { z } from "zod";

export const enquirySchema = z
  .object({
    fullName: z.string().trim().min(2, "Full name is required").max(120),
    phone: z
      .string()
      .trim()
      .min(6, "Valid phone number is required")
      .max(40),
    email: z.string().trim().email("Valid email address is required").max(160),
    company: z.string().trim().max(120).optional().default(""),
    businessCategory: z.string().trim().max(120).optional().default(""),
    services: z.array(z.string().trim().min(1).max(120)).optional().default([]),
    service: z.string().trim().max(300).optional().default(""),
    budget: z.string().trim().min(2, "Please select an estimated budget").max(80),
    description: z
      .string()
      .trim()
      .min(10, "Please describe your project (at least 10 characters)")
      .max(3000),
    // Honeypot field for spam protection (must stay empty)
    website: z.string().max(0, "Spam detected").optional().default(""),
  })
  .refine(
    (data) => data.services.length > 0 || data.service.length >= 2,
    {
      message: "Please select at least one required service",
      path: ["services"],
    }
  );

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6).max(200),
});

export const statSchema = z.object({
  id: z.string().optional(),
  label: z.string().trim().min(2).max(80),
  value: z.number().finite().min(0),
  suffix: z.string().max(12).default(""),
  prefix: z.string().max(12).default(""),
  description: z.string().max(240).default(""),
  sortOrder: z.number().int().min(0).default(0),
});

export const serviceSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(100),
  number: z.string().trim().max(10).default("01"),
  title: z.string().trim().min(2).max(120),
  headline: z.string().trim().max(160).default(""),
  shortDesc: z.string().trim().min(10).max(360),
  fullDesc: z.string().trim().min(20).max(4000),
  ctaLabel: z.string().trim().max(80).default("Explore Service"),
  iconName: z.string().trim().min(1).max(60),
  colorTheme: z.enum([
    "white",
    "grey",
    "orange",
    "black",
    "pearl",
    "lavender",
    "peach",
    "navy",
    "indigo",
    "purple",
  ]),
  features: z.array(z.string().trim()).default([]),
  deliverables: z.array(z.string().trim()).default([]),
  techStack: z.array(z.string().trim()).default([]),
  timeline: z.string().trim().max(60).default("4–8 Weeks"),
  startingPrice: z.string().trim().max(60).default("Custom Quote"),
  sortOrder: z.number().int().min(0).default(0),
  isFeatured: z.boolean().default(true),
});

export const projectSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(100),
  title: z.string().trim().min(2).max(120),
  client: z.string().trim().min(2).max(120),
  category: z.enum([
    "Web Development",
    "App Development",
    "E-Commerce",
    "Software",
    "Digital Marketing",
    "SEO",
    "AI Videos",
    "E-commerce",
  ]),
  year: z.string().trim().min(4).max(10),
  isDemonstration: z.boolean().default(true),
  shortDesc: z.string().trim().min(10).max(400),
  challenge: z.string().trim().min(10).max(2000),
  solution: z.string().trim().min(10).max(2000),
  outcome: z.string().trim().min(10).max(2000),
  metrics: z
    .array(z.object({ label: z.string(), value: z.string() }))
    .default([]),
  imageUrl: z.string().trim().min(1),
  hoverVideoUrl: z.string().trim().optional().default(""),
  galleryImages: z.array(z.string().trim()).default([]),
  beforeImageUrl: z.string().trim().optional().default(""),
  afterImageUrl: z.string().trim().optional().default(""),
  beforeLabel: z.string().trim().optional().default("Before"),
  afterLabel: z.string().trim().optional().default("After"),
  liveUrl: z.string().trim().optional().default(""),
  tags: z.array(z.string().trim()).default([]),
  isFeatured: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const blogPostSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(120),
  title: z.string().trim().min(4).max(180),
  category: z.string().trim().min(2).max(60),
  excerpt: z.string().trim().min(10).max(400),
  content: z.string().trim().min(20).max(20000),
  coverImage: z.string().trim().min(1),
  author: z.string().trim().min(2).max(80).default("WEBTEAMSERVICES Editorial"),
  readTime: z.string().trim().max(30).default("5 min read"),
  publishedAt: z.string().trim().optional(),
  isPublished: z.boolean().default(true),
  tags: z.array(z.string().trim()).default([]),
});

export const aiVideoSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(100),
  language: z.string().trim().min(2).max(80),
  duration: z.string().trim().max(30).default("0:30"),
  thumbnailUrl: z.string().trim().min(1),
  videoUrl: z.string().trim().optional().default(""),
  description: z.string().trim().min(8).max(400),
  isDemonstration: z.boolean().default(true),
  isFeatured: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const testimonialSchema = z.object({
  id: z.string().optional(),
  clientName: z.string().trim().min(2).max(100),
  role: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(100),
  quote: z.string().trim().min(10).max(500),
  imageUrl: z.string().trim().min(1),
  projectCategory: z.string().trim().optional().default("Web Development"),
  projectSlug: z.string().trim().optional().default(""),
  isFeatured: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const settingsSchema = z.object({
  agencyName: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(2).max(200),
  secondaryTagline: z.string().trim().min(2).max(200),
  heroIntro: z.string().trim().min(10).max(600),
  contactEmail: z.string().trim().email(),
  phone: z.string().trim().min(5).max(40),
  whatsappNumber: z.string().trim().min(5).max(40),
  officeAddress: z.string().trim().min(4).max(240),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  country: z.string().trim().min(2).max(80),
  seoTitle: z.string().trim().min(5).max(140),
  seoDescription: z.string().trim().min(10).max(320),
  ogImage: z.string().trim().min(1),
  socialLinks: z.object({
    instagram: z.string().trim(),
    dribbble: z.string().trim(),
    behance: z.string().trim(),
    linkedin: z.string().trim(),
    x: z.string().trim(),
    github: z.string().trim(),
    youtube: z.string().trim().optional().default(""),
  }),
});
