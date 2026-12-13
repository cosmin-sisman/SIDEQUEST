import type { ReactNode } from "react";
import { setSetting, toggleConnection, logout, finishOnboarding } from "./actions";

/** A drawn switch that really toggles a value under fans.settings (path like "notifications.push"). */
export function SettingToggle({ path, on }: { path: string; on: boolean }) {
  return (
    <form action={setSetting}>
      <input type="hidden" name="path" value={path} />
      <input type="hidden" name="value" value={on ? "0" : "1"} />
      <button type="submit" className={on ? "tg on" : "tg"} role="switch" aria-checked={on} aria-label={path.replace(/[._]/g, " ")} style={{ padding: 0 }}>
        <i />
      </button>
    </form>
  );
}

/** A value picker under fans.settings rendered as the muted value of a list row. */
export function SettingSelect({ path, value, options }: { path: string; value: string; options: string[] }) {
  return (
    <form action={setSetting} className="rw g8">
      <input type="hidden" name="path" value={path} />
      <select name="value" defaultValue={value} className="mut f14" aria-label={path.replace(/[._]/g, " ")}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <button type="submit" className="cp sm line">Save</button>
    </form>
  );
}

/** Connect / Connected control of an account card (simulated link stored in fans.connections). */
export function ConnectButton({ k, on, offLabel = "Connect", onLabel = "Connected", offClass = "bt sm sec", manage }: { k: string; on: boolean; offLabel?: string; onLabel?: string; offClass?: string; manage?: boolean }) {
  if (manage) {
    return (
      <form action={toggleConnection}>
        <input type="hidden" name="key" value={k} />
        <button type="submit" className={on ? "bt xs line" : "bt xs"}>{on ? "Disconnect" : "Connect"}</button>
      </form>
    );
  }
  return (
    <form action={toggleConnection}>
      <input type="hidden" name="key" value={k} />
      {on ? (
        <button type="submit" className="cp lime" aria-label={`${onLabel}. Tap to disconnect`}>
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          {onLabel}
        </button>
      ) : (
        <button type="submit" className={offClass}>{offLabel}</button>
      )}
    </form>
  );
}

export function LogoutButton({ className = "bt full sec", children = "Log out" }: { className?: string; children?: ReactNode }) {
  return (
    <form action={logout} style={{ display: "contents" }}>
      <button type="submit" className={className}>{children}</button>
    </form>
  );
}

export function FinishButton({ className = "bt full", children = "Start playing" }: { className?: string; children?: ReactNode }) {
  return (
    <form action={finishOnboarding} style={{ display: "contents" }}>
      <button type="submit" className={className}>{children}</button>
    </form>
  );
}
