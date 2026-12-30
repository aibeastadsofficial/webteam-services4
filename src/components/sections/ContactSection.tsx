"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const ServiceShowcaseStage = dynamic(
  () => import("@/components/three/ServiceShowcaseStage"),
  { ssr: false }
);

const BUDGET_RANGES = [
  "Under ₹25,000 / Starter",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹2,00,000",
  "₹2,00,000+ / Enterprise",
  "Flexible / Need Guidance",
];

const BUSINESS_CATEGORIES = [
  "Startup / SaaS",
  "Retail & E-Commerce",
  "Real Estate & Interiors",
  "Healthcare & Clinics",
  "Education & EdTech",
  "Corporate / Enterprise",
  "Local Business / Services",
  "Media & Creator Brand",
];

export function ContactSection({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.5);

  const defaultServiceList =
    services.length > 0
      ? services.map((s) => s.title)
      : [
          "Web Development",
          "App Development",
          "E-Commerce Development",
          "Search Engine Optimization (SEO)",
          "Digital Marketing",
        ];

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [businessCategory, setBusinessCategory] = useState(
    BUSINESS_CATEGORIES[0]
  );
  const [selectedServices, setSelectedServices] = useState<string[]>([
    defaultServiceList[0],
  ]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [description, setDescription] = useState("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => setScrollProgress(self.progress),
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const whatsappDigits =
    settings.whatsappNumber.replace(/\D/g, "") || "919000000000";
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello ${settings.agencyName}, I would like a quote for: ${
      selectedServices.join(", ") || "IT & Digital Solutions"
    }.`
  )}`;

  const mapsQuery = encodeURIComponent(
    `${settings.officeAddress}, ${settings.city}, ${settings.state}, ${settings.country}`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (selectedServices.length === 0) {
      setErrorMsg("Please select at least one required service.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          company,
          businessCategory,
          services: selectedServices,
          service: selectedServices.join(", "),
          budget,
          description,
          website: websiteHoneypot,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Unable to submit enquiry.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error while submitting enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative overflow-hidden bg-dark-cinema py-24 sm:py-32 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[-10%] h-[500px] w-[500px] rounded-full bg-[#FF5100]/22 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Top Split: Contact Info + 3D Orbital Stage */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF7020]">
              Contact &amp; Lead Generation
            </span>

            <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.2rem] font-medium tracking-[-0.035em] leading-[1.02]">
              Let&apos;s Build Something{" "}
              <span className="text-gradient-orange">Extraordinary.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#A1A1A1] max-w-xl leading-relaxed">
              Share your project goals with our engineering team in Ongole or
              connect immediately via WhatsApp, phone, or email.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticButton
                href="#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5100] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(255,81,0,0.65)] transition hover:bg-[#FF7020]"
              >
                <span>Request a Quote</span>
              </MagneticButton>

              <MagneticButton
                href={whatsappUrl}
                external
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-[#FF5100] hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-[#FF7020]" />
                <span>WhatsApp Chat</span>
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-xs text-[#A1A1A1]">
              <div className="rounded-2xl border border-white/10 bg-[#111111] p-4 space-y-1.5">
                <MapPin className="h-4 w-4 text-[#FF5100]" />
                <div className="font-semibold text-white">Office Location</div>
                <p>
                  {settings.officeAddress}, {settings.city}, {settings.state},{" "}
                  {settings.country}
                </p>
              </div>

              <a
                href={`tel:${settings.phone}`}
                className="rounded-2xl border border-white/10 bg-[#111111] p-4 space-y-1.5 transition hover:border-[#FF5100]/60"
              >
                <Phone className="h-4 w-4 text-[#FF7020]" />
                <div className="font-semibold text-white">Click to Call</div>
                <span className="block text-[#A1A1A1] hover:text-white">
                  {settings.phone}
                </span>
              </a>

              <a
                href={`mailto:${settings.contactEmail}`}
                className="rounded-2xl border border-white/10 bg-[#111111] p-4 space-y-1.5 transition hover:border-[#FF5100]/60"
              >
                <Mail className="h-4 w-4 text-[#FF5100]" />
                <div className="font-semibold text-white">Email Us</div>
                <span className="block break-all text-[#A1A1A1] hover:text-white">
                  {settings.contactEmail}
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ServiceShowcaseStage
              variant="ring"
              scrollProgress={scrollProgress}
              theme="dark"
              className="h-[320px] sm:h-[400px] lg:h-[440px]"
            />
          </div>
        </div>

        {/* Form + Google Maps Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div
            id="enquiry-form"
            className="lg:col-span-8 rounded-[2.25rem] border border-white/12 bg-[#111111] p-6 sm:p-10"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#FF5100]" />
                <h3 className="font-display text-3xl font-medium text-white">
                  Quote Request Received
                </h3>
                <p className="mx-auto max-w-lg text-sm text-[#A1A1A1]">
                  Thank you, {fullName}. Your project enquiry has been stored
                  securely for our {settings.city} team. You can also continue
                  directly on WhatsApp.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF5100] px-6 py-3 text-xs font-semibold text-white hover:bg-[#FF7020]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setDescription("");
                    }}
                    className="rounded-full border border-white/20 px-6 py-3 text-xs font-medium text-white hover:bg-white/10"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-5">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                      Request a Quote
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A1A1]">
                      Fill out the details below and our specialists will
                      respond promptly.
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#FF7020]">
                    {settings.agencyName} · {settings.city}
                  </span>
                </div>

                {/* Honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteHoneypot}
                  onChange={(e) => setWebsiteHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="space-y-2 text-xs font-medium text-[#A1A1A1]">
                    <span>Full Name *</span>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-2xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#FF5100] focus:outline-none"
                    />
                  </label>

                  <label className="space-y-2 text-xs font-medium text-[#A1A1A1]">
                    <span>Phone Number *</span>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 90000 00000"
                      className="w-full rounded-2xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#FF5100] focus:outline-none"
                    />
                  </label>

                  <label className="space-y-2 text-xs font-medium text-[#A1A1A1]">
                    <span>Email Address *</span>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-2xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#FF5100] focus:outline-none"
                    />
                  </label>

                  <label className="space-y-2 text-xs font-medium text-[#A1A1A1]">
                    <span>Company Name</span>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization or brand name"
                      className="w-full rounded-2xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#FF5100] focus:outline-none"
                    />
                  </label>

                  <label className="space-y-2 text-xs font-medium text-[#A1A1A1]">
                    <span>Business Category</span>
                    <select
                      value={businessCategory}
                      onChange={(e) => setBusinessCategory(e.target.value)}
                      className="w-full rounded-2xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white focus:border-[#FF5100] focus:outline-none"
                    >
                      {BUSINESS_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-2 text-xs font-medium text-[#A1A1A1]">
                    <span>Estimated Budget *</span>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-2xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white focus:border-[#FF5100] focus:outline-none"
                    >
                      {BUDGET_RANGES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="space-y-2.5">
                  <span className="block text-xs font-medium text-[#A1A1A1]">
                    Required Service * (Select one or more)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {defaultServiceList.map((title) => {
                      const checked = selectedServices.includes(title);
                      return (
                        <button
                          key={title}
                          type="button"
                          onClick={() => toggleService(title)}
                          className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                            checked
                              ? "bg-[#FF5100] text-white shadow-md"
                              : "border border-white/15 bg-white/5 text-white/80 hover:border-[#FF5100]/60"
                          }`}
                        >
                          {checked ? "✓ " : "+ "}
                          {title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="block space-y-2 text-xs font-medium text-[#A1A1A1]">
                  <span>Project Description *</span>
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tell us about your project requirements, timeline, target platforms, or goals..."
                    className="w-full rounded-2xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#FF5100] focus:outline-none"
                  />
                </label>

                {errorMsg ? (
                  <p className="rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-2.5 text-xs text-red-200">
                    {errorMsg}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#FF5100] px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(255,81,0,0.65)] transition-colors hover:bg-[#FF7020] disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submitting ? "Sending Request..." : "Request a Quote"}
                    </span>
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#FF7020] hover:underline"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message directly on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Google Maps & Direct Office Card */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 rounded-[2.25rem] border border-white/12 bg-[#111111] p-6">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
                Visit Our Studio
              </span>
              <h3 className="font-display text-2xl font-medium text-white">
                {settings.city}, {settings.state}
              </h3>
              <p className="text-xs leading-relaxed text-[#A1A1A1]">
                {settings.officeAddress}, {settings.city}, {settings.state},{" "}
                {settings.country}.
              </p>
            </div>

            <div className="relative h-64 sm:h-72 lg:flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#080808]">
              <iframe
                title="WEBTEAMSERVICES Ongole Location Map"
                src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold text-white transition hover:border-[#FF5100] hover:bg-[#FF5100]"
            >
              <MapPin className="h-4 w-4" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
