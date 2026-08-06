import Sidebar from "../components/Sidebar/Sidebar";
import StatusBar from "../components/Status/StatusBar";
import Background from "../components/Background/Background";
import Home from "../pages/Home";

import VoiceProvider from "../components/Voice/VoiceProvider";

export default function MainLayout() {
  return (
    <div className="relative flex h-screen overflow-hidden bg-[#050608] text-white">
      <Background />

      <div className="relative z-10 flex w-full">
        <Sidebar />

        <div className="flex flex-1 flex-col">
          <div className="p-6">
            <StatusBar />
          </div>

          <div className="flex-1 overflow-hidden px-6 pb-6">
            <Home />
          </div>
        </div>
      </div>

      {/* <VoiceProvider /> */}
    </div>
  );
}
