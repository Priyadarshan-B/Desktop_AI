// import { Cpu, Loader2, Mic, Volume2 } from "lucide-react";

// import { useChatStore } from "../../stores/chatStore";
// import useVoiceStore from "../../stores/voiceStore";

// export default function CoreStatus() {
//   const loading = useChatStore((state) => state.loading);

//   const status = useVoiceStore((state) => state.status);

//   let icon = <Cpu size={16} />;
//   let text = "ONLINE";
//   let color = "text-cyan-300";

//   switch (status) {
//     case "listening":
//       icon = <Mic size={16} />;
//       text = "LISTENING";
//       color = "text-emerald-300";
//       break;

//     case "thinking":
//       icon = (
//         <Loader2
//           size={16}
//           className="animate-spin"
//         />
//       );
//       text = "THINKING";
//       color = "text-yellow-300";
//       break;

//     case "speaking":
//       icon = <Volume2 size={16} />;
//       text = "SPEAKING";
//       color = "text-blue-300";
//       break;

//     default:
//       break;
//   }

//   if (loading) {
//     icon = (
//       <Loader2
//         size={16}
//         className="animate-spin"
//       />
//     );

//     text = "PROCESSING";
//     color = "text-orange-300";
//   }

//   return (
//     <div className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full border border-cyan-400/20 bg-black/40 px-6 py-3 backdrop-blur-xl">
//       <div className={`flex items-center gap-2 ${color}`}>
//         {icon}

//         <span className="font-medium tracking-wider">
//           {text}
//         </span>
//       </div>
//     </div>
//   );
// }