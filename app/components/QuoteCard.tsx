"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Card, LiveBadge } from "./Card";
import { QuoteIcon } from "./icons";

type QuoteData = {
  quote: string;
  author: string;
  source: string;
  live: boolean;
};

export function QuoteCard({ style }: { style?: CSSProperties }) {
  const [data, setData] = useState<QuoteData | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/quote")
      .then((r) => r.json())
      .then((d) => active && setData(d))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const badge = !data ? (
    <LiveBadge />
  ) : data.live ? (
    <LiveBadge />
  ) : (
    <span className="kicker rounded-full border border-line px-2 py-1 text-faint">
      Curated
    </span>
  );

  return (
    <Card
      title="Quote of the day"
      subtitle="A little daily inspiration"
      badge={badge}
      style={style}
      icon={<QuoteIcon width={16} height={16} />}
    >
      {!data ? (
        <div className="space-y-2.5">
          <div className="skeleton h-5 w-full" />
          <div className="skeleton h-5 w-11/12" />
          <div className="skeleton h-5 w-2/3" />
          <div className="skeleton mt-4 h-3.5 w-28" />
        </div>
      ) : (
        <figure>
          <QuoteIcon
            width={22}
            height={22}
            className="mb-3 text-accent-ink opacity-70"
          />
          <blockquote className="font-display text-xl leading-snug text-ink sm:text-[22px]">
            {data.quote}
          </blockquote>
          <figcaption className="mt-4 text-[13px] text-dim">
            — {data.author}
          </figcaption>
        </figure>
      )}

      <p className="mt-5 text-[11px] text-faint">
        via {data?.source ?? "ZenQuotes"}
      </p>
    </Card>
  );
}
