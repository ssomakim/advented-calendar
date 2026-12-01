"use client";

import { useEffect, useState } from "react";

export function useUnlockedDay() {
  const [unlockedDay, setUnlockedDay] = useState(0);

  useEffect(() => {
    const updateDay = () => {
      const start = new Date("2026-12-01T00:00:00+09:00").getTime();
      const now = Date.now();

      const day = Math.floor(
        (now - start) / 86400000
      ) + 1;

      setUnlockedDay(Math.max(0, Math.min(day, 25)));
    };

    updateDay();

    const timer = window.setInterval(updateDay, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return unlockedDay;
}