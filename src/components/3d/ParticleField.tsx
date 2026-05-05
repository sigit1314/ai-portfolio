"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const count = 2000;

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 20;
      pos[i3 + 1] = (Math.random() - 0.5) * 20;
      pos[i3 + 2] = (Math.random() - 0.5) * 20;

      // Purple to blue gradient
      const t = Math.random();
      col[i3] = 0.39 + t * 0.2;     // R
      col[i3 + 1] = 0.35 + t * 0.1; // G
      col[i3 + 2] = 0.95;            // B
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
  });

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function NeuralConnections() {
  const linesRef = useRef<THREE.LineSegments>(null);
  const nodeCount = 50;

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(nodeCount * 2 * 3);
    for (let i = 0; i < nodeCount; i++) {
      const i6 = i * 6;
      pos[i6] = (Math.random() - 0.5) * 12;
      pos[i6 + 1] = (Math.random() - 0.5) * 12;
      pos[i6 + 2] = (Math.random() - 0.5) * 8;
      pos[i6 + 3] = pos[i6] + (Math.random() - 0.5) * 3;
      pos[i6 + 4] = pos[i6 + 1] + (Math.random() - 0.5) * 3;
      pos[i6 + 5] = pos[i6 + 2] + (Math.random() - 0.5) * 3;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (!linesRef.current) return;
    linesRef.current.rotation.y = state.clock.elapsedTime * 0.01;
    const mat = linesRef.current.material as THREE.LineBasicMaterial;
    mat.opacity = 0.15 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
  });

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial
        color="#6366f1"
        transparent
        opacity={0.2}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

export default function ParticleField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      style={{ background: "transparent" }}
    >
      <color attach="background" args={["#030014"]} />
      <fog attach="fog" args={["#030014", 5, 20]} />
      <ambientLight intensity={0.5} />
      <Particles />
      <NeuralConnections />
    </Canvas>
  );
}
