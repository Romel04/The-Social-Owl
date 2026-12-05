"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => { e.preventDefault(); /* TODO: send to your API route or email service */ setSent(true); };

  if (sent) return <p className="sent" role="status">Thank you! We will reach out within 24 hours.</p>;

  return (
    <form onSubmit={onSubmit} className="form">
      <div className="two"><label>First name<input required placeholder="John" autoComplete="given-name" /></label>
        <label>Last name<input required placeholder="Doe" autoComplete="family-name" /></label></div>
      <label>Business email<input type="email" required placeholder="john@company.com" autoComplete="email" /></label>
      <label>Company / industry<input placeholder="Your company name" autoComplete="organization" /></label>
      <label>What do you need help with?
        <select>
          <option>Lead generation and customer acquisition</option><option>Digital marketing and advertising</option>
          <option>Sales growth and closing support</option><option>AI and business automation</option><option>Full growth partnership</option>
        </select></label>
      <label>Tell us about your goals<textarea rows={4} placeholder="What does success look like in the next 90 days?" /></label>
      <button type="submit" className="btn full">Book my free consultation</button>
    </form>
  );
}