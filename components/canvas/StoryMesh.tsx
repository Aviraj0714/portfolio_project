"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function StoryMesh() {
  const group = useRef<THREE.Group>(null);
  const parallaxGroup = useRef<THREE.Group>(null);

  // Generate 20 floating shards (abstract monoliths)
  const shards = useMemo(() => {
    return Array.from({ length: 20 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 15,
      ] as [number, number, number],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ] as [number, number, number],
      scale: 1 + Math.random() * 2.5,
    }));
  }, []);

  // Setup GSAP ScrollTrigger animations
  useGSAP(() => {
    if (!group.current) return;

    // Scroll-based narrative animation
    gsap.to(group.current.rotation, {
      y: Math.PI * 2,
      x: Math.PI / 4,
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Smooth scrubbing
      },
    });

    gsap.to(group.current.position, {
      y: 8,
      z: 5,
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      },
    });
  });

  // Mouse Parallax & Continuous floating
  useFrame((state, delta) => {
    if (group.current) {
      // Subtle continuous rotation
      group.current.rotation.y += delta * 0.05;
      group.current.position.y += Math.sin(state.clock.elapsedTime * 0.5) * 0.002;
    }

    if (parallaxGroup.current) {
      // Mouse Parallax: target rotation based on normalized pointer coordinates
      const targetX = (state.pointer.x * Math.PI) / 10;
      const targetY = (state.pointer.y * Math.PI) / 10;
      
      // Lerp for smooth ease-out feel
      parallaxGroup.current.rotation.x = THREE.MathUtils.lerp(
        parallaxGroup.current.rotation.x,
        targetY,
        0.05
      );
      parallaxGroup.current.rotation.y = THREE.MathUtils.lerp(
        parallaxGroup.current.rotation.y,
        targetX,
        0.05
      );
    }
  });

  return (
    <group ref={parallaxGroup}>
      <group ref={group}>
        {shards.map((shard, i) => (
          <mesh
            key={i}
            position={shard.position}
            rotation={shard.rotation}
            scale={shard.scale}
          >
            {/* A faceted abstract shape */}
            <octahedronGeometry args={[1, 0]} />
            
            {/* Enhanced Glass-like material */}
            <meshPhysicalMaterial
              color="#0b0c0f" // --bg-elevated
              emissive="#0a0b0e"
              roughness={0.05}
              metalness={0.9}
              transmission={1} // Glass effect
              thickness={2.5}
              ior={1.6}
              clearcoat={1}
              clearcoatRoughness={0.1}
              envMapIntensity={2}
              attenuationColor="#5b8cff" // Subtle tint from the primary accent
              attenuationDistance={10}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
