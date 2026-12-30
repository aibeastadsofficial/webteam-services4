"use client";

import { useEffect, useState } from "react";
import { Environment, Lightformer } from "@react-three/drei";

export function useViewportPerformance(
  ref: React.RefObject<HTMLElement | null>
): {
  inView: boolean;
  canUseWebGL: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
} {
  const [inView, setInView] = useState(true);
  const [canUseWebGL, setCanUseWebGL] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 767px)");
    setReducedMotion(mq.matches);
    setIsMobile(mobileMq.matches);

    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    mobileMq.addEventListener("change", onMobileChange);

    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      const lowCores =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2;
      setCanUseWebGL(Boolean(gl) && !lowCores && !mq.matches);
    } catch {
      setCanUseWebGL(false);
    }

    return () => {
      mq.removeEventListener("change", onChange);
      mobileMq.removeEventListener("change", onMobileChange);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);

  return { inView, canUseWebGL, reducedMotion, isMobile };
}

export function StudioEnvironment({
  theme = "dark",
}: {
  theme?: "light" | "dark";
}) {
  return (
    <>
      <ambientLight intensity={theme === "dark" ? 0.45 : 0.85} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={theme === "dark" ? 1.55 : 1.75}
        color="#FFFFFF"
      />
      <pointLight
        position={[4.5, -2.5, 3.5]}
        intensity={theme === "dark" ? 3.2 : 1.6}
        color="#FF5100"
      />
      <pointLight
        position={[-4.5, 3.2, 4]}
        intensity={theme === "dark" ? 1.6 : 1.2}
        color="#FF7020"
      />
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={theme === "dark" ? 3.6 : 4.0}
            color="#FFFFFF"
            scale={7}
            position={[0, 5, -9]}
          />
          <Lightformer
            form="rect"
            intensity={theme === "dark" ? 3.4 : 2.2}
            color="#FF5100"
            scale={[9, 4, 1]}
            position={[6, -2, 3]}
          />
          <Lightformer
            form="rect"
            intensity={theme === "dark" ? 2.2 : 1.8}
            color="#FF7020"
            scale={[8, 3, 1]}
            position={[-6, 2, 4]}
          />
          <Lightformer
            form="ring"
            intensity={1.6}
            color="#FFFFFF"
            scale={6}
            position={[0, -4, 4]}
          />
        </group>
      </Environment>
    </>
  );
}
