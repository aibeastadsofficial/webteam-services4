"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function OrangeTransitionSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const card = cardRef.current;
    const text = textRef.current;
    if (!wrapper || !card || !text) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top 75%",
          end: "bottom 20%",
          scrub: 0.8,
        },
      });

      tl.fromTo(
        card,
        {
          scale: 0.72,
          rotate: -14,
          borderRadius: "2.25rem",
        },
        {
          scale: 1,
          rotate: 0,
          borderRadius: "2.5rem",
          duration: 0.45,
          ease: "power2.out",
        }
      ).to(
        card,
        {
          scale: 3.4,
          rotate: 12,
          borderRadius: "0rem",
          duration: 0.55,
          ease: "power2.inOut",
        },
        0.5
      );

      tl.fromTo(
        text,
        { opacity: 0.85, y: 18 },
        { opacity: 1, y: 0, duration: 0.4 },
        0
      ).to(
        text,
        { opacity: 0, scale: 0.9, duration: 0.25 },
        0.72
      );
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      data-nav-theme="light"
      className="relative h-[95vh] min-h-[620px] overflow-hidden bg-gradient-to-b from-[#F5F5F5] via-[#F5F5F5] to-[#080808] flex items-center justify-center px-5"
    >
      {/* Ambient Soft Orange Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#FF5100]/30 blur-[120px]"
      />

      {/* Signature Floating Orange Square Card */}
      <div
        ref={cardRef}
        className="relative z-10 flex h-72 w-72 sm:h-96 sm:w-96 flex-col items-center justify-center rounded-[2.25rem] bg-orange-card p-8 text-center text-white shadow-[0_40px_110px_-15px_rgba(255,81,0,0.65)] will-change-transform"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[1.75rem] border border-white/25"
        />

        <div ref={textRef} className="relative z-10 flex flex-col items-center gap-5">
          {/* WEBTEAMSERVICES Brand Symbol */}
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#080808]/25 border border-white/25 backdrop-blur-md shadow-inner">
            <svg viewBox="0 0 48 48" className="h-9 w-9 text-white" fill="none">
              <path
                d="M8 14L17.5 34L24 21L30.5 34L40 14"
                stroke="currentColor"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/85">
              WEBTEAMSERVICES
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-white">
              Beyond Technology.
              <span className="block font-light text-white/95">
                Built for Growth.
              </span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
