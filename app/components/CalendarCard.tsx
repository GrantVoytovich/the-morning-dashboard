import type { CSSProperties } from "react";
import { Card, SampleBadge } from "./Card";
import { CalendarIcon } from "./icons";
import { events, type CalendarEvent } from "../lib/sample-data";

const KIND: Record<CalendarEvent["kind"], { color: string; label: string }> = {
  meeting: { color: "var(--color-accent)", label: "Meeting" },
  focus: { color: "var(--color-positive)", label: "Focus" },
  personal: { color: "var(--color-warn)", label: "Personal" },
};

function fmt(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

export function CalendarCard({ style }: { style?: CSSProperties }) {
  return (
    <Card
      title="Schedule"
      subtitle="Everything on your calendar today"
      badge={<SampleBadge />}
      style={style}
      icon={<CalendarIcon width={16} height={16} />}
    >
      <ol className="relative">
        {/* connecting rail */}
        <span
          className="absolute top-2 bottom-2 left-[4.5rem] w-px bg-line"
          aria-hidden
        />
        {events.map((e) => {
          const kind = KIND[e.kind];
          return (
            <li key={e.id} className="relative flex gap-4 pb-5 last:pb-0">
              <div className="w-14 shrink-0 pt-0.5 text-right">
                <div className="text-[13px] text-ink tnum">{fmt(e.start)}</div>
                <div className="text-[11px] text-faint tnum">{fmt(e.end)}</div>
              </div>

              <span
                className="relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-[var(--color-elev)]"
                style={{ background: kind.color }}
                aria-hidden
              />

              <div className="min-w-0 flex-1">
                <div className="truncate text-[15px] text-ink">{e.title}</div>
                <div className="mt-0.5 flex items-center gap-2 text-[12px] text-faint">
                  <span style={{ color: kind.color }}>{kind.label}</span>
                  {e.location && (
                    <>
                      <span aria-hidden>·</span>
                      <span className="truncate">{e.location}</span>
                    </>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
