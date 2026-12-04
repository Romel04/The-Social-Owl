"use client";
import { useEffect, useRef, useState } from "react";

export default function OwlEyes() {
  const root = useRef(null);
  const [blink, setBlink] = useState(false);

  const doBlink = () => { setBlink(true); setTimeout(() => setBlink(false), 180); };

  useEffect(() => {
    const move = (e) => {
      root.current?.querySelectorAll(".pupil").forEach((p) => {
        const r = p.parentElement.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const a = Math.atan2(dy, dx);
        const d = Math.min(r.width * 0.2, Math.hypot(dx, dy) / 10);
        p.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px)`;
      });
    };
    window.addEventListener("pointermove", move);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = calm ? null : setInterval(doBlink, 5200);
    return () => { window.removeEventListener("pointermove", move); timer && clearInterval(timer); };
  }, []);

  return (
    <button className="eyes" ref={root} onClick={doBlink} aria-label="The Social Owl mascot. Press to make it blink.">
      {[0, 1].map((i) => (
        <span className="eye" key={i}>
          <span className="pupil" />
          <span className={`lid ${blink ? "shut" : ""}`} />
        </span>
      ))}
      <span className="beak" />
    </button>
  );
}
