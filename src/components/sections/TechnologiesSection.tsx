"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface TechItem {
  name: string;
  category: string;
  brandColor: string;
  glyph: string;
}

const TECHNOLOGIES: TechItem[] = [
  { name: "React.js", category: "Frontend", brandColor: "#61DAFB", glyph: "Re" },
  { name: "Next.js", category: "Full-Stack", brandColor: "#000000", glyph: "Nx" },
  { name: "TypeScript", category: "Language", brandColor: "#3178C6", glyph: "TS" },
  { name: "Node.js", category: "Backend", brandColor: "#339933", glyph: "Nd" },
  { name: "Python", category: "Backend & AI", brandColor: "#3776AB", glyph: "Py" },
  { name: "Flutter", category: "Mobile", brandColor: "#02569B", glyph: "Fl" },
  { name: "React Native", category: "Mobile", brandColor: "#61DAFB", glyph: "RN" },
  { name: "MySQL", category: "Database", brandColor: "#4479A1", glyph: "My" },
  { name: "PostgreSQL", category: "Database", brandColor: "#336791", glyph: "Pg" },
  { name: "MongoDB", category: "Database", brandColor: "#47A248", glyph: "Mg" },
  { name: "Firebase", category: "Cloud", brandColor: "#FFCA28", glyph: "Fb" },
  { name: "WordPress", category: "CMS", brandColor: "#21759B", glyph: "WP" },
  { name: "Shopify", category: "E-Commerce", brandColor: "#7AB55C", glyph: "Sh" },
  { name: "Google Analytics", category: "Analytics", brandColor: "#E37400", glyph: "GA" },
];

function TechLogoBadge({ tech }: { tech: TechItem }) {
  return (
    <div
      className="group relative flex shrink-0 items-center gap-3.5 rounded-2xl border border-[#080808]/10 bg-white px-5 py-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5100]/45 hover:shadow-[0_18px_40px_-18px_rgba(255,81,0,0.3)]"
    >
      {/* Monochrome badge that reveals original brand color on hover */}
      <div
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F5F5] font-display text-xs font-bold text-[#080808]/70 grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:text-white"
        style={
          {
            "--brand-col": tech.brandColor,
          } as React.CSSProperties
        }
      >
        <span className="flex h-full w-full items-center justify-center rounded-xl transition-colors duration-300 group-hover:bg-[var(--brand-col)]">
          {tech.glyph}
        </span>
      </div>
      <div>
        <div className="font-display text-sm font-semibold text-[#080808] transition-colors group-hover:text-[#FF5100]">
          {tech.name}
        </div>
        <div className="text-[11px] text-[#777777]">{tech.category}</div>
      </div>
    </div>
  );
}

export function TechnologiesSection({ compact = true }: { compact?: boolean }) {
  const loopItems = [...TECHNOLOGIES, ...TECHNOLOGIES];

  return (
    <section
      data-nav-theme="light"
      className="relative overflow-hidden bg-[#F5F5F5] py-24 sm:py-28 text-[#080808]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block rounded-full border border-[#080808]/10 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF5100]">
            Technologies We Use
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.035em] leading-[1.04]">
            Modern Stack.{" "}
            <span className="text-gradient-dark-orange">
              Built for Performance.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#555555]">
            Hover any technology badge to inspect its native stack identity—from
            frontend frameworks and mobile engines to databases and analytics.
          </p>
        </div>

        {compact ? (
          <Link
            href="/technologies"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#080808] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#FF5100]"
          >
            <span>Explore Full Tech Stack</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>

      {/* Infinite Horizontal Scrolling Logo Marquee */}
      <div className="relative overflow-hidden py-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#F5F5F5] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#F5F5F5] to-transparent"
        />

        <div className="animate-tech-marquee gap-4 px-2">
          {loopItems.map((tech, idx) => (
            <TechLogoBadge key={`${tech.name}-${idx}`} tech={tech} />
          ))}
        </div>
      </div>
    </section>
  );
}
