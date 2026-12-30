"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useViewportPerformance } from "@/components/three/StudioEnvironment";

function OrangeParticleField({
  pointerOffset,
  scrollProgress,
}: {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgress: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const count = 1800;

  const { positions, colors, linePositions } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color("#FF5100");
    const c2 = new THREE.Color("#FF7020");
    const c3 = new THREE.Color("#FFFFFF");

    // Deterministic spherical / galaxy distribution
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const t = (i / count) * Math.PI * 24;
      const radius = 0.65 + ((i * 7919) % 1000) / 1000 * 4.4;
      const phi = Math.acos(1 - (2 * ((i * 3571) % 1000)) / 1000);

      pos[i3] = radius * Math.sin(phi) * Math.cos(t);
      pos[i3 + 1] = radius * Math.cos(phi) * 0.68;
      pos[i3 + 2] = radius * Math.sin(phi) * Math.sin(t);

      const mixColor = i % 9 === 0 ? c3 : i % 2 === 0 ? c1 : c2;
      col[i3] = mixColor.r;
      col[i3 + 1] = mixColor.g;
      col[i3 + 2] = mixColor.b;
    }

    // Network connecting lines between nearby hub nodes
    const linePts: number[] = [];
    const hubCount = 72;
    for (let i = 0; i < hubCount; i++) {
      const a = i * 19;
      const b = ((i + 7) % hubCount) * 19;
      linePts.push(
        pos[a * 3],
        pos[a * 3 + 1],
        pos[a * 3 + 2],
        pos[b * 3],
        pos[b * 3 + 1],
        pos[b * 3 + 2]
      );
    }

    return {
      positions: pos,
      colors: col,
      linePositions: new Float32Array(linePts),
    };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const rotY =
      t * 0.065 + scrollProgress * 1.1 + pointerOffset.current.x * 0.35;
    const rotX =
      Math.sin(t * 0.15) * 0.08 + pointerOffset.current.y * 0.22;

    if (pointsRef.current) {
      pointsRef.current.rotation.y = THREE.MathUtils.lerp(
        pointsRef.current.rotation.y,
        rotY,
        0.05
      );
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        rotX,
        0.05
      );
    }

    if (linesRef.current) {
      linesRef.current.rotation.y = pointsRef.current?.rotation.y ?? rotY;
      linesRef.current.rotation.x = pointsRef.current?.rotation.x ?? rotX;
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 2.2) * 0.08;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      {/* Glowing Central Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshBasicMaterial color="#FF7020" />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.68, 32, 32]} />
        <meshBasicMaterial color="#FF5100" transparent opacity={0.18} />
      </mesh>

      {/* Thousands of Orange & White Digital Particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.042}
          vertexColors
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Connecting Digital Network Lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#FF5100"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

export default function ParticleNetworkCanvas({
  scrollProgress = 0,
}: {
  scrollProgress?: number;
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

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerOffset.current = { x: 0, y: 0 };
      }}
      className="absolute inset-0"
    >
      {canUseWebGL && !isMobile ? (
        <Canvas
          dpr={[1, 1.5]}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0, 6.2], fov: 48 }}
          gl={{ antialias: true, alpha: true }}
        >
          <OrangeParticleField
            pointerOffset={pointerOffset}
            scrollProgress={scrollProgress}
          />
        </Canvas>
      ) : (
        /* Lightweight Mobile & Reduced-Motion Particle Fallback */
        <div className="relative h-full w-full overflow-hidden">
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-56 rounded-full blur-3xl animate-pulse"
            style={{
              background:
                "radial-gradient(circle, rgba(255,81,0,0.65) 0%, rgba(140,36,0,0.25) 60%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(#FF7020 1.25px, transparent 1.25px)",
              backgroundSize: "34px 34px",
            }}
          />
        </div>
      )}
    </div>
  );
}
