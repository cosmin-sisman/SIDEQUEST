// Icons and the drawn map, lifted as JSX from the generated design screens (features/home only).
import type { CSSProperties, ReactNode } from "react";

const I: Record<string, ReactNode> = {
  i0: <><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" /></>,
  i1: <><path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" /></>,
  i2: <><path d="M5 12.5l4.5 4.5L19 7.5" /></>,
  i3: <><path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" /></>,
  i4: <><circle cx="13" cy="4" r="2" /><path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" /></>,
  i5: <><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  i6: <><path d="M9 5l7 7-7 7" /></>,
  i7: <><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" /></>,
  i8: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  i9: <><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" /></>,
  i10: <><path d="M4 6h16M7 12h10M10 18h4" /></>,
  i11: <><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12" /><circle cx="16" cy="6" r="2" /><circle cx="8" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></>,
  i12: <><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" /></>,
  i13: <><path d="M15 5l-7 7 7 7" /></>,
  i14: <><path d="M6 6l12 12M18 6L6 18" /></>,
  i15: <><path d="M4 12a8 8 0 1 0 2.500-5.800L4 8M4 4v4h4M12 8v4l3 2" /></>,
  i16: <><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  i17: <><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" /></>,
  i18: <><path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z" /></>,
  i19: <><path d="M4 5h16v11H9l-5 4z" /><path d="M10 9a2 2 0 1 1 2.800 1.800c-.500.300-.800.700-.800 1.200M12 14v.3" /></>,
  i20: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></>,
  i21: <><path d="M12 5v14M5 12h14" /></>,
  i22: <><path d="M5 12h14" /></>,
  i23: <><circle cx="12" cy="12" r="4" /></>,
  i24: <><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></>,
  i25: <><path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" /></>,
  i26: <><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" /></>,
  i27: <><path d="M3 7h16v12H3zM3 7l12-3v3M15 13h3" /></>,
  i28: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" /></>,
  i29: <><path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" /></>,
  i30: <><circle cx="12" cy="12" r="3" /><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" /></>,
  i31: <><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" /></>,
  i32: <><circle cx="12" cy="12" r="9" /><path d="M15.500 8.500l-2 5-5 2 2-5z" /></>,
};

export function Ico({ k, s = 18, c = "currentColor", w = 2, style }: { k: string; s?: number; c?: string; w?: number; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {I[k] ?? null}
    </svg>
  );
}

export function MapArtM() {
  return (
    <svg aria-hidden="true" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
      <rect width="390" height="844" fill="#151031" /><path d="M242 0 C273 152 382 135 390 287 L390 0 Z" fill="#1a2552" /><path d="M-10 253 C117 219 195 422 400 388" stroke="#221c47" strokeWidth="12" fill="none" /><path d="M140 -10 C156 338 117 591 164 854" stroke="#221c47" strokeWidth="9" fill="none" /><path d="M-10 658 C156 591 273 760 400 625" stroke="#1d1840" strokeWidth="6" fill="none" /><path d="M289 253 C273 464 312 675 281 854" stroke="#1d1840" strokeWidth="6" fill="none" /><ellipse cx="78.0" cy="185.68" rx="78.0" ry="75.96" fill="#ff5b3a" fillOpacity="0.16" stroke="#ff5b3a" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(-12 78.0 185.68)" /><ellipse cx="241.8" cy="506.4" rx="66.30000000000001" ry="84.4" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(10 241.8 506.4)" /><ellipse cx="78.0" cy="675.2" rx="66.30000000000001" ry="59.080000000000005" fill="#ffb020" fillOpacity="0.16" stroke="#ffb020" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(6 78.0 675.2)" />
    </svg>
  );
}

export function MapArtD() {
  return (
    <svg aria-hidden="true" viewBox="0 0 760 640" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
      <rect width="760" height="640" fill="#151031" /><path d="M471 0 C532 115 745 102 760 218 L760 0 Z" fill="#1a2552" /><path d="M-10 192 C228 166 380 320 770 294" stroke="#221c47" strokeWidth="23" fill="none" /><path d="M274 -10 C304 256 228 448 319 650" stroke="#221c47" strokeWidth="18" fill="none" /><path d="M-10 499 C304 448 532 576 770 474" stroke="#1d1840" strokeWidth="12" fill="none" /><path d="M562 192 C532 352 608 512 547 650" stroke="#1d1840" strokeWidth="11" fill="none" /><ellipse cx="152.0" cy="140.8" rx="152.0" ry="57.599999999999994" fill="#ff5b3a" fillOpacity="0.16" stroke="#ff5b3a" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(-12 152.0 140.8)" /><ellipse cx="471.2" cy="384.0" rx="129.20000000000002" ry="64.0" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(10 471.2 384.0)" /><ellipse cx="152.0" cy="512.0" rx="129.20000000000002" ry="44.800000000000004" fill="#ffb020" fillOpacity="0.16" stroke="#ffb020" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(6 152.0 512.0)" />
    </svg>
  );
}
