"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button'], input, select, textarea");
      setActive(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9990] hidden lg:block transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x - (active ? 18 : 10)}px, ${pos.y - (active ? 18 : 10)}px, 0)`,
      }}
    >
      <div
        className={`rounded-full border transition-all duration-200 ${
          active
            ? "h-9 w-9 border-[#FF5100] bg-[#FF5100]/12 shadow-[0_0_24px_rgba(255,81,0,0.45)]"
            : "h-5 w-5 border-[#FF5100]/55 bg-transparent"
        }`}
      />
    </div>
  );
}
