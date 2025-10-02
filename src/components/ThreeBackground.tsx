import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Box, Torus } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function FloatingGeometry({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.y += 0.01;
    meshRef.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime) * 0.3;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <Box args={[1, 1, 1]}>
        <meshStandardMaterial
          color={color}
          wireframe
          opacity={0.6}
          transparent
        />
      </Box>
    </mesh>
  );
}

function FloatingSphere({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.005;
    meshRef.current.rotation.y += 0.008;
    meshRef.current.position.x =
      position[0] + Math.cos(state.clock.elapsedTime * 0.5) * 0.5;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <Sphere args={[0.8, 32, 32]}>
        <meshStandardMaterial
          color={color}
          wireframe
          opacity={0.5}
          transparent
        />
      </Sphere>
    </mesh>
  );
}

function FloatingTorus({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.008;
    meshRef.current.rotation.z += 0.006;
    meshRef.current.position.z =
      position[2] + Math.sin(state.clock.elapsedTime * 0.7) * 0.4;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <Torus args={[0.7, 0.3, 16, 100]}>
        <meshStandardMaterial
          color={color}
          wireframe
          opacity={0.5}
          transparent
        />
      </Torus>
    </mesh>
  );
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-20 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <FloatingGeometry position={[-3, 2, -2]} color="#00509d" />
        <FloatingSphere position={[3, -1, -3]} color="#007bff" />
        <FloatingTorus position={[0, 0, -5]} color="#fdc500" />
        <FloatingGeometry position={[2, 2, -4]} color="#ffd500" />
        <FloatingSphere position={[-2, -2, -2]} color="#0066cc" />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
