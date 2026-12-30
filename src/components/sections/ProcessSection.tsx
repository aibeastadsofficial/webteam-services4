"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Discovery & Consultation",
    desc: "Understand your business objectives, users, technical requirements, and measurable digital growth targets.",
  },
  {
    step: "02",
    title: "Planning & Strategy",
    desc: "Information architecture, sitemap planning, stack selection, SEO structure, and milestone roadmapping.",
  },
  {
    step: "03",
    title: "UI/UX Design",
    desc: "Minimalist interfaces, 3D visual direction, interactive prototypes, and responsive mobile-first layouts.",
  },
  {
    step: "04",
    title: "Software Development",
    desc: "Clean production engineering across Next.js, React, Flutter, Python, Node.js, and cloud databases.",
  },
  {
    step: "05",
    title: "Testing & Optimization",
    desc: "Cross-device responsiveness, Core Web Vitals tuning, security hardening, and reduced-motion accessibility.",
  },
  {
    step: "06",
    title: "Deployment & Support",
    desc: "Zero-downtime launch, analytics instrumentation, documentation, and dedicated ongoing engineering support.",
  },
];

export function ProcessSection({ compact = false }: { compact?: boolean }) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 30%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={containerRef}
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#080808] py-24 sm:py-32 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-[-8%] h-[420px] w-[420px] rounded-full bg-[#FF5100]/16 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-2xl space-y-4">
          <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF7020]">
            Development Process
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] leading-[1.03]">
            Six Steps From{" "}
            <span className="text-gradient-orange">Concept to Launch.</span>
          </h2>
          {!compact ? (
            <p className="text-base sm:text-lg text-[#A1A1A1]">
              Every digital product follows a transparent, milestone-driven
              engineering workflow.
            </p>
          ) : null}
        </div>

        {/* Animated Orange Timeline */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-0 right-0 top-10 h-[2px] bg-white/10"
          >
            <motion.div
              style={{ scaleX: lineScale, transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#8C2400] via-[#FF5100] to-[#FF7020]"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {PROCESS_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative flex flex-col gap-4"
              >
                {/* Glowing Circular Indicator */}
                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-[#121212]">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full font-display text-sm font-bold text-white"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, #FF7020 0%, #FF5100 65%, #8C2400 100%)",
                      boxShadow: "0 0 28px rgba(255, 81, 0, 0.55)",
                    }}
                  >
                    {stage.step}
                  </div>
                </div>

                <div className="flex-1 rounded-3xl border border-white/10 bg-[#111111] p-5 space-y-2 transition-colors hover:border-[#FF5100]/45">
                  <h3 className="font-display text-lg font-medium text-white leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#A1A1A1]">
                    {stage.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
