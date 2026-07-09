import { Canvas, useFrame } from "@react-three/fiber";
import {
  Sphere,
  Sparkles,
  MeshTransmissionMaterial,
  OrbitControls,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { motion } from "framer-motion";
import { useRef } from "react";
import * as THREE from "three";

function Core() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.35;
    ref.current.rotation.x += delta * 0.1;

    const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.03;
    ref.current.scale.set(scale, scale, scale);
  });

  return (
    <>
      <Sparkles
        count={600}
        size={2.5}
        scale={8}
        speed={0.4}
      />

      <Sphere ref={ref} args={[0.9, 128, 128]}>
        <MeshTransmissionMaterial
          thickness={2}
          transmission={1}
          roughness={0}
          chromaticAberration={0.3}
          distortion={0.4}
          distortionScale={0.6}
          temporalDistortion={0.2}
          color="#4F8CFF"
        />
      </Sphere>
    </>
  );
}

export default function AICore() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: .8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: .8 }}
      className="relative h-[560px] w-[560px]"
    >
      <Canvas camera={{ position: [0, 0, 4] }}>

        <ambientLight intensity={1.5} />

        <pointLight
          position={[3, 3, 3]}
          intensity={40}
          color="#5B8DEF"
        />

        <pointLight
          position={[-3, -2, -2]}
          intensity={10}
          color="#00D9FF"
        />

        <Core />

        <OrbitControls
          autoRotate
          autoRotateSpeed={0.35}
          enableZoom={false}
          enablePan={false}
        />

        <EffectComposer>

          <Bloom
            intensity={2}
            luminanceThreshold={0}
          />

        </EffectComposer>

      </Canvas>

      <div className="absolute inset-0 -z-10 rounded-full bg-blue-500/20 blur-[150px]" />
    </motion.div>
  );
}