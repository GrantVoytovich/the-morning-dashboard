"use client";

import { useEffect, useState } from "react";
import {
  MapPinIcon,
  SunIcon,
  CloudIcon,
  CloudSunIcon,
  RainIcon,
  SnowIcon,
  BoltIcon,
  FogIcon,
} from "./icons";

type Weather = {
  location: string;
  temp: number | null;
  feelsLike?: number;
  high?: number;
  low?: number;
  condition: string;
  icon: string;
  live: boolean;
};

const WEATHER_ICONS: Record<string, typeof SunIcon> = {
  sun: SunIcon,
  "cloud-sun": CloudSunIcon,
  cloud: CloudIcon,
  rain: RainIcon,
  snow: SnowIcon,
  bolt: BoltIcon,
  fog: FogIcon,
};

function greeting(hour: number) {
  if (hour < 5) return "You're up late, Grant";
  if (hour < 12) return "Good morning, Grant";
  if (hour < 17) return "Good afternoon, Grant";
  if (hour < 21) return "Good evening, Grant";
  return "Winding down, Grant";
}

export function Header({ taskCount }: { taskCount: number }) {
  const [now, setNow] = useState<Date | null>(null);
  const [weather, setWeather] = useState<Weather | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/weather")
      .then((r) => r.json())
      .then((d) => active && setWeather(d))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const dateStr = now
    ? now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    : "";
  const timeStr = now
    ? now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

  const WeatherGlyph = weather ? WEATHER_ICONS[weather.icon] ?? CloudIcon : null;

  return (
    <header className="mb-10 flex flex-col gap-8 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        <p className="kicker mb-3" suppressHydrationWarning>
          {dateStr ? dateStr : " "}
        </p>
        <h1 className="font-display text-4xl leading-[1.05] font-light tracking-[-0.01em] text-ink sm:text-5xl lg:text-6xl">
          {now ? greeting(now.getHours()) : " "}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-dim">
          {taskCount > 0 ? (
            <>
              You have{" "}
              <span className="text-ink tnum">{taskCount} open tasks</span> and a
              tempo session on the board today. Here&apos;s everything in one place.
            </>
          ) : (
            <>You&apos;re all clear today. Here&apos;s the lay of the land.</>
          )}
        </p>
      </div>

      {/* Live weather + clock */}
      <div className="flex shrink-0 items-stretch gap-3">
        <div className="card flex items-center gap-3.5 px-4 py-3">
          <span className="text-accent-ink">
            {WeatherGlyph ? (
              <WeatherGlyph width={26} height={26} />
            ) : (
              <span className="skeleton block h-6 w-6 rounded-full" />
            )}
          </span>
          <div className="leading-tight">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl text-ink tnum">
                {weather?.temp != null ? `${weather.temp}°` : "—"}
              </span>
              <span className="text-[13px] text-dim">
                {weather?.condition ?? "Loading"}
              </span>
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-[11px] text-faint">
              <MapPinIcon width={12} height={12} />
              <span className="truncate">{weather?.location ?? "Locating…"}</span>
            </div>
          </div>
        </div>

        <div className="card hidden flex-col justify-center px-4 py-3 sm:flex">
          <span
            className="font-display text-2xl text-ink tnum"
            suppressHydrationWarning
          >
            {timeStr || "—"}
          </span>
          <span className="kicker mt-0.5">Local time</span>
        </div>
      </div>
    </header>
  );
}
