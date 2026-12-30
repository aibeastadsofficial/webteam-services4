import type { Metadata } from "next";
import { getSiteSettings, listProjects, listServices } from "@/lib/db";
import { PortfolioGridClient } from "@/components/sections/PortfolioGridClient";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: "Portfolio — Demonstration Projects & Case Studies",
    description:
      "Explore WEBTEAMSERVICES demonstration projects across Corporate Web Development, E-Commerce Platforms, Mobile App UI/UX, Business Dashboards, Digital Marketing, and SEO Analytics.",
    alternates: { canonical: `${baseUrl}/portfolio` },
  };
}

export default function PortfolioPage() {
  const settings = getSiteSettings();
  const projects = listProjects();
  const services = listServices();

  return (
    <div className="pt-20">
      <section
        data-nav-theme="dark"
        className="bg-hero-cinema py-20 sm:py-24 text-white"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-4">
          <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
            Portfolio Showcase
          </span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.035em] max-w-4xl">
            Ideas Transformed{" "}
            <span className="text-gradient-orange">Into Reality.</span>
          </h1>
          <p className="max-w-3xl text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            The concepts below are clearly labeled demonstration projects
            illustrating our engineering, UI/UX, mobile, e-commerce, SEO, and
            digital marketing standards until actual client case studies are
            published.
          </p>
        </div>
      </section>

      <section
        data-nav-theme="light"
        className="bg-white-editorial py-16 sm:py-24 text-[#080808]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <PortfolioGridClient projects={projects} />
        </div>
      </section>

      <ContactSection settings={settings} services={services} />
    </div>
  );
}
