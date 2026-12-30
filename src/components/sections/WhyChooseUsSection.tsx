"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Headphones,
  MonitorSmartphone,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";

const BENTO_CARDS = [
  {
    title: "Modern Technology",
    desc: "Built on Next.js, React, TypeScript, Flutter, Python, and Three.js for enduring speed and reliability.",
    icon: Cpu,
    span: "md:col-span-2",
  },
  {
    title: "Custom Development",
    desc: "Zero cookie-cutter templates—every layout, workflow, and API is architected specifically for your business.",
    icon: Code2,
    span: "md:col-span-1",
  },
  {
    title: "Responsive Design",
    desc: "Fluid mobile-first interfaces tested across Android, iOS, tablets, laptops, and widescreen displays.",
    icon: MonitorSmartphone,
    span: "md:col-span-1",
  },
  {
    title: "SEO-Friendly Solutions",
    desc: "Semantic HTML, Core Web Vitals tuning, XML sitemaps, and structured JSON-LD schema baked into every launch.",
    icon: SearchCheck,
    span: "md:col-span-2",
  },
  {
    title: "Secure and Scalable Systems",
    desc: "Server-side validation, rate limiting, encrypted sessions, and database architectures ready to scale.",
    icon: ShieldCheck,
    span: "md:col-span-1",
  },
  {
    title: "Dedicated Support",
    desc: "Direct engineering guidance, post-launch updates, monitoring, and fast WhatsApp & email responsiveness.",
    icon: Headphones,
    span: "md:col-span-2",
  },
];

export function WhyChooseUsSection() {
  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#080808] py-24 sm:py-32 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[520px] rounded-full bg-[#FF5100]/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF7020]">
            Why Choose Us
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] leading-[1.03]">
            Engineered With Precision.{" "}
            <span className="text-gradient-orange">Built Around You.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {BENTO_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111111] p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5100]/65 hover:shadow-[0_24px_70px_-24px_rgba(255,81,0,0.45)] ${card.span}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-[#FF5100]/0 blur-2xl transition-all duration-500 group-hover:bg-[#FF5100]/25"
                />

                <div className="relative z-10 flex flex-col justify-between h-full gap-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF5100]/35 bg-[#FF5100]/12 text-[#FF7020] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#FF5100] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-medium text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A1A1A1]">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
