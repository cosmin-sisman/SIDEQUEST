"use client";
import { useState } from "react";

/** The drawn code boxes of the design, backed by one real input that sits on top of them (invisible). */
export function CodeBoxes({ length, name = "code" }: { length?: number; name?: string }) {
  const [v, setV] = useState("");
  const [focus, setFocus] = useState(false);
  const n = Math.max(length ?? 6, v.length, 1);
  const w = n > 6 ? Math.max(24, Math.floor((342 - (n - 1) * 8) / n)) : 48;
  return (
    <label className="rw g8 jc rel" style={{ cursor: "text" }}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className={"otp mono" + (focus && i === Math.min(v.length, n - 1) ? " on" : "")} style={{ width: `${w}px` }}>
          {v[i] ?? ""}
        </span>
      ))}
      <input
        name={name}
        value={v}
        onChange={(e) => setV(e.target.value.replace(/[\s-]+/g, "").toUpperCase().slice(0, length ?? 24))}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        required
        minLength={length}
        maxLength={length ?? 24}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        aria-label="Code"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, border: "none", background: "transparent", fontSize: "16px", cursor: "text" }}
      />
    </label>
  );
}
