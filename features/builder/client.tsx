"use client";

import { useState } from "react";

// Editors for the two proof settings that are lists: quiz questions and the options of a "picked for the fan" step.
// Each keeps its rows in state and posts them as JSON in a hidden field the server action reads.

const box = { flex: 1, width: "100%" } as const;

export type QuizQuestion = { q: string; options: string[]; answer: number };

const blankQuestion = (): QuizQuestion => ({ q: "", options: ["", "", "", ""], answer: 0 });
const four = (o: unknown) => {
  const list = Array.isArray(o) ? o.map((x) => String(x ?? "")) : [];
  return [0, 1, 2, 3].map((i) => list[i] ?? "");
};

export function QuizEditor({ initial }: { initial: unknown }) {
  const start: QuizQuestion[] = Array.isArray(initial)
    ? initial.map((x: any) => ({ q: String(x?.q ?? ""), options: four(x?.options), answer: Math.min(3, Math.max(0, Number(x?.answer ?? 0) || 0)) }))
    : [];
  const [rows, setRows] = useState<QuizQuestion[]>(start.length ? start : [blankQuestion()]);
  const patch = (i: number, p: Partial<QuizQuestion>) => setRows((r) => r.map((x, k) => (k === i ? { ...x, ...p } : x)));
  return (
    <div className="col g12">
      <input type="hidden" name="cfg_questions_json" value={JSON.stringify(rows)} />
      {rows.map((row, i) => (
        <div key={i} className="card dash col g8" style={{ padding: "12px 14px", borderRadius: "16px" }}>
          <div className="rw g8">
            <span className="stn" style={{ width: "26px", height: "26px" }}>{i + 1}</span>
            <span className="lab f1">Question {i + 1}</span>
            <button type="button" className="bt xs dline" disabled={rows.length === 1} onClick={() => setRows((r) => r.filter((_, k) => k !== i))}>Remove</button>
          </div>
          <div className="inp md">
            <input value={row.q} onChange={(e) => patch(i, { q: e.target.value })} placeholder="What do you ask?" aria-label={`Question ${i + 1}`} required style={box} />
          </div>
          {row.options.map((o, k) => (
            <label key={k} className="rw g8" style={{ cursor: "pointer" }}>
              <input type="radio" name={`quiz_right_${i}`} checked={row.answer === k} onChange={() => patch(i, { answer: k })} aria-label={`Option ${k + 1} is the right answer`} style={{ accentColor: "#d4ff3a" }} />
              <div className="inp md f1" style={{ minHeight: "36px" }}>
                <input value={o} onChange={(e) => patch(i, { options: row.options.map((x, j) => (j === k ? e.target.value : x)) })} placeholder={`Option ${k + 1}`} aria-label={`Question ${i + 1}, option ${k + 1}`} required={k < 2} style={box} />
              </div>
              {row.answer === k ? <span className="cp sm ok">Right</span> : null}
            </label>
          ))}
        </div>
      ))}
      <button type="button" className="bt sm sec" style={{ alignSelf: "flex-start" }} onClick={() => setRows((r) => [...r, blankQuestion()])}>Add a question</button>
    </div>
  );
}

export type AdaptiveOption = { title: string; summary: string };

export function OptionsEditor({ initial }: { initial: unknown }) {
  const start: AdaptiveOption[] = Array.isArray(initial)
    ? initial.map((x: any) => (x && typeof x === "object" ? { title: String(x.title ?? x.id ?? ""), summary: String(x.summary ?? "") } : { title: String(x ?? ""), summary: "" }))
    : [];
  const [rows, setRows] = useState<AdaptiveOption[]>(start.length ? start : [{ title: "", summary: "" }, { title: "", summary: "" }]);
  const patch = (i: number, p: Partial<AdaptiveOption>) => setRows((r) => r.map((x, k) => (k === i ? { ...x, ...p } : x)));
  return (
    <div className="col g8">
      <input type="hidden" name="cfg_options_json" value={JSON.stringify(rows)} />
      {rows.map((row, i) => (
        <div key={i} className="rw g8" style={{ alignItems: "flex-start" }}>
          <span className="stn" style={{ width: "26px", height: "26px", marginTop: "6px" }}>{i + 1}</span>
          <div className="col g6 f1">
            <div className="inp md" style={{ minHeight: "36px" }}>
              <input value={row.title} onChange={(e) => patch(i, { title: e.target.value })} placeholder="Option title" aria-label={`Option ${i + 1} title`} required={i === 0} style={box} />
            </div>
            <div className="inp md" style={{ minHeight: "36px" }}>
              <input value={row.summary} onChange={(e) => patch(i, { summary: e.target.value })} placeholder="Short description" aria-label={`Option ${i + 1} description`} style={box} />
            </div>
          </div>
          <button type="button" className="bt xs dline" style={{ marginTop: "6px" }} disabled={rows.length === 1} onClick={() => setRows((r) => r.filter((_, k) => k !== i))}>Remove</button>
        </div>
      ))}
      <button type="button" className="bt sm sec" style={{ alignSelf: "flex-start" }} onClick={() => setRows((r) => [...r, { title: "", summary: "" }])}>Add an option</button>
    </div>
  );
}
