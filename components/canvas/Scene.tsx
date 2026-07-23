"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Preload } from "@react-three/drei";
import StoryMesh from "./StoryMesh";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import Loader from "@/components/Loader"; // 👈 Import the Loader component

function DynamicLighting() {
  const lightGroup = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (lightGroup.current) {
      // Orbiting lights for a cinematic nebula feel
      const t = state.clock.elapsedTime * 0.2;
      lightGroup.current.rotation.y = t;
      lightGroup.current.rotation.z = Math.sin(t) * 0.5;
    }
  });

  return (
    <group ref={lightGroup}>
      {/* Primary Accent (Electric Indigo) */}
      <pointLight position={[8, 5, 5]} intensity={2.5} color="#5B8CFF" distance={20} />
      {/* Secondary Accent (Teal) */}
      <pointLight position={[-8, -5, -5]} intensity={1.5} color="#7CF5D0" distance={20} />
      {/* Soft warm fill light */}
      <pointLight position={[0, 10, -10]} intensity={0.5} color="#ffffff" distance={30} />
    </group>
  );
}

export default function Scene() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-bg-void">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: false, toneMapping: THREE.ACESFilmicToneMapping }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#050506"]} /> {/* var(--bg-void) */}

        <ambientLight intensity={0.1} />
        <DynamicLighting />

        <Suspense fallback={null}>
          <StoryMesh />
          <Environment preset="city" />
          <Preload all />
        </Suspense>

        {/* 👉 Render the Loader inside the Canvas so useProgress works */}
        <Loader />
      </Canvas>
    </div>
  );
}
