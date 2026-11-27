"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Card, LiveBadge } from "./Card";
import { GlobeIcon, ArrowUpRightIcon } from "./icons";

type Event = { year: number; text: string; url: string | null };
type Data = { events: Event[]; source: string; live: boolean };

export function OnThisDayCard({ style }: { style?: CSSProperties }) {
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/on-this-day")
      .then((r) => r.json())
      .then((d) => active && setData(d))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const hasEvents = data && data.events.length > 0;

  return (
    <Card
      title="On this day"
      subtitle="Real events from this date in history"
      badge={<LiveBadge />}
      style={style}
      icon={<GlobeIcon width={16} height={16} />}
    >
      {!data ? (
        <ul className="space-y-4">
          {[0, 1, 2].map((i) => (
            <li key={i} className="flex gap-3">
              <div className="skeleton h-4 w-10 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-3/4" />
              </div>
            </li>
          ))}
        </ul>
      ) : hasEvents ? (
        <ul className="space-y-4">
          {data.events.map((e, i) => {
            const body = (
              <>
                <span className="w-11 shrink-0 font-display text-[15px] text-accent-ink tnum">
                  {e.year}
                </span>
                <span className="flex-1 text-[13.5px] leading-relaxed text-dim group-hover:text-ink">
                  {e.text}
                </span>
                {e.url && (
                  <ArrowUpRightIcon
                    width={14}
                    height={14}
                    className="mt-1 shrink-0 text-faint opacity-0 transition-opacity group-hover:opacity-100"
                  />
                )}
              </>
            );
            return (
              <li key={i}>
                {e.url ? (
                  <a
                    href={e.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex gap-3"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="group flex gap-3">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-[13px] text-faint">
          Couldn&apos;t reach Wikipedia just now — check back in a moment.
        </p>
      )}

      <p className="mt-5 text-[11px] text-faint">
        via Wikipedia · historical events
      </p>
    </Card>
  );
}
