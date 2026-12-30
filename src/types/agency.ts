export type ServiceTheme =
  | "white"
  | "grey"
  | "orange"
  | "black"
  | "pearl"
  | "lavender"
  | "peach"
  | "navy"
  | "indigo"
  | "purple";

export type ProjectCategory =
  | "Web Development"
  | "App Development"
  | "E-Commerce"
  | "Software"
  | "Digital Marketing"
  | "SEO"
  | "AI Videos"
  | "E-commerce";

export interface SocialLinks {
  instagram: string;
  dribbble: string;
  behance: string;
  linkedin: string;
  x: string;
  github: string;
  youtube: string;
}

export interface SiteSettings {
  id: string;
  agencyName: string;
  tagline: string;
  secondaryTagline: string;
  heroIntro: string;
  contactEmail: string;
  phone: string;
  whatsappNumber: string;
  officeAddress: string;
  city: string;
  state: string;
  country: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  socialLinks: SocialLinks;
  updatedAt: string;
}

export interface CompanyStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix: string;
  description: string;
  sortOrder: number;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  headline: string;
  shortDesc: string;
  fullDesc: string;
  ctaLabel: string;
  iconName: string;
  colorTheme: ServiceTheme;
  features: string[];
  deliverables: string[];
  techStack: string[];
  timeline: string;
  startingPrice: string;
  sortOrder: number;
  isFeatured: boolean;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  isDemonstration: boolean;
  shortDesc: string;
  challenge: string;
  solution: string;
  outcome: string;
  metrics: ProjectMetric[];
  imageUrl: string;
  hoverVideoUrl: string;
  galleryImages: string[];
  beforeImageUrl: string;
  afterImageUrl: string;
  beforeLabel: string;
  afterLabel: string;
  liveUrl: string;
  tags: string[];
  isFeatured: boolean;
  sortOrder: number;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  readTime: string;
  publishedAt: string;
  isPublished: boolean;
  tags: string[];
}

export interface AIVideoItem {
  id: string;
  title: string;
  category: string;
  language: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  description: string;
  isDemonstration: boolean;
  isFeatured: boolean;
  sortOrder: number;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  company: string;
  quote: string;
  imageUrl: string;
  projectCategory: string;
  projectSlug: string;
  isFeatured: boolean;
  sortOrder: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  specialty: string;
  sortOrder: number;
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  type: "image" | "video";
  category: string;
  altText: string;
  createdAt: string;
}

export type EnquiryStatus =
  | "new"
  | "contacted"
  | "in_progress"
  | "converted"
  | "closed";

export interface EnquiryItem {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  company: string;
  businessCategory: string;
  services: string[];
  service: string;
  budget: string;
  description: string;
  status: EnquiryStatus;
  notes: string;
  createdAt: string;
}

export interface PageContent {
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  content: Record<string, unknown>;
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

export interface AgencySnapshot {
  settings: SiteSettings;
  stats: CompanyStat[];
  services: ServiceItem[];
  projects: ProjectItem[];
  blogPosts: BlogPostItem[];
  aiVideos: AIVideoItem[];
  testimonials: TestimonialItem[];
  team: TeamMember[];
  media: MediaAsset[];
  pages: PageContent[];
}
