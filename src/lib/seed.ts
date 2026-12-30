import type {
  AIVideoItem,
  BlogPostItem,
  CompanyStat,
  MediaAsset,
  PageContent,
  ProjectItem,
  ServiceItem,
  SiteSettings,
  TeamMember,
  TestimonialItem,
} from "@/types/agency";

export const SEED_SETTINGS: SiteSettings = {
  id: "default",
  agencyName: "WEBTEAMSERVICES",
  tagline: "Building Digital Experiences That Drive Growth.",
  secondaryTagline: "Your Vision. Our Technology.",
  heroIntro:
    "We design and develop powerful websites, mobile applications, e-commerce platforms and digital marketing solutions that help businesses grow in a connected world.",
  contactEmail:
    process.env.CONTACT_EMAIL_PLACEHOLDER || "hello@webteamservices.example",
  phone: process.env.CONTACT_PHONE_PLACEHOLDER || "+91 90000 00000",
  whatsappNumber: process.env.WHATSAPP_NUMBER_PLACEHOLDER || "919000000000",
  officeAddress: "Housing Board Colony, 4th Line",
  city: "Ongole",
  state: "Andhra Pradesh",
  country: "India",
  seoTitle:
    "WEBTEAMSERVICES — Premium 3D IT, Software Development & Digital Solutions",
  seoDescription:
    "WEBTEAMSERVICES builds powerful websites, mobile applications, e-commerce platforms, SEO systems, and digital marketing solutions from Ongole, Andhra Pradesh, India.",
  ogImage: "/images/project-corporate-web.svg",
  socialLinks: {
    instagram: "https://instagram.com",
    dribbble: "https://dribbble.com",
    behance: "https://behance.net",
    linkedin: "https://linkedin.com",
    x: "https://x.com",
    github: "https://github.com",
    youtube: "https://youtube.com",
  },
  updatedAt: new Date().toISOString(),
};

export const SEED_STATS: CompanyStat[] = [
  {
    id: "stat-services",
    label: "Core Digital Disciplines",
    value: 5,
    suffix: "+",
    prefix: "",
    description: "Web, App, E-Commerce, SEO & Digital Marketing Solutions",
    sortOrder: 1,
  },
  {
    id: "stat-process",
    label: "Structured Delivery Phases",
    value: 6,
    suffix: "",
    prefix: "0",
    description: "Discovery through UI/UX, engineering, QA, and ongoing support",
    sortOrder: 2,
  },
  {
    id: "stat-tech",
    label: "Modern Technologies",
    value: 14,
    suffix: "+",
    prefix: "",
    description: "React, Next.js, TypeScript, Node.js, Python, Flutter & Cloud",
    sortOrder: 3,
  },
  {
    id: "stat-architecture",
    label: "Responsive Breakpoints",
    value: 100,
    suffix: "%",
    prefix: "",
    description: "Mobile-first engineering across phones, tablets, and desktops",
    sortOrder: 4,
  },
];

