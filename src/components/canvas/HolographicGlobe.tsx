import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, Preload } from "@react-three/drei";
import * as THREE from "three";

const RADIUS = 1.55;

const pointOnSphere = (latitude: number, longitude: number) => {
  const lat = (latitude * Math.PI) / 180;
  const lon = (longitude * Math.PI) / 180;
  return new THREE.Vector3(
    RADIUS * Math.cos(lat) * Math.cos(lon),
    RADIUS * Math.sin(lat),
    RADIUS * Math.cos(lat) * Math.sin(lon),
  );
};

const GlobeNetwork = () => {
  const globe = useRef<THREE.Group>(null);
  const radarA = useRef<THREE.Mesh>(null);
  const radarB = useRef<THREE.Mesh>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const { pointer } = useThree();

  const nodes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, index) =>
        pointOnSphere(-68 + ((index * 37) % 137), (index * 137.5) % 360),
      ),
    [],
  );

  const links = useMemo(
    () =>
      nodes.flatMap((point, index) => [
        point,
        nodes[(index * 7 + 5) % nodes.length],
        point,
        nodes[(index * 11 + 9) % nodes.length],
      ]),
    [nodes],
  );

  useFrame((state, delta) => {
    if (!globe.current) return;

    // Slow continuous rotation with a subtle cursor-following tilt.
    globe.current.rotation.y += delta * 0.075;
    globe.current.rotation.x = THREE.MathUtils.damp(
      globe.current.rotation.x,
      pointer.y * 0.22,
      2.2,
      delta,
    );
    globe.current.rotation.z = THREE.MathUtils.damp(
      globe.current.rotation.z,
      -pointer.x * 0.16,
      2.2,
      delta,
    );

    // Nodes nearest the cursor direction brighten and expand gently.
    const cursorDirection = new THREE.Vector3(pointer.x, pointer.y, 1).normalize();
    nodes.forEach((position, index) => {
      const node = nodeRefs.current[index];
      if (!node) return;
      const proximity = Math.max(0, position.clone().normalize().dot(cursorDirection));
      const targetScale = 1 + proximity * 0.85;
      node.scale.setScalar(THREE.MathUtils.damp(node.scale.x, targetScale, 5, delta));
      const material = node.material as THREE.MeshBasicMaterial;
      material.opacity = 0.58 + proximity * 0.4;
    });

    // Expanding, fading radar rings create a repeating sweep across the globe.
    const phaseA = (state.clock.elapsedTime * 0.16) % 1;
    const phaseB = (phaseA + 0.52) % 1;
    if (radarA.current) {
      radarA.current.scale.setScalar(0.72 + phaseA * 0.55);
      (radarA.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - phaseA) * 0.3;
    }
    if (radarB.current) {
      radarB.current.scale.setScalar(0.72 + phaseB * 0.55);
      (radarB.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - phaseB) * 0.17;
    }
  });

  return (
    <group ref={globe}>
      <mesh>
        <sphereGeometry args={[RADIUS, 42, 42]} />
        <meshBasicMaterial color="#062b49" wireframe transparent opacity={0.48} />
      </mesh>
      <mesh>
        <sphereGeometry args={[RADIUS * 0.985, 32, 32]} />
        <meshBasicMaterial color="#06172d" transparent opacity={0.2} />
      </mesh>
      <mesh>
        <sphereGeometry args={[RADIUS * 1.012, 24, 24]} />
        <meshBasicMaterial color="#35dcff" wireframe transparent opacity={0.12} />
      </mesh>

      <Line points={links} color="#20dfff" transparent opacity={0.38} lineWidth={0.7} />

      {nodes.map((position, index) => (
        <mesh
          key={index}
          ref={(node) => {
            nodeRefs.current[index] = node;
          }}
          position={position}
        >
          <sphereGeometry args={[index % 5 === 0 ? 0.035 : 0.019, 8, 8]} />
          <meshBasicMaterial
            color={index % 5 === 0 ? "#b7fbff" : "#24dfff"}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      <mesh ref={radarA} rotation={[Math.PI / 2.35, 0.2, 0]}>
        <torusGeometry args={[RADIUS * 0.9, 0.008, 8, 100]} />
        <meshBasicMaterial color="#54eaff" transparent opacity={0.22} />
      </mesh>
      <mesh ref={radarB} rotation={[Math.PI / 2.1, -0.55, 0]}>
        <torusGeometry args={[RADIUS * 0.9, 0.005, 8, 100]} />
        <meshBasicMaterial color="#8c78ff" transparent opacity={0.12} />
      </mesh>
    </group>
  );
};

const HolographicGlobe = () => {
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches;

  return (
    <div className="absolute inset-y-0 right-0 z-0 h-full w-full sm:w-[76%] lg:w-[70%]">
      <Canvas
        dpr={isMobile ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        gl={{ alpha: true, antialias: !isMobile, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.6} />
        <GlobeNetwork />
        <Preload all />
      </Canvas>
    </div>
  );
};

export default HolographicGlobe;
