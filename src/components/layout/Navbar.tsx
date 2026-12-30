"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import type { SiteSettings } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Technologies", href: "/technologies" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_SUBLINKS = [
  { label: "01 · Web Development", href: "/services/web-development" },
  { label: "02 · App Development", href: "/services/app-development" },
  { label: "03 · E-Commerce Development", href: "/services/ecommerce-development" },
  { label: "04 · Search Engine Optimization (SEO)", href: "/services/seo-services" },
  { label: "05 · Digital Marketing", href: "/services/digital-marketing" },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isLightSection, setIsLightSection] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const detectNavTheme = () => {
      setScrolled(window.scrollY > 24);
      const probeY = 72;
      const themedSections =
        document.querySelectorAll<HTMLElement>("[data-nav-theme]");
      let overLight = false;
      themedSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overLight = el.dataset.navTheme === "light";
        }
      });
      setIsLightSection(overLight);
    };

    detectNavTheme();
    window.addEventListener("scroll", detectNavTheme, { passive: true });
    window.addEventListener("resize", detectNavTheme, { passive: true });
    return () => {
      window.removeEventListener("scroll", detectNavTheme);
      window.removeEventListener("resize", detectNavTheme);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex max-w-[1380px] items-center justify-between rounded-full px-4 py-2.5 sm:px-6 sm:py-3 transition-all duration-300 ${
            isLightSection
              ? "bg-white/85 text-[#080808] border border-[#080808]/10 shadow-[0_18px_44px_-20px_rgba(8,8,8,0.16)] backdrop-blur-xl"
              : scrolled
                ? "bg-[#080808]/85 text-white border border-white/12 shadow-[0_18px_44px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                : "bg-[#121212]/65 text-white border border-white/12 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          }`}
        >
          {/* Left: WEBTEAMSERVICES Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-orange-card shadow-[0_0_20px_rgba(255,81,0,0.5)] transition-transform duration-300 group-hover:scale-105">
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
            <span className="font-display text-sm sm:text-base font-semibold tracking-[-0.025em] whitespace-nowrap">
              {settings.agencyName}
            </span>
          </Link>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                        active
                          ? "text-[#FF5100]"
                          : isLightSection
                            ? "text-[#080808]/75 hover:text-[#080808]"
                            : "text-white/80 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                    </Link>

                    <AnimatePresence>
                      {servicesOpen ? (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className={`absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-2xl p-2 ${
                            isLightSection
                              ? "bg-white/95 border border-[#080808]/10 text-[#080808] shadow-2xl backdrop-blur-xl"
                              : "bg-[#121212]/95 border border-white/12 text-white shadow-2xl backdrop-blur-xl"
                          }`}
                        >
                          {SERVICE_SUBLINKS.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={`block rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors ${
                                pathname === sub.href
                                  ? "bg-[#FF5100]/15 text-[#FF5100]"
                                  : isLightSection
                                    ? "text-[#080808]/80 hover:bg-[#F5F5F5] hover:text-[#080808]"
                                    : "text-white/80 hover:bg-white/10 hover:text-white"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                    active
                      ? "text-[#FF5100]"
                      : isLightSection
                        ? "text-[#080808]/75 hover:text-[#080808]"
                        : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="wts-nav-pill"
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-[#FF5100]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Right: Get a Quote + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <MagneticButton
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FF5100] px-5 py-2 text-xs font-semibold tracking-[-0.01em] text-white shadow-[0_10px_28px_-8px_rgba(255,81,0,0.65)] transition-colors hover:bg-[#FF7020]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                isLightSection
                  ? "border-[#080808]/15 bg-[#F5F5F5] text-[#080808] hover:bg-[#080808] hover:text-white"
                  : "border-white/15 bg-white/10 text-white hover:border-[#FF5100] hover:bg-[#FF5100]"
              }`}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Hamburger Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 6%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-hero-cinema px-6 pb-8 pt-24 text-white xl:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + idx * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group flex items-baseline justify-between border-b border-white/10 py-3 font-display text-3xl font-medium tracking-tight ${
                        active ? "text-[#FF5100]" : "text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-medium tracking-widest text-[#A1A1A1]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-6 space-y-5">
              <div className="flex flex-wrap gap-2">
                {SERVICE_SUBLINKS.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/80 hover:border-[#FF5100] hover:text-white"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between rounded-full bg-[#FF5100] px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(255,81,0,0.45)]"
              >
                <span>Get a Quote — Start Your Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#A1A1A1]">
                <span>
                  {settings.officeAddress}, {settings.city}, {settings.state}
                </span>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-white"
                >
                  {settings.contactEmail}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
