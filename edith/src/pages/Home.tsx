import Dashboard from "../components/Dashboard/Dashboard";
import Timeline from "../components/Timeline/Timeline";
import ChatConsole from "../components/Console/ChatConsole";

export default function Home() {
  return (
    <div className="relative flex h-full flex-col">
      <div className="grid flex-1 grid-cols-[1fr_380px] gap-8">
        <Dashboard />
        <Timeline />
      </div>
      <ChatConsole />
    </div>
  );
}