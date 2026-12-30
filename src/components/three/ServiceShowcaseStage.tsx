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
} from "./ScreenTextures";

export type ShowcaseVariant =
  | "web"
  | "seo"
  | "app"
  | "mobile"
  | "ecommerce"
  | "ai-video"
  | "software"
  | "marketing"
  | "ring"
  | "about"
  | "technologies";

function LaptopStage({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const satellitesRef = useRef<THREE.Group>(null);

  const webTex = useMemo(() => createWidescreenWebsiteTexture("web"), []);
  const appTex = useMemo(() => createScreenTexture("hero"), []);
  useEffect(() => {
    return () => {
      webTex.dispose();
      appTex.dispose();
    };
  }, [webTex, appTex]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(t * 0.35) * 0.28 + (scrollProgress - 0.5) * 0.85;
    }
    if (lidRef.current) {
      const openAngle = THREE.MathUtils.lerp(
        -0.1,
        -Math.PI * 0.56,
        Math.min(1, Math.max(0.25, scrollProgress * 1.15 + 0.35))
      );
      lidRef.current.rotation.x = THREE.MathUtils.lerp(
        lidRef.current.rotation.x,
        openAngle,
        0.08
      );
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y = t * 0.22;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      <RoundedBox args={[2.8, 0.1, 1.9]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color="#1A1A1A" metalness={0.88} roughness={0.22} />
      </RoundedBox>
      <mesh position={[0, 0.055, -0.1]}>
        <boxGeometry args={[2.3, 0.01, 0.95]} />
        <meshStandardMaterial color="#080808" roughness={0.6} />
      </mesh>

      <group ref={lidRef} position={[0, 0.05, -0.92]}>
        <group position={[0, 0, 0.92]}>
          <RoundedBox args={[2.76, 0.07, 1.86]} radius={0.03} smoothness={4}>
            <meshStandardMaterial
              color="#222222"
              metalness={0.9}
              roughness={0.2}
            />
          </RoundedBox>
          <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.56, 1.66]} />
            <meshPhysicalMaterial map={webTex} roughness={0.12} clearcoat={1} />
          </mesh>
        </group>
      </group>

      <group ref={satellitesRef}>
        {[
          [-2.0, 0.95, 0.3],
          [2.0, 1.15, -0.25],
          [1.75, -0.15, 0.85],
        ].map(([x, y, z], idx) => (
          <Float key={idx} speed={1.4 + idx * 0.3} floatIntensity={0.25}>
            <mesh position={[x, y, z]} rotation={[0, -x * 0.25, 0]}>
              <boxGeometry args={[0.92, 0.64, 0.03]} />
              <meshPhysicalMaterial
                map={idx % 2 === 0 ? appTex : webTex}
                transparent
                opacity={0.92}
                roughness={0.1}
                clearcoat={1}
              />
            </mesh>
          </Float>
        ))}
      </group>

      <ContactShadows
        position={[0, -0.75, 0]}
        opacity={0.36}
        scale={7}
        blur={2.5}
        color="#FF5100"
      />
    </group>
  );
}

function SeoDashboardStage({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const seoTex = useMemo(() => createWidescreenWebsiteTexture("seo"), []);
  useEffect(() => () => seoTex.dispose(), [seoTex]);

  const bars = [0.65, 0.95, 0.85, 1.25, 1.55, 1.85];

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(t * 0.4) * 0.25 + (scrollProgress - 0.5) * 0.6;
      groupRef.current.rotation.x = Math.cos(t * 0.3) * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.3} floatIntensity={0.2}>
        <mesh position={[0, 0.05, -0.25]}>
          <boxGeometry args={[3.4, 2.2, 0.06]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transparent
            opacity={0.22}
            transmission={0.75}
            roughness={0.08}
            ior={1.45}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, 0.05, -0.21]}>
          <planeGeometry args={[3.2, 2.02]} />
          <meshBasicMaterial map={seoTex} transparent opacity={0.9} />
        </mesh>
      </Float>

      <group position={[-1.1, -0.78, 0.25]}>
        {bars.map((height, idx) => {
          const factor = 0.55 + Math.min(1, scrollProgress + 0.3) * 0.45;
          const h = height * factor;
          return (
            <mesh key={idx} position={[idx * 0.44, h / 2, 0]}>
              <boxGeometry args={[0.24, h, 0.24]} />
              <meshStandardMaterial
                color={idx > 3 ? "#FF7020" : "#FF5100"}
                emissive={idx > 3 ? "#FF7020" : "#FF5100"}
                emissiveIntensity={0.5}
                metalness={0.35}
                roughness={0.2}
              />
            </mesh>
          );
        })}
      </group>

      <ContactShadows
        position={[0, -1.55, 0]}
        opacity={0.38}
        scale={7}
        blur={2.4}
        color="#FF5100"
      />
    </group>
  );
}

