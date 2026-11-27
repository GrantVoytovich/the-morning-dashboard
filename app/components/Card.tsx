import type { CSSProperties, ReactNode } from "react";

export function Card({
  title,
  subtitle,
  icon,
  badge,
  children,
  className = "",
  style,
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <section className={`card animate-in p-5 sm:p-6 ${className}`} style={style}>
      <header className="mb-5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            {icon ? <span className="text-faint">{icon}</span> : null}
            <h2 className="kicker">{title}</h2>
          </div>
          {subtitle ? (
            <p className="mt-2 text-[12.5px] leading-snug text-faint">
              {subtitle}
            </p>
          ) : null}
        </div>
        <div className="shrink-0 pt-0.5">{badge}</div>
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
