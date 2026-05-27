"use client";

import { useEffect, useState } from "react";
import type { LiveSnapshot } from "@/lib/wialonLive";

export function useWialonLive() {
  const [live, setLive] = useState<LiveSnapshot | null>(null);

  useEffect(() => {
    let mounted = true;
    async function run() {
      try {
        const res = await fetch("/api/wialon/live", { cache: "no-store" });
        const json = (await res.json()) as LiveSnapshot;
        if (mounted && res.ok && json.ok) setLive(json);
      } catch {
        // noop
      }
    }
    run();
    const id = setInterval(run, 30_000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, []);

  return live;
}
