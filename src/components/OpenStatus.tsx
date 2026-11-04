"use client";

import { useEffect, useState } from "react";
import { hours } from "@/lib/site";

const fmt = (h: number) => (h === 12 ? "12pm" : h > 12 ? `${h - 12}pm` : `${h}am`);
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* Live "Open · closes 5pm" / "Closed · opens Monday 8am", computed in UK time.
   Rendered after mount so server and browser HTML always match. */
export function useOpenStatus() {
  const [status, setStatus] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const calc = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/London",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
      const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
      const now = Number(get("hour")) + Number(get("minute")) / 60;
      const today = hours[day];
      if (today && now >= today[0] && now < today[1]) return setStatus({ open: true, text: `closes ${fmt(today[1])}` });
      if (today && now < today[0]) return setStatus({ open: false, text: `opens today ${fmt(today[0])}` });
      for (let i = 1; i <= 7; i++) {
        const d = (day + i) % 7;
        const h = hours[d];
        if (h) return setStatus({ open: false, text: `opens ${i === 1 ? "tomorrow" : days[d]} ${fmt(h[0])}` });
      }
    };
    calc();
    const id = setInterval(calc, 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}

export default function OpenStatus({ className = "" }: { className?: string }) {
  const s = useOpenStatus();
  if (!s) return <span className={className}>&nbsp;</span>;
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className={`size-2 rounded-full ${s.open ? "bg-emerald-400" : "bg-red"}`} />
      <span>
        {s.open ? "Open" : "Closed"} · {s.text}
      </span>
    </span>
  );
}
