import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSiteSettings, listServices } from "@/lib/db";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: "Services — Web, App, E-Commerce, SEO & Digital Marketing",
    description:
      "Explore WEBTEAMSERVICES core capabilities: Web Development, App Development, E-Commerce Development, Search Engine Optimization (SEO), and Digital Marketing.",
    alternates: { canonical: `${baseUrl}/services` },
  };
}

export default function ServicesPage() {
  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="pt-20">
      <section
        data-nav-theme="dark"
        className="bg-hero-cinema py-20 sm:py-28 text-white"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-8">
          <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
            Core Capabilities
          </span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.035em] max-w-4xl">
            Five Core Disciplines.{" "}
            <span className="text-gradient-orange">
              Built for Digital Growth.
            </span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            {settings.tagline} Explore every dedicated service experience below
            or interact with our 3D carousel.
          </p>

          <div className="grid grid-cols-1 gap-5 pt-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.id}
                href={`/services/${s.slug}`}
                className="group rounded-3xl border border-white/12 bg-[#111111] p-7 flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF5100]/60"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5100]">
                      {s.number}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#A1A1A1] group-hover:text-[#FF7020]" />
                  </div>
                  <h2 className="font-display text-2xl font-medium text-white">
                    {s.title}
                  </h2>
                  <p className="text-sm text-[#A1A1A1] leading-relaxed">
                    {s.shortDesc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {s.techStack.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServicesCarouselSection services={services} />
      <ContactSection settings={settings} services={services} />
    </div>
  );
}
