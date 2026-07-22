import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function TorusKnot({ mouse }) {
  const ref = useRef();
  const materialRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.2 + (mouse.y * 0.3);
    ref.current.rotation.y = t * 0.3 + (mouse.x * 0.3);
    ref.current.rotation.z = t * 0.1;
    ref.current.position.y = Math.sin(t * 0.5) * 0.3;
  });

  return (
    <mesh ref={ref} position={[0, 0, 0]}>
      <torusKnotGeometry args={[1, 0.3, 128, 32, 2, 3]} />
      <meshStandardMaterial
        ref={materialRef}
        color="#00d4aa"
        metalness={0.9}
        roughness={0.1}
        wireframe={false}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

function Icosahedron({ mouse, position = [3, 1, -2] }) {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.15 + (mouse.y * 0.2);
    ref.current.rotation.y = t * 0.2 + (mouse.x * 0.2);
    ref.current.position.y = position[1] + Math.sin(t * 0.7 + 1) * 0.4;
  });

  return (
    <mesh ref={ref} position={position}>
      <icosahedronGeometry args={[0.6, 0]} />
      <meshStandardMaterial
        color="#7c3aed"
        metalness={0.8}
        roughness={0.15}
        wireframe
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}

function Octahedron({ mouse, position = [-3, -1, -1] }) {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.25 + (mouse.y * 0.15);
    ref.current.rotation.z = t * 0.15 + (mouse.x * 0.15);
    ref.current.position.y = position[1] + Math.cos(t * 0.6) * 0.3;
  });

  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial
        color="#f472b6"
        metalness={0.85}
        roughness={0.12}
        wireframe
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

function FloatingParticles({ count = 200 }) {
  const mesh = useRef();
  const particleData = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      sizes[i] = Math.random() * 2 + 0.5;
    }
    return { positions, sizes };
  }, [count]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.y = t * 0.02;
    mesh.current.rotation.x = t * 0.01;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={particleData.positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          array={particleData.sizes}
          count={count}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#00d4aa"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

export default function FloatingGeometry({ mouse }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4aa" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />
      <pointLight position={[0, 5, -5]} intensity={0.3} color="#f472b6" />

      <TorusKnot mouse={mouse} />
      <Icosahedron mouse={mouse} />
      <Octahedron mouse={mouse} />
      <FloatingParticles count={150} />
    </>
  );
}
