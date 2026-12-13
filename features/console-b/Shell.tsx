import type { ReactNode } from "react";
import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";
import { ConsoleTabBar } from "@/components/shell/ConsoleTabBar";
import { media } from "@/lib/media";

// The console frame of the design (cmtop / csh + cside + ctop + ccont), sized to the viewport instead of the
// fixed artboard height: on desktop the sidebar and the header stay put and only the content column scrolls.

export function ShellM({ title, sub, img, children }: { title: string; sub?: ReactNode; img?: string | null; children: ReactNode }) {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="cmtop">
        <img className="th" src={media(img)} alt="" style={{ width: "36px", height: "36px", borderRadius: "11px", objectFit: "cover", objectPosition: "center 80%" }} />
        <div className="col f1" style={{ minWidth: 0 }}>
          <span className="dsp f20 el">{title}</span>
          {sub ? <span className="mut f12 el">{sub}</span> : null}
        </div>
      </div>
      <div className="col g16" style={{ padding: "16px" }}>
        {children}
      </div>
      <ConsoleTabBar active="More" />
    </div>
  );
}

export function ShellD({ active, title, sub, action, children }: { active: string; title: string; sub?: ReactNode; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", height: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: 0, height: "100dvh" }}>
        <div style={{ display: "grid", minHeight: 0, overflowY: "auto", background: "#0c091d" }}>
          <ConsoleSidebar active={active} />
        </div>
        <div style={{ minWidth: "0", minHeight: 0, height: "100dvh", display: "flex", flexDirection: "column" }}>
          <header className="ctop" style={{ flexShrink: 0 }}>
            <div className="col f1" style={{ minWidth: 0 }}>
              <h1 className="dsp f26" style={{ margin: 0 }}>{title}</h1>
              {sub ? <span className="mut f13">{sub}</span> : null}
            </div>
            {action}
          </header>
          <div className="ccont col g20" style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
