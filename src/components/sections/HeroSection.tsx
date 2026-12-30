"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import type { SiteSettings } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const HeroProductStage = dynamic(
  () => import("@/components/three/HeroProductStage"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[370px] sm:h-[460px] lg:h-[570px] w-full flex items-center justify-center">
        <div className="h-52 w-52 rounded-full bg-gradient-to-tr from-[#FF5100]/40 via-[#FF7020]/30 to-[#8C2400]/20 blur-2xl animate-pulse" />
      </div>
    ),
  }
);

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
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
      data-nav-theme="dark"
      className="bg-[#080808] p-2 sm:p-3.5 lg:p-4"
    >
      {/* Rounded outer corners matching the cinematic reference frame */}
      <div className="relative min-h-[calc(100vh-1rem)] sm:min-h-[calc(100vh-1.75rem)] overflow-hidden rounded-[26px] sm:rounded-[38px] border border-white/10 bg-[#080808] pt-24 pb-14 sm:pt-28 sm:pb-20 flex items-center">
        {/* Intense Bottom-Right Orange Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 -right-24 h-[560px] w-[560px] sm:h-[760px] sm:w-[760px] rounded-full blur-[120px] animate-orange-drift"
          style={{
            background:
              "radial-gradient(circle, rgba(255,81,0,0.85) 0%, rgba(255,112,32,0.48) 32%, rgba(140,36,0,0.32) 58%, transparent 78%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-[380px] w-[380px] rounded-full bg-[#FF5100]/8 blur-[120px]"
        />

        {/* Subtle Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Side Editorial Typography */}
            <div className="lg:col-span-6 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#FF5100]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/85">
                  {settings.agencyName} · IT &amp; Software Solutions
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl sm:text-6xl lg:text-[4.65rem] xl:text-[5.4rem] font-medium tracking-[-0.04em] leading-[0.98] text-white"
              >
                Technology that
                <span className="block text-gradient-silver">
                  drives growth.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14 }}
                className="max-w-xl text-base sm:text-lg font-normal leading-relaxed text-[#A1A1A1]"
              >
                We design and develop powerful websites, mobile applications,
                e-commerce platforms and digital marketing solutions that help
                businesses grow in a connected world.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <MagneticButton
                  href="#services-carousel"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#FF5100] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_-10px_rgba(255,81,0,0.65)] transition-colors hover:bg-[#FF7020]"
                >
                  <span>Explore Our Services</span>
                  <ArrowDownRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  href="#contact-section"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#FF5100] hover:bg-white/10"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4 text-[#FF7020]" />
                </MagneticButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.36 }}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs text-[#A1A1A1]"
              >
                <span className="font-medium text-white/90">
                  {settings.secondaryTagline}
                </span>
                <span className="text-[#FF5100]">•</span>
                <span>{settings.tagline}</span>
              </motion.div>
            </div>

            {/* Right Side 3D Tech Composition */}
            <div className="lg:col-span-6">
              <HeroProductStage
                screenKind="hero"
                scrollProgress={scrollProgress}
                theme="dark"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
