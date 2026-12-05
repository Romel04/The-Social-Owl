import Nav from "../components/Nav";
import OwlEyes from "../components/OwlEyes";
import Process from "../components/Process";
import Tech from "../components/Tech";
import Calculator from "../components/Calculator";
import ContactForm from "../components/ContactForm";
import { stats, pillars, services, industries, why, jobs, channels, whatsapp } from "../components/data";

const Head = ({ label, title, lead }) => (
  <div className="head"><p className="label">{label}</p><h2>{title}</h2>{lead && <p className="sublead">{lead}</p>}</div>
);

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section id="home" className="hero"><div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="pill"><i className="dot" />Global AI-powered growth partner</p>
              <h1>Grow smarter. Sell more. <span className="grad">Scale faster.</span></h1>
              <p className="lead">The Social Owl is a global AI-powered marketing, lead generation and sales growth agency helping businesses attract customers, increase conversions and accelerate revenue, across every industry at every scale.</p>
              <div className="cta"><a href="#contact" className="btn">Book a free consultation</a><a href="#services" className="btn ghost">Explore our services</a></div>
            </div>
            <div className="owlbox"><OwlEyes /><p>Say hi. It is watching.</p></div>
          </div>
          <dl className="stats">{stats.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>
        </div></section>

        <section id="about"><div className="wrap about">
          <div>
            <p className="label">About The Social Owl</p>
            <h2>A global business growth partner, not just another agency.</h2>
            <p>The Social Owl is a remote-first, globally distributed company that combines human expertise, artificial intelligence and automated systems to deliver measurable business outcomes.</p>
            <p>We do not sell services. We engineer growth. From the first lead to the final close, we build the marketing, technology and sales systems that turn attention into revenue.</p>
            <p>Our mission: help businesses grow smarter, sell more and scale faster.</p>
          </div>
          <div className="pillars">{pillars.map(([k, t, d], n) => (
            <article key={k}><p className="mono">0{n + 1} / {k}</p><h3>{t}</h3><p>{d}</p></article>))}</div>
        </div></section>

        <section id="services"><div className="wrap">
          <Head label="Our services" title="Six departments. One growth engine." lead="Every service is designed to move one number, your revenue. We combine marketing, sales, technology and automation into one system." />
          <div className="cards">{services.map(([ic, t, d, tags], n) => (
            <article key={t} className="card"><p className="mono">0{n + 1} / department</p><span className="ico">{ic}</span>
              <h3>{t}</h3><p>{d}</p><ul className="tags">{tags.map((x) => <li key={x}>{x}</li>)}</ul></article>))}</div>
        </div></section>

        <section id="industries" className="alt"><div className="wrap">
          <Head label="Industries we serve" title="Built for every industry that wants to grow." lead="Whether you sell property, products, services or experiences, we build the growth engine that fits your business." />
          <div className="inds">{industries.map(([t, d], n) => <div key={t}><p className="mono">/0{n + 1}</p><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div></section>

        <section id="process"><div className="wrap">
          <Head label="How we work" title="A proven five-step growth system." lead="Every engagement follows the same framework. Simple, predictable, scalable. Select a step to focus it." />
          <Process />
        </div></section>

        <section id="why" className="alt"><div className="wrap">
          <Head label="Why choose us" title="Built different. Built to scale." />
          <div className="cards">{why.map(([ic, t, d]) => <article key={t} className="card slim"><span className="ico">{ic}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
        </div></section>

        <section id="calculator"><div className="wrap">
          <Head label="Growth calculator" title="See what better conversion is worth." />
          <Calculator />
        </div></section>

        <section id="technology" className="alt"><div className="wrap">
          <Head label="Our technology and AI" title="The intelligence behind every result." lead="We do not just use AI, we build with it. Six core technologies combine into one growth engine." />
          <Tech />
        </div></section>

        <section id="careers"><div className="wrap">
          <Head label="Careers" title="Build the future of business growth." lead="We are hiring across every department. Remote-first, global team, real ownership." />
          <div className="jobs">{jobs.map(([t, meta]) => (
            <a key={t} href="#contact" className="job"><span><b>{t}</b><small>{meta.join("  •  ")}</small></span><i aria-hidden="true">→</i></a>))}</div>
        </div></section>

        <section id="contact" className="alt"><div className="wrap contact">
          <div>
            <p className="label">Contact us</p>
            <h2>Let&rsquo;s build your growth engine.</h2>
            <p className="sublead">Book a free consultation. We will audit your business, find the biggest opportunities and show you how we would scale it. No obligation.</p>
            <div className="chans">{channels.map(([ic, l, v, h]) => (
              <a key={l} href={h} className="chan" {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}><span className="ico">{ic}</span><span><small>{l}</small><b>{v}</b></span></a>))}</div>
          </div>
          <ContactForm />
        </div></section>
      </main>

      <footer><div className="wrap">
        <div className="fgrid">
          <div><a href="#home" className="logo"><span className="mark">🦉</span>THE SOCIAL OWL</a>
            <p>A global AI-powered marketing, lead generation and sales growth agency helping businesses acquire customers, increase sales and scale faster.</p></div>
          <div><h4>Company</h4><a href="#about">About</a><a href="#careers">Careers</a><a href="#contact">Contact</a></div>
          <div><h4>Services</h4>{services.map(([, t]) => <a key={t} href="#services">{t}</a>)}</div>
          <div><h4>Connect</h4><a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="#">LinkedIn</a><a href="#">Instagram</a><a href="#">YouTube</a></div>
        </div>
        <p className="fine"><span>&copy; 2026 The Social Owl. All rights reserved.</span><span>Global &bull; Remote &bull; AI-powered</span></p>
      </div></footer>
    </>
  );
}