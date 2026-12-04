"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    // TODO: send to your API route, Formspree, or email service.
    setSent(true);
  }

  if (sent)
    return (
      <p className="sent" role="status">
        Thanks, we have your message. We will reply within one business day.
      </p>
    );

  return (
    <form onSubmit={onSubmit} className="form">
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Work email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Company<input name="company" autoComplete="organization" /></label>
      <label>What do you want to grow?
        <textarea name="goal" rows={4} required />
      </label>
      <button type="submit" className="btn">Book a free growth call</button>
    </form>
  );
}
