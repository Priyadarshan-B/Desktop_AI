import { useEffect } from "react";
import { Activity, Clock3, CheckCircle2 } from "lucide-react";

import { getActivities } from "../../api/activity";
import { useActivityStore } from "../../stores/activityStore";

export default function ActivityPanel() {
  const { activities, setActivities } = useActivityStore();

  async function load() {
    try {
      const data = await getActivities();

      setActivities(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    load();

    const timer = setInterval(load, 3000000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0B1018]/80 backdrop-blur-xl">
      {/* Header */}

      <div className="border-b border-white/10 p-5">
        <div className="flex items-center gap-3">
          <Activity size={20} className="text-cyan-400" />

          <div>
            <h2 className="text-xl font-semibold text-white">Activity</h2>

            <p className="mt-1 text-xs text-slate-500">Live Events</p>
          </div>
        </div>
      </div>

      {/* Feed */}

      <div className="scrollbar-none flex-1 overflow-y-auto p-4">
        {activities.length === 0 && (
          <div className="mt-12 text-center">
            <Activity size={36} className="mx-auto text-slate-600" />

            <p className="mt-4 text-slate-500">No Activity Yet</p>
          </div>
        )}

        {activities.map((item) => (
          <div
            key={item.id}
            className="relative mb-3 rounded-2xl border border-white/5 bg-white/5 p-4 transition hover:bg-white/10"
          >
            <div className="flex gap-3">
              <div className="mt-1">
                <CheckCircle2 size={18} className="text-emerald-400" />
              </div>

              <div className="flex-1">
                <p className="font-medium text-white">{item.title}</p>

                {item.description && (
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                )}

                <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                  <Clock3 size={12} />

                  {item.created_at}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
