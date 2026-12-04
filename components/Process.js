"use client";
import { useState } from "react";
import { steps } from "./data";

export default function Process() {
  const [i, setI] = useState(0);
  const s = steps[i];
  return (
    <div className="stepper">
      <div className="track" style={{ "--p": i / (steps.length - 1) }}>
        {steps.map((x, n) => (
          <button key={x.t} onClick={() => setI(n)} aria-current={n === i ? "step" : undefined} className={n <= i ? "done" : ""}>
            <span className="dot">{n + 1}</span>
            <span className="lbl">{x.t}</span>
          </button>
        ))}
      </div>
      <div className="panel" key={s.t} aria-live="polite">
        <h3>{s.t} <small>{s.when}</small></h3>
        <div className="two">
          <div><h4>What we do</h4><p>{s.we}</p></div>
          <div><h4>What we need from you</h4><p>{s.you}</p></div>
        </div>
        <div className="nextrow">
          <button className="ghost" disabled={i === 0} onClick={() => setI(i - 1)}>Back</button>
          {i < steps.length - 1
            ? <button className="btn small" onClick={() => setI(i + 1)}>Next: {steps[i + 1].t}</button>
            : <a href="#contact" className="btn small">Start with an audit</a>}
        </div>
      </div>
    </div>
  );
}
