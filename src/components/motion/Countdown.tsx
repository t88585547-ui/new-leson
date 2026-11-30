"use client";

import { useEffect, useState } from "react";

const UNITS = [
  { key: "d", label: "วัน" },
  { key: "h", label: "ชั่วโมง" },
  { key: "m", label: "นาที" },
  { key: "s", label: "วินาที" },
] as const;

type CountdownState = Record<(typeof UNITS)[number]["key"], number> | "today" | "ended";

function timeLeft(target: number, endOfDay: number): CountdownState {
  const now = Date.now();
  if (now >= endOfDay) return "ended";
  const ms = target - now;
  if (ms <= 0) return "today";
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

/** Live countdown to election day (Thailand time). Digits flip when they change. */
export function Countdown({ dateISO, label, doneText, endedText }: {
  dateISO: string; label: string; doneText: string; endedText: string;
}) {
  const target = new Date(`${dateISO}T08:00:00+07:00`).getTime();
  const endOfDay = new Date(`${dateISO}T00:00:00+07:00`).getTime() + 24 * 60 * 60 * 1000;
  const [left, setLeft] = useState<CountdownState>(); // undefined = not mounted yet (SSR)

  useEffect(() => {
    const tick = () => setLeft(timeLeft(target, endOfDay));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target, endOfDay]);

  if (left === "today" || left === "ended") {
    return <p className="countdown countdown--done">{left === "today" ? doneText : endedText}</p>;
  }

  return (
    <div className="countdown" role="timer" aria-label={label}>
      <p className="countdown__label">{label}</p>
      <div className="countdown__grid">
        {UNITS.map((u) => {
          const v = left ? String(left[u.key]).padStart(2, "0") : "--";
          return (
            <div className="countdown__cell" key={u.key}>
              <span className="countdown__num" aria-hidden={u.key === "s" || undefined}>
                {v.split("").map((c, i) => (
                  <span className="countdown__digit" key={`${i}-${c}`}>{c}</span>
                ))}
              </span>
              <span className="countdown__unit">{u.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
