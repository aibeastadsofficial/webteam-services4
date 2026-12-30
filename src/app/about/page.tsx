import type { Metadata } from "next";
import {
  getPageContent,
  getSiteSettings,
  listServices,
  listStats,
  listTeam,
} from "@/lib/db";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPageContent("about");
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: page?.seoTitle || "About WEBTEAMSERVICES — Ongole, Andhra Pradesh",
    description:
      page?.seoDescription ||
      "Learn about WEBTEAMSERVICES in Ongole, Andhra Pradesh — building websites, mobile apps, e-commerce, SEO, and digital marketing.",
    alternates: { canonical: `${baseUrl}/about` },
  };
}

export default function AboutPage() {
  const settings = getSiteSettings();
  const stats = listStats();
  const team = listTeam();
  const services = listServices();
  const page = getPageContent("about");

  return (
    <div className="pt-20">
      <section
        data-nav-theme="dark"
        className="bg-hero-cinema py-20 sm:py-28 text-white"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-6">
          <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
            {page?.eyebrow || "Your Digital Transformation Partner"}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.035em] max-w-4xl">
            {page?.headline || "Building Digital Experiences That Drive Growth."}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#A1A1A1]">
            {page?.subheadline ||
              "Based at Housing Board Colony, 4th Line, Ongole, Andhra Pradesh, WEBTEAMSERVICES blends software engineering, interactive 3D web design, and digital growth strategy."}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.id}
                className="rounded-3xl border border-white/12 bg-[#111111] p-5 space-y-1"
              >
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#FF5100]">
                  {s.prefix}
                  {s.value}
                  {s.suffix}
                </div>
                <div className="text-xs font-semibold text-white">
                  {s.label}
                </div>
                <p className="text-[11px] text-[#A1A1A1]">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AboutSection team={team} />
      <WhyChooseUsSection />
      <ProcessSection />
      <ContactSection settings={settings} services={services} />
    </div>
  );
}
