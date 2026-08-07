import Sidebar from "../components/Sidebar/Sidebar";
import Background from "../components/Background/Background";
import Home from "../pages/Home";

import useActivitySocket from "../hooks/useActivitySocket";

import VoiceProvider from "../components/Voice/VoiceProvider";

export default function MainLayout(): React.JSX.Element {
  useActivitySocket();

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#05070B]">
      {/* Animated Background */}
      <Background />

      {/* Main UI */}
      <div className="relative z-10 flex h-full w-full overflow-hidden">
        <Sidebar />

        <main className="flex min-w-0 flex-1 overflow-hidden">
          <Home />
        </main>
      </div>

      <VoiceProvider />
    </div>
  );
}
