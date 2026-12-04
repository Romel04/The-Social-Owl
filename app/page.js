import Nav from "../components/Nav";
import OwlEyes from "../components/OwlEyes";
import Services from "../components/Services";
import Process from "../components/Process";
import Calculator from "../components/Calculator";
import ContactForm from "../components/ContactForm";
import { faqs } from "../components/data";

const model = [
  { t: "Remote", d: "Work with our team from anywhere, across time zones." },
  { t: "Cloud-based", d: "Shared tools and live reports, so you always see progress." },
  { t: "Performance-driven", d: "We are judged on leads and sales, not on activity." },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero">
          <OwlEyes />
          <h1>Grow smarter. Sell more. Scale faster.</h1>
          <p className="lead">The Social Owl is a global marketing agency that uses AI to generate leads and grow sales for businesses of every size.</p>
          <div className="cta">
            <a href="#contact" className="btn">Book a free growth call</a>
            <a href="#calculator" className="btn ghost">Estimate your growth</a>
          </div>
        </section>

        <section id="services" className="section">
          <h2>What we do</h2>
          <Services />
        </section>

        <section id="process" className="section band">
          <h2>How a project runs</h2>
          <Process />
        </section>

        <section id="calculator" className="section night">
          <h2>See what better conversion is worth</h2>
          <Calculator />
        </section>

        <section id="model" className="section">
          <h2>Built for results, run in the cloud</h2>
          <div className="grid">
            {model.map((m) => (<article key={m.t}><h3>{m.t}</h3><p>{m.d}</p></article>))}
          </div>
        </section>

        <section id="faq" className="section band">
          <h2>Questions we hear often</h2>
          <div className="faq">
            {faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div>
            <h2>Tell us what you want to grow</h2>
            <p>Share your goal and we will reply with a plan and a clear next step. No pitch deck, no pressure.</p>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="footer">
        <span>The Social Owl (TSO)</span>
        <span>Help businesses grow smarter, sell more and scale faster.</span>
      </footer>
    </>
  );
}