export const SEED_SERVICES: ServiceItem[] = [
  {
    id: "srv-web",
    slug: "web-development",
    number: "01",
    title: "Web Development",
    headline: "Custom Websites Engineered for Speed & Authority.",
    shortDesc:
      "Custom websites, corporate business sites, conversion landing pages, web applications, and headless CMS platforms.",
    fullDesc:
      "We design and engineer bespoke web platforms combining editorial typography, interactive 3D visuals, clean semantic code, and Core Web Vitals performance across custom websites, business websites, high-converting landing pages, SaaS web applications, and CMS development.",
    ctaLabel: "Explore Web Development",
    iconName: "Globe",
    colorTheme: "white",
    features: [
      "Custom & Corporate Business Websites",
      "High-Converting Product Landing Pages",
      "Full-Stack Web Applications & Portals",
      "CMS Development & Content Workflows",
    ],
    deliverables: [
      "Custom UI/UX Design System",
      "Next.js & TypeScript Production Code",
      "Mobile-First Responsive Architecture",
      "Technical SEO, Sitemap & Schema Markup",
    ],
    techStack: ["React.js", "Next.js", "TypeScript", "Three.js", "Tailwind CSS"],
    timeline: "3–8 Weeks",
    startingPrice: "Custom Scope",
    sortOrder: 1,
    isFeatured: true,
  },
  {
    id: "srv-app",
    slug: "app-development",
    number: "02",
    title: "App Development",
    headline: "Seamless Mobile Experiences for Android & iOS.",
    shortDesc:
      "Android, iOS, Flutter, React Native, and custom mobile applications engineered for smooth everyday performance.",
    fullDesc:
      "From customer-facing booking and commerce apps to enterprise field-operations tools, we craft responsive Android and iOS mobile applications using Flutter and React Native—backed by real-time APIs, secure authentication, and store release support.",
    ctaLabel: "Explore App Development",
    iconName: "Smartphone",
    colorTheme: "grey",
    features: [
      "Native-Grade Android & iOS Apps",
      "Flutter & React Native Development",
      "Custom Mobile Business Applications",
      "Real-Time APIs, Push & Cloud Sync",
    ],
    deliverables: [
      "Interactive Mobile UI/UX Prototypes",
      "Android (.aab) & iOS (.ipa) Production Builds",
      "Backend API & Database Integration",
      "App Store Submission & Ongoing Support",
    ],
    techStack: ["Flutter", "React Native", "Firebase", "Node.js", "PostgreSQL"],
    timeline: "6–14 Weeks",
    startingPrice: "Custom Scope",
    sortOrder: 2,
    isFeatured: true,
  },
  {
    id: "srv-ecommerce",
    slug: "ecommerce-development",
    number: "03",
    title: "E-Commerce Development",
    headline: "Digital Storefronts Built to Convert & Scale.",
    shortDesc:
      "Online stores, intelligent shopping carts, payment gateways, inventory management, and real-time order tracking.",
    fullDesc:
      "We build fast, conversion-focused online stores for D2C brands and retail enterprises—featuring custom product catalogs, frictionless shopping carts, secure payment gateway integrations, automated inventory management, and real-time customer order tracking.",
    ctaLabel: "Explore E-Commerce",
    iconName: "ShoppingBag",
    colorTheme: "white",
    features: [
      "Custom Online Stores & Shopify Builds",
      "Smart Carts & Frictionless Checkout",
      "Payment Gateways & Tax Automation",
      "Inventory Management & Order Tracking",
    ],
    deliverables: [
      "Conversion-Driven Storefront UI/UX",
      "Catalog, Cart & Payment Integration",
      "Admin Order & Inventory Dashboard",
      "Product Schema & Mobile Optimization",
    ],
    techStack: ["Next.js", "Shopify", "WordPress", "Node.js", "PostgreSQL"],
    timeline: "4–10 Weeks",
    startingPrice: "Custom Scope",
    sortOrder: 3,
    isFeatured: true,
  },
  {
    id: "srv-seo",
    slug: "seo-services",
    number: "04",
    title: "Search Engine Optimization (SEO)",
    headline: "Technical Precision for Lasting Search Visibility.",
    shortDesc:
      "Technical SEO, on-page SEO, local SEO, keyword research, structured schema, and search analytics.",
    fullDesc:
      "Our SEO engineering pairs Core Web Vitals speed optimization, semantic HTML hierarchy, structured JSON-LD data, and local Google Business Profile visibility with deep keyword research and ethical on-page content architecture.",
    ctaLabel: "Explore SEO Services",
    iconName: "Search",
    colorTheme: "black",
    features: [
      "Technical SEO & Core Web Vitals",
      "On-Page SEO & Semantic Architecture",
      "Local SEO & Google Business Optimization",
      "Keyword Research & Competitor Audits",
    ],
    deliverables: [
      "Comprehensive Technical Site Audit",
      "Keyword Mapping & Content Blueprint",
      "XML Sitemap, Robots & JSON-LD Schema",
      "Search Console & Analytics Setup",
    ],
    techStack: ["Next.js", "Google Analytics", "Structured Data", "Core Web Vitals"],
    timeline: "Ongoing Monthly",
    startingPrice: "Custom Scope",
    sortOrder: 4,
    isFeatured: true,
  },
  {
    id: "srv-marketing",
    slug: "digital-marketing",
    number: "05",
    title: "Digital Marketing",
    headline: "Data-Led Campaigns That Turn Attention Into Pipeline.",
    shortDesc:
      "Meta Ads, Google Ads, social media marketing, lead generation funnels, and strategic content marketing.",
    fullDesc:
      "Connect your brand with high-intent buyers through structured Meta Ads, Google Ads, social media campaigns, conversion-oriented landing experiences, lead generation funnels, and measurable content marketing.",
    ctaLabel: "Explore Digital Marketing",
    iconName: "TrendingUp",
    colorTheme: "orange",
    features: [
      "Meta Ads & Google Ads Campaigns",
      "Social Media Marketing & Brand Growth",
      "Qualified Lead Generation Funnels",
      "Content Marketing & Ad Analytics",
    ],
    deliverables: [
      "Channel Strategy & Audience Targeting",
      "Ad Creatives & Dedicated Landing Pages",
      "Pixel, Tag & Conversion Event Tracking",
      "Transparent Campaign Reporting",
    ],
    techStack: ["Google Analytics", "Meta Ads", "Google Ads", "Next.js"],
    timeline: "Ongoing Monthly",
    startingPrice: "Custom Scope",
    sortOrder: 5,
    isFeatured: true,
  },
];

