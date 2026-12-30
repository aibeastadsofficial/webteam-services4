"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Globe,
  MousePointerClick,
  Search,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

interface MetricView {
  id: string;
  label: string;
  headlineStat: string;
  subLabel: string;
  series: number[];
  notes: string;
  icon: React.ComponentType<{ className?: string }>;
}

const DEMO_VIEWS: MetricView[] = [
  {
    id: "traffic",
    label: "Website Traffic",
    headlineStat: "48,200",
    subLabel: "Sample Monthly Sessions (Demo)",
    series: [32, 44, 49, 63, 78, 92],
    notes: "Illustrates responsive landing page & technical performance uplift.",
    icon: Globe,
  },
  {
    id: "rankings",
    label: "Search Engine Rankings",
    headlineStat: "Top 3",
    subLabel: "Sample Local & Intent Keywords (Demo)",
    series: [24, 38, 52, 68, 84, 96],
    notes: "Illustrates structured JSON-LD schema & technical SEO architecture.",
    icon: Search,
  },
  {
    id: "leads",
    label: "Lead Generation",
    headlineStat: "310+",
    subLabel: "Sample Qualified Briefs (Demo)",
    series: [28, 36, 54, 62, 79, 88],
    notes: "Illustrates frictionless quote & WhatsApp enquiry funnel conversion.",
    icon: MousePointerClick,
  },
  {
    id: "conversion",
    label: "Conversion Rates",
    headlineStat: "4.8%",
    subLabel: "Sample Funnel Conversion (Demo)",
    series: [30, 41, 56, 65, 74, 89],
    notes: "Illustrates UX speed, clear CTAs, and A/B tested service pages.",
    icon: Activity,
  },
  {
    id: "ecommerce",
    label: "E-Commerce Performance",
    headlineStat: "99.4%",
    subLabel: "Sample Checkout Completion (Demo)",
    series: [40, 51, 61, 73, 86, 95],
    notes: "Illustrates inventory sync, fast cart drawers, and payment stability.",
    icon: ShoppingCart,
  },
  {
    id: "marketing",
    label: "Marketing Campaign Analytics",
    headlineStat: "3.6x",
    subLabel: "Sample Campaign ROAS Model (Demo)",
    series: [26, 48, 58, 69, 81, 93],
    notes: "Illustrates Meta Ads & Google Ads attribution and pixel reporting.",
    icon: TrendingUp,
  },
];

export function GrowthDashboardSection() {
  const [activeId, setActiveId] = useState(DEMO_VIEWS[0].id);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const active =
    DEMO_VIEWS.find((v) => v.id === activeId) || DEMO_VIEWS[0];

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ x: -ny * 4, y: nx * 5 });
  };

  return (
    <section
      data-nav-theme="light"
      className="relative overflow-hidden bg-white-editorial py-24 sm:py-32 text-[#080808]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5100]/30 bg-[#FF5100]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF5100]">
              <BarChart3 className="h-3.5 w-3.5" />
              <span>Digital Growth Dashboard · Demonstration Metrics</span>
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] leading-[1.03]">
              Interactive Analytics.{" "}
              <span className="text-gradient-dark-orange">
                Clear Visibility.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#555555] rounded-2xl border border-[#080808]/10 bg-white px-4 py-3">
            <strong>Notice:</strong> Figures shown below are{" "}
            <span className="text-[#FF5100] font-semibold">
              illustrative demonstration metrics
            </span>{" "}
            modeling how our client reporting dashboards visualize traffic,
            rankings, commerce, and campaign pipelines.
          </p>
        </div>

        {/* 3D Tilting Dashboard Container */}
        <div
          onPointerMove={handleMove}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          style={{ perspective: "1400px" }}
        >
          <motion.div
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#080808] p-6 sm:p-10 text-white shadow-[0_40px_110px_-28px_rgba(8,8,8,0.45)]"
          >
            {/* Bottom-right subtle orange glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#FF5100]/30 blur-[100px]"
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Metric Selector */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {DEMO_VIEWS.map((item) => {
                  const Icon = item.icon;
                  const selected = item.id === active.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all ${
                        selected
                          ? "border-[#FF5100] bg-[#FF5100]/18 shadow-[0_12px_30px_-10px_rgba(255,81,0,0.45)]"
                          : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                            selected
                              ? "bg-[#FF5100] text-white"
                              : "bg-white/10 text-[#FF7020]"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-semibold text-white">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-[#A1A1A1]">
                            {item.subLabel}
                          </div>
                        </div>
                      </div>
                      <span className="font-display text-sm font-bold text-[#FF7020]">
                        {item.headlineStat}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Interactive Chart & Floating Cards */}
              <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-white/12 bg-[#111111] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="rounded-full bg-[#FF5100]/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF7020]">
                      Illustrative Demo Model
                    </span>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-white">
                      {active.label}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#A1A1A1]">
                      {active.notes}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-3xl sm:text-4xl font-bold text-[#FF5100]">
                      {active.headlineStat}
                    </div>
                    <div className="text-[11px] text-[#A1A1A1]">
                      Sample Projection
                    </div>
                  </div>
                </div>

                {/* Animated Bar Visualization */}
                <div className="grid grid-cols-6 items-end gap-3 h-48 pt-6 border-t border-white/10">
                  {active.series.map((val, idx) => (
                    <div
                      key={`${active.id}-${idx}`}
                      className="flex flex-col items-center gap-2 h-full justify-end"
                    >
                      <motion.div
                        key={`${active.id}-bar-${idx}`}
                        initial={{ height: "12%" }}
                        animate={{ height: `${val}%` }}
                        transition={{
                          duration: 0.5,
                          delay: idx * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="w-full rounded-t-xl"
                        style={{
                          background:
                            idx >= 4
                              ? "linear-gradient(180deg, #FF7020 0%, #FF5100 100%)"
                              : "rgba(255, 255, 255, 0.16)",
                          boxShadow:
                            idx >= 4
                              ? "0 0 24px rgba(255, 81, 0, 0.35)"
                              : "none",
                        }}
                      />
                      <span className="text-[10px] font-mono text-[#A1A1A1]">
                        M0{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Floating KPI Strip */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div className="rounded-2xl border border-white/10 bg-[#080808] p-3.5">
                    <div className="text-[10px] uppercase tracking-wider text-[#A1A1A1]">
                      Traffic &amp; SEO
                    </div>
                    <div className="mt-1 font-display text-lg font-semibold text-white">
                      Tracked
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#080808] p-3.5">
                    <div className="text-[10px] uppercase tracking-wider text-[#A1A1A1]">
                      Commerce &amp; Leads
                    </div>
                    <div className="mt-1 font-display text-lg font-semibold text-[#FF7020]">
                      Real-Time
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#080808] p-3.5">
                    <div className="text-[10px] uppercase tracking-wider text-[#A1A1A1]">
                      Ad Attribution
                    </div>
                    <div className="mt-1 font-display text-lg font-semibold text-white">
                      Transparent
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
