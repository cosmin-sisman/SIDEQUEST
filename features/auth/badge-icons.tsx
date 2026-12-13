// Simple line icons for badge tiles, keyed by badges.icon.
const PATHS: Record<string, string[]> = {
  brush: ["M4 20c0-3 1.5-4.5 4-4.5 0 2.500-1.500 4.500-4 4.500z", "M10 14L19.500 4.500a1.500 1.500 0 0 1 2 2L12 16z"],
  flame: ["M12 22c4 0 7-2.800 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.200 3 7 7 7z"],
  link: ["M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1", "M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"],
  ear: ["M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0", "M10 9.500a2 2 0 0 1 4 0c0 1-1 1.500-1.500 2.500"],
  users: ["M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z", "M2.500 20c0-3.500 3-5.500 6.500-5.500s6.500 2 6.500 5.500", "M16 4.500a3.500 3.500 0 0 1 0 6.500", "M18 14.800c2 .700 3.500 2.400 3.500 5.200"],
  snow: ["M12 2v20", "M3.300 7l17.400 10", "M20.700 7L3.300 17", "M9.500 4.500L12 7l2.500-2.500", "M9.500 19.500L12 17l2.500 2.500"],
  leaf: ["M5 19c0-8 5-14 15-14 0 10-6 15-14 15", "M5 19c3-5 6-8 10-10"],
  trophy: ["M8 4h8v6a4 4 0 0 1-8 0z", "M8 6H4c0 3 1.500 5 4 5", "M16 6h4c0 3-1.500 5-4 5", "M12 14v4", "M8 20h8"],
  stage: ["M3 9h18", "M5 9v11", "M19 9v11", "M3 20h18", "M8 9l-2-5", "M16 9l2-5", "M12 9V4"],
  sun: ["M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M12 2v2.500", "M12 19.500V22", "M2 12h2.500", "M19.500 12H22", "M4.900 4.900l1.800 1.800", "M17.300 17.300l1.800 1.800", "M4.900 19.100l1.800-1.800", "M17.300 6.700l1.800-1.800"],
};
const MEDAL = ["M12 20a5 5 0 1 0 0-10 5 5 0 0 0 0 10z", "M9 10L6 3h4l2 4 2-4h4l-3 7"];

export function BadgeIcon({ icon, size = 28 }: { icon?: string | null; size?: number }) {
  const paths = PATHS[(icon ?? "").toLowerCase()] ?? MEDAL;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
