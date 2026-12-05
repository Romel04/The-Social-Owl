"use client";
import { useState } from "react";
import { tech } from "./data";

export default function Tech() {
    const [i, setI] = useState(0);
    return (
        <div className="tech">
            <div className="tlist">
                {tech.map(([ic, t, d], n) => (
                    <button key={t} className={`titem ${n === i ? "on" : ""}`} onMouseEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)}>
                        <span className="ticon">{ic}</span><span><b>{t}</b><small>{d}</small></span>
                    </button>
                ))}
            </div>
            <div className="tvis" aria-hidden="true">
                <i className="orbit o1" /><i className="orbit o2" />
                {tech.map(([ic], n) => <span key={n} className={`node n${n + 1} ${n === i ? "on" : ""}`}>{ic}</span>)}
                <span className="core">🦉</span>
            </div>
        </div>
    );
}