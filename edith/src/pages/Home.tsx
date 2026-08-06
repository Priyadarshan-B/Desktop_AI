import Dashboard from "../components/Dashboard/Dashboard";
import Timeline from "../components/Timeline/Timeline";
import ChatWindow from "../components/Console/ChatWindow";
import ChatConsole from "../components/Console/ChatConsole";

export default function Home() {
  return (
    <div className="flex h-full flex-col gap-6">

      <div className="grid h-[430px] grid-cols-[1fr_380px] gap-8">
        <Dashboard />
        <Timeline />
      </div>

      <ChatWindow />

      <ChatConsole />

    </div>
  );
}