export const SEED_PROJECTS: ProjectItem[] = [
  {
    id: "proj-corporate-web",
    slug: "corporate-website-development-demo",
    title: "Corporate Website Development",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "Web Development",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration flagship enterprise website combining dark editorial typography, interactive 3D hardware showcases, and sub-second page transitions.",
    challenge:
      "Illustrate how modern technology and corporate enterprises can elevate digital trust beyond static template brochures.",
    solution:
      "Engineered a responsive Next.js & Three.js web platform with modular CMS sections, semantic HTML, and crisp brand storytelling.",
    outcome:
      "Demonstration showcase highlighting WEBTEAMSERVICES standards in custom Web Development, UI/UX systems, and Core Web Vitals.",
    metrics: [
      { label: "Status", value: "Demo" },
      { label: "Discipline", value: "Web Dev" },
      { label: "Architecture", value: "Next.js + 3D" },
    ],
    imageUrl: "/images/project-corporate-web.svg",
    hoverVideoUrl: "",
    galleryImages: [
      "/images/project-corporate-web.svg",
      "/images/project-dashboard.svg",
    ],
    beforeImageUrl: "/images/project-corporate-web.svg",
    afterImageUrl: "/images/project-dashboard.svg",
    beforeLabel: "Wireframe Grid",
    afterLabel: "Production UI",
    liveUrl: "",
    tags: ["Next.js", "TypeScript", "Three.js", "CMS"],
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: "proj-ecommerce-platform",
    slug: "ecommerce-shopping-platform-demo",
    title: "E-Commerce Shopping Platform",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "E-Commerce",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration multi-category D2C storefront featuring live inventory filtering, frictionless cart drawers, payment gateway flows, and order tracking.",
    challenge:
      "Demonstrate a unified commerce experience that feels effortless on mobile while handling rich product catalogs and checkout logic.",
    solution:
      "Designed a modular storefront powered by Next.js, TypeScript, and PostgreSQL with instant cart updates and structured product schema.",
    outcome:
      "Demonstration project illustrating custom E-Commerce engineering, payment integration, and inventory management.",
    metrics: [
      { label: "Status", value: "Demo" },
      { label: "Discipline", value: "E-Commerce" },
      { label: "Features", value: "Cart & Tracking" },
    ],
    imageUrl: "/images/project-ecommerce-store.svg",
    hoverVideoUrl: "",
    galleryImages: [
      "/images/project-ecommerce-store.svg",
      "/images/project-corporate-web.svg",
    ],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "",
    tags: ["E-Commerce", "Next.js", "Payments", "Inventory"],
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: "proj-mobile-app-uiux",
    slug: "mobile-application-uiux-demo",
    title: "Mobile Application UI/UX",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "App Development",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration cross-platform Android & iOS application design system built with Flutter and React Native patterns for booking and customer engagement.",
    challenge:
      "Showcase how mobile-first interfaces reduce friction in service booking, real-time notifications, and account workflows.",
    solution:
      "Created an adaptive mobile component library with dark/light modes, gesture navigation, and cloud-synced API state.",
    outcome:
      "Demonstration concept illustrating our Android, iOS, Flutter, and React Native engineering workflow.",
    metrics: [
      { label: "Status", value: "Demo" },
      { label: "Platforms", value: "Android & iOS" },
      { label: "Framework", value: "Flutter / RN" },
    ],
    imageUrl: "/images/project-mobile-app.svg",
    hoverVideoUrl: "",
    galleryImages: [
      "/images/project-mobile-app.svg",
      "/images/project-dashboard.svg",
    ],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "",
    tags: ["Flutter", "React Native", "iOS", "Android"],
    isFeatured: true,
    sortOrder: 3,
  },
  {
    id: "proj-business-dashboard",
    slug: "business-management-dashboard-demo",
    title: "Business Management Dashboard",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "Software",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration custom SaaS & CRM control center unifying team workflows, client pipelines, invoicing statuses, and role-based permissions.",
    challenge:
      "Illustrate how growing organizations replace fragmented spreadsheets with one cohesive internal software platform.",
    solution:
      "Architected a full-stack dashboard using React, Node.js, Python services, and PostgreSQL with real-time reporting panels.",
    outcome:
      "Demonstration project showcasing bespoke Software Development, API orchestration, and database architecture.",
    metrics: [
      { label: "Status", value: "Demo" },
      { label: "Discipline", value: "Software / CRM" },
      { label: "Stack", value: "Node · Python" },
    ],
    imageUrl: "/images/project-dashboard.svg",
    hoverVideoUrl: "",
    galleryImages: [
      "/images/project-dashboard.svg",
      "/images/project-corporate-web.svg",
    ],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "",
    tags: ["React", "Node.js", "PostgreSQL", "CRM"],
    isFeatured: true,
    sortOrder: 4,
  },
  {
    id: "proj-digital-marketing",
    slug: "digital-marketing-campaign-demo",
    title: "Digital Marketing Campaign",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "Digital Marketing",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration multi-channel Meta Ads & Google Ads acquisition system pairing visual ad creatives with conversion-focused landing pages.",
    challenge:
      "Demonstrate how unified campaign creative, pixel tracking, and lead qualification connect ad spend directly to pipeline.",
    solution:
      "Built campaign architecture blueprints, high-speed landing pages, and automated CRM/WhatsApp lead routing.",
    outcome:
      "Demonstration concept illustrating structured Digital Marketing and performance creative systems.",
    metrics: [
      { label: "Status", value: "Demo" },
      { label: "Channels", value: "Meta & Google" },
      { label: "Focus", value: "Lead Gen" },
    ],
    imageUrl: "/images/project-marketing.svg",
    hoverVideoUrl: "",
    galleryImages: [
      "/images/project-marketing.svg",
      "/images/project-seo-analytics.svg",
    ],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "",
    tags: ["Meta Ads", "Google Ads", "Funnels", "Analytics"],
    isFeatured: true,
    sortOrder: 5,
  },
  {
    id: "proj-seo-analytics",
    slug: "seo-analytics-platform-demo",
    title: "SEO Analytics Platform",
    client: "Demonstration Concept — WEBTEAMSERVICES",
    category: "SEO",
    year: "2026",
    isDemonstration: true,
    shortDesc:
      "Demonstration technical SEO audit, keyword visibility tracker, local search monitor, and Core Web Vitals telemetry console.",
    challenge:
      "Showcase how structured JSON-LD data, clean crawl paths, and keyword clustering drive sustainable organic discoverability.",
    solution:
      "Designed an illustrative SEO intelligence interface tracking crawl health, local map visibility, and semantic topic coverage.",
    outcome:
      "Demonstration project illustrating Technical SEO, On-Page SEO, and Local SEO engineering practices.",
    metrics: [
      { label: "Status", value: "Demo" },
      { label: "Discipline", value: "SEO" },
      { label: "Focus", value: "Technical + Local" },
    ],
    imageUrl: "/images/project-seo-analytics.svg",
    hoverVideoUrl: "",
    galleryImages: [
      "/images/project-seo-analytics.svg",
      "/images/project-marketing.svg",
    ],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "",
    tags: ["Technical SEO", "Local SEO", "Keywords", "Schema"],
    isFeatured: true,
    sortOrder: 6,
  },
];

