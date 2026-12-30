"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageSquareQuote,
} from "lucide-react";
import type { TestimonialItem } from "@/types/agency";

const PLACEHOLDER_SLIDES: TestimonialItem[] = [
  {
    id: "placeholder-1",
    clientName: "Verified Client Slot 01",
    role: "Placeholder — Real Feedback Pending",
    company: "Enterprise Web Client (Replace in Admin CMS)",
    quote:
      "Placeholder testimonial slot reserved for verified WEBTEAMSERVICES web development client feedback once project handoff completes.",
    imageUrl: "/images/portrait-1.svg",
    projectCategory: "Web Development · Placeholder",
    projectSlug: "",
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: "placeholder-2",
    clientName: "Verified Client Slot 02",
    role: "Placeholder — Real Feedback Pending",
    company: "Mobile & E-Commerce Client (Replace in Admin CMS)",
    quote:
      "Placeholder testimonial slot reserved for verified app development and e-commerce storefront client stories published via our Admin Console.",
    imageUrl: "/images/portrait-2.svg",
    projectCategory: "App & E-Commerce · Placeholder",
    projectSlug: "",
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: "placeholder-3",
    clientName: "Verified Client Slot 03",
    role: "Placeholder — Real Feedback Pending",
    company: "SEO & Digital Marketing Client (Replace in Admin CMS)",
    quote:
      "Placeholder testimonial slot reserved for verified SEO and performance marketing partners. No fabricated client names or ratings are ever displayed.",
    imageUrl: "/images/portrait-3.svg",
    projectCategory: "SEO & Marketing · Placeholder",
    projectSlug: "",
    isFeatured: true,
    sortOrder: 3,
  },
];

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const isUsingPlaceholders = testimonials.length === 0;
  const items = isUsingPlaceholders ? PLACEHOLDER_SLIDES : testimonials;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [items.length]);

  const current = items[index] || items[0];

  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#080808] py-24 sm:py-32 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[-8%] -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-[#FF5100]/14 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF7020]">
              {isUsingPlaceholders
                ? "Client Testimonials · Marked Placeholders"
                : "Verified Client Testimonials"}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em]">
              Trusted Partnerships.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setIndex((prev) => (prev - 1 + items.length) % items.length)
              }
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#FF5100] hover:bg-[#FF5100]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % items.length)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#FF5100] hover:bg-[#FF5100]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Rotating Carousel Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="h-full rounded-[2.25rem] border border-white/12 bg-[#111111] p-8 sm:p-10 flex flex-col justify-between gap-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#FF5100]/18 px-3.5 py-1 text-[11px] font-semibold text-[#FF7020]">
                    {current.projectCategory}
                  </span>
                  <MessageSquareQuote className="h-6 w-6 text-[#FF5100]/70" />
                </div>

                <p className="font-display text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed text-white">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={current.imageUrl}
                      alt={current.clientName}
                      className="h-12 w-12 rounded-full object-cover border border-[#FF5100]/50 bg-[#080808]"
                    />
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {current.clientName}
                      </div>
                      <div className="text-xs text-[#A1A1A1]">
                        {current.role} · {current.company}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-1.5">
                    {items.map((item, i) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`View testimonial ${i + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          i === index
                            ? "w-7 bg-[#FF5100]"
                            : "w-2 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-4 rounded-[2.25rem] border border-[#FF5100]/30 bg-gradient-to-br from-[#161616] to-[#0B0B0B] p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
                Transparency Policy
              </span>
              <h3 className="font-display text-2xl font-medium text-white">
                {isUsingPlaceholders
                  ? "Clearly Marked Placeholders"
                  : "Verified Client Feedback"}
              </h3>
              <p className="text-sm leading-relaxed text-[#A1A1A1]">
                {isUsingPlaceholders
                  ? "WEBTEAMSERVICES does not publish fabricated reviews. Real client testimonials replace these marked slots directly from our Admin CMS."
                  : "Every testimonial featured here is managed and verified by our engineering team."}
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-between rounded-full bg-[#FF5100] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-[#FF7020]"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
