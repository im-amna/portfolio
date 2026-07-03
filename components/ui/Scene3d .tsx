"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function FloatingShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.15;
    meshRef.current.rotation.y += delta * 0.22;
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.3;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.7, 1]} />
      <meshStandardMaterial
        color="#3B82F6"
        wireframe
        emissive="#34D399"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

function InnerCore() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y -= delta * 0.3;
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.3;
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[0.55, 0]} />
      <meshStandardMaterial
        color="#34D399"
        emissive="#34D399"
        emissiveIntensity={0.6}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

function FloatingParticles() {
  const groupRef = useRef<THREE.Group>(null);
  const count = 36;

  const positions = useMemo(
    () =>
      Array.from({ length: count }, () => [
        (Math.random() - 0.5) * 6.5,
        (Math.random() - 0.5) * 6.5,
        (Math.random() - 0.5) * 4,
      ] as [number, number, number]),
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.04;
  });

  return (
    <group ref={groupRef}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshBasicMaterial color={i % 2 === 0 ? "#3B82F6" : "#34D399"} />
        </mesh>
      ))}
    </group>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.1} color="#3B82F6" />
      <pointLight position={[-5, -5, -5]} intensity={0.7} color="#34D399" />
      <FloatingShape />
      <InnerCore />
      <FloatingParticles />
    </Canvas>
  );
}