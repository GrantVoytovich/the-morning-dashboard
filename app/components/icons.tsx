import type { SVGProps } from "react";

/* Minimal 1.5px line icons on a 24px grid, currentColor stroke. */

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps) {
  return {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...props,
  };
}

export const CheckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const ActivityIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

export const CalendarIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="4.5" width="18" height="17" rx="2.5" />
    <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
  </svg>
);

export const MailIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const QuoteIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9.5 7C6.9 8 5 10.4 5 13.6V17h4.5v-4.5H8c0-1.8.9-3.1 2.5-3.8L9.5 7ZM18.5 7C15.9 8 14 10.4 14 13.6V17h4.5v-4.5H17c0-1.8.9-3.1 2.5-3.8L18.5 7Z" />
  </svg>
);

export const GlobeIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3Z" />
  </svg>
);

export const FlameIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3c.6 2.6-1.2 3.9-2.4 5.4C8.2 10.1 7 11.7 7 14a5 5 0 0 0 10 0c0-2-1-3.6-2-5-.4 1-1.2 1.6-2 1.6 1-2.4.3-5-1-7.6Z" />
  </svg>
);

export const RouteIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="6" cy="19" r="2.5" />
    <circle cx="18" cy="5" r="2.5" />
    <path d="M8.5 19H14a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h5.5" />
  </svg>
);

export const HeartIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.8 4.3 4.3 0 0 1 19.5 10.5c0 5.4-7.5 10-7.5 10Z" />
  </svg>
);

export const ArrowUpRightIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const MapPinIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 21c4-4.3 7-7.6 7-11a7 7 0 1 0-14 0c0 3.4 3 6.7 7 11Z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>
);

/* Weather glyphs */
export const SunIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
  </svg>
);

export const CloudIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 9.5a3.75 3.75 0 0 1-.5 8.5H7Z" />
  </svg>
);

export const CloudSunIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M8 5.5a3.5 3.5 0 0 1 6.3 1.3M4 7h-.01M6 3.5l.7.7M11.5 3.5l-.7.7M3 10l.7-.7" />
    <path d="M7.5 19a3.5 3.5 0 0 1-.4-6.98A4.8 4.8 0 0 1 16.3 13a3.3 3.3 0 0 1-.3 6H7.5Z" />
  </svg>
);

export const RainIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 15a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 6.5a3.75 3.75 0 0 1-.5 8.5" />
    <path d="M8 18l-1 2M12 18l-1 2M16 18l-1 2" />
  </svg>
);

export const SnowIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 15a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 6.5a3.75 3.75 0 0 1-.5 8.5" />
    <path d="M8 19h.01M12 20h.01M16 19h.01" />
  </svg>
);

export const BoltIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 14a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 5.5a3.75 3.75 0 0 1-.5 8.5" />
    <path d="m12 13-2 3.5h3L11 20" />
  </svg>
);

export const FogIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 13a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 4.5a3.75 3.75 0 0 1-.5 8.5" />
    <path d="M5 17h14M7 20h10" />
  </svg>
);

export const GithubIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9 19c-4 1.5-4-2.5-5.5-3M15 21v-3.2c0-1 .2-1.5.8-2 2.6-.3 5.2-1.3 5.2-5.7a4.4 4.4 0 0 0-1.2-3.1 4 4 0 0 0-.1-3.1s-1-.3-3.3 1.2a11.3 11.3 0 0 0-6 0C6.9 1.3 5.9 1.6 5.9 1.6a4 4 0 0 0-.1 3.1A4.4 4.4 0 0 0 4.5 7.9c0 4.3 2.6 5.3 5.1 5.7-.6.5-.8 1.1-.8 2.1V21" />
  </svg>
);
