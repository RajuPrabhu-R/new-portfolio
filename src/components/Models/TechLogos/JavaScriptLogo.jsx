import { useEffect, useState } from "react";
import * as THREE from "three";

const createRoundedSquareShape = (size, radius) => {
  const half = size / 2;
  const r = Math.min(radius, half);
  const shape = new THREE.Shape();

  shape.moveTo(-half + r, -half);
  shape.lineTo(half - r, -half);
  shape.quadraticCurveTo(half, -half, half, -half + r);
  shape.lineTo(half, half - r);
  shape.quadraticCurveTo(half, half, half - r, half);
  shape.lineTo(-half + r, half);
  shape.quadraticCurveTo(-half, half, -half, half - r);
  shape.lineTo(-half, -half + r);
  shape.quadraticCurveTo(-half, -half, -half + r, -half);

  return shape;
};

const drawJSMark = (canvas) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Subtle inner frame hairline for studio craft
  ctx.strokeStyle = "rgba(6, 6, 8, 0.14)";
  ctx.lineWidth = 6;
  const inset = 56;
  const frameSize = canvas.width - inset * 2;
  const frameRadius = 96;
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(inset, inset, frameSize, frameSize, frameRadius);
  } else {
    ctx.rect(inset, inset, frameSize, frameSize);
  }
  ctx.stroke();

  // Classic bold bottom-right JS monogram
  ctx.fillStyle = "#0a0a0d";
  ctx.font = '800 500px "Mona Sans", "Inter", system-ui, sans-serif';
  ctx.textAlign = "right";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("JS", 900, 900);
};

const JavaScriptLogo = ({ scale = 1, rotation = [0.12, -0.28, 0] }) => {
  const [assets, setAssets] = useState(null);

  useEffect(() => {
    let active = true;

    const bodyShape = createRoundedSquareShape(2.85, 0.36);
    const bodyGeometry = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 1,
      bevelSize: 0.1,
      bevelThickness: 0.1,
    });
    bodyGeometry.center();

    const rimShape = createRoundedSquareShape(3.02, 0.42);
    const rimGeometry = new THREE.ExtrudeGeometry(rimShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.06,
      bevelThickness: 0.06,
    });
    rimGeometry.center();

    const planeGeometry = new THREE.PlaneGeometry(2.75, 2.75);

    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    drawJSMark(canvas);

    const jsTexture = new THREE.CanvasTexture(canvas);
    jsTexture.colorSpace = THREE.SRGBColorSpace;
    jsTexture.anisotropy = 8;
    jsTexture.needsUpdate = true;

    setAssets({ bodyGeometry, rimGeometry, planeGeometry, jsTexture });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!active) return;
        drawJSMark(canvas);
        jsTexture.needsUpdate = true;
      });
    }

    return () => {
      active = false;
      bodyGeometry.dispose();
      rimGeometry.dispose();
      planeGeometry.dispose();
      jsTexture.dispose();
    };
  }, []);

  if (!assets) return null;

  const { bodyGeometry, rimGeometry, planeGeometry, jsTexture } = assets;
  // Front/back plane offset: half of body total thickness (0.34 + 2 * 0.10 = 0.54 => 0.27) + tiny offset
  const faceZ = 0.274;

  return (
    <group scale={scale} rotation={rotation}>
      {/* Dark anodized metallic outer frame */}
      <mesh geometry={rimGeometry}>
        <meshStandardMaterial
          color="#14141b"
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>

      {/* Iconic JavaScript yellow beveled core */}
      <mesh geometry={bodyGeometry}>
        <meshStandardMaterial
          color="#f7df1e"
          metalness={0.14}
          roughness={0.24}
        />
      </mesh>

      {/* Front JS mark */}
      <mesh geometry={planeGeometry} position={[0, 0, faceZ]}>
        <meshStandardMaterial
          map={jsTexture}
          transparent
          roughness={0.35}
          metalness={0.05}
        />
      </mesh>

      {/* Back JS mark for full 360-degree orbiting */}
      <mesh
        geometry={planeGeometry}
        position={[0, 0, -faceZ]}
        rotation={[0, Math.PI, 0]}
      >
        <meshStandardMaterial
          map={jsTexture}
          transparent
          roughness={0.35}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
};

export default JavaScriptLogo;
