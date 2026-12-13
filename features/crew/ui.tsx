import type { CSSProperties } from "react";

// Icons used by the crew / wall / brand / artist screens (paths come from the design).
export const P = {
  star: "M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z",
  scan: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2",
  stand: "M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6",
  person: "M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  check: "M5 12.5l4.5 4.5L19 7.5",
  x: "M6 6l12 12M18 6L6 18",
  clock: "M4 12a8 8 0 1 0 2.500-5.800L4 8M4 4v4h4M12 8v4l3 2",
  chat: "M4 5h16v11H9l-5 4z",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  out: "M10 4H5v16h5M15 8l4 4-4 4M9 12h10",
  undo: "M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12",
  plus: "M12 5v14M5 12h14",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.800 7 11 7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  cal: "M5 6h14v14H5zM5 10h14M9 3v4M15 3v4",
  box: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8",
  send: "M4 12l16-8-6 16-3-7z",
  back: "M15 5l-7 7 7 7",
  arrow: "M9 6l6 6-6 6",
  gift: "M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-4 0-5-4-2.500-4S12 7 12 7zM12 7c4 0 5-4 2.500-4S12 7 12 7z",
};

export function Ic({ d, size = 18, stroke = "currentColor", sw = 2, style }: { d: string; size?: number; stroke?: string; sw?: number; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path d={d} />
    </svg>
  );
}

export function Logo({ box = 32, font = 20 }: { box?: number; font?: number }) {
  return (
    <span className="rw g10">
      <span className="it" style={{ width: box, height: box, borderRadius: Math.round(box * 0.29), background: "#d4ff3a" }}>
        <Ic d={P.star} size={Math.round(box * 0.56)} stroke="#100c24" />
      </span>
      <span className="dsp" style={{ fontSize: font, color: "#f7f3ea" }}>
        sidequest
      </span>
    </span>
  );
}

const TZ = "Europe/Bucharest";
/** 21:52 in the event's time zone. */
export const hhmm = (iso: string | null | undefined) =>
  iso ? new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso)) : "";
/** 2026-05-02 in the event's time zone. */
export const dayOf = (iso: string | Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(iso));
export const dayLabel = (iso: string | Date) => new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "long" }).format(new Date(iso));
export const shortDay = (day: string) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short" }).format(new Date(day + "T12:00:00Z"));
export const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);
export const COLOURS = ["#4cd3ff", "#ffc83a", "#ff5b3a", "#8c6bff", "#d4ff3a"];
