import type { ReactNode } from "react";

/** Renders the phone screen below 1100px and the desktop screen above (see app/globals.css). */
export function Responsive({ m, d }: { m: ReactNode; d: ReactNode }) {
  return (
    <>
      <div className="rsp-m">{m}</div>
      <div className="rsp-d">{d}</div>
    </>
  );
}
