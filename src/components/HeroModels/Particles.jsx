import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";

const Particles = ({ count = 200 }) => {
  const mesh = useRef();

  const { particles, positions } = useMemo(() => {
    const temp = [];
    const coords = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = Math.random() * 10 + 5;
      const z = (Math.random() - 0.5) * 10;

      temp.push({
        speed: 0.005 + Math.random() * 0.001,
      });

      coords[i * 3] = x;
      coords[i * 3 + 1] = y;
      coords[i * 3 + 2] = z;
    }

    return { particles: temp, positions: coords };
  }, [count]);

  useFrame((_, delta) => {
    const geom = mesh.current?.geometry;
    if (!geom) return;
    const attr = geom.attributes.position;
    const posArray = attr.array;
    const step = Math.min(delta, 0.05) * 60;

    for (let i = 0; i < count; i++) {
      let y = posArray[i * 3 + 1] - particles[i].speed * step;
      if (y < -2) y = Math.random() * 10 + 5;
      posArray[i * 3 + 1] = y;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={0.05}
        transparent
        opacity={0.9}
        depthWrite={false}
      />
    </points>
  );
};

export default Particles;
