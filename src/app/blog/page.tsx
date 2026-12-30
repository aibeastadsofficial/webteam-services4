import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  getPageContent,
  getSiteSettings,
  listBlogPosts,
  listServices,
} from "@/lib/db";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPageContent("blog");
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: page?.seoTitle || "Blog — Insights & Engineering Guides",
    description:
      page?.seoDescription ||
      "Engineering insights, architecture guides, and digital growth strategies from WEBTEAMSERVICES.",
    alternates: { canonical: `${baseUrl}/blog` },
  };
}

export default function BlogPage() {
  const settings = getSiteSettings();
  const services = listServices();
  const posts = listBlogPosts(true);

  return (
    <div className="pt-20">
      <section
        data-nav-theme="dark"
        className="bg-hero-cinema py-20 sm:py-28 text-white"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-6">
          <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF7020]">
            WEBTEAMSERVICES Blog
          </span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.035em] max-w-4xl">
            Insights on Software,{" "}
            <span className="text-gradient-orange">3D Web &amp; Growth.</span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            Practical architecture notes, mobile development comparisons,
            e-commerce UX blueprints, and technical SEO strategies from our
            engineering desk.
          </p>
        </div>
      </section>

      <section
        data-nav-theme="light"
        className="bg-white-editorial py-20 sm:py-28 text-[#080808]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          {posts.length === 0 ? (
            <div className="rounded-3xl border border-[#080808]/10 bg-white p-10 text-center text-sm text-[#555555]">
              No published articles yet. Publish new articles from the Admin CMS.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between rounded-[2rem] border border-[#080808]/10 bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF5100]/50 hover:shadow-[0_28px_70px_-24px_rgba(255,81,0,0.22)]"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#080808]">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#FF5100] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                        {post.category}
                      </span>
                    </div>

                    <div className="mt-5 space-y-3">
                      <div className="flex items-center gap-3 text-xs text-[#777777]">
                        <span>{post.author}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#FF5100]" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#080808] group-hover:text-[#FF5100] transition-colors">
                        {post.title}
                      </h2>

                      <p className="text-sm leading-relaxed text-[#555555]">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#080808]/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F5F5F5] px-2.5 py-1 text-[11px] font-medium text-[#080808]/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF5100]">
                      <span>Read Article</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactSection settings={settings} services={services} />
    </div>
  );
}
