"use client";

import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  ContactShadows,
  MeshTransmissionMaterial,
  Text3D,
  Center,
  Sparkles,
  Stars,
} from "@react-three/drei";
import * as THREE from "three";
import { useMousePosition } from "../hooks/useMousePosition";

// Floating Cosmetic Bottle
function CosmeticBottle({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const mouse = useMousePosition();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.2;

      // Mouse influence
      meshRef.current.rotation.z += (mouse.normalizedX * 0.1 - meshRef.current.rotation.z) * 0.05;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <cylinderGeometry args={[0.3, 0.4, 1.2, 32]} />
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={0.5}
          chromaticAberration={0.5}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.5}
          temporalDistortion={0.1}
          color={color}
          attenuationColor={color}
          attenuationDistance={2}
        />
      </mesh>
      {/* Cap */}
      <mesh position={[position[0], position[1] + 0.7, position[2]]} scale={scale}>
        <cylinderGeometry args={[0.2, 0.2, 0.3, 32]} />
        <meshStandardMaterial color="#C9A96E" metalness={0.9} roughness={0.1} />
      </mesh>
    </Float>
  );
}

// Floating Sphere (Pearl/Gem)
function FloatingGem({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.6 + position[0]) * 0.3;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.1}
          roughness={0.05}
          transmission={0.6}
          thickness={0.5}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
}

// Particle Ring
function ParticleRing() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 200;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 3 + Math.random() * 2;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#C9A96E"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// 3D Text Logo
function Logo3D() {
  return (
    <Center position={[0, 0, -2]}>
      <Text3D
        font="/fonts/Playfair_Display_Regular.json"
        size={0.8}
        height={0.2}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.01}
        bevelOffset={0}
        bevelSegments={5}
      >
        FLORA
        <meshStandardMaterial
          color="#C9A96E"
          metalness={0.8}
          roughness={0.2}
          envMapIntensity={1}
        />
      </Text3D>
    </Center>
  );
}

// Main Scene
function Scene() {
  const mouse = useMousePosition();
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useFrame(() => {
    if (cameraRef.current) {
      cameraRef.current.position.x += (mouse.normalizedX * 0.5 - cameraRef.current.position.x) * 0.02;
      cameraRef.current.position.y += (mouse.normalizedY * 0.3 - cameraRef.current.position.y) * 0.02;
      cameraRef.current.lookAt(0, 0, 0);
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
        intensity={1.5}
        color="#C9A96E"
        castShadow
      />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#E8D5A3" />
      <pointLight position={[0, 5, 5]} intensity={0.8} color="#fff" />

      <CosmeticBottle position={[-2, 0, 0]} color="#F5E6E0" scale={0.8} />
      <CosmeticBottle position={[2.5, 0.5, -1]} color="#E8C4C4" scale={0.6} />
      <CosmeticBottle position={[0, -1, 1]} color="#C9A96E" scale={0.5} />

      <FloatingGem position={[-3, 1, -2]} color="#C9A96E" />
      <FloatingGem position={[3, -0.5, -1]} color="#E8D5A3" />
      <FloatingGem position={[1, 2, -3]} color="#F5E6E0" />
      <FloatingGem position={[-1, -2, 0]} color="#E8C4C4" />

      <ParticleRing />

      <Sparkles
        count={100}
        scale={10}
        size={2}
        speed={0.4}
        color="#C9A96E"
        opacity={0.3}
      />

      <Stars
        radius={50}
        depth={50}
        count={500}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      <ContactShadows
        position={[0, -3, 0]}
        opacity={0.4}
        scale={20}
        blur={2}
        far={4}
      />

      <Environment preset="city" />
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
