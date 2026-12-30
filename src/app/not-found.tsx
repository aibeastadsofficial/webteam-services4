import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section
      data-nav-theme="dark"
      className="relative min-h-[85vh] overflow-hidden bg-hero-cinema flex items-center justify-center px-5 py-32 text-white"
    >
      <div className="relative z-10 max-w-2xl text-center space-y-6">
        <span className="inline-block rounded-full border border-[#FF5100]/35 bg-[#FF5100]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#FF7020]">
          Error 404 · Page Not Found
        </span>

        <h1 className="font-display text-6xl sm:text-8xl font-bold tracking-[-0.04em] text-gradient-orange">
          404
        </h1>

        <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
          The page you are looking for may have moved or does not exist. Explore
          our services or return to the WEBTEAMSERVICES homepage.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF5100] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#FF7020]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-medium text-white transition hover:border-[#FF5100]"
          >
            <span>Explore Services</span>
            <ArrowUpRight className="h-4 w-4 text-[#FF7020]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
