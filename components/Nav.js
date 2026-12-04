"use client";
import { useEffect, useState } from "react";

const links = [["services", "Services"], ["process", "Process"], ["calculator", "Calculator"], ["model", "How we work"], ["faq", "FAQ"]];

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <a href="#top" className="logo">The Social Owl</a>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="menu" aria-label="Primary" className={open ? "open" : ""} onClick={() => setOpen(false)}>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a>
        ))}
        <a href="#contact" className="btn small">Book a call</a>
      </nav>
    </header>
  );
}
