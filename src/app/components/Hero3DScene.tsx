"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* Camadas empilhadas — a metáfora do "Estrato" virando o objeto 3D do hero.
   Cada anel gira em velocidade levemente diferente, como estratos que se
   reorganizam. Sem asset externo: geometria + material 100% procedural. */

const LAYER_COLORS = ["#C16B45", "#D07C4F", "#E8A838", "#C16B45", "#8A4A2E"];

function StrataLayer({ index, radius, color }: { index: number; radius: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  const speed = 0.06 + index * 0.015;
  const direction = index % 2 === 0 ? 1 : -1;
  const yOffset = index * 0.34 - 0.68;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.z = t * speed * direction;
    ref.current.position.y = yOffset + Math.sin(t * 0.5 + index) * 0.05;
  });

  return (
    <mesh ref={ref} position={[0, yOffset, 0]} rotation={[Math.PI / 2.3, 0, 0]}>
      <torusGeometry args={[radius, 0.09 - index * 0.008, 20, 64]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.3}
        roughness={0.4}
        clearcoat={0.6}
        clearcoatRoughness={0.25}
        emissive={color}
        emissiveIntensity={0.04}
      />
    </mesh>
  );
}

function StrataGroup() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.15;
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.08;
  });

  const layers = useMemo(
    () => LAYER_COLORS.map((color, i) => ({ color, radius: 1.15 - i * 0.16 })),
    []
  );

  return (
    // Deslocado e ampliado pra direita — a cena vira atmosfera atrás do
    // texto (que ocupa a metade esquerda do hero), nunca um objeto central
    // competindo pela atenção.
    <group ref={groupRef} position={[2.4, 0, -1]} scale={1.35}>
      {layers.map((layer, i) => (
        <StrataLayer key={i} index={i} radius={layer.radius} color={layer.color} />
      ))}
    </group>
  );
}

export default function Hero3DScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 4.4], fov: 45 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.75]}
    >
      <ambientLight intensity={0.5} color="#F2F0E9" />
      <directionalLight position={[3, 3, 4]} intensity={1.2} color="#FFE8D6" />
      <pointLight position={[-3, -1.5, 2]} intensity={0.5} color="#C16B45" />
      <StrataGroup />
    </Canvas>
  );
}