function MultiPhoneStage({
  kind,
  scrollProgress,
}: {
  kind: "app" | "mobile" | "ecommerce";
  scrollProgress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const texA = useMemo(() => createScreenTexture("mobile"), []);
  const texB = useMemo(
    () =>
      createWidescreenWebsiteTexture(
        kind === "ecommerce" ? "ecommerce" : "app"
      ),
    [kind]
  );
  useEffect(() => {
    return () => {
      texA.dispose();
      texB.dispose();
    };
  }, [texA, texB]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(t * 0.35) * 0.28 + (scrollProgress - 0.5) * 0.85;
    }
  });

  if (kind === "ecommerce") {
    return (
      <group ref={groupRef}>
        <Float speed={1.4} floatIntensity={0.22}>
          <RoundedBox args={[2.9, 1.85, 0.09]} radius={0.08} smoothness={5}>
            <meshStandardMaterial color="#181818" metalness={0.88} roughness={0.18} />
          </RoundedBox>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[2.72, 1.68]} />
            <meshPhysicalMaterial map={texB} roughness={0.12} clearcoat={1} />
          </mesh>

          <mesh position={[1.3, -0.42, 0.45]} rotation={[0, -0.25, 0]}>
            <boxGeometry args={[1.38, 0.9, 0.04]} />
            <meshPhysicalMaterial
              color="#FF5100"
              transparent
              opacity={0.38}
              transmission={0.68}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[1.3, -0.42, 0.475]} rotation={[0, -0.25, 0]}>
            <planeGeometry args={[1.26, 0.78]} />
            <meshBasicMaterial map={texB} transparent opacity={0.92} />
          </mesh>
        </Float>
      </group>
    );
  }

  const phones = [
    {
      pos: [-1.35, -0.1, -0.35] as [number, number, number],
      rot: [0.06, 0.35, -0.06] as [number, number, number],
    },
    {
      pos: [0, 0.15, 0.35] as [number, number, number],
      rot: [-0.04, 0, 0] as [number, number, number],
    },
    {
      pos: [1.35, -0.15, -0.35] as [number, number, number],
      rot: [0.06, -0.35, 0.06] as [number, number, number],
    },
  ];

  return (
    <group ref={groupRef}>
      {phones.map((p, i) => (
        <Float key={i} speed={1.4 + i * 0.2} floatIntensity={0.25}>
          <group position={p.pos} rotation={p.rot}>
            <RoundedBox args={[1.18, 2.36, 0.13]} radius={0.14} smoothness={5}>
              <meshStandardMaterial
                color={i === 1 ? "#242424" : "#141414"}
                metalness={0.88}
                roughness={0.18}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.07]}>
              <planeGeometry args={[1.05, 2.18]} />
              <meshPhysicalMaterial
                map={texA}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

function MarketingStage({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const mktTex = useMemo(() => createWidescreenWebsiteTexture("marketing"), []);
  useEffect(() => () => mktTex.dispose(), [mktTex]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(t * 0.4) * 0.25 + (scrollProgress - 0.5) * 0.7;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} floatIntensity={0.25}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.7, 1.78, 0.08]} />
          <meshPhysicalMaterial map={mktTex} roughness={0.12} clearcoat={1} />
        </mesh>
        <mesh position={[1.45, 0.55, 0.45]} rotation={[0, -0.3, 0]}>
          <boxGeometry args={[1.05, 0.85, 0.05]} />
          <meshPhysicalMaterial
            color="#FF5100"
            transparent
            opacity={0.78}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[-1.4, -0.45, 0.4]} rotation={[0, 0.3, 0]}>
          <torusGeometry args={[0.42, 0.09, 16, 48]} />
          <meshStandardMaterial
            color="#FF7020"
            emissive="#FF5100"
            emissiveIntensity={0.95}
          />
        </mesh>
      </Float>
    </group>
  );
}

