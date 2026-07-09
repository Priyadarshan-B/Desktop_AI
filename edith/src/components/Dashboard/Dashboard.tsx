import AICore from "../AI/AICore";
import CoreStatus from "../AI/CoreStatus";

export default function Dashboard() {
  return (
    <div className="relative flex flex-1 items-center justify-center">

      <AICore />

      <CoreStatus />

    </div>
  );
}