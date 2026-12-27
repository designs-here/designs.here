import { useEffect, useRef } from "react";
import { contactForm } from "./contact-form.js";
import "./contact-form.css";

/** `onSend` gets { name, need, when, email }. If it returns a promise, the thank-you waits for it. */
export function ContactForm({ needs = ["a website", "a logo", "an app", "some advice"], onSend }) {
  const form = useRef(null);
  const latest = useRef(onSend);
  latest.current = onSend;
  useEffect(() => contactForm(form.current, { onSend: (answers) => latest.current?.(answers) }), []);
  return (
    <form ref={form} className="dh-letter">
      <p>
        Hello, I’m <span><input name="name" placeholder="your name" aria-label="Your name" autoComplete="name" required />.</span> I’d like help with{" "}
        <select name="need" aria-label="What you need">{needs.map((need) => <option key={need}>{need}</option>)}</select> by{" "}
        <span><input name="when" placeholder="when" aria-label="By when" />.</span> You can reach me at{" "}
        <span><input type="email" name="email" placeholder="your email" aria-label="Your email" autoComplete="email" required />.</span>
      </p>
      <button><span>Send</span></button>
      <div className="dh-letter-done" role="status" />
    </form>
  );
}
