"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function Marker() {
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial color="#67e8f9" wireframe transparent opacity={0.55} />
      </mesh>
    </Float>
  );
}

/** Lightweight Three hook — optional accent, not the main visual system. */
export function HeroAccentCanvas() {
  return (
    <div className="pointer-events-none absolute right-6 top-24 hidden h-40 w-40 opacity-70 xl:block">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 2, 3]} intensity={1.2} />
        <Marker />
      </Canvas>
    </div>
  );
}
