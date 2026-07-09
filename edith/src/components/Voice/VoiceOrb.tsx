import { Mic } from "lucide-react";
import { motion } from "framer-motion";

export default function VoiceOrb() {
  return (
    <motion.button

      whileHover={{ scale: 1.1 }}

      whileTap={{ scale: .9 }}

      className="fixed bottom-10 right-10 h-20 w-20 rounded-full bg-blue-500 shadow-[0_0_60px_rgba(79,140,255,.9)] flex items-center justify-center"
    >
      <Mic size={34} color="white" />

    </motion.button>
  );
}