export const SEED_BLOG_POSTS: BlogPostItem[] = [
  {
    id: "post-3d-web-architecture",
    slug: "why-interactive-3d-web-experiences-elevate-brand-trust",
    title: "Why Interactive 3D Web Experiences Elevate Modern Brand Authority",
    category: "Web Development",
    excerpt:
      "How Next.js, React Three Fiber, and purposeful motion design help technology and enterprise brands stand apart without sacrificing Core Web Vitals.",
    content: `Modern buyers evaluate software and service companies within seconds of landing on their homepage. Static templates rarely communicate engineering depth.

At WEBTEAMSERVICES, we combine Next.js App Router server rendering with lightweight Three.js / React Three Fiber stages and GSAP ScrollTrigger choreography. By keeping 3D geometry procedural or compact and pausing offscreen render loops via IntersectionObserver, brands gain flagship visual presence while preserving fast mobile load times.

Key principles we apply on every project:
1. High-contrast typographic hierarchy using Space Grotesk and Inter.
2. Progressive enhancement with accessible reduced-motion fallbacks.
3. Semantic HTML and structured JSON-LD metadata beneath every visual layer.`,
    coverImage: "/images/project-corporate-web.svg",
    author: "WEBTEAMSERVICES Engineering",
    readTime: "4 min read",
    publishedAt: "2026-12-15T10:00:00.000Z",
    isPublished: true,
    tags: ["Next.js", "Three.js", "UI/UX", "Performance"],
  },
  {
    id: "post-flutter-vs-react-native",
    slug: "choosing-between-flutter-and-react-native-for-business-apps",
    title: "Choosing Between Flutter and React Native for Business Mobile Apps",
    category: "App Development",
    excerpt:
      "A practical engineering breakdown for founders and growing enterprises deciding how to ship reliable Android and iOS applications.",
    content: `Launching simultaneously on Android and iOS no longer requires maintaining two completely separate codebases. Both Flutter and React Native enable rapid cross-platform delivery, yet each excels in different scenarios.

When your team already operates a React and TypeScript web platform, React Native lets you share validation, API clients, and business logic seamlessly. When pixel-identical custom animations and rich multi-device UI consistency lead the requirements, Flutter's rendering engine shines.

WEBTEAMSERVICES evaluates your existing stack, backend integrations, offline needs, and long-term maintenance roadmap before recommending the ideal mobile architecture.`,
    coverImage: "/images/project-mobile-app.svg",
    author: "WEBTEAMSERVICES Mobile Team",
    readTime: "5 min read",
    publishedAt: "2026-12-08T10:00:00.000Z",
    isPublished: true,
    tags: ["Flutter", "React Native", "Android", "iOS"],
  },
  {
    id: "post-technical-seo-checklist",
    slug: "technical-seo-architecture-for-growing-indian-businesses",
    title: "Technical SEO Foundations Every Growing Business Website Needs",
    category: "SEO",
    excerpt:
      "From clean canonical URLs and XML sitemaps to Organization schema and local Google Business visibility in Andhra Pradesh.",
    content: `Great design only drives growth when search engines and users can discover it effortlessly. Technical SEO ensures every page is crawlable, fast, and contextually clear.

Essential foundations we build into every WEBTEAMSERVICES launch:
- Clean, descriptive URLs and automatic XML sitemaps.
- Server-rendered metadata, Open Graph tags, and canonical links.
- Organization, LocalBusiness, and Service JSON-LD structured data.
- Optimized AVIF/WebP imagery and zero layout shift across mobile viewports.`,
    coverImage: "/images/project-seo-analytics.svg",
    author: "WEBTEAMSERVICES Growth Desk",
    readTime: "4 min read",
    publishedAt: "2026-11-28T10:00:00.000Z",
    isPublished: true,
    tags: ["Technical SEO", "Local SEO", "Core Web Vitals"],
  },
  {
    id: "post-ecommerce-conversion-ux",
    slug: "designing-high-converting-ecommerce-checkout-flows",
    title: "Designing Frictionless E-Commerce Storefronts & Checkout Flows",
    category: "E-Commerce",
    excerpt:
      "How fast product discovery, transparent order tracking, and mobile-first checkout UX turn storefront visitors into repeat buyers.",
    content: `In modern e-commerce, every extra second of page load or unnecessary form field creates cart abandonment. High-performing online stores treat speed and clarity as core product features.

We design custom storefronts and Shopify/Next.js commerce platforms with instant category filtering, persistent cart drawers, trusted Indian & international payment gateways, real-time inventory synchronization, and post-purchase order tracking.`,
    coverImage: "/images/project-ecommerce-store.svg",
    author: "WEBTEAMSERVICES Commerce Lab",
    readTime: "5 min read",
    publishedAt: "2026-11-18T10:00:00.000Z",
    isPublished: true,
    tags: ["E-Commerce", "UX Design", "Payments"],
  },
];

