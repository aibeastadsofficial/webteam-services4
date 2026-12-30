import type { Metadata } from "next";
import { getSiteSettings, listServices } from "@/lib/db";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Development Process",
    description:
      "Explore the WEBTEAMSERVICES six-stage software and digital development process from discovery and consultation to deployment and support.",
  };
}

export default function ProcessPage() {
  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="pt-20">
      <section
        data-nav-theme="dark"
        className="bg-hero-cinema py-20 sm:py-24 text-white"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-5">
          <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
            Delivery Architecture
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.035em] max-w-4xl">
            Six Structured Stages.{" "}
            <span className="text-gradient-orange">Zero Guesswork.</span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            Every website, mobile app, e-commerce build, and marketing platform
            follows a transparent engineering rhythm from discovery through
            post-launch support.
          </p>
        </div>
      </section>

      <ProcessSection />
      <ContactSection settings={settings} services={services} />
    </div>
  );
}
