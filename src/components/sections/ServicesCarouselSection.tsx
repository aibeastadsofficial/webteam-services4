"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Search,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import type { ServiceItem } from "@/types/agency";

gsap.registerPlugin(ScrollTrigger);

interface CarouselCardMeta {
  slug: string;
  number: string;
  title: string;
  desc: string;
  bullets: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const CAROUSEL_CARDS: CarouselCardMeta[] = [
  {
    slug: "web-development",
    number: "01",
    title: "Web Development",
    desc: "Custom websites, corporate business sites, conversion landing pages, web applications, and headless CMS development.",
    bullets: ["Custom Websites", "Business & Landing Pages", "Web Apps & CMS"],
    icon: Globe,
  },
  {
    slug: "app-development",
    number: "02",
    title: "App Development",
    desc: "Seamless native-grade Android, iOS, Flutter, React Native, and custom mobile applications engineered for scale.",
    bullets: ["Android & iOS", "Flutter & React Native", "Custom Mobile Apps"],
    icon: Smartphone,
  },
  {
    slug: "ecommerce-development",
    number: "03",
    title: "E-Commerce",
    desc: "High-converting online stores, frictionless shopping carts, payment gateways, inventory management, and order tracking.",
    bullets: ["Online Stores & Carts", "Payment Gateways", "Inventory & Tracking"],
    icon: ShoppingBag,
  },
  {
    slug: "seo-services",
    number: "04",
    title: "SEO",
    desc: "Technical SEO, on-page SEO, local SEO, keyword research, structured schema, and search ranking analytics.",
    bullets: ["Technical & On-Page SEO", "Local Search & Maps", "Keyword Research"],
    icon: Search,
  },
  {
    slug: "digital-marketing",
    number: "05",
    title: "Digital Marketing",
    desc: "Targeted Meta Ads, Google Ads, social media marketing, lead generation funnels, and high-impact content marketing.",
    bullets: ["Meta & Google Ads", "Social Media Marketing", "Lead Generation"],
    icon: TrendingUp,
  },
];

function CardVisualMockup({
  slug,
  active,
}: {
  slug: string;
  active: boolean;
}) {
  if (slug === "web-development") {
    return (
      <div className="relative h-48 w-full rounded-2xl bg-[#080808] p-4 overflow-hidden border border-black/10">
        <div className="absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-[#FF5100]/45 blur-2xl" />
        {/* Floating Laptop Mockup */}
        <div
          className={`mx-auto mt-1 w-[86%] rounded-xl border border-white/15 bg-[#151515] p-3 shadow-2xl transition-transform duration-500 ${
            active ? "-translate-y-1 scale-105" : ""
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5100]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7020]" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
            </div>
            <span className="text-[9px] font-mono text-[#A1A1A1]">
              custom-web.app
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-12 gap-2">
            <div className="col-span-7 space-y-1.5">
              <div className="h-2 w-14 rounded bg-[#FF5100]" />
              <div className="h-3 w-28 rounded bg-white/90" />
              <div className="h-2 w-24 rounded bg-white/25" />
              <div className="mt-2 h-5 w-16 rounded-full bg-[#FF5100]" />
            </div>
            <div className="col-span-5 rounded-lg bg-gradient-to-br from-[#FF5100]/30 to-white/5 border border-white/10 h-16" />
          </div>
        </div>
        <div className="mx-auto h-1.5 w-[94%] rounded-b-lg bg-gradient-to-r from-[#2A2A2A] via-[#555] to-[#2A2A2A]" />
      </div>
    );
  }

  if (slug === "app-development") {
    return (
      <div className="relative h-48 w-full rounded-2xl bg-[#080808] p-4 overflow-hidden flex items-center justify-center gap-3">
        <div className="absolute -bottom-10 right-2 h-28 w-28 rounded-full bg-[#FF5100]/40 blur-2xl" />
        {/* Floating Smartphone Mockup */}
        <div
          className={`w-24 rounded-2xl border-2 border-[#FF5100]/60 bg-[#121212] p-2.5 shadow-2xl transition-transform duration-500 ${
            active ? "-rotate-3 scale-105" : ""
          }`}
        >
          <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/20" />
          <div className="rounded-lg bg-[#FF5100] p-2 text-[9px] font-bold text-white">
            Flutter App
          </div>
          <div className="mt-1.5 space-y-1">
            <div className="h-5 rounded bg-white/10" />
            <div className="h-5 rounded bg-white/10" />
          </div>
        </div>
        <div
          className={`w-24 rounded-2xl border border-white/15 bg-[#191919] p-2.5 shadow-xl transition-transform duration-500 ${
            active ? "rotate-3 translate-y-1" : "translate-y-2"
          }`}
        >
          <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/20" />
          <div className="h-10 rounded-lg border border-[#FF7020]/40 bg-[#FF5100]/15 flex items-center justify-center text-[9px] font-semibold text-[#FF7020]">
            iOS · Android
          </div>
          <div className="mt-1.5 h-6 rounded bg-white/10" />
        </div>
      </div>
    );
  }

  if (slug === "ecommerce-development") {
    return (
      <div className="relative h-48 w-full rounded-2xl bg-[#080808] p-4 overflow-hidden flex flex-col justify-between">
        <div className="absolute top-0 right-0 h-28 w-28 rounded-full bg-[#FF5100]/35 blur-2xl" />
        <div className="flex items-center justify-between text-[10px] text-[#A1A1A1]">
          <span className="font-semibold text-white">STOREFRONT</span>
          <span className="rounded-full bg-[#FF5100] px-2 py-0.5 text-[9px] font-bold text-white">
            CART · 3
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div
            className={`rounded-xl border border-white/15 bg-[#161616] p-2.5 transition-transform duration-500 ${
              active ? "-translate-y-1" : ""
            }`}
          >
            <div className="h-12 rounded-lg bg-gradient-to-tr from-[#FF5100]/35 to-white/10" />
            <div className="mt-2 h-2 w-14 rounded bg-white/80" />
            <div className="mt-1 h-2 w-9 rounded bg-[#FF7020]" />
          </div>
          <div
            className={`rounded-xl border border-[#FF5100]/45 bg-[#1B1B1B] p-2.5 transition-transform duration-500 ${
              active ? "translate-y-1" : ""
            }`}
          >
            <div className="h-12 rounded-lg bg-[#FF5100]/20 flex items-center justify-center text-[9px] font-bold text-[#FF7020]">
              ORDER PAID
            </div>
            <div className="mt-2 h-2 w-16 rounded bg-white/80" />
            <div className="mt-1 h-2 w-12 rounded bg-white/30" />
          </div>
        </div>
      </div>
    );
  }

  if (slug === "seo-services") {
    return (
      <div className="relative h-48 w-full rounded-2xl bg-[#080808] p-4 overflow-hidden flex flex-col justify-between">
        <div className="absolute -bottom-8 left-4 h-28 w-28 rounded-full bg-[#FF5100]/35 blur-2xl" />
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#161616] px-3 py-1.5 text-[10px] text-white/80">
          <Search className="h-3 w-3 text-[#FF5100]" />
          <span>technical seo · local rank</span>
        </div>
        <div className="flex items-end justify-between gap-2 h-24 px-2 pt-2">
          {[36, 52, 48, 70, 86, 100].map((pct, i) => (
            <div
              key={i}
              className="w-full rounded-t-md transition-all duration-500"
              style={{
                height: `${active ? pct : Math.max(28, pct - 14)}%`,
                background:
                  i >= 4
                    ? "linear-gradient(180deg, #FF7020 0%, #FF5100 100%)"
                    : "rgba(255,255,255,0.18)",
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // digital-marketing
  return (
    <div className="relative h-48 w-full rounded-2xl bg-[#080808] p-4 overflow-hidden flex flex-col justify-between">
      <div className="absolute -bottom-6 -right-6 h-28 w-28 rounded-full bg-[#FF5100]/45 blur-2xl" />
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#FF5100]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#FF7020]">
          META &amp; GOOGLE ADS
        </span>
        <span className="text-[10px] font-mono text-white/70">LIVE FUNNEL</span>
      </div>
      <svg viewBox="0 0 260 90" className="w-full h-24 overflow-visible">
        <path
          d="M 8 76 C 50 70, 75 45, 118 52 C 158 58, 195 22, 250 14"
          fill="none"
          stroke="#FF5100"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="118" cy="52" r="4.5" fill="#FFFFFF" />
        <circle cx="250" cy="14" r="5.5" fill="#FF7020" />
      </svg>
    </div>
  );
}

export function ServicesCarouselSection({
  services,
}: {
  services: ServiceItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [userLocked, setUserLocked] = useState(false);
  const dragStartX = useRef<number | null>(null);

  const mergedCards = CAROUSEL_CARDS.map((card) => {
    const match = services.find((s) => s.slug === card.slug);
    return {
      ...card,
      title: match?.title || card.title,
      desc: match?.shortDesc || card.desc,
      bullets:
        match?.features && match.features.length > 0
          ? match.features.slice(0, 3)
          : card.bullets,
      ctaLabel: match?.ctaLabel || `Explore ${card.title}`,
    };
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || userLocked) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 65%",
        end: "bottom 45%",
        scrub: true,
        onUpdate: (self) => {
          if (userLocked) return;
          const idx = Math.min(
            mergedCards.length - 1,
            Math.max(0, Math.floor(self.progress * mergedCards.length))
          );
          setActiveIndex(idx);
        },
      });
    }, el);

    return () => ctx.revert();
  }, [mergedCards.length, userLocked]);

  const selectCard = (index: number) => {
    setUserLocked(true);
    setActiveIndex(
      (index + mergedCards.length) % mergedCards.length
    );
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 42) {
      selectCard(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  return (
    <section
      id="services-carousel"
      ref={sectionRef}
      data-nav-theme="light"
      className="relative overflow-hidden bg-white-editorial py-24 sm:py-32 text-[#080808]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#080808]/10 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF5100] shadow-sm">
              Interactive 3D Services Carousel
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] leading-[1.03] text-[#080808]">
              Everything Your Business
              <span className="block text-gradient-dark-orange">
                Needs to Grow Digitally.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => selectCard(activeIndex - 1)}
              aria-label="Previous service card"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#080808]/15 bg-white text-[#080808] shadow-sm transition hover:border-[#FF5100] hover:bg-[#FF5100] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => selectCard(activeIndex + 1)}
              aria-label="Next service card"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#080808]/15 bg-white text-[#080808] shadow-sm transition hover:border-[#FF5100] hover:bg-[#FF5100] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3D Perspective Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative mx-auto h-[500px] sm:h-[520px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
          style={{ perspective: "1600px" }}
        >
          {mergedCards.map((card, idx) => {
            const total = mergedCards.length;
            let offset = idx - activeIndex;
            if (offset > Math.floor(total / 2)) offset -= total;
            if (offset < -Math.floor(total / 2)) offset += total;

            const isActive = offset === 0;
            const absOffset = Math.abs(offset);
            const Icon = card.icon;

            const translateX = offset * 290;
            const translateZ = -absOffset * 140;
            const rotateY = offset * -18;
            const scale = isActive ? 1.04 : Math.max(0.76, 1 - absOffset * 0.12);
            const opacity = absOffset > 2 ? 0 : isActive ? 1 : Math.max(0.45, 0.85 - absOffset * 0.22);
            const blurPx = isActive ? 0 : absOffset * 1.8;

            return (
              <motion.div
                key={card.slug}
                animate={{
                  x: translateX,
                  z: translateZ,
                  rotateY,
                  scale,
                  opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 26,
                }}
                onClick={() => {
                  if (!isActive) selectCard(idx);
                }}
                style={{
                  zIndex: 20 - absOffset,
                  filter: blurPx > 0 ? `blur(${blurPx}px)` : "none",
                  transformStyle: "preserve-3d",
                }}
                className="absolute left-1/2 top-4 -ml-[165px] sm:-ml-[195px] w-[330px] sm:w-[390px]"
              >
                <div
                  className={`rounded-[2rem] p-6 transition-shadow duration-500 ${
                    isActive
                      ? "bg-white border-2 border-[#FF5100]/45 shadow-[0_38px_90px_-24px_rgba(255,81,0,0.28),0_24px_60px_-20px_rgba(8,8,8,0.18)]"
                      : "bg-[#F5F5F5]/95 border border-[#080808]/10 shadow-[0_24px_50px_-24px_rgba(8,8,8,0.16)]"
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full bg-[#FF5100]/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF5100]">
                      Card {card.number}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#080808] text-white">
                      <Icon className="h-4 w-4 text-[#FF7020]" />
                    </div>
                  </div>

                  <CardVisualMockup slug={card.slug} active={isActive} />

                  <div className="mt-5 space-y-3">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#080808]">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#555555] line-clamp-2">
                      {card.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {card.bullets.map((b) => (
                        <span
                          key={b}
                          className="rounded-full bg-[#F5F5F5] border border-[#080808]/8 px-2.5 py-1 text-[10px] font-medium text-[#080808]/80"
                        >
                          {b}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/services/${card.slug}`}
                        className={`inline-flex w-full items-center justify-between rounded-full px-5 py-3 text-xs font-semibold transition-colors ${
                          isActive
                            ? "bg-[#080808] text-white hover:bg-[#FF5100]"
                            : "bg-[#080808]/8 text-[#080808] hover:bg-[#080808] hover:text-white"
                        }`}
                      >
                        <span>Open {card.title} Page</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Service Selector Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {mergedCards.map((card, idx) => (
            <button
              key={card.slug}
              type="button"
              onClick={() => selectCard(idx)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                idx === activeIndex
                  ? "bg-[#FF5100] text-white shadow-[0_10px_24px_-8px_rgba(255,81,0,0.65)]"
                  : "bg-[#F5F5F5] text-[#080808]/70 hover:bg-[#080808] hover:text-white"
              }`}
            >
              {card.number} · {card.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
