"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/agency";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (prefersReduced || !isDesktop) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      if (getScrollAmount() <= 0) return;

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [projects.length]);

  return (
    <section
      id="portfolio-showcase"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#080808] py-20 sm:py-24 lg:py-16 lg:min-h-screen flex flex-col justify-center text-white"
    >
      {/* Ambient Orange Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[-10%] h-[460px] w-[460px] rounded-full bg-[#FF5100]/14 blur-[140px]"
      />

      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 mb-8 sm:mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF7020]">
            Portfolio Showcase · Demonstration Projects
          </span>
          <SplitTextReveal
            text="Ideas Transformed Into Reality."
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em]"
          />
        </div>

        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold text-white transition hover:border-[#FF5100] hover:bg-[#FF5100]"
        >
          <span>View All Projects</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Pinned Horizontal Track on Desktop / Smooth Swipeable Carousel on Mobile */}
      <div className="w-full overflow-x-auto lg:overflow-visible no-scrollbar px-5 sm:px-8 lg:px-12">
        <div
          ref={trackRef}
          className="flex gap-6 lg:gap-8 w-max pb-4 lg:pb-0 snap-x snap-mandatory lg:snap-none"
        >
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[480px] lg:w-[620px] xl:w-[680px]"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="group relative flex h-[470px] sm:h-[520px] lg:h-[62vh] lg:min-h-[470px] lg:max-h-[580px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/12 bg-[#111111] p-5 sm:p-6 transition-all duration-500 hover:border-[#FF5100]/60 hover:shadow-[0_32px_80px_-24px_rgba(255,81,0,0.35)]"
              >
                {/* Project Visual with Parallax Hover Zoom */}
                <div className="relative h-[58%] w-full overflow-hidden rounded-2xl bg-[#080808]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#080808]/85 border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      0{idx + 1} · {project.category}
                    </span>
                    {project.isDemonstration ? (
                      <span className="rounded-full bg-[#FF5100] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                        Demonstration Project
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Card Copy & View Project Button */}
                <div className="flex flex-1 flex-col justify-between pt-5">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-white group-hover:text-[#FF7020] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#A1A1A1] line-clamp-2">
                      {project.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#080808] transition-colors group-hover:bg-[#FF5100] group-hover:text-white">
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
