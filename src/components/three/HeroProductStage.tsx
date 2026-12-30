"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  RoundedBox,
  Sparkles,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { StudioEnvironment, useViewportPerformance } from "./StudioEnvironment";
import {
  createScreenTexture,
  createWidescreenWebsiteTexture,
  type ScreenKind,
} from "./ScreenTextures";

function RingGlbMesh({ color }: { color: string }) {
  const { scene } = useGLTF("/models/wts-ring.glb");
  const cloned = useMemo(() => {
    const copy = scene.clone();
    copy.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 1.05,
          metalness: 0.78,
          roughness: 0.18,
        });
      }
    });
    return copy;
  }, [scene, color]);

  return <primitive object={cloned} scale={1.16} />;
}

useGLTF.preload("/models/wts-ring.glb");

function HeroComposite({
  screenKind,
  scrollProgress,
  theme,
  pointerOffset,
}: {
  screenKind: ScreenKind;
  scrollProgress: number;
  theme: "light" | "dark";
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringGroupRef = useRef<THREE.Group>(null);
  const phoneRef = useRef<THREE.Group>(null);
  const dashboardRef = useRef<THREE.Group>(null);
  const codeBlockRef = useRef<THREE.Mesh>(null);

  const laptopTexture = useMemo(
    () => createWidescreenWebsiteTexture(screenKind),
    [screenKind]
  );
  const phoneTexture = useMemo(() => createScreenTexture("mobile"), []);
  const dashTexture = useMemo(
    () => createWidescreenWebsiteTexture("software"),
    []
  );

  useEffect(() => {
    return () => {
      laptopTexture.dispose();
      phoneTexture.dispose();
      dashTexture.dispose();
    };
  }, [laptopTexture, phoneTexture, dashTexture]);

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime();
    const targetRotY =
      Math.sin(t * 0.4) * 0.24 +
      scrollProgress * 0.85 +
      pointerOffset.current.x * 0.42;
    const targetRotX =
      Math.sin(t * 0.48) * 0.06 +
      scrollProgress * 0.2 +
      pointerOffset.current.y * 0.22;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.07
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.07
      );
    }

    if (ringGroupRef.current) {
      ringGroupRef.current.rotation.z = t * 0.22;
      ringGroupRef.current.rotation.x =
        Math.PI * 0.38 + Math.sin(t * 0.38) * 0.1;
      ringGroupRef.current.rotation.y = -t * 0.14;
    }

    if (phoneRef.current) {
      phoneRef.current.position.y = -0.35 + Math.sin(t * 1.15) * 0.08;
    }

    if (dashboardRef.current) {
      dashboardRef.current.position.z = 0.65 + Math.sin(t * 0.85) * 0.06;
    }

    if (codeBlockRef.current) {
      codeBlockRef.current.rotation.y = t * 0.55;
      codeBlockRef.current.rotation.x = t * 0.3;
    }

    const camX = Math.sin(scrollProgress * Math.PI * 0.45) * 0.6;
    const camZ = 6.5 - scrollProgress * 0.55;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.06);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <group ref={groupRef}>
        <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.22}>
          {/* 1. Floating Laptop Displaying Modern Website */}
          <group position={[-0.12, 0.15, -0.08]} rotation={[0.06, 0.14, 0]}>
            {/* Lid */}
            <RoundedBox args={[3.15, 1.98, 0.08]} radius={0.07} smoothness={5}>
              <meshStandardMaterial
                color="#1E1E1E"
                metalness={0.88}
                roughness={0.2}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.048]}>
              <planeGeometry args={[2.98, 1.82]} />
              <meshPhysicalMaterial
                map={laptopTexture}
                roughness={0.1}
                metalness={0.04}
                clearcoat={1}
                clearcoatRoughness={0.06}
              />
            </mesh>
            {/* Laptop Base Deck */}
            <RoundedBox
              args={[3.18, 0.08, 1.65]}
              radius={0.03}
              smoothness={4}
              position={[0, -1.03, 0.78]}
              rotation={[0.08, 0, 0]}
            >
              <meshStandardMaterial
                color="#1A1A1A"
                metalness={0.86}
                roughness={0.24}
              />
            </RoundedBox>
          </group>

          {/* 2. Floating Smartphone Displaying Mobile App */}
          <group
            ref={phoneRef}
            position={[-1.65, -0.35, 0.72]}
            rotation={[-0.04, 0.34, -0.06]}
          >
            <RoundedBox args={[0.92, 1.82, 0.09]} radius={0.12} smoothness={5}>
              <meshStandardMaterial
                color="#181818"
                metalness={0.9}
                roughness={0.16}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.05]}>
              <planeGeometry args={[0.82, 1.68]} />
              <meshPhysicalMaterial
                map={phoneTexture}
                roughness={0.1}
                clearcoat={1}
              />
            </mesh>
          </group>

          {/* 3. Interactive Software Dashboard Glass Panel */}
          <group
            ref={dashboardRef}
            position={[1.38, -0.25, 0.65]}
            rotation={[0, -0.28, 0]}
          >
            <RoundedBox args={[1.48, 0.96, 0.04]} radius={0.06} smoothness={4}>
              <meshPhysicalMaterial
                color="#FFFFFF"
                transparent
                opacity={0.24}
                transmission={0.7}
                thickness={0.35}
                roughness={0.08}
                ior={1.45}
                clearcoat={1}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.025]}>
              <planeGeometry args={[1.36, 0.85]} />
              <meshBasicMaterial map={dashTexture} transparent opacity={0.92} />
            </mesh>
          </group>

          {/* 4. Floating Orange Code Node & Accent Emblem */}
          <mesh ref={codeBlockRef} position={[1.45, 1.02, 0.38]}>
            <octahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial
              color="#FF5100"
              emissive="#FF5100"
              emissiveIntensity={1.5}
              metalness={0.35}
              roughness={0.15}
            />
          </mesh>

          <mesh position={[-1.42, 0.98, 0.28]} rotation={[0.4, 0.5, 0.2]}>
            <boxGeometry args={[0.34, 0.34, 0.34]} />
            <meshPhysicalMaterial
              color="#FF7020"
              transparent
              opacity={0.62}
              transmission={0.55}
              roughness={0.12}
              clearcoat={1}
            />
          </mesh>
        </Float>

        {/* Orbital Glowing Orange Ring */}
        <group ref={ringGroupRef}>
          <Suspense fallback={null}>
            <RingGlbMesh color="#FF5100" />
          </Suspense>
          <mesh scale={1.18}>
            <torusGeometry args={[1.95, 0.014, 16, 96]} />
            <meshBasicMaterial color="#FF7020" transparent opacity={0.6} />
          </mesh>
        </group>
      </group>

      <Sparkles
        count={42}
        scale={6.8}
        size={2.2}
        speed={0.35}
        color="#FF7020"
        opacity={0.65}
      />

      <ContactShadows
        position={[0, -2.0, 0]}
        opacity={theme === "dark" ? 0.65 : 0.28}
        scale={9}
        blur={2.5}
        far={4}
        color="#FF5100"
      />
    </>
  );
}

