import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Film } from "lucide-react";
import {
  getProjectBySlug,
  getSiteSettings,
  listProjects,
  listServices,
} from "@/lib/db";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: `${project.title} — Case Study`,
    description: project.shortDesc,
    alternates: { canonical: `${baseUrl}/portfolio/${project.slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const allProjects = listProjects();
  const idx = allProjects.findIndex((p) => p.slug === slug);
  const nextProject =
    allProjects.length > 1
      ? allProjects[(idx + 1) % allProjects.length]
      : null;

  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="pt-16">
      <section
        data-nav-theme="dark"
        className="bg-hero-cinema text-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1A1] hover:text-[#FF7020]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Projects</span>
            </Link>

            <div className="flex items-center gap-2">
              <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium">
                {project.category} · {project.year}
              </span>
              {project.isDemonstration ? (
                <span className="rounded-full bg-[#FF5100] px-3.5 py-1 text-xs font-semibold text-white">
                  Demonstration Project
                </span>
              ) : null}
            </div>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.035em] text-white">
            {project.title}
          </h1>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <p className="lg:col-span-7 text-base sm:text-lg leading-relaxed text-[#A1A1A1]">
              {project.shortDesc}
            </p>
            <div className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/90"
                >
                  {t}
                </span>
              ))}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF5100] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#FF7020]"
                >
                  <span>Live Preview</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-white/15 bg-[#111111]">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Project Breakdown */}
      <section
        data-nav-theme="light"
        className="bg-white-editorial py-16 sm:py-24 text-[#080808]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-[#080808]/10 bg-white p-8 space-y-3 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5100]">
                01 · Requirements
              </span>
              <h2 className="font-display text-2xl font-medium">
                Overview &amp; Goal
              </h2>
              <p className="text-sm leading-relaxed text-[#555555]">
                {project.challenge}
              </p>
            </div>

            <div className="rounded-3xl border border-[#080808]/10 bg-white p-8 space-y-3 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5100]">
                02 · Approach
              </span>
              <h2 className="font-display text-2xl font-medium">
                Architecture &amp; UX
              </h2>
              <p className="text-sm leading-relaxed text-[#555555]">
                {project.solution}
              </p>
            </div>

            <div className="rounded-3xl bg-[#080808] p-8 space-y-3 text-white">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
                03 · Summary
              </span>
              <h2 className="font-display text-2xl font-medium">
                {project.isDemonstration
                  ? "Demonstration Summary"
                  : "Verified Outcome"}
              </h2>
              <p className="text-sm leading-relaxed text-[#A1A1A1]">
                {project.outcome}
              </p>
            </div>
          </div>

          {project.hoverVideoUrl ? (
            <div className="rounded-3xl border border-[#080808]/10 bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5100]">
                <Film className="h-4 w-4" />
                <span>Video Demonstration</span>
              </div>
              <video
                src={project.hoverVideoUrl}
                controls
                className="w-full rounded-2xl aspect-video bg-black"
              />
            </div>
          ) : null}

          {project.beforeImageUrl && project.afterImageUrl ? (
            <div className="rounded-3xl border border-[#080808]/10 bg-white p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5100]">
                  Visual Comparison
                </span>
                <h2 className="font-display text-3xl font-medium mt-1">
                  Before &amp; After Interface
                </h2>
              </div>
              <BeforeAfterSlider
                beforeUrl={project.beforeImageUrl}
                afterUrl={project.afterImageUrl}
                beforeLabel={project.beforeLabel}
                afterLabel={project.afterLabel}
                title={project.title}
              />
            </div>
          ) : null}

          {project.galleryImages.length > 0 ? (
            <div className="space-y-6">
              <h2 className="font-display text-3xl font-medium">
                Interface Screenshots
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.galleryImages.map((img, i) => (
                  <div
                    key={`${img}-${i}`}
                    className="overflow-hidden rounded-3xl border border-[#080808]/10 bg-white p-3"
                  >
                    <img
                      src={img}
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="w-full rounded-2xl aspect-[16/10] object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {nextProject ? (
        <section
          data-nav-theme="light"
          className="bg-[#F5F5F5] py-14 border-t border-[#080808]/10 text-[#080808]"
        >
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5100]">
                Next Case Study
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-medium">
                {nextProject.title}
              </h3>
            </div>
            <Link
              href={`/portfolio/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#FF5100]"
            >
              <span>Explore Case Study</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      ) : null}

      <ContactSection settings={settings} services={services} />
    </div>
  );
}
