import type { Metadata } from "next";
import { getPageContent, getSiteSettings, listServices } from "@/lib/db";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPageContent("technologies");
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: page?.seoTitle || "Technologies We Use — WEBTEAMSERVICES",
    description:
      page?.seoDescription ||
      "React.js, Next.js, TypeScript, Node.js, Python, Flutter, React Native, MySQL, PostgreSQL, MongoDB, Firebase, WordPress, Shopify, and Google Analytics.",
    alternates: { canonical: `${baseUrl}/technologies` },
  };
}

const TECH_GROUPS = [
  {
    group: "Frontend & Interactive 3D",
    items: ["React.js", "Next.js", "TypeScript", "Three.js", "Tailwind CSS"],
    desc: "Fast, accessible, SEO-ready web interfaces paired with GPU-accelerated 3D visuals.",
  },
  {
    group: "Mobile & Cross-Platform",
    items: ["Flutter", "React Native", "Android", "iOS"],
    desc: "Smooth Android and iOS experiences built from unified, maintainable codebases.",
  },
  {
    group: "Backend, CMS & E-Commerce",
    items: ["Node.js", "Python", "WordPress", "Shopify"],
    desc: "Scalable APIs, headless content platforms, and high-converting commerce storefronts.",
  },
  {
    group: "Databases, Cloud & Analytics",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Google Analytics"],
    desc: "Structured relational and NoSQL storage, real-time sync, and measurable growth telemetry.",
  },
];

export default function TechnologiesPage() {
  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="pt-20">
      <section
        data-nav-theme="dark"
        className="bg-hero-cinema py-20 sm:py-24 text-white"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-4">
          <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
            Technology Ecosystem
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.035em] max-w-4xl">
            Modern Stack.{" "}
            <span className="text-gradient-orange">Built to Scale.</span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            Every website, mobile app, e-commerce storefront, and backend API is
            engineered using proven, actively supported technologies.
          </p>
        </div>
      </section>

      <TechnologiesSection compact={false} />

      <section
        data-nav-theme="dark"
        className="bg-[#080808] py-20 sm:py-28 text-white"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
              Architecture Breakdown
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-medium">
              Every Layer Engineered for Longevity.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TECH_GROUPS.map((g) => (
              <div
                key={g.group}
                className="rounded-3xl border border-white/10 bg-[#111111] p-7 space-y-4"
              >
                <h3 className="font-display text-2xl font-medium text-white">
                  {g.group}
                </h3>
                <p className="text-sm text-[#A1A1A1] leading-relaxed">
                  {g.desc}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#FF5100]/35 bg-[#FF5100]/12 px-3.5 py-1.5 text-xs font-medium text-[#FF7020]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection settings={settings} services={services} />
    </div>
  );
}