function GlowingRingGlb() {
  const { scene } = useGLTF("/models/wts-ring.glb");
  const cloned = useMemo(() => {
    const copy = scene.clone();
    copy.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = new THREE.MeshStandardMaterial({
          color: "#FF7020",
          emissive: "#FF5100",
          emissiveIntensity: 1.25,
          metalness: 0.78,
          roughness: 0.14,
        });
      }
    });
    return copy;
  }, [scene]);
  return <primitive object={cloned} scale={1.12} />;
}

function AboutSculptureStage({
  scrollProgress,
}: {
  scrollProgress: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.25 + scrollProgress * 1.0;
      ref.current.rotation.z = Math.sin(t * 0.3) * 0.15;
    }
    if (orbRef.current) {
      orbRef.current.rotation.x = t * 0.4;
    }
  });

  return (
    <group ref={ref}>
      <Float speed={1.5} floatIntensity={0.3}>
        <mesh>
          <torusKnotGeometry args={[1.05, 0.28, 128, 24]} />
          <meshPhysicalMaterial
            color="#1A1A1A"
            metalness={0.85}
            roughness={0.14}
            clearcoat={1}
          />
        </mesh>
        <mesh ref={orbRef}>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial
            color="#FF5100"
            emissive="#FF5100"
            emissiveIntensity={1.1}
            wireframe
          />
        </mesh>
      </Float>
      <ContactShadows
        position={[0, -1.9, 0]}
        opacity={0.32}
        scale={6}
        blur={2.4}
        color="#FF5100"
      />
    </group>
  );
}

function CinematicRingStage({
  scrollProgress,
}: {
  scrollProgress: number;
}) {
  const ringRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.y = t * 0.24 + scrollProgress * 1.2;
      ringRef.current.rotation.x = Math.sin(t * 0.35) * 0.14;
    }
  });

  return (
    <>
      <group ref={ringRef} position={[0, 0.22, 0]}>
        <Suspense fallback={null}>
          <GlowingRingGlb />
        </Suspense>
        <mesh>
          <torusGeometry args={[2.08, 0.022, 20, 110]} />
          <meshBasicMaterial color="#FF7020" transparent opacity={0.88} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.25, 0.008, 12, 96]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.35} />
        </mesh>
      </group>

      <Sparkles
        count={44}
        scale={7}
        size={2.2}
        speed={0.3}
        color="#FF7020"
        opacity={0.55}
      />
    </>
  );
}

export default function ServiceShowcaseStage({
  variant,
  scrollProgress = 0.5,
  theme = "dark",
  className = "",
}: {
  variant: ShowcaseVariant;
  scrollProgress?: number;
  theme?: "light" | "dark";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { inView, canUseWebGL, isMobile } = useViewportPerformance(containerRef);

  return (
    <div
      ref={containerRef}
      className={`relative h-[320px] sm:h-[420px] lg:h-[480px] w-full select-none touch-pan-y ${className}`}
    >
      {canUseWebGL && !isMobile ? (
        <Canvas
          dpr={[1, 1.65]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0.2, 5.6], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <StudioEnvironment theme={theme} />
          {variant === "web" ? (
            <LaptopStage scrollProgress={scrollProgress} />
          ) : variant === "seo" ? (
            <SeoDashboardStage scrollProgress={scrollProgress} />
          ) : variant === "app" || variant === "mobile" || variant === "ecommerce" ? (
            <MultiPhoneStage kind={variant} scrollProgress={scrollProgress} />
          ) : variant === "marketing" ? (
            <MarketingStage scrollProgress={scrollProgress} />
          ) : variant === "ring" || variant === "technologies" ? (
            <CinematicRingStage scrollProgress={scrollProgress} />
          ) : (
            <AboutSculptureStage scrollProgress={scrollProgress} />
          )}
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6">
          <div className="flex h-60 w-60 items-center justify-center rounded-3xl border border-[#FF5100]/35 bg-[#121212] text-white shadow-[0_24px_60px_-15px_rgba(255,81,0,0.4)]">
            <div className="text-center space-y-2 px-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#FF7020]">
                WEBTEAMSERVICES
              </span>
              <p className="font-display text-xl font-medium capitalize">
                {variant.replace("-", " ")} 3D Stage
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