export default function HeroProductStage({
  screenKind = "hero",
  scrollProgress = 0,
  theme = "dark",
  className = "",
}: {
  screenKind?: ScreenKind;
  scrollProgress?: number;
  theme?: "light" | "dark";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const { inView, canUseWebGL, isMobile } = useViewportPerformance(containerRef);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerOffset.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerOffset.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative h-[370px] sm:h-[460px] lg:h-[570px] w-full select-none touch-pan-y ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,81,0,0.34) 0%, rgba(140,36,0,0.18) 55%, transparent 78%)",
        }}
      />

      {canUseWebGL && !isMobile ? (
        <Canvas
          dpr={[1, 1.75]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0.12, 6.5], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <StudioEnvironment theme={theme} />
          <HeroComposite
            screenKind={screenKind}
            scrollProgress={scrollProgress}
            theme={theme}
            pointerOffset={pointerOffset}
          />
        </Canvas>
      ) : (
        /* Lightweight Mobile & Reduced-Motion Floating Composition */
        <div className="relative flex h-full w-full items-center justify-center p-4">
          <div className="relative w-full max-w-[340px] sm:max-w-[400px]">
            {/* Floating Laptop Mockup */}
            <div className="rounded-2xl border border-white/15 bg-[#121212]/90 p-4 shadow-[0_24px_60px_-15px_rgba(255,81,0,0.35)] backdrop-blur-xl">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#FF5100]" />
                  <span className="h-2 w-2 rounded-full bg-[#FF7020]" />
                  <span className="h-2 w-2 rounded-full bg-white/30" />
                </div>
                <span className="text-[10px] font-mono text-[#A1A1A1]">
                  webteamservices.dev
                </span>
              </div>
              <div className="pt-4 space-y-2.5">
                <span className="inline-block rounded-full bg-[#FF5100]/20 px-2.5 py-1 text-[10px] font-semibold text-[#FF7020]">
                  IT &amp; SOFTWARE
                </span>
                <p className="font-display text-lg font-medium text-white">
                  Full-Stack Web, Mobile &amp; Cloud Systems
                </p>
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="h-12 rounded-xl bg-white/5 border border-white/10 p-2">
                    <div className="h-1.5 w-8 rounded bg-[#FF5100]" />
                  </div>
                  <div className="h-12 rounded-xl bg-white/5 border border-white/10 p-2">
                    <div className="h-1.5 w-10 rounded bg-[#FF7020]" />
                  </div>
                  <div className="h-12 rounded-xl bg-white/5 border border-white/10 p-2">
                    <div className="h-1.5 w-7 rounded bg-white/50" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Smartphone Chip */}
            <div className="absolute -bottom-5 -left-2 w-36 rounded-2xl border border-[#FF5100]/40 bg-[#080808]/95 p-3 shadow-2xl backdrop-blur-xl">
              <div className="text-[9px] font-semibold uppercase tracking-wider text-[#FF7020]">
                Mobile App
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                iOS &amp; Android
              </div>
            </div>

            {/* Floating Code Token */}
            <div className="absolute -top-4 -right-2 rounded-xl border border-white/15 bg-[#161616]/95 px-3 py-2 font-mono text-[10px] text-[#FF7020] shadow-xl">
              &lt;Scale3D /&gt;
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
