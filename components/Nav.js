"use client";
import { useEffect, useState } from "react";

const links = [["home", "Home"], ["about", "About"], ["services", "Services"], ["industries", "Industries"], ["technology", "Technology"], ["careers", "Careers"], ["contact", "Contact"]];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="nav-in">
        <a href="#home" className="logo"><span className="mark">🦉</span>THE SOCIAL OWL</a>
        <nav id="menu" aria-label="Primary" className={open ? "open" : ""} onClick={() => setOpen(false)}>
          {links.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a>)}
        </nav>
        <a href="#contact" className="btn hide-sm">Book a consultation</a>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
    </header>
  );
}