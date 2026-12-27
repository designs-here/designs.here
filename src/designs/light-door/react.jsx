import { useEffect, useId, useRef } from "react";
import { lightDoor } from "./light-door.js";
import "./light-door.css";

/** Each job has two colours as hex: `light` for the room and `pale` for the brightest part of the beam. */
const JOBS = [
  {
    id: "speak", light: "#5b8cff", pale: "#b9d6ff", name: "Write up a voice note", note: "even the ums",
    icon: <><path d="M12 4a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3Z" /><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5" /></>,
    before: "ok so um tell sam the the launch is thursday not friday and uh we need the new photos before that",
    after: <p>Tell Sam the launch is Thursday, not Friday. We need the new photos before then.</p>,
  },
  {
    id: "plan", light: "#ff6a3d", pale: "#ffd98a", name: "Plan an article", note: "from loose thoughts",
    icon: <><path d="M9.5 6.5H19M9.5 12H19M9.5 17.5H15" /><path d="M5 6.5h.01M5 12h.01M5 17.5h.01" strokeWidth="2.4" /></>,
    before: "cycling?? why its up in london / what it costs really / rain!! / ask nadia abt her commute",
    after: <ol><li>Why more of London is cycling</li><li>What a year of it really costs</li><li>Nadia’s commute, rain and all</li></ol>,
  },
  {
    id: "jobs", light: "#1fb57a", pale: "#c6f7d8", name: "Find the to-dos", note: "in a long meeting",
    icon: <><path d="m4.5 7 1.7 1.7L9.5 5.5M4.5 16l1.7 1.7 3.3-3.2M13 7.5h6.5M13 16.5h6.5" /></>,
    before: "priya said she’d book the room, then we got onto budgets, leo has the numbers i think? friday. oh and somebody email the venue",
    after: <ul><li>Priya books the room</li><li>Leo sends the numbers by Friday</li><li>Someone emails the venue</li></ul>,
  },
  {
    id: "spell", light: "#e2459c", pale: "#ffd0e4", name: "Fix the spelling", note: "and leave the voice",
    icon: <><path d="M4.5 15 8.5 5l4 10M6 11.5h5" /><path d="m13 17.5 2.3 2.3 4.7-5.3" /></>,
    before: "Thier are to many meetngs on wensday, and non of them need me their.",
    after: <p>There are too many meetings on Wednesday, and none of them need me there.</p>,
  },
  {
    id: "short", light: "#8b5cff", pale: "#ddd0ff", name: "Make it shorter", note: "and keep the point",
    icon: <><path d="M5 7h14M5 12h9M5 17h5" /><path d="m17.5 13.5 0 6M15.2 17.2l2.3 2.3 2.3-2.3" /></>,
    before: "I just wanted to quickly reach out and see whether you might possibly have had a chance to take a look at the draft yet",
    after: <p>Have you read the draft yet?</p>,
  },
];

export function LightDoor({ title = "Rough in. Finished out.", jobs = JOBS }) {
  const root = useRef(null);
  const id = useId().replace(/\W/g, "");
  useEffect(() => lightDoor(root.current), [jobs]);
  return (
    <section ref={root} className="dh-door">
      <h2>{title}</h2>
      <div className="dh-door-scene">
        <canvas aria-hidden="true" />
        <div className="dh-door-glass" aria-live="polite">
          {jobs.map((job, index) => (
            <div key={job.id} role="tabpanel" id={`${id}-panel-${job.id}`} aria-labelledby={`${id}-${job.id}`} hidden={index > 0}>
              <p className="dh-door-before">{job.before}</p>
              <div className="dh-door-after">{job.after}</div>
            </div>
          ))}
          <i aria-hidden="true" />
        </div>
      </div>
      <div className="dh-door-jobs" role="tablist" aria-label="What to do with a note">
        {jobs.map((job, index) => (
          <button key={job.id} type="button" role="tab" id={`${id}-${job.id}`} aria-controls={`${id}-panel-${job.id}`} aria-selected={index === 0} tabIndex={index ? -1 : 0} style={{ "--light": job.light, "--pale": job.pale }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{job.icon}</svg>
            <b>{job.name}</b>
            <span>{job.note}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
