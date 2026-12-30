"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/agency";

const CATEGORIES = [
  "All",
  "Web Development",
  "App Development",
  "E-Commerce",
  "Software",
  "Digital Marketing",
  "SEO",
];

export function PortfolioGridClient({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter(
          (p) => p.category.toLowerCase() === active.toLowerCase()
        );

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              active === cat
                ? "bg-[#FF5100] text-white shadow-[0_10px_24px_-8px_rgba(255,81,0,0.6)]"
                : "border border-[#080808]/12 bg-white text-[#080808]/75 hover:border-[#FF5100] hover:text-[#080808]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#080808]/10 bg-white p-10 text-center text-sm text-[#555555]">
          No demonstration projects in this category yet. Check back soon or add
          one in the Admin CMS.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.slug}`}
              className="group rounded-[2rem] border border-[#080808]/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF5100]/55 hover:shadow-[0_28px_70px_-24px_rgba(255,81,0,0.22)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#080808]">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#080808]/85 border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    {project.category}
                  </span>
                  {project.isDemonstration ? (
                    <span className="rounded-full bg-[#FF5100] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                      Demonstration Project
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#080808] group-hover:text-[#FF5100] transition-colors">
                    {project.title}
                  </h2>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#080808]/40 group-hover:text-[#FF5100]" />
                </div>

                <p className="text-sm text-[#555555] leading-relaxed">
                  {project.shortDesc}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#F5F5F5] px-3 py-1 text-[11px] font-medium text-[#080808]/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
