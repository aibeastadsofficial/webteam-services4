import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing website use, project proposals, and software services provided by WEBTEAMSERVICES.",
};

export default function TermsPage() {
  const settings = getSiteSettings();

  return (
    <section
      data-nav-theme="light"
      className="bg-white-editorial pt-32 pb-24 text-[#080808]"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <div className="space-y-3">
          <span className="inline-block rounded-full border border-[#FF5100]/30 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF5100]">
            Legal Terms
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#555555]">
            {settings.agencyName} · {settings.officeAddress}, {settings.city},{" "}
            {settings.state}, {settings.country}
          </p>
        </div>

        <div className="rounded-3xl border border-[#080808]/10 bg-white p-7 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#444444] shadow-sm">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#080808]">
              1. Scope of Digital Services
            </h2>
            <p>
              All web development, mobile app development, e-commerce, SEO, and
              digital marketing engagements are governed by mutually agreed
              written scope proposals, timelines, and milestone deliverables.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#080808]">
              2. Demonstration Content &amp; Analytics
            </h2>
            <p>
              Sample portfolio case studies and illustrative dashboard metrics
              displayed on this website are demonstration models illustrating
              technical capabilities and do not represent guaranteed search
              rankings or revenue outcomes.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#080808]">
              3. Intellectual Property &amp; Contact
            </h2>
            <p>
              Upon full settlement of agreed project milestones, custom code
              and approved deliverables transfer according to the project
              agreement. Questions regarding these terms can be directed to{" "}
              <a
                href={`mailto:${settings.contactEmail}`}
                className="text-[#FF5100] underline"
              >
                {settings.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
