import { useEffect } from "react";

import { useActivityStore } from "../stores/activityStore";

export default function useActivitySocket() {
  const add = useActivityStore((state) => state.addActivity);

  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:8000/ws/activity");

    socket.onmessage = (event) => {
      add(JSON.parse(event.data));
    };

    return () => socket.close();
  }, []);
}
