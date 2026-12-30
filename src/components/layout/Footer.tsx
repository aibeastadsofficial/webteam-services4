"use client";

import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import type { SiteSettings } from "@/types/agency";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

const SERVICE_LINKS = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "App Development", href: "/services/app-development" },
  { label: "E-Commerce Development", href: "/services/ecommerce-development" },
  { label: "Search Engine Optimization (SEO)", href: "/services/seo-services" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
];

export function Footer({ settings }: { settings: SiteSettings }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socials = [
    { label: "LinkedIn", href: settings.socialLinks.linkedin, Icon: LinkedInIcon },
    { label: "Instagram", href: settings.socialLinks.instagram, Icon: InstagramIcon },
    { label: "GitHub", href: settings.socialLinks.github, Icon: GitHubIcon },
    { label: "YouTube", href: settings.socialLinks.youtube, Icon: YouTubeIcon },
    { label: "Portfolio", href: settings.socialLinks.behance, Icon: Globe },
  ].filter((s) => Boolean(s.href));

  return (
    <footer
      data-nav-theme="dark"
      className="relative overflow-hidden border-t border-white/10 bg-[#080808] text-white"
    >
      {/* Cinematic Orange Gradient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-[-10%] h-[520px] w-[520px] rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,81,0,0.42) 0%, rgba(140,36,0,0.22) 55%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[-10%] h-[360px] w-[360px] rounded-full bg-[#FF5100]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-16 pb-10 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-card shadow-[0_0_24px_rgba(255,81,0,0.45)]">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none">
                  <path
                    d="M4 7L8.5 17L12 10L15.5 17L20 7"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                {settings.agencyName}
              </span>
            </Link>

            <p className="text-sm font-medium text-[#FF7020]">
              {settings.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#A1A1A1]">
              {settings.secondaryTagline} Engineering custom websites, mobile
              applications, e-commerce platforms, SEO systems, and digital
              marketing campaigns.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-[#A1A1A1]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF5100] mt-0.5" />
                <span>
                  {settings.officeAddress}, {settings.city}, {settings.state},{" "}
                  {settings.country}.
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FF7020]" />
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FF5100]" />
                <a
                  href={`tel:${settings.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            {socials.length > 0 ? (
              <div className="flex flex-wrap gap-2.5 pt-2">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#A1A1A1] transition-colors hover:border-[#FF5100] hover:bg-[#FF5100] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1A1]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {SERVICE_LINKS.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="hover:text-[#FF7020] transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1A1]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-[#FF7020] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FF7020] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-[#FF7020] transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/technologies" className="hover:text-[#FF7020] transition-colors">
                  Technologies
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#FF7020] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FF7020] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Back to Top */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1A1]">
              Legal &amp; Actions
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#FF7020] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-[#FF7020] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  className="hover:text-[#FF7020] transition-colors"
                >
                  Admin Dashboard
                </Link>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5100] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#FF7020]"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white transition hover:border-[#FF5100] hover:bg-white/10"
              >
                <ArrowUp className="h-3.5 w-3.5 text-[#FF7020]" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>

        {/* Oversized Brand Wordmark */}
        <div className="mt-14 border-t border-white/10 pt-8 overflow-hidden">
          <div className="font-display text-[10.5vw] xl:text-[8.8rem] font-bold leading-[0.86] tracking-[-0.05em] text-transparent bg-clip-text bg-gradient-to-b from-white/95 via-white/75 to-[#FF5100]/40 select-none text-center">
            {settings.agencyName}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#A1A1A1] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.agencyName}. All rights
            reserved. Technology. Creativity. Digital Growth.
          </p>
          <p>
            {settings.officeAddress}, {settings.city}, {settings.state},{" "}
            {settings.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
