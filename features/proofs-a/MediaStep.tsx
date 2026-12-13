"use client";
import { useEffect, useRef, useState } from "react";
import { submitStepForm } from "@/features/proofs/actions";
import { SubmitButton } from "./SubmitButton";

const corner = (pos: React.CSSProperties, radius: string): React.CSSProperties => ({ ...pos, borderRadius: radius, borderColor: "#d4ff3a" });

/** Photo / clip proof: real file input (camera on phones), preview in the frame, upload through submitStepForm. */
export function MediaStep({
  stepId, kind, desk, demo, prompt, poster, seconds, pass,
}: { stepId: string; kind: "photo" | "video"; desk?: boolean; demo?: boolean; prompt?: string | null; poster?: string | null; seconds?: number | null; pass?: number | null }) {
  const input = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  const noun = kind === "photo" ? "photo" : "clip";
  return (
    <form action={submitStepForm} className="col g12">
      <input type="hidden" name="stepId" value={stepId} />
      <input
        ref={input}
        type="file"
        name="file"
        accept={kind === "photo" ? "image/*" : "video/*"}
        capture="environment"
        style={{ display: "none" }}
        onChange={(e) => {
          const f = e.target.files?.[0];
          setUrl(f ? URL.createObjectURL(f) : null);
        }}
      />
      <div className="ph" style={{ height: desk ? "300px" : "330px" }}>
        {url ? (
          kind === "photo" ? (
            <img src={url} alt={`Your ${noun}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <video src={url} controls playsInline style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          )
        ) : poster ? (
          <img src={poster} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.35 }} />
        ) : null}
        {url && kind === "video" ? null : (
          <div aria-hidden="true" style={{ position: "absolute", left: "40px", top: "40px", right: "40px", bottom: "40px", pointerEvents: "none" }}>
            <span className="vf" style={corner({ left: "0", top: "0", borderRight: "none", borderBottom: "none" }, "16px 0 0 0")} />
            <span className="vf" style={corner({ right: "0", top: "0", borderLeft: "none", borderBottom: "none" }, "0 16px 0 0")} />
            <span className="vf" style={corner({ left: "0", bottom: "0", borderRight: "none", borderTop: "none" }, "0 0 0 16px")} />
            <span className="vf" style={corner({ right: "0", bottom: "0", borderLeft: "none", borderTop: "none" }, "0 0 16px 0")} />
          </div>
        )}
        {url ? null : (
          <button type="button" className="bt sec" onClick={() => input.current?.click()} style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}>
            {kind === "photo" ? "Take the photo" : "Film the clip"}
          </button>
        )}
      </div>
      <div className="card" style={{ padding: "16px" }}>
        <div className="col g6">
          <span className="b f17">{kind === "photo" ? "What must be in the photo" : "What must be in the clip"}</span>
          {prompt ? <span className="f15">{prompt}</span> : null}
          <span className="mut f13">
            Checked by AI{pass ? `, needs ${Number(pass).toFixed(2)} to pass` : ""}
            {seconds ? `. About ${seconds} seconds` : ""}. Unclear ones go to a person.
          </span>
        </div>
      </div>
      {demo ? (
        <div className="sq-demo">
          <div className="rw g8" style={{ flexWrap: "wrap" }}>
            <span className="f1">Demo: force the AI result</span>
            <button type="submit" name="demo" value="pass" className="bt sm sec">Pass</button>
            <button type="submit" name="demo" value="review" className="bt sm sec">Review</button>
            <button type="submit" name="demo" value="fail" className="bt sm sec">Fail</button>
          </div>
        </div>
      ) : null}
      <div className={desk ? "rw g12" : "mfoot"}>
        <button type="button" className="bt sec" onClick={() => input.current?.click()}>
          {url ? "Retake" : kind === "photo" ? "Open the camera" : "Open the camera"}
        </button>
        <SubmitButton disabled={!url}>{`Use this ${noun}`}</SubmitButton>
      </div>
    </form>
  );
}
