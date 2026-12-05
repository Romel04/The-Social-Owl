"use client";
import { useState } from "react";
import { steps } from "./data";

export default function Process() {
  const [i, setI] = useState(0);
  return (
    <div className="plist">
      {steps.map(([tag, title, text], n) => (
        <button key={tag} className={`pstep ${n === i ? "on" : ""}`} aria-pressed={n === i} onClick={() => setI(n)}>
          <span className="pnum">0{n + 1} / {tag}</span>
          <span><b>{title}</b><span className="ptext">{text}</span></span>
          <span className="parrow" aria-hidden="true">→</span>
        </button>
      ))}
    </div>
  );
}