"use client";
import { useState } from "react";

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");

function Slider({ label, value, set, min, max, step, fmt }) {
  return (
    <label className="slider">
      <span>{label}<b>{fmt(value)}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} />
    </label>
  );
}

export default function Calculator() {
  const [visitors, setV] = useState(5000);
  const [conv, setC] = useState(2);
  const [close, setCl] = useState(20);
  const [deal, setD] = useState(500);
  const [lift, setL] = useState(30);

  const calc = (c) => { const leads = visitors * (c / 100); const sales = leads * (close / 100); return { leads, sales, rev: sales * deal }; };
  const now = calc(conv);
  const goal = calc(conv * (1 + lift / 100));
  const max = Math.max(goal.rev, 1);

  return (
    <div className="calc">
      <div className="inputs">
        <Slider label="Monthly website visitors" value={visitors} set={setV} min={500} max={100000} step={500} fmt={(v) => v.toLocaleString("en-US")} />
        <Slider label="Visitors who become leads" value={conv} set={setC} min={0.5} max={10} step={0.5} fmt={(v) => v + "%"} />
        <Slider label="Leads who become customers" value={close} set={setCl} min={5} max={60} step={1} fmt={(v) => v + "%"} />
        <Slider label="Average sale value" value={deal} set={setD} min={50} max={10000} step={50} fmt={money} />
        <Slider label="Lead conversion improvement you want" value={lift} set={setL} min={0} max={100} step={5} fmt={(v) => "+" + v + "%"} />
      </div>
      <div className="out" aria-live="polite">
        {[["Today", now], ["With your target", goal]].map(([name, r], n) => (
          <div key={name} className="row">
            <div className="bar"><i style={{ width: `${(r.rev / max) * 100}%` }} className={n ? "t" : ""} /></div>
            <p><strong>{name}</strong>: {Math.round(r.leads).toLocaleString("en-US")} leads, {Math.round(r.sales).toLocaleString("en-US")} customers, <b>{money(r.rev)}</b> a month</p>
          </div>
        ))}
        <p className="gain">That is about <b>{money(goal.rev - now.rev)}</b> more revenue each month.</p>
        <p className="note">This is a simple estimate from your own inputs, not a promise of results.</p>
        <a href="#contact" className="btn small">Plan how to reach this</a>
      </div>
    </div>
  );
}
