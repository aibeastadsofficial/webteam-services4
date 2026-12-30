"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const ParticleNetworkCanvas = dynamic(
  () => import("@/components/three/ParticleNetworkCanvas"),
  { ssr: false }
);

export function ParticleFutureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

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
      data-nav-theme="dark"
      className="relative min-h-[88vh] overflow-hidden bg-[#080808] py-28 sm:py-36 text-white flex items-center"
    >
      {/* Interactive Three.js Orange Particle Network */}
      <ParticleNetworkCanvas scrollProgress={scrollProgress} />

      {/* Central Warm Radial Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#FF5100]/16 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-8 text-center space-y-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF7020] backdrop-blur-md">
          Interactive Particle Network
        </span>

        <SplitTextReveal
          text="Beyond the Ordinary. Into the Digital Future."
          className="font-display text-4xl sm:text-6xl lg:text-[4.6rem] font-medium tracking-[-0.04em] leading-[1.02] text-white"
        />

        <p className="mx-auto max-w-2xl text-base sm:text-xl leading-relaxed text-[#A1A1A1]">
          At WEBTEAMSERVICES, we combine creativity, technology and strategy to
          transform business ideas into powerful digital experiences.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <MagneticButton
            href="#portfolio-showcase"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF5100] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_-10px_rgba(255,81,0,0.65)] transition hover:bg-[#FF7020]"
          >
            <span>Explore Our Work</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-[#FF5100] hover:bg-white/10"
          >
            <span>About WEBTEAMSERVICES</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