export const SEED_AI_VIDEOS: AIVideoItem[] = [
  {
    id: "aiv-promo",
    title: "Brand Launch Film — Product Showcase",
    category: "Business Promotional Video",
    language: "English & Telugu",
    duration: "0:45",
    thumbnailUrl: "/images/project-corporate-web.svg",
    videoUrl: "",
    description:
      "Demonstration concept showcasing sleek product lighting, narration, and kinetic typography.",
    isDemonstration: true,
    isFeatured: true,
    sortOrder: 1,
  },
];

// No fabricated client reviews. Real testimonials can be published from the Admin Dashboard.
export const SEED_TESTIMONIALS: TestimonialItem[] = [];

export const SEED_TEAM: TeamMember[] = [
  {
    id: "pillar-web",
    name: "Web & 3D Engineering",
    role: "Frontend, WebGL & UI/UX",
    bio: "Crafting responsive Next.js platforms, interactive Three.js product stages, and editorial user interfaces.",
    imageUrl: "/images/project-corporate-web.svg",
    specialty: "Next.js · React · Three.js · GSAP",
    sortOrder: 1,
  },
  {
    id: "pillar-apps",
    name: "Mobile & Software Systems",
    role: "Android, iOS, E-Commerce & SaaS",
    bio: "Building dependable cross-platform apps, online stores, cloud backends, and relational databases.",
    imageUrl: "/images/project-mobile-app.svg",
    specialty: "Flutter · React Native · Node.js · PostgreSQL",
    sortOrder: 2,
  },
  {
    id: "pillar-growth",
    name: "SEO & Digital Marketing",
    role: "Search Visibility & Performance Ads",
    bio: "Combining technical SEO, keyword architecture, Meta Ads, Google Ads, and analytics reporting.",
    imageUrl: "/images/project-seo-analytics.svg",
    specialty: "Technical SEO · Meta Ads · Google Ads · GA4",
    sortOrder: 3,
  },
];

