import type { CSSProperties } from "react";
import { Card, SampleBadge } from "./Card";
import { ActivityIcon, FlameIcon } from "./icons";
import { workout } from "../lib/sample-data";

export function WorkoutCard({ style }: { style?: CSSProperties }) {
  return (
    <Card
      title="Today's training"
      subtitle="Suggested plan — what to do today"
      badge={<SampleBadge />}
      style={style}
      icon={<ActivityIcon width={16} height={16} />}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="kicker mb-2 text-accent-ink">{workout.focus}</p>
          <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">
            {workout.title}
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-dim">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-warn" />
              {workout.intensity}
            </span>
            <span className="tnum">{workout.duration}</span>
          </div>
        </div>

        {/* Load dial */}
        <LoadDial value={workout.load} />
      </div>

      <div className="my-5 hairline" />

      <ol className="flex flex-col gap-3">
        {workout.blocks.map((b, i) => (
          <li key={b.name} className="flex items-baseline gap-3">
            <span className="kicker w-5 shrink-0 tnum text-faint">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="w-24 shrink-0 text-[14px] text-ink">{b.name}</span>
            <span className="text-[14px] text-dim">{b.detail}</span>
          </li>
        ))}
      </ol>

      <p className="mt-5 flex gap-2.5 rounded-xl bg-white/[0.02] p-3.5 text-[13px] leading-relaxed text-dim">
        <FlameIcon width={16} height={16} className="mt-0.5 shrink-0 text-warn" />
        {workout.rationale}
      </p>
    </Card>
  );
}

function LoadDial({ value }: { value: number }) {
  const r = 30;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="flex shrink-0 flex-col items-center gap-2.5">
      <div className="relative grid h-[84px] w-[84px] place-items-center">
        <svg
          width="84"
          height="84"
          viewBox="0 0 84 84"
          className="absolute inset-0"
        >
          <circle
            cx="42"
            cy="42"
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="6"
          />
          <circle
            cx="42"
            cy="42"
            r={r}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            transform="rotate(-90 42 42)"
          />
        </svg>
        <span className="font-display text-[26px] leading-none text-ink tnum">
          {value}
        </span>
      </div>
      <span className="kicker">Load</span>
    </div>
  );
}
