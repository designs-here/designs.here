import { useEffect, useRef } from "react";
import { signInCard } from "./sign-in-card.js";
import "./sign-in-card.css";

/** `send(email)` emails the code. `check(email, code)` promises true or false. `onIn(email)` runs once they are in. */
export function SignInCard({ send, check, onIn }) {
  const root = useRef(null);
  const latest = useRef(null);
  latest.current = { send, check, onIn };
  useEffect(
    () =>
      signInCard(root.current, {
        send: async (email) => latest.current.send?.(email),
        check: async (email, code) => latest.current.check(email, code),
        onIn: (email) => latest.current.onIn?.(email),
      }),
    [],
  );
  return (
    <div ref={root} className="dh-enter">
      <form data-step="email">
        <h3>Sign in</h3>
        <p>We’ll email you a code. No password.</p>
        <input className="dh-enter-field" type="email" name="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
        <button>Continue</button>
      </form>
      <form data-step="code" hidden>
        <h3>Check your email</h3>
        <p>Six numbers are on their way to <b /></p>
        <label className="dh-enter-code">
          <input name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} aria-label="Six-number code" />
          {[0, 1, 2, 3, 4, 5].map((n) => <i key={n} />)}
        </label>
        <button type="button" data-back>Use another email</button>
      </form>
      <div data-step="in" role="status" hidden>
        <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="1" /><path pathLength="1" d="m15 24.800 6.200 6.200L33.500 18" /></svg>
        <h3>You’re in</h3>
      </div>
    </div>
  );
}
