import type { CSSProperties, ReactNode } from "react";

export function Card({
  title,
  icon,
  badge,
  children,
  className = "",
  style,
}: {
  title: string;
  icon?: ReactNode;
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <section className={`card animate-in p-5 sm:p-6 ${className}`} style={style}>
      <header className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {icon ? <span className="text-faint">{icon}</span> : null}
          <h2 className="kicker">{title}</h2>
        </div>
        {badge}
      </header>
      {children}
    </section>
  );
}

export function SampleBadge() {
  return (
    <span className="kicker rounded-full border border-line px-2 py-1 text-faint">
      Sample
    </span>
  );
}

export function LiveBadge() {
  return (
    <span className="kicker flex items-center gap-1.5 text-positive">
      <span className="live-dot" />
      Live
    </span>
  );
}