export const SEED_MEDIA: MediaAsset[] = [
  {
    id: "med-1",
    title: "Corporate Website Showcase",
    url: "/images/project-corporate-web.svg",
    type: "image",
    category: "Portfolio",
    altText: "WEBTEAMSERVICES Corporate Website Development Showcase",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-2",
    title: "E-Commerce Storefront Showcase",
    url: "/images/project-ecommerce-store.svg",
    type: "image",
    category: "Portfolio",
    altText: "WEBTEAMSERVICES E-Commerce Platform Showcase",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-3",
    title: "Mobile App UI/UX Showcase",
    url: "/images/project-mobile-app.svg",
    type: "image",
    category: "Portfolio",
    altText: "WEBTEAMSERVICES Mobile Application UI/UX Showcase",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-4",
    title: "Business Management Dashboard",
    url: "/images/project-dashboard.svg",
    type: "image",
    category: "Portfolio",
    altText: "WEBTEAMSERVICES Business Management Dashboard Showcase",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-5",
    title: "Digital Marketing Campaign",
    url: "/images/project-marketing.svg",
    type: "image",
    category: "Portfolio",
    altText: "WEBTEAMSERVICES Digital Marketing Campaign Showcase",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-6",
    title: "SEO Analytics Platform",
    url: "/images/project-seo-analytics.svg",
    type: "image",
    category: "Portfolio",
    altText: "WEBTEAMSERVICES SEO Analytics Platform Showcase",
    createdAt: new Date().toISOString(),
  },
];

