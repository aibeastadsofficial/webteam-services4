import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  getServiceBySlug,
  getSiteSettings,
  listProjects,
  listServices,
} from "@/lib/db";
import { ServiceHero3D } from "@/components/sections/ServiceHero3D";
import type { ShowcaseVariant } from "@/components/three/ServiceShowcaseStage";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

const SLUG_TO_VARIANT: Record<string, ShowcaseVariant> = {
  "web-development": "web",
  "website-development": "web",
  "seo-services": "seo",
  "app-development": "app",
  "mobile-applications": "mobile",
  "ecommerce-development": "ecommerce",
  "ai-video-creation": "ai-video",
  "software-development": "software",
  "digital-marketing": "marketing",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: `${service.title} — WEBTEAMSERVICES`,
    description: service.shortDesc,
    alternates: { canonical: `${baseUrl}/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const settings = getSiteSettings();
  const allServices = listServices();
  const relatedProjects = listProjects().slice(0, 3);
  const variant = SLUG_TO_VARIANT[service.slug] || "web";

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.fullDesc,
    provider: {
      "@type": "Organization",
      name: settings.agencyName,
      address: `${settings.officeAddress}, ${settings.city}, ${settings.state}, ${settings.country}`,
    },
    areaServed: ["Ongole", "Andhra Pradesh", "India"],
    url: `${baseUrl}/services/${service.slug}`,
  };

  return (
    <div className="pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Black & Orange 3D Service Hero */}
      <section
        data-nav-theme="dark"
        className="bg-hero-cinema py-20 sm:py-28 text-white"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1A1] hover:text-[#FF7020]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Services</span>
          </Link>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
                {service.number} · {service.title}
              </span>

              <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.03]">
                {service.headline || service.title}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#A1A1A1]">
                {service.fullDesc}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#contact-section"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF5100] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF7020]"
                >
                  <span>{service.ctaLabel || "Start Your Project"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="text-xs font-medium text-[#A1A1A1]">
                  Typical Timeline: {service.timeline}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[2.25rem] border border-white/12 bg-[#111111] p-3 sm:p-5">
                <ServiceHero3D variant={variant} theme="dark" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities, Deliverables & Stack */}
      <section
        data-nav-theme="light"
        className="bg-white-editorial py-20 sm:py-28 text-[#080808]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-[#080808]/10 bg-white p-8 space-y-5 shadow-sm">
            <h2 className="font-display text-2xl font-medium">
              Core Capabilities
            </h2>
            <ul className="space-y-3.5">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-[#FF5100] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#080808]/10 bg-white p-8 space-y-5 shadow-sm">
            <h2 className="font-display text-2xl font-medium">
              Key Deliverables
            </h2>
            <ul className="space-y-3.5">
              {service.deliverables.map((d, i) => (
                <li
                  key={d}
                  className="flex items-baseline gap-3 border-b border-[#080808]/10 pb-2.5 text-sm font-medium"
                >
                  <span className="font-semibold text-[#FF5100]">0{i + 1}</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#080808] p-8 space-y-5 text-white">
            <h2 className="font-display text-2xl font-medium text-[#FF7020]">
              Supported Stack
            </h2>
            <p className="text-sm text-[#A1A1A1]">
              Technologies powering this WEBTEAMSERVICES solution:
            </p>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Demonstration Projects */}
      <section
        data-nav-theme="light"
        className="bg-[#F5F5F5] py-16 sm:py-24 text-[#080808]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl sm:text-4xl font-medium">
              Demonstration Case Studies
            </h2>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5100] hover:underline"
            >
              <span>View Portfolio</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedProjects.map((p) => (
              <Link
                key={p.id}
                href={`/portfolio/${p.slug}`}
                className="group rounded-3xl border border-[#080808]/10 bg-white overflow-hidden p-4 transition-all hover:-translate-y-1 hover:border-[#FF5100]/50"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#080808]">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="pt-4 space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[#FF5100]">
                    {p.category} · {p.isDemonstration ? "Demonstration" : p.year}
                  </span>
                  <h3 className="font-display text-xl font-medium text-[#080808]">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection settings={settings} services={allServices} />
    </div>
  );
}
