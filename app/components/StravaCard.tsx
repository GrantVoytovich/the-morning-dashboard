import type { CSSProperties } from "react";
import { Card, SampleBadge } from "./Card";
import { RouteIcon, HeartIcon, ArrowUpRightIcon } from "./icons";
import { strava } from "../lib/sample-data";

export function StravaCard({ style }: { style?: CSSProperties }) {
  const { lastActivity: a, week, trendPct } = strava;

  return (
    <Card
      title="Strava"
      subtitle="Your activity log — what you've already done"
      badge={<SampleBadge />}
      style={style}
      icon={<RouteIcon width={16} height={16} />}
    >
      {/* Last activity */}
      <div className="mb-5">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[13px] text-ink">{a.title}</span>
          <span className="kicker">{a.when}</span>
        </div>
        <div className="flex items-end gap-5">
          <Stat value={a.distance} label="Distance" />
          <Stat value={a.pace} label="Pace" />
          <Stat value={a.time} label="Time" />
        </div>
      </div>

      <div className="my-4 hairline" />

      {/* Week rollup */}
      <div className="flex items-center justify-between">
        <span className="kicker">This week</span>
        <span
          className="flex items-center gap-1 text-[12px] text-positive"
          title="vs. last week"
        >
          <ArrowUpRightIcon width={13} height={13} />
          <span className="tnum">{trendPct}%</span>
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-3">
        <Stat value={week.distance} label="Volume" />
        <Stat value={`${week.activities}`} label="Activities" />
        <Stat value={week.time} label="Moving time" />
        <Stat value={week.elevation} label="Elevation" />
      </div>

      <p className="mt-5 flex items-center gap-2 text-[12px] text-faint">
        <HeartIcon width={13} height={13} />
        Avg resting HR 48 bpm · trending down
      </p>
    </Card>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-xl leading-none text-ink tnum">
        {value}
      </div>
      <div className="kicker mt-1.5">{label}</div>
    </div>
  );
}
