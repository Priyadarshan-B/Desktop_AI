// import { Canvas, useFrame } from "@react-three/fiber";
// import {
//   Sphere,
//   Sparkles,
//   MeshTransmissionMaterial,
// } from "@react-three/drei";
// import { Bloom, EffectComposer } from "@react-three/postprocessing";
// import { motion } from "framer-motion";
// import { useRef } from "react";
// import * as THREE from "three";

// import { useChatStore } from "../../stores/chatStore";
// import useVoiceStore from "../../stores/voiceStore";

// function Core() {
//   const mesh = useRef<THREE.Mesh>(null!);

//   const loading = useChatStore((s) => s.loading);
//   const status = useVoiceStore((s) => s.status);
//   const peak = useVoiceStore((s) => s.peak);

//   useFrame((state, delta) => {
//     if (!mesh.current) return;

//     let speed = 0.22;
//     let pulse = 0.02;

//     if (status === "listening") {
//       speed = 0.45;
//       pulse = 0.05 + peak * 0.05;
//     }

//     if (status === "thinking") {
//       speed = 0.8;
//       pulse = 0.04;
//     }

//     if (status === "speaking") {
//       speed = 0.55;
//       pulse = 0.05;
//     }

//     if (loading) {
//       speed = 1;
//       pulse = 0.05;
//     }

//     mesh.current.rotation.y += delta * speed;

//     const scale =
//       1 +
//       Math.sin(state.clock.elapsedTime * 3) *
//         pulse;

//     mesh.current.scale.setScalar(scale);
//   });

//   return (
//     <>
//       <Sparkles
//         count={120}
//         size={1.2}
//         scale={3}
//         speed={0.25}
//       />

//       <Sphere
//         ref={mesh}
//         args={[0.65, 96, 96]}
//       >
//         <MeshTransmissionMaterial
//           transmission={1}
//           thickness={1.6}
//           roughness={0}
//           distortion={0.18}
//           distortionScale={0.25}
//           temporalDistortion={0.12}
//           chromaticAberration={0.12}
//           color="#4FA3FF"
//         />
//       </Sphere>
//     </>
//   );
// }

// export default function AICore() {
//   const loading = useChatStore((s) => s.loading);

//   return (
//     <motion.div
//       initial={{
//         opacity: 0,
//         scale: .9,
//       }}
//       animate={{
//         opacity: 1,
//         scale: loading ? 1.02 : 1,
//       }}
//       transition={{
//         duration: .6,
//       }}
//       className="relative h-[320px] w-[320px]"
//     >
//       <Canvas camera={{ position: [0, 0, 3.2] }}>
//         <ambientLight intensity={1.2} />

//         <pointLight
//           position={[2, 2, 2]}
//           intensity={20}
//           color="#4FA3FF"
//         />

//         <pointLight
//           position={[-2, -2, -2]}
//           intensity={6}
//           color="#00D9FF"
//         />

//         <Core />

//         <EffectComposer>
//           <Bloom
//             intensity={loading ? 1.8 : 1.2}
//             luminanceThreshold={0}
//           />
//         </EffectComposer>
//       </Canvas>

//       <div className="absolute inset-0 -z-10 rounded-full bg-cyan-500/10 blur-[60px]" />
//     </motion.div>
//   );
// }