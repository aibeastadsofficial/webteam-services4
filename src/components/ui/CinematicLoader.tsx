"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type IntroPhase = "pulse" | "collapse" | "title";

export function CinematicLoader({ agencyName }: { agencyName: string }) {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<IntroPhase>("pulse");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const seen = sessionStorage.getItem("wts_orange_intro_seen");
    if (seen) return;

    setVisible(true);
    sessionStorage.setItem("wts_orange_intro_seen", "1");

    const t1 = setTimeout(() => setPhase("collapse"), 550);
    const t2 = setTimeout(() => setPhase("title"), 980);
    const t3 = setTimeout(() => setVisible(false), 2350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const skipIntro = () => {
    sessionStorage.setItem("wts_orange_intro_seen", "1");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="wts-cinematic-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#080808] text-white px-4"
        >
          {/* Ambient Orange Radial Glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.25, scale: 0.55 }}
            animate={{
              opacity: phase === "title" ? 0.65 : phase === "collapse" ? 0.25 : 0.85,
              scale: phase === "title" ? 1.55 : phase === "collapse" ? 0.35 : 1.1,
            }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[72vmin] w-[72vmin] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,81,0,0.62) 0%, rgba(255,112,32,0.32) 45%, rgba(140,36,0,0.22) 70%, transparent 100%)",
            }}
          />

          <AnimatePresence>
            {phase !== "title" ? (
              <motion.div
                key="intro-orange-cube"
                aria-hidden="true"
                initial={{ scale: 0.3, rotate: -18, opacity: 0 }}
                animate={{
                  scale: phase === "collapse" ? 0 : 1,
                  rotate: phase === "collapse" ? 45 : 0,
                  opacity: phase === "collapse" ? 0 : 1,
                }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-28 w-28 sm:h-36 sm:w-36 items-center justify-center rounded-3xl bg-orange-card shadow-[0_0_80px_rgba(255,81,0,0.6)]"
              >
                <svg
                  viewBox="0 0 64 64"
                  className="h-14 w-14 text-white"
                  fill="none"
                >
                  <path
                    d="M12 20L24 44L32 28L40 44L52 20"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {phase === "title" ? (
            <motion.div
              key="intro-wordmark"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none flex flex-col items-center justify-center text-center"
            >
              <h1 className="font-display text-4xl sm:text-6xl lg:text-8xl font-semibold tracking-[-0.04em] text-white">
                {agencyName}
              </h1>
              <p className="mt-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.32em] text-[#FF7020]">
                Technology · Creativity · Digital Growth
              </p>
            </motion.div>
          ) : null}

          <button
            type="button"
            onClick={skipIntro}
            className="absolute bottom-8 right-8 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-[#A1A1A1] backdrop-blur-md transition hover:border-[#FF5100] hover:text-white"
          >
            Skip Intro
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
