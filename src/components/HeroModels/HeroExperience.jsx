import { useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMediaQuery } from "react-responsive";
import { useInView } from "../../hooks/useInView.js";
import { Room } from "./Room.jsx";
import HeroLights from "./HeroLights.jsx";
import Particles from "./Particles.jsx";

const HeroExperience = () => {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, "200px");
  const isTablet = useMediaQuery({ query: "(min-width: 1024px)" });
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  return (
    <div ref={containerRef} className="w-full h-full">
      <Canvas
        frameloop={inView ? "always" : "demand"}
        dpr={[1, 1.5]}
        gl={{ powerPreference: "high-performance", antialias: true }}
        camera={{ position: [0, 0, 15], fov: 45 }}
      >
        <OrbitControls
          enablePan={false}
          enableZoom={!isTablet}
          enableDamping
          dampingFactor={0.05}
          maxDistance={20}
          minDistance={6}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2}
        />

        <HeroLights />
        <Particles count={100} />

        <group
          scale={isMobile ? 0.7 : 1}
          position={[0, -3.5, 0]}
          rotation={[0, -Math.PI / 4, 0]}
        >
          <Room />
        </group>
      </Canvas>
    </div>
  );
};

export default HeroExperience;
