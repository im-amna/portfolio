"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";

const PALETTE = ["#3B82F6", "#22D3EE", "#8B5CF6"] as const;

interface NodeData {
  position: THREE.Vector3;
  color: string;
  scale: number;
  pulseOffset: number;
}

interface ConnectionData {
  start: number;
  end: number;
}

// Layer sizes create a recognizable "neural network" silhouette
const LAYER_CONFIG = [4, 6, 6, 5, 3];
const LAYER_SPACING = 1.8;

function generateNetwork(): { nodes: NodeData[]; connections: ConnectionData[] } {
  const nodes: NodeData[] = [];
  const layerIndices: number[][] = [];

  LAYER_CONFIG.forEach((count, layerIdx) => {
    const indices: number[] = [];
    const x = (layerIdx - (LAYER_CONFIG.length - 1) / 2) * LAYER_SPACING;

    for (let i = 0; i < count; i++) {
      const y = (i - (count - 1) / 2) * 0.62 + (Math.random() - 0.5) * 0.14;
      const z = (Math.random() - 0.5) * 0.9;
      indices.push(nodes.length);
      nodes.push({
        position: new THREE.Vector3(x, y, z),
        color: PALETTE[layerIdx % PALETTE.length],
        scale: 0.75 + Math.random() * 0.5,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }
    layerIndices.push(indices);
  });

  const connections: ConnectionData[] = [];
  for (let l = 0; l < layerIndices.length - 1; l++) {
    const current = layerIndices[l];
    const next = layerIndices[l + 1];
    current.forEach((startIdx) => {
      const connectionCount = Math.min(next.length, 2 + Math.floor(Math.random() * 2));
      const shuffled = [...next].sort(() => Math.random() - 0.5);
      shuffled.slice(0, connectionCount).forEach((endIdx) => {
        connections.push({ start: startIdx, end: endIdx });
      });
    });
  }

  return { nodes, connections };
}

/** Glowing instanced nodes (core + soft additive halo) */
function NetworkNodes({ nodes }: { nodes: NodeData[] }) {
  const coreRef = useRef<THREE.InstancedMesh>(null);
  const haloRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!coreRef.current || !haloRef.current) return;

    nodes.forEach((node, i) => {
      dummy.position.copy(node.position);
      dummy.scale.setScalar(node.scale);
      dummy.updateMatrix();
      coreRef.current!.setMatrixAt(i, dummy.matrix);

      dummy.scale.setScalar(node.scale * 2.8);
      dummy.updateMatrix();
      haloRef.current!.setMatrixAt(i, dummy.matrix);

      const color = new THREE.Color(node.color);
      coreRef.current!.setColorAt(i, color);
      haloRef.current!.setColorAt(i, color);
    });

    coreRef.current.instanceMatrix.needsUpdate = true;
    haloRef.current.instanceMatrix.needsUpdate = true;
    if (coreRef.current.instanceColor) coreRef.current.instanceColor.needsUpdate = true;
    if (haloRef.current.instanceColor) haloRef.current.instanceColor.needsUpdate = true;
  }, [nodes, dummy]);

  useFrame((state) => {
    if (!coreRef.current) return;
    const t = state.clock.elapsedTime;

    nodes.forEach((node, i) => {
      const pulse = 1 + Math.sin(t * 0.8 + node.pulseOffset) * 0.18;
      dummy.position.copy(node.position);
      dummy.scale.setScalar(node.scale * pulse);
      dummy.updateMatrix();
      coreRef.current!.setMatrixAt(i, dummy.matrix);
    });

    coreRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <instancedMesh ref={haloRef} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshBasicMaterial
          transparent
          opacity={0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </instancedMesh>
      <instancedMesh ref={coreRef} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </>
  );
}

/** Static connection lines with a slow shared opacity pulse */
function ConnectionLines({
  nodes,
  connections,
}: {
  nodes: NodeData[];
  connections: ConnectionData[];
}) {
  const lineRef = useRef<THREE.LineSegments>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(connections.length * 6);
    const colors = new Float32Array(connections.length * 6);

    connections.forEach((conn, i) => {
      const start = nodes[conn.start].position;
      const end = nodes[conn.end].position;
      positions.set([start.x, start.y, start.z, end.x, end.y, end.z], i * 6);

      const c1 = new THREE.Color(nodes[conn.start].color);
      const c2 = new THREE.Color(nodes[conn.end].color);
      colors.set([c1.r, c1.g, c1.b, c2.r, c2.g, c2.b], i * 6);
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [nodes, connections]);

  useFrame((state) => {
    if (!lineRef.current) return;
    const material = lineRef.current.material as THREE.LineBasicMaterial;
    material.opacity = 0.2 + Math.sin(state.clock.elapsedTime * 0.5) * 0.07;
  });

  return (
    <lineSegments ref={lineRef} geometry={geometry}>
      <lineBasicMaterial vertexColors transparent opacity={0.25} depthWrite={false} />
    </lineSegments>
  );
}

/** Small glowing dots traveling along a subset of connections ("data flow") */
function DataPulses({
  nodes,
  connections,
}: {
  nodes: NodeData[];
  connections: ConnectionData[];
}) {
  const pulseConnections = useMemo(
    () =>
      connections
        .filter((_, i) => i % 3 === 0)
        .map((c) => ({
          ...c,
          speed: 0.15 + Math.random() * 0.15,
          offset: Math.random(),
        })),
    [connections]
  );

  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!meshRef.current) return;
    pulseConnections.forEach((conn, i) => {
      meshRef.current!.setColorAt(i, new THREE.Color(nodes[conn.end].color));
    });
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  }, [pulseConnections, nodes]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;

    pulseConnections.forEach((conn, i) => {
      const start = nodes[conn.start].position;
      const end = nodes[conn.end].position;
      const progress = (t * conn.speed + conn.offset) % 1;

      dummy.position.lerpVectors(start, end, progress);
      const scale = Math.sin(progress * Math.PI) * 0.045 + 0.008;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, pulseConnections.length]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial toneMapped={false} transparent opacity={0.9} />
    </instancedMesh>
  );
}

/** Ambient depth particles drifting slowly behind the network */
function AmbientParticles() {
  const count = 36;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 5
        ),
        speed: 0.1 + Math.random() * 0.15,
        offset: Math.random() * Math.PI * 2,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        scale: 0.4 + Math.random() * 0.6,
      })),
    []
  );

  useEffect(() => {
    if (!meshRef.current) return;
    particles.forEach((p, i) => meshRef.current!.setColorAt(i, new THREE.Color(p.color)));
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  }, [particles]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;

    particles.forEach((p, i) => {
      dummy.position.set(
        p.position.x + Math.sin(t * p.speed + p.offset) * 0.3,
        p.position.y + Math.cos(t * p.speed * 0.8 + p.offset) * 0.3,
        p.position.z
      );
      dummy.scale.setScalar(p.scale * 0.03);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial transparent opacity={0.5} toneMapped={false} depthWrite={false} />
    </instancedMesh>
  );
}

/** Root network group — slow, elegant rotation only, never fast spinning */
function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const { nodes, connections } = useMemo(() => generateNetwork(), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.045;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <ConnectionLines nodes={nodes} connections={connections} />
      <NetworkNodes nodes={nodes} />
      <DataPulses nodes={nodes} connections={connections} />
    </group>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <NeuralNetwork />
      <AmbientParticles />
    </Canvas>
  );
}