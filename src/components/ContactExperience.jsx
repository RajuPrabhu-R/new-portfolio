import { useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useInView } from "../hooks/useInView.js";
import { Computer } from "./Models/Computer-optimized";

const ContactExperience = () => {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, "250px");

  return (
    <div ref={containerRef} className="w-full h-full">
      <Canvas
        frameloop={inView ? "always" : "demand"}
        dpr={[1, 1.5]}
        gl={{ powerPreference: "high-performance", antialias: true }}
        camera={{ position: [0, 3, 7], fov: 45 }}
        shadows
      >
        <ambientLight intensity={0.5} color="#fff4e6" />
        <directionalLight position={[5, 9, 1]} intensity={1} color="#fff4db" />
        <spotLight
          position={[-5, 5, 5]}
          angle={0.15}
          penumbra={1}
          intensity={1}
          castShadow
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
        />

        <group scale={0.03} position={[0, -1.5, -2]} castShadow>
          <Computer />
        </group>

        <group scale={[1, 1, 1]}>
          <mesh
            receiveShadow
            position={[0, -1.5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[30, 30]} />
            <meshStandardMaterial color="#a46b2d" />
          </mesh>
        </group>
      </Canvas>
    </div>
  );
};

export default ContactExperience;
