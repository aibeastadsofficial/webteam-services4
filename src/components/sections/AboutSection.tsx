"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const ServiceShowcaseStage = dynamic(
  () => import("@/components/three/ServiceShowcaseStage"),
  { ssr: false }
);

const ABOUT_PILLARS = [
  {
    title: "Our Mission",
    body: "Deliver high-craft websites, custom software, mobile applications, and digital marketing systems that generate measurable business momentum.",
  },
  {
    title: "Our Vision",
    body: "Be the trusted global digital transformation partner engineering tomorrow's web, mobile, and commerce platforms from Ongole, Andhra Pradesh.",
  },
  {
    title: "Our Values",
    body: "Transparent communication, clean maintainable architecture, performance discipline, and honest representation of every deliverable.",
  },
  {
    title: "Our Development Approach",
    body: "Strategy-first discovery, interactive prototyping, agile engineering sprints, rigorous QA, and scalable cloud deployment.",
  },
  {
    title: "Customer-Focused Solutions",
    body: "Every interface and backend module is tailored around your exact customers, operational workflows, and long-term growth goals.",
  },
];

export function AboutSection({
  team,
  compact = false,
}: {
  team: TeamMember[];
  compact?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.4);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => setScrollProgress(self.progress),
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="relative overflow-hidden bg-white-editorial py-24 sm:py-32 text-[#080808]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Company Info & 5 Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block rounded-full border border-[#080808]/10 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF5100] shadow-sm">
              About WEBTEAMSERVICES
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] leading-[1.03]">
              Your Digital Transformation{" "}
              <span className="text-gradient-dark-orange">Partner.</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#555555]">
              Headquartered at Housing Board Colony, 4th Line, Ongole, Andhra
              Pradesh, WEBTEAMSERVICES helps ambitious organizations modernize
              through custom software, high-converting websites, mobile
              applications, e-commerce platforms, and digital marketing.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {ABOUT_PILLARS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`rounded-2xl border border-[#080808]/8 bg-white p-4 shadow-sm transition-all hover:border-[#FF5100]/45 ${
                    idx === ABOUT_PILLARS.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF5100]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#444444]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            {compact ? (
              <div className="pt-2">
                <MagneticButton
                  href="/about"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#080808] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF5100]"
                >
                  <span>Explore About Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            ) : null}
          </div>

          {/* Right Column: Animated 3D Technology Sculpture */}
          <div className="lg:col-span-6">
            <div className="rounded-[2.25rem] border border-[#080808]/10 bg-[#080808] p-3 sm:p-6 shadow-[0_36px_90px_-28px_rgba(8,8,8,0.35)]">
              <ServiceShowcaseStage
                variant="about"
                scrollProgress={scrollProgress}
                theme="dark"
              />
            </div>
          </div>
        </div>

        {/* Engineering Pillars */}
        {team.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {team.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-3xl border border-[#080808]/10 bg-white p-6 space-y-3 shadow-sm transition-all hover:-translate-y-1 hover:border-[#FF5100]/45"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF5100]">
                  {pillar.role}
                </span>
                <h3 className="font-display text-2xl font-medium text-[#080808]">
                  {pillar.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#555555]">
                  {pillar.bio}
                </p>
                <div className="pt-2 text-xs font-medium text-[#888888]">
                  {pillar.specialty}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
