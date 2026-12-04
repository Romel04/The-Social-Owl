"use client";
import { useState } from "react";
import { services } from "./data";

export default function Services() {
  const [i, setI] = useState(0);
  const s = services[i];

  const onKey = (e) => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : services.length - 1)) % services.length;
    setI(n);
    document.getElementById(`tab-${services[n].id}`)?.focus();
  };

  return (
    <div className="tabs">
      <div role="tablist" aria-orientation="vertical" onKeyDown={onKey}>
        {services.map((x, n) => (
          <button key={x.id} id={`tab-${x.id}`} role="tab" aria-selected={n === i} aria-controls="svc-panel"
            tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}>{x.t}</button>
        ))}
      </div>
      <div id="svc-panel" role="tabpanel" aria-labelledby={`tab-${s.id}`} key={s.id} className="panel">
        <h3>{s.t}</h3>
        <p className="lede">{s.d}</p>
        <h4>What you get</h4>
        <ul>{s.gets.map((g) => <li key={g}>{g}</li>)}</ul>
        <p className="fit"><strong>Good fit for:</strong> {s.fit}</p>
        <a href="#contact" className="btn small">Talk about this</a>
      </div>
    </div>
  );
}
