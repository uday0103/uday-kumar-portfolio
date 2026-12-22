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
  const { pointer } = useThree();

  const nodes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, index) => {
        const latitude = -68 + ((index * 37) % 137);
        const longitude = (index * 137.5) % 360;
        return pointOnSphere(latitude, longitude);
      }),
    [],
  );

  const links = useMemo(
    () =>
      nodes.flatMap((point, index) => {
        const next = nodes[(index * 7 + 5) % nodes.length];
        const third = nodes[(index * 11 + 9) % nodes.length];
        return [point, next, point, third];
      }),
    [nodes],
  );

  useFrame((state, delta) => {
    if (!globe.current) return;
    globe.current.rotation.y += delta * 0.075;
    globe.current.rotation.x = THREE.MathUtils.lerp(
      globe.current.rotation.x,
      pointer.y * 0.22,
      0.035,
    );
    globe.current.rotation.z = THREE.MathUtils.lerp(
      globe.current.rotation.z,
      -pointer.x * 0.16,
      0.035,
    );

    const pulse = (Math.sin(state.clock.elapsedTime * 0.7) + 1) / 2;
    if (radarA.current) {
      radarA.current.scale.setScalar(1 + pulse * 0.22);
      (radarA.current.material as THREE.MeshBasicMaterial).opacity = 0.16 + pulse * 0.2;
    }
    if (radarB.current) {
      const secondary = (Math.sin(state.clock.elapsedTime * 0.7 - 2.2) + 1) / 2;
      radarB.current.scale.setScalar(1 + secondary * 0.18);
      (radarB.current.material as THREE.MeshBasicMaterial).opacity = 0.08 + secondary * 0.12;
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

      <Line
        points={links}
        color="#20dfff"
        transparent
        opacity={0.38}
        lineWidth={0.7}
      />

      {nodes.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[index % 5 === 0 ? 0.035 : 0.019, 8, 8]} />
          <meshBasicMaterial
            color={index % 5 === 0 ? "#b7fbff" : "#24dfff"}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      <mesh ref={radarA} rotation={[Math.PI / 2.35, 0.2, 0]}>
        <torusGeometry args={[RADIUS * 1.08, 0.008, 8, 100]} />
        <meshBasicMaterial color="#54eaff" transparent opacity={0.22} />
      </mesh>
      <mesh ref={radarB} rotation={[Math.PI / 2.1, -0.55, 0]}>
        <torusGeometry args={[RADIUS * 1.16, 0.005, 8, 100]} />
        <meshBasicMaterial color="#8c78ff" transparent opacity={0.12} />
      </mesh>
    </group>
  );
};

const HolographicGlobe = () => (
  <div className="absolute inset-y-0 right-0 z-0 h-full w-full sm:w-[76%] lg:w-[70%]">
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.6} />
      <GlobeNetwork />
      <Preload all />
    </Canvas>
  </div>
);

export default HolographicGlobe;
