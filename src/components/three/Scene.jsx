import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import FloatingGeometry from "./FloatingGeometry";

export default function Scene({ mouse }) {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <FloatingGeometry mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  );
}
