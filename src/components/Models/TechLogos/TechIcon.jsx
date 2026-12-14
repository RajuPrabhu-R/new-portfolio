import {
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { useInView } from "../../../hooks/useInView.js";
import JavaScriptLogo from "./JavaScriptLogo.jsx";

const GLTFTechModel = ({ model }) => {
  const scene = useGLTF(model.modelPath);

  useEffect(() => {
    if (model.name !== "Interactive Developer") return;
    const mat = new THREE.MeshStandardMaterial({ color: "white" });
    scene.scene.traverse((child) => {
      if (child.isMesh && child.name === "Object_5") {
        child.material = mat;
      }
    });
    return () => {
      mat.dispose();
    };
  }, [scene, model.name]);

  return (
    <group scale={model.scale} rotation={model.rotation}>
      <primitive object={scene.scene} />
    </group>
  );
};

const TechIcon = ({ model }) => {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, "250px");

  return (
    <div ref={containerRef} className="w-full h-full">
      <Canvas
        frameloop={inView ? "always" : "demand"}
        dpr={[1, 1.5]}
        gl={{ powerPreference: "high-performance", antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.1} />
        <directionalLight position={[-4, 2, 4]} intensity={0.45} />

        {/* Instant local studio reflections without network HDRI fetches */}
        <Environment resolution={64} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.2}
            position={[0, 5, 4]}
            scale={[8, 4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#d4ff3f"
            position={[-5, 2, -2]}
            scale={[5, 5, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.0}
            color="#4cc9f0"
            position={[5, -2, 2]}
            scale={[5, 5, 1]}
            target={[0, 0, 0]}
          />
        </Environment>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
        />

        <Float speed={3} rotationIntensity={0.55} floatIntensity={0.8}>
          {model.modelType === "javascript" ? (
            <JavaScriptLogo scale={model.scale} rotation={model.rotation} />
          ) : (
            <Suspense fallback={null}>
              <GLTFTechModel model={model} />
            </Suspense>
          )}
        </Float>
      </Canvas>
    </div>
  );
};

export default TechIcon;