export const SEED_PAGES: PageContent[] = [
  {
    slug: "home",
    title: "Home",
    eyebrow: "WEBTEAMSERVICES · IT & Software Development",
    headline: "Technology that drives growth.",
    subheadline:
      "We design and develop powerful websites, mobile applications, e-commerce platforms and digital marketing solutions that help businesses grow in a connected world.",
    content: {
      primaryTagline: "Building Digital Experiences That Drive Growth.",
      secondaryTagline: "Your Vision. Our Technology.",
    },
    seoTitle:
      "WEBTEAMSERVICES — Premium 3D IT, Software Development & Digital Solutions",
    seoDescription:
      "WEBTEAMSERVICES designs and develops powerful websites, mobile applications, e-commerce platforms, SEO systems, and digital marketing solutions in Ongole, Andhra Pradesh.",
    updatedAt: new Date().toISOString(),
  },
  {
    slug: "about",
    title: "About Us",
    eyebrow: "Your Digital Transformation Partner",
    headline: "Building Digital Experiences That Drive Growth.",
    subheadline:
      "Based in Ongole, Andhra Pradesh, WEBTEAMSERVICES unites software engineering, interactive 3D web design, mobile app development, and digital growth strategy.",
    content: {
      mission:
        "Deliver reliable, visually distinctive software, websites, mobile applications, and growth systems that empower modern businesses.",
      vision:
        "To become a globally respected digital engineering partner built on craftsmanship, transparency, and measurable business impact.",
    },
    seoTitle: "About WEBTEAMSERVICES — Your Digital Transformation Partner",
    seoDescription:
      "Learn about WEBTEAMSERVICES in Housing Board Colony, 4th Line, Ongole — our mission, vision, values, and customer-focused software development approach.",
    updatedAt: new Date().toISOString(),
  },
  {
    slug: "technologies",
    title: "Technologies",
    eyebrow: "Modern Engineering Stack",
    headline: "Built With Proven Modern Technology.",
    subheadline:
      "We engineer with battle-tested frontend, mobile, backend, database, CMS, and analytics technologies.",
    content: {},
    seoTitle: "Technologies We Use — WEBTEAMSERVICES",
    seoDescription:
      "React.js, Next.js, TypeScript, Node.js, Python, Flutter, React Native, MySQL, PostgreSQL, MongoDB, Firebase, WordPress, Shopify, and Google Analytics.",
    updatedAt: new Date().toISOString(),
  },
  {
    slug: "blog",
    title: "Blog",
    eyebrow: "Insights & Engineering Notes",
    headline: "Perspectives on Software, Design & Digital Growth.",
    subheadline:
      "Practical guides on web architecture, mobile apps, e-commerce conversion, technical SEO, and digital marketing.",
    content: {},
    seoTitle: "Blog — Engineering & Digital Growth Insights | WEBTEAMSERVICES",
    seoDescription:
      "Read technical insights and strategy guides from WEBTEAMSERVICES on web development, mobile apps, e-commerce, SEO, and digital marketing.",
    updatedAt: new Date().toISOString(),
  },
  {
    slug: "contact",
    title: "Contact Us",
    eyebrow: "Start Your Project",
    headline: "Let's Build Something Extraordinary.",
    subheadline:
      "Share your project requirements with our team in Ongole or connect directly via WhatsApp, phone, or email.",
    content: {},
    seoTitle: "Contact WEBTEAMSERVICES — Ongole, Andhra Pradesh",
    seoDescription:
      "Contact WEBTEAMSERVICES at Housing Board Colony, 4th Line, Ongole, Andhra Pradesh for web development, mobile apps, e-commerce, SEO, and digital marketing.",
    updatedAt: new Date().toISOString(),
  },
];
