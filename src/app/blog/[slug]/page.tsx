import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import {
  getBlogPostBySlug,
  getSiteSettings,
  listServices,
} from "@/lib/db";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${baseUrl}/blog/${post.slug}` },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const settings = getSiteSettings();
  const services = listServices();

  const paragraphs = post.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="pt-20">
      <section
        data-nav-theme="dark"
        className="bg-hero-cinema py-16 sm:py-24 text-white"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1A1] hover:text-[#FF7020]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Blog</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#A1A1A1]">
            <span className="rounded-full bg-[#FF5100] px-3 py-1 text-[11px] font-semibold text-white">
              {post.category}
            </span>
            <span>{post.author}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#FF7020]" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.03em] leading-[1.06]">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            {post.excerpt}
          </p>

          <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-white/12 bg-[#111111]">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section
        data-nav-theme="light"
        className="bg-white py-16 sm:py-24 text-[#080808]"
      >
        <article className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6 text-base sm:text-lg leading-relaxed text-[#333333]">
          {paragraphs.map((block, idx) => (
            <p key={idx} className="whitespace-pre-line">
              {block}
            </p>
          ))}

          <div className="flex flex-wrap gap-2 pt-6 border-t border-[#080808]/10">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#F5F5F5] px-3.5 py-1.5 text-xs font-medium text-[#080808]"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      </section>

      <ContactSection settings={settings} services={services} />
    </div>
  );
}
