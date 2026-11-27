import type { CSSProperties } from "react";
import { Card, SampleBadge } from "./Card";
import { MailIcon } from "./icons";
import { inbox } from "../lib/sample-data";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function InboxCard({ style }: { style?: CSSProperties }) {
  const unread = inbox.filter((m) => m.unread).length;

  return (
    <Card
      title="Inbox"
      subtitle="Latest messages in your inbox"
      style={style}
      icon={<MailIcon width={16} height={16} />}
      badge={
        <div className="flex items-center gap-2">
          <span className="kicker tnum text-dim">{unread} unread</span>
          <SampleBadge />
        </div>
      }
    >
      <ul className="-mx-2">
        {inbox.map((m) => (
          <li key={m.id}>
            <div className="flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-white/[0.03]">
              <span
                className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-medium"
                style={{
                  background: "var(--color-accent-soft)",
                  color: "var(--color-accent-ink)",
                }}
              >
                {initials(m.sender)}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`truncate text-[14px] ${
                      m.unread ? "text-ink" : "text-dim"
                    }`}
                  >
                    {m.sender}
                  </span>
                  <span className="shrink-0 text-[11px] text-faint tnum">
                    {m.time}
                  </span>
                </div>
                <div
                  className={`truncate text-[13px] ${
                    m.unread ? "text-dim" : "text-faint"
                  }`}
                >
                  {m.subject}
                </div>
                <div className="truncate text-[12px] text-faint">
                  {m.preview}
                </div>
              </div>

              {m.unread && (
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-label="unread"
                />
              )}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
