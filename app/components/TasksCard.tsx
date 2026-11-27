"use client";

import { useMemo, useState } from "react";
import { Card, SampleBadge } from "./Card";
import { CheckIcon } from "./icons";
import { tasks as seed, type Task } from "../lib/sample-data";

const PRIORITY: Record<Task["priority"], string> = {
  high: "var(--color-accent)",
  med: "var(--color-warn)",
  low: "var(--color-faint)",
};

export function TasksCard({ style }: { style?: React.CSSProperties }) {
  const [list, setList] = useState<Task[]>(seed);

  const toggle = (id: string) =>
    setList((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );

  const doneCount = useMemo(() => list.filter((t) => t.done).length, [list]);
  const pct = Math.round((doneCount / list.length) * 100);

  return (
    <Card
      title="Today's focus"
      subtitle="What needs doing today"
      badge={<SampleBadge />}
      style={style}
      icon={<CheckIcon width={16} height={16} />}
    >
      <div className="mb-5">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-[13px] text-dim">
            <span className="text-ink tnum">{doneCount}</span> of{" "}
            <span className="tnum">{list.length}</span> complete
          </span>
          <span className="kicker tnum">{pct}%</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <ul className="-mx-2">
        {list.map((t) => (
          <li key={t.id}>
            <button
              onClick={() => toggle(t.id)}
              className="group flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-white/[0.03]"
            >
              <span
                className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md border transition-colors"
                style={{
                  borderColor: t.done
                    ? "var(--color-accent)"
                    : "var(--color-line-strong)",
                  background: t.done ? "var(--color-accent)" : "transparent",
                }}
              >
                {t.done && (
                  <CheckIcon width={12} height={12} className="text-white" />
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span
                  className={`block text-[15px] leading-snug transition-colors ${
                    t.done ? "text-faint line-through" : "text-ink"
                  }`}
                >
                  {t.title}
                </span>
              </span>

              <span className="shrink-0 whitespace-nowrap text-[11px] text-faint">
                {t.context}
              </span>
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: PRIORITY[t.priority] }}
                aria-hidden
              />
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
