"use client";

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

function Orb() {
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh scale={1.2}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color="#2979ff"
          attach="material"
          distort={0.35}
          speed={2}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
    </Float>
  );
}

export function ProfileCardScene() {
  return (
    <div className="h-40 w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40">
      <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 3, 2]} intensity={1.2} color="#00e5ff" />
        <directionalLight position={[-3, -2, 1]} intensity={0.6} color="#aa00ff" />
        <Orb />
      </Canvas>
    </div>
  );
}
