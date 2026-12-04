// Licence: the designs in this file are under the designs.here licence
// (https://designs.here/licence/), not the MIT License that covers the site's code.
// See .github/LICENSING.md.
//
// The free designs. Each one is real, working code: the `html`, `css` and
// optional `js` below are exactly what the site renders in its previews and
// exactly what people copy.
//
// Blocks (kind: 'block') are full-width sections. They lay themselves out with
// container queries, so they respond to the space they are given, not the window.
//
// Conventions that make the previews adjustable:
// - Sizes are in `em`, so a design scales with its container's font-size.
// - Colours read CSS variables with a plain fallback, so a design works when
//   pasted anywhere and still follows the preview's light/dark and colour options.
//     --dh-accent / --dh-on-accent   the strong fill and the text on it
//     --dh-fg / --dh-bg              text and page colour
//     --dh-muted / --dh-faint        secondary and placeholder text
//     --dh-well / --dh-raised / --dh-edge   sunk fill, raised fill, hairline

import { backgrounds } from './backgrounds';

export type Group = 'Actions' | 'Controls' | 'Forms' | 'Status' | 'Blocks' | 'Backgrounds' | 'Emails';

export interface Design {
  slug: string;
  name: string;
  group: Group;
  /** A block is a full-width section (a hero, a pricing table). Everything else is a small piece. */
  kind?: 'block';
  /** For a block: the width it is drawn at before being scaled to fit (1200 unless set).
   *  Emails use 600, the usual width of a mail app's reading pane. */
  fit?: number;
  /** For a small piece too tall for the small stage: it is shown like a block, centred, so
   *  the stage grows to its height. */
  centre?: boolean;
  /** A Pro design: anyone can preview it, but its code is only given to members by the
   *  sign-in API. Its React source is not kept in this file at all. */
  pro?: boolean;
  description: string;
  /** Slugs of other designs this one is built with; their CSS is shown alongside its own. */
  uses?: string[];
  /** Someone else's work this design uses, credited on its page. */
  credit?: { label: string; href: string };
  /** Whether the Colour option does anything for this design. */
  hasAccent: boolean;
  html: string;
  /** For emails: the whole HTML document to copy, where `html` is only the part previewed. */
  htmlFile?: string;
  css: string;
  js?: string;
  react: string;
}

export const groups: Group[] = ['Actions', 'Controls', 'Forms', 'Status', 'Blocks', 'Backgrounds', 'Emails'];

const freeDesigns: Design[] = [
  {
    slug: 'button',
    name: 'Button',
    group: 'Actions',
    description: 'A solid button that squeezes slightly when pressed.',
    hasAccent: true,
    html: `<button class="dh-button" type="button">Continue</button>`,
    css: `.dh-button {
  display: inline-flex;
  align-items: center;
  height: 2.6em;
  padding: 0 1.15em;
  border: 0;
  border-radius: 0.65em;
  background: var(--dh-accent, var(--dh-fg, #171717));
  color: var(--dh-on-accent, var(--dh-bg, #fff));
  font-family: inherit;
  font-size: 1em;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.2);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-button:active {
  transform: scale(0.97);
}
.dh-button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}`,
    react: `import "./button.css";

export function Button({ children, ...props }) {
  return (
    <button className="dh-button" type="button" {...props}>
      {children}
    </button>
  );
}`,
  },
  {
    slug: 'rim-button',
    name: 'Rim button',
    group: 'Actions',
    description: 'A glossy button with a thin brushed-metal rim, in a colour and in white. The arrow nudges forward on hover.',
    hasAccent: true,
    html: `<div class="dh-rim-row">
  <button class="dh-rim-button" type="button">Start free trial<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12H20M14 18L20 12L14 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <button class="dh-rim-button dh-rim-button--white" type="button">Book a demo</button>
</div>`,
    css: `.dh-rim-button {
  --dh-rim-button-colour: var(--dh-accent, #2f66e0);
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  height: 2.9em;
  padding: 0 1.15em;
  /* The rim: a strip of brushed metal showing round a fill that stops short of the edge. */
  border: 1.5px solid transparent;
  border-radius: 0.8em;
  background:
    linear-gradient(in oklab, color-mix(in oklab, var(--dh-rim-button-colour), #fff 18%), color-mix(in oklab, var(--dh-rim-button-colour), #000 24%)) padding-box,
    linear-gradient(in oklab 160deg, #fff 0%, #b7b9c1 26%, #f7f7f9 48%, #9a9ca5 72%, #e3e4e8 100%) border-box;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.35),
    inset 0 -1px 0 rgb(0 0 0 / 0.18),
    0 1px 2px rgb(0 0 0 / 0.12),
    0 0.7em 1.5em -0.7em color-mix(in srgb, var(--dh-rim-button-colour) 70%, #000);
  color: var(--dh-on-accent, #fff);
  font-family: inherit;
  font-size: 0.875em;
  font-weight: 550;
  line-height: 1;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1), filter 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-rim-button svg {
  width: 1em;
  height: 1em;
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-rim-button--white {
  background:
    linear-gradient(#fff, #f6f6f7) padding-box,
    linear-gradient(in oklab 160deg, #fff 0%, #b7b9c1 26%, #f7f7f9 48%, #9a9ca5 72%, #e3e4e8 100%) border-box;
  box-shadow:
    inset 0 1px 0 #fff,
    inset 0 -1px 0 rgb(0 0 0 / 0.04),
    0 1px 2px rgb(0 0 0 / 0.12),
    0 0.7em 1.5em -0.7em rgb(4 12 48 / 0.5);
  color: #151515;
  font-weight: 500;
}
.dh-rim-button:active {
  transform: scale(0.97);
}
.dh-rim-button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 3px;
}
@media (hover: hover) {
  .dh-rim-button:hover {
    filter: brightness(1.07);
  }
  .dh-rim-button--white:hover {
    filter: brightness(0.98);
  }
  .dh-rim-button:hover svg {
    transform: translateX(2px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-rim-button,
  .dh-rim-button svg {
    transition: none;
  }
}

/* The preview's layout. */
.dh-rim-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.7em;
}`,
    react: `import "./rim-button.css";

const arrow = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12H20M14 18L20 12L14 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* white gives the pale version. withArrow adds the arrow that nudges forward on hover. */
export function RimButton({ white = false, withArrow = false, children, ...rest }) {
  return (
    <button className={"dh-rim-button" + (white ? " dh-rim-button--white" : "")} type="button" {...rest}>
      {children}
      {withArrow && arrow}
    </button>
  );
}`,
  },
  {
    slug: 'dither-button',
    name: 'Dither button',
    group: 'Actions',
    description: "A button whose far end breaks into a grid of dots, the way the designs.here sky does. Point at it and the dots sweep back across it while the arrow steps forward.",
    hasAccent: true,
    html: `<div class="dh-dbutton-row">
  <button class="dh-dbutton" type="button">Get started<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h9.500M8.500 4l4 4-4 4" /></svg></button>
  <button class="dh-dbutton" type="button" data-quiet>Read the docs<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h9.500M8.500 4l4 4-4 4" /></svg></button>
</div>`,
    css: `/* Where the dots begin, as a share of the button's width. Registered so it can be animated. */
@property --dh-dbutton-from {
  syntax: "<percentage>";
  inherits: true;
  initial-value: 58%;
}
.dh-dbutton {
  --dh-dbutton-colour: var(--dh-accent, #2563ff);
  --dh-dbutton-dots: color-mix(in oklab, var(--dh-dbutton-colour) 62%, #000);
  --dh-dbutton-from: 58%;
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
  height: 2.6em;
  padding: 0 1em 0 1.15em;
  overflow: hidden;
  border: 0;
  border-radius: 0.65em;
  background: var(--dh-dbutton-colour);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--dh-dbutton-dots) 55%, transparent),
    0 1px 2px rgb(0 0 0 / 0.2);
  color: var(--dh-on-accent, #fff);
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition:
    --dh-dbutton-from 700ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
/* The dots: a darker shade of the colour, shown only through a grid of round holes that
   fades in from left to right. */
.dh-dbutton::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--dh-dbutton-dots);
  -webkit-mask-image: radial-gradient(circle, #000 0.085em, transparent 0.11em), linear-gradient(90deg, transparent var(--dh-dbutton-from), #000 calc(var(--dh-dbutton-from) + 55%));
  mask-image: radial-gradient(circle, #000 0.085em, transparent 0.11em), linear-gradient(90deg, transparent var(--dh-dbutton-from), #000 calc(var(--dh-dbutton-from) + 55%));
  -webkit-mask-size: 0.3em 0.3em, auto;
  mask-size: 0.3em 0.3em, auto;
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}
.dh-dbutton svg {
  transition: transform 350ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-dbutton:active {
  transform: scale(0.97);
}
.dh-dbutton:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
@media (hover: hover) {
  .dh-dbutton:hover {
    --dh-dbutton-from: 8%;
  }
  .dh-dbutton:hover svg {
    transform: translateX(0.2em);
  }
}

/* The quiet one: a raised white button whose dots are your colour. */
.dh-dbutton[data-quiet] {
  --dh-dbutton-dots: color-mix(in srgb, var(--dh-dbutton-colour) 34%, transparent);
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 0.5px var(--dh-edge, #d6d6d2),
    0 1px 2px rgb(0 0 0 / 0.12);
  color: var(--dh-fg, #171717);
}
@media (prefers-reduced-motion: reduce) {
  .dh-dbutton,
  .dh-dbutton svg {
    transition: none;
  }
}

/* The preview's layout. */
.dh-dbutton-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75em;
}`,
    react: `import "./dither-button.css";

/* quiet gives the raised white version. Its colour can be set with the
   --dh-dbutton-colour variable. */
export function DitherButton({ children, quiet = false, arrow = true, ...props }) {
  return (
    <button className="dh-dbutton" type="button" data-quiet={quiet ? "" : undefined} {...props}>
      {children}
      {arrow && (
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8h9.500M8.500 4l4 4-4 4" />
        </svg>
      )}
    </button>
  );
}`,
  },
  {
    slug: 'notch-toolbar',
    name: 'Notch toolbar',
    group: 'Actions',
    kind: 'block',
    fit: 720,
    description: 'A dark toolbar joined to the bottom edge by two curved feet, with buttons, their keyboard shortcuts and a search that opens in place, shown over a grainy sunlit scene.',
    hasAccent: false,
    html: `<div class="dh-notch-frame">
  <div class="dh-notch-results" role="listbox" aria-label="Results" hidden>
    <a href="#" role="option" aria-selected="false">Dashboard <span>Page</span></a>
    <a href="#" role="option" aria-selected="false">Projects <span>Page</span></a>
    <a href="#" role="option" aria-selected="false">Invite a teammate <span>Action</span></a>
    <a href="#" role="option" aria-selected="false">Billing <span>Settings</span></a>
    <a href="#" role="option" aria-selected="false">Keyboard shortcuts <span>Help</span></a>
    <a href="#" role="option" aria-selected="false">Sign out <span>Action</span></a>
    <p hidden>Nothing matches that search.</p>
  </div>
  <div class="dh-notch" role="toolbar" aria-label="Quick actions">
    <div class="dh-notch-row">
      <button type="button" aria-label="Menu"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 4.5h10M3 8h7M3 11.5h4" /></svg></button>
      <button type="button" data-notch-search>Search <kbd>/</kbd></button>
      <i></i>
      <button type="button" aria-label="Previous"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 3.5 5 8l4.5 4.5" /></svg></button>
      <button type="button" aria-label="Next"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5 11 8l-4.5 4.5" /></svg></button>
      <i></i>
      <button type="button">Copy <kbd>C</kbd></button>
    </div>
    <label class="dh-notch-field" hidden>
      <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6" r="4.25" /><path d="M9.5 9.5 12.5 12.5" /></svg>
      <input type="text" placeholder="Search" aria-label="Search" autocomplete="off" spellcheck="false" />
      <button type="button" aria-label="Close search" data-notch-close><kbd>esc</kbd></button>
    </label>
  </div>
</div>`,
    css: `.dh-notch-frame {
  position: relative;
  aspect-ratio: 8 / 5;
  min-height: 200px;
  overflow: hidden;
  background: #f3ead8 url("/blocks/notch-beam.jpg") center / cover no-repeat;
}
.dh-notch {
  --fill: #1c1c1c;
  --flare: 12px;
  position: absolute;
  bottom: 0;
  left: 50%;
  height: 40px;
  box-sizing: border-box;
  padding: 0 8px;
  border-radius: 14px 14px 0 0;
  background: var(--fill);
  color: #fff;
  font-family: inherit;
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  translate: -50% 0;
  transition: width 440ms cubic-bezier(0.32, 0.72, 0, 1);
}
.dh-notch-row,
.dh-notch-field {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 100%;
  animation: dh-notch-in 260ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-notch-row[hidden],
.dh-notch-field[hidden],
.dh-notch-results[hidden],
.dh-notch-results [hidden] {
  display: none;
}
@keyframes dh-notch-in {
  from {
    opacity: 0;
    filter: blur(6px);
    scale: 0.97;
  }
}
.dh-notch-field {
  gap: 8px;
  padding: 0 0 0 6px;
}
.dh-notch-field > svg {
  flex: none;
  width: 14px;
  height: 14px;
  opacity: 0.6;
}
.dh-notch-field input {
  min-width: 0;
  flex: 1;
  height: 28px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  outline: none;
}
.dh-notch-field input::placeholder {
  color: rgb(255 255 255 / 0.5);
}
.dh-notch .dh-notch-field button {
  padding: 0 4px;
}

.dh-notch-results {
  position: absolute;
  bottom: 52px;
  left: 50%;
  display: grid;
  gap: 2px;
  max-height: 232px;
  box-sizing: border-box;
  overflow-y: auto;
  padding: 6px;
  border-radius: 12px;
  background: #1c1c1c;
  color: #fff;
  font-family: inherit;
  font-size: 12px;
  line-height: 18px;
  translate: -50% 0;
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.1), 0 16px 32px -12px rgb(0 0 0 / 0.6);
  animation: dh-notch-rise 260ms cubic-bezier(0.23, 1, 0.32, 1);
}
@keyframes dh-notch-rise {
  from {
    opacity: 0;
    translate: -50% 8px;
  }
}
.dh-notch-results a {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 6px 10px;
  border-radius: 7px;
  color: inherit;
  text-decoration: none;
}
.dh-notch-results a[aria-selected="true"] {
  background: rgb(255 255 255 / 0.1);
}
.dh-notch-results span {
  color: rgb(255 255 255 / 0.5);
}
.dh-notch-results p {
  margin: 0;
  padding: 12px 10px;
  color: rgb(255 255 255 / 0.6);
  text-align: center;
}
@media (prefers-reduced-motion: reduce) {
  .dh-notch,
  .dh-notch-row,
  .dh-notch-field,
  .dh-notch-results {
    transition: none;
    animation: none;
  }
}
.dh-notch::before,
.dh-notch::after {
  content: "";
  position: absolute;
  bottom: 0;
  width: var(--flare);
  height: var(--flare);
}
.dh-notch::before {
  right: 100%;
  background: radial-gradient(circle at 0 0, transparent calc(var(--flare) - 0.5px), var(--fill) var(--flare));
}
.dh-notch::after {
  left: 100%;
  background: radial-gradient(circle at 100% 0, transparent calc(var(--flare) - 0.5px), var(--fill) var(--flare));
}
.dh-notch button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 28px;
  height: 28px;
  padding: 0 4px 0 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1), transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-notch button:has(> svg:only-child) {
  padding: 0;
}
.dh-notch button:active {
  transform: scale(0.92);
}
.dh-notch button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
.dh-notch svg {
  width: 16px;
  height: 16px;
}
.dh-notch kbd {
  display: grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  box-sizing: border-box;
  padding: 0 5px;
  border-radius: 6px;
  background: rgb(255 255 255 / 0.16);
  font: 500 11px/1 inherit;
  font-family: inherit;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.22);
}
.dh-notch i {
  width: 1px;
  height: 16px;
  margin: 0 6px;
  background: rgb(255 255 255 / 0.18);
}
@media (hover: hover) {
  .dh-notch button:hover {
    background: rgb(255 255 255 / 0.1);
  }
}
@media (pointer: coarse) {
  .dh-notch {
    height: 52px;
  }
  .dh-notch button {
    min-width: 44px;
    height: 44px;
  }
  .dh-notch-field input {
    height: 44px;
    font-size: 16px;
  }
  .dh-notch-results {
    bottom: 64px;
  }
  .dh-notch-results a {
    padding: 12px 10px;
  }
}`,
    js: `document.querySelectorAll(".dh-notch-frame").forEach((frame) => {
  const notch = frame.querySelector(".dh-notch");
  if (!notch || notch.dataset.ready) return;
  notch.dataset.ready = "true";
  const row = notch.querySelector(".dh-notch-row");
  const field = notch.querySelector(".dh-notch-field");
  const input = field.querySelector("input");
  const trigger = notch.querySelector("[data-notch-search]");
  const results = frame.querySelector(".dh-notch-results");
  const options = [...results.querySelectorAll("a")];
  const empty = results.querySelector("p");
  let shown = options;
  let active = 0;

  const select = (index) => {
    active = shown.length ? (index + shown.length) % shown.length : -1;
    options.forEach((option) => option.setAttribute("aria-selected", String(option === shown[active])));
    shown[active]?.scrollIntoView({ block: "nearest" });
  };

  const filter = () => {
    const words = input.value.trim().toLowerCase();
    shown = options.filter((option) => {
      option.hidden = !option.textContent.toLowerCase().includes(words);
      return !option.hidden;
    });
    empty.hidden = shown.length > 0;
    select(0);
  };

  const slide = (from, to) => {
    notch.style.width = from + "px";
    notch.offsetWidth;
    notch.style.width = to + "px";
  };

  const open = () => {
    if (row.hidden) return input.focus();
    const from = notch.offsetWidth;
    const to = Math.min(380, frame.clientWidth - 48);
    row.hidden = true;
    field.hidden = false;
    results.hidden = false;
    results.style.width = to + "px";
    input.value = "";
    filter();
    slide(from, to);
    input.focus();
  };

  const close = () => {
    if (!field.hidden) {
      const from = notch.offsetWidth;
      field.hidden = true;
      results.hidden = true;
      row.hidden = false;
      notch.style.width = "";
      slide(from, notch.offsetWidth);
      trigger.focus();
    }
  };

  trigger.addEventListener("click", open);
  notch.querySelector("[data-notch-close]").addEventListener("click", close);
  notch.addEventListener("transitionend", () => row.hidden || (notch.style.width = ""));
  input.addEventListener("input", filter);
  options.forEach((option) => option.addEventListener("pointermove", () => select(shown.indexOf(option))));

  frame.addEventListener("keydown", (event) => {
    if (event.key === "/" && event.target !== input) {
      event.preventDefault();
      event.stopPropagation();
      open();
    }
    if (field.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      select(active + (event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Enter") {
      shown[active]?.click();
    }
  });

  frame.addEventListener("pointerdown", (event) => {
    if (!event.target.closest(".dh-notch, .dh-notch-results")) close();
  });
});`,
    react: `import { useEffect, useRef, useState } from "react";
import "./notch-toolbar.css";

const icon = { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

const items = [
  { name: "Dashboard", kind: "Page" },
  { name: "Projects", kind: "Page" },
  { name: "Invite a teammate", kind: "Action" },
  { name: "Billing", kind: "Settings" },
  { name: "Keyboard shortcuts", kind: "Help" },
  { name: "Sign out", kind: "Action" },
];

export function NotchToolbar({ results = items, onPick }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef(null);

  const shown = results.filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  function start() {
    setQuery("");
    setActive(0);
    setOpen(true);
  }

  function keys(event) {
    if (event.key === "/" && event.target !== input.current) {
      event.preventDefault();
      start();
    }
    if (!open) return;
    if (event.key === "Escape") setOpen(false);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((value) => (shown.length ? (value + step + shown.length) % shown.length : 0));
    }
    if (event.key === "Enter" && shown[active]) onPick?.(shown[active]);
  }

  return (
    <div className="dh-notch-frame" onKeyDown={keys}>
      {open && (
        <div className="dh-notch-results" role="listbox" aria-label="Results" style={{ width: 380 }}>
          {shown.map((item, index) => (
            <a
              key={item.name}
              href="#"
              role="option"
              aria-selected={index === active}
              onPointerMove={() => setActive(index)}
              onClick={() => onPick?.(item)}
            >
              {item.name} <span>{item.kind}</span>
            </a>
          ))}
          {shown.length === 0 && <p>Nothing matches that search.</p>}
        </div>
      )}
      <div className="dh-notch" role="toolbar" aria-label="Quick actions" style={{ width: open ? 380 : undefined }}>
        {open ? (
          <label className="dh-notch-field">
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
              <circle cx="6" cy="6" r="4.25" />
              <path d="M9.5 9.5 12.5 12.5" />
            </svg>
            <input
              ref={input}
              type="text"
              placeholder="Search"
              aria-label="Search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
            />
            <button type="button" aria-label="Close search" onClick={() => setOpen(false)}><kbd>esc</kbd></button>
          </label>
        ) : (
          <div className="dh-notch-row">
            <button type="button" aria-label="Menu">
              <svg {...icon}><path d="M3 4.5h10M3 8h7M3 11.5h4" /></svg>
            </button>
            <button type="button" onClick={start}>Search <kbd>/</kbd></button>
            <i />
            <button type="button" aria-label="Previous">
              <svg {...icon}><path d="M9.5 3.5 5 8l4.5 4.5" /></svg>
            </button>
            <button type="button" aria-label="Next">
              <svg {...icon}><path d="M6.5 3.5 11 8l-4.5 4.5" /></svg>
            </button>
            <i />
            <button type="button">Copy <kbd>C</kbd></button>
          </div>
        )}
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'status-island',
    name: 'Status island',
    group: 'Actions',
    kind: 'block',
    fit: 720,
    description: "A dark pill that hangs from the top of the page and reshapes itself around what is happening: resting on a branch name, stretching out and filling up while a deploy runs, then settling on a green tick.",
    uses: ["spinner"],
    hasAccent: true,
    html: `<div class="dh-island-scene">
  <button class="dh-island" type="button" data-state="rest" aria-live="polite">
    <span data-for="rest"><svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="4.500" cy="3.500" r="1.750" /><circle cx="4.500" cy="12.500" r="1.750" /><circle cx="11.500" cy="5.500" r="1.750" /><path d="M4.500 5.250v5.500M11.500 7.250c0 2.500-3 2.500-5.500 3.500" /></svg>main<small>Deploy</small></span>
    <span data-for="busy"><span class="dh-spinner"></span>Deploying to production</span>
    <span data-for="done"><i><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.500 8.500l3 3 6-7" /></svg></i>Live<small>in 38s</small></span>
  </button>
  <div class="dh-island-page">
    <h2>Ship it from anywhere</h2>
    <p>Press the island to deploy. It stays out of the way until there is something to say.</p>
  </div>
</div>`,
    css: `/* The island shows one of three things, set by its data-state: "rest", "busy" or "done".
   All three sit on top of each other; the script measures the one that is showing and
   the pill stretches to fit it. */
.dh-island {
  --dh-island-ease: cubic-bezier(0.23, 1, 0.32, 1);
  position: relative;
  display: grid;
  justify-content: center;
  height: 2.6em;
  width: var(--dh-island-width, auto);
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 1.3em;
  background: #0d0d0d;
  box-shadow:
    inset 0 0 0 0.5px rgb(255 255 255 / 0.14),
    0 1px 2px rgb(0 0 0 / 0.3),
    0 6px 8px -4px rgb(0 0 0 / 0.3);
  color: #fff;
  font: inherit;
  font-size: 0.875em;
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  transition:
    width 520ms cubic-bezier(0.3, 1.2, 0.4, 1),
    transform 150ms var(--dh-island-ease);
}
.dh-island:active {
  transform: scale(0.97);
}
.dh-island:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
.dh-island > span {
  grid-area: 1 / 1;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-self: center;
  gap: 0.6em;
  padding: 0 1.05em 0 0.9em;
  opacity: 0;
  filter: blur(4px);
  transform: scale(0.94);
  transition:
    opacity 240ms var(--dh-island-ease),
    filter 240ms var(--dh-island-ease),
    transform 240ms var(--dh-island-ease);
}
.dh-island[data-state="rest"] > [data-for="rest"],
.dh-island[data-state="busy"] > [data-for="busy"],
.dh-island[data-state="done"] > [data-for="done"] {
  opacity: 1;
  filter: none;
  transform: none;
  transition-duration: 380ms;
  transition-delay: 140ms;
}
.dh-island small {
  padding-left: 0.6em;
  border-left: 0.5px solid rgb(255 255 255 / 0.22);
  color: rgb(255 255 255 / 0.6);
  font-size: 1em;
  font-weight: 400;
}
.dh-island svg {
  color: rgb(255 255 255 / 0.6);
}
.dh-island .dh-spinner {
  color: #fff;
}
/* The tick, in a green disc that pops as it arrives. */
.dh-island i {
  display: grid;
  place-items: center;
  width: 1.4em;
  height: 1.4em;
  margin-left: -0.2em;
  border-radius: 50%;
  background: #1fa750;
  transform: scale(0.4);
  transition: transform 520ms cubic-bezier(0.3, 1.5, 0.4, 1) 200ms;
}
.dh-island i svg {
  width: 0.85em;
  height: 0.85em;
  color: #fff;
}
.dh-island[data-state="done"] i {
  transform: none;
}
/* Progress: a lighter shade filling the pill from the left while it is busy. */
.dh-island::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgb(255 255 255 / 0.16);
  opacity: 0;
  transform: scaleX(0);
  transform-origin: 0 50%;
  transition: opacity 400ms var(--dh-island-ease), transform 0s 400ms;
}
.dh-island[data-state="busy"]::before {
  opacity: 1;
  transform: none;
  transition: transform var(--dh-island-time, 2600ms) cubic-bezier(0.3, 0, 0.3, 1) 200ms;
}
@media (prefers-reduced-motion: reduce) {
  .dh-island,
  .dh-island > span,
  .dh-island i {
    filter: none !important;
    transform: none !important;
    transition-duration: 150ms !important;
    transition-delay: 0s !important;
  }
}

/* The preview: a page whose top edge is your colour breaking into dots, with the island
   hanging from it. */
.dh-island-scene {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  justify-items: center;
  min-height: 450px;
  padding-top: 14px;
  background: var(--dh-bg, #f7f7f6);
  color: var(--dh-fg, #171717);
  font-size: 15px;
  line-height: 1.5;
}
.dh-island-scene::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 190px;
  background: var(--dh-accent, #2563ff);
  -webkit-mask-image: linear-gradient(#000 22%, transparent 52%), radial-gradient(circle, #000 1.5px, transparent 1.9px);
  mask-image: linear-gradient(#000 22%, transparent 52%), radial-gradient(circle, #000 1.5px, transparent 1.9px);
  -webkit-mask-size: auto, 6px 6px;
  mask-size: auto, 6px 6px;
  -webkit-mask-position: 0 0, 50% 0;
  mask-position: 0 0, 50% 0;
}
.dh-island-scene::after {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 190px;
  background: linear-gradient(transparent 45%, var(--dh-bg, #f7f7f6));
}
.dh-island-scene .dh-island {
  z-index: 1;
}
.dh-island-page {
  z-index: 1;
  align-self: center;
  max-width: 24em;
  padding: 0 24px 24px;
  text-align: center;
}
.dh-island-page h2 {
  margin: 0;
  font-size: 1.6em;
  font-weight: 500;
  letter-spacing: -0.03em;
}
.dh-island-page p {
  margin: 0.5em 0 0;
  color: var(--dh-muted, #5c5c5c);
  text-wrap: balance;
}`,
    js: `document.querySelectorAll(".dh-island").forEach((island) => {
  const time = 2600;
  let waiting;

  /* Stretches the pill to the width of whatever it is showing now. */
  const show = (state) => {
    island.dataset.state = state;
    const part = island.querySelector('[data-for="' + state + '"]');
    island.style.setProperty("--dh-island-width", part.offsetWidth + "px");
  };

  const run = () => {
    clearTimeout(waiting);
    show("busy");
    waiting = setTimeout(() => {
      show("done");
      waiting = setTimeout(() => show("rest"), 2600);
    }, time + 300);
  };

  island.style.setProperty("--dh-island-time", time + "ms");
  show("rest");
  document.fonts?.ready.then(() => show(island.dataset.state));
  island.addEventListener("click", run);

  /* The first time it is seen, it runs once by itself. */
  new IntersectionObserver(([seen], watcher) => {
    if (!seen.isIntersecting) return;
    watcher.disconnect();
    waiting = setTimeout(run, 900);
  }, { threshold: 0.6 }).observe(island);
});`,
    react: `import { useLayoutEffect, useRef } from "react";
import "./status-island.css";
import "./spinner.css";

/* state is "rest", "busy" or "done". You decide when it changes; the island reshapes
   itself to fit. time is how long it takes to fill, in milliseconds.

   <StatusIsland state={state} onClick={deploy} rest="main" busy="Deploying to production" done="Live" /> */
export function StatusIsland({ state = "rest", rest, busy, done, time = 2600, ...props }) {
  const island = useRef(null);

  useLayoutEffect(() => {
    const fit = () => {
      const part = island.current.querySelector('[data-for="' + state + '"]');
      island.current.style.setProperty("--dh-island-width", part.offsetWidth + "px");
    };
    fit();
    document.fonts?.ready.then(fit);
  }, [state, rest, busy, done]);

  return (
    <button className="dh-island" type="button" data-state={state} aria-live="polite" ref={island} style={{ "--dh-island-time": time + "ms" }} {...props}>
      <span data-for="rest">{rest}</span>
      <span data-for="busy">
        <span className="dh-spinner" />
        {busy}
      </span>
      <span data-for="done">
        <i>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3.500 8.500l3 3 6-7" />
          </svg>
        </i>
        {done}
      </span>
    </button>
  );
}`,
  },
  {
    slug: 'toggle',
    name: 'Toggle',
    group: 'Controls',
    description: 'An on and off switch with a sliding knob. Works with a click, a tap or the space bar.',
    hasAccent: true,
    html: `<button class="dh-toggle" type="button" role="switch" aria-checked="true" aria-label="Notifications">
  <span></span>
</button>`,
    css: `.dh-toggle {
  display: inline-flex;
  align-items: center;
  width: 3.7em;
  height: 2.15em;
  padding: 0.2em;
  border: 0;
  border-radius: 999px;
  background: var(--dh-edge, #d6d6d2);
  font-size: 1em;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-toggle span {
  width: 1.75em;
  height: 1.75em;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-toggle[aria-checked="true"] {
  background: var(--dh-accent, #2563ff);
}
.dh-toggle[aria-checked="true"] span {
  transform: translateX(1.55em);
}
.dh-toggle:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .dh-toggle span { transition: none; }
}`,
    js: `document.querySelectorAll(".dh-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const on = toggle.getAttribute("aria-checked") === "true";
    toggle.setAttribute("aria-checked", String(!on));
  });
});`,
    react: `import "./toggle.css";

export function Toggle({ checked, onChange, label }) {
  return (
    <button
      className="dh-toggle"
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}`,
  },
  {
    slug: 'text-field',
    name: 'Text field',
    group: 'Forms',
    description: 'A labelled input that sits in a soft well, with a ring when focused by keyboard.',
    hasAccent: false,
    html: `<label class="dh-field">
  <span>Email</span>
  <input type="email" placeholder="name@studio.co" />
</label>`,
    css: `.dh-field {
  display: inline-flex;
  flex-direction: column;
  gap: 0.45em;
  color: var(--dh-fg, #171717);
  font-size: 1em;
  text-align: left;
}
.dh-field span {
  font-size: 0.85em;
  color: var(--dh-muted, #5c5c5c);
}
.dh-field input {
  width: 15em;
  height: 2.6em;
  padding: 0 0.85em;
  border: 0;
  border-radius: 0.65em;
  background: var(--dh-well, #ededeb);
  color: inherit;
  font: inherit;
  outline: none;
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-field input::placeholder {
  color: var(--dh-faint, #8a8a8a);
}
.dh-field input:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}`,
    react: `import "./text-field.css";

export function TextField({ label, ...props }) {
  return (
    <label className="dh-field">
      <span>{label}</span>
      <input {...props} />
    </label>
  );
}`,
  },
  {
    slug: 'sign-in-card',
    name: 'Sign-in card',
    group: 'Forms',
    kind: 'block',
    fit: 640,
    description: 'A small sign-in card: a strip of your colour that breaks into dots, one email field and one button.',
    hasAccent: true,
    html: `<section class="dh-signcard">
  <form class="dh-signcard-card">
    <div class="dh-signcard-top"><svg viewBox="0 0 52 40" fill="currentColor" aria-hidden="true"><path d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z" /></svg></div>
    <div class="dh-signcard-body">
      <h2>Sign in</h2>
      <p>Enter your email and we will send you a sign-in link.</p>
      <label>
        <span>Email</span>
        <input type="email" name="email" placeholder="name@studio.co" autocomplete="email" required />
      </label>
      <button type="submit">Email me a sign-in link</button>
      <p class="dh-signcard-note" role="status" hidden></p>
    </div>
  </form>
</section>`,
    css: `.dh-signcard {
  display: grid;
  grid-template-columns: minmax(0, 340px);
  justify-content: center;
  padding: 56px 20px;
  background: var(--dh-bg, #fff);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
}
.dh-signcard-card {
  --accent: var(--dh-accent, #2563ff);
  overflow: hidden;
  border-radius: 12px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
}
.dh-signcard-top {
  height: 84px;
  padding: 18px 20px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 82%, #000), var(--accent));
  color: var(--dh-on-accent, #fff);
  -webkit-mask-image: linear-gradient(#000 46%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  mask-image: linear-gradient(#000 46%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  -webkit-mask-size: auto, 5px 5px;
  mask-size: auto, 5px 5px;
}
.dh-signcard-top svg {
  display: block;
  height: 20px;
}
.dh-signcard-body {
  display: grid;
  padding: 0 20px 20px;
}
.dh-signcard h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: -0.02em;
}
.dh-signcard p {
  margin: 2px 0 0;
  color: var(--dh-muted, #5c5c5c);
}
.dh-signcard label {
  display: grid;
  gap: 5px;
  margin: 18px 0 12px;
}
.dh-signcard label span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 11px;
  line-height: 16px;
}
.dh-signcard input {
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: 7px;
  background: var(--dh-well, #ededeb);
  color: inherit;
  font: inherit;
  outline: none;
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-signcard input::placeholder {
  color: var(--dh-faint, #8a8a8a);
}
.dh-signcard input:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-signcard button {
  height: 32px;
  border: 0;
  border-radius: 7px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-signcard button:active {
  transform: scale(0.98);
}
.dh-signcard button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
.dh-signcard .dh-signcard-note {
  margin-top: 10px;
  text-align: center;
}
.dh-signcard-note[hidden] {
  display: none;
}
@media (pointer: coarse) {
  .dh-signcard input,
  .dh-signcard button {
    height: 44px;
  }
  .dh-signcard input {
    font-size: 16px;
  }
}`,
    js: `document.querySelectorAll(".dh-signcard-card").forEach((form) => {
  if (form.dataset.ready) return;
  form.dataset.ready = "true";
  const note = form.querySelector(".dh-signcard-note");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    note.textContent = "Check " + form.elements.email.value.trim() + " for your link.";
    note.hidden = false;
  });
});`,
    react: `import { useState } from "react";
import "./sign-in-card.css";

export function SignInCard({ onSubmit }) {
  const [sentTo, setSentTo] = useState("");

  function send(event) {
    event.preventDefault();
    const email = event.currentTarget.elements.email.value.trim();
    onSubmit?.(email);
    setSentTo(email);
  }

  return (
    <section className="dh-signcard">
      <form className="dh-signcard-card" onSubmit={send}>
        <div className="dh-signcard-top">
          <svg viewBox="0 0 52 40" fill="currentColor" aria-hidden><path d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z" /></svg>
        </div>
        <div className="dh-signcard-body">
          <h2>Sign in</h2>
          <p>Enter your email and we will send you a sign-in link.</p>
          <label>
            <span>Email</span>
            <input type="email" name="email" placeholder="name@studio.co" autoComplete="email" required />
          </label>
          <button type="submit">Email me a sign-in link</button>
          {sentTo && <p className="dh-signcard-note" role="status">Check {sentTo} for your link.</p>}
        </div>
      </form>
    </section>
  );
}`,
  },
  {
    slug: 'prompt-box',
    name: 'Prompt box',
    group: 'Forms',
    description: 'A message box for an assistant: it grows as you type, has a research switch and a model picker, and its send button turns into a stop button while an answer is on its way.',
    hasAccent: true,
    html: `<form class="dh-prompt">
  <textarea rows="1" placeholder="Ask anything" aria-label="Message"></textarea>
  <div class="dh-prompt-bar">
    <button class="dh-prompt-tool" type="button" aria-label="Attach a file"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 2.25a1 1 0 0 1 1 1V7h3.75a1 1 0 1 1 0 2H9v3.75a1 1 0 1 1-2 0V9H3.25a1 1 0 0 1 0-2H7V3.25a1 1 0 0 1 1-1Z" /></svg></button>
    <button class="dh-prompt-chip" type="button" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 1c.4 0 .7.2.8.6l1 3.2a2 2 0 0 0 1.4 1.4l3.2 1a.8.8 0 0 1 0 1.6l-3.2 1a2 2 0 0 0-1.4 1.4l-1 3.2a.8.8 0 0 1-1.6 0l-1-3.2a2 2 0 0 0-1.4-1.4l-3.2-1a.8.8 0 0 1 0-1.6l3.2-1a2 2 0 0 0 1.4-1.4l1-3.2c.1-.4.4-.6.8-.6Z" /></svg>Deep research</button>
    <button class="dh-prompt-model" type="button" aria-label="Model: Balanced. Press to change"><span>Balanced</span><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4.2 5.7a1 1 0 0 1 1.4 0L8 8.1l2.4-2.4a1 1 0 1 1 1.4 1.4l-3.1 3.1a1 1 0 0 1-1.4 0L4.2 7.1a1 1 0 0 1 0-1.4Z" /></svg></button>
    <button class="dh-prompt-send" type="submit" aria-label="Send" disabled>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 2a1 1 0 0 1 .7.3l4 4a1 1 0 1 1-1.4 1.4L9 5.4V13a1 1 0 1 1-2 0V5.4L4.7 7.7a1 1 0 0 1-1.4-1.4l4-4A1 1 0 0 1 8 2Z" /></svg>
      <i aria-hidden="true"></i>
    </button>
  </div>
</form>`,
    css: `.dh-prompt {
  --ink: var(--dh-fg, #171717);
  --top: var(--dh-raised, #fff);
  --well: var(--dh-well, #ededeb);
  --soft: var(--dh-muted, #5c5c5c);
  --faint: var(--dh-faint, #8a8a8a);
  --hue: var(--dh-accent, #2563ff);
  --rule: color-mix(in srgb, var(--ink) 9%, transparent);
  --lift: 0 0 0 1px var(--rule), 0 1px 2px 0 rgb(0 0 0 / 0.1);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  display: grid;
  gap: 0.6em;
  width: min(100%, 36em);
  margin: 0;
  padding: 0.85em 0.7em 0.7em;
  border-radius: 1.15em;
  background: var(--top);
  color: var(--ink);
  font-size: 0.9375em;
  font-weight: 500;
  letter-spacing: -0.01em;
  box-shadow: 0 0 0 1px var(--rule), 0 1px 2px 0 rgb(0 0 0 / 0.08), 0 0.5em 0.75em -0.5em rgb(0 0 0 / 0.14);
  transition: box-shadow 200ms var(--ease);
}
.dh-prompt:focus-within {
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--ink) 22%, transparent), 0 1px 2px 0 rgb(0 0 0 / 0.08), 0 0.75em 1em -0.5em rgb(0 0 0 / 0.18);
}
.dh-prompt textarea {
  width: 100%;
  min-height: 1.5em;
  max-height: 9em;
  padding: 0 0.45em;
  border: 0;
  outline: 0;
  background: none;
  color: inherit;
  font: inherit;
  line-height: 1.5;
  letter-spacing: inherit;
  resize: none;
  box-sizing: border-box;
  field-sizing: content;
}
.dh-prompt textarea::placeholder {
  color: var(--faint);
}
.dh-prompt-bar {
  display: flex;
  align-items: center;
  gap: 0.4em;
}
.dh-prompt button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4em;
  height: 2.3em;
  padding: 0 0.8em;
  border: 0;
  border-radius: 999px;
  background: var(--top);
  color: var(--soft);
  font: inherit;
  font-size: 0.875em;
  letter-spacing: inherit;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: var(--lift);
  transition: scale 150ms var(--ease), background 150ms var(--ease), color 150ms var(--ease), box-shadow 150ms var(--ease), opacity 150ms var(--ease);
}
.dh-prompt button:active {
  scale: 0.96;
}
.dh-prompt button:focus-visible {
  outline: 2px solid var(--faint);
  outline-offset: 2px;
}
.dh-prompt svg {
  flex: none;
  width: 1.05em;
  height: 1.05em;
}
.dh-prompt .dh-prompt-tool,
.dh-prompt .dh-prompt-send {
  width: 2.3em;
  padding: 0;
}
.dh-prompt-chip[aria-pressed="true"] {
  background: color-mix(in srgb, var(--hue) 10%, var(--top));
  color: color-mix(in srgb, var(--hue) 82%, var(--ink));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--hue) 28%, transparent), 0 1px 2px 0 color-mix(in srgb, var(--hue) 18%, transparent);
}
.dh-prompt .dh-prompt-model {
  margin-left: auto;
  padding: 0 0.5em 0 0.8em;
  background: none;
  box-shadow: none;
}
.dh-prompt-model span {
  display: inline-block;
}
.dh-prompt-model span.is-new {
  animation: dh-prompt-in 300ms var(--ease);
}
@keyframes dh-prompt-in {
  from {
    opacity: 0;
    filter: blur(3px);
    translate: 0 0.3em;
  }
}
.dh-prompt .dh-prompt-send {
  position: relative;
  background: var(--ink);
  color: var(--top);
  box-shadow: inset 0 1px 0 0 rgb(255 255 255 / 0.16), 0 0 0 1px var(--ink), 0 1px 2px 0 rgb(0 0 0 / 0.3);
}
.dh-prompt .dh-prompt-send:disabled {
  background: var(--well);
  color: var(--faint);
  box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.06);
  cursor: default;
}
.dh-prompt-send :is(svg, i) {
  grid-area: 1 / 1;
  transition: opacity 200ms var(--ease), scale 200ms var(--ease), filter 200ms var(--ease);
}
.dh-prompt-send {
  display: inline-grid !important;
}
.dh-prompt-send i {
  width: 0.7em;
  height: 0.7em;
  border-radius: 0.15em;
  background: currentColor;
}
.dh-prompt-send i,
.dh-prompt.is-busy .dh-prompt-send svg {
  opacity: 0;
  scale: 0.5;
  filter: blur(3px);
}
.dh-prompt.is-busy .dh-prompt-send i {
  opacity: 1;
  scale: 1;
  filter: none;
}
.dh-prompt.is-busy .dh-prompt-send::after {
  content: "";
  position: absolute;
  inset: -3px;
  border: 2px solid transparent;
  border-top-color: var(--hue);
  border-radius: 50%;
  animation: dh-prompt-spin 800ms linear infinite;
}
@keyframes dh-prompt-spin {
  to {
    rotate: 1turn;
  }
}
@media (hover: hover) {
  .dh-prompt button:not(:disabled, .dh-prompt-send, [aria-pressed="true"]):hover {
    background: color-mix(in srgb, var(--ink) 5%, var(--top));
    color: var(--ink);
  }
  .dh-prompt .dh-prompt-send:not(:disabled):hover {
    opacity: 0.88;
  }
}
@media (pointer: coarse) {
  .dh-prompt {
    font-size: 1em;
  }
  .dh-prompt button {
    height: 2.75em;
  }
  .dh-prompt .dh-prompt-tool,
  .dh-prompt .dh-prompt-send {
    width: 2.75em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-prompt-model span.is-new,
  .dh-prompt.is-busy .dh-prompt-send::after {
    animation: none;
  }
  .dh-prompt-send :is(svg, i) {
    transition: none;
  }
}`,
    js: `document.querySelectorAll(".dh-prompt").forEach((form) => {
  const box = form.querySelector("textarea");
  const send = form.querySelector(".dh-prompt-send");
  const chip = form.querySelector(".dh-prompt-chip");
  const model = form.querySelector(".dh-prompt-model");
  const models = ["Swift", "Balanced", "Deep"];
  let busy;

  /* The box grows with what is typed. Browsers with field-sizing do this themselves. */
  const fit = () => {
    send.disabled = !box.value.trim() && !form.classList.contains("is-busy");
    if (CSS.supports("field-sizing", "content")) return;
    box.style.height = "auto";
    box.style.height = box.scrollHeight + "px";
  };
  box.addEventListener("input", fit);
  box.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  chip.addEventListener("click", () => chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true")));

  model.addEventListener("click", () => {
    const name = model.querySelector("span");
    const next = models[(models.indexOf(name.textContent) + 1) % models.length];
    name.textContent = next;
    model.setAttribute("aria-label", "Model: " + next + ". Press to change");
    name.classList.remove("is-new");
    void name.offsetWidth;
    name.classList.add("is-new");
  });

  /* Sending turns the button into a stop button until the answer is done.
     Here that is a short wait; swap in your own request. */
  const done = () => {
    clearTimeout(busy);
    form.classList.remove("is-busy");
    send.setAttribute("aria-label", "Send");
    fit();
  };
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.classList.contains("is-busy")) return done();
    if (!box.value.trim()) return;
    box.value = "";
    form.classList.add("is-busy");
    send.setAttribute("aria-label", "Stop");
    fit();
    busy = setTimeout(done, 2400);
  });
});`,
    react: `import { useRef, useState } from "react";
import "./prompt-box.css";

const SPARK = "M8 1c.4 0 .7.2.8.6l1 3.2a2 2 0 0 0 1.4 1.4l3.2 1a.8.8 0 0 1 0 1.6l-3.2 1a2 2 0 0 0-1.4 1.4l-1 3.2a.8.8 0 0 1-1.6 0l-1-3.2a2 2 0 0 0-1.4-1.4l-3.2-1a.8.8 0 0 1 0-1.6l3.2-1a2 2 0 0 0 1.4-1.4l1-3.2c.1-.4.4-.6.8-.6Z";
const PLUS = "M8 2.25a1 1 0 0 1 1 1V7h3.75a1 1 0 1 1 0 2H9v3.75a1 1 0 1 1-2 0V9H3.25a1 1 0 0 1 0-2H7V3.25a1 1 0 0 1 1-1Z";
const DOWN = "M4.2 5.7a1 1 0 0 1 1.4 0L8 8.1l2.4-2.4a1 1 0 1 1 1.4 1.4l-3.1 3.1a1 1 0 0 1-1.4 0L4.2 7.1a1 1 0 0 1 0-1.4Z";
const UP = "M8 2a1 1 0 0 1 .7.3l4 4a1 1 0 1 1-1.4 1.4L9 5.4V13a1 1 0 1 1-2 0V5.4L4.7 7.7a1 1 0 0 1-1.4-1.4l4-4A1 1 0 0 1 8 2Z";

function Icon({ d }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d={d} />
    </svg>
  );
}

/* onSend gets the text and the chosen options, and can be async: the send button is
   a stop button until it finishes. onStop is called if it is pressed meanwhile.

   <PromptBox models={["Swift", "Balanced", "Deep"]} onSend={ask} onStop={cancel} /> */
export function PromptBox({ models = ["Swift", "Balanced", "Deep"], placeholder = "Ask anything", onSend, onStop, onAttach }) {
  const [text, setText] = useState("");
  const [research, setResearch] = useState(false);
  const [model, setModel] = useState(models[Math.min(1, models.length - 1)]);
  const [busy, setBusy] = useState(false);
  const box = useRef(null);

  function fit() {
    if (CSS.supports("field-sizing", "content")) return;
    box.current.style.height = "auto";
    box.current.style.height = box.current.scrollHeight + "px";
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) {
      onStop?.();
      return setBusy(false);
    }
    if (!text.trim()) return;
    const message = text;
    setText("");
    setBusy(true);
    requestAnimationFrame(fit);
    try {
      await onSend?.(message, { model, research });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={"dh-prompt" + (busy ? " is-busy" : "")} onSubmit={submit}>
      <textarea
        ref={box}
        rows={1}
        placeholder={placeholder}
        aria-label="Message"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          fit();
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault();
            event.currentTarget.form.requestSubmit();
          }
        }}
      />
      <div className="dh-prompt-bar">
        <button className="dh-prompt-tool" type="button" aria-label="Attach a file" onClick={onAttach}>
          <Icon d={PLUS} />
        </button>
        <button className="dh-prompt-chip" type="button" aria-pressed={research} onClick={() => setResearch(!research)}>
          <Icon d={SPARK} />
          Deep research
        </button>
        <button
          className="dh-prompt-model"
          type="button"
          aria-label={"Model: " + model + ". Press to change"}
          onClick={() => setModel(models[(models.indexOf(model) + 1) % models.length])}
        >
          <span key={model} className="is-new">
            {model}
          </span>
          <Icon d={DOWN} />
        </button>
        <button className="dh-prompt-send" type="submit" aria-label={busy ? "Stop" : "Send"} disabled={!busy && !text.trim()}>
          <Icon d={UP} />
          <i aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}`,
  },
  {
    slug: 'segmented-control',
    name: 'Segmented control',
    group: 'Controls',
    description: 'Two or more choices in one track. The raised pill slides to the one you pick.',
    hasAccent: false,
    html: `<div class="dh-seg" role="radiogroup" aria-label="Billing">
  <button type="button" role="radio" aria-checked="true">Monthly</button>
  <button type="button" role="radio" aria-checked="false">Yearly</button>
</div>`,
    css: `.dh-seg {
  position: relative;
  display: inline-flex;
  padding: 0.22em;
  border-radius: 0.75em;
  background: var(--dh-well, #ededeb);
  font-size: 1em;
}
.dh-seg button {
  position: relative;
  z-index: 1;
  height: 2em;
  padding: 0 0.9em;
  border: 0;
  border-radius: 0.52em;
  background: transparent;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: color 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-seg button[aria-checked="true"] {
  color: var(--dh-fg, #171717);
}
.dh-seg::before,
.dh-seg:not([data-ready]) button[aria-checked="true"] {
  background: var(--dh-raised, #fff);
  box-shadow: 0 0 0 0.5px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.12);
}
.dh-seg[data-ready]::before {
  content: "";
  position: absolute;
  top: 0.22em;
  bottom: 0.22em;
  left: 0;
  width: var(--dh-seg-width);
  border-radius: 0.52em;
  transform: translateX(var(--dh-seg-left));
  transition:
    transform 380ms cubic-bezier(0.3, 1.25, 0.4, 1),
    width 380ms cubic-bezier(0.3, 1.25, 0.4, 1);
}
.dh-seg[data-still]::before {
  transition: none;
}
.dh-seg button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}
@media (prefers-reduced-motion: reduce) {
  .dh-seg::before { transition: none; }
}`,
    js: `document.querySelectorAll(".dh-seg").forEach((group) => {
  const buttons = [...group.querySelectorAll("button")];

  const place = (animate) => {
    const picked = group.querySelector('[aria-checked="true"]');
    if (!picked) return;
    group.toggleAttribute("data-still", !animate);
    group.style.setProperty("--dh-seg-left", picked.offsetLeft + "px");
    group.style.setProperty("--dh-seg-width", picked.offsetWidth + "px");
    group.setAttribute("data-ready", "");
  };

  group.addEventListener("click", (event) => {
    const picked = event.target.closest("button");
    if (!picked) return;
    buttons.forEach((button) => button.setAttribute("aria-checked", String(button === picked)));
    place(true);
  });

  place(false);
  new ResizeObserver(() => place(false)).observe(group);
});`,
    react: `import { useLayoutEffect, useRef } from "react";
import "./segmented-control.css";

export function SegmentedControl({ options, value, onChange, label }) {
  const group = useRef(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    const element = group.current;
    const place = (animate) => {
      const picked = element.querySelector('[aria-checked="true"]');
      if (!picked) return;
      element.toggleAttribute("data-still", !animate);
      element.style.setProperty("--dh-seg-left", picked.offsetLeft + "px");
      element.style.setProperty("--dh-seg-width", picked.offsetWidth + "px");
      element.setAttribute("data-ready", "");
    };
    place(!first.current);
    first.current = false;
    const watcher = new ResizeObserver(() => place(false));
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [value]);

  return (
    <div className="dh-seg" role="radiogroup" aria-label={label} ref={group}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}`,
  },
  {
    slug: 'badge',
    name: 'Badge',
    group: 'Status',
    description: 'A small round label for a status, in neutral, green and blue.',
    hasAccent: false,
    html: `<span class="dh-badge dh-badge--green">Live</span>
<span class="dh-badge">Draft</span>
<span class="dh-badge dh-badge--blue">Beta</span>`,
    css: `.dh-badge {
  display: inline-flex;
  align-items: center;
  height: 1.7em;
  padding: 0 0.65em;
  border-radius: 999px;
  background: var(--dh-raised, #fff);
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.88em;
  font-weight: 500;
  white-space: nowrap;
  box-shadow: 0 0 0 1px rgb(23 23 23 / 0.08), 0 1px 2px rgb(23 23 23 / 0.1);
}
.dh-badge--green {
  background: #e2f4e6;
  color: #1c7a3a;
  box-shadow: 0 0 0 1px rgb(28 122 58 / 0.14);
}
.dh-badge--blue {
  background: #e6edff;
  color: #1d4ed8;
  box-shadow: 0 0 0 1px rgb(29 78 216 / 0.14);
}`,
    react: `import "./badge.css";

export function Badge({ tone, children }) {
  const className = tone ? "dh-badge dh-badge--" + tone : "dh-badge";
  return <span className={className}>{children}</span>;
}`,
  },
  {
    slug: 'status-dot',
    name: 'Status dot',
    group: 'Status',
    description: 'A small dot with a label for the state of something: live, waiting, down or off. The live one pulses.',
    hasAccent: false,
    html: `<div class="dh-status-row">
  <span class="dh-status" data-state="live">Operational</span>
  <span class="dh-status" data-state="wait">Deploying</span>
  <span class="dh-status" data-state="down">Down</span>
  <span class="dh-status" data-state="off">Paused</span>
</div>`,
    css: `.dh-status-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5em;
}
.dh-status {
  --dot: #8a8a8a;
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  color: var(--dh-fg, #171717);
  font-size: 0.875em;
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.dh-status::before {
  content: "";
  width: 0.4em;
  height: 0.4em;
  border-radius: 50%;
  background: var(--dot);
}
.dh-status[data-state="live"] {
  --dot: #1fa750;
}
.dh-status[data-state="wait"] {
  --dot: #e39b0b;
}
.dh-status[data-state="down"] {
  --dot: #d92d20;
}
.dh-status[data-state="off"] {
  color: var(--dh-muted, #5c5c5c);
}
.dh-status[data-state="live"]::before {
  animation: dh-status-pulse 2s cubic-bezier(0.23, 1, 0.32, 1) infinite;
}
@keyframes dh-status-pulse {
  from {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--dot) 45%, transparent);
  }
  to {
    box-shadow: 0 0 0 0.4em color-mix(in srgb, var(--dot) 0%, transparent);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-status[data-state="live"]::before {
    animation: none;
  }
}`,
    react: `import "./status-dot.css";

export function Status({ state = "live", children }) {
  return (
    <span className="dh-status" data-state={state}>
      {children}
    </span>
  );
}

export function Example() {
  return (
    <div className="dh-status-row">
      <Status state="live">Operational</Status>
      <Status state="wait">Deploying</Status>
      <Status state="down">Down</Status>
      <Status state="off">Paused</Status>
    </div>
  );
}`,
  },
  {
    slug: 'progress-bar',
    name: 'Progress bar',
    group: 'Status',
    description: 'A labelled bar that fills as something completes, with the figure beside it.',
    hasAccent: true,
    html: `<div class="dh-progress">
  <div class="dh-progress-head">
    <span>Uploading 3 files</span>
    <span>64%</span>
  </div>
  <div class="dh-progress-track" role="progressbar" aria-label="Uploading 3 files" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64">
    <i style="width: 64%"></i>
  </div>
</div>`,
    css: `.dh-progress {
  width: 15em;
  color: var(--dh-fg, #171717);
  font-size: 1em;
}
.dh-progress-head {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.6em;
  font-size: 0.85em;
  letter-spacing: -0.01em;
}
.dh-progress-head span:last-child {
  color: var(--dh-muted, #5c5c5c);
  font-variant-numeric: tabular-nums;
}
.dh-progress-track {
  height: 0.25em;
  overflow: hidden;
  border-radius: 999px;
  background: var(--dh-well, #ededeb);
}
.dh-progress-track i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--dh-accent, var(--dh-fg, #171717));
  transition: width 320ms cubic-bezier(0.32, 0.72, 0, 1);
}
@media (prefers-reduced-motion: reduce) {
  .dh-progress-track i {
    transition: none;
  }
}`,
    react: `import "./progress-bar.css";

export function ProgressBar({ label, value }) {
  const percent = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="dh-progress">
      <div className="dh-progress-head">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="dh-progress-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <i style={{ width: percent + "%" }} />
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'notice',
    name: 'Notice',
    group: 'Status',
    description: 'A quiet line of text with a coloured dot, for something worth knowing: done, be careful, or gone wrong.',
    hasAccent: false,
    html: `<div class="dh-notice-stack">
  <p class="dh-notice" data-kind="good"><span><b>Saved.</b> Your changes are live.</span></p>
  <p class="dh-notice" data-kind="warn"><span><b>Trial ends in 3 days.</b> Add a card to keep going.</span></p>
  <p class="dh-notice" data-kind="bad"><span><b>Payment failed.</b> Check the card and try again.</span></p>
</div>`,
    css: `.dh-notice-stack {
  display: grid;
  gap: 0.4em;
  width: 18em;
  max-width: 100%;
}
.dh-notice {
  --hue: #8a8a8a;
  display: flex;
  gap: 0.65em;
  margin: 0;
  padding: 0.55em 0.8em;
  border-radius: 0.6em;
  background: var(--dh-well, #ededeb);
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.875em;
  line-height: 1.45;
  text-align: left;
}
.dh-notice::before {
  content: "";
  flex: none;
  width: 0.45em;
  height: 0.45em;
  margin-top: 0.5em;
  border-radius: 50%;
  background: var(--hue);
}
.dh-notice b {
  color: var(--dh-fg, #171717);
  font-weight: 500;
}
.dh-notice[data-kind="good"] {
  --hue: #1fa750;
}
.dh-notice[data-kind="warn"] {
  --hue: #e39b0b;
}
.dh-notice[data-kind="bad"] {
  --hue: #d92d20;
}`,
    react: `import "./notice.css";

export function Notice({ kind, title, children }) {
  return (
    <p className="dh-notice" data-kind={kind} role={kind === "bad" ? "alert" : "status"}>
      <span>
        {title && <b>{title} </b>}
        {children}
      </span>
    </p>
  );
}

export function Example() {
  return (
    <div className="dh-notice-stack">
      <Notice kind="good" title="Saved.">Your changes are live.</Notice>
      <Notice kind="warn" title="Trial ends in 3 days.">Add a card to keep going.</Notice>
      <Notice kind="bad" title="Payment failed.">Check the card and try again.</Notice>
    </div>
  );
}`,
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    group: 'Status',
    description: 'A ring that turns while something loads, on its own or inside a button.',
    hasAccent: true,
    html: `<div class="dh-spinner-row">
  <span class="dh-spinner" role="status" aria-label="Loading"></span>
  <button class="dh-spinner-button" type="button" disabled>
    <span class="dh-spinner"></span>
    Saving…
  </button>
</div>`,
    css: `.dh-spinner-row {
  display: flex;
  align-items: center;
  gap: 1.5em;
}
.dh-spinner {
  display: inline-block;
  width: 1em;
  height: 1em;
  border: 0.11em solid color-mix(in srgb, currentColor 18%, transparent);
  border-top-color: currentColor;
  border-radius: 50%;
  color: var(--dh-accent, var(--dh-fg, #171717));
  animation: dh-spinner-turn 700ms linear infinite;
}
@keyframes dh-spinner-turn {
  to {
    rotate: 360deg;
  }
}
.dh-spinner-button {
  display: inline-flex;
  align-items: center;
  gap: 0.55em;
  height: 2.6em;
  padding: 0 1.15em;
  border: 0;
  border-radius: 0.65em;
  background: var(--dh-accent, var(--dh-fg, #171717));
  color: var(--dh-on-accent, var(--dh-bg, #fff));
  font-family: inherit;
  font-size: 1em;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.dh-spinner-button .dh-spinner {
  width: 0.9em;
  height: 0.9em;
  color: inherit;
}
@media (prefers-reduced-motion: reduce) {
  .dh-spinner {
    animation-duration: 2.4s;
  }
}`,
    react: `import "./spinner.css";

export function Spinner({ label = "Loading" }) {
  return <span className="dh-spinner" role="status" aria-label={label} />;
}

export function SavingButton({ children = "Saving…" }) {
  return (
    <button className="dh-spinner-button" type="button" disabled>
      <span className="dh-spinner" />
      {children}
    </button>
  );
}`,
  },
  {
    slug: 'dot-matrix',
    name: 'Dot matrix loader',
    group: 'Status',
    description: 'A five by five grid of dots that lights up in patterns while an AI thinks: rings, a spiral, a scan, a wave, writing and sparks. CSS only.',
    hasAccent: true,
    html: `<div class="dh-matrix-set">
  <span class="dh-matrix" data-kind="think" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="spiral" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="scan" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="wave" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="write" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
  <span class="dh-matrix" data-kind="spark" role="status" aria-label="Loading"><i style="--x:0;--y:0;--s:0"></i><i style="--x:1;--y:0;--s:1"></i><i style="--x:2;--y:0;--s:2"></i><i style="--x:3;--y:0;--s:3"></i><i style="--x:4;--y:0;--s:4"></i><i style="--x:0;--y:1;--s:15"></i><i style="--x:1;--y:1;--s:16"></i><i style="--x:2;--y:1;--s:17"></i><i style="--x:3;--y:1;--s:18"></i><i style="--x:4;--y:1;--s:5"></i><i style="--x:0;--y:2;--s:14"></i><i style="--x:1;--y:2;--s:23"></i><i style="--x:2;--y:2;--s:24"></i><i style="--x:3;--y:2;--s:19"></i><i style="--x:4;--y:2;--s:6"></i><i style="--x:0;--y:3;--s:13"></i><i style="--x:1;--y:3;--s:22"></i><i style="--x:2;--y:3;--s:21"></i><i style="--x:3;--y:3;--s:20"></i><i style="--x:4;--y:3;--s:7"></i><i style="--x:0;--y:4;--s:12"></i><i style="--x:1;--y:4;--s:11"></i><i style="--x:2;--y:4;--s:10"></i><i style="--x:3;--y:4;--s:9"></i><i style="--x:4;--y:4;--s:8"></i></span>
</div>`,
    css: `/* Twenty-five dots. Each one knows its column (--x), its row (--y) and its place along
   a spiral (--s); a pattern is nothing more than a rule for when each dot lights up.
   Only opacity and size change, which a browser can animate without redrawing anything. */
.dh-matrix {
  --dh-matrix-colour: var(--dh-accent, #2563ff);
  --dh-matrix-time: 1.6s;
  display: inline-grid;
  grid-template-columns: repeat(5, 0.3em);
  gap: 0.2em;
}
.dh-matrix i {
  width: 0.3em;
  height: 0.3em;
  border-radius: 50%;
  background: var(--dh-matrix-colour);
  opacity: 0.16;
  transform: scale(0.72);
  animation: dh-matrix-on var(--dh-matrix-time) cubic-bezier(0.4, 0, 0.2, 1) infinite;
  /* Counted back from the start, so the pattern is already running when it appears. */
  animation-delay: calc(var(--dh-matrix-wait, 0s) - var(--dh-matrix-time) * 2);
}
@keyframes dh-matrix-on {
  0%,
  55%,
  100% {
    opacity: 0.16;
    transform: scale(0.72);
  }
  22% {
    opacity: 1;
    transform: scale(1.08);
  }
}
/* Think: rings spreading out from the middle. */
.dh-matrix[data-kind="think"] i {
  --dh-matrix-wait: calc(hypot(var(--x) - 2, var(--y) - 2) * 0.16s);
}
/* Spiral: one light winding its way in, with a tail. */
.dh-matrix[data-kind="spiral"] i {
  --dh-matrix-wait: calc(var(--s) * 0.064s);
}
/* Scan: a column of light passing left to right. */
.dh-matrix[data-kind="scan"] i {
  --dh-matrix-wait: calc(var(--x) * 0.13s);
}
/* Wave: a diagonal sweep from one corner to the other. */
.dh-matrix[data-kind="wave"] i {
  --dh-matrix-wait: calc((var(--x) + var(--y)) * 0.1s);
}
/* Write: dot after dot, row after row, like text arriving. */
.dh-matrix[data-kind="write"] i {
  --dh-matrix-wait: calc((var(--y) * 5 + var(--x)) * 0.064s);
}
/* Spark: dots twinkling in no obvious order. */
.dh-matrix[data-kind="spark"] {
  --dh-matrix-time: 1.3s;
}
.dh-matrix[data-kind="spark"] i {
  --dh-matrix-wait: calc(mod(var(--x) * 7 + var(--y) * 13 + var(--s) * 3, 11) * 0.118s);
}
/* With motion turned down, the whole grid only breathes. */
@media (prefers-reduced-motion: reduce) {
  .dh-matrix i {
    opacity: 0.5;
    transform: none;
    animation: none;
  }
  .dh-matrix {
    animation: dh-matrix-breathe 2s ease-in-out infinite alternate;
  }
}
@keyframes dh-matrix-breathe {
  to {
    opacity: 0.5;
  }
}

/* The preview's layout. */
.dh-matrix-set {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1.6em 1.8em;
  max-width: 11.5em;
  font-size: 1.4em;
}`,
    react: `import "./dot-matrix.css";

/* Where a spiral from the top left corner reaches each dot of a 5 by 5 grid. */
const spiral = [0, 1, 2, 3, 4, 15, 16, 17, 18, 5, 14, 23, 24, 19, 6, 13, 22, 21, 20, 7, 12, 11, 10, 9, 8];

/* kind is "think", "spiral", "scan", "wave", "write" or "spark". Its size follows the
   font size around it, and its colour can be set with the --dh-matrix-colour variable. */
export function DotMatrix({ kind = "think", label = "Loading" }) {
  return (
    <span className="dh-matrix" data-kind={kind} role="status" aria-label={label}>
      {spiral.map((place, i) => (
        <i key={i} style={{ "--x": i % 5, "--y": Math.floor(i / 5), "--s": place }} />
      ))}
    </span>
  );
}`,
  },
  {
    slug: 'boat-loader',
    name: 'Boat loader',
    group: 'Status',
    description: 'The designs.here boat, drawn in squares and turning in three dimensions while something loads. CSS only.',
    hasAccent: true,
    html: `<div class="dh-boat" role="status" aria-label="Loading">
  <div class="dh-boat-model" aria-hidden="true">
    <i class="dh-boat-side"></i>
    <i class="dh-boat-front"></i>
    <i class="dh-boat-deck"></i>
  </div>
  <span class="dh-boat-sea" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
</div>`,
    css: `.dh-boat {
  /* One square of the boat. Whole pixels, so the squares meet without gaps. */
  --u: 0.25em;
  --u: round(0.25em, 1px);
  --dh-boat-sail: var(--dh-accent, #2563ff);
  --dh-boat-jib: color-mix(in srgb, var(--dh-boat-sail) 45%, var(--dh-bg, #fff));
  --dh-boat-deck: color-mix(in srgb, var(--dh-fg, #171717) 78%, var(--dh-bg, #fff));
  display: inline-grid;
  justify-items: center;
  gap: calc(var(--u) * 2);
  perspective: 40em;
}
/* The boat is three flat drawings that cross each other: one from the side, one
   from the front and the deck from above. Turning them together reads as solid. */
.dh-boat-model {
  position: relative;
  width: calc(var(--u) * 16);
  height: calc(var(--u) * 13);
  transform-style: preserve-3d;
  transform-origin: calc(var(--u) * 7.5) 50%;
  animation: dh-boat-spin 3.2s linear infinite;
}
.dh-boat-model i {
  position: absolute;
  top: 0;
  left: 0;
}
/* Each drawing is one hidden square whose shadows are the pixels. The square sits
   one step up and left of the drawing, so every pixel is a shadow. */
.dh-boat-model i::before {
  content: "";
  position: absolute;
  top: calc(var(--u) * -1);
  left: calc(var(--u) * -1);
  width: var(--u);
  height: var(--u);
}
.dh-boat-side::before {
  box-shadow:
    calc(var(--u) * 8) calc(var(--u) * 1) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 2) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 3) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 4) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 5) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 6) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 7) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 8) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 9) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 10) var(--dh-fg, #171717),
    calc(var(--u) * 9) calc(var(--u) * 1) var(--dh-fg, #171717),
    calc(var(--u) * 10) calc(var(--u) * 1) var(--dh-fg, #171717),
    calc(var(--u) * 9) calc(var(--u) * 3) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 4) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 4) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 5) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 5) var(--dh-boat-sail),
    calc(var(--u) * 11) calc(var(--u) * 5) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 6) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 6) var(--dh-boat-sail),
    calc(var(--u) * 11) calc(var(--u) * 6) var(--dh-boat-sail),
    calc(var(--u) * 12) calc(var(--u) * 6) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 11) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 12) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 13) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 11) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 12) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 13) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 9) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 10) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 11) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 12) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 13) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 14) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 7) calc(var(--u) * 5) var(--dh-boat-jib),
    calc(var(--u) * 6) calc(var(--u) * 6) var(--dh-boat-jib),
    calc(var(--u) * 7) calc(var(--u) * 6) var(--dh-boat-jib),
    calc(var(--u) * 5) calc(var(--u) * 7) var(--dh-boat-jib),
    calc(var(--u) * 6) calc(var(--u) * 7) var(--dh-boat-jib),
    calc(var(--u) * 7) calc(var(--u) * 7) var(--dh-boat-jib),
    calc(var(--u) * 4) calc(var(--u) * 8) var(--dh-boat-jib),
    calc(var(--u) * 5) calc(var(--u) * 8) var(--dh-boat-jib),
    calc(var(--u) * 6) calc(var(--u) * 8) var(--dh-boat-jib),
    calc(var(--u) * 7) calc(var(--u) * 8) var(--dh-boat-jib),
    calc(var(--u) * 3) calc(var(--u) * 9) var(--dh-boat-jib),
    calc(var(--u) * 4) calc(var(--u) * 9) var(--dh-boat-jib),
    calc(var(--u) * 5) calc(var(--u) * 9) var(--dh-boat-jib),
    calc(var(--u) * 6) calc(var(--u) * 9) var(--dh-boat-jib),
    calc(var(--u) * 7) calc(var(--u) * 9) var(--dh-boat-jib),
    calc(var(--u) * 2) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 5) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 6) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 7) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 9) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 10) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 11) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 12) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 13) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 14) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 15) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 5) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 6) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 7) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 9) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 10) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 11) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 12) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 13) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 14) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 5) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 6) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 7) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 8) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 9) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 10) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 11) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 12) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 13) calc(var(--u) * 13) var(--dh-fg, #171717);
}
.dh-boat-front {
  left: calc(var(--u) * 5) !important;
  width: calc(var(--u) * 5);
  height: calc(var(--u) * 13);
  transform: rotateY(90deg);
}
.dh-boat-front::before {
  box-shadow:
    calc(var(--u) * 3) calc(var(--u) * 1) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 2) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 3) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 4) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 5) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 6) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 7) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 8) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 9) var(--dh-boat-sail),
    calc(var(--u) * 3) calc(var(--u) * 10) var(--dh-fg, #171717),
    calc(var(--u) * 1) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 2) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 5) calc(var(--u) * 11) var(--dh-fg, #171717),
    calc(var(--u) * 2) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 12) var(--dh-fg, #171717),
    calc(var(--u) * 2) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 3) calc(var(--u) * 13) var(--dh-fg, #171717),
    calc(var(--u) * 4) calc(var(--u) * 13) var(--dh-fg, #171717);
}
.dh-boat-deck {
  top: calc(var(--u) * 8) !important;
  left: calc(var(--u) * 1) !important;
  width: calc(var(--u) * 14);
  height: calc(var(--u) * 5);
  transform: rotateX(90deg);
}
.dh-boat-deck::before {
  box-shadow:
    calc(var(--u) * 3) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 4) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 5) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 6) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 7) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 8) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 9) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 10) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 11) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 12) calc(var(--u) * 1) var(--dh-boat-deck),
    calc(var(--u) * 2) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 3) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 4) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 5) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 6) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 7) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 8) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 9) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 10) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 11) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 12) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 13) calc(var(--u) * 2) var(--dh-boat-deck),
    calc(var(--u) * 1) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 2) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 3) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 4) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 5) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 6) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 7) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 8) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 9) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 10) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 11) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 12) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 13) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 14) calc(var(--u) * 3) var(--dh-boat-deck),
    calc(var(--u) * 2) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 3) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 4) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 5) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 6) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 7) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 8) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 9) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 10) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 11) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 12) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 13) calc(var(--u) * 4) var(--dh-boat-deck),
    calc(var(--u) * 3) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 4) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 5) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 6) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 7) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 8) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 9) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 10) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 11) calc(var(--u) * 5) var(--dh-boat-deck),
    calc(var(--u) * 12) calc(var(--u) * 5) var(--dh-boat-deck);
}
@keyframes dh-boat-spin {
  from { transform: rotateX(-16deg) rotateY(0deg); }
  to { transform: rotateX(-16deg) rotateY(360deg); }
}
/* The sea: five squares that light up one after another. */
.dh-boat-sea {
  display: flex;
  gap: var(--u);
}
.dh-boat-sea i {
  width: var(--u);
  height: var(--u);
  background: var(--dh-boat-sail);
  opacity: 0.2;
  animation: dh-boat-wave 1s steps(1) infinite;
}
.dh-boat-sea i:nth-child(2) { animation-delay: 0.2s; }
.dh-boat-sea i:nth-child(3) { animation-delay: 0.4s; }
.dh-boat-sea i:nth-child(4) { animation-delay: 0.6s; }
.dh-boat-sea i:nth-child(5) { animation-delay: 0.8s; }
@keyframes dh-boat-wave {
  0%, 40% { opacity: 1; }
  41%, 100% { opacity: 0.2; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-boat-model { animation-duration: 16s; }
  .dh-boat-sea i { animation-duration: 3s; }
}`,
    react: `import "./boat-loader.css";

export function BoatLoader({ label = "Loading" }) {
  return (
    <div className="dh-boat" role="status" aria-label={label}>
      <div className="dh-boat-model" aria-hidden>
        <i className="dh-boat-side" />
        <i className="dh-boat-front" />
        <i className="dh-boat-deck" />
      </div>
      <span className="dh-boat-sea" aria-hidden>
        <i /><i /><i /><i /><i />
      </span>
    </div>
  );
}`,
  },
  {
    slug: 'boat-loaders',
    name: 'Boat loaders',
    group: 'Status',
    description: 'Four more ways to wait with the boat: rocking on a sliding sea, being built piece by piece, a fleet of three taking turns, and a crossing that fills a line. CSS only.',
    hasAccent: true,
    html: `<div class="dh-sail-set">
  <div class="dh-sail dh-sail--swell" role="status" aria-label="Loading">
    <i class="dh-sail-boat" aria-hidden="true"></i>
    <span class="dh-sail-sea" aria-hidden="true"></span>
  </div>
  <div class="dh-sail dh-sail--build" role="status" aria-label="Loading">
    <span class="dh-sail-kit" aria-hidden="true">
      <i class="dh-sail-hull"></i>
      <i class="dh-sail-mast"></i>
      <i class="dh-sail-jib"></i>
      <i class="dh-sail-main"></i>
    </span>
  </div>
  <div class="dh-sail dh-sail--fleet" role="status" aria-label="Loading">
    <i class="dh-sail-boat" aria-hidden="true"></i>
    <i class="dh-sail-boat" aria-hidden="true"></i>
    <i class="dh-sail-boat" aria-hidden="true"></i>
  </div>
  <div class="dh-sail dh-sail--voyage" role="status" aria-label="Loading">
    <span class="dh-sail-route" aria-hidden="true"><i class="dh-sail-boat"></i></span>
  </div>
</div>`,
    css: `.dh-sail {
  /* One square of the boat. Whole pixels, so the squares meet without gaps. */
  --u: 0.25em;
  --u: round(0.25em, 1px);
  --dh-sail-ink: var(--dh-fg, #171717);
  --dh-sail-main: var(--dh-accent, #2563ff);
  --dh-sail-jib: color-mix(in srgb, var(--dh-sail-main) 45%, var(--dh-bg, #fff));
  display: inline-grid;
  justify-items: center;
}
/* The boat is one hidden square whose shadows are the pixels. The square sits one
   step up and left of the drawing, so every pixel is a shadow. */
.dh-sail :where(i) {
  position: relative;
  display: block;
  width: calc(var(--u) * 16);
  height: calc(var(--u) * 13);
}
.dh-sail :where(i)::before {
  position: absolute;
  top: calc(var(--u) * -1);
  left: calc(var(--u) * -1);
  width: var(--u);
  height: var(--u);
  content: "";
}
.dh-sail-boat::before {
  box-shadow:
    calc(var(--u) * 8) calc(var(--u) * 1) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 2) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 3) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 4) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 5) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 6) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 7) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 8) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 9) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 10) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 1) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 1) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 3) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 4) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 4) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 14) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 7) calc(var(--u) * 5) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 6) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 6) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 4) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 3) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 4) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 2) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 3) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 14) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 15) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 3) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 14) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 13) var(--dh-sail-ink);
}

/* 1. Swell: the boat rocks on a sea that keeps sliding under it. */
.dh-sail--swell .dh-sail-boat {
  transform-origin: 50% 100%;
  animation: dh-sail-rock 1.8s ease-in-out infinite alternate;
}
.dh-sail-sea {
  position: relative;
  width: calc(var(--u) * 22);
  height: calc(var(--u) * 2);
  margin-top: calc(var(--u) * -1);
  overflow: hidden;
}
.dh-sail-sea::before {
  position: absolute;
  top: calc(var(--u) * -1);
  left: calc(var(--u) * -1);
  width: var(--u);
  height: var(--u);
  box-shadow:
    calc(var(--u) * 1) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 1) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 2) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 3) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 4) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 4) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 5) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 7) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 8) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 8) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 9) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 10) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 13) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 14) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 15) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 16) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 16) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 17) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 17) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 18) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 19) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 20) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 20) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 21) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 21) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 22) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 23) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 24) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 24) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 25) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 25) calc(var(--u) * 2) var(--dh-sail-jib),
    calc(var(--u) * 26) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 27) calc(var(--u) * 2) var(--dh-sail-main),
    calc(var(--u) * 28) calc(var(--u) * 1) var(--dh-sail-main),
    calc(var(--u) * 28) calc(var(--u) * 2) var(--dh-sail-jib);
  content: "";
  animation: dh-sail-slide 0.9s linear infinite;
}
@keyframes dh-sail-rock {
  from {
    transform: translateY(calc(var(--u) * 0.5)) rotate(-5deg);
  }
  to {
    transform: translateY(calc(var(--u) * -0.5)) rotate(5deg);
  }
}
@keyframes dh-sail-slide {
  to {
    transform: translateX(calc(var(--u) * -4));
  }
}

/* 2. Build: the hull arrives, the mast goes up, the sails unfurl, and it sails off. */
.dh-sail-kit {
  position: relative;
  display: block;
  width: calc(var(--u) * 16);
  height: calc(var(--u) * 13);
  animation: dh-sail-leave 3.6s cubic-bezier(0.6, 0, 0.8, 0.4) infinite;
}
.dh-sail-kit i {
  position: absolute;
  inset: 0;
  animation: 3.6s cubic-bezier(0.23, 1, 0.32, 1) infinite both;
}
.dh-sail-hull::before {
  box-shadow:
    calc(var(--u) * 2) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 3) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 14) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 15) calc(var(--u) * 11) var(--dh-sail-ink),
    calc(var(--u) * 3) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 14) calc(var(--u) * 12) var(--dh-sail-ink),
    calc(var(--u) * 4) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 5) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 6) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 7) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 11) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 12) calc(var(--u) * 13) var(--dh-sail-ink),
    calc(var(--u) * 13) calc(var(--u) * 13) var(--dh-sail-ink);
}
.dh-sail-mast::before {
  box-shadow:
    calc(var(--u) * 8) calc(var(--u) * 1) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 2) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 3) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 4) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 5) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 6) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 7) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 8) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 9) var(--dh-sail-ink),
    calc(var(--u) * 8) calc(var(--u) * 10) var(--dh-sail-ink),
    calc(var(--u) * 9) calc(var(--u) * 1) var(--dh-sail-ink),
    calc(var(--u) * 10) calc(var(--u) * 1) var(--dh-sail-ink);
}
.dh-sail-jib::before {
  box-shadow:
    calc(var(--u) * 7) calc(var(--u) * 5) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 6) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 6) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 7) var(--dh-sail-jib),
    calc(var(--u) * 4) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 8) var(--dh-sail-jib),
    calc(var(--u) * 3) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 4) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 5) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 6) calc(var(--u) * 9) var(--dh-sail-jib),
    calc(var(--u) * 7) calc(var(--u) * 9) var(--dh-sail-jib);
}
.dh-sail-main::before {
  box-shadow:
    calc(var(--u) * 9) calc(var(--u) * 3) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 4) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 4) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 5) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 6) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 7) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 8) var(--dh-sail-main),
    calc(var(--u) * 9) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 10) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 11) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 12) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 13) calc(var(--u) * 9) var(--dh-sail-main),
    calc(var(--u) * 14) calc(var(--u) * 9) var(--dh-sail-main);
}
.dh-sail-hull {
  animation-name: dh-sail-hull;
}
/* The mast grows from the deck, and each sail opens out from the mast. */
.dh-sail-mast {
  transform-origin: 50% calc(var(--u) * 10);
  animation-name: dh-sail-mast;
}
.dh-sail-jib {
  transform-origin: calc(var(--u) * 7) 50%;
  animation-name: dh-sail-jib;
}
.dh-sail-main {
  transform-origin: calc(var(--u) * 8) 50%;
  animation-name: dh-sail-main;
}
@keyframes dh-sail-hull {
  0% {
    opacity: 0;
    transform: translateY(calc(var(--u) * 3));
  }
  14%,
  100% {
    opacity: 1;
    transform: none;
  }
}
@keyframes dh-sail-mast {
  0%,
  12% {
    transform: scaleY(0);
  }
  30%,
  100% {
    transform: none;
  }
}
@keyframes dh-sail-jib {
  0%,
  28% {
    transform: scaleX(0);
  }
  46%,
  100% {
    transform: none;
  }
}
@keyframes dh-sail-main {
  0%,
  40% {
    transform: scaleX(0);
  }
  60%,
  100% {
    transform: none;
  }
}
@keyframes dh-sail-leave {
  0%,
  78% {
    opacity: 1;
    transform: none;
  }
  100% {
    opacity: 0;
    transform: translateX(calc(var(--u) * 10));
  }
}

/* 3. Fleet: three small boats lifting one after another, like three dots. */
.dh-sail--fleet {
  --u: 0.125em;
  --u: round(0.125em, 1px);
  grid-auto-flow: column;
  gap: calc(var(--u) * 5);
}
.dh-sail--fleet .dh-sail-boat {
  transform-origin: 50% 100%;
  animation: dh-sail-hop 1.2s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}
.dh-sail--fleet .dh-sail-boat:nth-child(2) {
  animation-delay: 0.16s;
}
.dh-sail--fleet .dh-sail-boat:nth-child(3) {
  animation-delay: 0.32s;
}
@keyframes dh-sail-hop {
  0%,
  60%,
  100% {
    opacity: 0.4;
    transform: none;
  }
  30% {
    opacity: 1;
    transform: translateY(calc(var(--u) * -5)) rotate(-8deg);
  }
}

/* 4. Voyage: a small boat crosses, and the line behind it fills like a progress bar. */
.dh-sail--voyage {
  --u: 0.125em;
  --u: round(0.125em, 1px);
}
.dh-sail-route {
  position: relative;
  display: block;
  width: calc(var(--u) * 64);
  height: calc(var(--u) * 18);
  overflow: hidden;
  background: linear-gradient(color-mix(in srgb, var(--dh-sail-ink) 12%, transparent) 0 0) bottom / 100% var(--u) no-repeat;
}
.dh-sail-route::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: var(--u);
  background: var(--dh-sail-main);
  transform-origin: left;
  content: "";
  animation: dh-sail-fill 3.4s linear infinite;
}
.dh-sail-route .dh-sail-boat {
  position: absolute;
  bottom: calc(var(--u) * 2);
  left: 0;
  animation: dh-sail-cross 3.4s linear infinite;
}
@keyframes dh-sail-cross {
  0% {
    transform: translateX(calc(var(--u) * -17)) rotate(-3deg);
  }
  25% {
    transform: translateX(calc(var(--u) * 3)) rotate(3deg);
  }
  50% {
    transform: translateX(calc(var(--u) * 24)) rotate(-3deg);
  }
  75% {
    transform: translateX(calc(var(--u) * 44)) rotate(3deg);
  }
  100% {
    transform: translateX(calc(var(--u) * 65)) rotate(-3deg);
  }
}
@keyframes dh-sail-fill {
  0% {
    transform: scaleX(0);
  }
  88% {
    opacity: 1;
    transform: scaleX(1);
  }
  100% {
    opacity: 0;
    transform: scaleX(1);
  }
}

/* With motion turned down, each loader only breathes. */
@media (prefers-reduced-motion: reduce) {
  .dh-sail *,
  .dh-sail *::before,
  .dh-sail *::after {
    animation: none !important;
  }
  .dh-sail {
    animation: dh-sail-breathe 2s ease-in-out infinite alternate;
  }
}
@keyframes dh-sail-breathe {
  to {
    opacity: 0.5;
  }
}

/* The preview's layout. */
.dh-sail-set {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: center;
  gap: 2.5em 3.5em;
}`,
    react: `import "./boat-loaders.css";

const inside = {
  swell: (
    <>
      <i className="dh-sail-boat" aria-hidden="true" />
      <span className="dh-sail-sea" aria-hidden="true" />
    </>
  ),
  build: (
    <span className="dh-sail-kit" aria-hidden="true">
      <i className="dh-sail-hull" />
      <i className="dh-sail-mast" />
      <i className="dh-sail-jib" />
      <i className="dh-sail-main" />
    </span>
  ),
  fleet: (
    <>
      <i className="dh-sail-boat" aria-hidden="true" />
      <i className="dh-sail-boat" aria-hidden="true" />
      <i className="dh-sail-boat" aria-hidden="true" />
    </>
  ),
  voyage: (
    <span className="dh-sail-route" aria-hidden="true">
      <i className="dh-sail-boat" />
    </span>
  ),
};

/* kind is "swell", "build", "fleet" or "voyage". Its size follows the font size around it. */
export function BoatLoader({ kind = "swell", label = "Loading" }) {
  return (
    <div className={"dh-sail dh-sail--" + kind} role="status" aria-label={label}>
      {inside[kind]}
    </div>
  );
}`,
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    group: 'Status',
    description: 'Grey placeholder shapes that shimmer where content is about to appear.',
    hasAccent: false,
    html: `<div class="dh-skeleton" role="status" aria-label="Loading">
  <i class="dh-skeleton-circle"></i>
  <div>
    <i style="width: 45%"></i>
    <i style="width: 90%"></i>
    <i style="width: 70%"></i>
  </div>
</div>`,
    css: `.dh-skeleton {
  display: flex;
  gap: 0.9em;
  width: 18em;
  max-width: 100%;
}
.dh-skeleton > div {
  display: grid;
  flex: 1;
  gap: 0.65em;
  padding-top: 0.3em;
}
.dh-skeleton i {
  display: block;
  height: 0.55em;
  border-radius: 0.3em;
  background: linear-gradient(
      100deg,
      transparent 30%,
      color-mix(in srgb, var(--dh-raised, #fff) 55%, transparent) 50%,
      transparent 70%
    )
    0 0 / 250% 100% var(--dh-well, #ededeb);
  animation: dh-skeleton-shimmer 1.6s ease-in-out infinite;
}
.dh-skeleton .dh-skeleton-circle {
  flex: none;
  width: 2.25em;
  height: 2.25em;
  border-radius: 50%;
}
@keyframes dh-skeleton-shimmer {
  from {
    background-position: 120% 0;
  }
  to {
    background-position: -120% 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-skeleton i {
    animation: none;
  }
}`,
    react: `import "./skeleton.css";

export function Skeleton({ lines = [45, 90, 70] }) {
  return (
    <div className="dh-skeleton" role="status" aria-label="Loading">
      <i className="dh-skeleton-circle" />
      <div>
        {lines.map((width, index) => (
          <i key={index} style={{ width: width + "%" }} />
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'ai-orb',
    name: 'AI orb',
    group: 'Status',
    description: 'A glowing ball of light for an assistant, in your colour. It rests, sends out rings while it listens and spins faster while it thinks. Press it to see each state.',
    hasAccent: true,
    html: `<button class="dh-orb" type="button" data-state="idle" aria-label="Assistant, idle. Press to change state">
  <span class="dh-orb-ball"><i></i><i></i><i></i></span>
</button>`,
    css: `.dh-orb {
  --hue: var(--dh-accent, #2563ff);
  --pale: color-mix(in srgb, var(--hue) 30%, #fff);
  --deep: color-mix(in srgb, var(--hue) 62%, #000);
  --turn: 14s;
  position: relative;
  display: grid;
  place-items: center;
  width: 7em;
  height: 7em;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  font: inherit;
  cursor: pointer;
  transition: scale 300ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-orb:active {
  scale: 0.96;
}
.dh-orb:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 0.3em;
}
.dh-orb::before,
.dh-orb::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.dh-orb::before {
  inset: 6%;
  background: var(--hue);
  filter: blur(1.1em);
  opacity: 0.45;
  animation: dh-orb-breathe 4s ease-in-out infinite;
}
.dh-orb::after {
  inset: 0;
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--hue) 55%, transparent);
  opacity: 0;
}
.dh-orb-ball {
  position: relative;
  width: 72%;
  height: 72%;
  overflow: hidden;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 28%, var(--pale), var(--hue) 55%, var(--deep));
  box-shadow:
    inset 0 0.12em 0.3em rgb(255 255 255 / 0.7),
    inset 0 -0.5em 0.9em color-mix(in srgb, var(--deep) 80%, transparent),
    0 0 0 1px color-mix(in srgb, var(--hue) 70%, #000),
    0 0.35em 0.7em -0.2em color-mix(in srgb, var(--hue) 70%, transparent);
  isolation: isolate;
}
.dh-orb-ball i {
  position: absolute;
  inset: -22%;
  border-radius: 50%;
  filter: blur(0.55em);
  mix-blend-mode: screen;
  animation: dh-orb-turn var(--turn) linear infinite;
}
.dh-orb-ball i:nth-child(1) {
  background: conic-gradient(from 20deg, transparent 0 18%, #fff 30%, transparent 46% 100%);
  opacity: 0.75;
}
.dh-orb-ball i:nth-child(2) {
  background: conic-gradient(from 200deg, transparent 0 30%, color-mix(in srgb, var(--hue) 45%, #7ff) 44%, transparent 62% 100%);
  animation-duration: calc(var(--turn) * 0.62);
  animation-direction: reverse;
}
.dh-orb-ball i:nth-child(3) {
  inset: 8% 30% 46% 14%;
  background: #fff;
  filter: blur(0.45em);
  opacity: 0.55;
  mix-blend-mode: normal;
  animation: none;
}
@keyframes dh-orb-turn {
  to {
    rotate: 1turn;
  }
}
@keyframes dh-orb-breathe {
  50% {
    scale: 1.14;
    opacity: 0.6;
  }
}
@keyframes dh-orb-ring {
  from {
    scale: 0.72;
    opacity: 0.9;
  }
  to {
    scale: 1.12;
    opacity: 0;
  }
}

/* Listening: rings leave the ball, like sound arriving. */
.dh-orb[data-state="listening"] {
  --turn: 8s;
}
.dh-orb[data-state="listening"]::after {
  animation: dh-orb-ring 1.6s cubic-bezier(0.23, 1, 0.32, 1) infinite;
}
.dh-orb[data-state="listening"] .dh-orb-ball {
  animation: dh-orb-breathe 1.6s ease-in-out infinite;
}

/* Thinking: the light inside spins fast and the glow tightens. */
.dh-orb[data-state="thinking"] {
  --turn: 2.4s;
}
.dh-orb[data-state="thinking"]::before {
  animation-duration: 1.2s;
}

@media (prefers-reduced-motion: reduce) {
  .dh-orb::before,
  .dh-orb::after,
  .dh-orb-ball,
  .dh-orb-ball i {
    animation: none !important;
  }
}`,
    js: `document.querySelectorAll(".dh-orb").forEach((orb) => {
  const states = ["idle", "listening", "thinking"];
  orb.addEventListener("click", () => {
    const next = states[(states.indexOf(orb.dataset.state) + 1) % states.length];
    orb.dataset.state = next;
    orb.setAttribute("aria-label", "Assistant, " + next + ". Press to change state");
  });
});`,
    react: `import "./ai-orb.css";

/* state is "idle", "listening" or "thinking". The colour follows --dh-accent,
   and the size follows the font-size of whatever the orb sits in.

   <AiOrb state="thinking" /> */
export function AiOrb({ state = "idle", label = "Assistant", ...props }) {
  return (
    <button className="dh-orb" type="button" data-state={state} aria-label={label + ", " + state} {...props}>
      <span className="dh-orb-ball">
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}`,
  },
  {
    slug: 'logo-sheet',
    name: 'Logo sheet',
    group: 'Blocks',
    kind: 'block',
    fit: 720,
    description: 'A dark presentation sheet for an app icon: a glowing tile on a dotted grid with construction lines and measurements. Drop your own logo into the middle.',
    hasAccent: true,
    html: `<section class="dh-logosheet">
  <p class="dh-logosheet-title">Logo design</p>
  <div class="dh-logosheet-stage">
    <i class="dh-logosheet-guides" aria-hidden="true"></i>
    <span class="dh-logosheet-rule" data-rule="unit">1X</span>
    <span class="dh-logosheet-rule" data-rule="height">h = 256px</span>
    <span class="dh-logosheet-rule" data-rule="width">w = 256px</span>
    <span class="dh-logosheet-rule" data-rule="side">1X</span>
    <label class="dh-logosheet-tile">
      <input type="file" accept="image/*" />
      <img src="/blocks/logosheet-mark.svg" alt="Your logo" />
      <span>Drop a logo, or click to choose one</span>
    </label>
  </div>
  <div class="dh-logosheet-tools">
    <button type="button" data-logosheet-pick>Upload logo</button>
    <button type="button" data-logosheet-white aria-pressed="false">Make it white</button>
  </div>
  <footer>
    <span>Designed by Northfield</span>
    <span>Halden Tech. All rights reserved</span>
  </footer>
</section>`,
    css: `.dh-logosheet {
  --dh-logosheet-glow: var(--dh-accent, #2563ff);
  --dh-logosheet-size: 256px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  overflow: hidden;
  min-height: 780px;
  padding: 56px 40px 44px;
  background:
    radial-gradient(60% 45% at 50% 62%, color-mix(in srgb, var(--dh-logosheet-glow) 34%, transparent) 0%, transparent 100%),
    radial-gradient(circle, rgb(255 255 255 / 0.16) 1px, transparent 1.5px) 50% 50% / 44px 44px,
    #050608;
  color: #fff;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
}
.dh-logosheet-title {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
}
.dh-logosheet-stage {
  position: relative;
  width: var(--dh-logosheet-size);
  height: var(--dh-logosheet-size);
  margin: 72px 0 88px;
}
/* Construction lines: the tile's four edges carried across the whole sheet, and
   its thirds marked inside. */
.dh-logosheet-guides,
.dh-logosheet-guides::before,
.dh-logosheet-guides::after {
  position: absolute;
  pointer-events: none;
}
.dh-logosheet-guides {
  inset: 0 -1200px;
  border-block: 1px solid rgb(255 255 255 / 0.2);
}
.dh-logosheet-guides::before {
  content: "";
  inset: -1200px 1200px;
  border-inline: 1px solid rgb(255 255 255 / 0.2);
}
.dh-logosheet-guides::after {
  content: "";
  inset: -1200px calc(1200px + 36%);
  border-inline: 1px solid rgb(255 255 255 / 0.1);
}
.dh-logosheet-tile {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 26%;
  background:
    radial-gradient(120% 70% at 50% 112%, #fff 0%, var(--dh-logosheet-glow) 22%, color-mix(in srgb, var(--dh-logosheet-glow) 45%, #000) 52%, transparent 100%),
    #04060c;
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / 0.16),
    inset 0 1px 0 0 rgb(255 255 255 / 0.55),
    inset 1px 0 0 0 rgb(255 255 255 / 0.2),
    inset -1px 0 0 0 rgb(255 255 255 / 0.2),
    0 0 0 1px rgb(0 0 0 / 0.6),
    0 24px 60px -12px color-mix(in srgb, var(--dh-logosheet-glow) 80%, transparent);
  cursor: pointer;
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-logosheet-tile:active {
  transform: scale(0.98);
}
.dh-logosheet-tile::before {
  content: "";
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.08);
}
.dh-logosheet-tile input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}
.dh-logosheet-tile img {
  position: relative;
  width: 48%;
  height: 48%;
  object-fit: contain;
  filter: drop-shadow(0 2px 6px rgb(0 0 0 / 0.35));
}
.dh-logosheet[data-white] .dh-logosheet-tile img {
  filter: brightness(0) invert(1) drop-shadow(0 2px 6px rgb(0 0 0 / 0.35));
}
.dh-logosheet-tile span {
  position: absolute;
  inset: auto 12% 9%;
  font-size: 11px;
  line-height: 14px;
  text-align: center;
  text-wrap: balance;
  opacity: 0;
  filter: blur(4px);
  transition:
    opacity 150ms cubic-bezier(0.23, 1, 0.32, 1),
    filter 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-logosheet-tile[data-over] span,
.dh-logosheet-tile:focus-within span {
  opacity: 0.9;
  filter: none;
}
@media (hover: hover) {
  .dh-logosheet-tile:hover span {
    opacity: 0.9;
    filter: none;
  }
}
.dh-logosheet-tile[data-over] {
  transform: scale(1.03);
}
.dh-logosheet-tile:focus-within {
  outline: 2px solid #fff;
  outline-offset: 4px;
}
/* A measurement: a line with a dot at each end and its figure in the middle. */
.dh-logosheet-rule {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
}
.dh-logosheet-rule::before,
.dh-logosheet-rule::after {
  content: "";
  flex: 1;
  height: 7px;
  background:
    radial-gradient(circle 3px at 3px 50%, #fff 96%, transparent 100%),
    linear-gradient(rgb(255 255 255 / 0.7), rgb(255 255 255 / 0.7)) center / 100% 1px no-repeat;
}
.dh-logosheet-rule::after {
  transform: scaleX(-1);
}
.dh-logosheet-rule[data-rule="width"] {
  top: calc(100% + 64px);
  left: 0;
  width: 100%;
}
.dh-logosheet-rule[data-rule="height"] {
  top: 50%;
  left: -108px;
  width: var(--dh-logosheet-size);
  transform: translate(-50%, -50%) rotate(-90deg);
}
.dh-logosheet-rule[data-rule="unit"] {
  top: -108px;
  left: 8%;
  width: 28%;
}
.dh-logosheet-rule[data-rule="side"] {
  top: 78%;
  left: calc(100% + 104px);
  width: 28%;
  transform: translate(-50%, -50%) rotate(-90deg);
}
.dh-logosheet-tools {
  position: relative;
  display: flex;
  gap: 8px;
}
.dh-logosheet-tools button {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 13px;
  border: 0;
  border-radius: 7px;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(23 23 23 / 0.08),
    0 1px 2px 0 rgb(0 0 0 / 0.4);
  color: #171717;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-logosheet-tools button:first-child {
  --dh-logosheet-deep: color-mix(in srgb, var(--dh-logosheet-glow) 78%, #000);
  background: linear-gradient(180deg, color-mix(in srgb, var(--dh-logosheet-glow) 84%, #fff) 0%, var(--dh-logosheet-glow) 100%);
  box-shadow:
    inset 0 1px 0 0 rgb(255 255 255 / 0.3),
    0 0 0 1px var(--dh-logosheet-deep),
    0 1px 2px 0 color-mix(in srgb, var(--dh-logosheet-deep) 45%, transparent),
    0 4px 8px -3px color-mix(in srgb, var(--dh-logosheet-deep) 40%, transparent);
  color: #fff;
}
.dh-logosheet-tools button[aria-pressed="true"] {
  background: #e9e9e9;
  box-shadow:
    inset 0 1px 2px 0 rgb(0 0 0 / 0.25),
    0 0 0 1px rgb(23 23 23 / 0.08);
}
.dh-logosheet-tools button:active {
  transform: scale(0.97);
}
.dh-logosheet-tools button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
.dh-logosheet footer {
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  color: rgb(255 255 255 / 0.9);
}
@media (max-width: 640px) {
  .dh-logosheet { --dh-logosheet-size: 180px; min-height: 620px; padding: 40px 20px 32px; }
  .dh-logosheet-rule[data-rule="height"] { left: -56px; }
  .dh-logosheet-rule[data-rule="side"] { left: calc(100% + 52px); }
  .dh-logosheet-rule[data-rule="width"] { top: calc(100% + 56px); }
  .dh-logosheet-rule[data-rule="unit"] { top: -64px; }
  .dh-logosheet footer { flex-direction: column; align-items: center; gap: 4px; font-size: 13px; }
  .dh-logosheet-tools button { height: 44px; padding: 0 16px; font-size: 15px; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-logosheet-tile,
  .dh-logosheet-tile span,
  .dh-logosheet-tools button { transition: none; }
}`,
    js: `document.querySelectorAll(".dh-logosheet").forEach((sheet) => {
  if (sheet.dataset.wired) return;
  sheet.dataset.wired = "true";
  const tile = sheet.querySelector(".dh-logosheet-tile");
  const input = tile.querySelector("input");
  const logo = tile.querySelector("img");
  const white = sheet.querySelector("[data-logosheet-white]");
  let address = "";

  const use = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    if (address) URL.revokeObjectURL(address);
    address = URL.createObjectURL(file);
    logo.src = address;
    logo.alt = file.name.replace(/\\.[^.]+$/, "");
  };

  input.addEventListener("change", () => use(input.files[0]));
  sheet.querySelector("[data-logosheet-pick]").addEventListener("click", () => input.click());
  white.addEventListener("click", () => {
    const on = sheet.toggleAttribute("data-white");
    white.setAttribute("aria-pressed", String(on));
  });

  ["dragenter", "dragover"].forEach((name) =>
    tile.addEventListener(name, (event) => {
      event.preventDefault();
      tile.setAttribute("data-over", "");
    }),
  );
  ["dragleave", "drop"].forEach((name) =>
    tile.addEventListener(name, (event) => {
      event.preventDefault();
      tile.removeAttribute("data-over");
    }),
  );
  tile.addEventListener("drop", (event) => use(event.dataTransfer.files[0]));
});`,
    react: `import { useEffect, useRef, useState } from "react";
import "./logo-sheet.css";

export function LogoSheet({ logo = "/blocks/logosheet-mark.svg", size = 256, title = "Logo design", credit, rights, onLogo }) {
  const input = useRef(null);
  const [shown, setShown] = useState(logo);
  const [white, setWhite] = useState(false);
  const [over, setOver] = useState(false);

  useEffect(() => () => shown.startsWith("blob:") && URL.revokeObjectURL(shown), [shown]);

  function use(file) {
    if (!file || !file.type.startsWith("image/")) return;
    setShown(URL.createObjectURL(file));
    onLogo?.(file);
  }

  return (
    <section className="dh-logosheet" data-white={white ? "" : undefined} style={{ "--dh-logosheet-size": size + "px" }}>
      <p className="dh-logosheet-title">{title}</p>
      <div className="dh-logosheet-stage">
        <i className="dh-logosheet-guides" aria-hidden="true" />
        <span className="dh-logosheet-rule" data-rule="unit">1X</span>
        <span className="dh-logosheet-rule" data-rule="height">h = {size}px</span>
        <span className="dh-logosheet-rule" data-rule="width">w = {size}px</span>
        <span className="dh-logosheet-rule" data-rule="side">1X</span>
        <label
          className="dh-logosheet-tile"
          data-over={over ? "" : undefined}
          onDragOver={(event) => {
            event.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setOver(false);
            use(event.dataTransfer.files[0]);
          }}
        >
          <input type="file" accept="image/*" ref={input} onChange={(event) => use(event.target.files[0])} />
          <img src={shown} alt="Your logo" />
          <span>Drop a logo, or click to choose one</span>
        </label>
      </div>
      <div className="dh-logosheet-tools">
        <button type="button" onClick={() => input.current.click()}>
          Upload logo
        </button>
        <button type="button" aria-pressed={white} onClick={() => setWhite(!white)}>
          Make it white
        </button>
      </div>
      <footer>
        <span>{credit}</span>
        <span>{rights}</span>
      </footer>
    </section>
  );
}`,
  },
  {
    slug: 'code-diff',
    name: 'Code diff',
    group: 'Blocks',
    kind: 'block',
    fit: 640,
    description: 'A code change you can watch happen, on a sheet set into a soft frame. Switch between before, the diff and after: removed lines fold away, new ones open up, the changed words light up and the line numbers roll to their new places.',
    hasAccent: true,
    html: `<div class="dh-diff-stage">
  <figure class="dh-diff" data-view="before">
    <figcaption>
      <span class="dh-diff-file"><svg class="dh-diff-logo" viewBox="0 0 192 192" aria-hidden="true"><rect width="192" height="192" rx="50" /><g transform="translate(38 30) scale(1.2)" fill="#fff"><path fill-rule="evenodd" d="M30 36h36a14 14 0 0 1 14 14v24a14 14 0 0 1-14 14H30a14 14 0 0 1-14-14V50a14 14 0 0 1 14-14zM40 52a6 6 0 0 0-6 6v10a6 6 0 0 0 6 6h16a6 6 0 0 0 6-6V58a6 6 0 0 0-6-6z" /><path d="M62 24L73 9Q80 1 80 14V74A14 14 0 0 1 66 88H62Z" /></g></svg><span>src/cart/</span>total.ts</span>
      <span class="dh-diff-count"><b>+4</b><s>−3</s><span><i style="--dh-diff-turn:0"></i><i style="--dh-diff-turn:1"></i><i style="--dh-diff-turn:2"></i><i data-del style="--dh-diff-turn:3"></i><i data-del style="--dh-diff-turn:4"></i></span></span>
      <span class="dh-diff-views" role="radiogroup" aria-label="Show">
        <button type="button" role="radio" aria-checked="true" data-show="before">Before</button>
        <button type="button" role="radio" aria-checked="false" data-show="diff">Diff</button>
        <button type="button" role="radio" aria-checked="false" data-show="after">After</button>
      </span>
    </figcaption>
    <ol>
      <li data-line="same"><div><i data-before="1" data-after="1"></i><code><span data-is="word">import</span> { rates } <span data-is="word">from</span> <span data-is="text">&quot;./rates&quot;</span>;</code></div></li>
      <li data-line="same"><div><i data-before="2" data-after="2"></i><code> </code></div></li>
      <li data-line="del" data-edge="top" style="--dh-diff-turn:0"><div><i data-before="3"></i><code><span data-is="word">export</span> <span data-is="word">function</span> total(items: Item[]<mark>) {</mark></code></div></li>
      <li data-line="add" data-edge="bottom" style="--dh-diff-turn:1"><div><i data-after="3"></i><code><span data-is="word">export</span> <span data-is="word">function</span> total(items: Item[]<mark>, region = <span data-is="text">&quot;GB&quot;</span>) {</mark></code></div></li>
      <li data-line="same"><div><i data-before="4" data-after="4"></i><code>  <span data-is="word">let</span> sum = <span data-is="number">0</span>;</code></div></li>
      <li data-line="same"><div><i data-before="5" data-after="5"></i><code>  <span data-is="word">for</span> (<span data-is="word">const</span> item <span data-is="word">of</span> items) {</code></div></li>
      <li data-line="del" data-edge="top" style="--dh-diff-turn:2"><div><i data-before="6"></i><code>    sum += <mark>item.price;</mark></code></div></li>
      <li data-line="add" data-edge="bottom" style="--dh-diff-turn:3"><div><i data-after="6"></i><code>    sum += <mark>item.price * item.count;</mark></code></div></li>
      <li data-line="same"><div><i data-before="7" data-after="7"></i><code>  }</code></div></li>
      <li data-line="del" data-edge="top" style="--dh-diff-turn:4"><div><i data-before="8"></i><code>  <span data-is="word">return</span> sum;</code></div></li>
      <li data-line="add" style="--dh-diff-turn:5"><div><i data-after="8"></i><code>  <span data-is="word">const</span> tax = rates[region] ?? <span data-is="number">0</span>;</code></div></li>
      <li data-line="add" data-edge="bottom" style="--dh-diff-turn:6"><div><i data-after="9"></i><code>  <span data-is="word">return</span> sum * (<span data-is="number">1</span> + tax);</code></div></li>
      <li data-line="same"><div><i data-before="9" data-after="10"></i><code>}</code></div></li>
    </ol>
    <footer>
      <span class="dh-diff-note">Charge tax by region<code>a1f93c2</code></span>
      <button type="button" class="dh-diff-replay" data-replay><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.750 8a5.250 5.250 0 1 0 1.700-3.870"/><path d="M2.500 2.250v2.500H5"/></svg>Replay</button>
    </footer>
  </figure>
</div>`,
    css: `/* A code change you can watch happen. The card is in one of three views, set by its
   data-view: "before", "diff" or "after". Every line stays in the page the whole time;
   a line that does not belong to the current view is folded to no height. */
.dh-diff {
  --dh-diff-add: #1fa35c;
  --dh-diff-del: #e5484d;
  --dh-diff-ease: cubic-bezier(0.23, 1, 0.32, 1);
  width: min(100%, 38em);
  margin: 0;
  padding: 0.3em;
  border-radius: 1em;
  background: color-mix(in srgb, var(--dh-fg, #171717) 5%, var(--dh-raised, #fff));
  box-shadow: 0 0 0 0.5px color-mix(in srgb, var(--dh-fg, #171717) 14%, transparent);
  color: var(--dh-fg, #171717);
  font-size: 0.8125em;
  text-align: left;
}

/* The bar: the file, how much changed, and the three views. */
.dh-diff figcaption,
.dh-diff footer {
  display: flex;
  align-items: center;
  gap: 0.75em;
  padding: 0.3em 0.3em 0.6em 0.55em;
}
.dh-diff-file {
  display: inline-flex;
  align-items: center;
  font-weight: 500;
  white-space: nowrap;
}
.dh-diff-file span {
  color: var(--dh-faint, #8a8a8a);
}
/* Your logo: a flat tile in your colour. Swap the drawing inside for your own mark. */
.dh-diff-logo {
  width: 1.85em;
  height: 1.85em;
  margin-right: 0.75em;
  fill: var(--dh-accent, #2563ff);
}

/* How much changed: the two counts and five squares shared out between them. */
.dh-diff-count {
  display: inline-flex;
  flex: 1;
  align-items: center;
  gap: 0.4em;
  font-size: 0.88em;
  font-variant-numeric: tabular-nums;
}
.dh-diff-count b,
.dh-diff-count s {
  color: var(--dh-diff-add);
  font-weight: 500;
  text-decoration: none;
  opacity: 0;
  filter: blur(3px);
  transform: translateY(0.3em);
  transition:
    opacity 320ms var(--dh-diff-ease),
    filter 320ms var(--dh-diff-ease),
    transform 320ms var(--dh-diff-ease);
}
.dh-diff-count s {
  color: var(--dh-diff-del);
  transition-delay: 60ms;
}
.dh-diff-count span {
  display: inline-flex;
  gap: 2px;
  margin-left: 0.25em;
}
.dh-diff-count i {
  width: 0.55em;
  height: 0.55em;
  border-radius: 0.15em;
  background: var(--dh-diff-add);
  opacity: 0;
  transform: scale(0.4);
  transition:
    opacity 300ms var(--dh-diff-ease),
    transform 420ms cubic-bezier(0.3, 1.4, 0.4, 1);
  transition-delay: calc(120ms + var(--dh-diff-turn) * 45ms);
}
.dh-diff-count i[data-del] {
  background: var(--dh-diff-del);
}
.dh-diff:not([data-view="before"]) .dh-diff-count :is(b, s, i) {
  opacity: 1;
  filter: none;
  transform: none;
}

/* The views: a track with a raised pill that slides under the chosen one. */
.dh-diff-views {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 0.2em;
  border-radius: 0.7em;
  background: color-mix(in srgb, var(--dh-fg, #171717) 6%, transparent);
}
.dh-diff-views::before {
  content: "";
  position: absolute;
  top: 0.2em;
  bottom: 0.2em;
  left: 0.2em;
  width: calc((100% - 0.4em) / 3);
  border-radius: 0.5em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 0.5px color-mix(in srgb, var(--dh-fg, #171717) 14%, transparent),
    0 1px 2px rgb(0 0 0 / 0.12);
  transition: transform 420ms cubic-bezier(0.3, 1.18, 0.4, 1);
}
.dh-diff[data-view="diff"] .dh-diff-views::before {
  transform: translateX(100%);
}
.dh-diff[data-view="after"] .dh-diff-views::before {
  transform: translateX(200%);
}
.dh-diff-views button {
  position: relative;
  height: 1.85em;
  padding: 0 0.8em;
  border: 0;
  border-radius: 0.5em;
  background: none;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  font-size: 0.92em;
  font-weight: 500;
  cursor: pointer;
  transition:
    color 200ms var(--dh-diff-ease),
    transform 150ms var(--dh-diff-ease);
}
.dh-diff-views button[aria-checked="true"] {
  color: var(--dh-fg, #171717);
}
.dh-diff-views button:active {
  transform: scale(0.96);
}
.dh-diff :is(button):focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}

/* The code, on a raised sheet inside the frame. Each line is a one-row grid, so its
   height can be animated down to nothing. */
.dh-diff ol {
  margin: 0;
  padding: 0.55em 0.4em;
  border-radius: 0.7em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 0.5px color-mix(in srgb, var(--dh-fg, #171717) 16%, transparent),
    0 1px 2px rgb(0 0 0 / 0.08),
    0 3px 4px -2px rgb(0 0 0 / 0.06);
  list-style: none;
  font: 0.92em / 1.8 "Geist Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
.dh-diff li {
  display: grid;
  grid-template-rows: 1fr;
  transition:
    grid-template-rows 460ms var(--dh-diff-ease),
    opacity 340ms var(--dh-diff-ease),
    filter 340ms var(--dh-diff-ease),
    background-color 340ms var(--dh-diff-ease);
  /* Changed lines take their turn, top to bottom. */
  transition-delay: calc(var(--dh-diff-turn, 0) * 40ms);
}
/* A run of changed lines reads as one rounded block. */
.dh-diff li[data-edge~="top"] {
  border-radius: 0.45em 0.45em 0 0;
}
.dh-diff li[data-edge~="bottom"] {
  border-radius: 0 0 0.45em 0.45em;
}
.dh-diff li[data-edge="top bottom"] {
  border-radius: 0.45em;
}
.dh-diff li > div {
  position: relative;
  display: flex;
  min-height: 0;
  overflow: hidden;
}
.dh-diff li code {
  flex: 1;
  padding-right: 0.8em;
  font: inherit;
  white-space: pre;
}

/* The gutter: a line's number, and a plus or minus while the diff is showing. A line
   that moved has two numbers, and the one for the current view rolls into place. */
.dh-diff li i {
  position: relative;
  flex: none;
  width: 4.3em;
  color: color-mix(in srgb, var(--dh-faint, #8a8a8a) 75%, transparent);
  font-style: normal;
  font-variant-numeric: tabular-nums;
  user-select: none;
}
.dh-diff li i::before,
.dh-diff li i::after {
  position: absolute;
  right: 2.3em;
  transition:
    opacity 320ms var(--dh-diff-ease),
    transform 320ms var(--dh-diff-ease),
    filter 320ms var(--dh-diff-ease);
}
.dh-diff li i::before {
  content: attr(data-before);
}
.dh-diff li i::after {
  content: attr(data-after);
}
.dh-diff[data-view="before"] li[data-line="same"] i::after {
  opacity: 0;
  filter: blur(2px);
  transform: translateY(0.6em);
}
.dh-diff:not([data-view="before"]) li[data-line="same"] i::before {
  opacity: 0;
  filter: blur(2px);
  transform: translateY(-0.6em);
}
.dh-diff li:not([data-line="same"]) > div::before {
  content: "+";
  position: absolute;
  left: 2.75em;
  opacity: 0;
  transform: scale(0.5);
  transition:
    opacity 300ms var(--dh-diff-ease),
    transform 420ms cubic-bezier(0.3, 1.4, 0.4, 1);
  transition-delay: calc(var(--dh-diff-turn, 0) * 40ms + 80ms);
}
.dh-diff li[data-line="del"] > div::before {
  content: "−";
}

/* A line that is not part of this view: folded shut, faded and out of focus. */
.dh-diff[data-view="before"] li[data-line="add"],
.dh-diff[data-view="after"] li[data-line="del"] {
  grid-template-rows: 0fr;
  opacity: 0;
  filter: blur(4px);
}

/* The diff: removed lines in red, added lines in green, and the exact words that
   changed marked more strongly. */
.dh-diff[data-view="diff"] li[data-line="add"] {
  background: color-mix(in srgb, var(--dh-diff-add) 10%, transparent);
}
.dh-diff[data-view="diff"] li[data-line="del"] {
  background: color-mix(in srgb, var(--dh-diff-del) 8%, transparent);
}
.dh-diff[data-view="diff"] li[data-line="add"] :is(i, div)::before,
.dh-diff[data-view="diff"] li[data-line="add"] i::after {
  color: var(--dh-diff-add);
}
.dh-diff[data-view="diff"] li[data-line="del"] :is(i, div)::before {
  color: var(--dh-diff-del);
}
.dh-diff[data-view="diff"] li > div::before {
  opacity: 1;
  transform: none;
}
/* What was removed steps back a little, so the new code reads first. */
.dh-diff li[data-line="del"] code {
  transition: opacity 340ms var(--dh-diff-ease);
}
.dh-diff[data-view="diff"] li[data-line="del"] code {
  opacity: 0.62;
}
.dh-diff mark {
  margin: 0 -0.2em;
  padding: 0.12em 0.2em;
  border-radius: 0.35em;
  background: none;
  color: inherit;
  transition:
    background-color 360ms var(--dh-diff-ease),
    box-shadow 360ms var(--dh-diff-ease);
  transition-delay: calc(var(--dh-diff-turn, 0) * 40ms + 160ms);
}
.dh-diff[data-view="diff"] li[data-line="add"] mark {
  background: color-mix(in srgb, var(--dh-diff-add) 18%, transparent);
  box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dh-diff-add) 45%, transparent);
}
.dh-diff[data-view="diff"] li[data-line="del"] mark {
  background: color-mix(in srgb, var(--dh-diff-del) 16%, transparent);
  box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dh-diff-del) 40%, transparent);
}

/* Colour for the code itself, kept quiet so the red and green do the talking. */
.dh-diff [data-is="word"] {
  color: color-mix(in oklab, var(--dh-accent, #2563ff) 78%, var(--dh-fg, #171717));
}
.dh-diff :is([data-is="text"], [data-is="number"]) {
  color: var(--dh-muted, #5c5c5c);
}

/* Under the code: what the change was for, and a button to watch it again. */
.dh-diff footer {
  padding: 0.6em 0.3em 0.3em 0.6em;
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.92em;
}
.dh-diff-note {
  flex: 1;
}
.dh-diff footer code {
  margin-left: 0.9em;
  color: var(--dh-faint, #8a8a8a);
  font: 0.94em "Geist Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
.dh-diff-replay {
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  height: 2em;
  padding: 0 0.8em 0 0.65em;
  border: 0;
  border-radius: 99em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 0.5px color-mix(in srgb, var(--dh-fg, #171717) 16%, transparent),
    0 1px 2px rgb(0 0 0 / 0.12);
  color: var(--dh-fg, #171717);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: transform 150ms var(--dh-diff-ease);
}
.dh-diff-replay:active {
  transform: scale(0.96);
}
.dh-diff-replay svg {
  transition: transform 500ms var(--dh-diff-ease);
}
.dh-diff-replay:active svg {
  transform: rotate(-90deg);
}

@media (prefers-reduced-motion: reduce) {
  .dh-diff *,
  .dh-diff *::before,
  .dh-diff *::after {
    transition-duration: 150ms !important;
    transition-delay: 0s !important;
    transform: none !important;
    filter: none !important;
  }
  .dh-diff-views::before {
    transition: none !important;
  }
  .dh-diff[data-view="diff"] .dh-diff-views::before {
    left: calc(0.2em + (100% - 0.4em) / 3);
  }
  .dh-diff[data-view="after"] .dh-diff-views::before {
    left: calc(0.2em + (100% - 0.4em) * 2 / 3);
  }
}

/* The preview's layout. */
.dh-diff-stage {
  display: grid;
  place-items: center;
  min-height: 400px;
  padding: 16px 24px;
  background: var(--dh-bg, #f7f7f6);
  font-size: 15px;
}`,
    js: `document.querySelectorAll(".dh-diff").forEach((diff) => {
  const buttons = [...diff.querySelectorAll("[data-show]")];
  let waiting;

  const show = (view) => {
    diff.dataset.view = view;
    buttons.forEach((button) => button.setAttribute("aria-checked", String(button.dataset.show === view)));
  };

  diff.addEventListener("click", (event) => {
    const picked = event.target.closest("[data-show]");
    if (!picked) return;
    clearTimeout(waiting);
    show(picked.dataset.show);
  });

  /* Left and right arrows move between the views, as they do in a group of radio buttons. */
  diff.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    const from = buttons.indexOf(event.target);
    if (!step || from < 0) return;
    const next = buttons[(from + step + buttons.length) % buttons.length];
    clearTimeout(waiting);
    show(next.dataset.show);
    next.focus();
  });

  /* Replay goes back to the start, then opens the diff again. */
  diff.querySelector("[data-replay]")?.addEventListener("click", () => {
    clearTimeout(waiting);
    show("before");
    waiting = setTimeout(() => show("diff"), 750);
  });

  /* The first time it is seen, it opens the diff by itself. */
  new IntersectionObserver(([seen], watcher) => {
    if (!seen.isIntersecting) return;
    watcher.disconnect();
    waiting = setTimeout(() => diff.dataset.view === "before" && show("diff"), 900);
  }, { threshold: 0.6 }).observe(diff);
});`,
    react: `import { useEffect, useRef, useState } from "react";
import "./code-diff.css";

const views = ["before", "diff", "after"];
const words = /("[^"]*")|\\b(import|from|export|function|let|const|for|of|return)\\b|\\b(\\d+(?:\\.\\d+)?)\\b/g;

/* Colours the words of the language, text in quotes and numbers. */
function paint(text, key) {
  const parts = [];
  let at = 0;
  for (const found of text.matchAll(words)) {
    parts.push(text.slice(at, found.index));
    parts.push(
      <span key={key + found.index} data-is={found[1] ? "text" : found[2] ? "word" : "number"}>
        {found[0]}
      </span>,
    );
    at = found.index + found[0].length;
  }
  parts.push(text.slice(at));
  return parts;
}

/* lines is a list of { type, text, mark }. type is "same", "del" or "add"; mark is the
   part of a changed line that is different, and is optional. logo is your own
   mark, as an element; note and commit are the line under the code.

   <CodeDiff folder="src/cart/" file="total.ts" logo={<Logo className="dh-diff-logo" />} note="Charge tax by region" lines={[
     { type: "del", text: "return sum;" },
     { type: "add", text: "return sum * 1.2;", mark: "* 1.2;" },
   ]} /> */
export function CodeDiff({ file, folder, logo, lines, note, commit, opens = true }) {
  const [view, setView] = useState("before");
  const touched = useRef(false);
  const waiting = useRef();
  const card = useRef(null);
  const buttons = useRef([]);

  const pick = (next) => {
    touched.current = true;
    clearTimeout(waiting.current);
    setView(next);
  };

  /* Replay goes back to the start, then opens the diff again. */
  const replay = () => {
    pick("before");
    waiting.current = setTimeout(() => setView("diff"), 750);
  };

  /* The first time it is seen, it opens the diff by itself. */
  useEffect(() => {
    if (!opens) return;
    const watcher = new IntersectionObserver(([seen]) => {
      if (!seen.isIntersecting) return;
      watcher.disconnect();
      waiting.current = setTimeout(() => touched.current || setView("diff"), 900);
    }, { threshold: 0.6 });
    watcher.observe(card.current);
    return () => {
      watcher.disconnect();
      clearTimeout(waiting.current);
    };
  }, [opens]);

  const onKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    const from = buttons.current.indexOf(event.target);
    if (!step || from < 0) return;
    const next = (from + step + views.length) % views.length;
    pick(views[next]);
    buttons.current[next].focus();
  };

  const added = lines.filter((line) => line.type === "add").length;
  const removed = lines.filter((line) => line.type === "del").length;
  const share = Math.round((5 * added) / (added + removed || 1));
  const changed = (line) => line && line.type !== "same";
  let [before, after, turn] = [0, 0, 0];

  return (
    <figure className="dh-diff" data-view={view} ref={card}>
      <figcaption>
        <span className="dh-diff-file">
          {logo}
          {folder && <span>{folder}</span>}
          {file}
        </span>
        <span className="dh-diff-count">
          <b>+{added}</b>
          <s>−{removed}</s>
          <span>
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} data-del={i < share ? undefined : ""} style={{ "--dh-diff-turn": i }} />
            ))}
          </span>
        </span>
        <span className="dh-diff-views" role="radiogroup" aria-label="Show" onKeyDown={onKeyDown}>
          {views.map((name, i) => (
            <button
              key={name}
              type="button"
              role="radio"
              aria-checked={view === name}
              ref={(button) => (buttons.current[i] = button)}
              onClick={() => pick(name)}
            >
              {name[0].toUpperCase() + name.slice(1)}
            </button>
          ))}
        </span>
      </figcaption>
      <ol>
        {lines.map((line, i) => {
          const { type, text, mark } = line;
          if (type !== "add") before++;
          if (type !== "del") after++;
          const at = mark ? text.lastIndexOf(mark) : -1;
          const edge = changed(line) && [!changed(lines[i - 1]) && "top", !changed(lines[i + 1]) && "bottom"].filter(Boolean).join(" ");
          return (
            <li key={i} data-line={type} data-edge={edge || undefined} style={type === "same" ? undefined : { "--dh-diff-turn": turn++ }}>
              <div>
                <i data-before={type === "add" ? undefined : before} data-after={type === "del" ? undefined : after} />
                <code>
                  {at < 0 ? paint(text || " ", "a") : [paint(text.slice(0, at), "a"), <mark key="mark">{paint(mark, "m")}</mark>, paint(text.slice(at + mark.length), "z")]}
                </code>
              </div>
            </li>
          );
        })}
      </ol>
      <footer>
        <span className="dh-diff-note">
          {note}
          <code>{commit}</code>
        </span>
        <button type="button" className="dh-diff-replay" onClick={replay}>
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.750 8a5.250 5.250 0 1 0 1.700-3.870" />
            <path d="M2.500 2.250v2.500H5" />
          </svg>
          Replay
        </button>
      </footer>
    </figure>
  );
}`,
  },
  {
    slug: 'card-ring',
    name: 'Card ring',
    group: 'Blocks',
    kind: 'block',
    description: 'Cards set on a turning ring. The one in front faces you; its neighbours have gone round the back, mirrored, with their colour wrapping away toward the edges.',
    html: `<section class="dh-ring-frame">
  <div class="dh-ring" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Settings">
    <article class="dh-ring-card" data-tone="ocean" data-at="front" style="--dh-ring-value:25%">
      <div class="dh-ring-face">
        <h3>Voice warmth<br />for every reply</h3>
        <div class="dh-ring-figure">
          <strong>25<sup>%</sup></strong>
          <div class="dh-ring-meter"><i></i></div>
          <p><span>Formal</span><span>Friendly</span></p>
        </div>
        <footer>Tone settings</footer>
      </div>
    </article>
    <article class="dh-ring-card" data-tone="violet" data-at="right" style="--dh-ring-value:40%">
      <div class="dh-ring-face">
        <h3>Drafts kept<br />for each post</h3>
        <div class="dh-ring-figure">
          <strong>12</strong>
          <div class="dh-ring-meter"><i></i></div>
          <p><span>None</span><span>All</span></p>
        </div>
        <footer>Version history</footer>
      </div>
    </article>
    <article class="dh-ring-card" data-tone="moss" data-at="far-right" style="--dh-ring-value:80%">
      <div class="dh-ring-face">
        <h3>Seats in use<br />on this plan</h3>
        <div class="dh-ring-figure">
          <strong>8</strong>
          <div class="dh-ring-meter"><i></i></div>
          <p><span>0</span><span>10</span></p>
        </div>
        <footer>Team and billing</footer>
      </div>
    </article>
    <article class="dh-ring-card" data-tone="amber" data-at="far-left" style="--dh-ring-value:64%">
      <div class="dh-ring-face">
        <h3>Storage used<br />this month</h3>
        <div class="dh-ring-figure">
          <strong>64<sup>%</sup></strong>
          <div class="dh-ring-meter"><i></i></div>
          <p><span>Empty</span><span>Full</span></p>
        </div>
        <footer>Files and media</footer>
      </div>
    </article>
    <article class="dh-ring-card" data-tone="rose" data-at="left" style="--dh-ring-value:72%">
      <div class="dh-ring-face">
        <h3>Render hours<br />left this week</h3>
        <div class="dh-ring-figure">
          <strong>72</strong>
          <div class="dh-ring-meter"><i></i></div>
          <p><span>0</span><span>100</span></p>
        </div>
        <footer>Render engine 2.0</footer>
      </div>
    </article>
  </div>
  <div class="dh-ring-steps">
    <button type="button" aria-label="Previous card" data-ring-step="-1"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg></button>
    <button type="button" aria-label="Next card" data-ring-step="1"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 3.5 11 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg></button>
  </div>
</section>`,
    css: `.dh-ring-frame {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 36px;
  overflow: hidden;
  min-height: 680px;
  padding: 48px 20px 36px;
  background: #f1f1f2 url("/blocks/ring-pearl.jpg") center / 210% 210% no-repeat;
  font-family: inherit;
}
.dh-ring {
  position: relative;
  width: 320px;
  height: 420px;
  outline: none;
  /* No preserve-3d here: the cards never overlap in depth, and keeping every slice of the
     bent edges as its own plane in space is very slow to draw in Firefox. */
  perspective: 1600px;
  touch-action: pan-y;
}
.dh-ring-card {
  --dh-ring-a: #2f6bff;
  --dh-ring-b: #7fe3ff;
  --dh-ring-c: #06103a;
  --dh-ring-ink: #9fe6ff;
  position: absolute;
  inset: 0;
  cursor: pointer;
  transition:
    transform 800ms cubic-bezier(0.3, 1, 0.3, 1),
    opacity 400ms cubic-bezier(0.23, 1, 0.32, 1);
  -webkit-tap-highlight-color: transparent;
}
.dh-ring-face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 26px 26px 24px;
  border-radius: 14px;
  background:
    radial-gradient(70% 55% at 100% 100%, var(--dh-ring-b) 0%, transparent 100%),
    radial-gradient(80% 60% at 0% 100%, var(--dh-ring-a) 0%, transparent 100%),
    radial-gradient(90% 60% at 80% 45%, var(--dh-ring-a) 0%, transparent 100%),
    var(--dh-ring-c);
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / 0.14),
    inset 0 1px 0 0 rgb(255 255 255 / 0.3),
    0 1px 2px 0 rgb(10 14 40 / 0.3),
    0 14px 18px -12px rgb(10 14 40 / 0.5);
  color: #fff;
  font-size: 15px;
  line-height: 20px;
}
.dh-ring-card[data-tone="violet"] {
  --dh-ring-a: #a24dff;
  --dh-ring-b: #f0b6ff;
  --dh-ring-c: #2a0a5e;
  --dh-ring-ink: #f3d2ff;
}
.dh-ring-card[data-tone="moss"] {
  --dh-ring-a: #17b877;
  --dh-ring-b: #d7ff8a;
  --dh-ring-c: #03301f;
  --dh-ring-ink: #d2ffc4;
}
.dh-ring-card[data-tone="amber"] {
  --dh-ring-a: #ff8a1f;
  --dh-ring-b: #ffe27a;
  --dh-ring-c: #4a1503;
  --dh-ring-ink: #ffe9b8;
}
.dh-ring-card[data-tone="rose"] {
  --dh-ring-a: #ff3b6b;
  --dh-ring-b: #ff9a5a;
  --dh-ring-c: #4a0624;
  --dh-ring-ink: #ffd3d8;
}
/* Where a card sits on the ring. The side cards have gone round the back, so
   they are seen from behind and read mirrored. */
.dh-ring-card[data-at="front"] {
  z-index: 1;
  cursor: default;
}
.dh-ring-card[data-at="left"] {
  transform: translateX(-104%) rotateY(-180deg) scale(0.8);
}
.dh-ring-card[data-at="right"] {
  transform: translateX(104%) rotateY(180deg) scale(0.8);
}
.dh-ring-card[data-at="far-left"] {
  transform: translateX(-190%) rotateY(-180deg) scale(0.8);
  opacity: 0;
  pointer-events: none;
}
.dh-ring-card[data-at="far-right"] {
  transform: translateX(190%) rotateY(180deg) scale(0.8);
  opacity: 0;
  pointer-events: none;
}
/* The bend. The script cuts the outer part of a side card into thin strips, each
   a copy of the card stretched a little more than the last, taller and softer,
   so the card smears away toward the edge of the scene. The card itself is
   trimmed where the strips take over. */
.dh-ring-card[data-bend] > .dh-ring-face {
  box-shadow: none;
}
.dh-ring-card[data-bend="end"] > .dh-ring-face {
  clip-path: inset(0 calc(50% - 4px) 0 0);
}
.dh-ring-card[data-bend="start"] > .dh-ring-face {
  clip-path: inset(0 0 0 calc(50% - 4px));
}
.dh-ring-wing {
  position: absolute;
  pointer-events: none;
  animation: dh-ring-bend 500ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-ring-wing[data-side="start"] {
  left: auto !important;
  right: 50%;
  transform: scaleX(-1);
}
.dh-ring-wing > i,
.dh-ring-wing > div {
  position: absolute;
  inset: 0;
}
.dh-ring-wing > i {
  background: linear-gradient(180deg, #a8f1ff 0%, var(--dh-ring-b) 30%, var(--dh-ring-a) 70%, #a8f1ff 100%);
}
.dh-ring-wing > div {
  filter: blur(0.8px);
}
.dh-ring-wing .dh-ring-face {
  border-radius: 0;
  box-shadow: none;
  transform-origin: 0 50%;
}
@keyframes dh-ring-bend {
  from { opacity: 0; }
}
.dh-ring-card h3 {
  margin: 0;
  font-size: 17px;
  font-weight: inherit;
  line-height: 22px;
  letter-spacing: -0.01em;
}
.dh-ring-figure strong {
  display: flex;
  justify-content: center;
  color: var(--dh-ring-ink);
  font-size: 104px;
  font-weight: inherit;
  line-height: 104px;
  letter-spacing: -0.05em;
}
.dh-ring-figure sup {
  margin: 10px 0 0 4px;
  font-size: 34px;
  line-height: 34px;
  letter-spacing: 0;
}
.dh-ring-meter {
  position: relative;
  height: 2px;
  margin-top: 14px;
  border-radius: 2px;
  background: linear-gradient(90deg, rgb(255 255 255 / 0.25), var(--dh-ring-ink));
}
.dh-ring-meter i {
  position: absolute;
  left: var(--dh-ring-value, 50%);
  top: 50%;
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px;
  border-radius: 50%;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(10 14 40 / 0.12),
    0 1px 2px 0 rgb(10 14 40 / 0.4),
    0 0 12px 2px rgb(255 255 255 / 0.55);
}
.dh-ring-figure p {
  display: flex;
  justify-content: space-between;
  margin: 12px 0 0;
  color: rgb(255 255 255 / 0.8);
  font-size: 12px;
  line-height: 16px;
}
.dh-ring-card footer {
  font-size: 17px;
  line-height: 22px;
  letter-spacing: -0.01em;
}
.dh-ring:focus-visible .dh-ring-card[data-at="front"] > .dh-ring-face {
  outline: 2px solid #1c1c1c;
  outline-offset: 4px;
}
.dh-ring-steps {
  display: flex;
  gap: 8px;
}
.dh-ring-steps button {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(23 23 23 / 0.08),
    0 1px 2px 0 rgb(23 23 23 / 0.12);
  color: #1c1c1c;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-ring-steps button:active {
  transform: scale(0.92);
}
.dh-ring-steps button:focus-visible {
  outline: 2px solid #1c1c1c;
  outline-offset: 2px;
}
.dh-ring-steps svg {
  width: 16px;
  height: 16px;
}
@media (max-width: 640px) {
  .dh-ring-frame { min-height: 520px; }
  .dh-ring { width: 248px; height: 330px; perspective: 800px; }
  .dh-ring-face { padding: 20px; font-size: 14px; }
  .dh-ring-card h3,
  .dh-ring-card footer { font-size: 15px; line-height: 20px; }
  .dh-ring-figure strong { font-size: 76px; line-height: 76px; }
  .dh-ring-figure sup { font-size: 24px; line-height: 24px; }
}
@media (pointer: coarse) {
  .dh-ring-steps button { width: 44px; height: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-ring-card { transition: opacity 200ms linear; }
  .dh-ring-wing { animation: none; }
}`,
    js: `document.querySelectorAll(".dh-ring").forEach((ring) => {
  if (ring.dataset.wired) return;
  ring.dataset.wired = "true";
  const cards = [...ring.querySelectorAll(".dh-ring-card")];
  const places = { "0": "front", "1": "right", "-1": "left" };
  let front = Math.max(0, cards.findIndex((card) => card.dataset.at === "front"));

  const strips = 36;
  const kept = 0.5;
  const reach = 0.72;

  const bend = (card, side) => {
    if ((card.dataset.bend || "") === side) return;
    card.querySelectorAll(".dh-ring-wing").forEach((wing) => wing.remove());
    if (!side) return card.removeAttribute("data-bend");
    card.dataset.bend = side;
    const face = card.querySelector(".dh-ring-face");
    const wide = card.offsetWidth;
    const tall = card.offsetHeight;
    const start = Math.round(wide * kept);
    const taken = wide - start;
    const out = taken + Math.round(wide * reach);
    const power = out / taken;
    const most = 1.75;
    const source = (x) => start + taken * (1 - Math.pow(1 - x / out, power));
    const growth = (x) => 1 + (most - 1) * Math.pow(Math.max(0, (x - taken) / (out - taken)), 1.5);

    const wing = document.createElement("div");
    wing.className = "dh-ring-wing";
    wing.dataset.side = side;
    wing.setAttribute("aria-hidden", "true");
    wing.style.left = start + "px";
    wing.style.width = out + "px";
    wing.style.top = -(most - 1) * tall / 2 + "px";
    wing.style.height = tall * most + "px";
    const rim = document.createElement("i");
    const body = document.createElement("div");
    const edge = (inset) => {
      const top = [];
      const bottom = [];
      for (let step = 0; step <= 24; step++) {
        const x = step / 24 * out;
        const half = growth(x) / most * 50 - inset * Math.max(0, (x - taken) / (out - taken));
        top.push((x / out * 100).toFixed(2) + "% " + (50 - half).toFixed(2) + "%");
        bottom.unshift((x / out * 100).toFixed(2) + "% " + (50 + half).toFixed(2) + "%");
      }
      return "polygon(" + top.concat(bottom).join(", ") + ")";
    };
    rim.style.clipPath = edge(0);
    body.style.clipPath = edge(1.2);

    for (let index = 0; index < strips * 2 + 1; index++) {
      const under = index > strips;
      const place = under ? index - strips - 1 : index - 0.5;
      const left = Math.max(0, Math.round(place / strips * out));
      const right = Math.min(out, Math.round((place + 1) / strips * out));
      const begin = source(left);
      const stretch = (right - left) / (source(right) - begin);
      const grow = growth((left + right) / 2);
      const until = source(right) + 2 / stretch;
      const copy = face.cloneNode(true);
      copy.style.inset = "auto";
      copy.style.left = left + "px";
      copy.style.top = (most - 1) * tall / 2 + "px";
      copy.style.width = wide + "px";
      copy.style.height = tall + "px";
      copy.style.transform =
        "translateX(" + -begin * stretch + "px) scale(" + stretch + ", " + grow + ")" +
        (side === "start" ? " translateX(" + wide + "px) scaleX(-1)" : "");
      copy.style.clipPath =
        side === "start"
          ? "inset(0 " + begin + "px 0 " + Math.max(0, wide - until) + "px)"
          : "inset(0 " + Math.max(0, wide - until) + "px 0 " + begin + "px)";
      const past = (grow - 1) / (most - 1);
      if (past > 0.01) copy.style.filter = "blur(" + (past * 7).toFixed(1) + "px)";
      if (under) body.append(copy);
      else body.prepend(copy);
    }
    wing.append(rim, body);
    card.append(wing);
  };

  const show = () => {
    cards.forEach((card, index) => {
      let away = (index - front + cards.length) % cards.length;
      if (away > cards.length / 2) away -= cards.length;
      card.dataset.at = places[away] || (away > 0 ? "far-right" : "far-left");
      card.setAttribute("aria-hidden", String(away !== 0));
      bend(card, away === -1 ? "end" : away === 1 ? "start" : "");
    });
  };
  const turn = (by) => {
    front = (front + by + cards.length) % cards.length;
    show();
  };

  cards.forEach((card) =>
    card.addEventListener("click", () => {
      if (card.dataset.at === "left") turn(-1);
      if (card.dataset.at === "right") turn(1);
    }),
  );
  ring.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") turn(-1);
    if (event.key === "ArrowRight") turn(1);
  });

  let from = null;
  ring.addEventListener("pointerdown", (event) => (from = event.clientX));
  ring.addEventListener("pointerup", (event) => {
    if (from === null) return;
    const moved = event.clientX - from;
    from = null;
    if (Math.abs(moved) > 40) turn(moved < 0 ? 1 : -1);
  });
  ring.addEventListener("pointercancel", () => (from = null));

  const steps = ring.parentElement.querySelectorAll("[data-ring-step]");
  steps.forEach((step) => step.addEventListener("click", () => turn(Number(step.dataset.ringStep))));
  show();
  new ResizeObserver(() => {
    cards.forEach((card) => bend(card, ""));
    show();
  }).observe(ring);
});`,
    react: `import { useLayoutEffect, useRef, useState } from "react";
import "./card-ring.css";

const places = { 0: "front", 1: "right", [-1]: "left" };
const strips = 36;
const kept = 0.5;
const reach = 0.72;

const bend = (card, side) => {
  if ((card.dataset.bend || "") === side) return;
  card.querySelectorAll(".dh-ring-wing").forEach((wing) => wing.remove());
  if (!side) return card.removeAttribute("data-bend");
  card.dataset.bend = side;
  const face = card.querySelector(".dh-ring-face");
  const wide = card.offsetWidth;
  const tall = card.offsetHeight;
  const start = Math.round(wide * kept);
  const taken = wide - start;
  const out = taken + Math.round(wide * reach);
  const power = out / taken;
  const most = 1.75;
  const source = (x) => start + taken * (1 - Math.pow(1 - x / out, power));
  const growth = (x) => 1 + (most - 1) * Math.pow(Math.max(0, (x - taken) / (out - taken)), 1.5);

  const wing = document.createElement("div");
  wing.className = "dh-ring-wing";
  wing.dataset.side = side;
  wing.setAttribute("aria-hidden", "true");
  wing.style.left = start + "px";
  wing.style.width = out + "px";
  wing.style.top = -(most - 1) * tall / 2 + "px";
  wing.style.height = tall * most + "px";
  const rim = document.createElement("i");
  const body = document.createElement("div");
  const edge = (inset) => {
    const top = [];
    const bottom = [];
    for (let step = 0; step <= 24; step++) {
      const x = step / 24 * out;
      const half = growth(x) / most * 50 - inset * Math.max(0, (x - taken) / (out - taken));
      top.push((x / out * 100).toFixed(2) + "% " + (50 - half).toFixed(2) + "%");
      bottom.unshift((x / out * 100).toFixed(2) + "% " + (50 + half).toFixed(2) + "%");
    }
    return "polygon(" + top.concat(bottom).join(", ") + ")";
  };
  rim.style.clipPath = edge(0);
  body.style.clipPath = edge(1.2);

  for (let index = 0; index < strips * 2 + 1; index++) {
    const under = index > strips;
    const place = under ? index - strips - 1 : index - 0.5;
    const left = Math.max(0, Math.round(place / strips * out));
    const right = Math.min(out, Math.round((place + 1) / strips * out));
    const begin = source(left);
    const stretch = (right - left) / (source(right) - begin);
    const grow = growth((left + right) / 2);
    const until = source(right) + 2 / stretch;
    const copy = face.cloneNode(true);
    copy.style.inset = "auto";
    copy.style.left = left + "px";
    copy.style.top = (most - 1) * tall / 2 + "px";
    copy.style.width = wide + "px";
    copy.style.height = tall + "px";
    copy.style.transform =
      "translateX(" + -begin * stretch + "px) scale(" + stretch + ", " + grow + ")" +
      (side === "start" ? " translateX(" + wide + "px) scaleX(-1)" : "");
    copy.style.clipPath =
      side === "start"
        ? "inset(0 " + begin + "px 0 " + Math.max(0, wide - until) + "px)"
        : "inset(0 " + Math.max(0, wide - until) + "px 0 " + begin + "px)";
    const past = (grow - 1) / (most - 1);
    if (past > 0.01) copy.style.filter = "blur(" + (past * 7).toFixed(1) + "px)";
    if (under) body.append(copy);
    else body.prepend(copy);
  }
  wing.append(rim, body);
  card.append(wing);
};

export function CardRing({ cards, label = "Cards" }) {
  const [front, setFront] = useState(0);
  const from = useRef(null);
  const ring = useRef(null);
  const turn = (by) => setFront((now) => (now + by + cards.length) % cards.length);

  useLayoutEffect(() => {
    const fit = () =>
      ring.current.querySelectorAll(".dh-ring-card").forEach((card) => {
        bend(card, "");
        bend(card, card.dataset.at === "left" ? "end" : card.dataset.at === "right" ? "start" : "");
      });
    fit();
    const watcher = new ResizeObserver(fit);
    watcher.observe(ring.current);
    return () => watcher.disconnect();
  }, [front, cards]);

  return (
    <section className="dh-ring-frame">
      <div
        className="dh-ring"
        ref={ring}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") turn(-1);
          if (event.key === "ArrowRight") turn(1);
        }}
        onPointerDown={(event) => (from.current = event.clientX)}
        onPointerUp={(event) => {
          if (from.current === null) return;
          const moved = event.clientX - from.current;
          from.current = null;
          if (Math.abs(moved) > 40) turn(moved < 0 ? 1 : -1);
        }}
      >
        {cards.map((card, index) => {
          let away = (index - front + cards.length) % cards.length;
          if (away > cards.length / 2) away -= cards.length;
          const at = places[away] || (away > 0 ? "far-right" : "far-left");
          return (
            <article
              className="dh-ring-card"
              key={card.title}
              data-tone={card.tone}
              data-at={at}
              aria-hidden={away !== 0}
              style={{ "--dh-ring-value": card.at + "%" }}
              onClick={() => (at === "left" ? turn(-1) : at === "right" ? turn(1) : null)}
            >
              <div className="dh-ring-face">
                <h3>{card.title}</h3>
                <div className="dh-ring-figure">
                  <strong>
                    {card.value}
                    {card.unit && <sup>{card.unit}</sup>}
                  </strong>
                  <div className="dh-ring-meter">
                    <i />
                  </div>
                  <p>
                    <span>{card.low}</span>
                    <span>{card.high}</span>
                  </p>
                </div>
                <footer>{card.foot}</footer>
              </div>
            </article>
          );
        })}
      </div>
      <div className="dh-ring-steps">
        <button type="button" aria-label="Previous card" onClick={() => turn(-1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" aria-label="Next card" onClick={() => turn(1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6.5 3.5 11 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'dock',
    name: 'Dock',
    group: 'Controls',
    kind: 'block',
    fit: 720,
    description: 'A frosted glass dock of app icons, shown over a wash of blue light. Icons swell as the pointer passes, hop when opened and show their name above.',
    html: `<section class="dh-dock-frame">
  <nav class="dh-dock" aria-label="Apps">
    <a href="#">
      <img src="/blocks/dock-claude.png" alt="Claude" width="44" height="44" />
      <span aria-hidden="true">Claude</span>
    </a>
    <a href="#" data-running>
      <img src="/blocks/dock-figma.png" alt="Figma" width="44" height="44" />
      <span aria-hidden="true">Figma</span>
    </a>
    <a href="#" data-running>
      <img src="/blocks/dock-designs.svg" alt="designs.here" width="44" height="44" />
      <span aria-hidden="true">designs.here</span>
    </a>
    <a href="#" data-running>
      <img src="/blocks/dock-chrome.png" alt="Chrome" width="44" height="44" />
      <span aria-hidden="true">Chrome</span>
    </a>
    <a href="#">
      <img src="/blocks/dock-spotify.png" alt="Spotify" width="44" height="44" />
      <span aria-hidden="true">Spotify</span>
    </a>
  </nav>
</section>`,
    css: `.dh-dock-frame {
  display: grid;
  place-items: center;
  min-height: 360px;
  padding: 40px 20px;
  background: #0b2fb8 url("/blocks/dock-light.jpg") center / cover no-repeat;
}
.dh-dock {
  --dh-dock-size: 44px;
  display: flex;
  align-items: flex-end;
  height: calc(var(--dh-dock-size) + 16px);
  padding: 0 5px 8px;
  border-radius: 18px;
  background: linear-gradient(180deg, rgb(255 255 255 / 0.34) 0%, rgb(255 255 255 / 0.16) 100%);
  box-shadow:
    inset 0 1px 0 0 rgb(255 255 255 / 0.55),
    inset 0 0 0 1px rgb(255 255 255 / 0.22),
    inset 0 -1px 0 0 rgb(5 20 90 / 0.12),
    0 0 0 1px rgb(5 20 90 / 0.14),
    0 1px 2px 0 rgb(5 20 90 / 0.3),
    0 6px 10px -5px rgb(5 20 90 / 0.45);
  -webkit-backdrop-filter: blur(24px) saturate(160%);
  backdrop-filter: blur(24px) saturate(160%);
  font-family: inherit;
}
.dh-dock a {
  position: relative;
  flex: none;
  width: calc(var(--dh-dock-size) * var(--dh-dock-scale, 1));
  height: calc(var(--dh-dock-size) * var(--dh-dock-scale, 1));
  margin: 0 2.5px;
  border-radius: 24%;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    width 180ms cubic-bezier(0.23, 1, 0.32, 1),
    height 180ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-dock[data-near] a {
  transition-duration: 90ms;
}
.dh-dock img {
  display: block;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 0.5px rgb(5 20 90 / 0.5)) drop-shadow(0 1px 1px rgb(5 20 90 / 0.35)) drop-shadow(0 3px 3px rgb(5 20 90 / 0.18));
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-dock a:active img {
  transform: scale(0.92);
}
.dh-dock a:focus-visible {
  box-shadow: 0 0 0 2px #fff;
}
.dh-dock a[data-running]::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -6px;
  width: 3px;
  height: 3px;
  margin-left: -1.5px;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.9);
}
.dh-dock a[data-opening] img {
  animation: dh-dock-hop 520ms cubic-bezier(0.3, 0, 0.3, 1);
}
.dh-dock span {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 8px);
  padding: 2px 8px;
  border-radius: 7px;
  background: rgb(12 18 40 / 0.78);
  box-shadow:
    inset 0 1px 0 0 rgb(255 255 255 / 0.12),
    0 1px 2px 0 rgb(5 20 90 / 0.35);
  color: #fff;
  font-size: 11px;
  line-height: 16px;
  white-space: nowrap;
  opacity: 0;
  filter: blur(4px);
  transform: translate(-50%, 4px);
  pointer-events: none;
  transition:
    opacity 150ms cubic-bezier(0.23, 1, 0.32, 1),
    filter 150ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
.dh-dock a:focus-visible span {
  opacity: 1;
  filter: none;
  transform: translate(-50%, 0);
}
@media (hover: hover) {
  .dh-dock a:hover span {
    opacity: 1;
    filter: none;
    transform: translate(-50%, 0);
  }
}
@keyframes dh-dock-hop {
  0%, 100% { transform: translateY(0); }
  40% { transform: translateY(-22%); }
  70% { transform: translateY(0); }
  85% { transform: translateY(-6%); }
}
@media (max-width: 420px) {
  .dh-dock { --dh-dock-size: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-dock a,
  .dh-dock img,
  .dh-dock span { transition: none; }
  .dh-dock a[data-opening] img { animation: none; }
}`,
    js: `document.querySelectorAll(".dh-dock").forEach((dock) => {
  if (dock.dataset.wired) return;
  dock.dataset.wired = "true";
  const apps = [...dock.querySelectorAll("a")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reach = 100;
  const growth = 0.4;
  let centres = [];
  let width = 0;

  const measure = () => {
    centres = apps.map((app) => app.offsetLeft + app.offsetWidth / 2);
    width = dock.offsetWidth;
  };
  const rest = () => {
    dock.removeAttribute("data-near");
    apps.forEach((app) => app.style.removeProperty("--dh-dock-scale"));
  };
  const swell = (x) => {
    apps.forEach((app, index) => {
      const away = Math.min(Math.abs(x - centres[index]) / reach, 1);
      const scale = 1 + growth * (Math.cos(away * Math.PI) + 1) / 2;
      app.style.setProperty("--dh-dock-scale", scale.toFixed(3));
    });
  };

  if (!calm) {
    dock.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      if (!dock.hasAttribute("data-near")) measure();
      const box = dock.getBoundingClientRect();
      dock.setAttribute("data-near", "");
      swell((event.clientX - box.left) / box.width * width);
    });
    dock.addEventListener("pointerleave", rest);
  }

  apps.forEach((app) =>
    app.addEventListener("click", (event) => {
      if (app.getAttribute("href") === "#") event.preventDefault();
      app.setAttribute("data-running", "");
      app.removeAttribute("data-opening");
      void app.offsetWidth;
      app.setAttribute("data-opening", "");
    }),
  );
  dock.addEventListener("animationend", (event) => event.target.parentElement.removeAttribute("data-opening"));
});`,
    react: `import { useRef, useState } from "react";
import "./dock.css";

const reach = 100;
const growth = 0.4;

export function Dock({ apps, label = "Apps", onOpen }) {
  const dock = useRef(null);
  const centres = useRef([]);
  const width = useRef(0);
  const [scales, setScales] = useState(null);
  const [opening, setOpening] = useState(null);

  function measure() {
    centres.current = [...dock.current.children].map((app) => app.offsetLeft + app.offsetWidth / 2);
    width.current = dock.current.offsetWidth;
  }

  function move(event) {
    if (event.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!scales) measure();
    const box = dock.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * width.current;
    setScales(
      centres.current.map((centre) => {
        const away = Math.min(Math.abs(x - centre) / reach, 1);
        return 1 + growth * (Math.cos(away * Math.PI) + 1) / 2;
      }),
    );
  }

  return (
    <nav
      className="dh-dock"
      aria-label={label}
      ref={dock}
      data-near={scales ? "" : undefined}
      onPointerMove={move}
      onPointerLeave={() => setScales(null)}
    >
      {apps.map((app, index) => (
        <a
          key={app.name}
          href={app.href ?? "#"}
          data-running={app.running ? "" : undefined}
          data-opening={opening === app.name ? "" : undefined}
          style={scales ? { "--dh-dock-scale": scales[index].toFixed(3) } : undefined}
          onClick={(event) => {
            if (!app.href) event.preventDefault();
            setOpening(app.name);
            onOpen?.(app);
          }}
          onAnimationEnd={() => setOpening(null)}
        >
          <img src={app.icon} alt={app.name} width="44" height="44" />
          <span aria-hidden="true">{app.name}</span>
        </a>
      ))}
    </nav>
  );
}`,
  },
  {
    slug: 'app-hub',
    name: 'App hub',
    group: 'Blocks',
    kind: 'block',
    description: 'Your product in the middle, lit from behind, wired to six apps on dark tiles around it. The wires draw themselves in and a light keeps running down each one.',
    credit: { label: 'Marks from Simple Icons', href: 'https://simpleicons.org' },
    hasAccent: true,
    html: `<section class="dh-hub">
  <div class="dh-hub-map">
    <svg class="dh-hub-wires" aria-hidden="true"></svg>
    <div class="dh-hub-core">
      <span class="dh-hub-logo"><img src="/blocks/dock-designs.svg" alt="" width="120" height="120" /></span>
      <strong>designs.here</strong>
    </div>
    <ul class="dh-hub-apps">
      <li><span class="dh-hub-tile" role="img" aria-label="Claude"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg></span><p>Ask an agent</p></li>
      <li><span class="dh-hub-tile" role="img" aria-label="Figma"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg></span><p>Open in Figma</p></li>
      <li><span class="dh-hub-tile" role="img" aria-label="Zed"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.25 1.5a.75.75 0 0 0-.75.75v16.5H0V2.25A2.25 2.25 0 0 1 2.25 0h20.095c1.002 0 1.504 1.212.795 1.92L10.764 14.298h3.486V12.75h1.5v1.922a1.125 1.125 0 0 1-1.125 1.125H9.264l-2.578 2.578h11.689V9h1.5v9.375a1.5 1.5 0 0 1-1.5 1.5H5.185L2.562 22.5H21.75a.75.75 0 0 0 .75-.75V5.25H24v16.5A2.25 2.25 0 0 1 21.75 24H1.655C.653 24 .151 22.788.86 22.08L13.19 9.75H9.75v1.5h-1.5V9.375A1.125 1.125 0 0 1 9.375 8.25h5.314l2.625-2.625H5.625V15h-1.5V5.625a1.5 1.5 0 0 1 1.5-1.5h13.19L21.438 1.5z"/></svg></span><p>Paste into code</p></li>
      <li><span class="dh-hub-tile" role="img" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></span><p>Push to a repo</p></li>
      <li><span class="dh-hub-tile" role="img" aria-label="Chrome"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z"/></svg></span><p>Preview it live</p></li>
      <li><span class="dh-hub-tile" role="img" aria-label="Discord"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg></span><p>Share with the team</p></li>
    </ul>
  </div>
</section>`,
    css: `.dh-hub {
  --dh-hub-glow: var(--dh-accent, #2563ff);
  --dh-hub-ease: cubic-bezier(0.23, 1, 0.32, 1);
  container-type: inline-size;
  background: linear-gradient(rgb(5 5 8 / 0.9), rgb(5 5 8 / 0.9)), #050508 url("/blocks/hub-night.jpg") top center / cover no-repeat;
  color: #fff;
  font-family: inherit;
  line-height: 1.3;
  letter-spacing: -0.01em;
}
.dh-hub :where(ul, p) {
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Everything is sized from one tile, and the tile from the block's width, so the whole
   map scales as one piece. Tiles sit one tile apart, across and down. */
.dh-hub-map {
  --dh-hub-size: clamp(56px, 14.3cqw, 172px);
  position: relative;
  display: grid;
  justify-items: center;
  gap: var(--dh-hub-size);
  width: calc(var(--dh-hub-size) * 5);
  margin: 0 auto;
  padding: calc(var(--dh-hub-size) * 0.72) 0 calc(var(--dh-hub-size) * 0.84);
  font-size: calc(var(--dh-hub-size) * 0.128);
  font-weight: 500;
}
.dh-hub-wires {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
/* A wire draws itself in, then a short light keeps travelling along it. */
.dh-hub-wire {
  fill: none;
  stroke: color-mix(in srgb, var(--dh-hub-glow) 22%, #26283a);
  stroke-width: max(1.5px, calc(var(--dh-hub-size) * 0.014));
  stroke-dasharray: 1;
  animation: dh-hub-draw 1.6s var(--dh-hub-ease) backwards;
  transition: stroke 200ms var(--dh-hub-ease);
}
.dh-hub-wire[data-on] {
  stroke: color-mix(in srgb, var(--dh-hub-glow) 45%, #8f95c4);
}
.dh-hub-spark {
  fill: none;
  stroke: color-mix(in srgb, var(--dh-hub-glow) 40%, #fff);
  stroke-width: max(1.5px, calc(var(--dh-hub-size) * 0.014));
  stroke-linecap: round;
  stroke-dasharray: 0.07 1;
  opacity: 0.9;
  filter: drop-shadow(0 0 5px var(--dh-hub-glow));
  animation: dh-hub-run 4.2s linear infinite backwards;
}
@keyframes dh-hub-draw {
  from {
    stroke-dashoffset: 1;
  }
}
@keyframes dh-hub-run {
  from {
    stroke-dashoffset: 0.07;
  }
  to {
    stroke-dashoffset: -1;
  }
}

/* The centre: your product, lit from behind, with a few specks of light around it. */
.dh-hub-core {
  position: relative;
  display: grid;
  justify-items: center;
}
.dh-hub-core strong {
  position: absolute;
  top: calc(100% + var(--dh-hub-size) * 0.3);
  color: color-mix(in srgb, var(--dh-hub-glow) 22%, #fff3d6);
  font-weight: inherit;
  white-space: nowrap;
}
.dh-hub-core::before {
  position: absolute;
  inset: calc(var(--dh-hub-size) * -1.1);
  background: radial-gradient(rgb(255 255 255 / 0.5) 1px, transparent 1.5px) 0 0 / calc(var(--dh-hub-size) * 0.09) calc(var(--dh-hub-size) * 0.09);
  -webkit-mask-image: radial-gradient(closest-side, #000 20%, transparent 78%);
  mask-image: radial-gradient(closest-side, #000 20%, transparent 78%);
  opacity: 0.22;
  content: "";
}
.dh-hub-logo {
  position: relative;
  display: block;
  width: var(--dh-hub-size);
  height: var(--dh-hub-size);
  border-radius: 25%;
}
.dh-hub-logo::before {
  position: absolute;
  inset: -62%;
  z-index: -1;
  border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--dh-hub-glow) 58%, transparent), color-mix(in srgb, var(--dh-hub-glow) 16%, transparent) 55%, transparent);
  content: "";
  animation: dh-hub-breathe 5s ease-in-out infinite;
}
.dh-hub-logo img {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}
.dh-hub-logo::after {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 calc(var(--dh-hub-size) * 0.014) rgb(255 255 255 / 0.36), 0 calc(var(--dh-hub-size) * 0.06) calc(var(--dh-hub-size) * 0.2) color-mix(in srgb, var(--dh-hub-glow) 50%, transparent);
  content: "";
}
@keyframes dh-hub-breathe {
  50% {
    opacity: 0.7;
    transform: scale(0.95);
  }
}

/* The apps around it: one white mark on a dark tile each. */
.dh-hub-apps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, var(--dh-hub-size));
  gap: var(--dh-hub-size);
}
.dh-hub-apps li {
  position: relative;
}
.dh-hub-apps p {
  position: absolute;
  top: calc(100% + var(--dh-hub-size) * 0.26);
  left: 50%;
  white-space: nowrap;
  transform: translateX(-50%);
}
.dh-hub-tile {
  display: grid;
  place-items: center;
  width: var(--dh-hub-size);
  height: var(--dh-hub-size);
  border-radius: 27%;
  background: #131518;
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / 0.055),
    0 0 0 1px rgb(0 0 0 / 0.8),
    0 calc(var(--dh-hub-size) * 0.06) calc(var(--dh-hub-size) * 0.16) rgb(0 0 0 / 0.6);
  transition: transform 300ms var(--dh-hub-ease), background-color 300ms var(--dh-hub-ease);
}
.dh-hub-tile svg {
  width: 46%;
  height: 46%;
  filter: drop-shadow(0 1px 0 rgb(0 0 0 / 0.4));
  transition: transform 300ms var(--dh-hub-ease);
}
@media (hover: hover) {
  .dh-hub-apps li:hover .dh-hub-tile {
    background: #181b1f;
    transform: translateY(calc(var(--dh-hub-size) * -0.02));
  }
  .dh-hub-apps li:hover svg {
    transform: scale(1.06);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-hub-wire,
  .dh-hub-logo::before {
    animation: none;
  }
  .dh-hub-spark {
    display: none;
  }
  .dh-hub-tile,
  .dh-hub-tile svg {
    transition: none;
  }
}`,
    js: `document.querySelectorAll(".dh-hub-map").forEach((map) => {
  if (map.dataset.ready) return;
  map.dataset.ready = "true";
  const svg = map.querySelector(".dh-hub-wires");
  const apps = [...map.querySelectorAll(".dh-hub-apps li")];

  function wires(map) {
    const box = (node) => {
      let x = 0;
      let y = 0;
      for (let at = node; at && at !== map; at = at.offsetParent) {
        x += at.offsetLeft;
        y += at.offsetTop;
      }
      return { x, y };
    };
    const hub = map.querySelector(".dh-hub-logo");
    const s = hub.offsetWidth;
    const mid = box(hub).x + s / 2;
    const top = box(hub).y + s / 2;
    const n = (value) => value.toFixed(1);
    const path = (a, b, c, d) => "M" + n(a[0]) + " " + n(a[1]) + "C" + n(b[0]) + " " + n(b[1]) + " " + n(c[0]) + " " + n(c[1]) + " " + n(d[0]) + " " + n(d[1]);
    return [...map.querySelectorAll(".dh-hub-tile")].map((tile, i) => {
      const column = i % 3;
      const side = column === 0 ? -1 : 1;
      const x = box(tile).x + s / 2;
      const y = box(tile).y + s * 0.03;
      /* The outer two of the first row: one wide sweep out from the hub's shoulder. */
      if (i < 3 && column !== 1) {
        const from = [mid + side * s * 0.48, top - s * 0.22];
        return path(from, [mid + side * s * 1.25, top + s * 0.12], [x - side * s * 0.02, y - s * 0.95], [x - side * s * 0.08, y]);
      }
      /* The middle of the first row: a loop out to the left and back. */
      if (i < 3) {
        const from = [mid - s * 0.47, top - s * 0.05];
        return path(from, [mid - s * 1.02, top + s * 0.62], [mid - s * 0.86, top + s * 1.22], [x - s * 0.38, y]);
      }
      /* The outer two of the second row: almost straight, down through the gaps between columns. */
      if (column !== 1) {
        const from = [mid + side * s * 0.46, top + s * 0.4];
        const to = [x - side * s * 0.42, y + s * 0.03];
        const drop = to[1] - from[1];
        return path(from, [from[0] + side * s * 0.1, from[1] + drop * 0.34], [to[0] - side * s * 0.14, to[1] - drop * 0.3], to);
      }
      /* The middle of the second row: a big arc round the right of the tile above it. */
      const from = [mid + s * 0.49, top + s * 0.06];
      const to = [x + s * 0.5, y + s * 0.1];
      return path(from, [mid + s * 1.55, top + s * 1.25], [mid + s * 1.6, to[1] - s * 0.95], to);
    });
  }

  /* The wires are drawn from where the tiles really are, and again whenever the block is resized. */
  const draw = () => {
    const first = !svg.childElementCount;
    const list = wires(map);
    if (first) {
      svg.innerHTML = list
        .map((d, i) => '<path class="dh-hub-wire" pathLength="1"/><path class="dh-hub-spark" pathLength="1" style="animation-delay:' + (1.2 + i * 0.55) + 's"/>')
        .join("");
    }
    list.forEach((d, i) => {
      svg.children[i * 2].setAttribute("d", d);
      svg.children[i * 2 + 1].setAttribute("d", d);
    });
  };
  draw();
  new ResizeObserver(draw).observe(map);

  apps.forEach((app, i) => {
    app.addEventListener("pointerenter", () => svg.children[i * 2].setAttribute("data-on", ""));
    app.addEventListener("pointerleave", () => svg.children[i * 2].removeAttribute("data-on"));
  });
});`,
    react: `import { useLayoutEffect, useRef, useState } from "react";
import "./app-hub.css";

/* The marks are from Simple Icons. Any svg that takes the text colour works. */
const defaults = [
  { name: "Claude", label: "Ask an agent", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg> },
  { name: "Figma", label: "Open in Figma", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg> },
  { name: "Zed", label: "Paste into code", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.25 1.5a.75.75 0 0 0-.75.75v16.5H0V2.25A2.25 2.25 0 0 1 2.25 0h20.095c1.002 0 1.504 1.212.795 1.92L10.764 14.298h3.486V12.75h1.5v1.922a1.125 1.125 0 0 1-1.125 1.125H9.264l-2.578 2.578h11.689V9h1.5v9.375a1.5 1.5 0 0 1-1.5 1.5H5.185L2.562 22.5H21.75a.75.75 0 0 0 .75-.75V5.25H24v16.5A2.25 2.25 0 0 1 21.75 24H1.655C.653 24 .151 22.788.86 22.08L13.19 9.75H9.75v1.5h-1.5V9.375A1.125 1.125 0 0 1 9.375 8.25h5.314l2.625-2.625H5.625V15h-1.5V5.625a1.5 1.5 0 0 1 1.5-1.5h13.19L21.438 1.5z"/></svg> },
  { name: "GitHub", label: "Push to a repo", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg> },
  { name: "Chrome", label: "Preview it live", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z"/></svg> },
  { name: "Discord", label: "Share with the team", mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg> },
];

/* Works out the wires from where the tiles really are. */
function wires(map) {
  const box = (node) => {
    let x = 0;
    let y = 0;
    for (let at = node; at && at !== map; at = at.offsetParent) {
      x += at.offsetLeft;
      y += at.offsetTop;
    }
    return { x, y };
  };
  const hub = map.querySelector(".dh-hub-logo");
  const s = hub.offsetWidth;
  const mid = box(hub).x + s / 2;
  const top = box(hub).y + s / 2;
  const n = (value) => value.toFixed(1);
  const path = (a, b, c, d) => "M" + n(a[0]) + " " + n(a[1]) + "C" + n(b[0]) + " " + n(b[1]) + " " + n(c[0]) + " " + n(c[1]) + " " + n(d[0]) + " " + n(d[1]);
  return [...map.querySelectorAll(".dh-hub-tile")].map((tile, i) => {
    const column = i % 3;
    const side = column === 0 ? -1 : 1;
    const x = box(tile).x + s / 2;
    const y = box(tile).y + s * 0.03;
    /* The outer two of the first row: one wide sweep out from the hub's shoulder. */
    if (i < 3 && column !== 1) {
      const from = [mid + side * s * 0.48, top - s * 0.22];
      return path(from, [mid + side * s * 1.25, top + s * 0.12], [x - side * s * 0.02, y - s * 0.95], [x - side * s * 0.08, y]);
    }
    /* The middle of the first row: a loop out to the left and back. */
    if (i < 3) {
      const from = [mid - s * 0.47, top - s * 0.05];
      return path(from, [mid - s * 1.02, top + s * 0.62], [mid - s * 0.86, top + s * 1.22], [x - s * 0.38, y]);
    }
    /* The outer two of the second row: almost straight, down through the gaps between columns. */
    if (column !== 1) {
      const from = [mid + side * s * 0.46, top + s * 0.4];
      const to = [x - side * s * 0.42, y + s * 0.03];
      const drop = to[1] - from[1];
      return path(from, [from[0] + side * s * 0.1, from[1] + drop * 0.34], [to[0] - side * s * 0.14, to[1] - drop * 0.3], to);
    }
    /* The middle of the second row: a big arc round the right of the tile above it. */
    const from = [mid + s * 0.49, top + s * 0.06];
    const to = [x + s * 0.5, y + s * 0.1];
    return path(from, [mid + s * 1.55, top + s * 1.25], [mid + s * 1.6, to[1] - s * 0.95], to);
  });
}

export function AppHub({ name = "designs.here", logo = "/blocks/dock-designs.svg", apps = defaults }) {
  const map = useRef(null);
  const [paths, setPaths] = useState([]);
  const [on, setOn] = useState(-1);
  useLayoutEffect(() => {
    const draw = () => setPaths(wires(map.current));
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(map.current);
    return () => observer.disconnect();
  }, [apps.length]);
  return (
    <section className="dh-hub">
      <div className="dh-hub-map" ref={map}>
        <svg className="dh-hub-wires" aria-hidden="true">
          {paths.map((d, i) => [
            <path key={"wire" + i} className="dh-hub-wire" pathLength="1" d={d} data-on={i === on ? "" : undefined} />,
            <path key={"spark" + i} className="dh-hub-spark" pathLength="1" d={d} style={{ animationDelay: 1.2 + i * 0.55 + "s" }} />,
          ])}
        </svg>
        <div className="dh-hub-core">
          <span className="dh-hub-logo">
            <img src={logo} alt="" width="120" height="120" />
          </span>
          <strong>{name}</strong>
        </div>
        <ul className="dh-hub-apps">
          {apps.map((app, i) => (
            <li key={app.name} onPointerEnter={() => setOn(i)} onPointerLeave={() => setOn(-1)}>
              <span className="dh-hub-tile" role="img" aria-label={app.name}>
                {app.mark}
              </span>
              <p>{app.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'side-nav',
    name: 'Side nav',
    group: 'Controls',
    kind: 'block',
    fit: 640,
    description: 'A grouped list of links for the side of a page. One coloured pill slides to the row you pick, like an iOS tab switch.',
    hasAccent: true,
    html: `<section class="dh-sidenav-frame">
  <nav class="dh-sidenav" aria-label="Library">
    <p>Actions</p>
    <a href="#">Button</a>
    <a href="#">Toolbar</a>
    <a href="#">Glow button <b>Pro</b></a>
    <p>Controls</p>
    <a href="#">Toggle</a>
    <a href="#" aria-current="page">Segmented control</a>
    <a href="#">Slider</a>
  </nav>
</section>`,
    css: `.dh-sidenav-frame {
  display: grid;
  justify-content: center;
  padding: 40px 20px;
  background: var(--dh-bg, #fff);
}
.dh-sidenav {
  --dh-sidenav-colour: var(--dh-accent, #2563ff);
  position: relative;
  display: flex;
  flex-direction: column;
  width: 240px;
  color: var(--dh-muted, #5c5c5c);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
}
.dh-sidenav p {
  margin: 0;
  padding: 18px 12px 6px;
  color: var(--dh-faint, #8a8a8a);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
}
.dh-sidenav p:first-child {
  padding-top: 0;
}
.dh-sidenav a {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 32px;
  padding: 0 12px;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
  transition: color 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-sidenav a[aria-current] {
  color: var(--dh-on-accent, #fff);
}
.dh-sidenav b {
  padding: 0 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dh-sidenav-colour) 14%, transparent);
  color: color-mix(in srgb, var(--dh-sidenav-colour) 80%, var(--dh-fg, #171717));
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  transition: background-color 200ms cubic-bezier(0.23, 1, 0.32, 1), color 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-sidenav a[aria-current] b {
  background: rgb(255 255 255 / 0.22);
  color: inherit;
}
/* The chosen row is drawn like a pressed-in button: a soft top-to-bottom shade,
   a darker edge, a pale line along the top and a tinted drop beneath. */
.dh-sidenav::before,
.dh-sidenav:not([data-ready]) a[aria-current] {
  background: linear-gradient(180deg, color-mix(in srgb, var(--dh-sidenav-colour) 84%, #fff), var(--dh-sidenav-colour));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--dh-sidenav-colour) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-sidenav-colour) 40%, transparent),
    0 4px 8px -3px color-mix(in srgb, var(--dh-sidenav-colour) 45%, transparent);
}
/* One pill that slides to the chosen row, with a soft overshoot. */
.dh-sidenav[data-ready]::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 32px;
  border-radius: 8px;
  transform: translateY(var(--dh-sidenav-top));
  transition: transform 420ms cubic-bezier(0.3, 1.25, 0.4, 1);
}
.dh-sidenav[data-still]::before {
  transition: none;
}
.dh-sidenav a:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}
@media (hover: hover) {
  .dh-sidenav a:not([aria-current]):hover {
    color: var(--dh-fg, #171717);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-sidenav::before { transition: none; }
}
@media (pointer: coarse) {
  .dh-sidenav a,
  .dh-sidenav[data-ready]::before { height: 44px; }
  .dh-sidenav { font-size: 15px; }
}`,
    js: `document.querySelectorAll(".dh-sidenav").forEach((nav) => {
  if (nav.dataset.wired) return;
  nav.dataset.wired = "true";
  const links = [...nav.querySelectorAll("a")];

  const place = (animate) => {
    const chosen = nav.querySelector("a[aria-current]");
    if (!chosen) return;
    nav.toggleAttribute("data-still", !animate);
    nav.style.setProperty("--dh-sidenav-top", chosen.offsetTop + "px");
    nav.setAttribute("data-ready", "");
  };

  links.forEach((link) =>
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") event.preventDefault();
      links.forEach((other) => other.removeAttribute("aria-current"));
      link.setAttribute("aria-current", "page");
      place(true);
    }),
  );

  place(false);
  new ResizeObserver(() => place(false)).observe(nav);
});`,
    react: `import { useLayoutEffect, useRef } from "react";
import "./side-nav.css";

export function SideNav({ groups, current, onNavigate, label = "Sections" }) {
  const nav = useRef(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    const element = nav.current;
    const place = (animate) => {
      const chosen = element.querySelector("a[aria-current]");
      if (!chosen) return;
      element.toggleAttribute("data-still", !animate);
      element.style.setProperty("--dh-sidenav-top", chosen.offsetTop + "px");
      element.setAttribute("data-ready", "");
    };
    place(!first.current);
    first.current = false;
    const watcher = new ResizeObserver(() => place(false));
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [current]);

  return (
    <nav className="dh-sidenav" aria-label={label} ref={nav}>
      {groups.map((group) => (
        <div key={group.title} style={{ display: "contents" }}>
          <p>{group.title}</p>
          {group.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === current ? "page" : undefined}
              onClick={(event) => onNavigate?.(item.href, event)}
            >
              {item.label}
              {item.tag && <b>{item.tag}</b>}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}`,
  },
  {
    slug: 'slider',
    name: 'Slider',
    group: 'Controls',
    description: 'A range input with a filled track and a round thumb.',
    hasAccent: true,
    html: `<input class="dh-slider" type="range" min="0" max="100" value="62" aria-label="Volume" />`,
    css: `.dh-slider {
  --dh-value: 62%;
  -webkit-appearance: none;
  appearance: none;
  width: 13em;
  height: 1.4em;
  margin: 0;
  background: transparent;
  font-size: 1em;
  cursor: pointer;
}
.dh-slider::-webkit-slider-runnable-track {
  height: 0.3em;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    var(--dh-accent, var(--dh-fg, #171717)) var(--dh-value),
    var(--dh-edge, #d6d6d2) var(--dh-value)
  );
}
.dh-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 1.4em;
  height: 1.4em;
  margin-top: -0.55em;
  border: 0;
  border-radius: 50%;
  background: var(--dh-accent, var(--dh-fg, #171717));
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
}
.dh-slider::-moz-range-track {
  height: 0.3em;
  border-radius: 999px;
  background: var(--dh-edge, #d6d6d2);
}
.dh-slider::-moz-range-progress {
  height: 0.3em;
  border-radius: 999px;
  background: var(--dh-accent, var(--dh-fg, #171717));
}
.dh-slider::-moz-range-thumb {
  width: 1.4em;
  height: 1.4em;
  border: 0;
  border-radius: 50%;
  background: var(--dh-accent, var(--dh-fg, #171717));
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
}
.dh-slider:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 4px;
  border-radius: 999px;
}`,
    js: `document.querySelectorAll(".dh-slider").forEach((slider) => {
  const paint = () => {
    const share = (slider.value - slider.min) / (slider.max - slider.min);
    slider.style.setProperty("--dh-value", share * 100 + "%");
  };
  slider.addEventListener("input", paint);
  paint();
});`,
    react: `import "./slider.css";

export function Slider({ value, onChange, min = 0, max = 100, label }) {
  const share = ((value - min) / (max - min)) * 100;
  return (
    <input
      className="dh-slider"
      type="range"
      min={min}
      max={max}
      value={value}
      aria-label={label}
      style={{ "--dh-value": share + "%" }}
      onChange={(event) => onChange(Number(event.target.value))}
    />
  );
}`,
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    group: 'Forms',
    description: 'A checkbox with its label, drawn in CSS and built on a real input.',
    hasAccent: true,
    html: `<label class="dh-check">
  <input type="checkbox" checked />
  <span aria-hidden="true"></span>
  Remember me
</label>`,
    css: `.dh-check {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
  color: var(--dh-fg, #171717);
  font-size: 1em;
  cursor: pointer;
}
.dh-check input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.dh-check span {
  display: grid;
  place-items: center;
  width: 1.3em;
  height: 1.3em;
  border-radius: 0.36em;
  background: var(--dh-well, #ededeb);
  box-shadow: inset 0 0 0 1px var(--dh-edge, #d6d6d2);
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-check span::after {
  content: "";
  width: 0.6em;
  height: 0.32em;
  border-left: 0.13em solid var(--dh-on-accent, var(--dh-bg, #fff));
  border-bottom: 0.13em solid var(--dh-on-accent, var(--dh-bg, #fff));
  opacity: 0;
  transform: translateY(-0.06em) rotate(-45deg);
  transition: opacity 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-check input:checked + span {
  background: var(--dh-accent, var(--dh-fg, #171717));
  box-shadow: none;
}
.dh-check input:checked + span::after {
  opacity: 1;
}
.dh-check input:focus-visible + span {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}`,
    react: `import "./checkbox.css";

export function Checkbox({ checked, onChange, children }) {
  return (
    <label className="dh-check">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span aria-hidden="true" />
      {children}
    </label>
  );
}`,
  },
  {
    slug: 'key-chip',
    name: 'Key chip',
    group: 'Actions',
    description: 'Keyboard keys for showing a shortcut, such as Command K.',
    hasAccent: false,
    html: `<kbd class="dh-key">⌘</kbd>
<kbd class="dh-key">K</kbd>`,
    css: `.dh-key {
  display: inline-grid;
  place-items: center;
  min-width: 2.2em;
  height: 2.2em;
  padding: 0 0.5em;
  border-radius: 0.5em;
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.9em;
  box-shadow: 0 0 0 0.5px var(--dh-edge, #d6d6d2), 0 0.15em 0 var(--dh-edge, #d6d6d2);
}`,
    react: `import "./key-chip.css";

export function KeyChip({ children }) {
  return <kbd className="dh-key">{children}</kbd>;
}`,
  },
  {
    slug: 'dither-wave',
    name: 'Dithered wave',
    group: 'Backgrounds',
    kind: 'block',
    description: 'The designs.here hero background: solid colour that breaks into a dot grid and dissolves into the page, with a slow tide.',
    hasAccent: true,
    html: `<section class="dh-wave">
  <svg class="dh-wave-art" viewBox="0 0 1280 620" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="dhw-sea" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
        <stop class="dh-wave-deep" offset="0" />
        <stop class="dh-wave-mid" offset=".55" />
        <stop class="dh-wave-pale" offset="1" />
      </linearGradient>
      <pattern id="dhw-dots" width="5" height="5" patternUnits="userSpaceOnUse">
        <rect width="3.6" height="3.6" fill="#fff" />
      </pattern>
      <filter id="dhw-dither" x="-10%" y="-20%" width="120%" height="160%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
        <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="1" seed="11" result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35" result="grain" />
        <feComposite in="blur" in2="grain" operator="arithmetic" k1="0" k2="1" k3="1" k4="-1" result="sum" />
        <feComponentTransfer in="sum">
          <feFuncA type="linear" slope="60" intercept="0" />
        </feComponentTransfer>
      </filter>
      <filter id="dhw-soft" x="-10%" y="-20%" width="120%" height="160%">
        <feGaussianBlur stdDeviation="22" />
      </filter>
      <mask id="dhw-grid" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520">
        <rect width="1280" height="520" fill="url(#dhw-dots)" />
      </mask>
      <mask id="dhw-sea-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style="mask-type: alpha">
        <g mask="url(#dhw-grid)">
          <path filter="url(#dhw-dither)" fill="#fff" d="M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z" />
        </g>
      </mask>
      <mask id="dhw-foam-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style="mask-type: alpha">
        <g mask="url(#dhw-grid)">
          <path filter="url(#dhw-dither)" fill="#fff" d="M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z" />
        </g>
      </mask>
    </defs>
    <rect class="dh-wave-top" width="1280" height="200" />
    <g transform="translate(0 100)">
      <rect class="dh-wave-foam dh-wave-tide dh-wave-tide--slow" width="1280" height="520" mask="url(#dhw-foam-mask)" />
      <rect class="dh-wave-tide" width="1280" height="520" fill="url(#dhw-sea)" mask="url(#dhw-sea-mask)" />
      <path class="dh-wave-tide" filter="url(#dhw-soft)" fill="url(#dhw-sea)" d="M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z" />
    </g>
  </svg>
  <div class="dh-wave-content">
    <h1>Your headline here.</h1>
    <p>Put a nav, a headline and your buttons on top. The wave sits behind them.</p>
  </div>
</section>`,
    css: `.dh-wave {
  --dh-wave-colour: var(--dh-accent, #2563ff);
  position: relative;
  overflow: hidden;
  min-height: 600px;
  background: var(--dh-bg, #fff);
  color: #fff;
  font-size: 14px;
  line-height: 1.5;
}
.dh-wave-art {
  position: absolute;
  inset: 0 0 auto;
  width: 100%;
  height: 620px;
  pointer-events: none;
}
.dh-wave-deep,
.dh-wave-top {
  stop-color: color-mix(in srgb, var(--dh-wave-colour) 82%, #000);
  fill: color-mix(in srgb, var(--dh-wave-colour) 82%, #000);
}
.dh-wave-mid {
  stop-color: var(--dh-wave-colour);
}
.dh-wave-pale {
  stop-color: color-mix(in srgb, var(--dh-wave-colour) 60%, var(--dh-bg, #fff));
}
.dh-wave-foam {
  fill: color-mix(in srgb, var(--dh-wave-colour) 28%, var(--dh-bg, #fff));
}
@keyframes dh-wave-tide {
  from { transform: translate3d(0, -6px, 0); }
  to { transform: translate3d(0, 22px, 0); }
}
.dh-wave-tide {
  animation: dh-wave-tide 7s ease-in-out infinite alternate;
  will-change: transform;
}
.dh-wave-tide--slow {
  animation-duration: 9s;
  animation-delay: -3s;
}
.dh-wave-content {
  position: relative;
  padding: 104px 32px 0;
  text-align: center;
}
.dh-wave h1 {
  margin: 0;
  font-size: 52px;
  font-weight: 500;
  line-height: 1.06;
  letter-spacing: -0.04em;
}
.dh-wave p {
  max-width: 380px;
  margin: 16px auto 0;
  font-size: 15px;
}
@media (max-width: 640px) {
  .dh-wave h1 { font-size: 36px; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-wave-tide { animation: none; }
}`,
    react: `import "./dither-wave.css";

const WAVE = "M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z";
const FOAM = "M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z";
const SOLID = "M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z";

export function DitherWave({ children }) {
  return (
    <section className="dh-wave">
      <svg className="dh-wave-art" viewBox="0 0 1280 620" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="dhw-sea" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
            <stop className="dh-wave-deep" offset="0" />
            <stop className="dh-wave-mid" offset=".55" />
            <stop className="dh-wave-pale" offset="1" />
          </linearGradient>
          <pattern id="dhw-dots" width="5" height="5" patternUnits="userSpaceOnUse">
            <rect width="3.6" height="3.6" fill="#fff" />
          </pattern>
          <filter id="dhw-dither" x="-10%" y="-20%" width="120%" height="160%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
            <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="1" seed="11" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35" result="grain" />
            <feComposite in="blur" in2="grain" operator="arithmetic" k1="0" k2="1" k3="1" k4="-1" result="sum" />
            <feComponentTransfer in="sum">
              <feFuncA type="linear" slope="60" intercept="0" />
            </feComponentTransfer>
          </filter>
          <filter id="dhw-soft" x="-10%" y="-20%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <mask id="dhw-grid" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520">
            <rect width="1280" height="520" fill="url(#dhw-dots)" />
          </mask>
          <mask id="dhw-sea-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style={{ maskType: "alpha" }}>
            <g mask="url(#dhw-grid)">
              <path filter="url(#dhw-dither)" fill="#fff" d={WAVE} />
            </g>
          </mask>
          <mask id="dhw-foam-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style={{ maskType: "alpha" }}>
            <g mask="url(#dhw-grid)">
              <path filter="url(#dhw-dither)" fill="#fff" d={FOAM} />
            </g>
          </mask>
        </defs>
        <rect className="dh-wave-top" width="1280" height="200" />
        <g transform="translate(0 100)">
          <rect className="dh-wave-foam dh-wave-tide dh-wave-tide--slow" width="1280" height="520" mask="url(#dhw-foam-mask)" />
          <rect className="dh-wave-tide" width="1280" height="520" fill="url(#dhw-sea)" mask="url(#dhw-sea-mask)" />
          <path className="dh-wave-tide" filter="url(#dhw-soft)" fill="url(#dhw-sea)" d={SOLID} />
        </g>
      </svg>
      <div className="dh-wave-content">{children}</div>
    </section>
  );
}`,
  },
  {
    slug: 'hero',
    name: 'Hero with nav',
    group: 'Blocks',
    kind: 'block',
    description: 'A landing page opener over a dusk photograph, with a centred nav, a headline, one action and a product screenshot.',
    hasAccent: false,
    uses: ['button'],
    html: `<section class="dh-hero">
  <div class="dh-hero-scene">
    <header class="dh-hero-nav">
      <a class="dh-hero-brand" href="#"><svg class="dh-hero-logo" role="img" aria-label="Logoipsum" viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg" fill="none"><g><path fill="currentColor" d="M201.495 9.38013H211.275L220.377 25.0806L229.509 9.38013H239.288V30H234.693V9.58633L222.822 30H217.961L206.061 9.58633V30H201.495V9.38013ZM172.037 21.9877C168.561 21.9877 165.763 19.1893 165.763 15.6839C165.763 12.208 168.561 9.38013 172.037 9.38013H198.696V13.9754H172.037C171.095 13.9754 170.329 14.7413 170.329 15.6839C170.329 16.656 171.095 17.4219 172.037 17.4219H192.392C195.868 17.4219 198.696 20.2203 198.696 23.7256C198.696 27.2015 195.868 30 192.392 30H165.763V25.4341H192.392C193.335 25.4341 194.1 24.6682 194.1 23.7256C194.1 22.7535 193.335 21.9877 192.392 21.9877H172.037ZM155.34 9.38013C159.758 9.38013 163.352 12.9739 163.352 17.4219C163.352 21.8404 159.758 25.4341 155.34 25.4341H134.72V30H130.154V9.38013H155.34ZM155.31 20.8388C157.225 20.8388 158.757 19.3071 158.757 17.4219C158.757 15.5072 157.225 13.9754 155.31 13.9754H134.72V20.8388H155.31ZM105.592 13.9754C102.41 13.9754 99.8477 16.5382 99.8477 19.69C99.8477 22.8714 102.41 25.4341 105.592 25.4341H122.618V21.8404H105.15V17.2746H127.213V30H105.592C99.8772 30 95.2819 25.4047 95.2819 19.69C95.2819 14.0049 99.8772 9.38013 105.592 9.38013H127.213V13.9754H105.592ZM65.7168 30V9.38013H70.2826V25.4341H93.3474V30H65.7168Z"/></g><g><path fill="currentColor" d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z"/></g></svg></a>
      <nav>
        <a href="#">About</a>
        <a href="#">Features</a>
        <a href="#">What you get</a>
        <a href="#">Pricing</a>
      </nav>
      <div class="dh-hero-account">
        <a href="#">Log in</a>
        <a class="dh-button" href="#">Get started</a>
      </div>
    </header>
    <div class="dh-hero-body">
      <h1>Your servers deserve a clearer view.</h1>
      <p>Logoipsum shows every project, machine and deploy in one place your whole team can read.</p>
      <a class="dh-button" href="#">Get started free</a>
    </div>
    <div class="dh-hero-shot">
      <img src="/blocks/hero-dashboard.jpg" alt="The product: a projects table showing each project's stack, machine, domain and status" width="2000" height="1257" />
    </div>
  </div>
  <div class="dh-hero-intro">
    <p class="dh-hero-tag">Intro</p>
    <p>Logoipsum is a control panel built for teams without an ops person. Projects, machines and deploys sit in one place, under one login.</p>
    <p>Every project shows where it runs and who deployed it. When something goes down, you know which machine to look at.</p>
  </div>
</section>`,
    css: `.dh-hero {
  container-type: inline-size;
  background: var(--dh-bg, #fff);
  color: var(--dh-fg, #171717);
  font-size: 14px;
  line-height: 1.5;
}
.dh-hero a {
  text-decoration: none;
}
.dh-hero a:not(.dh-button) {
  color: inherit;
}

.dh-hero-scene {
  position: relative;
  overflow: hidden;
  padding: 0 32px;
  background: #0e0e11 url("/blocks/hero-dusk.jpg") 50% 78% / cover no-repeat;
  color: #fff;
}
.dh-hero-scene::before,
.dh-hero-scene::after {
  content: "";
  position: absolute;
  inset: auto -2px -2px;
  z-index: 2;
  pointer-events: none;
}
.dh-hero-scene::before {
  height: 300px;
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
  -webkit-mask-image: linear-gradient(transparent, #000 60%);
  mask-image: linear-gradient(transparent, #000 60%);
}
.dh-hero-scene::after {
  --fade: var(--dh-bg, #fff);
  height: 240px;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  -webkit-mask-image: linear-gradient(transparent, #000 55%);
  mask-image: linear-gradient(transparent, #000 55%);
  background: linear-gradient(
    transparent 0%,
    color-mix(in srgb, var(--fade) 6%, transparent) 22%,
    color-mix(in srgb, var(--fade) 24%, transparent) 42%,
    color-mix(in srgb, var(--fade) 55%, transparent) 62%,
    color-mix(in srgb, var(--fade) 84%, transparent) 80%,
    var(--fade) 94%
  );
}

.dh-hero-nav {
  position: relative;
  z-index: 3;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  max-width: 1000px;
  height: 60px;
  margin: 0 auto;
  font-size: 13px;
}
.dh-hero-brand {
  display: flex;
  justify-self: start;
}
.dh-hero-logo {
  display: block;
  width: auto;
  height: 20px;
}
.dh-hero-nav nav {
  display: flex;
  gap: 36px;
  color: rgb(255 255 255 / 0.78);
}
.dh-hero-account {
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 16px;
  color: rgb(255 255 255 / 0.78);
}
.dh-hero-account,
.dh-hero-body {
  --dh-fg: #f4f4f5;
  --dh-bg: #17171a;
}
.dh-hero-account .dh-button {
  font-size: 13px;
}

.dh-hero-body {
  position: relative;
  z-index: 3;
  max-width: 620px;
  margin: 0 auto;
  padding: 64px 0 60px;
  text-align: center;
}
.dh-hero-body .dh-button {
  margin-top: 28px;
  font-size: 15px;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.3), 0 10px 24px -8px rgb(0 0 0 / 0.5);
}
.dh-hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 26px;
  margin: 0;
  padding: 0 12px 0 10px;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.05);
  color: rgb(255 255 255 / 0.92);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  box-shadow: inset 0 0 0 0.5px rgb(255 255 255 / 0.28);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}
.dh-hero-tag::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.75;
}
.dh-hero h1 {
  margin: 0;
  font-size: 50px;
  font-weight: 400;
  line-height: 1.12;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.dh-hero-body > p {
  max-width: 380px;
  margin: 18px auto 0;
  color: rgb(255 255 255 / 0.78);
}

.dh-hero-shot {
  position: relative;
  z-index: 1;
  max-width: 920px;
  margin: 0 auto;
  padding: 5px 5px 0;
  border-radius: 16px 16px 0 0;
  background: rgb(255 255 255 / 0.08);
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.1), 0 30px 80px -10px rgb(0 0 0 / 0.7);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
.dh-hero-shot img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px 12px 0 0;
}
.dh-hero-shot {
  -webkit-mask-image: linear-gradient(#000 62%, transparent 98%);
  mask-image: linear-gradient(#000 62%, transparent 98%);
}

.dh-hero-intro {
  position: relative;
  z-index: 3;
  margin-top: -2px;
  padding: 74px max(32px, calc(50% - 250px)) 88px;
  background: var(--dh-bg, #fff);
}
.dh-hero-intro .dh-hero-tag {
  background: transparent;
  color: var(--dh-muted, #5c5c5c);
  box-shadow: inset 0 0 0 0.5px var(--dh-faint, #8a8a8a);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.dh-hero-intro p:not(.dh-hero-tag) {
  margin-top: 20px;
  margin-bottom: 0;
  color: var(--dh-muted, #5c5c5c);
  font-size: 20px;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

@container (max-width: 720px) {
  .dh-hero-scene { padding: 0 20px; }
  .dh-hero-nav { grid-template-columns: 1fr auto; }
  .dh-hero-nav nav,
  .dh-hero-account > a:first-child { display: none; }
  .dh-hero-body { padding: 44px 0 44px; }
  .dh-hero h1 { font-size: 34px; }
  .dh-hero-body .dh-button { height: 44px; }
  .dh-hero-scene::before { height: 200px; }
  .dh-hero-scene::after { height: 160px; }
  .dh-hero-intro { padding: 50px max(20px, calc(50% - 250px)) 56px; }
  .dh-hero-intro p:not(.dh-hero-tag) { font-size: 18px; }
}`,
    react: `import "./hero.css";
import "./button.css";
import { Logo } from "./logo";

const links = ["About", "Features", "What you get", "Pricing"];
export function Hero() {
  return (
    <section className="dh-hero">
      <div className="dh-hero-scene">
        <header className="dh-hero-nav">
          <a className="dh-hero-brand" href="/"><Logo className="dh-hero-logo" /></a>
          <nav>
            {links.map((link) => (
              <a key={link} href="#">{link}</a>
            ))}
          </nav>
          <div className="dh-hero-account">
            <a href="#">Log in</a>
            <a className="dh-button" href="#">Get started</a>
          </div>
        </header>
        <div className="dh-hero-body">
          <h1>Your servers deserve a clearer view.</h1>
          <p>
            Logoipsum shows every project, machine and deploy in one place your
            whole team can read.
          </p>
          <a className="dh-button" href="#">Get started free</a>
        </div>
        <div className="dh-hero-shot">
          <img
            src="/blocks/hero-dashboard.jpg"
            alt="The product: a projects table showing each project's stack, machine, domain and status"
            width="2000"
            height="1257"
          />
        </div>
      </div>
      <div className="dh-hero-intro">
        <p className="dh-hero-tag">Intro</p>
        <p>
          Logoipsum is a control panel built for teams without an ops person.
          Projects, machines and deploys sit in one place, under one login.
        </p>
        <p>
          Every project shows where it runs and who deployed it. When something
          goes down, you know which machine to look at.
        </p>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'hero-grid',
    name: 'Hero with grid and glow',
    group: 'Blocks',
    kind: 'block',
    description: 'A dark landing page opener on a ruled grid: nav, a split headline, a product window, a quote and customer logos over a blue glow.',
    hasAccent: false,
    html: `<section class="dh-grid">
  <div class="dh-grid-inner">
    <header class="dh-grid-nav">
      <a href="#"><img src="/blocks/grid-hero-logo.svg" alt="Logoipsum" width="120" height="21" /></a>
      <nav>
        <a href="#">Product <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></a>
        <a href="#">Docs <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></a>
        <a href="#">Pricing</a>
        <a href="#">Changelog</a>
      </nav>
      <a class="dh-grid-signin" href="#">Sign in</a>
      <a class="dh-grid-button dh-grid-button--small" href="#">Start free <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></a>
    </header>
    <div class="dh-grid-hero">
      <div>
        <h1>Know your numbers. Without building another dashboard.</h1>
        <div class="dh-grid-actions">
          <a class="dh-grid-button" href="#">Build your first report <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></a>
          <a class="dh-grid-ghost" href="#">Talk to sales</a>
        </div>
      </div>
      <p>Connect your data, track what matters and share live reports with your team, from the tools you already use or straight from ours.</p>
    </div>
    <div class="dh-grid-stage">
      <div class="dh-grid-window">
        <div class="dh-grid-screen">
          <div class="dh-grid-bar">
            <span><i></i><i></i><i></i></span>
            <b>app.logoipsum.com</b>
          </div>
          <img src="/blocks/grid-hero-app.png" alt="The product: a dashboard with four figures and a chart of visitors over three months" width="2668" height="2824" />
        </div>
      </div>
    </div>
    <figure class="dh-grid-quote">
      <figcaption>fieldnote</figcaption>
      <blockquote>“We replaced four reporting tools in a weekend. The numbers, the charts and the alerts just work.”</blockquote>
      <p><img src="/blocks/grid-hero-avatar.jpg" alt="" width="32" height="32" /> Jordan Ellis, Head of Data</p>
    </figure>
    <div class="dh-grid-trust">
      <p>Trusted by teams at the world’s leading companies.</p>
      <div>
        <img src="/blocks/grid-hero-client-1.svg" alt="Logoipsum" width="32" height="26" />
        <img src="/blocks/grid-hero-client-2.svg" alt="Logoipsum" width="121" height="18" />
        <img src="/blocks/grid-hero-client-3.svg" alt="Logoipsum" width="29" height="26" />
        <img src="/blocks/grid-hero-client-4.svg" alt="Logoipsum" width="57" height="26" />
        <img src="/blocks/grid-hero-client-5.svg" alt="Logoipsum" width="110" height="26" />
        <img src="/blocks/grid-hero-client-6.svg" alt="Logoipsum" width="120" height="20" />
        <img src="/blocks/grid-hero-client-7.svg" alt="Logoipsum" width="31" height="26" />
      </div>
    </div>
  </div>
</section>`,
    css: `.dh-grid {
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  background: #050507;
  color: #e6e8ee;
  font-family: "Inter Variable", Inter, system-ui, sans-serif;
  font-size: 15px;
  line-height: 1.5;
}
.dh-grid::before,
.dh-grid::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 1440px;
  height: 1485px;
  margin-left: -720px;
  pointer-events: none;
}
.dh-grid::before {
  background:
    radial-gradient(ellipse 700px 420px at 240px 1140px, rgb(42 34 230 / 0.55), transparent),
    radial-gradient(ellipse 640px 400px at 760px 1170px, rgb(21 80 255 / 0.6), transparent),
    radial-gradient(ellipse 520px 360px at 1290px 1170px, rgb(47 140 255 / 0.6), transparent),
    radial-gradient(ellipse 380px 200px at 730px 1250px, rgb(90 169 255 / 0.4), transparent),
    radial-gradient(ellipse 340px 220px at 1330px 1235px, rgb(168 216 255 / 0.5), transparent),
    linear-gradient(rgb(16 16 20 / 0.86), rgb(10 10 13 / 0.88) 27%, rgb(10 10 13 / 0.8) 48%, rgb(9 9 12 / 0.56) 69%, rgb(9 9 12 / 0.16) 87%, rgb(8 8 11 / 0.04)),
    radial-gradient(ellipse 760px 500px at 240px 1040px, #2a22e6, transparent),
    radial-gradient(ellipse 700px 440px at 760px 1070px, #1550ff, transparent),
    radial-gradient(ellipse 560px 390px at 1290px 1070px, #2f8cff, transparent),
    radial-gradient(ellipse 420px 230px at 730px 1150px, rgb(90 169 255 / 0.7), transparent),
    radial-gradient(ellipse 370px 240px at 1330px 1135px, rgb(168 216 255 / 0.85), transparent);
}
.dh-grid::after {
  width: 100%;
  height: 100%;
  margin-left: -50%;
  background: url("/blocks/grid-hero-noise.png") 0 0 / 256px 256px;
  opacity: 0.45;
}
.dh-grid a {
  color: inherit;
  text-decoration: none;
}
.dh-grid img {
  display: block;
}

.dh-grid-inner {
  position: relative;
  z-index: 1;
  margin: 0 max(80px, calc(50% - 570px));
  padding-bottom: 89px;
}
.dh-grid-inner::before,
.dh-grid-inner::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgb(255 255 255 / 0.12);
}
.dh-grid-inner::before {
  left: -32px;
}
.dh-grid-inner::after {
  right: -32px;
}
.dh-grid-nav,
.dh-grid-hero,
.dh-grid-quote,
.dh-grid-stage {
  position: relative;
}
.dh-grid-nav::after,
.dh-grid-hero::after,
.dh-grid-quote::after,
.dh-grid-stage::before,
.dh-grid-stage::after {
  content: "";
  position: absolute;
  right: -100vw;
  bottom: 0;
  left: -100vw;
  height: 1px;
  background: rgb(255 255 255 / 0.12);
}

.dh-grid-nav {
  display: flex;
  align-items: center;
  gap: 26px;
  height: 85px;
  color: #c9cdd6;
  font: 500 13px/16px "Geist Mono Variable", "Geist Mono", ui-monospace, monospace;
  letter-spacing: 0.02em;
}
.dh-grid-nav > a:first-child {
  margin-right: 18px;
}
.dh-grid-nav nav {
  display: flex;
  gap: 26px;
  text-transform: uppercase;
}
.dh-grid-nav nav a {
  display: flex;
  align-items: center;
  gap: 4px;
}
.dh-grid-nav nav svg {
  width: 12px;
  height: 12px;
}
.dh-grid-signin {
  margin-left: auto;
  white-space: nowrap;
}

.dh-grid a.dh-grid-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  overflow: hidden;
  box-sizing: border-box;
  padding: 0 18px;
  border: 1px solid rgb(190 215 255 / 0.85);
  border-radius: 8px;
  background: linear-gradient(#3a68ff, #2550f2 55%, #4a82ff) border-box;
  color: #f0f5ff;
  font: 500 15px/18px "Inter Variable", Inter, system-ui, sans-serif;
  letter-spacing: -0.01em;
  white-space: nowrap;
  box-shadow:
    inset 0 -8px 16px rgb(190 215 255 / 0.45),
    inset 0 1px 0 rgb(255 255 255 / 0.35),
    0 0 18px rgb(47 107 255 / 0.75),
    0 0 52px rgb(47 107 255 / 0.45);
  transition: filter 150ms cubic-bezier(0.23, 1, 0.32, 1), scale 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-grid a.dh-grid-button::before {
  content: "";
  position: absolute;
  inset: 66% 12% -24%;
  border-radius: 50%;
  background: #d6e6ff;
  opacity: 0.85;
  filter: blur(9px);
}
.dh-grid-button svg {
  position: relative;
  width: 14px;
  height: 14px;
}
.dh-grid a.dh-grid-button--small {
  gap: 5px;
  height: 32px;
  padding: 0 12px;
  border-radius: 6px;
  font: inherit;
  letter-spacing: inherit;
  box-shadow:
    inset 0 -6px 12px rgb(190 215 255 / 0.4),
    inset 0 1px 0 rgb(255 255 255 / 0.35),
    0 0 12px rgb(47 107 255 / 0.65),
    0 0 32px rgb(47 107 255 / 0.35);
}
.dh-grid-button--small svg {
  width: 12px;
  height: 12px;
}
.dh-grid-ghost {
  display: inline-flex;
  align-items: center;
  height: 42px;
  box-sizing: border-box;
  padding: 0 18px;
  border: 1px solid rgb(255 255 255 / 0.16);
  border-radius: 8px;
  background: rgb(255 255 255 / 0.04);
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1), scale 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-grid a.dh-grid-button:active,
.dh-grid-ghost:active {
  scale: 0.97;
}
@media (hover: hover) {
  .dh-grid a.dh-grid-button:hover {
    filter: brightness(1.1);
  }
  .dh-grid-ghost:hover {
    background: rgb(255 255 255 / 0.09);
  }
}

.dh-grid-hero {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 40px;
  padding: 65px 0 20px;
}
.dh-grid h1 {
  max-width: 520px;
  margin: 0;
  color: #fff;
  font: 500 52px/54px "Geist Variable", Geist, system-ui, sans-serif;
  letter-spacing: -0.045em;
}
.dh-grid-actions {
  display: flex;
  gap: 10px;
  margin-top: 30px;
}
.dh-grid-hero > p {
  flex: none;
  width: 430px;
  margin: 0;
  padding-top: 76px;
  color: #c5cad3;
  font-size: 17px;
  line-height: 27px;
  letter-spacing: -0.01em;
}

.dh-grid-stage {
  padding: 32px 0 52px;
}
.dh-grid-stage::before {
  top: 310px;
  bottom: auto;
}
.dh-grid-stage::after {
  top: 620px;
  bottom: auto;
}
.dh-grid-window {
  position: relative;
  z-index: 1;
  padding: 10px;
  border: 1px solid rgb(255 255 255 / 0.12);
  border-radius: 18px;
  background: rgb(255 255 255 / 0.05);
  box-shadow: 0 40px 100px rgb(0 0 0 / 0.55), 0 0 0 1px rgb(0 0 0 / 0.4);
  -webkit-backdrop-filter: blur(24px);
  backdrop-filter: blur(24px);
}
.dh-grid-screen {
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 0.08);
  border-radius: 10px;
  background: #0a0a0a;
}
.dh-grid-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
}
.dh-grid-bar span {
  position: absolute;
  left: 18px;
  display: flex;
  gap: 6px;
}
.dh-grid-bar i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #ff5f57;
}
.dh-grid-bar i:nth-child(2) {
  background: #febc2e;
}
.dh-grid-bar i:nth-child(3) {
  background: #28c840;
}
.dh-grid-bar b {
  width: 216px;
  border: 1px solid #2a2a2a;
  border-radius: 6px;
  color: #d4d4d4;
  font-size: 10px;
  font-weight: 500;
  line-height: 20px;
  text-align: center;
}
.dh-grid-screen > img {
  width: 100%;
  height: auto;
  aspect-ratio: 1118 / 577;
  object-fit: cover;
  object-position: top;
}

.dh-grid-quote {
  margin: 0;
  padding-bottom: 31px;
  text-align: center;
}
.dh-grid-quote figcaption {
  color: #eef1f6;
  font: 500 18px/22px "Geist Mono Variable", "Geist Mono", ui-monospace, monospace;
  letter-spacing: -0.02em;
}
.dh-grid-quote blockquote {
  max-width: 380px;
  margin: 14px auto;
  line-height: 23px;
  letter-spacing: -0.005em;
}
.dh-grid-quote p {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 0;
  padding-top: 4px;
  color: #dce3f0;
  font-size: 13px;
  font-weight: 500;
}
.dh-grid-quote p img {
  border-radius: 50%;
}
.dh-grid-trust {
  padding-top: 31px;
  text-align: center;
}
.dh-grid-trust p {
  margin: 0 0 28px;
  font-size: 14px;
  font-weight: 500;
  line-height: 17px;
  letter-spacing: -0.01em;
}
.dh-grid-trust div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 24px 52px;
}

@container (max-width: 820px) {
  .dh-grid-inner { margin: 0 20px; padding-bottom: 56px; }
  .dh-grid-inner::before,
  .dh-grid-inner::after { display: none; }
  .dh-grid-nav { height: 64px; gap: 16px; }
  .dh-grid-nav nav { display: none; }
  .dh-grid-hero { flex-direction: column; gap: 20px; padding: 40px 0 28px; }
  .dh-grid h1 { font-size: 36px; line-height: 38px; }
  .dh-grid-actions { flex-wrap: wrap; margin-top: 24px; }
  .dh-grid-hero > p { width: auto; padding-top: 0; font-size: 16px; line-height: 25px; }
  .dh-grid-stage { padding: 24px 0 40px; }
  .dh-grid-stage::before,
  .dh-grid-stage::after { display: none; }
  .dh-grid-window { padding: 6px; border-radius: 14px; }
  .dh-grid-bar { height: 32px; }
  .dh-grid-bar b { display: none; }
  .dh-grid-trust div { gap: 20px 32px; }
}`,
    react: `import "./hero-grid.css";

const clients = [
  { width: 32, height: 26 },
  { width: 121, height: 18 },
  { width: 29, height: 26 },
  { width: 57, height: 26 },
  { width: 110, height: 26 },
  { width: 120, height: 20 },
  { width: 31, height: 26 },
];

function Chevron({ d = "m6 9 6 6 6-6" }) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}
const Arrow = () => <Chevron d="m9 18 6-6-6-6" />;

export function HeroGrid() {
  return (
    <section className="dh-grid">
      <div className="dh-grid-inner">
        <header className="dh-grid-nav">
          <a href="/"><img src="/blocks/grid-hero-logo.svg" alt="Logoipsum" width="120" height="21" /></a>
          <nav>
            <a href="#">Product <Chevron /></a>
            <a href="#">Docs <Chevron /></a>
            <a href="#">Pricing</a>
            <a href="#">Changelog</a>
          </nav>
          <a className="dh-grid-signin" href="#">Sign in</a>
          <a className="dh-grid-button dh-grid-button--small" href="#">Start free <Arrow /></a>
        </header>
        <div className="dh-grid-hero">
          <div>
            <h1>Know your numbers. Without building another dashboard.</h1>
            <div className="dh-grid-actions">
              <a className="dh-grid-button" href="#">Build your first report <Arrow /></a>
              <a className="dh-grid-ghost" href="#">Talk to sales</a>
            </div>
          </div>
          <p>
            Connect your data, track what matters and share live reports with your
            team, from the tools you already use or straight from ours.
          </p>
        </div>
        <div className="dh-grid-stage">
          <div className="dh-grid-window">
            <div className="dh-grid-screen">
              <div className="dh-grid-bar">
                <span><i /><i /><i /></span>
                <b>app.logoipsum.com</b>
              </div>
              <img
                src="/blocks/grid-hero-app.png"
                alt="The product: a dashboard with four figures and a chart of visitors over three months"
                width="2668"
                height="2824"
              />
            </div>
          </div>
        </div>
        <figure className="dh-grid-quote">
          <figcaption>fieldnote</figcaption>
          <blockquote>
            “We replaced four reporting tools in a weekend. The numbers, the charts and the alerts just work.”
          </blockquote>
          <p><img src="/blocks/grid-hero-avatar.jpg" alt="" width="32" height="32" /> Jordan Ellis, Head of Data</p>
        </figure>
        <div className="dh-grid-trust">
          <p>Trusted by teams at the world’s leading companies.</p>
          <div>
            {clients.map((size, index) => (
              <img key={index} src={"/blocks/grid-hero-client-" + (index + 1) + ".svg"} alt="Logoipsum" {...size} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'sign-in',
    name: 'Sign-in page',
    group: 'Blocks',
    kind: 'block',
    description: 'A dark sign-in page: email and password, two other ways in, on a ruled frame with a blue glow rising from below.',
    hasAccent: false,
    html: `<section class="dh-signin">
  <div class="dh-signin-frame">
    <header>
      <a href="#"><img src="/blocks/grid-hero-logo.svg" alt="Logoipsum" width="120" height="21" /></a>
      <p>New to Logoipsum? <a class="dh-signin-ghost" href="#">Create an account</a></p>
    </header>
    <main>
      <form action="#">
        <p class="dh-signin-label">Sign in</p>
        <h1>Welcome back.</h1>
        <p>Sign in to continue.</p>
        <label>
          <span>Email address</span>
          <input type="email" name="email" placeholder="email@example.com" autocomplete="email" required />
        </label>
        <label>
          <span>Password <a href="#">Forgot your password?</a></span>
          <input type="password" name="password" placeholder="Your password" autocomplete="current-password" required />
        </label>
        <button class="dh-signin-primary" type="submit">Sign in</button>
        <div class="dh-signin-others">
          <button class="dh-signin-ghost" type="button"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" /></svg> Google</button>
          <button class="dh-signin-ghost" type="button"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg> GitHub</button>
        </div>
        <a class="dh-signin-more" href="#">Sign in with a passkey or single sign-on</a>
      </form>
    </main>
    <footer>
      <p>© 2026 Logoipsum Inc.</p>
      <p>By continuing you agree to our <a href="#">Terms</a> and <a href="#">Privacy policy</a>.</p>
    </footer>
  </div>
</section>`,
    css: `.dh-signin {
  --side: min(118px, 8.2cqw);
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  background: #0a0c13;
  color: #fff;
  font-family: "Inter Variable", Inter, system-ui, sans-serif;
  font-size: 14px;
  line-height: 18px;
}
.dh-signin::before {
  content: "";
  position: absolute;
  inset: 330px 0 0;
  background: url("/blocks/sign-in-glow.jpg") center top / cover no-repeat;
  -webkit-mask-image: linear-gradient(transparent, #000 38%);
  mask-image: linear-gradient(transparent, #000 38%);
}
.dh-signin::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    rgb(21 23 32 / 0.86),
    rgb(17 19 28 / 0.9) 10.8%,
    rgb(21 23 32 / 0.88) 10.8%,
    rgb(16 18 27 / 0.8) 46%,
    rgb(13 15 23 / 0.5) 89.3%,
    rgb(13 15 23 / 0.4)
  );
}
.dh-signin p,
.dh-signin h1 {
  margin: 0;
}
.dh-signin a {
  color: inherit;
  text-decoration: none;
}

.dh-signin-frame {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 900px;
  margin: 0 var(--side);
  border: solid rgb(255 255 255 / 0.1);
  border-width: 0 1px;
}
.dh-signin-frame::before,
.dh-signin-frame::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: var(--side);
  background: repeating-linear-gradient(-45deg, rgb(255 255 255 / 0.085) 0 1px, transparent 1px 7.8px);
}
.dh-signin-frame::before {
  right: 100%;
}
.dh-signin-frame::after {
  left: 100%;
}

.dh-signin header,
.dh-signin footer {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 96px;
  padding: 0 40px;
}
.dh-signin header {
  border-bottom: 1px solid rgb(255 255 255 / 0.08);
  color: rgb(255 255 255 / 0.56);
}
.dh-signin header img {
  display: block;
}
.dh-signin header p {
  display: flex;
  align-items: center;
  gap: 14px;
}
.dh-signin footer {
  border-top: 1px solid rgb(255 255 255 / 0.08);
  color: rgb(255 255 255 / 0.4);
  font-size: 12.5px;
}
.dh-signin footer p:first-child {
  font: 11px/14px "Geist Mono Variable", "Geist Mono", ui-monospace, monospace;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.dh-signin footer a {
  text-decoration: underline;
  text-decoration-color: rgb(255 255 255 / 0.25);
  text-underline-offset: 3px;
}

.dh-signin main {
  display: flex;
  flex: 1;
  justify-content: center;
}
.dh-signin form {
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  max-width: 400px;
  box-sizing: border-box;
  padding: 48px 36px;
  border: solid;
  border-width: 0 1px;
  border-image: linear-gradient(rgb(255 255 255 / 0.08), rgb(255 255 255 / 0.03)) 1;
}
.dh-signin-label {
  color: #95bbf7;
  font: 500 12px/16px "Geist Mono Variable", "Geist Mono", ui-monospace, monospace;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.dh-signin h1 {
  margin: 10px 0;
  font: 500 38px/42px "Geist Variable", Geist, system-ui, sans-serif;
  letter-spacing: -0.045em;
}
.dh-signin h1 + p {
  margin-bottom: 28px;
  color: rgb(255 255 255 / 0.6);
  font-size: 14.5px;
  line-height: 22px;
}
.dh-signin label {
  display: block;
  margin-bottom: 14px;
}
.dh-signin label span {
  display: flex;
  justify-content: space-between;
  margin-bottom: 7px;
  color: rgb(255 255 255 / 0.72);
  font-size: 13px;
  font-weight: 500;
  line-height: 16px;
}
.dh-signin label a {
  color: rgb(255 255 255 / 0.5);
  font-weight: 400;
}
.dh-signin input {
  width: 100%;
  height: 44px;
  box-sizing: border-box;
  padding: 0 14px;
  border: 1px solid rgb(255 255 255 / 0.1);
  border-top-color: rgb(255 255 255 / 0.14);
  border-radius: 10px;
  background: #10121a;
  color: #fff;
  font: inherit;
  font-size: 14.5px;
  outline: none;
  transition: border-color 150ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-signin input::placeholder {
  color: rgb(255 255 255 / 0.36);
}
.dh-signin input:focus-visible {
  border-color: #6f94f0;
  box-shadow: 0 0 0 3px rgb(92 137 237 / 0.25);
}

.dh-signin button,
.dh-signin-ghost {
  font: 500 14px/18px "Inter Variable", Inter, system-ui, sans-serif;
  cursor: pointer;
  transition: filter 150ms cubic-bezier(0.23, 1, 0.32, 1), background-color 150ms cubic-bezier(0.23, 1, 0.32, 1), scale 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-signin button:active,
.dh-signin-ghost:active {
  scale: 0.98;
}
.dh-signin :is(button, a):focus-visible {
  outline: 2px solid #95bbf7;
  outline-offset: 2px;
}
.dh-signin-primary {
  height: 44px;
  margin-top: 14px;
  border: 1px solid rgb(190 215 255 / 0.5);
  border-radius: 10px;
  background: linear-gradient(#5c89ed, #3a5cdd 55%, #4e73eb) border-box;
  color: #fff;
  font-size: 14.5px;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.28), 0 8px 20px -8px rgb(58 92 221 / 0.7);
}
.dh-signin .dh-signin-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 34px;
  padding: 0 14px;
  border: 1px solid rgb(255 255 255 / 0.12);
  border-radius: 9px;
  background: rgb(255 255 255 / 0.04);
  color: rgb(255 255 255 / 0.9);
  white-space: nowrap;
}
.dh-signin-others {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 10px;
}
.dh-signin-others .dh-signin-ghost {
  height: 44px;
  border-radius: 10px;
  background: rgb(255 255 255 / 0.03);
}
.dh-signin-others svg {
  width: 15px;
  height: 15px;
}
.dh-signin a.dh-signin-more {
  margin-top: 28px;
  color: rgb(255 255 255 / 0.5);
  font-size: 13px;
  line-height: 16px;
  text-align: center;
}
@media (hover: hover) {
  .dh-signin-primary:hover {
    filter: brightness(1.08);
  }
  .dh-signin .dh-signin-ghost:hover {
    background: rgb(255 255 255 / 0.08);
  }
  .dh-signin :is(label a, a.dh-signin-more, footer a):hover {
    color: #fff;
  }
}

@container (max-width: 720px) {
  .dh-signin-frame { min-height: 720px; margin: 0; border: 0; }
  .dh-signin-frame::before,
  .dh-signin-frame::after { display: none; }
  .dh-signin header { height: 72px; padding: 0 20px; }
  .dh-signin header p { font-size: 0; gap: 0; }
  .dh-signin form { max-width: 440px; padding: 40px 20px; border: 0; }
  .dh-signin footer { flex-direction: column; justify-content: center; gap: 8px; height: auto; padding: 20px; text-align: center; }
}`,
    react: `import "./sign-in.css";

function Google() {
  return <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" /></svg>;
}
function GitHub() {
  return <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>;
}

export function SignIn({ onSubmit }) {
  return (
    <section className="dh-signin">
      <div className="dh-signin-frame">
        <header>
          <a href="/"><img src="/blocks/grid-hero-logo.svg" alt="Logoipsum" width="120" height="21" /></a>
          <p>New to Logoipsum? <a className="dh-signin-ghost" href="#">Create an account</a></p>
        </header>
        <main>
          <form onSubmit={onSubmit}>
            <p className="dh-signin-label">Sign in</p>
            <h1>Welcome back.</h1>
            <p>Sign in to continue.</p>
            <label>
              <span>Email address</span>
              <input type="email" name="email" placeholder="email@example.com" autoComplete="email" required />
            </label>
            <label>
              <span>Password <a href="#">Forgot your password?</a></span>
              <input type="password" name="password" placeholder="Your password" autoComplete="current-password" required />
            </label>
            <button className="dh-signin-primary" type="submit">Sign in</button>
            <div className="dh-signin-others">
              <button className="dh-signin-ghost" type="button"><Google /> Google</button>
              <button className="dh-signin-ghost" type="button"><GitHub /> GitHub</button>
            </div>
            <a className="dh-signin-more" href="#">Sign in with a passkey or single sign-on</a>
          </form>
        </main>
        <footer>
          <p>© 2026 Logoipsum Inc.</p>
          <p>By continuing you agree to our <a href="#">Terms</a> and <a href="#">Privacy policy</a>.</p>
        </footer>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'pricing',
    name: 'Pricing',
    group: 'Blocks',
    kind: 'block',
    description: 'Three plans with patterned headers, a monthly and yearly switch that changes the prices, and one plan picked out.',
    hasAccent: true,
    html: `<section class="dh-pricing">
  <header class="dh-pricing-head">
    <div>
      <h2>Plans</h2>
      <p>Move up when your team grows.</p>
    </div>
    <div class="dh-pricing-switch" role="radiogroup" aria-label="Billing period">
      <button type="button" role="radio" aria-checked="false" data-period="monthly">Monthly</button>
      <button type="button" role="radio" aria-checked="true" data-period="yearly">Yearly <span>2 months free</span></button>
    </div>
  </header>
  <div class="dh-pricing-plans">
    <article>
      <div class="dh-pricing-art dh-pricing-art--dots" aria-hidden="true"></div>
      <div class="dh-pricing-body">
        <div class="dh-pricing-title">
          <h3>Solo</h3>
          <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="4" r="3"/><circle cx="12" cy="4" r="3"/><circle cx="4" cy="12" r="3"/><circle cx="12" cy="12" r="3"/></svg>
          <p class="dh-pricing-price"><b data-monthly="£4" data-yearly="£40">£40</b> <span data-monthly="a month" data-yearly="a year">a year</span></p>
        </div>
        <p>One workspace, unlimited notes and a week of history.</p>
        <a href="#">Choose Solo</a>
      </div>
    </article>
    <article>
      <div class="dh-pricing-art dh-pricing-art--rings" aria-hidden="true"></div>
      <span class="dh-pricing-flag">Popular</span>
      <div class="dh-pricing-body">
        <div class="dh-pricing-title">
          <h3>Team</h3>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 2a5 5 0 1 1 0 10A5 5 0 0 1 8 3Z"/><circle cx="8" cy="8" r="3"/></svg>
          <p class="dh-pricing-price"><b data-monthly="£8" data-yearly="£80">£80</b> <span data-monthly="a month" data-yearly="a year">a year</span></p>
        </div>
        <p>Unlimited workspaces, shared decisions and a year of history.</p>
        <a class="dh-pricing-primary" href="#">Choose Team</a>
      </div>
    </article>
    <article>
      <div class="dh-pricing-art dh-pricing-art--grid" aria-hidden="true"></div>
      <div class="dh-pricing-body">
        <div class="dh-pricing-title">
          <h3>Company</h3>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1h4v4H1zM6 1h4v4H6zM11 1h4v4h-4zM1 6h4v4H1zM6 6h4v4H6zM11 6h4v4h-4zM1 11h4v4H1zM6 11h4v4H6zM11 11h4v4h-4z"/></svg>
          <p class="dh-pricing-price"><b data-monthly="£16" data-yearly="£160">£160</b> <span data-monthly="a month" data-yearly="a year">a year</span></p>
        </div>
        <p>Single sign-on, an audit log and history that never expires.</p>
        <a href="#">Choose Company</a>
      </div>
    </article>
  </div>
  <p class="dh-pricing-foot">More than 200 people? <a href="#">Talk to us about Enterprise</a>.</p>
</section>`,
    css: `.dh-pricing {
  --dh-pricing-tint: color-mix(in srgb, var(--dh-accent, #2563ff) 45%, transparent);
  --dh-pricing-line: color-mix(in srgb, var(--dh-accent, #2563ff) 55%, transparent);
  container-type: inline-size;
  padding: 56px 32px;
  background: var(--dh-bg, #fff);
  color: var(--dh-fg, #171717);
  font-size: 14px;
  line-height: 1.5;
}
.dh-pricing-head,
.dh-pricing-plans,
.dh-pricing-foot {
  max-width: 1040px;
  margin-left: auto;
  margin-right: auto;
}
.dh-pricing-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}
.dh-pricing h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
}
.dh-pricing-head p {
  margin: 6px 0 0;
  color: var(--dh-muted, #5c5c5c);
}

.dh-pricing-switch {
  display: flex;
  padding: 3px;
  border-radius: 10px;
  background: var(--dh-well, #ededeb);
  box-shadow: inset 0 0 0 1px var(--dh-edge, #d6d6d2);
}
.dh-pricing-switch button {
  height: 32px;
  padding: 0 14px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}
.dh-pricing-switch button[aria-checked="true"] {
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  box-shadow: 0 0 0 1px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.12);
}
.dh-pricing-switch span {
  margin-left: 6px;
  color: color-mix(in srgb, var(--dh-accent, #2563ff) 70%, var(--dh-fg, #171717));
}
.dh-pricing-switch button:focus-visible,
.dh-pricing a:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}

.dh-pricing-plans {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-top: 20px;
}
.dh-pricing article {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow: 0 0 0 1px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.06);
}

.dh-pricing-art {
  height: 96px;
  -webkit-mask-image: linear-gradient(#000 20%, transparent);
  mask-image: linear-gradient(#000 20%, transparent);
}
.dh-pricing-art--dots {
  background:
    radial-gradient(circle, var(--dh-pricing-line) 1px, transparent 1.5px) 0 0 / 13px 13px,
    radial-gradient(120% 140% at 0 0, var(--dh-pricing-tint), transparent 60%);
}
.dh-pricing-art--rings {
  background:
    repeating-radial-gradient(circle at 50% -40%, transparent 0 11px, var(--dh-pricing-line) 11px 12px),
    radial-gradient(70% 130% at 50% 0, var(--dh-pricing-tint), transparent 70%);
}
.dh-pricing-art--grid {
  background:
    linear-gradient(var(--dh-pricing-line) 1px, transparent 1px) 0 0 / 100% 16px,
    linear-gradient(90deg, var(--dh-pricing-line) 1px, transparent 1px) 0 0 / 16px 100%,
    radial-gradient(120% 140% at 100% 0, var(--dh-pricing-tint), transparent 60%);
  -webkit-mask-image: linear-gradient(200deg, #000 10%, transparent 60%);
  mask-image: linear-gradient(200deg, #000 10%, transparent 60%);
}
.dh-pricing-flag {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--dh-raised, #fff);
  font-size: 12px;
  font-weight: 500;
  box-shadow: 0 0 0 1px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.12);
}
.dh-pricing-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 4px 16px 16px;
}
.dh-pricing-title {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dh-pricing h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
}
.dh-pricing-title svg {
  width: 14px;
  height: 14px;
  fill: color-mix(in srgb, var(--dh-accent, #2563ff) 75%, var(--dh-bg, #fff));
}
.dh-pricing-price {
  margin: 0 0 0 auto;
  color: var(--dh-muted, #5c5c5c);
  font-size: 15px;
  white-space: nowrap;
}
.dh-pricing-price b {
  color: var(--dh-fg, #171717);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.dh-pricing-body > p {
  margin: 6px 0 16px;
  color: var(--dh-muted, #5c5c5c);
}
.dh-pricing-body > a {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  margin-top: auto;
  border-radius: 9px;
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  font-weight: 500;
  text-decoration: none;
  box-shadow: 0 0 0 1px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(0 0 0 / 0.14);
}
.dh-pricing-body > a.dh-pricing-primary {
  background: linear-gradient(color-mix(in srgb, var(--dh-accent, #2563ff) 86%, #fff), var(--dh-accent, #2563ff));
  color: var(--dh-on-accent, #fff);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.25), 0 1px 2px rgb(0 0 0 / 0.25);
}
.dh-pricing-foot {
  margin-top: 20px;
  margin-bottom: 0;
  color: var(--dh-muted, #5c5c5c);
}
.dh-pricing-foot a {
  color: var(--dh-fg, #171717);
  text-underline-offset: 3px;
}

@container (max-width: 720px) {
  .dh-pricing { padding: 40px 20px; }
  .dh-pricing-head { flex-direction: column; align-items: stretch; }
  .dh-pricing-switch button { flex: 1; height: 40px; }
  .dh-pricing-plans { grid-template-columns: 1fr; }
  .dh-pricing-body > a { height: 44px; }
}`,
    js: `document.querySelectorAll(".dh-pricing").forEach((pricing) => {
  const options = pricing.querySelectorAll(".dh-pricing-switch button");
  options.forEach((option) => {
    option.addEventListener("click", () => {
      const period = option.dataset.period;
      options.forEach((other) => other.setAttribute("aria-checked", String(other === option)));
      pricing.querySelectorAll("[data-monthly]").forEach((text) => {
        text.textContent = text.dataset[period];
      });
    });
  });
});`,
    react: `import { useState } from "react";
import "./pricing.css";

const plans = [
  { name: "Solo", art: "dots", monthly: "£4", yearly: "£40",
    about: "One workspace, unlimited notes and a week of history." },
  { name: "Team", art: "rings", monthly: "£8", yearly: "£80", popular: true,
    about: "Unlimited workspaces, shared decisions and a year of history." },
  { name: "Company", art: "grid", monthly: "£16", yearly: "£160",
    about: "Single sign-on, an audit log and history that never expires." },
];

export function Pricing() {
  const [period, setPeriod] = useState("yearly");

  return (
    <section className="dh-pricing">
      <header className="dh-pricing-head">
        <div>
          <h2>Plans</h2>
          <p>Move up when your team grows.</p>
        </div>
        <div className="dh-pricing-switch" role="radiogroup" aria-label="Billing period">
          <button type="button" role="radio" aria-checked={period === "monthly"} onClick={() => setPeriod("monthly")}>
            Monthly
          </button>
          <button type="button" role="radio" aria-checked={period === "yearly"} onClick={() => setPeriod("yearly")}>
            Yearly <span>2 months free</span>
          </button>
        </div>
      </header>
      <div className="dh-pricing-plans">
        {plans.map((plan) => (
          <article key={plan.name}>
            <div className={"dh-pricing-art dh-pricing-art--" + plan.art} aria-hidden="true" />
            {plan.popular && <span className="dh-pricing-flag">Popular</span>}
            <div className="dh-pricing-body">
              <div className="dh-pricing-title">
                <h3>{plan.name}</h3>
                <p className="dh-pricing-price">
                  <b>{plan[period]}</b> {period === "yearly" ? "a year" : "a month"}
                </p>
              </div>
              <p>{plan.about}</p>
              <a className={plan.popular ? "dh-pricing-primary" : undefined} href="#">
                Choose {plan.name}
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="dh-pricing-foot">
        More than 200 people? <a href="#">Talk to us about Enterprise</a>.
      </p>
    </section>
  );
}`,
  },
  {
    slug: 'feature-grid',
    name: 'Feature grid',
    group: 'Blocks',
    kind: 'block',
    description: 'A heading with six features in a three-column grid, each with a filled icon. Two columns, then one, as it narrows.',
    hasAccent: true,
    credit: { label: 'Icons by Reicon', href: 'https://reicon.dev' },
    html: `<section class="dh-features">
  <div class="dh-features-head">
    <h2>Everything a decision needs</h2>
    <p>Six small things that stop work being agreed twice.</p>
  </div>
  <div class="dh-features-grid">
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15.7285 3.88396C17.1629 2.44407 19.2609 2.41383 20.4224 3.57981C21.586 4.74798 21.5547 6.85922 20.1194 8.30009L17.6956 10.7333C17.4033 11.0268 17.4042 11.5017 17.6976 11.794C17.9911 12.0863 18.466 12.0854 18.7583 11.7919L21.1821 9.35869C23.0934 7.43998 23.3334 4.37665 21.4851 2.5212C19.6346 0.663551 16.5781 0.905664 14.6658 2.82536L9.81817 7.69182C7.90688 9.61053 7.66692 12.6739 9.51519 14.5293C9.80751 14.8228 10.2824 14.8237 10.5758 14.5314C10.8693 14.2391 10.8702 13.7642 10.5779 13.4707C9.41425 12.3026 9.44559 10.1913 10.8809 8.75042L15.7285 3.88396Z" fill="currentColor"/><path d="M14.4851 9.47074C14.1928 9.17728 13.7179 9.17636 13.4244 9.46868C13.131 9.76101 13.1301 10.2359 13.4224 10.5293C14.586 11.6975 14.5547 13.8087 13.1194 15.2496L8.27178 20.1161C6.83745 21.556 4.73937 21.5863 3.57791 20.4203C2.41424 19.2521 2.44559 17.1408 3.88089 15.6999L6.30473 13.2667C6.59706 12.9732 6.59614 12.4984 6.30268 12.206C6.00922 11.9137 5.53434 11.9146 5.24202 12.2081L2.81818 14.6413C0.906876 16.5601 0.666916 19.6234 2.51519 21.4789C4.36567 23.3365 7.42221 23.0944 9.33449 21.1747L14.1821 16.3082C16.0934 14.3895 16.3334 11.3262 14.4851 9.47074Z" fill="currentColor"/></svg></i><h3>Linked tasks</h3><p>Every decision shows the tasks it created, and their status.</p></article>
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><g clip-path="url(#clip0_17007_12996)"> <path fill-rule="evenodd" clip-rule="evenodd" d="M0.25 12C0.25 5.51065 5.51065 0.25 12 0.25C18.4893 0.25 23.75 5.51065 23.75 12C23.75 18.4893 18.4893 23.75 12 23.75C5.51065 23.75 0.25 18.4893 0.25 12ZM12.75 6C12.75 5.58579 12.4142 5.25 12 5.25C11.5858 5.25 11.25 5.58579 11.25 6V12C11.25 12.2586 11.3832 12.4989 11.6025 12.636L15.6025 15.136C15.9538 15.3555 16.4165 15.2488 16.636 14.8975C16.8555 14.5462 16.7488 14.0835 16.3975 13.864L12.75 11.5843V6Z" fill="currentColor"/> </g> <defs> <clipPath id="clip0_17007_12996"> <rect width="24" height="24" fill="currentColor"/> </clipPath> </defs></svg></i><h3>Shared history</h3><p>See who changed what, and why, without asking in chat.</p></article>
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M21.7883 21.7883C22.0706 21.506 22.0706 21.0483 21.7883 20.7659L18.1224 17.1002C19.4884 15.5007 20.3133 13.425 20.3133 11.1566C20.3133 6.09956 16.2137 2 11.1566 2C6.09956 2 2 6.09956 2 11.1566C2 16.2137 6.09956 20.3133 11.1566 20.3133C13.4249 20.3133 15.5006 19.4885 17.1 18.1225L20.7659 21.7883C21.0483 22.0706 21.506 22.0706 21.7883 21.7883Z" fill="currentColor"/></svg></i><h3>Fast search</h3><p>Find a note by any word in it, in under a second.</p></article>
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.35179 20.2418C9.19288 21.311 10.5142 22 12 22C13.4858 22 14.8071 21.311 15.6482 20.2418C13.2264 20.57 10.7736 20.57 8.35179 20.2418Z" fill="currentColor"/><path d="M18.7491 9V9.7041C18.7491 10.5491 18.9903 11.3752 19.4422 12.0782L20.5496 13.8012C21.5612 15.3749 20.789 17.5139 19.0296 18.0116C14.4273 19.3134 9.57274 19.3134 4.97036 18.0116C3.21105 17.5139 2.43882 15.3749 3.45036 13.8012L4.5578 12.0782C5.00972 11.3752 5.25087 10.5491 5.25087 9.7041V9C5.25087 5.13401 8.27256 2 12 2C15.7274 2 18.7491 5.13401 18.7491 9Z" fill="currentColor"/></svg></i><h3>Quiet alerts</h3><p>One daily summary instead of a notification per edit.</p></article>
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16.2857 20C19.4416 20 22 17.4717 22 14.3529C22 11.8811 20.393 9.78024 18.1551 9.01498C17.8371 6.19371 15.4159 4 12.4762 4C9.32028 4 6.7619 6.52827 6.7619 9.64706C6.7619 10.3369 6.88706 10.9978 7.11616 11.6089C6.8475 11.5567 6.56983 11.5294 6.28571 11.5294C3.91878 11.5294 2 13.4256 2 15.7647C2 18.1038 3.91878 20 6.28571 20H16.2857Z" fill="currentColor"/></svg></i><h3>Works offline</h3><p>Write on the train. It syncs when you are back online.</p></article>
    <article><i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.1506 6 18.8345 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839ZM12.25 10C12.25 9.58579 12.5858 9.25 13 9.25H18C18.4142 9.25 18.75 9.58579 18.75 10C18.75 10.4142 18.4142 10.75 18 10.75H13C12.5858 10.75 12.25 10.4142 12.25 10Z" fill="currentColor"/></svg></i><h3>Your data</h3><p>Export everything as plain files, whenever you like.</p></article>
  </div>
</section>`,
    css: `.dh-features {
  container-type: inline-size;
  padding: 72px 32px;
  background: var(--dh-bg, #fff);
  color: var(--dh-fg, #171717);
  font-size: 14px;
  line-height: 1.5;
}
.dh-features-head {
  max-width: 960px;
  margin: 0 auto;
}
.dh-features h2 {
  margin: 0;
  font-size: 36px;
  font-weight: 600;
  letter-spacing: -0.035em;
}
.dh-features-head p {
  margin: 8px 0 0;
  color: var(--dh-muted, #5c5c5c);
  font-size: 16px;
}
.dh-features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px 32px;
  max-width: 960px;
  margin: 48px auto 0;
}
.dh-features i {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: var(--dh-accent, #2563ff);
  color: var(--dh-on-accent, #fff);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.25), 0 1px 2px rgb(0 0 0 / 0.2);
}
.dh-features i svg {
  width: 18px;
  height: 18px;
}
.dh-features h3 {
  margin: 16px 0 0;
  font-size: 15px;
  font-weight: 500;
}
.dh-features article p {
  margin: 4px 0 0;
  color: var(--dh-muted, #5c5c5c);
}
@container (max-width: 760px) {
  .dh-features-grid { grid-template-columns: repeat(2, 1fr); }
}
@container (max-width: 480px) {
  .dh-features { padding: 48px 20px; }
  .dh-features h2 { font-size: 28px; }
  .dh-features-grid { grid-template-columns: 1fr; gap: 28px; margin-top: 32px; }
}`,
    react: `import "./feature-grid.css";

// Icons: Reicon, filled (reicon.dev, MIT licence).
const features = [
  {
    title: "Linked tasks",
    text: "Every decision shows the tasks it created, and their status.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path d="M15.7285 3.88396C17.1629 2.44407 19.2609 2.41383 20.4224 3.57981C21.586 4.74798 21.5547 6.85922 20.1194 8.30009L17.6956 10.7333C17.4033 11.0268 17.4042 11.5017 17.6976 11.794C17.9911 12.0863 18.466 12.0854 18.7583 11.7919L21.1821 9.35869C23.0934 7.43998 23.3334 4.37665 21.4851 2.5212C19.6346 0.663551 16.5781 0.905664 14.6658 2.82536L9.81817 7.69182C7.90688 9.61053 7.66692 12.6739 9.51519 14.5293C9.80751 14.8228 10.2824 14.8237 10.5758 14.5314C10.8693 14.2391 10.8702 13.7642 10.5779 13.4707C9.41425 12.3026 9.44559 10.1913 10.8809 8.75042L15.7285 3.88396Z" fill="currentColor"/><path d="M14.4851 9.47074C14.1928 9.17728 13.7179 9.17636 13.4244 9.46868C13.131 9.76101 13.1301 10.2359 13.4224 10.5293C14.586 11.6975 14.5547 13.8087 13.1194 15.2496L8.27178 20.1161C6.83745 21.556 4.73937 21.5863 3.57791 20.4203C2.41424 19.2521 2.44559 17.1408 3.88089 15.6999L6.30473 13.2667C6.59706 12.9732 6.59614 12.4984 6.30268 12.206C6.00922 11.9137 5.53434 11.9146 5.24202 12.2081L2.81818 14.6413C0.906876 16.5601 0.666916 19.6234 2.51519 21.4789C4.36567 23.3365 7.42221 23.0944 9.33449 21.1747L14.1821 16.3082C16.0934 14.3895 16.3334 11.3262 14.4851 9.47074Z" fill="currentColor"/></svg>,
  },
  {
    title: "Shared history",
    text: "See who changed what, and why, without asking in chat.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><g clip-path="url(#clip0_17007_12996)"> <path fillRule="evenodd" clipRule="evenodd" d="M0.25 12C0.25 5.51065 5.51065 0.25 12 0.25C18.4893 0.25 23.75 5.51065 23.75 12C23.75 18.4893 18.4893 23.75 12 23.75C5.51065 23.75 0.25 18.4893 0.25 12ZM12.75 6C12.75 5.58579 12.4142 5.25 12 5.25C11.5858 5.25 11.25 5.58579 11.25 6V12C11.25 12.2586 11.3832 12.4989 11.6025 12.636L15.6025 15.136C15.9538 15.3555 16.4165 15.2488 16.636 14.8975C16.8555 14.5462 16.7488 14.0835 16.3975 13.864L12.75 11.5843V6Z" fill="currentColor"/> </g> <defs> <clipPath id="clip0_17007_12996"> <rect width="24" height="24" fill="currentColor"/> </clipPath> </defs></svg>,
  },
  {
    title: "Fast search",
    text: "Find a note by any word in it, in under a second.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path fillRule="evenodd" clipRule="evenodd" d="M21.7883 21.7883C22.0706 21.506 22.0706 21.0483 21.7883 20.7659L18.1224 17.1002C19.4884 15.5007 20.3133 13.425 20.3133 11.1566C20.3133 6.09956 16.2137 2 11.1566 2C6.09956 2 2 6.09956 2 11.1566C2 16.2137 6.09956 20.3133 11.1566 20.3133C13.4249 20.3133 15.5006 19.4885 17.1 18.1225L20.7659 21.7883C21.0483 22.0706 21.506 22.0706 21.7883 21.7883Z" fill="currentColor"/></svg>,
  },
  {
    title: "Quiet alerts",
    text: "One daily summary instead of a notification per edit.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path d="M8.35179 20.2418C9.19288 21.311 10.5142 22 12 22C13.4858 22 14.8071 21.311 15.6482 20.2418C13.2264 20.57 10.7736 20.57 8.35179 20.2418Z" fill="currentColor"/><path d="M18.7491 9V9.7041C18.7491 10.5491 18.9903 11.3752 19.4422 12.0782L20.5496 13.8012C21.5612 15.3749 20.789 17.5139 19.0296 18.0116C14.4273 19.3134 9.57274 19.3134 4.97036 18.0116C3.21105 17.5139 2.43882 15.3749 3.45036 13.8012L4.5578 12.0782C5.00972 11.3752 5.25087 10.5491 5.25087 9.7041V9C5.25087 5.13401 8.27256 2 12 2C15.7274 2 18.7491 5.13401 18.7491 9Z" fill="currentColor"/></svg>,
  },
  {
    title: "Works offline",
    text: "Write on the train. It syncs when you are back online.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path d="M16.2857 20C19.4416 20 22 17.4717 22 14.3529C22 11.8811 20.393 9.78024 18.1551 9.01498C17.8371 6.19371 15.4159 4 12.4762 4C9.32028 4 6.7619 6.52827 6.7619 9.64706C6.7619 10.3369 6.88706 10.9978 7.11616 11.6089C6.8475 11.5567 6.56983 11.5294 6.28571 11.5294C3.91878 11.5294 2 13.4256 2 15.7647C2 18.1038 3.91878 20 6.28571 20H16.2857Z" fill="currentColor"/></svg>,
  },
  {
    title: "Your data",
    text: "Export everything as plain files, whenever you like.",
    icon: <svg viewBox="0 0 24 24" fill="none" aria-hidden><path fillRule="evenodd" clipRule="evenodd" d="M2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.1506 6 18.8345 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839ZM12.25 10C12.25 9.58579 12.5858 9.25 13 9.25H18C18.4142 9.25 18.75 9.58579 18.75 10C18.75 10.4142 18.4142 10.75 18 10.75H13C12.5858 10.75 12.25 10.4142 12.25 10Z" fill="currentColor"/></svg>,
  },
];

export function FeatureGrid() {
  return (
    <section className="dh-features">
      <div className="dh-features-head">
        <h2>Everything a decision needs</h2>
        <p>Six small things that stop work being agreed twice.</p>
      </div>
      <div className="dh-features-grid">
        {features.map((feature) => (
          <article key={feature.title}>
            <i>{feature.icon}</i>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'bento-grid',
    name: 'Bento grid',
    group: 'Blocks',
    kind: 'block',
    description: "Five cards of two sizes packed into one tidy block, each with a small picture of the feature: a release list, two switches, a figure with bars, a pair of keys and a strip of your colour breaking into dots.",
    uses: ["badge"],
    hasAccent: true,
    html: `<section class="dh-bgrid">
  <div class="dh-bgrid-head">
    <h2>Everything in its place</h2>
    <p>Five small things in one tidy grid.</p>
  </div>
  <div class="dh-bgrid-grid">
    <article class="dh-bgrid-card dh-bgrid-card--wide">
      <div class="dh-bgrid-art">
        <ul class="dh-bgrid-rows">
          <li><span>Landing page</span><span class="dh-badge dh-badge--green">Live</span></li>
          <li><span>Pricing update</span><span class="dh-badge dh-badge--blue">Beta</span></li>
          <li><span>Checkout flow</span><span class="dh-badge">Draft</span></li>
        </ul>
      </div>
      <h3>One list for every release</h3>
      <p>See what is live, what is in beta and what is still a draft.</p>
    </article>
    <article class="dh-bgrid-card">
      <div class="dh-bgrid-art">
        <ul class="dh-bgrid-rows">
          <li><span>Email digest</span><i class="dh-bgrid-switch" data-on></i></li>
          <li><span>Push alerts</span><i class="dh-bgrid-switch"></i></li>
        </ul>
      </div>
      <h3>Quiet by default</h3>
      <p>One summary a day. Turn on more if you want it.</p>
    </article>
    <article class="dh-bgrid-card">
      <div class="dh-bgrid-art dh-bgrid-art--figure">
        <strong>98.2%</strong>
        <div class="dh-bgrid-bars" aria-hidden="true">
          <i style="--h: 42%"></i><i style="--h: 58%"></i><i style="--h: 50%"></i><i style="--h: 71%"></i><i style="--h: 64%"></i><i style="--h: 83%"></i><i style="--h: 100%"></i>
        </div>
      </div>
      <h3>Shipped on time</h3>
      <p>Up from 91% last month.</p>
    </article>
    <article class="dh-bgrid-card">
      <div class="dh-bgrid-art">
        <div class="dh-bgrid-keys" aria-hidden="true"><kbd>⌘</kbd><kbd>K</kbd></div>
      </div>
      <h3>A key for everything</h3>
      <p>Search, jump and ship without the mouse.</p>
    </article>
    <article class="dh-bgrid-card">
      <div class="dh-bgrid-art dh-bgrid-art--bleed">
        <div class="dh-bgrid-dither" aria-hidden="true"></div>
      </div>
      <h3>In your colour</h3>
      <p>Change one value and every part follows.</p>
    </article>
  </div>
</section>`,
    css: `.dh-bgrid {
  container-type: inline-size;
  padding: 72px 32px;
  background: var(--dh-bg, #f7f7f6);
  color: var(--dh-fg, #171717);
  font-size: 14px;
  line-height: 1.5;
}
.dh-bgrid-head {
  max-width: 960px;
  margin: 0 auto;
}
.dh-bgrid h2 {
  margin: 0;
  font-size: 36px;
  font-weight: 600;
  letter-spacing: -0.035em;
}
.dh-bgrid-head p {
  margin: 8px 0 0;
  color: var(--dh-muted, #5c5c5c);
  font-size: 16px;
}
.dh-bgrid-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  max-width: 960px;
  margin: 40px auto 0;
}
.dh-bgrid-card {
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  min-height: 268px;
  padding: 20px;
  overflow: hidden;
  border-radius: 16px;
  background: var(--dh-raised, #fff);
  box-shadow: 0 0 0 1px rgb(23 23 23 / 0.07), 0 1px 2px rgb(23 23 23 / 0.1);
}
.dh-bgrid-card--wide {
  grid-column: span 4;
}
.dh-bgrid-card h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.dh-bgrid-card p {
  margin: 2px 0 0;
  color: var(--dh-muted, #5c5c5c);
}
.dh-bgrid-art {
  flex: 1;
  display: grid;
  align-content: center;
  margin-bottom: 20px;
}
.dh-bgrid-rows {
  margin: 0;
  padding: 0;
  list-style: none;
}
.dh-bgrid-rows li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  font-size: 13px;
}
.dh-bgrid-rows li + li {
  border-top: 0.5px solid var(--dh-edge, #d6d6d2);
}
.dh-bgrid-switch {
  flex: none;
  display: flex;
  align-items: center;
  width: 34px;
  height: 20px;
  padding: 2px;
  box-sizing: border-box;
  border-radius: 999px;
  background: var(--dh-edge, #d6d6d2);
}
.dh-bgrid-switch::before {
  content: "";
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
}
.dh-bgrid-switch[data-on] {
  justify-content: flex-end;
  background: var(--dh-accent, #2563ff);
}
.dh-bgrid-art--figure {
  align-content: end;
  gap: 14px;
}
.dh-bgrid-art strong {
  font-size: 34px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}
.dh-bgrid-bars {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 72px;
}
.dh-bgrid-bars i {
  flex: 1;
  height: var(--h);
  border-radius: 4px;
  background: var(--dh-well, #ededeb);
}
.dh-bgrid-bars i:last-child {
  background: var(--dh-accent, #2563ff);
}
.dh-bgrid-keys {
  display: flex;
  justify-content: center;
  gap: 8px;
}
.dh-bgrid-keys kbd {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  font: 500 20px/1 inherit;
  font-family: inherit;
  box-shadow: 0 0 0 0.5px var(--dh-edge, #d6d6d2), 0 2px 0 rgb(23 23 23 / 0.1), 0 3px 4px -2px rgb(23 23 23 / 0.2);
}
.dh-bgrid-art--bleed {
  align-content: stretch;
  margin: -20px -20px 20px;
}
.dh-bgrid-dither {
  min-height: 120px;
  background: var(--dh-accent, #2563ff);
  -webkit-mask-image: linear-gradient(90deg, #000 18%, transparent 62%), radial-gradient(circle, #000 1.5px, transparent 1.9px);
  mask-image: linear-gradient(90deg, #000 18%, transparent 62%), radial-gradient(circle, #000 1.5px, transparent 1.9px);
  -webkit-mask-size: auto, 6px 6px;
  mask-size: auto, 6px 6px;
}
@container (max-width: 760px) {
  .dh-bgrid-grid { grid-template-columns: repeat(2, 1fr); }
  .dh-bgrid-card { grid-column: span 1; }
  .dh-bgrid-card--wide { grid-column: span 2; }
}
@container (max-width: 480px) {
  .dh-bgrid { padding: 48px 20px; }
  .dh-bgrid h2 { font-size: 28px; }
  .dh-bgrid-grid { grid-template-columns: 1fr; margin-top: 32px; }
  .dh-bgrid-card, .dh-bgrid-card--wide { grid-column: auto; min-height: 240px; }
}`,
    react: `import "./bento-grid.css";
import "./badge.css";

const releases = [
  { name: "Landing page", status: "Live", tone: "green" },
  { name: "Pricing update", status: "Beta", tone: "blue" },
  { name: "Checkout flow", status: "Draft" },
];
const alerts = [
  { name: "Email digest", on: true },
  { name: "Push alerts", on: false },
];
const weeks = [42, 58, 50, 71, 64, 83, 100];

function Card({ wide, art, artClass = "", title, children }) {
  return (
    <article className={"dh-bgrid-card" + (wide ? " dh-bgrid-card--wide" : "")}>
      <div className={"dh-bgrid-art " + artClass}>{art}</div>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

export function BentoGrid() {
  return (
    <section className="dh-bgrid">
      <div className="dh-bgrid-head">
        <h2>Everything in its place</h2>
        <p>Five small things in one tidy grid.</p>
      </div>
      <div className="dh-bgrid-grid">
        <Card
          wide
          title="One list for every release"
          art={
            <ul className="dh-bgrid-rows">
              {releases.map((release) => (
                <li key={release.name}>
                  <span>{release.name}</span>
                  <span className={"dh-badge" + (release.tone ? " dh-badge--" + release.tone : "")}>{release.status}</span>
                </li>
              ))}
            </ul>
          }
        >
          See what is live, what is in beta and what is still a draft.
        </Card>
        <Card
          title="Quiet by default"
          art={
            <ul className="dh-bgrid-rows">
              {alerts.map((alert) => (
                <li key={alert.name}>
                  <span>{alert.name}</span>
                  <i className="dh-bgrid-switch" data-on={alert.on ? "" : undefined} />
                </li>
              ))}
            </ul>
          }
        >
          One summary a day. Turn on more if you want it.
        </Card>
        <Card
          title="Shipped on time"
          artClass="dh-bgrid-art--figure"
          art={
            <>
              <strong>98.2%</strong>
              <div className="dh-bgrid-bars" aria-hidden>
                {weeks.map((height, index) => (
                  <i key={index} style={{ "--h": height + "%" }} />
                ))}
              </div>
            </>
          }
        >
          Up from 91% last month.
        </Card>
        <Card
          title="A key for everything"
          art={
            <div className="dh-bgrid-keys" aria-hidden>
              <kbd>⌘</kbd>
              <kbd>K</kbd>
            </div>
          }
        >
          Search, jump and ship without the mouse.
        </Card>
        <Card title="In your colour" artClass="dh-bgrid-art--bleed" art={<div className="dh-bgrid-dither" aria-hidden />}>
          Change one value and every part follows.
        </Card>
      </div>
    </section>
  );
}`,
  },
  {
    slug: 'review-wall',
    name: 'Review wall',
    group: 'Blocks',
    kind: 'block',
    description: "A wall of short reviews in three columns: a face, a name, a handle and what they said, each card opening the post it came from. Two columns, then one, as it narrows.",
    hasAccent: false,
    html: `<section class="dh-rwall">
  <div class="dh-rwall-head">
    <div>
      <h2>Kind words</h2>
      <p>What people said in the first week. Each one opens the post it came from.</p>
    </div>
    <a class="dh-rwall-more" href="#">Read them all</a>
  </div>
  <ul class="dh-rwall-list">
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/dash-face-1.jpg" alt="" width="36" height="36" />
          <span><strong>Mara Lindqvist</strong><small>@maralind</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">Set it up on Friday, <b>shipped on Monday</b>. I did not open the docs once.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/dash-face-2.jpg" alt="" width="36" height="36" />
          <span><strong>Theo Okafor</strong><small>@theobuilds</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">The first tool this year that <b>my whole team agreed on</b>.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/dash-face-3.jpg" alt="" width="36" height="36" />
          <span><strong>Ines Carvalho</strong><small>@inescodes</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">Cut our release notes from an afternoon to <b>about ten minutes</b>. The summaries read like a person wrote them.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/dash-face-4.jpg" alt="" width="36" height="36" />
          <span><strong>Jonas Weber</strong><small>@jonasw</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">Quiet, fast, and it <b>stays out of the way</b>. More of this please.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/dash-face-5.jpg" alt="" width="36" height="36" />
          <span><strong>Priya Raman</strong><small>@priyaships</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">I keep waiting for the catch. Three months in, <b>still none</b>.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/dash-face-6.jpg" alt="" width="36" height="36" />
          <span><strong>Caleb Stone</strong><small>@calebstone</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">Moved four projects over in a weekend. <b>Nothing broke</b>, which never happens.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/dash-face-7.jpg" alt="" width="36" height="36" />
          <span><strong>Yuki Tanaka</strong><small>@yukit</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">The keyboard shortcuts alone are <b>worth it</b>.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/dash-face-8.jpg" alt="" width="36" height="36" />
          <span><strong>Amara Diallo</strong><small>@amarad</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">Support answered in <b>six minutes</b>, on a Sunday, with the actual fix.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/bento-avatar-1.jpg" alt="" width="36" height="36" />
          <span><strong>Felix Moreau</strong><small>@felixmoreau</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">Finally something that looks <b>as good in dark mode</b> as it does in light.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/bento-avatar-2.jpg" alt="" width="36" height="36" />
          <span><strong>Noor Haddad</strong><small>@noorh</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">We replaced three tools with this one and <b>the bill went down</b>.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/bento-avatar-3.jpg" alt="" width="36" height="36" />
          <span><strong>Sam Whitaker</strong><small>@samwhit</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">Bookmarked, starred, <b>told the group chat</b>.</span>
      </a>
    </li>
    <li>
      <a class="dh-rwall-card" href="#">
        <span class="dh-rwall-who">
          <img src="/blocks/bento-avatar-4.jpg" alt="" width="36" height="36" />
          <span><strong>Lena Fischer</strong><small>@lenaf</small></span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" /></svg>
        </span>
        <span class="dh-rwall-text">It does one thing and <b>does it properly</b>. Rare.</span>
      </a>
    </li>
  </ul>
</section>`,
    css: `.dh-rwall {
  container-type: inline-size;
  padding: 72px 32px;
  background: var(--dh-bg, #f7f7f6);
  color: var(--dh-fg, #171717);
  font-size: 13px;
  line-height: 1.5;
}
.dh-rwall-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  max-width: 960px;
  margin: 0 auto 32px;
}
.dh-rwall h2 {
  margin: 0;
  font-size: 36px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.035em;
}
.dh-rwall-head p {
  margin: 8px 0 0;
  color: var(--dh-muted, #5c5c5c);
  font-size: 16px;
}
.dh-rwall-more {
  flex: none;
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  font-size: 14px;
  background: var(--dh-raised, #fff);
  color: inherit;
  font-weight: 500;
  text-decoration: none;
  box-shadow: 0 0 0 0.5px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(23 23 23 / 0.12);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-rwall-more:active {
  transform: scale(0.97);
}
.dh-rwall-list {
  columns: 3;
  column-gap: 12px;
  max-width: 960px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}
.dh-rwall-list li {
  break-inside: avoid;
  padding-bottom: 12px;
}
.dh-rwall-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px 18px 18px;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  color: inherit;
  text-decoration: none;
  box-shadow: 0 0 0 0.5px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(23 23 23 / 0.1);
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-rwall-card:active {
  transform: scale(0.985);
}
.dh-rwall-card:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
.dh-rwall-who {
  display: flex;
  align-items: center;
  gap: 10px;
}
.dh-rwall-who img {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 0.5px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(23 23 23 / 0.16);
}
.dh-rwall-who > span {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}
.dh-rwall-who strong {
  overflow: hidden;
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dh-rwall-who small {
  color: var(--dh-faint, #8a8a8a);
  font-size: 12px;
  line-height: 16px;
}
.dh-rwall-who svg {
  flex: none;
  align-self: flex-start;
  color: var(--dh-faint, #8a8a8a);
  transition: color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-rwall-text {
  color: var(--dh-muted, #5c5c5c);
  font-size: 14px;
  line-height: 21px;
  letter-spacing: -0.005em;
  text-wrap: pretty;
}
.dh-rwall-text b {
  color: var(--dh-fg, #171717);
  font-weight: 500;
}
@media (hover: hover) {
  .dh-rwall-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 0 0.5px var(--dh-edge, #d6d6d2), 0 1px 2px rgb(23 23 23 / 0.1), 0 10px 16px -10px rgb(23 23 23 / 0.28);
  }
  .dh-rwall-card:hover .dh-rwall-who svg { color: var(--dh-fg, #171717); }
}
@container (max-width: 760px) {
  .dh-rwall-list { columns: 2; }
}
@container (max-width: 480px) {
  .dh-rwall { padding: 48px 20px; }
  .dh-rwall h2 { font-size: 28px; }
  .dh-rwall-head { flex-direction: column; align-items: flex-start; }
  .dh-rwall-list { columns: 1; }
  .dh-rwall-list li:nth-child(n + 7) { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .dh-rwall-card, .dh-rwall-more { transition: none; }
}`,
    react: `import "./review-wall.css";

const reviews = [
  { name: "Mara Lindqvist", handle: "maralind", avatar: "/blocks/dash-face-1.jpg", text: "Set it up on Friday, shipped on Monday. I did not open the docs once.", mark: "shipped on Monday", href: "#" },
  { name: "Theo Okafor", handle: "theobuilds", avatar: "/blocks/dash-face-2.jpg", text: "The first tool this year that my whole team agreed on.", mark: "my whole team agreed on", href: "#" },
  { name: "Ines Carvalho", handle: "inescodes", avatar: "/blocks/dash-face-3.jpg", text: "Cut our release notes from an afternoon to about ten minutes. The summaries read like a person wrote them.", mark: "about ten minutes", href: "#" },
  { name: "Jonas Weber", handle: "jonasw", avatar: "/blocks/dash-face-4.jpg", text: "Quiet, fast, and it stays out of the way. More of this please.", mark: "stays out of the way", href: "#" },
  { name: "Priya Raman", handle: "priyaships", avatar: "/blocks/dash-face-5.jpg", text: "I keep waiting for the catch. Three months in, still none.", mark: "still none", href: "#" },
  { name: "Caleb Stone", handle: "calebstone", avatar: "/blocks/dash-face-6.jpg", text: "Moved four projects over in a weekend. Nothing broke, which never happens.", mark: "Nothing broke", href: "#" },
  { name: "Yuki Tanaka", handle: "yukit", avatar: "/blocks/dash-face-7.jpg", text: "The keyboard shortcuts alone are worth it.", mark: "worth it", href: "#" },
  { name: "Amara Diallo", handle: "amarad", avatar: "/blocks/dash-face-8.jpg", text: "Support answered in six minutes, on a Sunday, with the actual fix.", mark: "six minutes", href: "#" },
  { name: "Felix Moreau", handle: "felixmoreau", avatar: "/blocks/bento-avatar-1.jpg", text: "Finally something that looks as good in dark mode as it does in light.", mark: "as good in dark mode", href: "#" },
  { name: "Noor Haddad", handle: "noorh", avatar: "/blocks/bento-avatar-2.jpg", text: "We replaced three tools with this one and the bill went down.", mark: "the bill went down", href: "#" },
  { name: "Sam Whitaker", handle: "samwhit", avatar: "/blocks/bento-avatar-3.jpg", text: "Bookmarked, starred, told the group chat.", mark: "told the group chat", href: "#" },
  { name: "Lena Fischer", handle: "lenaf", avatar: "/blocks/bento-avatar-4.jpg", text: "It does one thing and does it properly. Rare.", mark: "does it properly", href: "#" },
];

function Review({ review, hidden }) {
  const found = review.mark ? review.text.indexOf(review.mark) : -1;
  const before = found < 0 ? review.text : review.text.slice(0, found);
  const after = found < 0 ? "" : review.text.slice(found + review.mark.length);
  return (
    <a className="dh-rwall-card" href={review.href} tabIndex={hidden ? -1 : undefined}>
      <span className="dh-rwall-who">
        <img src={review.avatar} alt="" width="36" height="36" />
        <span>
          <strong>{review.name}</strong>
          <small>@{review.handle}</small>
        </span>
        <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden>
          <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" />
        </svg>
      </span>
      <span className="dh-rwall-text">
        {before}
        {review.mark && found >= 0 && <b>{review.mark}</b>}
        {after}
      </span>
    </a>
  );
}

export function ReviewWall({ items = reviews }) {
  return (
    <section className="dh-rwall">
      <div className="dh-rwall-head">
        <div>
          <h2>Kind words</h2>
          <p>What people said in the first week. Each one opens the post it came from.</p>
        </div>
        <a className="dh-rwall-more" href="#">Read them all</a>
      </div>
      <ul className="dh-rwall-list">
        {items.map((review) => (
          <li key={review.handle}>
            <Review review={review} />
          </li>
        ))}
      </ul>
    </section>
  );
}`,
  },
  {
    slug: 'footer-glow',
    name: 'Footer with glow',
    group: 'Blocks',
    kind: 'block',
    description: 'A dark, rounded closing panel lit from below in your colour: a last pitch with an email field, the brand and three short columns of links.',
    hasAccent: true,
    html: `<footer class="dh-footer">
  <div class="dh-footer-panel">
    <div class="dh-footer-pitch">
      <h2>Start your next project on time.</h2>
      <form action="#">
        <input type="email" name="email" placeholder="Email address" aria-label="Email address" required />
        <button type="submit">Get started</button>
      </form>
    </div>
    <div class="dh-footer-grid">
      <div class="dh-footer-brand">
        <a href="#" aria-label="Logoipsum"><svg role="img" aria-label="Logoipsum" viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg" fill="none"><g><path fill="currentColor" d="M201.495 9.38013H211.275L220.377 25.0806L229.509 9.38013H239.288V30H234.693V9.58633L222.822 30H217.961L206.061 9.58633V30H201.495V9.38013ZM172.037 21.9877C168.561 21.9877 165.763 19.1893 165.763 15.6839C165.763 12.208 168.561 9.38013 172.037 9.38013H198.696V13.9754H172.037C171.095 13.9754 170.329 14.7413 170.329 15.6839C170.329 16.656 171.095 17.4219 172.037 17.4219H192.392C195.868 17.4219 198.696 20.2203 198.696 23.7256C198.696 27.2015 195.868 30 192.392 30H165.763V25.4341H192.392C193.335 25.4341 194.1 24.6682 194.1 23.7256C194.1 22.7535 193.335 21.9877 192.392 21.9877H172.037ZM155.34 9.38013C159.758 9.38013 163.352 12.9739 163.352 17.4219C163.352 21.8404 159.758 25.4341 155.34 25.4341H134.72V30H130.154V9.38013H155.34ZM155.31 20.8388C157.225 20.8388 158.757 19.3071 158.757 17.4219C158.757 15.5072 157.225 13.9754 155.31 13.9754H134.72V20.8388H155.31ZM105.592 13.9754C102.41 13.9754 99.8477 16.5382 99.8477 19.69C99.8477 22.8714 102.41 25.4341 105.592 25.4341H122.618V21.8404H105.15V17.2746H127.213V30H105.592C99.8772 30 95.2819 25.4047 95.2819 19.69C95.2819 14.0049 99.8772 9.38013 105.592 9.38013H127.213V13.9754H105.592ZM65.7168 30V9.38013H70.2826V25.4341H93.3474V30H65.7168Z"/></g><g><path fill="currentColor" d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z"/></g></svg></a>
        <p>Planning for teams that build things meant to last.</p>
      </div>
      <div>
        <h3>Product</h3>
        <a href="#">Overview</a>
        <a href="#">Timeline</a>
        <a href="#">Reports</a>
        <a href="#">Changelog</a>
      </div>
      <div>
        <h3>Company</h3>
        <a href="#">About</a>
        <a href="#">Customers</a>
        <a href="#">Careers</a>
        <a href="#">Contact</a>
      </div>
      <div>
        <h3>Legal</h3>
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Security</a>
      </div>
    </div>
    <div class="dh-footer-base">
      <small>© 2026 Logoipsum Inc.</small>
      <nav aria-label="Social">
        <a href="#">X</a>
        <a href="#">GitHub</a>
        <a href="#">LinkedIn</a>
      </nav>
    </div>
  </div>
</footer>`,
    css: `.dh-footer {
  container-type: inline-size;
  padding: 16px;
  background: var(--dh-bg, #fff);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
}
.dh-footer-panel {
  --glow: var(--dh-accent, #2563ff);
  padding: 0 48px;
  overflow: hidden;
  border-radius: 20px;
  background:
    radial-gradient(70% 90% at 50% 135%, color-mix(in srgb, var(--glow) 80%, transparent), transparent 70%),
    #0c0c0e;
  color: #fff;
}
.dh-footer a {
  color: inherit;
  text-decoration: none;
}
.dh-footer :is(h2, h3, p) {
  margin: 0;
}

.dh-footer-pitch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 48px 0;
}
.dh-footer h2 {
  font-size: 28px;
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.dh-footer form {
  display: flex;
  flex: none;
  width: 320px;
  padding: 4px;
  border-radius: 10px;
  background: rgb(255 255 255 / 0.08);
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-footer form:focus-within {
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.4);
}
.dh-footer input {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 8px 0 10px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  outline: none;
}
.dh-footer input::placeholder {
  color: rgb(255 255 255 / 0.45);
}
.dh-footer button {
  flex: none;
  height: 30px;
  padding: 0 12px;
  border: 0;
  border-radius: 7px;
  background: #fff;
  color: #111;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-footer button:active {
  transform: scale(0.96);
}
.dh-footer :is(a, button):focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

.dh-footer-grid {
  display: grid;
  grid-template-columns: 1fr repeat(3, 150px);
  gap: 24px;
  padding: 40px 0 56px;
  border-top: 1px solid rgb(255 255 255 / 0.08);
}
.dh-footer-grid > div {
  display: grid;
  align-content: start;
  gap: 8px;
}
.dh-footer h3 {
  margin-bottom: 4px;
  color: rgb(255 255 255 / 0.45);
  font-size: 12px;
  font-weight: 400;
}
.dh-footer-grid a,
.dh-footer-base a {
  width: fit-content;
  color: rgb(255 255 255 / 0.8);
  transition: color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-footer-brand svg {
  display: block;
  width: auto;
  height: 20px;
  margin-bottom: 6px;
}
.dh-footer-brand p {
  max-width: 230px;
  color: rgb(255 255 255 / 0.55);
}
.dh-footer-base {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 28px;
  color: rgb(255 255 255 / 0.5);
  font-size: 12px;
}
.dh-footer-base small {
  font-size: inherit;
}
.dh-footer-base nav {
  display: flex;
  gap: 20px;
}
@media (hover: hover) {
  .dh-footer-grid a:hover,
  .dh-footer-base a:hover {
    color: #fff;
  }
}

@container (max-width: 760px) {
  .dh-footer-panel { padding: 0 20px; }
  .dh-footer-pitch { flex-direction: column; align-items: stretch; gap: 20px; padding: 36px 0; }
  .dh-footer form { width: auto; }
  .dh-footer-grid { grid-template-columns: 1fr 1fr 1fr; padding: 32px 0 40px; }
  .dh-footer-brand { grid-column: 1 / -1; margin-bottom: 8px; }
  .dh-footer input, .dh-footer button { height: 40px; }
  .dh-footer input { font-size: 16px; }
}`,
    react: `import "./footer-glow.css";

const columns = [
  { title: "Product", links: ["Overview", "Timeline", "Reports", "Changelog"] },
  { title: "Company", links: ["About", "Customers", "Careers", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security"] },
];

function Logo() {
  return (
    <svg aria-hidden viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg" fill="none"><g><path fill="currentColor" d="M201.495 9.38013H211.275L220.377 25.0806L229.509 9.38013H239.288V30H234.693V9.58633L222.822 30H217.961L206.061 9.58633V30H201.495V9.38013ZM172.037 21.9877C168.561 21.9877 165.763 19.1893 165.763 15.6839C165.763 12.208 168.561 9.38013 172.037 9.38013H198.696V13.9754H172.037C171.095 13.9754 170.329 14.7413 170.329 15.6839C170.329 16.656 171.095 17.4219 172.037 17.4219H192.392C195.868 17.4219 198.696 20.2203 198.696 23.7256C198.696 27.2015 195.868 30 192.392 30H165.763V25.4341H192.392C193.335 25.4341 194.1 24.6682 194.1 23.7256C194.1 22.7535 193.335 21.9877 192.392 21.9877H172.037ZM155.34 9.38013C159.758 9.38013 163.352 12.9739 163.352 17.4219C163.352 21.8404 159.758 25.4341 155.34 25.4341H134.72V30H130.154V9.38013H155.34ZM155.31 20.8388C157.225 20.8388 158.757 19.3071 158.757 17.4219C158.757 15.5072 157.225 13.9754 155.31 13.9754H134.72V20.8388H155.31ZM105.592 13.9754C102.41 13.9754 99.8477 16.5382 99.8477 19.69C99.8477 22.8714 102.41 25.4341 105.592 25.4341H122.618V21.8404H105.15V17.2746H127.213V30H105.592C99.8772 30 95.2819 25.4047 95.2819 19.69C95.2819 14.0049 99.8772 9.38013 105.592 9.38013H127.213V13.9754H105.592ZM65.7168 30V9.38013H70.2826V25.4341H93.3474V30H65.7168Z"/></g><g><path fill="currentColor" d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z"/></g></svg>
  );
}

export function FooterGlow({ onSubmit }) {
  return (
    <footer className="dh-footer">
      <div className="dh-footer-panel">
        <div className="dh-footer-pitch">
          <h2>Start your next project on time.</h2>
          <form onSubmit={onSubmit}>
            <input type="email" name="email" placeholder="Email address" aria-label="Email address" required />
            <button type="submit">Get started</button>
          </form>
        </div>
        <div className="dh-footer-grid">
          <div className="dh-footer-brand">
            <a href="/" aria-label="Logoipsum"><Logo /></a>
            <p>Planning for teams that build things meant to last.</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <a key={link} href="#">{link}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="dh-footer-base">
          <small>© 2026 Logoipsum Inc.</small>
          <nav aria-label="Social">
            <a href="#">X</a>
            <a href="#">GitHub</a>
            <a href="#">LinkedIn</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}`,
  },
  {
    slug: 'email-dither',
    name: 'Dithered sign-in email',
    group: 'Emails',
    kind: 'block',
    fit: 480,
    description: 'The sign-in email this site sends: a dithered blue header, one button and a short note.',
    hasAccent: false,
    html: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="400" cellpadding="0" cellspacing="0" style="width:100%;max-width:400px;border:1px solid #e3e3e0;border-radius:10px;overflow:hidden;background:#ffffff;">
        <tr>
          <td height="96" valign="top" bgcolor="#1647d6" background="/emails/dither-header.png" style="height:76px;padding:20px 24px 0;background:#1647d6 url(/emails/dither-header.png) center top / 100% 96px no-repeat;">
            <img src="/emails/logo-white.png" width="114" height="20" alt="Logoipsum" style="display:block;border:0;" />
          </td>
        </tr>
        <tr>
          <td style="padding:12px 24px 24px;">
            <h1 style="margin:0 0 4px;font-size:16px;line-height:24px;font-weight:500;letter-spacing:-0.02em;color:#171717;">Sign in to Logoipsum</h1>
            <p style="margin:0 0 20px;font-size:13px;line-height:20px;color:#5c5c5c;">Use the button below to sign in. It works once and expires in 15 minutes.</p>
            <a href="https://example.com/sign-in?token=abc123" style="display:inline-block;padding:7px 14px;border:1px solid #1647d6;border-radius:7px;background:#2563ff;color:#ffffff;font-size:13px;line-height:18px;font-weight:500;letter-spacing:-0.01em;text-decoration:none;">Sign in to Logoipsum</a>
            <p style="margin:20px 0 0;padding-top:16px;border-top:1px solid #e3e3e0;font-size:12px;line-height:18px;color:#8a8a8a;">If you did not ask for this, you can ignore this email.</p>
          </td>
        </tr>
      </table>
      <p style="margin:16px 0 0;font-size:11px;line-height:16px;color:#8a8a8a;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">Logoipsum · 100 Example Street, Springfield</p>
    </td>
  </tr>
</table>`,
    htmlFile: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>Your sign-in link</title>
  </head>
  <body style="margin:0;padding:0;background:#ffffff;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="400" cellpadding="0" cellspacing="0" style="width:100%;max-width:400px;border:1px solid #e3e3e0;border-radius:10px;overflow:hidden;background:#ffffff;">
            <tr>
              <td height="96" valign="top" bgcolor="#1647d6" background="https://designs.here/emails/dither-header.png" style="height:76px;padding:20px 24px 0;background:#1647d6 url(https://designs.here/emails/dither-header.png) center top / 100% 96px no-repeat;">
                <img src="https://designs.here/emails/logo-white.png" width="114" height="20" alt="Logoipsum" style="display:block;border:0;" />
              </td>
            </tr>
            <tr>
              <td style="padding:12px 24px 24px;">
                <h1 style="margin:0 0 4px;font-size:16px;line-height:24px;font-weight:500;letter-spacing:-0.02em;color:#171717;">Sign in to Logoipsum</h1>
                <p style="margin:0 0 20px;font-size:13px;line-height:20px;color:#5c5c5c;">Use the button below to sign in. It works once and expires in 15 minutes.</p>
                <a href="https://example.com/sign-in?token=abc123" style="display:inline-block;padding:7px 14px;border:1px solid #1647d6;border-radius:7px;background:#2563ff;color:#ffffff;font-size:13px;line-height:18px;font-weight:500;letter-spacing:-0.01em;text-decoration:none;">Sign in to Logoipsum</a>
                <p style="margin:20px 0 0;padding-top:16px;border-top:1px solid #e3e3e0;font-size:12px;line-height:18px;color:#8a8a8a;">If you did not ask for this, you can ignore this email.</p>
              </td>
            </tr>
          </table>
          <p style="margin:16px 0 0;font-size:11px;line-height:16px;color:#8a8a8a;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">Logoipsum · 100 Example Street, Springfield</p>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    css: '',
    react: `import { Body, Button, Container, Head, Heading, Html, Img, Preview, Section, Text } from "@react-email/components";

const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const images = "https://designs.here/emails";

export function DitherSignInEmail({ link = "https://example.com/sign-in?token=abc123", minutes = 15 }) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{"Your sign-in link. It expires in " + minutes + " minutes."}</Preview>
      <Body style={{ margin: 0, padding: "32px 16px", background: "#ffffff", fontFamily: font }}>
        <Container style={{ width: "100%", maxWidth: 400, border: "1px solid #e3e3e0", borderRadius: 10, overflow: "hidden", background: "#ffffff" }}>
          <Section style={{ height: 96, background: "#1647d6 url(" + images + "/dither-header.png) center top / 100% 96px no-repeat" }}>
            <Img src={images + "/logo-white.png"} width={114} height={20} alt="Logoipsum" style={{ display: "block", margin: "20px 24px 56px" }} />
          </Section>
          <Section style={{ padding: "12px 24px 24px" }}>
            <Heading style={{ margin: "0 0 4px", fontSize: 16, lineHeight: "24px", fontWeight: 500, letterSpacing: "-0.02em", color: "#171717" }}>
              Sign in to Logoipsum
            </Heading>
            <Text style={{ margin: "0 0 20px", fontSize: 13, lineHeight: "20px", color: "#5c5c5c" }}>
              Use the button below to sign in. It works once and expires in {minutes} minutes.
            </Text>
            <Button href={link} style={{ padding: "7px 14px", border: "1px solid #1647d6", borderRadius: 7, background: "#2563ff", color: "#ffffff", fontSize: 13, lineHeight: "18px", fontWeight: 500, letterSpacing: "-0.01em", textDecoration: "none" }}>
              Sign in to Logoipsum
            </Button>
            <Text style={{ margin: "20px 0 0", paddingTop: 16, borderTop: "1px solid #e3e3e0", fontSize: 12, lineHeight: "18px", color: "#8a8a8a" }}>
              If you did not ask for this, you can ignore this email.
            </Text>
          </Section>
        </Container>
        <Text style={{ margin: "16px 0 0", fontSize: 11, lineHeight: "16px", color: "#8a8a8a", textAlign: "center", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>
          Logoipsum · 100 Example Street, Springfield
        </Text>
      </Body>
    </Html>
  );
}

export default DitherSignInEmail;`,
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    group: 'Forms',
    description: 'A multi-line input that grows as you type, in a small card with a send button. A counter keeps track of the characters and turns amber, then red, as the limit gets close.',
    hasAccent: true,
    html: `<div class="dh-area">
  <label>
    <span>Project details</span>
    <textarea rows="3" maxlength="280" placeholder="Tell us what you have in mind">We need a new site for our studio, with a small shop for prints.</textarea>
  </label>
  <footer>
    <small aria-live="polite"><b>64</b> / 280</small>
    <button type="button">Send brief</button>
  </footer>
</div>`,
    css: `/* A multi-line input that grows as you type, in a small card with a character
   counter and a send button. The counter turns amber, then red, near the limit. */
.dh-area {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  display: grid;
  width: 23em;
  max-width: 100%;
  overflow: hidden;
  border-radius: 0.9em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-size: 1em;
  line-height: 1.5;
  text-align: left;
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-area:has(textarea:focus-visible) {
  box-shadow:
    0 0 0 2px var(--dh-faint, #8a8a8a),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
}
.dh-area label {
  display: grid;
  padding: 0.85em 1em 0.6em;
}
.dh-area label span {
  color: var(--dh-faint, #8a8a8a);
  font-size: 0.8em;
  line-height: 1.4;
}
.dh-area textarea {
  field-sizing: content;
  min-height: 4.5em;
  max-height: 12em;
  margin-top: 0.2em;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  letter-spacing: -0.005em;
  outline: none;
  resize: none;
}
.dh-area textarea::placeholder {
  color: var(--dh-faint, #8a8a8a);
}
.dh-area footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.55em 0.6em 0.55em 1em;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, var(--dh-raised, #fff));
}
.dh-area small {
  color: var(--dh-faint, #8a8a8a);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.78em;
  font-variant-numeric: tabular-nums;
}
.dh-area small b {
  color: var(--dh-muted, #5c5c5c);
  font-weight: inherit;
  transition: color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-area[data-near] small b {
  color: #b87503;
}
.dh-area[data-full] small b {
  color: #d92d20;
}
.dh-area button {
  height: 2.15em;
  padding: 0 0.85em;
  border: 0;
  border-radius: 0.55em;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  font: inherit;
  font-size: 0.92em;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-area button:active {
  transform: scale(0.97);
}
.dh-area button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
@media (pointer: coarse) {
  .dh-area textarea {
    font-size: max(1em, 16px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-area,
  .dh-area small b,
  .dh-area button {
    transition: none;
  }
}`,
    js: `/* Counts the characters, and grows the box where the browser cannot do it alone. */
document.querySelectorAll(".dh-area").forEach((field) => {
  const area = field.querySelector("textarea");
  const count = field.querySelector("small b");
  const limit = Number(area.getAttribute("maxlength"));
  const grows = CSS.supports("field-sizing", "content");
  const update = () => {
    const used = area.value.length;
    count.textContent = used;
    field.toggleAttribute("data-near", used >= limit * 0.9 && used < limit);
    field.toggleAttribute("data-full", used >= limit);
    if (grows) return;
    area.style.height = "auto";
    area.style.height = area.scrollHeight + "px";
  };
  area.addEventListener("input", update);
  update();
});`,
    react: `import { useLayoutEffect, useRef, useState } from "react";
import "./textarea.css";

/* A multi-line input that grows with its text, with a character counter and
   a send button under it.

   <Textarea label="Project details" limit={280} action="Send brief" value={text} onChange={setText} onSend={send} /> */
export function Textarea({ label, limit = 280, value, onChange, action = "Send", onSend, ...props }) {
  const area = useRef(null);
  const used = value.length;

  /* Grows the box where the browser cannot do it alone. */
  useLayoutEffect(() => {
    if (CSS.supports("field-sizing", "content")) return;
    area.current.style.height = "auto";
    area.current.style.height = area.current.scrollHeight + "px";
  }, [value]);

  return (
    <div
      className="dh-area"
      data-near={used >= limit * 0.9 && used < limit ? "" : undefined}
      data-full={used >= limit ? "" : undefined}
    >
      <label>
        <span>{label}</span>
        <textarea
          ref={area}
          rows={3}
          maxLength={limit}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          {...props}
        />
      </label>
      <footer>
        <small aria-live="polite">
          <b>{used}</b> / {limit}
        </small>
        <button type="button" onClick={onSend}>
          {action}
        </button>
      </footer>
    </div>
  );
}

export function Example() {
  const [text, setText] = useState("We need a new site for our studio, with a small shop for prints.");
  return (
    <Textarea
      label="Project details"
      limit={280}
      action="Send brief"
      placeholder="Tell us what you have in mind"
      value={text}
      onChange={setText}
    />
  );
}`,
  },
  {
    slug: 'select',
    name: 'Select',
    group: 'Forms',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'A select with a search box and grouped options that picks one option or several. Type to filter, move with the arrow keys, press Enter to choose and Escape to close.',
    hasAccent: true,
    html: `<section class="dh-select-card">
  <h3>Request a quote</h3>
  <div class="dh-select-row">
    <div class="dh-select">
      <span id="dh-select-service-label">Service</span>
      <button type="button" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="dh-select-service-label dh-select-service-value">
        <span id="dh-select-service-value" data-placeholder="Choose a service">Website design</span>
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.500 6 7.500l3-3" /></svg>
      </button>
      <div class="dh-select-menu">
        <label>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7 2a5 5 0 0 1 3.960 8.050l2.750 2.740a.75.75 0 1 1-1.060 1.060l-2.750-2.740A5 5 0 1 1 7 2Zm0 1.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7Z" /></svg>
          <input type="text" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="dh-select-service-list" aria-label="Search services" placeholder="Search…" autocomplete="off" />
        </label>
        <div role="listbox" id="dh-select-service-list" aria-labelledby="dh-select-service-label">
          <div role="group" aria-labelledby="dh-select-service-group-1">
            <p id="dh-select-service-group-1">Design</p>
            <div role="option" aria-selected="false">Brand identity</div>
            <div role="option" aria-selected="true">Website design</div>
            <div role="option" aria-selected="false">Illustration</div>
          </div>
          <div role="group" aria-labelledby="dh-select-service-group-2">
            <p id="dh-select-service-group-2">Build</p>
            <div role="option" aria-selected="false">Website build</div>
            <div role="option" aria-selected="false">Online shop</div>
            <div role="option" aria-selected="false">Web app</div>
          </div>
          <div role="group" aria-labelledby="dh-select-service-group-3">
            <p id="dh-select-service-group-3">Care</p>
            <div role="option" aria-selected="false">Hosting</div>
            <div role="option" aria-selected="false">Maintenance</div>
          </div>
          <p class="dh-select-empty" hidden>No matches</p>
        </div>
      </div>
    </div>
    <div class="dh-select" data-open>
      <span id="dh-select-extras-label">Extras</span>
      <button type="button" aria-haspopup="listbox" aria-expanded="true" aria-labelledby="dh-select-extras-label dh-select-extras-value">
        <span id="dh-select-extras-value" data-placeholder="Choose extras">Copywriting, Analytics</span>
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.500 6 7.500l3-3" /></svg>
      </button>
      <div class="dh-select-menu">
        <label>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7 2a5 5 0 0 1 3.960 8.050l2.750 2.740a.75.75 0 1 1-1.060 1.060l-2.750-2.740A5 5 0 1 1 7 2Zm0 1.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7Z" /></svg>
          <input type="text" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="dh-select-extras-list" aria-label="Search extras" placeholder="Search…" autocomplete="off" />
        </label>
        <div role="listbox" id="dh-select-extras-list" aria-labelledby="dh-select-extras-label" aria-multiselectable="true">
          <div role="group" aria-labelledby="dh-select-extras-group-1">
            <p id="dh-select-extras-group-1">Content</p>
            <div role="option" aria-selected="true">Copywriting</div>
            <div role="option" aria-selected="false">Photography</div>
          </div>
          <div role="group" aria-labelledby="dh-select-extras-group-2">
            <p id="dh-select-extras-group-2">Growth</p>
            <div role="option" aria-selected="false">Search set-up</div>
            <div role="option" aria-selected="true">Analytics</div>
            <div role="option" aria-selected="false">Newsletter</div>
          </div>
          <p class="dh-select-empty" hidden>No matches</p>
        </div>
      </div>
    </div>
  </div>
  <footer>
    <span>Most projects start within two weeks.</span>
    <button type="button">Continue</button>
  </footer>
</section>`,
    css: `/* A select with a search box and grouped options, shown in a small form card.
   The same piece picks one option or several: add aria-multiselectable="true"
   to the list for several. Add data-open to the outer element to show the menu. */
.dh-select-card {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  width: 440px;
  max-width: 100%;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
/* Room for the open menu in a preview. Not needed on a real page. */
.dh-select-card:has(.dh-select[data-open]) {
  margin-bottom: 176px;
}
.dh-select-card h3 {
  margin: 0;
  padding: 14px 16px 12px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: -0.015em;
}
.dh-select-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  padding: 0 16px 16px;
}
.dh-select-card footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 10px 10px 16px;
  border-top: 1px solid var(--line);
  border-radius: 0 0 14px 14px;
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, var(--dh-raised, #fff));
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
}
.dh-select-card footer button {
  flex: none;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-select-card footer button:active {
  transform: scale(0.97);
}
.dh-select-card footer button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}

.dh-select {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 5px;
  min-width: 0;
  color: var(--dh-fg, #171717);
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-select > span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 11px;
  line-height: 16px;
}
.dh-select > button {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  height: 32px;
  padding: 0 8px 0 10px;
  border: 0;
  border-radius: 7px;
  background: var(--dh-well, #ededeb);
  color: inherit;
  font: inherit;
  text-align: left;
  outline: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-select > button:focus-visible,
.dh-select[data-open] > button {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-select > button span {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dh-select > button span[data-empty] {
  color: var(--dh-faint, #8a8a8a);
}
.dh-select > button svg {
  flex: none;
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--dh-faint, #8a8a8a);
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: rotate 250ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-select[data-open] > button svg {
  rotate: 180deg;
}
/* The menu grows out of the field and fades away faster than it came. */
.dh-select-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 10;
  width: 100%;
  min-width: 180px;
  border-radius: 10px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent),
    0 14px 28px -14px color-mix(in srgb, var(--dh-fg, #171717) 28%, transparent);
  transform-origin: top;
  visibility: hidden;
  opacity: 0;
  scale: 0.97;
  transition:
    opacity 120ms cubic-bezier(0.23, 1, 0.32, 1),
    scale 120ms cubic-bezier(0.23, 1, 0.32, 1),
    visibility 0s 120ms;
}
.dh-select[data-open] .dh-select-menu {
  visibility: visible;
  opacity: 1;
  scale: 1;
  transition:
    opacity 150ms cubic-bezier(0.23, 1, 0.32, 1),
    scale 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-select-menu label {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 10px;
  border-bottom: 1px solid var(--line);
}
.dh-select-menu label svg {
  flex: none;
  width: 12px;
  height: 12px;
  fill: var(--dh-faint, #8a8a8a);
}
.dh-select-menu input {
  flex: 1;
  width: 0;
  height: 32px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  outline: none;
}
.dh-select-menu input::placeholder {
  color: var(--dh-faint, #8a8a8a);
}
.dh-select [role="listbox"] {
  position: relative;
  max-height: 212px;
  padding: 4px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.dh-select [role="group"] p {
  margin: 0;
  padding: 6px 8px 2px;
  color: var(--dh-faint, #8a8a8a);
  font-size: 11px;
  line-height: 16px;
}
.dh-select [role="option"] {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  margin-top: 1px;
  padding: 0 8px;
  border-radius: 6px;
  color: var(--dh-muted, #5c5c5c);
  letter-spacing: -0.005em;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-select [hidden] {
  display: none;
}
/* The option under the pointer or the arrow keys. */
.dh-select [role="option"][data-active] {
  background: color-mix(in srgb, var(--dh-fg, #171717) 5%, transparent);
  color: var(--dh-fg, #171717);
}
/* With one choice, the chosen option is tinted with the accent. */
.dh-select [role="listbox"]:not([aria-multiselectable]) [aria-selected="true"] {
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: color-mix(in srgb, var(--accent) 80%, var(--dh-fg, #171717));
}
/* With several, each option has a box that fills when chosen. */
.dh-select [aria-multiselectable] [role="option"]::before {
  content: "";
  flex: none;
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: var(--dh-raised, #fff) center / 10px no-repeat;
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--dh-fg, #171717) 16%, transparent),
    0 1px 1px color-mix(in srgb, var(--dh-fg, #171717) 8%, transparent);
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-select [aria-multiselectable] [aria-selected="true"] {
  color: var(--dh-fg, #171717);
}
.dh-select [aria-multiselectable] [aria-selected="true"]::before {
  background-color: var(--accent);
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.500 6.300 5 8.700l4.500-5.200' fill='none' stroke='%23fff' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"),
    linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  background-size: 10px, auto;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000);
}
.dh-select-empty {
  margin: 0;
  padding: 14px 8px;
  color: var(--dh-faint, #8a8a8a);
  font-size: 12px;
  text-align: center;
}
@media (pointer: coarse) {
  .dh-select > button,
  .dh-select [role="option"] {
    height: 44px;
  }
  .dh-select-menu input {
    height: 44px;
    font-size: 16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-select-menu,
  .dh-select[data-open] .dh-select-menu {
    scale: 1;
    transition: opacity 150ms, visibility 0s;
  }
  .dh-select > button svg,
  .dh-select-card footer button {
    transition: none;
  }
}`,
    js: `/* Opens the menu, filters it as you type and moves through it with the
   arrow keys. Enter chooses, Escape closes. */
let dhSelectCount = 0;

document.querySelectorAll(".dh-select").forEach((root) => {
  const button = root.querySelector("button");
  const value = button.querySelector("span");
  const search = root.querySelector("input");
  const list = root.querySelector("[role=listbox]");
  const options = [...list.querySelectorAll("[role=option]")];
  const empty = root.querySelector(".dh-select-empty");
  const many = list.getAttribute("aria-multiselectable") === "true";
  let active = null;

  options.forEach((option) => {
    dhSelectCount += 1;
    option.id = option.id || "dh-select-option-" + dhSelectCount;
  });

  const chosen = (option) => option.getAttribute("aria-selected") === "true";
  const shown = () => options.filter((option) => !option.hidden);

  /* Marks one option as the one the keys act on, and keeps it in view. */
  const point = (option) => {
    if (active) active.removeAttribute("data-active");
    active = option || null;
    if (!active) return search.removeAttribute("aria-activedescendant");
    active.setAttribute("data-active", "");
    search.setAttribute("aria-activedescendant", active.id);
    const top = active.offsetTop;
    const bottom = top + active.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top - 6;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 6;
  };

  const write = () => {
    const names = options.filter(chosen).map((option) => option.textContent.trim());
    value.textContent = names.join(", ") || value.dataset.placeholder;
    value.toggleAttribute("data-empty", names.length === 0);
  };

  const filter = () => {
    const words = search.value.trim().toLowerCase();
    options.forEach((option) => {
      option.hidden = !option.textContent.toLowerCase().includes(words);
    });
    list.querySelectorAll("[role=group]").forEach((group) => {
      group.hidden = !group.querySelector("[role=option]:not([hidden])");
    });
    empty.hidden = shown().length > 0;
    point(shown()[0]);
  };

  const open = () => {
    root.setAttribute("data-open", "");
    button.setAttribute("aria-expanded", "true");
    search.value = "";
    filter();
    point(options.find(chosen) || shown()[0]);
    search.focus();
  };

  const close = (refocus) => {
    root.removeAttribute("data-open");
    button.setAttribute("aria-expanded", "false");
    if (refocus) button.focus();
  };

  const choose = (option) => {
    if (many) option.setAttribute("aria-selected", String(!chosen(option)));
    else options.forEach((other) => other.setAttribute("aria-selected", String(other === option)));
    write();
    if (!many) close(true);
  };

  button.addEventListener("click", () => (root.hasAttribute("data-open") ? close(true) : open()));
  search.addEventListener("input", filter);
  search.addEventListener("keydown", (event) => {
    const items = shown();
    const at = items.indexOf(active);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      point(items[(at + 1) % items.length]);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      point(items[(at - 1 + items.length) % items.length]);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (active) choose(active);
    } else if (event.key === "Escape") {
      close(true);
    } else if (event.key === "Tab") {
      close(false);
    }
  });
  list.addEventListener("pointermove", (event) => {
    const option = event.target.closest("[role=option]");
    if (option && option !== active) point(option);
  });
  list.addEventListener("click", (event) => {
    const option = event.target.closest("[role=option]");
    if (!option) return;
    choose(option);
    if (many) search.focus();
  });
  document.addEventListener("pointerdown", (event) => {
    if (!root.contains(event.target)) close(false);
  });

  write();
  if (root.hasAttribute("data-open")) point(options.find(chosen));
});`,
    react: `import { useEffect, useId, useRef, useState } from "react";
import "./select.css";

/* A select with a search box and grouped options. With multiple, value is a
   list and the menu stays open while you pick.

   <Select label="Service" groups={[{ label: "Design", options: ["Brand identity"] }]} value={value} onChange={setValue} /> */
export function Select({
  label,
  groups,
  value,
  onChange,
  multiple = false,
  placeholder = "Choose…",
  searchLabel = "Search",
  defaultOpen = false,
}) {
  const id = useId();
  const root = useRef(null);
  const button = useRef(null);
  const search = useRef(null);
  const list = useRef(null);
  const [open, setOpen] = useState(defaultOpen);
  const [words, setWords] = useState("");
  const [active, setActive] = useState(multiple ? null : value);

  const picked = multiple ? value : value ? [value] : [];
  const match = (option) => option.toLowerCase().includes(words.trim().toLowerCase());
  const shown = groups
    .map((group) => ({ ...group, options: group.options.filter(match) }))
    .filter((group) => group.options.length);
  const items = shown.flatMap((group) => group.options);
  const optionId = (option) => id + "-" + option.replace(/[^a-z0-9]+/gi, "-");

  const show = () => {
    setWords("");
    setActive(picked[0] ?? groups[0]?.options[0] ?? null);
    setOpen(true);
  };
  const hide = (refocus) => {
    setOpen(false);
    if (refocus) button.current.focus();
  };
  const choose = (option) => {
    if (multiple) {
      onChange(picked.includes(option) ? picked.filter((other) => other !== option) : [...picked, option]);
      search.current.focus();
    } else {
      onChange(option);
      hide(true);
    }
  };

  /* Focus goes to the search box when the menu opens by hand. */
  const opened = useRef(defaultOpen);
  useEffect(() => {
    if (open && !opened.current) search.current.focus();
    opened.current = open;
  }, [open]);

  /* A press anywhere else closes the menu. */
  useEffect(() => {
    const away = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, []);

  /* Keeps the option the keys act on in view. */
  useEffect(() => {
    const option = active && document.getElementById(optionId(active));
    if (!option || !open) return;
    const box = list.current;
    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;
    if (top < box.scrollTop) box.scrollTop = top - 6;
    else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight + 6;
  }, [active, open]);

  const keys = (event) => {
    const at = items.indexOf(active);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(items[(at + 1) % items.length] ?? null);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(items[(at - 1 + items.length) % items.length] ?? null);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (items.includes(active)) choose(active);
    } else if (event.key === "Escape") {
      hide(true);
    } else if (event.key === "Tab") {
      hide(false);
    }
  };

  return (
    <div className="dh-select" ref={root} data-open={open ? "" : undefined}>
      <span id={id + "-label"}>{label}</span>
      <button
        type="button"
        ref={button}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={id + "-label " + id + "-value"}
        onClick={() => (open ? hide(true) : show())}
      >
        <span id={id + "-value"} data-empty={picked.length ? undefined : ""}>
          {picked.join(", ") || placeholder}
        </span>
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 4.500 6 7.500l3-3" />
        </svg>
      </button>
      <div className="dh-select-menu">
        <label>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M7 2a5 5 0 0 1 3.960 8.050l2.750 2.740a.75.75 0 1 1-1.060 1.060l-2.750-2.740A5 5 0 1 1 7 2Zm0 1.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7Z" />
          </svg>
          <input
            type="text"
            ref={search}
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls={id + "-list"}
            aria-activedescendant={items.includes(active) ? optionId(active) : undefined}
            aria-label={searchLabel}
            placeholder="Search…"
            autoComplete="off"
            value={words}
            onChange={(event) => {
              setWords(event.target.value);
              const next = groups.flatMap((group) => group.options);
              const typed = event.target.value.trim().toLowerCase();
              setActive(next.find((option) => option.toLowerCase().includes(typed)) ?? null);
            }}
            onKeyDown={keys}
          />
        </label>
        <div
          role="listbox"
          id={id + "-list"}
          ref={list}
          aria-labelledby={id + "-label"}
          aria-multiselectable={multiple || undefined}
        >
          {shown.map((group) => (
            <div role="group" aria-labelledby={optionId(group.label) + "-group"} key={group.label}>
              <p id={optionId(group.label) + "-group"}>{group.label}</p>
              {group.options.map((option) => (
                <div
                  role="option"
                  id={optionId(option)}
                  key={option}
                  aria-selected={picked.includes(option)}
                  data-active={option === active ? "" : undefined}
                  onPointerMove={() => setActive(option)}
                  onClick={() => choose(option)}
                >
                  {option}
                </div>
              ))}
            </div>
          ))}
          {items.length === 0 && <p className="dh-select-empty">No matches</p>}
        </div>
      </div>
    </div>
  );
}

const services = [
  { label: "Design", options: ["Brand identity", "Website design", "Illustration"] },
  { label: "Build", options: ["Website build", "Online shop", "Web app"] },
  { label: "Care", options: ["Hosting", "Maintenance"] },
];

const extras = [
  { label: "Content", options: ["Copywriting", "Photography"] },
  { label: "Growth", options: ["Search set-up", "Analytics", "Newsletter"] },
];

export function Example() {
  const [service, setService] = useState("Website design");
  const [chosen, setChosen] = useState(["Copywriting", "Analytics"]);
  return (
    <section className="dh-select-card">
      <h3>Request a quote</h3>
      <div className="dh-select-row">
        <Select
          label="Service"
          placeholder="Choose a service"
          searchLabel="Search services"
          groups={services}
          value={service}
          onChange={setService}
        />
        <Select
          label="Extras"
          placeholder="Choose extras"
          searchLabel="Search extras"
          groups={extras}
          value={chosen}
          onChange={setChosen}
          multiple
          defaultOpen
        />
      </div>
      <footer>
        <span>Most projects start within two weeks.</span>
        <button type="button">Continue</button>
      </footer>
    </section>
  );
}`,
  },
  {
    slug: 'option-cards',
    name: 'Option cards',
    group: 'Forms',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'A radio group drawn as cards, each with an icon, a title and a line of description. The cards are labels around real radio inputs, so the arrow keys and forms work as usual.',
    hasAccent: true,
    html: `<fieldset class="dh-option">
  <legend>What do you need?</legend>
  <p>Pick the one to start with. You can add more later.</p>
  <div>
    <label>
      <input type="radio" name="dh-option-service" value="website" checked />
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.500 3A2.500 2.500 0 0 0 2 5.500V7h16V5.500A2.500 2.500 0 0 0 15.500 3h-11ZM18 8.500H2v6A2.500 2.500 0 0 0 4.500 17h11a2.500 2.500 0 0 0 2.500-2.500v-6Z" /></svg>
      <i></i>
      <b>Website</b>
      <span>A new site, designed and built from scratch.</span>
    </label>
    <label>
      <input type="radio" name="dh-option-service" value="shop" />
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 6V5a4 4 0 0 1 8 0v1h1.200a1.500 1.500 0 0 1 1.490 1.330l.900 8A1.500 1.500 0 0 1 16.100 17H3.900a1.500 1.500 0 0 1-1.490-1.670l.900-8A1.500 1.500 0 0 1 4.800 6H6Zm1.500 0h5V5a2.500 2.500 0 0 0-5 0v1Z" /></svg>
      <i></i>
      <b>Shop</b>
      <span>Products, payments and orders in one place.</span>
    </label>
    <label>
      <input type="radio" name="dh-option-service" value="hosting" />
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.500 3A2.500 2.500 0 0 0 2 5.500v2A2.500 2.500 0 0 0 4.500 10h11A2.500 2.500 0 0 0 18 7.500v-2A2.500 2.500 0 0 0 15.500 3h-11Zm1 2.500a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM2 13.500A2.500 2.500 0 0 1 4.500 11h11a2.500 2.500 0 0 1 2.500 2.500v1a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 2 14.500v-1Zm3.500-.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" /></svg>
      <i></i>
      <b>Hosting</b>
      <span>We keep it fast, backed up and online.</span>
    </label>
  </div>
</fieldset>`,
    css: `/* A radio group drawn as cards inside one panel. Each card is a label around a
   real radio input, so the arrow keys and forms work as usual. The chosen card
   takes the accent. */
.dh-option {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  container: dh-option / inline-size;
  width: 480px;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 14px 16px 16px;
  border: 0;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-option legend {
  float: left;
  width: 100%;
  padding: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: -0.015em;
}
.dh-option > p {
  clear: both;
  margin: 0 0 12px;
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
  line-height: 18px;
}
.dh-option > div {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.dh-option label {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  align-content: start;
  padding: 10px 10px 11px;
  border-radius: 10px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1),
    background-color 150ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-option label:active {
  transform: scale(0.98);
}
.dh-option input {
  position: absolute;
  inset: 0;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
/* The icon sits on a small tile that takes the accent when chosen. */
.dh-option svg {
  box-sizing: content-box;
  width: 14px;
  height: 14px;
  padding: 7px;
  border-radius: 7px;
  background: var(--dh-well, #ededeb);
  fill: var(--dh-muted, #5c5c5c);
  transition:
    background-color 150ms cubic-bezier(0.23, 1, 0.32, 1),
    fill 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
/* The radio mark. */
.dh-option i {
  justify-self: end;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--dh-fg, #171717) 16%, transparent),
    0 1px 1px color-mix(in srgb, var(--dh-fg, #171717) 8%, transparent);
}
.dh-option i::after {
  content: "";
  display: block;
  width: 6px;
  height: 6px;
  margin: 4px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 1px rgb(0 0 0 / 0.2);
  scale: 0;
  transition: scale 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-option b {
  grid-column: 1 / -1;
  margin-top: 10px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.01em;
}
.dh-option label span {
  grid-column: 1 / -1;
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
  line-height: 16px;
}
.dh-option label:has(input:checked) {
  background: color-mix(in srgb, var(--accent) 5%, var(--dh-raised, #fff));
  box-shadow:
    0 0 0 1.5px var(--accent),
    0 1px 2px color-mix(in srgb, var(--accent) 24%, transparent);
}
.dh-option label:has(input:checked) svg {
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  fill: color-mix(in srgb, var(--accent) 85%, var(--dh-fg, #171717));
}
.dh-option input:checked ~ i {
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000);
}
.dh-option input:checked ~ i::after {
  scale: 1;
}
.dh-option label:has(input:focus-visible) {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
/* In a narrow space the cards become rows. */
@container dh-option (max-width: 400px) {
  .dh-option > div {
    grid-template-columns: 1fr;
  }
  .dh-option label {
    grid-template-columns: auto 1fr auto;
    column-gap: 10px;
    align-items: center;
  }
  .dh-option svg {
    grid-row: 1 / 3;
  }
  .dh-option b {
    grid-area: 1 / 2;
    margin-top: 0;
  }
  .dh-option label span {
    grid-area: 2 / 2;
  }
  .dh-option i {
    grid-area: 1 / 3 / 3;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-option label,
  .dh-option svg,
  .dh-option i::after {
    transition: none;
  }
}`,
    react: `import { useState } from "react";
import "./option-cards.css";

/* A radio group drawn as cards. Each option has a value, a title, a line of
   description and the path of a 20 by 20 filled icon.

   <OptionCards legend="What do you need?" hint="Pick one." name="service" options={options} value={value} onChange={setValue} /> */
export function OptionCards({ legend, hint, name, options, value, onChange }) {
  return (
    <fieldset className="dh-option">
      <legend>{legend}</legend>
      {hint && <p>{hint}</p>}
      <div>
        {options.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d={option.icon} />
            </svg>
            <i />
            <b>{option.title}</b>
            <span>{option.text}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const services = [
  {
    value: "website",
    title: "Website",
    text: "A new site, designed and built from scratch.",
    icon: "M4.500 3A2.500 2.500 0 0 0 2 5.500V7h16V5.500A2.500 2.500 0 0 0 15.500 3h-11ZM18 8.500H2v6A2.500 2.500 0 0 0 4.500 17h11a2.500 2.500 0 0 0 2.500-2.500v-6Z",
  },
  {
    value: "shop",
    title: "Shop",
    text: "Products, payments and orders in one place.",
    icon: "M6 6V5a4 4 0 0 1 8 0v1h1.200a1.500 1.500 0 0 1 1.490 1.330l.900 8A1.500 1.500 0 0 1 16.100 17H3.900a1.500 1.500 0 0 1-1.490-1.670l.900-8A1.500 1.500 0 0 1 4.800 6H6Zm1.500 0h5V5a2.500 2.500 0 0 0-5 0v1Z",
  },
  {
    value: "hosting",
    title: "Hosting",
    text: "We keep it fast, backed up and online.",
    icon: "M4.500 3A2.500 2.500 0 0 0 2 5.500v2A2.500 2.500 0 0 0 4.500 10h11A2.500 2.500 0 0 0 18 7.500v-2A2.500 2.500 0 0 0 15.500 3h-11Zm1 2.500a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM2 13.500A2.500 2.500 0 0 1 4.500 11h11a2.500 2.500 0 0 1 2.500 2.500v1a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 2 14.500v-1Zm3.500-.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
  },
];

export function Example() {
  const [service, setService] = useState("website");
  return (
    <OptionCards
      legend="What do you need?"
      hint="Pick the one to start with. You can add more later."
      name="dh-option-service"
      options={services}
      value={service}
      onChange={setService}
    />
  );
}`,
  },
  {
    slug: 'range-slider',
    name: 'Range slider',
    group: 'Forms',
    description: 'A slider with two handles for a lowest and a highest value, such as a budget, with the range written out above it. It is two real range inputs over one track, so the keyboard works as usual.',
    hasAccent: true,
    html: `<div class="dh-range" role="group" aria-labelledby="dh-range-label" data-prefix="$" style="--lo: 0.2; --hi: 0.8">
  <p><span id="dh-range-label">Budget</span><output>$2,000 to $8,000</output></p>
  <div>
    <input type="range" min="0" max="10000" step="500" value="2000" aria-label="Lowest budget" />
    <input type="range" min="0" max="10000" step="500" value="8000" aria-label="Highest budget" />
  </div>
  <p aria-hidden="true"><small>$0</small><small>$5,000</small><small>$10,000</small></p>
</div>`,
    css: `/* A slider with two handles for a lowest and a highest value, in a small card.
   It is two real range inputs laid over one ruled track; --lo and --hi are
   where the handles sit, from 0 to 1. */
.dh-range {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --thumb: 1.25em;
  width: 21em;
  max-width: 100%;
  padding: 0.95em 1.1em 0.85em;
  border-radius: 0.9em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-size: 1em;
  line-height: 1.5;
  text-align: left;
}
.dh-range p {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0;
}
.dh-range p span {
  font-weight: 500;
  letter-spacing: -0.015em;
}
.dh-range output {
  padding: 0.1em 0.5em;
  border-radius: 0.4em;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: color-mix(in srgb, var(--accent) 80%, var(--dh-fg, #171717));
  font-size: 0.85em;
  font-variant-numeric: tabular-nums;
}
/* The track, with the part between the handles filled. */
.dh-range div {
  position: relative;
  height: var(--thumb);
  margin: 1em 0 0.35em;
}
.dh-range div::before {
  content: "";
  position: absolute;
  inset: calc(50% - 0.2em) 0 auto;
  height: 0.4em;
  border-radius: 1em;
  background: linear-gradient(
    90deg,
    var(--dh-well, #ededeb) calc(var(--lo) * (100% - var(--thumb)) + var(--thumb) / 2),
    var(--accent) 0,
    color-mix(in srgb, var(--accent) 84%, #fff) calc(var(--hi) * (100% - var(--thumb)) + var(--thumb) / 2),
    var(--dh-well, #ededeb) 0
  );
  box-shadow: inset 0 0 0 1px var(--line);
}
.dh-range input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  background: none;
  -webkit-appearance: none;
  appearance: none;
  pointer-events: none;
  outline: none;
}
.dh-range input::-webkit-slider-runnable-track {
  height: 100%;
  background: none;
}
.dh-range input::-moz-range-track {
  height: 100%;
  background: none;
}
.dh-range input::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: var(--thumb);
  height: var(--thumb);
  border: 0;
  border-radius: 50%;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / 0.1),
    0 1px 2px rgb(0 0 0 / 0.25),
    inset 0 0 0 0.3em #fff,
    inset 0 0 0 1em var(--accent);
  cursor: grab;
  pointer-events: auto;
  transition: scale 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-range input::-moz-range-thumb {
  width: var(--thumb);
  height: var(--thumb);
  border: 0;
  border-radius: 50%;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / 0.1),
    0 1px 2px rgb(0 0 0 / 0.25),
    inset 0 0 0 0.3em #fff,
    inset 0 0 0 1em var(--accent);
  cursor: grab;
  pointer-events: auto;
}
.dh-range input:active::-webkit-slider-thumb {
  scale: 0.92;
  cursor: grabbing;
}
.dh-range input:focus-visible::-webkit-slider-thumb {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
.dh-range input:focus-visible::-moz-range-thumb {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
/* A ruler under the track, with the ends and the middle written out. */
.dh-range p:last-child {
  padding-top: 0.55em;
  background: repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px calc((100% - var(--thumb) - 1px) / 20)) calc(var(--thumb) / 2) 0 / calc(100% - var(--thumb)) 0.3em no-repeat;
}
.dh-range small {
  color: var(--dh-faint, #8a8a8a);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.72em;
  font-variant-numeric: tabular-nums;
}
@media (pointer: coarse) {
  .dh-range {
    --thumb: 1.75em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-range input::-webkit-slider-thumb {
    transition: none;
  }
}`,
    js: `/* Keeps the two handles from crossing, fills the track between them and
   writes the range out in words. */
document.querySelectorAll(".dh-range").forEach((range) => {
  const [low, high] = range.querySelectorAll("input");
  const output = range.querySelector("output");
  const prefix = range.dataset.prefix || "";
  const min = Number(low.min);
  const max = Number(low.max);
  const gap = Number(low.step) || 1;
  const money = (value) => prefix + Number(value).toLocaleString("en-US");

  const paint = (moved) => {
    if (Number(high.value) - Number(low.value) < gap) {
      if (moved === low) low.value = Number(high.value) - gap;
      else high.value = Number(low.value) + gap;
    }
    range.style.setProperty("--lo", (low.value - min) / (max - min));
    range.style.setProperty("--hi", (high.value - min) / (max - min));
    output.textContent = money(low.value) + " to " + money(high.value);
    low.setAttribute("aria-valuetext", money(low.value));
    high.setAttribute("aria-valuetext", money(high.value));
  };

  low.addEventListener("input", () => paint(low));
  high.addEventListener("input", () => paint(high));
  paint();
});`,
    react: `import { useId, useState } from "react";
import "./range-slider.css";

/* A slider with two handles. value is [lowest, highest].

   <RangeSlider label="Budget" min={0} max={10000} step={500} prefix="$" value={budget} onChange={setBudget} /> */
export function RangeSlider({ label, min = 0, max = 100, step = 1, prefix = "", value, onChange }) {
  const id = useId();
  const [low, high] = value;
  const share = (amount) => (amount - min) / (max - min);
  const text = (amount) => prefix + amount.toLocaleString("en-US");

  /* The handles stop one step short of each other. */
  const setLow = (amount) => onChange([Math.min(amount, high - step), high]);
  const setHigh = (amount) => onChange([low, Math.max(amount, low + step)]);

  return (
    <div
      className="dh-range"
      role="group"
      aria-labelledby={id}
      style={{ "--lo": share(low), "--hi": share(high) }}
    >
      <p>
        <span id={id}>{label}</span>
        <output>
          {text(low)} to {text(high)}
        </output>
      </p>
      <div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={low}
          aria-label={"Lowest " + label.toLowerCase()}
          aria-valuetext={text(low)}
          onChange={(event) => setLow(Number(event.target.value))}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={high}
          aria-label={"Highest " + label.toLowerCase()}
          aria-valuetext={text(high)}
          onChange={(event) => setHigh(Number(event.target.value))}
        />
      </div>
      <p aria-hidden="true">
        <small>{text(min)}</small>
        <small>{text((min + max) / 2)}</small>
        <small>{text(max)}</small>
      </p>
    </div>
  );
}

export function Example() {
  const [budget, setBudget] = useState([2000, 8000]);
  return <RangeSlider label="Budget" min={0} max={10000} step={500} prefix="$" value={budget} onChange={setBudget} />;
}`,
  },
  {
    slug: 'input-affix',
    name: 'Input with prefix and suffix',
    group: 'Forms',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'An input with a fixed piece before or after it: a currency sign, a unit, a web address or a phone country code. The whole row is one well and takes the focus ring.',
    hasAccent: true,
    html: `<section class="dh-affix-card">
  <h3>Project settings</h3>
  <div class="dh-affix-stack">
    <div class="dh-affix">
      <label for="dh-affix-budget">Budget</label>
      <div>
        <b>$</b>
        <input id="dh-affix-budget" type="text" inputmode="decimal" value="4,500" />
        <b>USD</b>
      </div>
    </div>
    <div class="dh-affix">
      <label for="dh-affix-site">Site address</label>
      <div>
        <b>https://</b>
        <input id="dh-affix-site" type="text" placeholder="studio" />
        <b>.example.com</b>
      </div>
    </div>
    <div class="dh-affix">
      <label for="dh-affix-phone">Phone</label>
      <div>
        <select aria-label="Country code">
          <option>+44</option>
          <option>+1</option>
          <option>+49</option>
          <option>+61</option>
        </select>
        <input id="dh-affix-phone" type="tel" placeholder="7700 900123" />
      </div>
    </div>
  </div>
  <footer>
    <span>Prices are shown without tax.</span>
    <button type="button">Save</button>
  </footer>
</section>`,
    css: `/* An input with a fixed piece before or after it: a currency sign, a unit, a
   web address or a phone country code. The whole row is one well and takes the
   focus ring. Shown here as three rows of a small settings card. */
.dh-affix {
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  display: grid;
  gap: 5px;
  min-width: 0;
  color: var(--dh-fg, #171717);
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-affix > label {
  color: var(--dh-muted, #5c5c5c);
  font-size: 11px;
  line-height: 16px;
}
.dh-affix > div {
  display: flex;
  align-items: center;
  height: 32px;
  border-radius: 7px;
  background: var(--dh-well, #ededeb);
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-affix > div:has(input:focus-visible) {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-affix input {
  flex: 1;
  width: 0;
  min-width: 0;
  height: 100%;
  padding: 0 10px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-variant-numeric: tabular-nums;
  outline: none;
}
.dh-affix input::placeholder {
  color: var(--dh-faint, #8a8a8a);
}
/* The fixed pieces. One before the input reads as part of the value; one after
   it is a quiet tag behind a hairline. */
.dh-affix b {
  flex: none;
  color: var(--dh-faint, #8a8a8a);
  font-weight: inherit;
  white-space: nowrap;
}
.dh-affix b:first-child {
  padding-left: 10px;
}
.dh-affix b:first-child + input {
  padding-left: 3px;
}
.dh-affix input + b {
  margin: 6px 0;
  padding: 0 10px;
  border-left: 1px solid var(--line);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 20px;
}
/* The country code is a small raised select inside the well. */
.dh-affix select {
  -webkit-appearance: none;
  appearance: none;
  flex: none;
  height: 24px;
  margin-left: 4px;
  padding: 0 20px 0 8px;
  border: 0;
  border-radius: 5px;
  background: var(--dh-raised, #fff) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='%238a8a8a' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 4.75 6 7.25l2.5-2.5'/%3E%3C/svg%3E") right 5px center / 12px no-repeat;
  color: inherit;
  font: inherit;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  outline: none;
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
}
.dh-affix select:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-affix select + input {
  padding-left: 8px;
}

/* The card around them in the example. */
.dh-affix-card {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  width: 340px;
  max-width: 100%;
  overflow: hidden;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-affix-card h3 {
  margin: 0;
  padding: 14px 16px 12px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: -0.015em;
}
.dh-affix-stack {
  display: grid;
  gap: 12px;
  padding: 0 16px 16px;
}
.dh-affix-card footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 10px 10px 16px;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, var(--dh-raised, #fff));
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
}
.dh-affix-card button {
  flex: none;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-affix-card button:active {
  transform: scale(0.97);
}
.dh-affix-card button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
@media (pointer: coarse) {
  .dh-affix > div {
    height: 44px;
  }
  .dh-affix input {
    font-size: 16px;
  }
  .dh-affix select {
    height: 34px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-affix > div,
  .dh-affix-card button {
    transition: none;
  }
}`,
    react: `import { useId } from "react";
import "./input-affix.css";

/* An input with a fixed piece before or after it.
   prefix and suffix are text; codes turns the prefix into a country code picker.

   <AffixInput label="Budget" prefix="$" suffix="USD" defaultValue="4,500" /> */
export function AffixInput({ label, prefix, suffix, codes, code, onCode, ...props }) {
  const id = useId();
  return (
    <div className="dh-affix">
      <label htmlFor={id}>{label}</label>
      <div>
        {codes ? (
          <select aria-label="Country code" value={code} onChange={(event) => onCode?.(event.target.value)}>
            {codes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        ) : (
          prefix && <b>{prefix}</b>
        )}
        <input id={id} type="text" {...props} />
        {suffix && <b>{suffix}</b>}
      </div>
    </div>
  );
}

export function Example() {
  return (
    <section className="dh-affix-card">
      <h3>Project settings</h3>
      <div className="dh-affix-stack">
        <AffixInput label="Budget" prefix="$" suffix="USD" inputMode="decimal" defaultValue="4,500" />
        <AffixInput label="Site address" prefix="https://" suffix=".example.com" placeholder="studio" />
        <AffixInput label="Phone" codes={["+44", "+1", "+49", "+61"]} type="tel" placeholder="7700 900123" />
      </div>
      <footer>
        <span>Prices are shown without tax.</span>
        <button type="button">Save</button>
      </footer>
    </section>
  );
}`,
  },
  {
    slug: 'field-states',
    name: 'Field states',
    group: 'Forms',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'One text field in four states: with helper text, with an error, confirmed and switched off. The message keeps its place under the field, so nothing jumps when a field is checked.',
    hasAccent: true,
    html: `<section class="dh-state-card">
  <h3>Account details</h3>
  <div class="dh-state-stack">
    <label class="dh-state">
      <span>Company</span>
      <input type="text" value="Logoipsum" aria-describedby="dh-state-help" />
      <small id="dh-state-help">As it should appear on invoices.</small>
    </label>
    <label class="dh-state" data-state="error">
      <span>Email</span>
      <input type="email" value="maya@example" aria-invalid="true" aria-describedby="dh-state-error" />
      <small id="dh-state-error" role="alert">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 3a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 4.5Zm0 5.5a.9.9 0 1 1 0 1.800.9.9 0 0 1 0-1.800Z" /></svg>
        Enter a full email address, like name@example.com.
      </small>
    </label>
    <label class="dh-state" data-state="success">
      <span>Username</span>
      <input type="text" value="maya-okafor" aria-describedby="dh-state-good" />
      <small id="dh-state-good">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm3.030 4.970a.75.75 0 0 1 0 1.060l-3.500 3.500a.75.75 0 0 1-1.060 0l-1.500-1.500a.75.75 0 1 1 1.060-1.060l.970.970 2.970-2.970a.75.75 0 0 1 1.060 0Z" /></svg>
        This name is free.
      </small>
    </label>
    <label class="dh-state">
      <span>Plan</span>
      <input type="text" value="Team, yearly" disabled aria-describedby="dh-state-off" />
      <small id="dh-state-off">Ask an owner to change the plan.</small>
    </label>
  </div>
  <footer>
    <button type="button">Cancel</button>
    <button type="button">Save changes</button>
  </footer>
</section>`,
    css: `/* One text field in four states: with helper text, with an error, confirmed
   and switched off. The message keeps its place under the field, so nothing
   jumps when a field is checked. Shown here as a small account card. */
.dh-state {
  --hue: var(--dh-muted, #5c5c5c);
  display: grid;
  align-content: start;
  gap: 5px;
  min-width: 0;
  color: var(--dh-fg, #171717);
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-state > span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 11px;
  line-height: 16px;
}
.dh-state input {
  width: 100%;
  height: 32px;
  box-sizing: border-box;
  padding: 0 10px;
  border: 0;
  border-radius: 7px;
  background: var(--dh-well, #ededeb);
  color: inherit;
  font: inherit;
  outline: none;
  transition:
    box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1),
    background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-state input::placeholder {
  color: var(--dh-faint, #8a8a8a);
}
.dh-state input:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-state small {
  display: flex;
  gap: 5px;
  min-height: 16px;
  color: var(--hue);
  font-size: 11px;
  line-height: 16px;
}
.dh-state small svg {
  flex: none;
  width: 12px;
  height: 12px;
  margin-top: 2px;
  fill: currentColor;
  animation: dh-state-in 280ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-state[data-state="error"] {
  --hue: #d92d20;
}
.dh-state[data-state="error"] input {
  background: color-mix(in srgb, #d92d20 7%, var(--dh-well, #ededeb));
  box-shadow: 0 0 0 1px #d92d20;
}
.dh-state[data-state="error"] input:focus-visible {
  box-shadow:
    0 0 0 1px #d92d20,
    0 0 0 3px color-mix(in srgb, #d92d20 28%, transparent);
}
.dh-state[data-state="success"] {
  --hue: #1fa750;
}
.dh-state[data-state="success"] small {
  color: color-mix(in srgb, #1fa750 80%, var(--dh-fg, #171717));
}
.dh-state[data-state="error"] small {
  color: color-mix(in srgb, #d92d20 88%, var(--dh-fg, #171717));
}
.dh-state:has(input:disabled) > span,
.dh-state:has(input:disabled) small {
  color: var(--dh-faint, #8a8a8a);
}
.dh-state input:disabled {
  color: var(--dh-faint, #8a8a8a);
  background: color-mix(in srgb, var(--dh-well, #ededeb) 55%, transparent);
  cursor: not-allowed;
}
@keyframes dh-state-in {
  from {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(-4px);
  }
}

/* The card around them in the example. */
.dh-state-card {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  container: dh-state-card / inline-size;
  width: 460px;
  max-width: 100%;
  overflow: hidden;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-state-card h3 {
  margin: 0;
  padding: 14px 16px 12px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: -0.015em;
}
.dh-state-stack {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 12px;
  padding: 0 16px 14px;
}
@container dh-state-card (max-width: 380px) {
  .dh-state-stack {
    grid-template-columns: minmax(0, 1fr);
  }
}
.dh-state-card footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 10px;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, var(--dh-raised, #fff));
}
.dh-state-card button {
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: var(--dh-raised, #fff);
  color: inherit;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-state-card button:last-child {
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
}
.dh-state-card button:active {
  transform: scale(0.97);
}
.dh-state-card button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
@media (pointer: coarse) {
  .dh-state input {
    height: 44px;
    font-size: 16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-state input,
  .dh-state-card button {
    transition: none;
  }
  .dh-state small svg {
    animation: none;
  }
}`,
    react: `import { useId } from "react";
import "./field-states.css";

const marks = {
  error:
    "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 3a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 4.5Zm0 5.5a.9.9 0 1 1 0 1.800.9.9 0 0 1 0-1.800Z",
  success:
    "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm3.030 4.970a.75.75 0 0 1 0 1.060l-3.500 3.500a.75.75 0 0 1-1.060 0l-1.500-1.500a.75.75 0 1 1 1.060-1.060l.970.970 2.970-2.970a.75.75 0 0 1 1.060 0Z",
};

/* A field with a message under it. state is "error", "success" or left out;
   message is the helper text, the error or the confirmation.

   <Field label="Email" state="error" message="Enter a full email address." /> */
export function Field({ label, state, message, ...props }) {
  const id = useId();
  return (
    <label className="dh-state" data-state={state}>
      <span>{label}</span>
      <input type="text" aria-invalid={state === "error" || undefined} aria-describedby={id} {...props} />
      <small id={id} role={state === "error" ? "alert" : undefined}>
        {marks[state] && (
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d={marks[state]} />
          </svg>
        )}
        {message}
      </small>
    </label>
  );
}

export function Example() {
  return (
    <section className="dh-state-card">
      <h3>Account details</h3>
      <div className="dh-state-stack">
        <Field label="Company" defaultValue="Logoipsum" message="As it should appear on invoices." />
        <Field
          label="Email"
          type="email"
          defaultValue="maya@example"
          state="error"
          message="Enter a full email address, like name@example.com."
        />
        <Field label="Username" defaultValue="maya-okafor" state="success" message="This name is free." />
        <Field label="Plan" defaultValue="Team, yearly" disabled message="Ask an owner to change the plan." />
      </div>
      <footer>
        <button type="button">Cancel</button>
        <button type="button">Save changes</button>
      </footer>
    </section>
  );
}`,
  },
  {
    slug: 'contact-form',
    name: 'Contact form',
    group: 'Forms',
    kind: 'block',
    fit: 720,
    description: 'A contact form under a dithered band of your accent: name, email, subject and message. Each field checks itself when you leave it, and the card shows a confirmation in place once the message is sent.',
    hasAccent: true,
    html: `<section class="dh-contact">
  <form class="dh-contact-card" novalidate>
    <div class="dh-contact-top">
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.500 4A2.500 2.500 0 0 0 1 6.500v.4l8.300 4.400a1.500 1.500 0 0 0 1.400 0L19 6.900v-.4A2.500 2.500 0 0 0 16.500 4h-13ZM19 8.600l-7.600 4a3 3 0 0 1-2.800 0L1 8.600v4.900A2.500 2.500 0 0 0 3.500 16h13a2.500 2.500 0 0 0 2.500-2.500V8.600Z" /></svg>
    </div>
    <div class="dh-contact-body">
      <h2>Get in touch</h2>
      <p class="dh-contact-lead">Tell us what you need and we will reply within one working day.</p>
      <div class="dh-contact-grid">
        <div class="dh-contact-field">
          <label for="dh-contact-name">Name</label>
          <input id="dh-contact-name" name="name" type="text" autocomplete="name" placeholder="Maya Okafor" aria-describedby="dh-contact-name-note" />
          <small id="dh-contact-name-note" aria-live="polite"></small>
        </div>
        <div class="dh-contact-field">
          <label for="dh-contact-email">Email</label>
          <input id="dh-contact-email" name="email" type="email" autocomplete="email" placeholder="name@example.com" aria-describedby="dh-contact-email-note" />
          <small id="dh-contact-email-note" aria-live="polite"></small>
        </div>
        <div class="dh-contact-field dh-contact-wide">
          <label for="dh-contact-subject">Subject</label>
          <input id="dh-contact-subject" name="subject" type="text" placeholder="A new website" aria-describedby="dh-contact-subject-note" />
          <small id="dh-contact-subject-note" aria-live="polite"></small>
        </div>
        <div class="dh-contact-field dh-contact-wide">
          <label for="dh-contact-message">Message <span class="dh-contact-count">0 / 500</span></label>
          <textarea id="dh-contact-message" name="message" rows="4" maxlength="500" placeholder="What are you working on?" aria-describedby="dh-contact-message-note"></textarea>
          <small id="dh-contact-message-note" aria-live="polite"></small>
        </div>
      </div>
      <div class="dh-contact-foot">
        <p>We only use this to reply to you.</p>
        <button class="dh-contact-send" type="submit"><i aria-hidden="true"></i><span>Send message</span></button>
      </div>
    </div>
    <div class="dh-contact-done" hidden>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm3.7 6.3a.9.9 0 0 0-1.3-1.2L9 10.700 7.600 9.300a.9.9 0 0 0-1.300 1.300l2.100 2a.9.9 0 0 0 1.300 0l4-4.300Z" fill-rule="evenodd" /></svg>
      <h2 tabindex="-1">Message sent</h2>
      <p>Thanks, <span data-fill="name">Maya</span>. We will reply to <span data-fill="email">name@example.com</span> within one working day.</p>
      <button class="dh-contact-again" type="button">Send another message</button>
    </div>
  </form>
</section>`,
    css: `/* A contact form on a raised card under a dithered band of the accent. Each
   field checks itself when you leave it, and the card shows a confirmation in
   place once the message is sent. */
.dh-contact {
  container: dh-contact / inline-size;
  display: grid;
  grid-template-columns: minmax(0, 440px);
  justify-content: center;
  padding: 56px 20px;
  background: var(--dh-bg, #f7f7f6);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}

.dh-contact *,
.dh-contact *::before,
.dh-contact *::after {
  box-sizing: border-box;
}

/* The form and the confirmation share one grid cell, so the card keeps its
   size when one takes the place of the other. */
.dh-contact-card {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  display: grid;
  grid-template-rows: auto 1fr;
  overflow: hidden;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
}

.dh-contact-top {
  height: 76px;
  padding: 18px 20px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 82%, #000), var(--accent));
  color: var(--dh-on-accent, #fff);
  -webkit-mask-image: linear-gradient(#000 46%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  mask-image: linear-gradient(#000 46%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  -webkit-mask-size: auto, 5px 5px;
  mask-size: auto, 5px 5px;
}

.dh-contact-top svg {
  display: block;
  width: 20px;
  height: 20px;
  fill: currentColor;
}

.dh-contact-body,
.dh-contact-done {
  grid-area: 2 / 1;
  min-width: 0;
}

.dh-contact :is(h2, p) {
  margin: 0;
}

.dh-contact h2 {
  padding: 0 20px;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: -0.02em;
}

.dh-contact-lead {
  margin-top: 2px !important;
  padding: 0 20px;
  color: var(--dh-muted, #5c5c5c);
}

.dh-contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 8px;
  padding: 16px 20px 4px;
}

.dh-contact-field {
  display: grid;
  min-width: 0;
}

.dh-contact-wide {
  grid-column: 1 / -1;
}

.dh-contact-field label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
  color: var(--dh-muted, #5c5c5c);
  font-size: 11px;
  line-height: 16px;
}

.dh-contact-count {
  color: var(--dh-faint, #8a8a8a);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  font-variant-numeric: tabular-nums;
}

.dh-contact-field :is(input, textarea) {
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: 7px;
  background: var(--dh-well, #ededeb);
  color: inherit;
  font: inherit;
  outline: none;
  transition: box-shadow 150ms var(--ease);
}

.dh-contact-field textarea {
  display: block;
  height: auto;
  min-height: 84px;
  padding: 6px 10px;
  resize: vertical;
}

.dh-contact-field ::placeholder {
  color: var(--dh-faint, #8a8a8a);
}

.dh-contact-field :is(input, textarea):focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}

.dh-contact-field [aria-invalid="true"] {
  box-shadow: 0 0 0 1px #d92d20;
}

.dh-contact-field [aria-invalid="true"]:focus-visible {
  box-shadow:
    0 0 0 1px #d92d20,
    0 0 0 3px color-mix(in srgb, #d92d20 30%, transparent);
}

/* The message line keeps its height when empty, so nothing jumps. */
.dh-contact-field small {
  min-height: 16px;
  margin: 3px 0 4px;
  color: color-mix(in srgb, #d92d20 82%, var(--dh-fg, #171717));
  font-size: 11px;
  line-height: 16px;
}

/* The foot is a quiet strip: a note on the left, the one action on the right. */
.dh-contact-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px 10px 20px;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, var(--dh-raised, #fff));
}

.dh-contact-foot p {
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
}

.dh-contact :is(.dh-contact-send, .dh-contact-again) {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    transform 150ms var(--ease),
    opacity 150ms var(--ease);
}

.dh-contact :is(.dh-contact-send, .dh-contact-again):active {
  transform: scale(0.97);
}

.dh-contact :is(.dh-contact-send, .dh-contact-again):focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}

.dh-contact-send {
  min-width: 112px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
}

/* While sending, the label gives way to a spinner and "Sending…". */
.dh-contact-send i {
  display: none;
  width: 12px;
  height: 12px;
  border: 1.5px solid color-mix(in srgb, currentColor 30%, transparent);
  border-top-color: currentColor;
  border-radius: 50%;
  animation: dh-contact-spin 0.7s linear infinite;
}

.dh-contact-card[data-state="busy"] .dh-contact-send {
  opacity: 0.7;
  pointer-events: none;
}

.dh-contact-card[data-state="busy"] .dh-contact-send i {
  display: block;
}

.dh-contact-card[data-state="done"] .dh-contact-body {
  visibility: hidden;
}

.dh-contact-done {
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 2px;
  padding: 0 20px 20px;
  text-align: center;
  animation: dh-contact-in 280ms var(--ease) both;
}

.dh-contact-done[hidden] {
  display: none;
}

/* The tick sits in a small tinted tile, like an app icon. */
.dh-contact-done svg {
  width: 36px;
  height: 36px;
  margin-bottom: 10px;
  padding: 8px;
  border-radius: 10px;
  background: color-mix(in srgb, #1fa750 12%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, #1fa750 18%, transparent);
  fill: #1fa750;
}

.dh-contact-done h2 {
  outline: none;
}

.dh-contact-done p {
  max-width: 300px;
  color: var(--dh-muted, #5c5c5c);
}

.dh-contact-done p span {
  color: var(--dh-fg, #171717);
  overflow-wrap: anywhere;
}

.dh-contact-again {
  margin-top: 16px;
  background: var(--dh-raised, #fff);
  color: inherit;
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
}

/* In a narrow space the fields stack and grow to a thumb's height. */
@container dh-contact (max-width: 440px) {
  .dh-contact {
    padding: 16px 12px;
  }

  .dh-contact-grid {
    grid-template-columns: 1fr;
  }

  .dh-contact-field :is(input, textarea) {
    font-size: 16px;
  }

  .dh-contact-field input,
  .dh-contact :is(.dh-contact-send, .dh-contact-again) {
    height: 44px;
  }

  .dh-contact-foot {
    flex-direction: column-reverse;
    align-items: stretch;
    padding: 12px 20px;
    text-align: center;
  }
}

@keyframes dh-contact-spin {
  to {
    rotate: 1turn;
  }
}

@keyframes dh-contact-in {
  from {
    opacity: 0;
    transform: translateY(-4px);
    filter: blur(4px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-contact-done {
    animation: dh-contact-fade 200ms both;
  }

  .dh-contact :is(.dh-contact-send, .dh-contact-again) {
    transition: none;
  }
}

@keyframes dh-contact-fade {
  from {
    opacity: 0;
  }
}`,
    js: `/* Each field is checked when you leave it and again when you send. Nothing is
   sent anywhere: the send is faked with a short wait, so put your own request
   where the timer is. */
document.querySelectorAll(".dh-contact-card").forEach((form) => {
  const fields = [...form.querySelectorAll(".dh-contact-field")];
  const body = form.querySelector(".dh-contact-body");
  const done = form.querySelector(".dh-contact-done");
  const send = form.querySelector(".dh-contact-send span");
  const message = form.elements.message;
  const count = form.querySelector(".dh-contact-count");

  const rules = {
    name: (value) => (value ? "" : "Enter your name."),
    email: (value) => {
      if (!value) return "Enter your email.";
      return /^[^ @]+@[^ @]+[.][^ @]+$/.test(value) ? "" : "That email looks incomplete.";
    },
    subject: (value) => (value ? "" : "Add a subject."),
    message: (value) => {
      if (!value) return "Write a short message.";
      return value.length < 10 ? "Add a little more detail." : "";
    },
  };

  const check = (field) => {
    const input = field.querySelector("input, textarea");
    const problem = rules[input.name](input.value.trim());
    field.querySelector("small").textContent = problem;
    input.setAttribute("aria-invalid", String(Boolean(problem)));
    return !problem;
  };

  fields.forEach((field) => {
    const input = field.querySelector("input, textarea");
    input.addEventListener("blur", () => check(field));
    /* A field already marked wrong clears as soon as it is put right. */
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") check(field);
    });
  });

  message.addEventListener("input", () => {
    count.textContent = message.value.length + " / " + message.maxLength;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.dataset.state) return;
    const wrong = fields.filter((field) => !check(field));
    if (wrong.length) {
      wrong[0].querySelector("input, textarea").focus();
      return;
    }
    form.dataset.state = "busy";
    send.textContent = "Sending…";
    setTimeout(() => {
      done.querySelector('[data-fill="name"]').textContent = form.elements.name.value.trim().split(" ")[0];
      done.querySelector('[data-fill="email"]').textContent = form.elements.email.value.trim();
      form.dataset.state = "done";
      send.textContent = "Send message";
      body.inert = true;
      done.hidden = false;
      done.querySelector("h2").focus();
    }, 900);
  });

  form.querySelector(".dh-contact-again").addEventListener("click", () => {
    form.reset();
    count.textContent = "0 / " + message.maxLength;
    delete form.dataset.state;
    body.inert = false;
    done.hidden = true;
    form.elements.name.focus();
  });
});`,
    react: `import { useId, useRef, useState } from "react";
import "./contact-form.css";

/* A contact form on a raised card. Each field checks itself when you leave it,
   and the card shows a confirmation in place once the message is sent.

   <ContactForm onSend={(values) => fetch("/api/contact", { method: "POST", body: JSON.stringify(values) })} /> */
const rules = {
  name: (value) => (value ? "" : "Enter your name."),
  email: (value) => {
    if (!value) return "Enter your email.";
    return /^[^ @]+@[^ @]+[.][^ @]+$/.test(value) ? "" : "That email looks incomplete.";
  },
  subject: (value) => (value ? "" : "Add a subject."),
  message: (value) => {
    if (!value) return "Write a short message.";
    return value.length < 10 ? "Add a little more detail." : "";
  },
};

const empty = { name: "", email: "", subject: "", message: "" };

/* With no onSend, the send is faked with a short wait. */
const pretend = () => new Promise((resolve) => setTimeout(resolve, 900));

export function ContactForm({
  title = "Get in touch",
  lead = "Tell us what you need and we will reply within one working day.",
  note = "We only use this to reply to you.",
  limit = 500,
  onSend = pretend,
}) {
  const id = useId();
  const form = useRef(null);
  const heading = useRef(null);
  const [values, setValues] = useState(empty);
  const [problems, setProblems] = useState({});
  const [state, setState] = useState("");

  const check = (name) => {
    const problem = rules[name](values[name].trim());
    setProblems((now) => ({ ...now, [name]: problem }));
    return !problem;
  };

  const change = (event) => {
    const { name, value } = event.target;
    setValues((now) => ({ ...now, [name]: value }));
    /* A field already marked wrong clears as soon as it is put right. */
    if (problems[name]) setProblems((now) => ({ ...now, [name]: rules[name](value.trim()) }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (state) return;
    const wrong = Object.keys(rules).filter((name) => !check(name));
    if (wrong.length) {
      form.current.elements[wrong[0]].focus();
      return;
    }
    setState("busy");
    await onSend(values);
    setState("done");
    requestAnimationFrame(() => heading.current && heading.current.focus());
  };

  const again = () => {
    setValues(empty);
    setProblems({});
    setState("");
    requestAnimationFrame(() => form.current.elements.name.focus());
  };

  const field = (name, label, props) => ({
    label: { htmlFor: id + name, children: label },
    input: {
      id: id + name,
      name,
      value: values[name],
      onChange: change,
      onBlur: () => check(name),
      "aria-invalid": name in problems ? Boolean(problems[name]) : undefined,
      "aria-describedby": id + name + "note",
      ...props,
    },
    note: { id: id + name + "note", "aria-live": "polite", children: problems[name] },
  });

  const name = field("name", "Name", { type: "text", autoComplete: "name", placeholder: "Maya Okafor" });
  const email = field("email", "Email", { type: "email", autoComplete: "email", placeholder: "name@example.com" });
  const subject = field("subject", "Subject", { type: "text", placeholder: "A new website" });
  const message = field("message", "Message", { rows: 4, maxLength: limit, placeholder: "What are you working on?" });

  return (
    <section className="dh-contact">
      <form className="dh-contact-card" noValidate ref={form} data-state={state || undefined} onSubmit={submit}>
        <div className="dh-contact-top">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3.500 4A2.500 2.500 0 0 0 1 6.500v.4l8.300 4.400a1.500 1.500 0 0 0 1.400 0L19 6.900v-.4A2.500 2.500 0 0 0 16.500 4h-13ZM19 8.600l-7.600 4a3 3 0 0 1-2.800 0L1 8.600v4.900A2.500 2.500 0 0 0 3.500 16h13a2.500 2.500 0 0 0 2.500-2.500V8.600Z" />
          </svg>
        </div>
        <div className="dh-contact-body" inert={state === "done" ? "" : undefined}>
          <h2>{title}</h2>
          <p className="dh-contact-lead">{lead}</p>
          <div className="dh-contact-grid">
            <div className="dh-contact-field">
              <label {...name.label} />
              <input {...name.input} />
              <small {...name.note} />
            </div>
            <div className="dh-contact-field">
              <label {...email.label} />
              <input {...email.input} />
              <small {...email.note} />
            </div>
            <div className="dh-contact-field dh-contact-wide">
              <label {...subject.label} />
              <input {...subject.input} />
              <small {...subject.note} />
            </div>
            <div className="dh-contact-field dh-contact-wide">
              <label htmlFor={message.label.htmlFor}>
                Message{" "}
                <span className="dh-contact-count">
                  {values.message.length} / {limit}
                </span>
              </label>
              <textarea {...message.input} />
              <small {...message.note} />
            </div>
          </div>
          <div className="dh-contact-foot">
            <p>{note}</p>
            <button className="dh-contact-send" type="submit">
              <i aria-hidden="true" />
              <span>{state === "busy" ? "Sending…" : "Send message"}</span>
            </button>
          </div>
        </div>
        {state === "done" && (
          <div className="dh-contact-done">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm3.7 6.3a.9.9 0 0 0-1.3-1.2L9 10.700 7.600 9.300a.9.9 0 0 0-1.300 1.300l2.100 2a.9.9 0 0 0 1.300 0l4-4.300Z"
                fillRule="evenodd"
              />
            </svg>
            <h2 tabIndex={-1} ref={heading}>
              Message sent
            </h2>
            <p>
              Thanks, <span>{values.name.trim().split(" ")[0]}</span>. We will reply to <span>{values.email.trim()}</span> within one
              working day.
            </p>
            <button className="dh-contact-again" type="button" onClick={again}>
              Send another message
            </button>
          </div>
        )}
      </form>
    </section>
  );
}

export function Example() {
  return <ContactForm />;
}`,
  },
  {
    slug: 'stepper',
    name: 'Stepper',
    group: 'Status',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'The steps of a longer flow: a tick for the ones done, a ring around the one you are on and a quiet number for the rest. The line between two steps fills as you move on.',
    hasAccent: true,
    html: `<section class="dh-stepper-card">
  <ol class="dh-stepper" aria-label="Progress">
    <li data-state="done">
      <i><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 6.300 5 8.700l4.500-5.200" /></svg></i>
      <span>Services <small>Completed</small></span>
    </li>
    <li data-state="done">
      <i><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 6.300 5 8.700l4.500-5.200" /></svg></i>
      <span>Budget <small>Completed</small></span>
    </li>
    <li data-state="active" aria-current="step">
      <i>3</i>
      <span>Timeline <small>Current step</small></span>
    </li>
    <li>
      <i>4</i>
      <span>Details <small>Up next</small></span>
    </li>
  </ol>
  <div>
    <h3>When should we start?</h3>
    <p>Pick a rough date. We confirm the exact week once the brief is agreed.</p>
  </div>
  <footer>
    <button type="button">Back</button>
    <button type="button">Continue</button>
  </footer>
</section>`,
    css: `/* The steps of a longer flow, shown at the top of a small card: a glossy tick
   for the steps done, an accent ring around the one you are on and a quiet
   number for the rest. The line between two steps fills as you move on. */
.dh-stepper {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  container: dh-stepper / inline-size;
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--dh-fg, #171717);
  font-size: 13px;
  line-height: 20px;
}
.dh-stepper li {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 8px;
  min-width: 0;
  color: var(--dh-faint, #8a8a8a);
  white-space: nowrap;
}
.dh-stepper li:last-child {
  flex: none;
}
/* The line to the next step. */
.dh-stepper li:not(:last-child)::after {
  content: "";
  flex: 1;
  min-width: 12px;
  height: 1.5px;
  margin-right: 8px;
  border-radius: 1px;
  background: linear-gradient(90deg, var(--accent) 50%, color-mix(in srgb, var(--dh-fg, #171717) 12%, transparent) 0) 100% 0 / 200% 100%;
  transition: background-position 400ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-stepper li[data-state="done"]::after {
  background-position: 0 0;
}
.dh-stepper i {
  display: grid;
  flex: none;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--dh-well, #ededeb);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-style: normal;
  line-height: 1;
  transition:
    background-color 200ms cubic-bezier(0.23, 1, 0.32, 1),
    box-shadow 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-stepper svg {
  width: 10px;
  height: 10px;
  fill: none;
  stroke: var(--dh-on-accent, #fff);
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.dh-stepper span {
  overflow: hidden;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
}
/* The state in words, for screen readers only. */
.dh-stepper small {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.dh-stepper li[data-state="done"] {
  color: var(--dh-muted, #5c5c5c);
}
.dh-stepper li[data-state="done"] i {
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
}
.dh-stepper li[data-state="active"] {
  color: var(--dh-fg, #171717);
}
.dh-stepper li[data-state="active"] i {
  background: var(--dh-raised, #fff);
  color: color-mix(in srgb, var(--accent) 85%, var(--dh-fg, #171717));
  box-shadow:
    0 0 0 1.5px var(--accent),
    0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent);
}
/* In a narrow space only the step you are on keeps its name. */
@container dh-stepper (max-width: 380px) {
  .dh-stepper li:not([data-state="active"]) span {
    display: none;
  }
}

/* The card around it in the example. */
.dh-stepper-card {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  width: 480px;
  max-width: 100%;
  overflow: hidden;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-stepper-card .dh-stepper {
  padding: 14px 16px;
  border-bottom: 1px solid var(--line);
}
.dh-stepper-card > div {
  padding: 16px 16px 20px;
}
.dh-stepper-card h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: -0.015em;
}
.dh-stepper-card p {
  margin: 2px 0 0;
  color: var(--dh-muted, #5c5c5c);
}
.dh-stepper-card footer {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, var(--dh-raised, #fff));
}
.dh-stepper-card button {
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: var(--dh-raised, #fff);
  color: inherit;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-stepper-card button:last-child {
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
}
.dh-stepper-card button:active {
  transform: scale(0.97);
}
.dh-stepper-card button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .dh-stepper li::after,
  .dh-stepper i,
  .dh-stepper-card button {
    transition: none;
  }
}`,
    react: `import "./stepper.css";

const words = { done: "Completed", active: "Current step", next: "Up next" };

/* The steps of a longer flow. steps is a list of names, and current is the
   number of the step the person is on, counting from 0.

   <Stepper steps={["Services", "Budget", "Timeline", "Details"]} current={2} /> */
export function Stepper({ steps, current, label = "Progress" }) {
  return (
    <ol className="dh-stepper" aria-label={label}>
      {steps.map((step, index) => {
        const state = index < current ? "done" : index === current ? "active" : "next";
        return (
          <li
            key={step}
            data-state={state === "next" ? undefined : state}
            aria-current={state === "active" ? "step" : undefined}
          >
            <i>
              {state === "done" ? (
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.500 6.300 5 8.700l4.500-5.200" />
                </svg>
              ) : (
                index + 1
              )}
            </i>
            <span>
              {step} <small>{words[state]}</small>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function Example() {
  return (
    <section className="dh-stepper-card">
      <Stepper steps={["Services", "Budget", "Timeline", "Details"]} current={2} />
      <div>
        <h3>When should we start?</h3>
        <p>Pick a rough date. We confirm the exact week once the brief is agreed.</p>
      </div>
      <footer>
        <button type="button">Back</button>
        <button type="button">Continue</button>
      </footer>
    </section>
  );
}`,
  },
  {
    slug: 'toast',
    name: 'Toast',
    group: 'Status',
    description: 'A short message that rises in at the bottom and leaves by itself, for success, an error or plain news, with room for one action such as Undo.',
    hasAccent: true,
    html: `<div class="dh-toast-demo">
  <div class="dh-toast-card">
    <header>
      <h3>Workspace</h3>
      <em>Draft</em>
    </header>
    <label>
      <span>Name</span>
      <input type="text" value="Logoipsum studio" />
    </label>
    <footer>
      <button class="dh-toast-btn" type="button" data-kind="info" data-text="Invite sent to Maya Okafor" data-action="Undo">Invite</button>
      <button class="dh-toast-btn" type="button" data-kind="bad" data-text="Could not publish" data-action="Try again">Publish</button>
      <button class="dh-toast-btn" type="button" data-tone="primary" data-kind="good" data-text="Changes saved">Save</button>
    </footer>
  </div>
  <div class="dh-toast-area" aria-live="polite">
    <div class="dh-toast" data-kind="good" role="status">
      <span>Changes saved</span>
    </div>
  </div>
</div>`,
    css: `/* A toast: a short message that rises in under what you were doing and leaves
   by itself. Here a small settings card fires one from each of its buttons.
   Sizes are in em, 1em to the em at the usual 1.2308em. */
.dh-toast-demo {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ring: 0 0 0 1px var(--line), 0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  position: relative;
  width: 23.0769em;
  max-width: 100%;
  padding-bottom: 4em;
  color: var(--dh-fg, #171717);
  font-size: 0.8125em;
  line-height: 1.5385em;
  text-align: left;
}
.dh-toast-card {
  overflow: hidden;
  border-radius: 0.9231em;
  background: var(--dh-raised, #fff);
  box-shadow: var(--ring);
}
.dh-toast-card header {
  display: flex;
  align-items: center;
  gap: 0.6154em;
  padding: 0.9231em 1.2308em 0.7692em;
}
.dh-toast-card h3 {
  margin: 0;
  font-size: 1.0769em;
  font-weight: 500;
  line-height: 1.5385em;
  letter-spacing: -0.015em;
}
.dh-toast-card em {
  padding: 0.0769em 0.3846em;
  border-radius: 0.3077em;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: color-mix(in srgb, var(--accent) 80%, var(--dh-fg, #171717));
  font-size: 0.8462em;
  font-style: normal;
  font-weight: 500;
  line-height: 1.2308em;
}
.dh-toast-card label {
  display: grid;
  gap: 0.3846em;
  padding: 0 1.2308em 1.2308em;
}
.dh-toast-card label span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.8462em;
  line-height: 1.2308em;
}
.dh-toast-card input {
  min-width: 0;
  height: 2.4615em;
  padding: 0 0.7692em;
  border: 0;
  border-radius: 0.5385em;
  background: var(--dh-well, #ededeb);
  color: inherit;
  font: inherit;
  outline: none;
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-toast-card input:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-toast-card footer {
  display: flex;
  gap: 0.6154em;
  padding: 0.7692em 0.9231em;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, var(--dh-raised, #fff));
}
.dh-toast-btn {
  height: 2.1538em;
  padding: 0 0.7692em;
  border: 0;
  border-radius: 0.5385em;
  background: var(--dh-raised, #fff);
  color: inherit;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: var(--ring);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-toast-btn[data-tone="primary"] {
  margin-left: auto;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.3), 0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000), 0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
}
.dh-toast-btn:active,
.dh-toast button:active {
  transform: scale(0.97);
}
.dh-toast-demo button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}

/* For a real page, make the area position: fixed at the bottom of the window. */
.dh-toast-area {
  position: absolute;
  inset: auto 0 0;
  display: grid;
  justify-items: center;
  pointer-events: none;
}
.dh-toast {
  --hue: var(--accent);
  grid-area: 1 / 1;
  display: flex;
  align-items: center;
  gap: 0.6923em;
  height: 2.4615em;
  padding: 0 0.9231em 0 1em;
  border-radius: 0.7692em;
  background: var(--dh-fg, #171717);
  color: var(--dh-bg, #f7f7f6);
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  pointer-events: auto;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.2), 0 12px 24px -12px rgb(0 0 0 / 0.45);
  animation: dh-toast-in 280ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-toast::before {
  content: "";
  flex: none;
  width: 0.4615em;
  height: 0.4615em;
  border-radius: 50%;
  background: var(--hue);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--hue) 32%, transparent);
}
.dh-toast[data-kind="good"] {
  --hue: #1fa750;
}
.dh-toast[data-kind="bad"] {
  --hue: #d92d20;
}
.dh-toast:has(button) {
  padding-right: 0.3077em;
}
.dh-toast button {
  height: 1.8462em;
  margin-left: 0.1538em;
  padding: 0 0.6154em;
  border: 0;
  border-radius: 0.5385em;
  background: color-mix(in srgb, var(--dh-bg, #f7f7f6) 16%, transparent);
  color: inherit;
  font: inherit;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1), background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-toast[data-leaving] {
  animation: dh-toast-out 150ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
@media (hover: hover) and (pointer: fine) {
  .dh-toast button:hover {
    background: color-mix(in srgb, var(--dh-bg, #f7f7f6) 26%, transparent);
  }
}
@keyframes dh-toast-in {
  from {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(0.6154em) scale(0.97);
  }
}
@keyframes dh-toast-out {
  to {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(0.3077em) scale(0.97);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-toast,
  .dh-toast[data-leaving] {
    animation: dh-toast-fade 150ms both;
  }
  .dh-toast[data-leaving] {
    animation-direction: reverse;
  }
  .dh-toast-btn,
  .dh-toast button {
    transition: none;
  }
}
@keyframes dh-toast-fade {
  from {
    opacity: 0;
  }
}`,
    js: `/* Each button shows one toast. A new toast replaces the one on screen, and a
   toast leaves after four seconds unless the pointer or keyboard is on it. */
document.querySelectorAll(".dh-toast-demo").forEach((demo) => {
  const area = demo.querySelector(".dh-toast-area");
  let timer;

  const leave = (toast) => {
    if (!toast || toast.hasAttribute("data-leaving")) return;
    toast.setAttribute("data-leaving", "");
    setTimeout(() => toast.remove(), 150);
  };

  const wait = (toast) => {
    clearTimeout(timer);
    timer = setTimeout(() => leave(toast), 4000);
  };

  const show = ({ kind, text, action }) => {
    area.querySelectorAll(".dh-toast").forEach(leave);
    const toast = document.createElement("div");
    toast.className = "dh-toast";
    toast.dataset.kind = kind;
    toast.setAttribute("role", kind === "bad" ? "alert" : "status");
    const words = document.createElement("span");
    words.textContent = text;
    toast.append(words);
    if (action) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = action;
      button.addEventListener("click", () => leave(toast));
      toast.append(button);
    }
    toast.addEventListener("pointerenter", () => clearTimeout(timer));
    toast.addEventListener("pointerleave", () => wait(toast));
    toast.addEventListener("focusin", () => clearTimeout(timer));
    toast.addEventListener("focusout", () => wait(toast));
    area.append(toast);
    wait(toast);
  };

  demo.querySelectorAll(".dh-toast-btn").forEach((button) => {
    button.addEventListener("click", () => show(button.dataset));
  });
});`,
    react: `import { useEffect, useState } from "react";
import "./toast.css";

/* One toast. It calls onDone after four seconds, unless the pointer or the
   keyboard is on it.

   <Toast kind="bad" action="Try again" onAction={retry} onDone={clear}>Could not save</Toast> */
export function Toast({ kind = "info", action, onAction, onDone, children }) {
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || !onDone) return;
    const timer = setTimeout(onDone, 4000);
    return () => clearTimeout(timer);
  }, [held, onDone]);

  return (
    <div
      className="dh-toast"
      data-kind={kind}
      role={kind === "bad" ? "alert" : "status"}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <span>{children}</span>
      {action && (
        <button type="button" onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  );
}

const samples = [
  { label: "Invite", kind: "info", text: "Invite sent to Maya Okafor", action: "Undo" },
  { label: "Publish", kind: "bad", text: "Could not publish", action: "Try again" },
  { label: "Save", kind: "good", text: "Changes saved", tone: "primary" },
];

export function Example() {
  const [toast, setToast] = useState({ id: 0, kind: "good", text: "Changes saved", stay: true });
  const clear = () => setToast(null);

  return (
    <div className="dh-toast-demo">
      <div className="dh-toast-card">
        <header>
          <h3>Workspace</h3>
          <em>Draft</em>
        </header>
        <label>
          <span>Name</span>
          <input type="text" defaultValue="Logoipsum studio" />
        </label>
        <footer>
          {samples.map((sample) => (
            <button
              className="dh-toast-btn"
              type="button"
              data-tone={sample.tone}
              key={sample.label}
              onClick={() => setToast({ ...sample, id: Date.now() })}
            >
              {sample.label}
            </button>
          ))}
        </footer>
      </div>
      <div className="dh-toast-area" aria-live="polite">
        {toast && (
          <Toast
            key={toast.id}
            kind={toast.kind}
            action={toast.action}
            onAction={clear}
            onDone={toast.stay ? undefined : clear}
          >
            {toast.text}
          </Toast>
        )}
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'alert',
    name: 'Alert',
    group: 'Status',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'A banner that sits in the page with a title, a line of text and room for one action, marked and faintly tinted for success, a warning, an error or plain news. The cross dismisses it.',
    hasAccent: true,
    html: `<div class="dh-alert-stack">
  <div class="dh-alert" data-kind="good" role="status">
    <div>
      <strong>Payment received</strong>
      <p>Invoice 1042 is paid. Your receipt is on its way.</p>
    </div>
    <button type="button" aria-label="Dismiss">
      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" /></svg>
    </button>
  </div>
  <div class="dh-alert" data-kind="warn" role="status">
    <div>
      <strong>Your trial ends in 3 days</strong>
      <p>Add a card to keep your projects.</p>
    </div>
    <a href="#">Add a card</a>
    <button type="button" aria-label="Dismiss">
      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" /></svg>
    </button>
  </div>
  <div class="dh-alert" data-kind="bad" role="alert">
    <div>
      <strong>We could not reach your domain</strong>
      <p>Check the DNS records for example.com.</p>
    </div>
    <a href="#">Try again</a>
  </div>
  <div class="dh-alert" data-kind="info" role="status">
    <div>
      <strong>A new version is ready</strong>
      <p>Reload the page to get it.</p>
    </div>
    <a href="#">Reload</a>
    <button type="button" aria-label="Dismiss">
      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" /></svg>
    </button>
  </div>
</div>`,
    css: `/* An alert: a banner that sits in the page, with a title, a line of text, room
   for one action and a cross to dismiss it. The bar and the faint tint take
   the colour of its kind: good, warn, bad or info (the accent). */
.dh-alert-stack {
  display: grid;
  gap: 8px;
  width: 440px;
  max-width: 100%;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-alert {
  --hue: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 10px 10px 22px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--hue) 5%, var(--dh-raised, #fff));
  color: var(--dh-fg, #171717);
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--hue) 16%, var(--line)),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  animation: dh-alert-in 280ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-alert::before {
  content: "";
  position: absolute;
  inset: 10px auto 10px 10px;
  width: 3px;
  border-radius: 2px;
  background: var(--hue);
}
.dh-alert[data-kind="good"] {
  --hue: #1fa750;
}
.dh-alert[data-kind="warn"] {
  --hue: #e39b0b;
}
.dh-alert[data-kind="bad"] {
  --hue: #d92d20;
}
.dh-alert > div {
  flex: 1;
  min-width: 0;
}
.dh-alert strong {
  display: block;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.dh-alert p {
  margin: 0;
  color: var(--dh-muted, #5c5c5c);
}
.dh-alert > a {
  display: grid;
  flex: none;
  place-items: center;
  height: 28px;
  padding: 0 10px;
  border-radius: 7px;
  background: var(--dh-raised, #fff);
  color: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-decoration: none;
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-alert > button {
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: none;
  color: var(--dh-faint, #8a8a8a);
  cursor: pointer;
  transition:
    transform 150ms cubic-bezier(0.23, 1, 0.32, 1),
    background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-alert svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
}
.dh-alert > a:active,
.dh-alert > button:active {
  transform: scale(0.96);
}
.dh-alert :is(a, button):focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}
.dh-alert[data-leaving] {
  animation: dh-alert-out 150ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
@media (hover: hover) and (pointer: fine) {
  .dh-alert > button:hover {
    background: color-mix(in srgb, var(--dh-fg, #171717) 6%, transparent);
    color: var(--dh-fg, #171717);
  }
}
@keyframes dh-alert-in {
  from {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(-4px);
  }
}
@keyframes dh-alert-out {
  to {
    opacity: 0;
    filter: blur(4px);
    transform: scale(0.98);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-alert,
  .dh-alert[data-leaving] {
    animation: none;
  }
  .dh-alert > a,
  .dh-alert > button {
    transition: none;
  }
}`,
    js: `/* The cross fades its alert out, then takes it off the page. */
document.querySelectorAll(".dh-alert > button").forEach((button) => {
  button.addEventListener("click", () => {
    const alert = button.closest(".dh-alert");
    alert.setAttribute("data-leaving", "");
    setTimeout(() => alert.remove(), 150);
  });
});`,
    react: `import { useState } from "react";
import "./alert.css";

/* An inline banner. kind is "good", "warn", "bad" or "info". Give it an action
   to show a small button, and onDismiss to show the cross.

   <Alert kind="warn" title="Your trial ends in 3 days" action="Add a card" href="/billing" onDismiss={hide}>Add a card to keep your projects.</Alert> */
export function Alert({ kind = "info", title, action, href = "#", onDismiss, children }) {
  return (
    <div className="dh-alert" data-kind={kind} role={kind === "bad" ? "alert" : "status"}>
      <div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
      {action && <a href={href}>{action}</a>}
      {onDismiss && (
        <button type="button" aria-label="Dismiss" onClick={onDismiss}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M3 3l6 6M9 3l-6 6" />
          </svg>
        </button>
      )}
    </div>
  );
}

export function Example() {
  const [hidden, setHidden] = useState([]);
  const hide = (name) => () => setHidden((list) => [...list, name]);
  const shown = (name) => !hidden.includes(name);

  return (
    <div className="dh-alert-stack">
      {shown("paid") && (
        <Alert kind="good" title="Payment received" onDismiss={hide("paid")}>
          Invoice 1042 is paid. Your receipt is on its way.
        </Alert>
      )}
      {shown("trial") && (
        <Alert kind="warn" title="Your trial ends in 3 days" action="Add a card" onDismiss={hide("trial")}>
          Add a card to keep your projects.
        </Alert>
      )}
      <Alert kind="bad" title="We could not reach your domain" action="Try again">
        Check the DNS records for example.com.
      </Alert>
      {shown("version") && (
        <Alert kind="info" title="A new version is ready" action="Reload" onDismiss={hide("version")}>
          Reload the page to get it.
        </Alert>
      )}
    </div>
  );
}`,
  },
  {
    slug: 'tooltip',
    name: 'Tooltip and popover',
    group: 'Controls',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'A small toolbar with both: a dark hint that shows on hover and on keyboard focus, and a floating card that opens on a click and closes on Escape or a click outside.',
    hasAccent: true,
    html: `<div class="dh-tip-demo">
  <div class="dh-tip-bar">
    <i aria-hidden="true"></i>
    <p><b>Q4 launch plan</b><span>Edited 2 minutes ago</span></p>
    <span class="dh-tip" data-peek>
      <button class="dh-tip-btn" type="button" data-icon aria-label="Copy link" aria-describedby="dh-tip-copy">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.500 2A2.500 2.500 0 0 0 5 4.500V5h6.500A3.500 3.500 0 0 1 15 8.500V15h.500a2.500 2.500 0 0 0 2.500-2.500v-8A2.500 2.500 0 0 0 15.500 2h-8Z" /><path d="M2 8.500A2.500 2.500 0 0 1 4.500 6h7A2.500 2.500 0 0 1 14 8.500v7a2.500 2.500 0 0 1-2.500 2.500h-7A2.500 2.500 0 0 1 2 15.500v-7Z" /></svg>
      </button>
      <span class="dh-tip-bubble" role="tooltip" id="dh-tip-copy">Copy link <kbd>C</kbd></span>
    </span>
    <span class="dh-pop">
      <button class="dh-tip-btn" type="button" data-tone="primary" aria-expanded="true" aria-controls="dh-pop-share">Share</button>
      <div class="dh-pop-panel" id="dh-pop-share" role="dialog" aria-label="Share this page" data-open>
        <strong>Share this page</strong>
        <p>Send the link to anyone who should see it.</p>
        <div class="dh-pop-row">
          <input type="text" value="example.com/q4-plan" readonly aria-label="Link" />
          <button class="dh-pop-copy" type="button">Copy</button>
        </div>
        <footer>Anyone with the link <em>Can view</em></footer>
      </div>
    </span>
  </div>
</div>`,
    css: `/* A tooltip and a popover on one small toolbar. The tooltip is a dark hint
   that shows on hover and on keyboard focus, with no script. The popover is a
   floating card that opens on a click. */
.dh-tip-demo {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ring: 0 0 0 1px var(--line), 0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  width: 400px;
  max-width: 100%;
  padding: 36px 0 180px;
  color: var(--dh-fg, #171717);
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-tip-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 10px 10px 12px;
  border-radius: 12px;
  background: var(--dh-raised, #fff);
  box-shadow: var(--ring);
}
/* The page's picture: a small accent tile that thins out into dots. */
.dh-tip-bar > i {
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 82%, #000), var(--accent));
  -webkit-mask-image: linear-gradient(#000 30%, transparent), radial-gradient(circle, #000 1.1px, transparent 1.4px);
  mask-image: linear-gradient(#000 30%, transparent), radial-gradient(circle, #000 1.1px, transparent 1.4px);
  -webkit-mask-size: auto, 4px 4px;
  mask-size: auto, 4px 4px;
}
.dh-tip-bar > p {
  display: grid;
  flex: 1;
  min-width: 0;
  margin: 0 0 0 2px;
}
.dh-tip-bar b {
  overflow: hidden;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dh-tip-bar p span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
  line-height: 16px;
}
.dh-tip,
.dh-pop {
  position: relative;
  display: inline-flex;
  flex: none;
}
.dh-tip-btn,
.dh-pop-copy {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: var(--dh-raised, #fff);
  color: inherit;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: var(--ring);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-tip-btn[data-icon] {
  width: 32px;
  padding: 0;
  color: var(--dh-muted, #5c5c5c);
}
.dh-tip-btn[data-tone="primary"] {
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
}
.dh-tip-btn svg {
  width: 14px;
  height: 14px;
  fill: currentColor;
}
.dh-tip-btn:active,
.dh-pop-copy:active {
  transform: scale(0.97);
}
.dh-tip-demo :is(button, input):focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}

/* The tooltip sits above its button and never takes the pointer. */
.dh-tip-bubble {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 4px 0 8px;
  border-radius: 7px;
  background: var(--dh-fg, #171717);
  color: var(--dh-bg, #f7f7f6);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translateX(-50%) translateY(2px) scale(0.97);
  transform-origin: 50% 100%;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.2), 0 8px 16px -8px rgb(0 0 0 / 0.4);
  transition:
    opacity 120ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 120ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-tip-bubble kbd {
  display: grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dh-bg, #f7f7f6) 18%, transparent);
  font: 500 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
}
/* data-peek shows the hint before anyone has pointed at the toolbar. */
.dh-tip:focus-within .dh-tip-bubble,
.dh-tip[data-peek] .dh-tip-bubble {
  opacity: 1;
  transform: translateX(-50%);
  transition-duration: 150ms;
}
@media (hover: hover) and (pointer: fine) {
  .dh-tip:hover .dh-tip-bubble {
    opacity: 1;
    transform: translateX(-50%);
    transition-duration: 150ms;
    transition-delay: 300ms;
  }
}

/* The popover hangs from the right edge of its button. */
.dh-pop-panel {
  position: absolute;
  top: calc(100% + 16px);
  right: 0;
  z-index: 1;
  overflow: hidden;
  width: 264px;
  padding: 12px;
  border-radius: 12px;
  background: var(--dh-raised, #fff);
  box-shadow: var(--ring), 0 14px 28px -14px rgb(0 0 0 / 0.28);
  opacity: 0;
  visibility: hidden;
  transform: scale(0.97);
  transform-origin: 100% 0;
  transition:
    opacity 120ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 120ms cubic-bezier(0.23, 1, 0.32, 1),
    visibility 0s 120ms;
}
.dh-pop-panel[data-open] {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition-duration: 150ms, 150ms, 0s;
  transition-delay: 0s;
}
.dh-pop-panel strong {
  display: block;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.015em;
}
.dh-pop-panel p {
  margin: 0 0 10px;
  color: var(--dh-muted, #5c5c5c);
}
.dh-pop-row {
  display: flex;
  gap: 8px;
}
.dh-pop-row input {
  flex: 1;
  min-width: 0;
  height: 28px;
  padding: 0 8px;
  border: 0;
  border-radius: 7px;
  background: var(--dh-well, #ededeb);
  color: var(--dh-muted, #5c5c5c);
  font: 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
}
.dh-pop-copy {
  flex: none;
  height: 28px;
  padding: 0 10px;
  border-radius: 7px;
}
.dh-pop-panel footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 12px -12px -12px;
  padding: 8px 12px;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, var(--dh-raised, #fff));
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
  line-height: 16px;
}
.dh-pop-panel em {
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: color-mix(in srgb, var(--accent) 80%, var(--dh-fg, #171717));
  font-size: 11px;
  font-style: normal;
  font-weight: 500;
}
@media (prefers-reduced-motion: reduce) {
  .dh-tip-bubble,
  .dh-tip:focus-within .dh-tip-bubble,
  .dh-tip[data-peek] .dh-tip-bubble {
    transform: translateX(-50%);
  }
  .dh-pop-panel,
  .dh-pop-panel[data-open] {
    transform: none;
  }
  .dh-tip-btn,
  .dh-pop-copy {
    transition: none;
  }
}`,
    js: `/* The tooltip needs no script, apart from hiding the one shown as an example
   once someone points at the toolbar. The rest opens and closes the popover,
   and makes its Copy button work. */
document.querySelectorAll(".dh-tip-demo").forEach((demo) => {
  demo.addEventListener(
    "pointerenter",
    () => demo.querySelectorAll("[data-peek]").forEach((tip) => tip.removeAttribute("data-peek")),
    { once: true },
  );
});

document.querySelectorAll(".dh-pop").forEach((pop) => {
  const button = pop.querySelector(".dh-tip-btn");
  const panel = pop.querySelector(".dh-pop-panel");
  const copy = pop.querySelector(".dh-pop-copy");

  const set = (open) => {
    panel.toggleAttribute("data-open", open);
    button.setAttribute("aria-expanded", String(open));
  };

  button.addEventListener("click", () => {
    const open = !panel.hasAttribute("data-open");
    set(open);
    if (open) panel.querySelector("input").select();
  });

  document.addEventListener("pointerdown", (event) => {
    if (!pop.contains(event.target)) set(false);
  });

  pop.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !panel.hasAttribute("data-open")) return;
    set(false);
    button.focus();
  });

  /* The label changes on the click, before the clipboard answers. */
  copy.addEventListener("click", () => {
    copy.textContent = "Copied";
    const failed = () => (copy.textContent = "Copy failed");
    try {
      navigator.clipboard.writeText(panel.querySelector("input").value).catch(failed);
    } catch {
      failed();
    }
    setTimeout(() => (copy.textContent = "Copy"), 1600);
  });
});`,
    react: `import { cloneElement, useEffect, useId, useRef, useState } from "react";
import "./tooltip.css";

/* A hint for one control. It shows on hover and on keyboard focus.

   peek shows it without a hover, as an example.

   <Tooltip text="Copy link"><button aria-label="Copy link">…</button></Tooltip> */
export function Tooltip({ text, keys, peek = false, children }) {
  const id = useId();
  return (
    <span className="dh-tip" data-peek={peek ? "" : undefined}>
      {cloneElement(children, { "aria-describedby": id })}
      <span className="dh-tip-bubble" role="tooltip" id={id}>
        {text} {keys && <kbd>{keys}</kbd>}
      </span>
    </span>
  );
}

/* A small panel under a button. It closes on Escape or a click outside.

   <Popover label="Share" title="Share this page">…</Popover> */
export function Popover({ label, title, note, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  const root = useRef(null);
  const button = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const away = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const keys = (event) => {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    button.current.focus();
  };

  return (
    <span className="dh-pop" ref={root} onKeyDown={keys}>
      <button
        className="dh-tip-btn"
        type="button"
        data-tone="primary"
        ref={button}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {label}
      </button>
      <div className="dh-pop-panel" id={id} role="dialog" aria-label={title} data-open={open ? "" : undefined}>
        <strong>{title}</strong>
        {children}
        {note && <footer>{note}</footer>}
      </div>
    </span>
  );
}

export function Example() {
  const link = "example.com/q4-plan";
  const [label, setLabel] = useState("Copy");
  const [peek, setPeek] = useState(true);

  /* The label changes on the click, before the clipboard answers. */
  const copy = () => {
    setLabel("Copied");
    const failed = () => setLabel("Copy failed");
    try {
      navigator.clipboard.writeText(link).catch(failed);
    } catch {
      failed();
    }
    setTimeout(() => setLabel("Copy"), 1600);
  };

  return (
    <div className="dh-tip-demo" onPointerEnter={() => setPeek(false)}>
      <div className="dh-tip-bar">
        <i aria-hidden="true" />
        <p>
          <b>Q4 launch plan</b>
          <span>Edited 2 minutes ago</span>
        </p>
        <Tooltip text="Copy link" keys="C" peek={peek}>
          <button className="dh-tip-btn" type="button" data-icon="" aria-label="Copy link">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M7.500 2A2.500 2.500 0 0 0 5 4.500V5h6.500A3.500 3.500 0 0 1 15 8.500V15h.500a2.500 2.500 0 0 0 2.500-2.500v-8A2.500 2.500 0 0 0 15.500 2h-8Z" />
              <path d="M2 8.500A2.500 2.500 0 0 1 4.500 6h7A2.500 2.500 0 0 1 14 8.500v7a2.500 2.500 0 0 1-2.500 2.500h-7A2.500 2.500 0 0 1 2 15.500v-7Z" />
            </svg>
          </button>
        </Tooltip>
        <Popover
          label="Share"
          title="Share this page"
          note={
            <>
              Anyone with the link <em>Can view</em>
            </>
          }
          defaultOpen
        >
          <p>Send the link to anyone who should see it.</p>
          <div className="dh-pop-row">
            <input type="text" value={link} readOnly aria-label="Link" />
            <button className="dh-pop-copy" type="button" onClick={copy}>
              {label}
            </button>
          </div>
        </Popover>
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    group: 'Controls',
    description: 'A modal with a header, content and two actions, plus a small one that asks before deleting, both opened from a project row. It is built on the dialog element, so focus stays inside and Escape closes it, and on a phone it becomes a bottom sheet.',
    hasAccent: true,
    html: `<div class="dh-dialog-demo">
  <div class="dh-dialog-card">
    <i aria-hidden="true"></i>
    <p><b>Q4 launch plan</b><span>12 files · Edited 2 days ago</span></p>
    <button class="dh-dialog-btn" type="button" data-opens="dh-dialog-edit">Rename</button>
    <button class="dh-dialog-btn" type="button" data-tone="quiet-danger" data-opens="dh-dialog-delete">Delete</button>
  </div>

  <dialog class="dh-dialog" id="dh-dialog-edit" aria-labelledby="dh-dialog-edit-title">
    <form method="dialog">
      <header>
        <h2 id="dh-dialog-edit-title">Rename project</h2>
        <p>The new name shows up for everyone on your team.</p>
      </header>
      <label>
        <span>Name</span>
        <input type="text" value="Q4 launch plan" autofocus />
      </label>
      <footer>
        <button class="dh-dialog-btn" type="button" data-close>Cancel</button>
        <button class="dh-dialog-btn" type="submit" data-tone="primary">Save</button>
      </footer>
    </form>
  </dialog>

  <dialog class="dh-dialog" id="dh-dialog-delete" data-size="small" role="alertdialog" aria-labelledby="dh-dialog-delete-title" aria-describedby="dh-dialog-delete-text">
    <form method="dialog">
      <header>
        <h2 id="dh-dialog-delete-title">Delete this project?</h2>
        <p id="dh-dialog-delete-text">Q4 launch plan and its 12 files will be gone for good. This cannot be undone.</p>
      </header>
      <footer>
        <button class="dh-dialog-btn" type="button" data-close autofocus>Cancel</button>
        <button class="dh-dialog-btn" type="submit" data-tone="danger">Delete project</button>
      </footer>
    </form>
  </dialog>
</div>`,
    css: `/* A modal built on the dialog element, so the browser keeps focus inside it
   and Escape closes it. A project row opens two: one with a field, and a small
   one that asks before deleting. On a phone it becomes a sheet at the bottom
   of the screen. Sizes are in em, 1em to the em at the usual 1.2308em. */
.dh-dialog-demo {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ring: 0 0 0 1px var(--line), 0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  width: 30.7692em;
  max-width: 100%;
  color: var(--dh-fg, #171717);
  font-size: 0.8125em;
  line-height: 1.5385em;
  text-align: left;
}
.dh-dialog-card {
  display: flex;
  align-items: center;
  gap: 0.6154em;
  padding: 0.7692em 0.7692em 0.7692em 0.9231em;
  border-radius: 0.9231em;
  background: var(--dh-raised, #fff);
  box-shadow: var(--ring);
}
/* The project's picture: a small accent tile that thins out into dots. */
.dh-dialog-card > i {
  flex: none;
  width: 2.4615em;
  height: 2.4615em;
  border-radius: 0.6154em;
  background: linear-gradient(color-mix(in srgb, var(--accent) 82%, #000), var(--accent));
  -webkit-mask-image: linear-gradient(#000 30%, transparent), radial-gradient(circle, #000 0.085em, transparent 0.108em);
  mask-image: linear-gradient(#000 30%, transparent), radial-gradient(circle, #000 0.085em, transparent 0.108em);
  -webkit-mask-size: auto, 0.308em 0.308em;
  mask-size: auto, 0.308em 0.308em;
}
.dh-dialog-card > p {
  display: grid;
  flex: 1;
  min-width: 0;
  margin: 0 0 0 0.1538em;
}
.dh-dialog-card b {
  overflow: hidden;
  font-weight: 500;
  line-height: 1.3846em;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dh-dialog-card span {
  overflow: hidden;
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.9231em;
  line-height: 1.2308em;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dh-dialog-btn {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: 2.4615em;
  padding: 0 0.9231em;
  border: 0;
  border-radius: 0.6154em;
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: var(--ring);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-dialog-btn[data-tone="quiet-danger"] {
  color: #d92d20;
}
.dh-dialog-btn:is([data-tone="primary"], [data-tone="danger"]) {
  --fill: var(--accent);
  background: linear-gradient(color-mix(in srgb, var(--fill) 84%, #fff), var(--fill));
  color: var(--dh-on-accent, #fff);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.3), 0 0 0 1px color-mix(in srgb, var(--fill) 78%, #000), 0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
}
.dh-dialog-btn[data-tone="danger"] {
  --fill: #d92d20;
  color: #fff;
}
.dh-dialog-btn:active {
  transform: scale(0.97);
}
.dh-dialog-demo :is(button, input):focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}

.dh-dialog {
  overflow: hidden;
  width: 29.2308em;
  max-width: calc(100% - 2.4615em);
  padding: 0;
  border: 0;
  border-radius: 1.0769em;
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  font-size: 1em;
  line-height: 1.5385em;
  text-align: left;
  box-shadow: var(--ring), 0 14px 28px -14px rgb(0 0 0 / 0.35);
}
.dh-dialog[data-size="small"] {
  width: 26.1538em;
}
.dh-dialog[open] {
  animation: dh-dialog-in 240ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-dialog::backdrop {
  background: rgb(0 0 0 / 0.3);
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px);
  animation: dh-dialog-fade 240ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-dialog[data-closing] {
  animation: dh-dialog-out 200ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-dialog[data-closing]::backdrop {
  animation: dh-dialog-fade 200ms cubic-bezier(0.23, 1, 0.32, 1) reverse both;
}
.dh-dialog header {
  padding: 1.0769em 1.2308em 1.0769em;
}
.dh-dialog h2 {
  margin: 0;
  font-size: 1.0769em;
  font-weight: 500;
  line-height: 1.5385em;
  letter-spacing: -0.015em;
}
.dh-dialog p {
  margin: 0.1538em 0 0;
  color: var(--dh-muted, #5c5c5c);
}
.dh-dialog label {
  display: grid;
  gap: 0.3846em;
  padding: 0 1.2308em 1.2308em;
}
.dh-dialog label span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.8462em;
  line-height: 1.2308em;
}
.dh-dialog input {
  min-width: 0;
  height: 2.4615em;
  padding: 0 0.7692em;
  border: 0;
  border-radius: 0.5385em;
  background: var(--dh-well, #ededeb);
  color: inherit;
  font: inherit;
  outline: none;
  transition: box-shadow 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-dialog-demo .dh-dialog input:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-dialog footer {
  display: flex;
  justify-content: space-between;
  gap: 0.6154em;
  padding: 0.7692em 0.9231em;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, var(--dh-raised, #fff));
}

/* A sheet on a phone: it rises from the bottom, and the confirm goes on top. */
@media (max-width: 480px) {
  .dh-dialog,
  .dh-dialog[data-size="small"] {
    width: 100%;
    max-width: none;
    margin-bottom: 0;
    border-radius: 1.0769em 1.0769em 0 0;
  }
  .dh-dialog[open] {
    animation-name: dh-dialog-up;
    animation-duration: 320ms;
  }
  .dh-dialog[data-closing] {
    animation-name: dh-dialog-down;
  }
  .dh-dialog footer {
    flex-direction: column-reverse;
    padding: 0.9231em 1.2308em max(0.9231em, env(safe-area-inset-bottom));
  }
  .dh-dialog footer .dh-dialog-btn,
  .dh-dialog input {
    height: 3.3846em;
  }
  .dh-dialog input {
    font-size: 1rem;
  }
}

@keyframes dh-dialog-in {
  from {
    opacity: 0;
    transform: translateY(0.9231em) scale(0.98);
    filter: blur(4px);
  }
}
@keyframes dh-dialog-out {
  to {
    opacity: 0;
    transform: translateY(0.4615em) scale(0.98);
    filter: blur(4px);
  }
}
@keyframes dh-dialog-up {
  from {
    transform: translateY(100%);
  }
}
@keyframes dh-dialog-down {
  to {
    transform: translateY(100%);
  }
}
@keyframes dh-dialog-fade {
  from {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-dialog[open] {
    animation: dh-dialog-fade 200ms both;
  }
  .dh-dialog[data-closing] {
    animation: dh-dialog-fade 150ms reverse both;
  }
  .dh-dialog-btn,
  .dh-dialog input {
    transition: none;
  }
}`,
    js: `/* Opens each dialog from its button, and lets it play its way out before it
   closes. The browser handles the focus trap and gives focus back. */
document.querySelectorAll(".dh-dialog-demo").forEach((demo) => {
  const shut = (dialog) => {
    if (dialog.hasAttribute("data-closing")) return;
    dialog.setAttribute("data-closing", "");
    setTimeout(() => {
      dialog.removeAttribute("data-closing");
      dialog.close();
    }, 200);
  };

  demo.querySelectorAll("[data-opens]").forEach((button) => {
    button.addEventListener("click", () => demo.querySelector("#" + button.dataset.opens).showModal());
  });

  demo.querySelectorAll(".dh-dialog").forEach((dialog) => {
    /* Escape. */
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      shut(dialog);
    });
    /* A click on the dimmed page behind it. */
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) shut(dialog);
    });
    dialog.querySelectorAll("[data-close]").forEach((button) => {
      button.addEventListener("click", () => shut(dialog));
    });
    /* Save or Delete: do the work here, then close. */
    dialog.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      shut(dialog);
    });
  });
});`,
    react: `import { useEffect, useId, useRef, useState } from "react";
import "./dialog.css";

/* A modal on the dialog element. Give it open and onClose; size="small" and
   danger make the confirmation that asks before deleting.

   <Dialog open={open} onClose={close} title="Rename project" confirm="Save" onConfirm={save}>…</Dialog> */
export function Dialog({
  open,
  onClose,
  title,
  text,
  size,
  danger = false,
  cancel = "Cancel",
  confirm = "Save",
  onConfirm,
  children,
}) {
  const dialog = useRef(null);
  const id = useId();

  /* Opening is at once. Closing plays the way out first. */
  useEffect(() => {
    const element = dialog.current;
    if (open) {
      element.removeAttribute("data-closing");
      if (!element.open) element.showModal();
      return;
    }
    if (!element.open) return;
    element.setAttribute("data-closing", "");
    const timer = setTimeout(() => {
      element.removeAttribute("data-closing");
      element.close();
    }, 200);
    return () => clearTimeout(timer);
  }, [open]);

  const submit = (event) => {
    event.preventDefault();
    if (onConfirm) onConfirm(event);
    onClose();
  };

  return (
    <dialog
      className="dh-dialog"
      ref={dialog}
      data-size={size}
      role={danger ? "alertdialog" : undefined}
      aria-labelledby={id + "-title"}
      aria-describedby={text ? id + "-text" : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <form method="dialog" onSubmit={submit}>
        <header>
          <h2 id={id + "-title"}>{title}</h2>
          {text && <p id={id + "-text"}>{text}</p>}
        </header>
        {children}
        <footer>
          <button className="dh-dialog-btn" type="button" onClick={onClose}>
            {cancel}
          </button>
          <button className="dh-dialog-btn" type="submit" data-tone={danger ? "danger" : "primary"}>
            {confirm}
          </button>
        </footer>
      </form>
    </dialog>
  );
}

export function Example() {
  const [shown, setShown] = useState(null);
  const close = () => setShown(null);

  return (
    <div className="dh-dialog-demo">
      <div className="dh-dialog-card">
        <i aria-hidden="true" />
        <p>
          <b>Q4 launch plan</b>
          <span>12 files · Edited 2 days ago</span>
        </p>
        <button className="dh-dialog-btn" type="button" onClick={() => setShown("edit")}>
          Rename
        </button>
        <button className="dh-dialog-btn" type="button" data-tone="quiet-danger" onClick={() => setShown("delete")}>
          Delete
        </button>
      </div>

      <Dialog
        open={shown === "edit"}
        onClose={close}
        title="Rename project"
        text="The new name shows up for everyone on your team."
        confirm="Save"
      >
        <label>
          <span>Name</span>
          <input type="text" defaultValue="Q4 launch plan" />
        </label>
      </Dialog>

      <Dialog
        open={shown === "delete"}
        onClose={close}
        size="small"
        danger
        title="Delete this project?"
        text="Q4 launch plan and its 12 files will be gone for good. This cannot be undone."
        confirm="Delete project"
      />
    </div>
  );
}`,
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    group: 'Controls',
    description: 'A panel that slides in from the side for filters or settings, opened from a project list. On a narrow screen it becomes a sheet that rises from the bottom, with a handle to close it.',
    hasAccent: true,
    html: `<div class="dh-drawer-demo">
  <div class="dh-drawer-card">
    <header>
      <h3>Projects</h3>
      <button class="dh-drawer-btn" type="button" data-opens="dh-drawer-filters">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5.750A.75.750 0 0 1 3.750 5h12.500a.75.750 0 0 1 0 1.500H3.750A.75.750 0 0 1 3 5.750Zm2.500 4.250a.75.750 0 0 1 .75-.75h7.500a.75.750 0 0 1 0 1.500h-7.500A.75.750 0 0 1 5.500 10Zm2.500 4.250a.75.750 0 0 1 .75-.75h2.500a.75.750 0 0 1 0 1.500h-2.500a.75.750 0 0 1-.75-.75Z" /></svg>
        Filters
        <em>2</em>
      </button>
    </header>
    <ul>
      <li><b>Q4 launch plan</b><span>Maya Okafor</span><small data-kind="good">Active</small></li>
      <li><b>Brand refresh</b><span>Jonas Weber</span><small data-kind="good">Active</small></li>
      <li><b>Help centre</b><span>Maya Okafor</span><small data-kind="warn">Paused</small></li>
    </ul>
  </div>

  <dialog class="dh-drawer" id="dh-drawer-filters" aria-labelledby="dh-drawer-filters-title">
    <form method="dialog">
      <button class="dh-drawer-grab" type="button" data-close aria-label="Close"></button>
      <header>
        <h2 id="dh-drawer-filters-title" tabindex="-1" autofocus>Filters</h2>
        <button class="dh-drawer-x" type="button" data-close aria-label="Close">
          <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" /></svg>
        </button>
      </header>
      <div class="dh-drawer-body">
        <fieldset>
          <legend>Status</legend>
          <label><input type="checkbox" checked /> Active <small>24</small></label>
          <label><input type="checkbox" checked /> Paused <small>6</small></label>
          <label><input type="checkbox" /> Archived <small>112</small></label>
        </fieldset>
        <fieldset>
          <legend>Owner</legend>
          <label><input type="radio" name="dh-drawer-owner" checked /> Anyone</label>
          <label><input type="radio" name="dh-drawer-owner" /> Maya Okafor</label>
          <label><input type="radio" name="dh-drawer-owner" /> My team</label>
        </fieldset>
      </div>
      <footer>
        <button class="dh-drawer-btn" type="reset">Reset</button>
        <button class="dh-drawer-btn" type="submit" data-tone="primary">Show results</button>
      </footer>
    </form>
  </dialog>
</div>`,
    css: `/* A drawer: a panel that slides in from the side for filters or settings,
   built on the dialog element so focus stays inside and Escape closes it.
   A project list opens it. On a narrow screen it becomes a sheet that rises
   from the bottom, with a handle. Sizes are in em, 1em to the em at the
   usual 1.2308em. */
.dh-drawer-demo {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ring: 0 0 0 1px var(--line), 0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  --gloss: inset 0 1px 0 rgb(255 255 255 / 0.3), 0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000), 0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
  width: 27.6923em;
  max-width: 100%;
  color: var(--dh-fg, #171717);
  font-size: 0.8125em;
  line-height: 1.5385em;
  text-align: left;
}
.dh-drawer-card {
  overflow: hidden;
  border-radius: 0.9231em;
  background: var(--dh-raised, #fff);
  box-shadow: var(--ring);
}
.dh-drawer-card header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.7692em 0.7692em 0.7692em 1.2308em;
}
.dh-drawer-card h3,
.dh-drawer h2 {
  margin: 0;
  font-size: 1.0769em;
  font-weight: 500;
  line-height: 1.5385em;
  letter-spacing: -0.015em;
}
.dh-drawer-card ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.dh-drawer-card li {
  display: flex;
  align-items: center;
  gap: 0.6154em;
  height: 2.9231em;
  padding: 0 1.2308em;
  border-top: 1px solid var(--line);
}
.dh-drawer-card b {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dh-drawer-card li span {
  width: 7.3846em;
  color: var(--dh-muted, #5c5c5c);
  white-space: nowrap;
}
/* A status is a dot in its colour, then the word. */
.dh-drawer-card li small {
  --hue: #1fa750;
  display: flex;
  align-items: center;
  gap: 0.4615em;
  width: 4.4615em;
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.9231em;
}
.dh-drawer-card li small::before {
  content: "";
  width: 0.4615em;
  height: 0.4615em;
  border-radius: 50%;
  background: var(--hue);
}
.dh-drawer-card li small[data-kind="warn"] {
  --hue: #e39b0b;
}

.dh-drawer-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4615em;
  height: 2.4615em;
  padding: 0 0.9231em;
  border: 0;
  border-radius: 0.6154em;
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: var(--ring);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-drawer-card .dh-drawer-btn {
  height: 2.1538em;
  padding: 0 0.4615em 0 0.6154em;
  border-radius: 0.5385em;
}
.dh-drawer-btn svg {
  width: 1.0769em;
  height: 1.0769em;
  fill: var(--dh-faint, #8a8a8a);
}
.dh-drawer-btn em {
  min-width: 1.2308em;
  padding: 0 0.3077em;
  border-radius: 0.3077em;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: color-mix(in srgb, var(--accent) 80%, var(--dh-fg, #171717));
  font: 500 0.8462em/1.2308em ui-monospace, SFMono-Regular, Menlo, monospace;
  text-align: center;
}
.dh-drawer-btn[data-tone="primary"] {
  flex: 1;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  color: var(--dh-on-accent, #fff);
  box-shadow: var(--gloss);
}
.dh-drawer-btn:active,
.dh-drawer-x:active {
  transform: scale(0.97);
}
.dh-drawer-demo :is(button, input, h2):focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}
.dh-drawer-demo h2:focus-visible {
  outline: none;
}

/* The panel floats a little off the edges of the window. */
.dh-drawer {
  inset: 0.6154em 0.6154em 0.6154em auto;
  overflow: hidden;
  width: 23.0769em;
  max-width: calc(100% - 1.2308em);
  height: auto;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 1.0769em;
  background: var(--dh-raised, #fff);
  color: var(--dh-fg, #171717);
  font-size: 1em;
  line-height: 1.5385em;
  text-align: left;
  box-shadow: var(--ring), 0 14px 28px -14px rgb(0 0 0 / 0.35);
}
.dh-drawer[open] {
  animation: dh-drawer-in 320ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-drawer[data-closing] {
  animation: dh-drawer-out 200ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-drawer::backdrop {
  background: rgb(0 0 0 / 0.3);
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px);
  animation: dh-drawer-fade 320ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-drawer[data-closing]::backdrop {
  animation: dh-drawer-fade 200ms cubic-bezier(0.23, 1, 0.32, 1) reverse both;
}
.dh-drawer form {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.dh-drawer header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.0769em 0.9231em 0.9231em 1.2308em;
}
.dh-drawer-x {
  display: grid;
  place-items: center;
  width: 1.8462em;
  height: 1.8462em;
  padding: 0;
  border: 0;
  border-radius: 0.5385em;
  background: none;
  color: var(--dh-faint, #8a8a8a);
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1), background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-drawer-x svg {
  width: 0.9231em;
  height: 0.9231em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
}
.dh-drawer-grab {
  display: none;
}
.dh-drawer-body {
  flex: 1;
  overflow-y: auto;
  border-top: 1px solid var(--line);
}
.dh-drawer fieldset {
  display: grid;
  gap: 0.1538em;
  margin: 0;
  padding: 0.9231em 0.6154em 0.6154em;
  border: 0;
}
.dh-drawer fieldset + fieldset {
  border-top: 1px solid var(--line);
}
.dh-drawer legend {
  float: left;
  width: 100%;
  margin-bottom: 0.3077em;
  padding: 0 0.6154em;
  color: var(--dh-faint, #8a8a8a);
  font-size: 0.8462em;
  font-weight: 500;
  line-height: 1.2308em;
}
.dh-drawer label {
  display: flex;
  align-items: center;
  gap: 0.7692em;
  min-height: 2.4615em;
  padding: 0 0.6154em;
  border-radius: 0.6154em;
  cursor: pointer;
  transition: background-color 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-drawer label small {
  margin-left: auto;
  color: var(--dh-faint, #8a8a8a);
  font: 0.8462em/1.2308em ui-monospace, SFMono-Regular, Menlo, monospace;
}
/* The boxes are wells that fill with the accent when ticked. */
.dh-drawer input {
  -webkit-appearance: none;
  appearance: none;
  display: grid;
  flex: none;
  place-items: center;
  width: 1.2308em;
  height: 1.2308em;
  margin: 0;
  border-radius: 0.3846em;
  background: var(--dh-well, #ededeb);
  box-shadow: inset 0 0 0 1px var(--line);
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-drawer input[type="radio"] {
  border-radius: 50%;
}
.dh-drawer input::before {
  content: "";
  width: 0.7692em;
  height: 0.7692em;
  background: var(--dh-on-accent, #fff);
  clip-path: polygon(14% 52%, 26% 40%, 42% 56%, 74% 22%, 86% 34%, 42% 80%);
  transform: scale(0);
  transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
}
.dh-drawer input[type="radio"]::before {
  width: 0.4615em;
  height: 0.4615em;
  border-radius: 50%;
  clip-path: none;
}
.dh-drawer input:checked {
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000), inset 0 1px 0 1px rgb(255 255 255 / 0.25);
}
.dh-drawer input:checked::before {
  transform: none;
}
.dh-drawer input:active {
  transform: scale(0.92);
}
.dh-drawer footer {
  display: flex;
  gap: 0.6154em;
  padding: 0.7692em 0.9231em;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, var(--dh-raised, #fff));
}
@media (hover: hover) and (pointer: fine) {
  .dh-drawer label:hover,
  .dh-drawer-x:hover {
    background: color-mix(in srgb, var(--dh-fg, #171717) 6%, transparent);
  }
}

/* A sheet on a narrow screen. */
@media (max-width: 640px) {
  .dh-drawer {
    inset: auto 0 0;
    width: 100%;
    max-width: none;
    max-height: 85%;
    border-radius: 1.0769em 1.0769em 0 0;
  }
  .dh-drawer[open] {
    animation-name: dh-drawer-up;
  }
  .dh-drawer[data-closing] {
    animation-name: dh-drawer-down;
  }
  .dh-drawer-x {
    display: none;
  }
  /* The handle is small, but the button around it is easy to hit. */
  .dh-drawer-grab {
    display: grid;
    place-items: center;
    align-self: center;
    width: 4.9231em;
    height: 1.8462em;
    margin-bottom: -0.7692em;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }
  .dh-drawer-grab::before {
    content: "";
    width: 2.7692em;
    height: 0.3846em;
    border-radius: 0.2308em;
    background: var(--dh-raised, #fff);
    box-shadow: var(--ring);
  }
  .dh-drawer label {
    min-height: 3.3846em;
  }
  .dh-drawer footer {
    flex-direction: column-reverse;
    padding: 0.9231em 1.2308em max(0.9231em, env(safe-area-inset-bottom));
  }
  .dh-drawer footer .dh-drawer-btn {
    flex: none;
    height: 3.3846em;
  }
}

@keyframes dh-drawer-in {
  from {
    transform: translateX(calc(100% + 1.2308em));
  }
}
@keyframes dh-drawer-out {
  to {
    transform: translateX(calc(100% + 1.2308em));
  }
}
@keyframes dh-drawer-up {
  from {
    transform: translateY(100%);
  }
}
@keyframes dh-drawer-down {
  to {
    transform: translateY(100%);
  }
}
@keyframes dh-drawer-fade {
  from {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-drawer[open] {
    animation: dh-drawer-fade 200ms both;
  }
  .dh-drawer[data-closing] {
    animation: dh-drawer-fade 150ms reverse both;
  }
  .dh-drawer-btn,
  .dh-drawer-x,
  .dh-drawer label,
  .dh-drawer input,
  .dh-drawer input::before {
    transition: none;
  }
}`,
    js: `/* Opens the drawer from its button, and lets it slide away before it closes.
   The browser handles the focus trap and gives focus back to the button. */
document.querySelectorAll(".dh-drawer-demo").forEach((demo) => {
  const shut = (drawer) => {
    if (drawer.hasAttribute("data-closing")) return;
    drawer.setAttribute("data-closing", "");
    setTimeout(() => {
      drawer.removeAttribute("data-closing");
      drawer.close();
    }, 200);
  };

  demo.querySelectorAll("[data-opens]").forEach((button) => {
    button.addEventListener("click", () => demo.querySelector("#" + button.dataset.opens).showModal());
  });

  demo.querySelectorAll(".dh-drawer").forEach((drawer) => {
    /* Escape. */
    drawer.addEventListener("cancel", (event) => {
      event.preventDefault();
      shut(drawer);
    });
    /* A click on the dimmed page behind it. */
    drawer.addEventListener("click", (event) => {
      if (event.target === drawer) shut(drawer);
    });
    drawer.querySelectorAll("[data-close]").forEach((button) => {
      button.addEventListener("click", () => shut(drawer));
    });
    /* Show results: read the form here, then close. */
    drawer.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      shut(drawer);
    });
  });
});`,
    react: `import { useEffect, useId, useRef, useState } from "react";
import "./drawer.css";

/* A panel that slides in from the right, and from the bottom on a narrow
   screen. Give it open and onClose; children go in the scrolling middle.

   <Drawer open={open} onClose={close} title="Filters" confirm="Show results" onConfirm={apply}>…</Drawer> */
export function Drawer({ open, onClose, title, reset = "Reset", confirm = "Show results", onConfirm, children }) {
  const drawer = useRef(null);
  const id = useId();

  /* Opening is at once. Closing slides away first. */
  useEffect(() => {
    const element = drawer.current;
    if (open) {
      element.removeAttribute("data-closing");
      if (!element.open) element.showModal();
      /* Focus starts on the title, not on the first button. */
      element.querySelector("h2").focus();
      return;
    }
    if (!element.open) return;
    element.setAttribute("data-closing", "");
    const timer = setTimeout(() => {
      element.removeAttribute("data-closing");
      element.close();
    }, 200);
    return () => clearTimeout(timer);
  }, [open]);

  const submit = (event) => {
    event.preventDefault();
    if (onConfirm) onConfirm(new FormData(event.currentTarget));
    onClose();
  };

  return (
    <dialog
      className="dh-drawer"
      ref={drawer}
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === drawer.current) onClose();
      }}
    >
      <form method="dialog" onSubmit={submit}>
        <button className="dh-drawer-grab" type="button" aria-label="Close" onClick={onClose} />
        <header>
          <h2 id={id} tabIndex={-1}>{title}</h2>
          <button className="dh-drawer-x" type="button" aria-label="Close" onClick={onClose}>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 3l6 6M9 3l-6 6" />
            </svg>
          </button>
        </header>
        <div className="dh-drawer-body">{children}</div>
        <footer>
          <button className="dh-drawer-btn" type="reset">
            {reset}
          </button>
          <button className="dh-drawer-btn" type="submit" data-tone="primary">
            {confirm}
          </button>
        </footer>
      </form>
    </dialog>
  );
}

const projects = [
  { name: "Q4 launch plan", owner: "Maya Okafor", status: "Active", kind: "good" },
  { name: "Brand refresh", owner: "Jonas Weber", status: "Active", kind: "good" },
  { name: "Help centre", owner: "Maya Okafor", status: "Paused", kind: "warn" },
];

export function Example() {
  const [open, setOpen] = useState(false);

  return (
    <div className="dh-drawer-demo">
      <div className="dh-drawer-card">
        <header>
          <h3>Projects</h3>
          <button className="dh-drawer-btn" type="button" onClick={() => setOpen(true)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 5.750A.75.750 0 0 1 3.750 5h12.500a.75.750 0 0 1 0 1.500H3.750A.75.750 0 0 1 3 5.750Zm2.500 4.250a.75.750 0 0 1 .75-.75h7.500a.75.750 0 0 1 0 1.500h-7.500A.75.750 0 0 1 5.500 10Zm2.500 4.250a.75.750 0 0 1 .75-.75h2.500a.75.750 0 0 1 0 1.500h-2.500a.75.750 0 0 1-.75-.75Z" />
            </svg>
            Filters
            <em>2</em>
          </button>
        </header>
        <ul>
          {projects.map((project) => (
            <li key={project.name}>
              <b>{project.name}</b>
              <span>{project.owner}</span>
              <small data-kind={project.kind}>{project.status}</small>
            </li>
          ))}
        </ul>
      </div>

      <Drawer open={open} onClose={() => setOpen(false)} title="Filters">
        <fieldset>
          <legend>Status</legend>
          <label>
            <input type="checkbox" name="status" value="active" defaultChecked /> Active <small>24</small>
          </label>
          <label>
            <input type="checkbox" name="status" value="paused" defaultChecked /> Paused <small>6</small>
          </label>
          <label>
            <input type="checkbox" name="status" value="archived" /> Archived <small>112</small>
          </label>
        </fieldset>
        <fieldset>
          <legend>Owner</legend>
          <label>
            <input type="radio" name="owner" value="anyone" defaultChecked /> Anyone
          </label>
          <label>
            <input type="radio" name="owner" value="maya" /> Maya Okafor
          </label>
          <label>
            <input type="radio" name="owner" value="team" /> My team
          </label>
        </fieldset>
      </Drawer>
    </div>
  );
}`,
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    group: 'Controls',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'Tabs in two looks on one project card: a raised pill that slides inside a soft track, and an accent line that slides under the chosen tab. The arrow keys move between them.',
    hasAccent: true,
    html: `<div class="dh-tabs-card">
  <div class="dh-tabs" data-kind="pill">
    <header>
      <p><b>Website redesign</b><span>example.com</span></p>
      <div class="dh-tabs-list" role="tablist" aria-label="Period">
        <button type="button" role="tab" id="dh-tabs-pill-1" aria-controls="dh-tabs-pill-panel-1" aria-selected="true">Week</button>
        <button type="button" role="tab" id="dh-tabs-pill-2" aria-controls="dh-tabs-pill-panel-2" aria-selected="false" tabindex="-1">Month</button>
        <button type="button" role="tab" id="dh-tabs-pill-3" aria-controls="dh-tabs-pill-panel-3" aria-selected="false" tabindex="-1">Year</button>
        <i class="dh-tabs-mark" aria-hidden="true"></i>
      </div>
    </header>
    <div class="dh-tabs-panel" role="tabpanel" id="dh-tabs-pill-panel-1" aria-labelledby="dh-tabs-pill-1" tabindex="0"><p class="dh-tabs-figure"><b>1,284</b><span>visits this week</span><em>+12%</em></p></div>
    <div class="dh-tabs-panel" role="tabpanel" id="dh-tabs-pill-panel-2" aria-labelledby="dh-tabs-pill-2" tabindex="0" hidden><p class="dh-tabs-figure"><b>5,902</b><span>visits this month</span><em>+8%</em></p></div>
    <div class="dh-tabs-panel" role="tabpanel" id="dh-tabs-pill-panel-3" aria-labelledby="dh-tabs-pill-3" tabindex="0" hidden><p class="dh-tabs-figure"><b>61,340</b><span>visits this year</span><em>+31%</em></p></div>
  </div>
  <div class="dh-tabs" data-kind="line">
    <div class="dh-tabs-list" role="tablist" aria-label="Project">
      <button type="button" role="tab" id="dh-tabs-line-1" aria-controls="dh-tabs-line-panel-1" aria-selected="true">Pages</button>
      <button type="button" role="tab" id="dh-tabs-line-2" aria-controls="dh-tabs-line-panel-2" aria-selected="false" tabindex="-1">Activity</button>
      <button type="button" role="tab" id="dh-tabs-line-3" aria-controls="dh-tabs-line-panel-3" aria-selected="false" tabindex="-1">Members</button>
      <button type="button" role="tab" id="dh-tabs-line-4" aria-controls="dh-tabs-line-panel-4" aria-selected="false" tabindex="-1">Settings</button>
      <i class="dh-tabs-mark" aria-hidden="true"></i>
    </div>
    <div class="dh-tabs-panel" role="tabpanel" id="dh-tabs-line-panel-1" aria-labelledby="dh-tabs-line-1" tabindex="0"><ul class="dh-tabs-rows"><li><span>Home</span><em data-dot="good">Live</em></li><li><span>Pricing</span><em data-dot="warn">In review</em></li><li><span>Journal</span><em data-dot="none">Draft</em></li></ul></div>
    <div class="dh-tabs-panel" role="tabpanel" id="dh-tabs-line-panel-2" aria-labelledby="dh-tabs-line-2" tabindex="0" hidden><ul class="dh-tabs-rows"><li><span>Maya Okafor changed Home</span><em>2h</em></li><li><span>Sam Jensen left a note on Pricing</span><em>5h</em></li><li><span>Maya Okafor added Journal</span><em>1d</em></li></ul></div>
    <div class="dh-tabs-panel" role="tabpanel" id="dh-tabs-line-panel-3" aria-labelledby="dh-tabs-line-3" tabindex="0" hidden><ul class="dh-tabs-rows"><li><span>Maya Okafor</span><em>Owner</em></li><li><span>Sam Jensen</span><em>Editor</em></li><li><span>Ella Marsh</span><em>Viewer</em></li></ul></div>
    <div class="dh-tabs-panel" role="tabpanel" id="dh-tabs-line-panel-4" aria-labelledby="dh-tabs-line-4" tabindex="0" hidden><ul class="dh-tabs-rows"><li><span>Address</span><em>example.com</em></li><li><span>Language</span><em>English</em></li><li><span>Search engines</span><em>Allowed</em></li></ul></div>
  </div>
</div>`,
    css: `/* Tabs in two looks, shown on one project card: a raised pill that slides
   inside a soft track, and an accent line that slides under the chosen tab.
   The script sets --x and --w on the list to the chosen tab's place. */
.dh-tabs-card {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  overflow: hidden;
  width: min(400px, 100%);
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-tabs-card :is(p, ul) {
  margin: 0;
  padding: 0;
  list-style: none;
}
.dh-tabs header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 14px 0 16px;
}
.dh-tabs header p {
  display: grid;
  min-width: 0;
}
.dh-tabs header b {
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.015em;
}
.dh-tabs header span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 11px;
  line-height: 16px;
}

.dh-tabs-list {
  position: relative;
  display: flex;
}
.dh-tabs-list button {
  position: relative;
  z-index: 1;
  border: 0;
  background: none;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 150ms var(--ease);
}
.dh-tabs-list button[aria-selected="true"] {
  color: var(--dh-fg, #171717);
}
.dh-tabs-list button:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-tabs-mark {
  position: absolute;
  left: 0;
  width: calc(var(--w, 0) * 1px);
  opacity: var(--on, 0);
  pointer-events: none;
  translate: calc(var(--x, 0) * 1px) 0;
}
.dh-tabs-list[data-ready] .dh-tabs-mark {
  transition:
    translate 320ms var(--ease),
    width 320ms var(--ease);
}

/* The pill: a raised chip in a sunk track. */
.dh-tabs[data-kind="pill"] .dh-tabs-list {
  flex: none;
  padding: 2px;
  border-radius: 8px;
  background: var(--dh-well, #ededeb);
}
.dh-tabs[data-kind="pill"] .dh-tabs-list button {
  height: 24px;
  padding: 0 10px;
  border-radius: 6px;
  font-size: 12px;
}
.dh-tabs[data-kind="pill"] .dh-tabs-mark {
  top: 2px;
  bottom: 2px;
  border-radius: 6px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 14%, transparent);
}

/* The line: an accent bar on the list's bottom edge. */
.dh-tabs[data-kind="line"] .dh-tabs-list {
  gap: 18px;
  padding: 0 16px;
  box-shadow: inset 0 -1px 0 var(--line);
}
.dh-tabs[data-kind="line"] .dh-tabs-list button {
  height: 36px;
  padding: 0;
  border-radius: 4px;
}
.dh-tabs[data-kind="line"] .dh-tabs-mark {
  bottom: 0;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--accent);
}

.dh-tabs-panel {
  outline: none;
  animation: dh-tabs-in 280ms var(--ease);
}
.dh-tabs-panel:focus-visible {
  box-shadow: inset 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-tabs-figure {
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 12px 16px 14px !important;
  color: var(--dh-muted, #5c5c5c);
}
.dh-tabs-figure b {
  color: var(--dh-fg, #171717);
  font-size: 24px;
  font-weight: 500;
  line-height: 28px;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.dh-tabs-figure em {
  align-self: center;
  margin-left: auto;
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, #1fa750 14%, transparent);
  color: color-mix(in srgb, #1fa750 70%, var(--dh-fg, #171717));
  font-size: 11px;
  font-style: normal;
  font-weight: 500;
  line-height: 16px;
}
.dh-tabs-rows {
  padding: 4px 0 6px !important;
}
.dh-tabs-rows li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 16px;
  padding: 7px 0;
}
.dh-tabs-rows li + li {
  border-top: 1px solid var(--line);
}
.dh-tabs-rows span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dh-tabs-rows em {
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
  font-style: normal;
}
.dh-tabs-rows em[data-dot]::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dh-faint, #8a8a8a);
}
.dh-tabs-rows em[data-dot="good"]::before {
  background: #1fa750;
}
.dh-tabs-rows em[data-dot="warn"]::before {
  background: #e39b0b;
}

@keyframes dh-tabs-in {
  from {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(-4px);
  }
}

@media (hover: hover) and (pointer: fine) {
  .dh-tabs-list button:hover {
    color: var(--dh-fg, #171717);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-tabs-list[data-ready] .dh-tabs-mark {
    transition: none;
  }
  .dh-tabs-panel {
    animation: dh-tabs-fade 150ms;
  }
}
@keyframes dh-tabs-fade {
  from {
    opacity: 0;
  }
}`,
    js: `/* Choosing a tab shows its panel and slides the mark under it.
   The arrow keys, Home and End move between tabs. */
document.querySelectorAll(".dh-tabs").forEach((root) => {
  const list = root.querySelector(".dh-tabs-list");
  const tabs = Array.from(list.querySelectorAll('[role="tab"]'));

  const place = () => {
    const tab = tabs.find((item) => item.getAttribute("aria-selected") === "true");
    list.style.setProperty("--x", tab.offsetLeft);
    list.style.setProperty("--w", tab.offsetWidth);
    list.style.setProperty("--on", 1);
  };

  const choose = (tab) => {
    tabs.forEach((item) => {
      const chosen = item === tab;
      item.setAttribute("aria-selected", String(chosen));
      item.tabIndex = chosen ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !chosen;
    });
    place();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => choose(tab));
    tab.addEventListener("keydown", (event) => {
      const last = tabs.length - 1;
      const to = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      tabs[to].focus();
      choose(tabs[to]);
    });
  });

  /* The mark is placed again whenever the list changes size. */
  new ResizeObserver(place).observe(list);
  place();
  requestAnimationFrame(() => requestAnimationFrame(() => list.setAttribute("data-ready", "")));
});`,
    react: `import { useEffect, useId, useRef, useState } from "react";
import "./tabs.css";

/* Tabs with a mark that slides to the chosen one. Anything passed as children
   sits beside the tabs, in a header row.

   <Tabs kind="pill" label="Period" items={[{ label: "Week", content: <p>1,284 visits</p> }]} /> */
export function Tabs({ kind = "line", label, items, initial = 0, children }) {
  const id = useId();
  const list = useRef(null);
  const [chosen, setChosen] = useState(initial);
  const [ready, setReady] = useState(false);

  /* Sets the chosen tab's left edge and width on the list, and again when the list changes size. */
  useEffect(() => {
    const place = () => {
      const tab = list.current.querySelector('[aria-selected="true"]');
      list.current.style.setProperty("--x", tab.offsetLeft);
      list.current.style.setProperty("--w", tab.offsetWidth);
      list.current.style.setProperty("--on", 1);
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(list.current);
    return () => watch.disconnect();
  }, [chosen]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const move = (event, index) => {
    const last = items.length - 1;
    const to = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    list.current.querySelectorAll('[role="tab"]')[to].focus();
    setChosen(to);
  };

  const tabs = (
    <div className="dh-tabs-list" role="tablist" aria-label={label} ref={list} data-ready={ready ? "" : undefined}>
      {items.map((item, index) => (
        <button
          type="button"
          role="tab"
          key={item.label}
          id={id + "tab" + index}
          aria-controls={id + "panel" + index}
          aria-selected={index === chosen}
          tabIndex={index === chosen ? 0 : -1}
          onClick={() => setChosen(index)}
          onKeyDown={(event) => move(event, index)}
        >
          {item.label}
        </button>
      ))}
      <i className="dh-tabs-mark" aria-hidden="true" />
    </div>
  );

  return (
    <div className="dh-tabs" data-kind={kind}>
      {children ? (
        <header>
          {children}
          {tabs}
        </header>
      ) : (
        tabs
      )}
      {items.map((item, index) => (
        <div
          className="dh-tabs-panel"
          role="tabpanel"
          key={item.label}
          id={id + "panel" + index}
          aria-labelledby={id + "tab" + index}
          tabIndex={0}
          hidden={index !== chosen}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

function Figure({ value, label, change }) {
  return (
    <p className="dh-tabs-figure">
      <b>{value}</b>
      <span>{label}</span>
      <em>{change}</em>
    </p>
  );
}

function Rows({ rows }) {
  return (
    <ul className="dh-tabs-rows">
      {rows.map(([name, value, dot]) => (
        <li key={name}>
          <span>{name}</span>
          <em data-dot={dot}>{value}</em>
        </li>
      ))}
    </ul>
  );
}

export function Example() {
  return (
    <div className="dh-tabs-card">
      <Tabs
        kind="pill"
        label="Period"
        items={[
          { label: "Week", content: <Figure value="1,284" label="visits this week" change="+12%" /> },
          { label: "Month", content: <Figure value="5,902" label="visits this month" change="+8%" /> },
          { label: "Year", content: <Figure value="61,340" label="visits this year" change="+31%" /> },
        ]}
      >
        <p>
          <b>Website redesign</b>
          <span>example.com</span>
        </p>
      </Tabs>
      <Tabs
        label="Project"
        items={[
          { label: "Pages", content: <Rows rows={[["Home", "Live", "good"], ["Pricing", "In review", "warn"], ["Journal", "Draft", "none"]]} /> },
          { label: "Activity", content: <Rows rows={[["Maya Okafor changed Home", "2h"], ["Sam Jensen left a note on Pricing", "5h"], ["Maya Okafor added Journal", "1d"]]} /> },
          { label: "Members", content: <Rows rows={[["Maya Okafor", "Owner"], ["Sam Jensen", "Editor"], ["Ella Marsh", "Viewer"]]} /> },
          { label: "Settings", content: <Rows rows={[["Address", "example.com"], ["Language", "English"], ["Search engines", "Allowed"]]} /> },
        ]}
      />
    </div>
  );
}`,
  },
  {
    slug: 'breadcrumbs',
    name: 'Breadcrumbs',
    group: 'Controls',
    description: 'A breadcrumb path at the top of a file card. It keeps its first and last levels and folds the rest into a "…" button, which opens the hidden levels as a small menu.',
    hasAccent: false,
    html: `<div class="dh-crumbs-card">
  <nav class="dh-crumbs" aria-label="Breadcrumb">
    <ol>
      <li><a href="#">Home</a></li>
      <li class="dh-crumbs-more">
        <button type="button" aria-label="Show 3 more levels" aria-expanded="false" aria-controls="dh-crumbs-menu">…</button>
        <ul id="dh-crumbs-menu">
          <li><a href="#">Clients</a></li>
          <li><a href="#">Logoipsum</a></li>
          <li><a href="#">Projects</a></li>
        </ul>
      </li>
      <li><a href="#">Brand refresh</a></li>
      <li><a href="#" aria-current="page">Logo files</a></li>
    </ol>
  </nav>
  <ul class="dh-crumbs-files">
    <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.500h4.500V5a1.500 1.500 0 0 0 1.500 1.500h3.500V13a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 13V3A1.500 1.500 0 0 1 4 1.500Zm6 .400 3.100 3.100H10V1.900Z" /></svg><span>logo-mark.svg</span><em>12 KB</em></li>
    <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.500h4.500V5a1.500 1.500 0 0 0 1.500 1.500h3.500V13a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 13V3A1.500 1.500 0 0 1 4 1.500Zm6 .400 3.100 3.100H10V1.900Z" /></svg><span>logo-wordmark.svg</span><em>18 KB</em></li>
    <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.500h4.500V5a1.500 1.500 0 0 0 1.500 1.500h3.500V13a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 13V3A1.500 1.500 0 0 1 4 1.500Zm6 .400 3.100 3.100H10V1.900Z" /></svg><span>brand-guide.pdf</span><em>2.4 MB</em></li>
  </ul>
  <p class="dh-crumbs-foot">3 files<span>Changed 2 hours ago</span></p>
</div>`,
    css: `/* A breadcrumb path at the top of a small file card. It keeps its first and
   last levels and folds the rest into a "…" button, which opens them as a menu.
   Sizes are in em, on a base a little under the text around it. */
.dh-crumbs-card {
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  width: 26em;
  max-width: 100%;
  border-radius: 1em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 0.8125em;
  line-height: 1.54;
  text-align: left;
}
.dh-crumbs-card :is(ol, ul, p) {
  margin: 0;
  padding: 0;
  list-style: none;
}

.dh-crumbs {
  padding: 0.62em 0.62em 0.62em 0.77em;
  border-bottom: 1px solid var(--line);
}
.dh-crumbs ol {
  display: flex;
  align-items: center;
}
.dh-crumbs ol > li {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;
}
/* The slash between levels. */
.dh-crumbs ol > li + li::before {
  content: "/";
  margin: 0 0.15em;
  color: color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
}
.dh-crumbs :is(a, button) {
  border-radius: 0.46em;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  text-decoration: none;
  outline: none;
  transition:
    color 150ms var(--ease),
    background-color 150ms var(--ease);
}
.dh-crumbs ol > li > a {
  overflow: hidden;
  max-width: 11em;
  padding: 0.15em 0.46em;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dh-crumbs a[aria-current="page"] {
  color: var(--dh-fg, #171717);
  font-weight: 500;
  letter-spacing: -0.01em;
}
.dh-crumbs :is(a, button):focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-crumbs button {
  width: 1.85em;
  height: 1.54em;
  padding: 0;
  border: 0;
  background: color-mix(in srgb, var(--dh-fg, #171717) 6%, transparent);
  line-height: 1;
  letter-spacing: 0.05em;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.dh-crumbs button:active {
  transform: scale(0.94);
}
.dh-crumbs button[aria-expanded="true"] {
  background: color-mix(in srgb, var(--dh-fg, #171717) 12%, transparent);
  color: var(--dh-fg, #171717);
}

/* The folded levels, opening from the button. */
.dh-crumbs ul {
  position: absolute;
  top: calc(100% + 0.46em);
  left: 0.9em;
  z-index: 10;
  display: grid;
  gap: 1px;
  min-width: 10.8em;
  padding: 0.31em;
  border-radius: 0.77em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent),
    0 1.08em 2.15em -1.08em color-mix(in srgb, var(--dh-fg, #171717) 28%, transparent);
  opacity: 0;
  visibility: hidden;
  transform: scale(0.97);
  transform-origin: 0 0;
  transition:
    opacity 120ms var(--ease),
    transform 120ms var(--ease),
    visibility 0s 120ms;
}
.dh-crumbs button[aria-expanded="true"] + ul {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition-duration: 150ms, 150ms, 0s;
  transition-delay: 0s;
}
.dh-crumbs ul a {
  display: flex;
  align-items: center;
  height: 2.15em;
  padding: 0 0.62em;
  color: var(--dh-fg, #171717);
  white-space: nowrap;
}
.dh-crumbs ul a:focus-visible {
  background: color-mix(in srgb, var(--dh-fg, #171717) 6%, transparent);
  box-shadow: none;
}

/* The folder's files, to give the path somewhere to lead. */
.dh-crumbs-files {
  padding: 0.31em !important;
}
.dh-crumbs-files li {
  display: flex;
  align-items: center;
  gap: 0.62em;
  height: 2.46em;
  padding: 0 0.62em 0 0.46em;
  border-radius: 0.54em;
}
.dh-crumbs-files svg {
  flex: none;
  width: 1.08em;
  height: 1.08em;
  fill: var(--dh-faint, #8a8a8a);
}
.dh-crumbs-files span {
  flex: 1;
  overflow: hidden;
  min-width: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dh-crumbs-files em,
.dh-crumbs-foot {
  color: var(--dh-faint, #8a8a8a);
  font-size: 0.846em;
  font-style: normal;
}
.dh-crumbs-files em {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
.dh-crumbs-foot {
  display: flex;
  justify-content: space-between;
  padding: 0.73em 1.1em !important;
  border-top: 1px solid var(--line);
  border-radius: 0 0 1.18em 1.18em;
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, transparent);
  color: var(--dh-muted, #5c5c5c);
}
.dh-crumbs-foot span {
  color: var(--dh-faint, #8a8a8a);
}

@media (hover: hover) and (pointer: fine) {
  .dh-crumbs ol > li > a:hover,
  .dh-crumbs button:hover {
    color: var(--dh-fg, #171717);
  }
  .dh-crumbs ul a:hover {
    background: color-mix(in srgb, var(--dh-fg, #171717) 6%, transparent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-crumbs ul,
  .dh-crumbs button:active {
    transform: none;
  }
}`,
    js: `/* The "…" button opens the folded levels. Escape or a click anywhere else
   closes them, and the arrow keys move through them. */
document.querySelectorAll(".dh-crumbs-more").forEach((more) => {
  const button = more.querySelector("button");
  const links = Array.from(more.querySelectorAll("ul a"));
  const set = (open) => button.setAttribute("aria-expanded", String(open));

  button.addEventListener("click", () => set(button.getAttribute("aria-expanded") !== "true"));

  more.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      set(false);
      button.focus();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      set(true);
      const at = links.indexOf(document.activeElement);
      const step = event.key === "ArrowDown" ? 1 : -1;
      links[(at + step + links.length) % links.length].focus();
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (!more.contains(event.target)) set(false);
  });
  more.addEventListener("focusout", (event) => {
    if (!more.contains(event.relatedTarget)) set(false);
  });
});`,
    react: `import { useEffect, useId, useRef, useState } from "react";
import "./breadcrumbs.css";

/* A breadcrumb path. When there are more than "max" levels, the middle ones
   fold into a "…" button that opens them as a small menu.

   <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Logo files", href: "/files" }]} /> */
export function Breadcrumbs({ items, max = 3 }) {
  const id = useId();
  const more = useRef(null);
  const [open, setOpen] = useState(false);
  const fold = items.length > max;
  const folded = fold ? items.slice(1, items.length - (max - 1)) : [];
  const shown = fold ? items.slice(items.length - (max - 1)) : items.slice(1);
  const last = items[items.length - 1];

  useEffect(() => {
    const away = (event) => {
      if (more.current && !more.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, []);

  const keys = (event) => {
    const links = Array.from(more.current.querySelectorAll("ul a"));
    if (event.key === "Escape") {
      setOpen(false);
      more.current.querySelector("button").focus();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      const at = links.indexOf(document.activeElement);
      const step = event.key === "ArrowDown" ? 1 : -1;
      links[(at + step + links.length) % links.length].focus();
    }
  };

  const link = (item) => (
    <li key={item.label}>
      <a href={item.href} aria-current={item === last ? "page" : undefined}>
        {item.label}
      </a>
    </li>
  );

  return (
    <nav className="dh-crumbs" aria-label="Breadcrumb">
      <ol>
        {link(items[0])}
        {fold && (
          <li
            className="dh-crumbs-more"
            ref={more}
            onKeyDown={keys}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
          >
            <button
              type="button"
              aria-label={"Show " + folded.length + " more levels"}
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setOpen(!open)}
            >
              …
            </button>
            <ul id={id}>{folded.map(link)}</ul>
          </li>
        )}
        {shown.map(link)}
      </ol>
    </nav>
  );
}

const file = "M4 1.500h4.500V5a1.500 1.500 0 0 0 1.500 1.500h3.500V13a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 13V3A1.500 1.500 0 0 1 4 1.500Zm6 .400 3.100 3.100H10V1.900Z";

export function Example() {
  const files = [
    ["logo-mark.svg", "12 KB"],
    ["logo-wordmark.svg", "18 KB"],
    ["brand-guide.pdf", "2.4 MB"],
  ];

  return (
    <div className="dh-crumbs-card">
      <Breadcrumbs
        items={[
          { label: "Home", href: "#" },
          { label: "Clients", href: "#" },
          { label: "Logoipsum", href: "#" },
          { label: "Projects", href: "#" },
          { label: "Brand refresh", href: "#" },
          { label: "Logo files", href: "#" },
        ]}
      />
      <ul className="dh-crumbs-files">
        {files.map(([name, size]) => (
          <li key={name}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d={file} />
            </svg>
            <span>{name}</span>
            <em>{size}</em>
          </li>
        ))}
      </ul>
      <p className="dh-crumbs-foot">
        3 files<span>Changed 2 hours ago</span>
      </p>
    </div>
  );
}`,
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    group: 'Controls',
    description: 'Pagination on a small table card: page numbers in a soft track with a raised pill that slides to the current page, previous and next, and a compact "5 of 12" in the header.',
    hasAccent: false,
    html: `<div class="dh-pages-card" data-pages>
  <header>
    <b>Invoices</b>
    <nav class="dh-pages" aria-label="Pagination, compact" data-total="12" data-page="5">
      <button type="button" class="dh-pages-step" data-step="-1" aria-label="Previous page">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.72 3.22a.75.75 0 0 1 1.06 1.06L7.06 8l3.72 3.72a.75.75 0 1 1-1.06 1.06L5.47 8.53a.75.75 0 0 1 0-1.06l4.25-4.25Z" /></svg>
      </button>
      <p class="dh-pages-count" aria-live="polite"><b>5</b> of 12</p>
      <button type="button" class="dh-pages-step" data-step="1" aria-label="Next page">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.28 3.22a.75.75 0 0 0-1.06 1.06L8.94 8l-3.72 3.72a.75.75 0 1 0 1.06 1.06l4.25-4.25a.75.75 0 0 0 0-1.06L6.28 3.22Z" /></svg>
      </button>
    </nav>
  </header>
  <ul class="dh-pages-rows">
    <li><code>INV-1042</code><span>Maya Okafor</span><em>$4,800.00</em></li>
    <li><code>INV-1041</code><span>Sam Jensen</span><em>$1,250.00</em></li>
    <li><code>INV-1040</code><span>Ella Marsh</span><em>$980.00</em></li>
    <li><code>INV-1039</code><span>Logoipsum Inc.</span><em>$3,400.00</em></li>
  </ul>
  <footer>
    <p data-range="4">17 to 20 of 48</p>
    <nav class="dh-pages" aria-label="Pagination" data-total="12" data-page="5" style="--i: 3">
      <button type="button" class="dh-pages-step" data-step="-1" aria-label="Previous page">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.72 3.22a.75.75 0 0 1 1.06 1.06L7.06 8l3.72 3.72a.75.75 0 1 1-1.06 1.06L5.47 8.53a.75.75 0 0 1 0-1.06l4.25-4.25Z" /></svg>
      </button>
      <div class="dh-pages-list">
        <i class="dh-pages-mark" aria-hidden="true"></i>
        <button type="button" aria-label="Page 1">1</button>
        <button type="button" disabled aria-hidden="true">…</button>
        <button type="button" aria-label="Page 4">4</button>
        <button type="button" aria-label="Page 5" aria-current="page">5</button>
        <button type="button" aria-label="Page 6">6</button>
        <button type="button" disabled aria-hidden="true">…</button>
        <button type="button" aria-label="Page 12">12</button>
      </div>
      <button type="button" class="dh-pages-step" data-step="1" aria-label="Next page">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.28 3.22a.75.75 0 0 0-1.06 1.06L8.94 8l-3.72 3.72a.75.75 0 1 0 1.06 1.06l4.25-4.25a.75.75 0 0 0 0-1.06L6.28 3.22Z" /></svg>
      </button>
    </nav>
  </footer>
</div>`,
    css: `/* Pagination on a small table card: page numbers in a soft track with a
   raised pill that slides to the current page, and a compact "5 of 12" in
   the header. Sizes are in em, on a base a little under the text around it. */
.dh-pages-card {
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  overflow: hidden;
  width: 30em;
  max-width: 100%;
  border-radius: 1em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 0.8125em;
  line-height: 1.54;
  text-align: left;
}
.dh-pages-card :is(ul, p) {
  margin: 0;
  padding: 0;
  list-style: none;
}
.dh-pages-card > header,
.dh-pages-card > footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.9em;
}
.dh-pages-card > header {
  padding: 0.77em 0.77em 0.77em 1.23em;
}
.dh-pages-card > header > b {
  font-size: 1.077em;
  font-weight: 500;
  letter-spacing: -0.015em;
}
.dh-pages-card > footer {
  padding: 0.62em 0.77em 0.62em 1.23em;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, transparent);
  color: var(--dh-muted, #5c5c5c);
  font-size: 1em;
}
.dh-pages-card > footer > p {
  font-size: 0.846em;
  white-space: nowrap;
}

.dh-pages-rows li {
  display: flex;
  align-items: center;
  gap: 0.9em;
  height: 2.77em;
  margin: 0 1.23em;
  border-top: 1px solid var(--line);
}
.dh-pages-rows code {
  color: var(--dh-faint, #8a8a8a);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.846em;
}
.dh-pages-rows span {
  flex: 1;
  overflow: hidden;
  min-width: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dh-pages-rows em {
  font-style: normal;
  font-variant-numeric: tabular-nums;
}

.dh-pages {
  display: flex;
  align-items: center;
  gap: 0.46em;
}
.dh-pages button {
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  background: none;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.dh-pages button:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}

/* Previous and next: small raised buttons. */
.dh-pages .dh-pages-step {
  width: 2em;
  height: 2em;
  border-radius: 0.54em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  transition:
    transform 150ms var(--ease),
    opacity 150ms var(--ease);
}
.dh-pages-step svg {
  width: 0.92em;
  height: 0.92em;
  fill: currentColor;
}
.dh-pages-step:active {
  transform: scale(0.94);
}
.dh-pages-step:disabled {
  opacity: 0.4;
  cursor: default;
}

/* The numbers: seven equal slots in a track, and a pill under the current one. */
.dh-pages-list {
  --slot: 2em;
  position: relative;
  display: flex;
  padding: 2px;
  border-radius: 0.62em;
  background: var(--dh-well, #ededeb);
}
.dh-pages-list button {
  position: relative;
  z-index: 1;
  width: 2.167em;
  height: 2.167em;
  border-radius: 0.5em;
  font-size: 0.923em;
  transition: color 150ms var(--ease);
}
.dh-pages-list button[aria-current="page"] {
  color: var(--dh-fg, #171717);
  font-weight: 500;
}
.dh-pages-list button:disabled {
  color: var(--dh-faint, #8a8a8a);
  cursor: default;
}
.dh-pages-mark {
  position: absolute;
  top: 2px;
  bottom: 2px;
  left: 2px;
  width: var(--slot);
  border-radius: 0.46em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 14%, transparent);
  translate: calc(var(--i, 0) * var(--slot)) 0;
  transition: translate 320ms var(--ease);
}

.dh-pages-count {
  min-width: 4.4em;
  color: var(--dh-faint, #8a8a8a);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.846em;
  text-align: center;
  white-space: nowrap;
}
.dh-pages-count b {
  color: var(--dh-fg, #171717);
  font-weight: 500;
}

@media (hover: hover) and (pointer: fine) {
  .dh-pages-list button:not(:disabled):hover {
    color: var(--dh-fg, #171717);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-pages-mark {
    transition: none;
  }
  .dh-pages-step:active {
    transform: none;
  }
}`,
    js: `/* Works out which numbers to show for the current page, fills the slots,
   and slides the pill to the slot the current page is in. Pagers inside the
   same [data-pages] element stay on the same page. */
document.querySelectorAll(".dh-pages").forEach((nav) => {
  const total = Number(nav.dataset.total);
  const slots = Array.from(nav.querySelectorAll(".dh-pages-list button"));
  const count = nav.querySelector(".dh-pages-count b");
  const group = nav.closest("[data-pages]");
  let page = Number(nav.dataset.page);

  /* Up to seven slots: the first and last page, the pages around the current one, and gaps (0). */
  const around = () => {
    if (total <= 7) return Array.from({ length: total }, (unused, index) => index + 1);
    if (page <= 4) return [1, 2, 3, 4, 5, 0, total];
    if (page >= total - 3) return [1, 0, total - 4, total - 3, total - 2, total - 1, total];
    return [1, 0, page - 1, page, page + 1, 0, total];
  };

  const draw = () => {
    around().forEach((number, index) => {
      const slot = slots[index];
      if (!slot) return;
      slot.textContent = number || "…";
      slot.disabled = !number;
      slot.dataset.page = number;
      if (number) {
        slot.removeAttribute("aria-hidden");
        slot.setAttribute("aria-label", "Page " + number);
      } else {
        slot.setAttribute("aria-hidden", "true");
        slot.removeAttribute("aria-label");
      }
      if (number === page) {
        slot.setAttribute("aria-current", "page");
        nav.style.setProperty("--i", index);
      } else {
        slot.removeAttribute("aria-current");
      }
    });
    if (count) count.textContent = page;
    const range = group && group.querySelector("[data-range]");
    if (range) {
      const each = Number(range.dataset.range);
      range.textContent = (page - 1) * each + 1 + " to " + page * each + " of " + total * each;
    }
    nav.querySelector('[data-step="-1"]').disabled = page === 1;
    nav.querySelector('[data-step="1"]').disabled = page === total;
  };

  nav.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || button.disabled) return;
    page = button.dataset.step ? page + Number(button.dataset.step) : Number(button.dataset.page);
    draw();
    if (group) group.dispatchEvent(new CustomEvent("dh-page", { detail: { page: page, from: nav } }));
  });

  if (group) {
    group.addEventListener("dh-page", (event) => {
      if (event.detail.from === nav) return;
      page = event.detail.page;
      draw();
    });
  }

  draw();
});`,
    react: `import { useState } from "react";
import "./pagination.css";

const back = "M9.72 3.22a.75.75 0 0 1 1.06 1.06L7.06 8l3.72 3.72a.75.75 0 1 1-1.06 1.06L5.47 8.53a.75.75 0 0 1 0-1.06l4.25-4.25Z";
const on = "M6.28 3.22a.75.75 0 0 0-1.06 1.06L8.94 8l-3.72 3.72a.75.75 0 1 0 1.06 1.06l4.25-4.25a.75.75 0 0 0 0-1.06L6.28 3.22Z";

/* Up to seven slots: the first and last page, the pages around the current one, and gaps (0). */
function around(page, total) {
  if (total <= 7) return Array.from({ length: total }, (unused, index) => index + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, 0, total];
  if (page >= total - 3) return [1, 0, total - 4, total - 3, total - 2, total - 1, total];
  return [1, 0, page - 1, page, page + 1, 0, total];
}

/* Page numbers with a pill that slides to the current page, or a compact "5 of 12".

   <Pagination total={12} page={page} onChange={setPage} /> */
export function Pagination({ total, page, onChange, compact = false, label = "Pagination" }) {
  const slots = around(page, total);

  const step = (by, name, path) => (
    <button
      type="button"
      className="dh-pages-step"
      aria-label={name}
      disabled={by < 0 ? page === 1 : page === total}
      onClick={() => onChange(page + by)}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );

  return (
    <nav className="dh-pages" aria-label={label} style={compact ? undefined : { "--i": slots.indexOf(page) }}>
      {step(-1, "Previous page", back)}
      {compact ? (
        <p className="dh-pages-count" aria-live="polite">
          <b>{page}</b> of {total}
        </p>
      ) : (
        <div className="dh-pages-list">
          <i className="dh-pages-mark" aria-hidden="true" />
          {slots.map((number, index) =>
            number ? (
              <button
                type="button"
                key={index}
                aria-label={"Page " + number}
                aria-current={number === page ? "page" : undefined}
                onClick={() => onChange(number)}
              >
                {number}
              </button>
            ) : (
              <button type="button" key={index} disabled aria-hidden="true">
                …
              </button>
            ),
          )}
        </div>
      )}
      {step(1, "Next page", on)}
    </nav>
  );
}

export function Example() {
  const [page, setPage] = useState(5);
  const rows = [
    ["INV-1042", "Maya Okafor", "$4,800.00"],
    ["INV-1041", "Sam Jensen", "$1,250.00"],
    ["INV-1040", "Ella Marsh", "$980.00"],
    ["INV-1039", "Logoipsum Inc.", "$3,400.00"],
  ];

  return (
    <div className="dh-pages-card">
      <header>
        <b>Invoices</b>
        <Pagination total={12} page={page} onChange={setPage} compact label="Pagination, compact" />
      </header>
      <ul className="dh-pages-rows">
        {rows.map(([id, name, amount]) => (
          <li key={id}>
            <code>{id}</code>
            <span>{name}</span>
            <em>{amount}</em>
          </li>
        ))}
      </ul>
      <footer>
        <p>
          {(page - 1) * 4 + 1} to {page * 4} of 48
        </p>
        <Pagination total={12} page={page} onChange={setPage} />
      </footer>
    </div>
  );
}`,
  },
  {
    slug: 'dropdown-menu',
    name: 'Dropdown menu',
    group: 'Controls',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'A "more" button on a project card that opens a menu of actions, with icons, shortcut keys, dividers, a nested menu and a red delete. It works with the arrow keys and closes on Escape.',
    hasAccent: true,
    html: `<div class="dh-drop-demo">
  <div class="dh-drop-card">
    <header>
      <i aria-hidden="true">W</i>
      <p><b>Website redesign</b><span>example.com</span></p>
      <div class="dh-drop">
        <button type="button" class="dh-drop-trigger" aria-label="Project options" aria-haspopup="menu" aria-expanded="true" aria-controls="dh-drop-menu"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.250 6.500a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3Zm4.750 0a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3Zm4.750 0a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3Z" /></svg></button>
        <div class="dh-drop-menu" id="dh-drop-menu" role="menu" aria-label="Project options">
          <button type="button" role="menuitem" tabindex="-1"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M11.5 1.8a1.6 1.6 0 0 1 2.3 0l.4.4a1.6 1.6 0 0 1 0 2.3L6.1 12.6a1 1 0 0 1-.4.25l-3 1a.6.6 0 0 1-.76-.76l1-3a1 1 0 0 1 .25-.4l8.3-8.3Z" /></svg><span>Rename</span><kbd>R</kbd></button>
          <button type="button" role="menuitem" tabindex="-1"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M5.5 1.5h6A2.5 2.5 0 0 1 14 4v6a1 1 0 0 1-1 1h-.5V5.5a2 2 0 0 0-2-2H4.5v-1a1 1 0 0 1 1-1ZM2 6.5A1.5 1.5 0 0 1 3.5 5h6A1.5 1.5 0 0 1 11 6.5v6A1.5 1.5 0 0 1 9.5 14h-6A1.5 1.5 0 0 1 2 12.5v-6Z" /></svg><span>Duplicate</span><kbd>⌘D</kbd></button>
          <div class="dh-drop-sub">
            <button type="button" role="menuitem" tabindex="-1" aria-haspopup="menu" aria-expanded="false"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M14.3 1.7a.6.6 0 0 1 .1.63l-4.6 11.5a.6.6 0 0 1-1.1.03L6.6 9.4 2.14 7.3a.6.6 0 0 1 .03-1.1l11.5-4.6a.6.6 0 0 1 .63.1Z" /></svg><span>Share</span><svg class="dh-drop-arrow" viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M6.280 3.220a.75.75 0 0 0-1.060 1.060L8.940 8l-3.720 3.720a.75.75 0 1 0 1.060 1.060l4.250-4.250a.75.75 0 0 0 0-1.060L6.280 3.220Z" /></svg></button>
            <div class="dh-drop-menu" role="menu" aria-label="Share">
              <button type="button" role="menuitem" tabindex="-1"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M6.5 4.5a.75.75 0 0 1 0 1.5H5a2 2 0 1 0 0 4h1.5a.75.75 0 0 1 0 1.5H5a3.5 3.5 0 1 1 0-7h1.5Zm3 0H11a3.5 3.5 0 1 1 0 7H9.5a.75.75 0 0 1 0-1.5H11a2 2 0 1 0 0-4H9.5a.75.75 0 0 1 0-1.5ZM5.250 8A.75.75 0 0 1 6 7.250h4a.75.75 0 0 1 0 1.500H6A.75.75 0 0 1 5.250 8Z" /></svg><span>Copy link</span></button>
              <button type="button" role="menuitem" tabindex="-1"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M1.5 4.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v.3L8 8.600 1.500 4.800v-.3Zm0 2.050V11.500a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V6.550L8.380 10.100a.75.75 0 0 1-.76 0L1.500 6.550Z" /></svg><span>Send by email</span></button>
              <button type="button" role="menuitem" tabindex="-1"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M7 2a2.750 2.750 0 1 1 0 5.500A2.750 2.750 0 0 1 7 2ZM2 12.500C2 10.500 4.200 9 7 9c1 0 1.900.2 2.700.5v1.250a1.750 1.750 0 0 0 .8 3.250H3a1 1 0 0 1-1-1v-.5Zm10.250-3.500a.75.75 0 0 1 .75.75v1h1a.75.75 0 0 1 0 1.500h-1v1a.75.75 0 0 1-1.500 0v-1h-1a.75.75 0 0 1 0-1.500h1v-1a.75.75 0 0 1 .75-.75Z" /></svg><span>Invite people</span></button>
            </div>
          </div>
          <hr />
          <button type="button" role="menuitem" tabindex="-1"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M1.5 3a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v1.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V3Zm1 3.5h11v5A2.5 2.5 0 0 1 11 14H5a2.5 2.5 0 0 1-2.5-2.5v-5Zm3.750 1.750a.75.75 0 0 0 0 1.500h3.500a.75.75 0 0 0 0-1.500h-3.500Z" /></svg><span>Archive</span><kbd>E</kbd></button>
          <hr />
          <button type="button" role="menuitem" tabindex="-1" data-kind="danger"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M6.5 1.5h3a1 1 0 0 1 1 1V3H13a.75.75 0 0 1 0 1.5h-.3l-.55 8.2a1.5 1.5 0 0 1-1.5 1.400H5.350a1.5 1.5 0 0 1-1.500-1.400L3.300 4.500H3A.75.75 0 0 1 3 3h2.500v-.5a1 1 0 0 1 1-1Z" /></svg><span>Delete</span><kbd>⌫</kbd></button>
        </div>
      </div>
    </header>
    <dl>
      <div><dt>Status</dt><dd><em>Live</em></dd></div>
      <div><dt>Owner</dt><dd>Maya Okafor</dd></div>
      <div><dt>Updated</dt><dd>2 hours ago</dd></div>
    </dl>
  </div>
</div>`,
    css: `/* A "more" button that opens a menu of actions beside the card, with a nested menu.
   A menu is open while the button before it has aria-expanded="true".
   The card and the room beside it are only there to show the menu in use. */
.dh-drop-demo {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  container: dh-drop / inline-size;
  width: min(524px, 100%);
  min-height: 200px;
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-drop-demo :is(p, dl, dd) {
  margin: 0;
}
.dh-drop-card {
  width: min(300px, 100%);
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
}
.dh-drop-card header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 12px 12px 14px;
}
.dh-drop-card header > i {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000);
  color: var(--dh-on-accent, #fff);
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
}
.dh-drop-card header p {
  display: grid;
  flex: 1;
  min-width: 0;
}
.dh-drop-card header b {
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.015em;
}
.dh-drop-card header span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 11px;
  line-height: 16px;
}
.dh-drop-card dl {
  padding: 2px 14px 6px;
  border-top: 1px solid var(--line);
}
.dh-drop-card dl div {
  display: flex;
  justify-content: space-between;
  padding: 7px 0;
}
.dh-drop-card dl div + div {
  border-top: 1px solid var(--line);
}
.dh-drop-card dt {
  color: var(--dh-muted, #5c5c5c);
}
.dh-drop-card dd em {
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, #1fa750 14%, transparent);
  color: color-mix(in srgb, #1fa750 70%, var(--dh-fg, #171717));
  font-size: 11px;
  font-style: normal;
  font-weight: 500;
}

.dh-drop {
  position: relative;
  flex: none;
}
.dh-drop button {
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.dh-drop svg {
  flex: none;
  width: 14px;
  height: 14px;
  fill: currentColor;
}
.dh-drop .dh-drop-trigger {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border-radius: 7px;
  color: var(--dh-faint, #8a8a8a);
  transition:
    transform 150ms var(--ease),
    background-color 150ms var(--ease),
    color 150ms var(--ease);
}
.dh-drop .dh-drop-trigger:active {
  transform: scale(0.94);
}
.dh-drop .dh-drop-trigger[aria-expanded="true"] {
  background: color-mix(in srgb, var(--dh-fg, #171717) 8%, transparent);
  color: var(--dh-fg, #171717);
}
.dh-drop .dh-drop-trigger:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}

.dh-drop-menu {
  position: absolute;
  top: -4px;
  left: calc(100% + 20px);
  z-index: 10;
  display: grid;
  gap: 1px;
  width: 200px;
  padding: 4px;
  border-radius: 10px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent),
    0 14px 28px -14px color-mix(in srgb, var(--dh-fg, #171717) 28%, transparent);
  opacity: 0;
  visibility: hidden;
  transform: scale(0.97);
  transform-origin: 0 0;
  transition:
    opacity 120ms var(--ease),
    transform 120ms var(--ease),
    visibility 0s 120ms;
}
.dh-drop [aria-expanded="true"] + .dh-drop-menu {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition-duration: 150ms, 150ms, 0s;
  transition-delay: 0s;
}
.dh-drop-menu [role="menuitem"] {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 28px;
  padding: 0 6px 0 8px;
  border-radius: 6px;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transition: background-color 150ms var(--ease);
}
.dh-drop-menu [role="menuitem"] > svg:first-child {
  color: var(--dh-faint, #8a8a8a);
}
.dh-drop-menu [role="menuitem"] span {
  flex: 1;
}
.dh-drop-menu [role="menuitem"]:focus-visible,
.dh-drop-menu [role="menuitem"][aria-expanded="true"] {
  background: color-mix(in srgb, var(--dh-fg, #171717) 6%, transparent);
}
.dh-drop-menu [data-kind="danger"],
.dh-drop-menu [data-kind="danger"] > svg:first-child {
  color: #d92d20;
}
.dh-drop-menu [data-kind="danger"]:focus-visible {
  background: color-mix(in srgb, #d92d20 10%, transparent);
}
.dh-drop kbd {
  display: grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 5px;
  box-shadow: 0 0 0 1px var(--line);
  color: var(--dh-faint, #8a8a8a);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 1;
}
.dh-drop hr {
  width: auto;
  height: 0;
  margin: 3px -4px;
  border: 0;
  border-top: 1px solid var(--line);
}

/* The nested menu opens beside its item, over the card. */
.dh-drop-sub {
  position: relative;
}
.dh-drop-sub > .dh-drop-menu {
  top: -4px;
  right: calc(100% + 6px);
  left: auto;
  width: 164px;
  transform-origin: 100% 0;
}
/* Covers the gap, so the pointer can cross to the nested menu without closing it. */
.dh-drop-sub > .dh-drop-menu::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 100%;
  width: 10px;
}
.dh-drop .dh-drop-arrow {
  width: 12px;
  height: 12px;
  color: var(--dh-faint, #8a8a8a);
}

/* With no room beside the card, the menu hangs from the button's right edge
   and the nested menu opens under its item. */
@container dh-drop (max-width: 480px) {
  .dh-drop > .dh-drop-menu {
    top: calc(100% + 6px);
    right: 0;
    left: auto;
    transform-origin: 100% 0;
  }
  .dh-drop-sub > .dh-drop-menu {
    top: calc(100% + 2px);
    right: 8px;
  }
}

@media (hover: hover) and (pointer: fine) {
  .dh-drop .dh-drop-trigger:hover {
    background: color-mix(in srgb, var(--dh-fg, #171717) 6%, transparent);
    color: var(--dh-fg, #171717);
  }
  .dh-drop-menu [role="menuitem"]:hover {
    background: color-mix(in srgb, var(--dh-fg, #171717) 6%, transparent);
  }
  .dh-drop-menu [data-kind="danger"]:hover {
    background: color-mix(in srgb, #d92d20 10%, transparent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-drop-menu,
  .dh-drop .dh-drop-trigger:active {
    transform: none;
  }
}`,
    js: `/* Opens and closes the menu and its nested menu. The arrow keys move through
   the items, right and left go into and out of the nested menu, and Escape
   or a click anywhere else closes everything. */
document.querySelectorAll(".dh-drop").forEach((drop) => {
  const trigger = drop.querySelector(".dh-drop-trigger");
  const menu = drop.querySelector(".dh-drop-menu");
  const subs = Array.from(drop.querySelectorAll(".dh-drop-sub"));
  const fine = matchMedia("(hover: hover) and (pointer: fine)");

  const items = (list) => Array.from(list.children).map((child) => (child.matches(".dh-drop-sub") ? child.firstElementChild : child)).filter((child) => child.matches('[role="menuitem"]'));
  const setSub = (sub, open) => sub.firstElementChild.setAttribute("aria-expanded", String(open));
  const set = (open) => {
    trigger.setAttribute("aria-expanded", String(open));
    if (!open) subs.forEach((sub) => setSub(sub, false));
  };

  trigger.addEventListener("click", () => set(trigger.getAttribute("aria-expanded") !== "true"));
  trigger.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    set(true);
    items(menu)[0].focus();
  });

  menu.addEventListener("click", (event) => {
    const item = event.target.closest('[role="menuitem"]');
    if (!item) return;
    if (item.hasAttribute("aria-haspopup")) {
      setSub(item.parentElement, item.getAttribute("aria-expanded") !== "true");
      return;
    }
    set(false);
    trigger.focus();
  });

  menu.addEventListener("keydown", (event) => {
    const item = event.target.closest('[role="menuitem"]');
    if (!item) return;
    const list = items(item.closest(".dh-drop-menu"));
    const at = list.indexOf(item);
    const sub = item.closest(".dh-drop-sub");
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      list[(at + (event.key === "ArrowDown" ? 1 : -1) + list.length) % list.length].focus();
    }
    if (event.key === "ArrowRight" && item.hasAttribute("aria-haspopup")) {
      setSub(sub, true);
      items(item.nextElementSibling)[0].focus();
    }
    if (event.key === "ArrowLeft" && sub && item !== sub.firstElementChild) {
      setSub(sub, false);
      sub.firstElementChild.focus();
    }
    if (event.key === "Escape") {
      set(false);
      trigger.focus();
    }
  });

  /* With a mouse, the nested menu opens while the pointer is over its item. */
  subs.forEach((sub) => {
    sub.addEventListener("pointerenter", () => fine.matches && setSub(sub, true));
    sub.addEventListener("pointerleave", () => fine.matches && setSub(sub, false));
  });

  document.addEventListener("pointerdown", (event) => {
    if (!drop.contains(event.target)) set(false);
  });
});`,
    react: `import { useEffect, useId, useRef, useState } from "react";
import "./dropdown-menu.css";

/* Filled 16px icons, as SVG paths. */
const icons = {
  edit: "M11.5 1.8a1.6 1.6 0 0 1 2.3 0l.4.4a1.6 1.6 0 0 1 0 2.3L6.1 12.6a1 1 0 0 1-.4.25l-3 1a.6.6 0 0 1-.76-.76l1-3a1 1 0 0 1 .25-.4l8.3-8.3Z",
  copy: "M5.5 1.5h6A2.5 2.5 0 0 1 14 4v6a1 1 0 0 1-1 1h-.5V5.5a2 2 0 0 0-2-2H4.5v-1a1 1 0 0 1 1-1ZM2 6.5A1.5 1.5 0 0 1 3.5 5h6A1.5 1.5 0 0 1 11 6.5v6A1.5 1.5 0 0 1 9.5 14h-6A1.5 1.5 0 0 1 2 12.5v-6Z",
  share: "M14.3 1.7a.6.6 0 0 1 .1.63l-4.6 11.5a.6.6 0 0 1-1.1.03L6.6 9.4 2.14 7.3a.6.6 0 0 1 .03-1.1l11.5-4.6a.6.6 0 0 1 .63.1Z",
  archive: "M1.5 3a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v1.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V3Zm1 3.5h11v5A2.5 2.5 0 0 1 11 14H5a2.5 2.5 0 0 1-2.5-2.5v-5Zm3.750 1.750a.75.75 0 0 0 0 1.500h3.500a.75.75 0 0 0 0-1.500h-3.500Z",
  trash: "M6.5 1.5h3a1 1 0 0 1 1 1V3H13a.75.75 0 0 1 0 1.5h-.3l-.55 8.2a1.5 1.5 0 0 1-1.5 1.400H5.350a1.5 1.5 0 0 1-1.500-1.400L3.300 4.500H3A.75.75 0 0 1 3 3h2.500v-.5a1 1 0 0 1 1-1Z",
  link: "M6.5 4.5a.75.75 0 0 1 0 1.5H5a2 2 0 1 0 0 4h1.5a.75.75 0 0 1 0 1.5H5a3.5 3.5 0 1 1 0-7h1.5Zm3 0H11a3.5 3.5 0 1 1 0 7H9.5a.75.75 0 0 1 0-1.5H11a2 2 0 1 0 0-4H9.5a.75.75 0 0 1 0-1.5ZM5.250 8A.75.75 0 0 1 6 7.250h4a.75.75 0 0 1 0 1.500H6A.75.75 0 0 1 5.250 8Z",
  mail: "M1.5 4.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v.3L8 8.600 1.500 4.800v-.3Zm0 2.050V11.500a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V6.550L8.380 10.100a.75.75 0 0 1-.76 0L1.500 6.550Z",
  invite: "M7 2a2.750 2.750 0 1 1 0 5.500A2.750 2.750 0 0 1 7 2ZM2 12.500C2 10.500 4.200 9 7 9c1 0 1.900.2 2.700.5v1.250a1.750 1.750 0 0 0 .8 3.250H3a1 1 0 0 1-1-1v-.5Zm10.250-3.500a.75.75 0 0 1 .75.75v1h1a.75.75 0 0 1 0 1.500h-1v1a.75.75 0 0 1-1.500 0v-1h-1a.75.75 0 0 1 0-1.500h1v-1a.75.75 0 0 1 .75-.75Z",
  dots: "M3.250 6.500a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3Zm4.750 0a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3Zm4.750 0a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3Z",
  right: "M6.280 3.220a.75.75 0 0 0-1.060 1.060L8.940 8l-3.720 3.720a.75.75 0 1 0 1.060 1.060l4.250-4.250a.75.75 0 0 0 0-1.060L6.280 3.220Z",
};

function Icon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path fillRule="evenodd" d={icons[name]} />
    </svg>
  );
}

/* One menu, and any menus nested inside it. */
function Menu({ label, items, id, onDone }) {
  const [openSub, setOpenSub] = useState(null);

  const keys = (event, index) => {
    const list = Array.from(event.currentTarget.closest(".dh-drop-menu").children)
      .map((child) => (child.matches(".dh-drop-sub") ? child.firstElementChild : child))
      .filter((child) => child.matches('[role="menuitem"]'));
    const at = list.indexOf(event.currentTarget);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      event.stopPropagation();
      list[(at + (event.key === "ArrowDown" ? 1 : -1) + list.length) % list.length].focus();
    }
    if (event.key === "ArrowRight" && items[index].items) {
      event.stopPropagation();
      setOpenSub(index);
      event.currentTarget.nextElementSibling.querySelector('[role="menuitem"]').focus();
    }
  };

  return (
    <div className="dh-drop-menu" id={id} role="menu" aria-label={label}>
      {items.map((item, index) => {
        if (item === "divider") return <hr key={index} />;
        if (item.items) {
          return (
            <div
              className="dh-drop-sub"
              key={index}
              onPointerEnter={(event) => event.pointerType === "mouse" && setOpenSub(index)}
              onPointerLeave={(event) => event.pointerType === "mouse" && setOpenSub(null)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" || event.target === event.currentTarget.firstElementChild) return;
                event.stopPropagation();
                setOpenSub(null);
                event.currentTarget.firstElementChild.focus();
              }}
            >
              <button
                type="button"
                role="menuitem"
                tabIndex={-1}
                aria-haspopup="menu"
                aria-expanded={openSub === index}
                onClick={() => setOpenSub(openSub === index ? null : index)}
                onKeyDown={(event) => keys(event, index)}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
                <Icon name="right" className="dh-drop-arrow" />
              </button>
              <Menu label={item.label} items={item.items} onDone={onDone} />
            </div>
          );
        }
        return (
          <button
            type="button"
            role="menuitem"
            tabIndex={-1}
            key={index}
            data-kind={item.danger ? "danger" : undefined}
            onKeyDown={(event) => keys(event, index)}
            onClick={() => {
              if (item.onSelect) item.onSelect();
              onDone();
            }}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
            {item.shortcut && <kbd>{item.shortcut}</kbd>}
          </button>
        );
      })}
    </div>
  );
}

/* A "more" button that opens a menu of actions. The label is read out, not shown.

   <DropdownMenu label="Project options" items={[{ label: "Rename", icon: "edit", shortcut: "R", onSelect: rename }, "divider", { label: "Delete", icon: "trash", danger: true }]} /> */
export function DropdownMenu({ label, items, defaultOpen = false }) {
  const id = useId();
  const drop = useRef(null);
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    const away = (event) => {
      if (!drop.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, []);

  const close = () => {
    setOpen(false);
    drop.current.querySelector(".dh-drop-trigger").focus();
  };

  return (
    <div
      className="dh-drop"
      ref={drop}
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      <button
        type="button"
        className="dh-drop-trigger"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown") return;
          event.preventDefault();
          setOpen(true);
          drop.current.querySelector('[role="menuitem"]').focus();
        }}
      >
        <Icon name="dots" />
      </button>
      {/* The key closes any nested menu when the menu itself closes. */}
      <Menu key={open ? "open" : "closed"} id={id} label={label} items={items} onDone={close} />
    </div>
  );
}

export function Example() {
  return (
    <div className="dh-drop-demo">
      <div className="dh-drop-card">
        <header>
          <i aria-hidden="true">W</i>
          <p>
            <b>Website redesign</b>
            <span>example.com</span>
          </p>
            <DropdownMenu
              label="Project options"
              defaultOpen
              items={[
                { label: "Rename", icon: "edit", shortcut: "R" },
                { label: "Duplicate", icon: "copy", shortcut: "⌘D" },
                {
                  label: "Share",
                  icon: "share",
                  items: [
                    { label: "Copy link", icon: "link" },
                    { label: "Send by email", icon: "mail" },
                    { label: "Invite people", icon: "invite" },
                  ],
                },
                "divider",
                { label: "Archive", icon: "archive", shortcut: "E" },
                "divider",
                { label: "Delete", icon: "trash", shortcut: "⌫", danger: true },
              ]}
            />
        </header>
        <dl>
          <div>
            <dt>Status</dt>
            <dd>
              <em>Live</em>
            </dd>
          </div>
          <div>
            <dt>Owner</dt>
            <dd>Maya Okafor</dd>
          </div>
          <div>
            <dt>Updated</dt>
            <dd>2 hours ago</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    group: 'Controls',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'Questions on a card that fold open to show their answers, with a chevron that turns. One stays open at a time, or several if you prefer.',
    hasAccent: true,
    html: `<div class="dh-acc-card">
  <header><b>Licence questions</b><span>4</span></header>
  <div class="dh-acc">
    <div class="dh-acc-item">
      <h3>
        <button type="button" id="dh-acc-q1" aria-expanded="true" aria-controls="dh-acc-a1">
          Can I use the designs in client work?
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.220 5.720a.75.75 0 0 1 1.060 0L8 9.440l3.720-3.720a.75.75 0 1 1 1.060 1.060L8.530 11.030a.75.75 0 0 1-1.060 0L3.220 6.780a.75.75 0 0 1 0-1.060Z" /></svg>
        </button>
      </h3>
      <div class="dh-acc-panel" id="dh-acc-a1" role="region" aria-labelledby="dh-acc-q1">
        <div><p>Yes. Use them in as many personal and client projects as you like. You only can't resell them as a design kit.</p></div>
      </div>
    </div>
    <div class="dh-acc-item">
      <h3>
        <button type="button" id="dh-acc-q2" aria-expanded="false" aria-controls="dh-acc-a2">
          Which frameworks do they work with?
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.220 5.720a.75.75 0 0 1 1.060 0L8 9.440l3.720-3.720a.75.75 0 1 1 1.060 1.060L8.530 11.030a.75.75 0 0 1-1.060 0L3.220 6.780a.75.75 0 0 1 0-1.060Z" /></svg>
        </button>
      </h3>
      <div class="dh-acc-panel" id="dh-acc-a2" role="region" aria-labelledby="dh-acc-q2">
        <div><p>Every design comes as React and as plain HTML and CSS, so it drops into any stack.</p></div>
      </div>
    </div>
    <div class="dh-acc-item">
      <h3>
        <button type="button" id="dh-acc-q3" aria-expanded="false" aria-controls="dh-acc-a3">
          Do I need to credit Logoipsum?
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.220 5.720a.75.75 0 0 1 1.060 0L8 9.440l3.720-3.720a.75.75 0 1 1 1.060 1.060L8.530 11.030a.75.75 0 0 1-1.060 0L3.220 6.780a.75.75 0 0 1 0-1.060Z" /></svg>
        </button>
      </h3>
      <div class="dh-acc-panel" id="dh-acc-a3" role="region" aria-labelledby="dh-acc-q3">
        <div><p>No. A link back is welcome, but it is never required.</p></div>
      </div>
    </div>
    <div class="dh-acc-item">
      <h3>
        <button type="button" id="dh-acc-q4" aria-expanded="false" aria-controls="dh-acc-a4">
          How do I get help?
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.220 5.720a.75.75 0 0 1 1.060 0L8 9.440l3.720-3.720a.75.75 0 1 1 1.060 1.060L8.530 11.030a.75.75 0 0 1-1.060 0L3.220 6.780a.75.75 0 0 1 0-1.060Z" /></svg>
        </button>
      </h3>
      <div class="dh-acc-panel" id="dh-acc-a4" role="region" aria-labelledby="dh-acc-q4">
        <div><p>Write to hello@example.com and Maya Okafor will reply within a working day.</p></div>
      </div>
    </div>
  </div>
  <p class="dh-acc-foot">Something else? <a href="#">Write to us</a></p>
</div>`,
    css: `/* Questions that fold open to show their answers, on a card. A question is
   open while its button has aria-expanded="true"; the answer's height is
   animated with a grid row that grows from 0fr to 1fr. */
.dh-acc-card {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  overflow: hidden;
  width: min(400px, 100%);
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-acc-card :is(h3, p) {
  margin: 0;
  font: inherit;
}
.dh-acc-card > header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 16px 12px;
}
.dh-acc-card > header b {
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.015em;
}
.dh-acc-card > header span {
  padding: 0 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: color-mix(in srgb, var(--accent) 80%, var(--dh-fg, #171717));
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
}

.dh-acc-item {
  border-top: 1px solid var(--line);
}
.dh-acc h3 button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-height: 40px;
  padding: 10px 12px 10px 16px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-align: left;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 150ms var(--ease);
}
.dh-acc h3 button:focus-visible {
  box-shadow: inset 0 0 0 2px var(--dh-faint, #8a8a8a);
}
.dh-acc h3 svg {
  flex: none;
  box-sizing: content-box;
  width: 12px;
  height: 12px;
  padding: 4px;
  border-radius: 6px;
  fill: var(--dh-faint, #8a8a8a);
  transition:
    rotate 300ms var(--ease),
    background-color 150ms var(--ease),
    fill 150ms var(--ease);
}
.dh-acc h3 button[aria-expanded="true"] svg {
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  fill: color-mix(in srgb, var(--accent) 80%, var(--dh-fg, #171717));
  rotate: 180deg;
}

.dh-acc-panel {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition:
    grid-template-rows 300ms var(--ease),
    visibility 0s 300ms;
}
.dh-acc-panel > div {
  overflow: hidden;
  min-height: 0;
}
.dh-acc-panel p {
  padding: 0 44px 14px 16px;
  color: var(--dh-muted, #5c5c5c);
  opacity: 0;
  filter: blur(4px);
  transform: translateY(-4px);
  transition:
    opacity 200ms var(--ease),
    filter 200ms var(--ease),
    transform 200ms var(--ease);
}
.dh-acc-item:has(h3 button[aria-expanded="true"]) .dh-acc-panel {
  grid-template-rows: 1fr;
  visibility: visible;
  transition-delay: 0s;
}
.dh-acc-item:has(h3 button[aria-expanded="true"]) .dh-acc-panel p {
  opacity: 1;
  filter: none;
  transform: none;
  transition-duration: 300ms;
}

.dh-acc-foot {
  padding: 10px 16px;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--dh-fg, #171717) 3%, transparent);
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px !important;
}
.dh-acc-foot a {
  color: var(--dh-fg, #171717);
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--dh-fg, #171717) 30%, transparent);
  text-underline-offset: 3px;
  border-radius: 3px;
  outline: none;
}
.dh-acc-foot a:focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}

@media (hover: hover) and (pointer: fine) {
  .dh-acc h3 button:hover {
    background: color-mix(in srgb, var(--dh-fg, #171717) 3%, transparent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-acc-panel,
  .dh-acc h3 svg {
    transition: none;
  }
  .dh-acc-panel p {
    filter: none;
    transform: none;
  }
}`,
    js: `/* Pressing a question opens its answer and closes the others.
   With data-many on the accordion, the others stay as they are. */
document.querySelectorAll(".dh-acc").forEach((accordion) => {
  const buttons = Array.from(accordion.querySelectorAll("h3 button"));
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      if (!accordion.hasAttribute("data-many")) buttons.forEach((other) => other.setAttribute("aria-expanded", "false"));
      button.setAttribute("aria-expanded", String(open));
    });
  });
});`,
    react: `import { useId, useState } from "react";
import "./accordion.css";

/* Sections that fold open and shut. One stays open at a time, unless "many" is set.

   <Accordion items={[{ title: "Can I use the designs in client work?", content: "Yes." }]} /> */
export function Accordion({ items, many = false, initial = [0] }) {
  const id = useId();
  const [open, setOpen] = useState(initial);

  const toggle = (index) => {
    if (open.includes(index)) setOpen(open.filter((other) => other !== index));
    else setOpen(many ? [...open, index] : [index]);
  };

  return (
    <div className="dh-acc" data-many={many ? "" : undefined}>
      {items.map((item, index) => (
        <div className="dh-acc-item" key={item.title}>
          <h3>
            <button
              type="button"
              id={id + "q" + index}
              aria-expanded={open.includes(index)}
              aria-controls={id + "a" + index}
              onClick={() => toggle(index)}
            >
              {item.title}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.220 5.720a.75.75 0 0 1 1.060 0L8 9.440l3.720-3.720a.75.75 0 1 1 1.060 1.060L8.530 11.030a.75.75 0 0 1-1.060 0L3.220 6.780a.75.75 0 0 1 0-1.060Z" />
              </svg>
            </button>
          </h3>
          <div className="dh-acc-panel" id={id + "a" + index} role="region" aria-labelledby={id + "q" + index}>
            <div>
              <p>{item.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Example() {
  return (
    <div className="dh-acc-card">
      <header>
        <b>Licence questions</b>
        <span>4</span>
      </header>
      <Accordion
        items={[
          { title: "Can I use the designs in client work?", content: "Yes. Use them in as many personal and client projects as you like. You only can't resell them as a design kit." },
          { title: "Which frameworks do they work with?", content: "Every design comes as React and as plain HTML and CSS, so it drops into any stack." },
          { title: "Do I need to credit Logoipsum?", content: "No. A link back is welcome, but it is never required." },
          { title: "How do I get help?", content: "Write to hello@example.com and Maya Okafor will reply within a working day." },
        ]}
      />
      <p className="dh-acc-foot">
        Something else? <a href="#">Write to us</a>
      </p>
    </div>
  );
}`,
  },
  {
    slug: 'mobile-nav',
    name: 'Mobile navigation',
    group: 'Controls',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'A phone-width top bar over a dithered accent band. Its menu button folds three lines into a close mark, and the menu drops over the page with its links coming in one after another.',
    hasAccent: true,
    html: `<div class="dh-mnav">
  <header class="dh-mnav-bar">
    <a class="dh-mnav-brand" href="#">Logoipsum</a>
    <button type="button" class="dh-mnav-toggle" aria-label="Menu" aria-expanded="false" aria-controls="dh-mnav-panel">
      <i></i>
      <i></i>
      <i></i>
    </button>
  </header>
  <nav class="dh-mnav-panel" id="dh-mnav-panel" aria-label="Main">
    <ul>
      <li><a href="#">Product</a></li>
      <li><a href="#">Pricing</a></li>
      <li><a href="#">Customers</a></li>
      <li><a href="#">Journal</a></li>
    </ul>
    <div class="dh-mnav-actions">
      <a class="dh-mnav-button" href="#">Get started</a>
      <a class="dh-mnav-button" data-kind="quiet" href="#">Sign in</a>
    </div>
  </nav>
  <div class="dh-mnav-page">
    <p>Design that is ready to ship</p>
    <span>Press the menu button to open the navigation.</span>
    <a class="dh-mnav-button" href="#">Start free</a>
  </div>
</div>`,
    css: `/* A phone-width top bar over a dithered accent band. The menu button's three
   lines fold into a close mark, and the menu drops down over the page with
   its links coming in one after another. The menu is open while the button
   has aria-expanded="true". */
.dh-mnav {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: min(300px, 100%);
  height: 440px;
  border-radius: 22px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent),
    0 14px 28px -14px color-mix(in srgb, var(--dh-fg, #171717) 28%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}
.dh-mnav a {
  color: inherit;
  text-decoration: none;
  outline: none;
}

/* The band behind the bar: solid accent that breaks into dots as it fades. */
.dh-mnav::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  z-index: -1;
  height: 190px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 82%, #000), var(--accent));
  -webkit-mask-image: linear-gradient(#000 40%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  mask-image: linear-gradient(#000 40%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  -webkit-mask-size: auto, 5px 5px;
  mask-size: auto, 5px 5px;
}

.dh-mnav-bar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
  padding: 0 8px 0 18px;
  color: var(--dh-on-accent, #fff);
  transition: color 200ms var(--ease);
}
.dh-mnav:has(.dh-mnav-toggle[aria-expanded="true"]) .dh-mnav-bar {
  color: var(--dh-fg, #171717);
}
.dh-mnav-brand {
  border-radius: 4px;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.02em;
}

/* The button: three lines. The outer two meet in the middle and cross, and the middle one fades. */
.dh-mnav-toggle {
  position: relative;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: none;
  color: inherit;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 150ms var(--ease);
}
.dh-mnav-toggle:active {
  transform: scale(0.94);
}
.dh-mnav-toggle i {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 16px;
  height: 1.5px;
  margin: -0.75px 0 0 -8px;
  border-radius: 2px;
  background: currentColor;
  transition:
    transform 400ms var(--ease),
    opacity 200ms var(--ease);
}
.dh-mnav-toggle i:nth-child(1) {
  transform: translateY(-5px);
}
.dh-mnav-toggle i:nth-child(3) {
  transform: translateY(5px);
}
.dh-mnav-toggle[aria-expanded="true"] i:nth-child(1) {
  transform: rotate(45deg);
}
.dh-mnav-toggle[aria-expanded="true"] i:nth-child(2) {
  opacity: 0;
  transform: scaleX(0.3);
}
.dh-mnav-toggle[aria-expanded="true"] i:nth-child(3) {
  transform: rotate(-45deg);
}

.dh-mnav-panel {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  padding: 56px 18px 18px;
  background: var(--dh-raised, #fff);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px);
  transition:
    opacity 200ms var(--ease),
    transform 200ms var(--ease),
    visibility 0s 200ms;
}
.dh-mnav:has(.dh-mnav-toggle[aria-expanded="true"]) .dh-mnav-panel {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition-duration: 300ms, 300ms, 0s;
  transition-delay: 0s;
}
.dh-mnav-panel ul {
  flex: 1;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dh-mnav-panel li + li {
  border-top: 1px solid var(--line);
}
.dh-mnav-panel li a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  border-radius: 4px;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.015em;
}
/* A small arrow at the end of each link. */
.dh-mnav-panel li a::after {
  content: "";
  width: 6px;
  height: 6px;
  margin-right: 4px;
  border: solid var(--dh-faint, #8a8a8a);
  border-width: 1.5px 1.5px 0 0;
  rotate: 45deg;
}

/* Each link and the buttons rise in a little after the one before. */
.dh-mnav-panel li,
.dh-mnav-actions {
  opacity: 0;
  transform: translateY(6px);
  filter: blur(4px);
  transition:
    opacity 150ms var(--ease),
    transform 150ms var(--ease),
    filter 150ms var(--ease);
}
.dh-mnav:has(.dh-mnav-toggle[aria-expanded="true"]) :is(.dh-mnav-panel li, .dh-mnav-actions) {
  opacity: 1;
  transform: none;
  filter: none;
  transition-duration: 450ms;
  transition-delay: calc(60ms + var(--n, 0) * 40ms);
}
.dh-mnav-panel li:nth-child(2) {
  --n: 1;
}
.dh-mnav-panel li:nth-child(3) {
  --n: 2;
}
.dh-mnav-panel li:nth-child(4) {
  --n: 3;
}
.dh-mnav-panel li:nth-child(5) {
  --n: 4;
}
.dh-mnav-actions {
  --n: 5;
  display: grid;
  gap: 8px;
}

/* The main button is the glossy accent one; the quiet one is raised. */
.dh-mnav-button {
  display: grid;
  place-items: center;
  height: 36px;
  padding: 0 14px;
  border-radius: 9px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
  color: var(--dh-on-accent, #fff) !important;
  font-weight: 500;
  letter-spacing: -0.01em;
  transition: transform 150ms var(--ease);
}
.dh-mnav-button[data-kind="quiet"] {
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717) !important;
}
.dh-mnav-button:active {
  transform: scale(0.97);
}
.dh-mnav :is(a, button):focus-visible {
  box-shadow: 0 0 0 2px var(--dh-faint, #8a8a8a);
}

/* A stand-in for the page under the bar. */
.dh-mnav-page {
  display: grid;
  align-content: end;
  justify-items: start;
  gap: 6px;
  height: calc(100% - 52px);
  padding: 0 18px 22px;
}
.dh-mnav-page p {
  margin: 0;
  font-size: 22px;
  font-weight: 500;
  line-height: 26px;
  letter-spacing: -0.03em;
}
.dh-mnav-page span {
  color: var(--dh-muted, #5c5c5c);
}
.dh-mnav-page .dh-mnav-button {
  height: 32px;
  margin-top: 10px;
  padding: 0 12px;
  border-radius: 8px;
}

@media (prefers-reduced-motion: reduce) {
  .dh-mnav-toggle,
  .dh-mnav-toggle i,
  .dh-mnav-button {
    transition: none;
  }
  .dh-mnav-panel,
  .dh-mnav-panel li,
  .dh-mnav-actions {
    transform: none !important;
    filter: none !important;
    transition-delay: 0s !important;
  }
}`,
    js: `/* The button opens and closes the menu. Escape closes it and puts focus
   back on the button, and so does choosing a link. */
document.querySelectorAll(".dh-mnav").forEach((nav) => {
  const toggle = nav.querySelector(".dh-mnav-toggle");
  const set = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  };

  toggle.addEventListener("click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || toggle.getAttribute("aria-expanded") !== "true") return;
    set(false);
    toggle.focus();
  });
  nav.querySelector(".dh-mnav-panel").addEventListener("click", (event) => {
    if (event.target.closest("a")) set(false);
  });
});`,
    react: `import { useId, useRef, useState } from "react";
import "./mobile-nav.css";

/* A phone-width top bar with a menu button that folds into a close mark and
   opens the navigation over the page.

   <MobileNav brand="Logoipsum" links={[{ label: "Pricing", href: "/pricing" }]} action={{ label: "Get started", href: "/start" }}>
     the page
   </MobileNav> */
export function MobileNav({ brand, home = "#", links, action, second, children }) {
  const id = useId();
  const toggle = useRef(null);
  const [open, setOpen] = useState(false);

  return (
    <div
      className="dh-mnav"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current.focus();
      }}
    >
      <header className="dh-mnav-bar">
        <a className="dh-mnav-brand" href={home}>
          {brand}
        </a>
        <button
          type="button"
          className="dh-mnav-toggle"
          ref={toggle}
          aria-label={open ? "Close menu" : "Menu"}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
          <i />
        </button>
      </header>
      <nav className="dh-mnav-panel" id={id} aria-label="Main" onClick={(event) => event.target.closest("a") && setOpen(false)}>
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="dh-mnav-actions">
          {action && (
            <a className="dh-mnav-button" href={action.href}>
              {action.label}
            </a>
          )}
          {second && (
            <a className="dh-mnav-button" data-kind="quiet" href={second.href}>
              {second.label}
            </a>
          )}
        </div>
      </nav>
      <div className="dh-mnav-page">{children}</div>
    </div>
  );
}

export function Example() {
  return (
    <MobileNav
      brand="Logoipsum"
      links={[
        { label: "Product", href: "#" },
        { label: "Pricing", href: "#" },
        { label: "Customers", href: "#" },
        { label: "Journal", href: "#" },
      ]}
      action={{ label: "Get started", href: "#" }}
      second={{ label: "Sign in", href: "#" }}
    >
      <p>Design that is ready to ship</p>
      <span>Press the menu button to open the navigation.</span>
      <a className="dh-mnav-button" href="#">
        Start free
      </a>
    </MobileNav>
  );
}`,
  },
  {
    slug: 'avatar',
    name: 'Avatar and avatar group',
    group: 'Status',
    description: 'A round photo that falls back to the person\'s initials, in three sizes and with a status dot, and a stacked group that ends with a count of who is left over. Shown in a small list of people.',
    hasAccent: true,
    html: `<div class="dh-avatar-card">
  <header>
    <h3>People with access</h3>
    <div class="dh-avatar-group" role="group" aria-label="7 people">
      <span class="dh-avatar" data-size="sm" role="img" aria-label="Maya Okafor">MO<img src="/blocks/dash-face-1.jpg" alt="" /></span>
      <span class="dh-avatar" data-size="sm" role="img" aria-label="Jonas Weber">JW</span>
      <span class="dh-avatar" data-size="sm" role="img" aria-label="Priya Nair">PN<img src="/blocks/dash-face-3.jpg" alt="" /></span>
      <span class="dh-avatar" data-size="sm" role="img" aria-label="Tom Hale">TH<img src="/blocks/dash-face-4.jpg" alt="" /></span>
      <span class="dh-avatar dh-avatar-more" data-size="sm" role="img" aria-label="3 more">+3</span>
    </div>
  </header>
  <ul>
    <li>
      <span class="dh-avatar" data-status="online" role="img" aria-label="Maya Okafor, online">MO<img src="/blocks/dash-face-1.jpg" alt="" /></span>
      <p><b>Maya Okafor</b><span>maya@example.com</span></p>
      <em>Owner</em>
    </li>
    <li>
      <span class="dh-avatar" role="img" aria-label="Jonas Weber">JW</span>
      <p><b>Jonas Weber</b><span>jonas@example.com</span></p>
      <em>Admin</em>
    </li>
    <li>
      <span class="dh-avatar" data-status="away" role="img" aria-label="Priya Nair, away">PN<img src="/blocks/dash-face-3.jpg" alt="" /></span>
      <p><b>Priya Nair</b><span>priya@example.com</span></p>
      <em>Member</em>
    </li>
  </ul>
</div>`,
    css: `/* An avatar: a round photo that falls back to the person's initials, in three
   sizes, with an optional status dot. A group stacks avatars and ends with a
   count of who is left over. Shown here in a small list of people. */
.dh-avatar {
  position: relative;
  display: inline-grid;
  flex: none;
  place-items: center;
  width: 2.75em;
  height: 2.75em;
  border-radius: 50%;
  background: color-mix(in srgb, var(--dh-accent, #2563ff) 12%, var(--dh-well, #ededeb));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  color: color-mix(in srgb, var(--dh-accent, #2563ff) 60%, var(--dh-fg, #171717));
  font-size: 0.78em;
  font-style: normal;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.02em;
  user-select: none;
}
/* An avatar is always 2.75 times its own text, so a size is just a text size. */
.dh-avatar[data-size="sm"] {
  font-size: 0.62em;
}
.dh-avatar[data-size="lg"] {
  font-size: 1.13em;
}
.dh-avatar img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
}
/* A status dot, cut out of the avatar by a ring in the surface colour. */
.dh-avatar[data-status]::after {
  content: "";
  position: absolute;
  right: -0.1em;
  bottom: -0.1em;
  width: 0.7em;
  height: 0.7em;
  border-radius: 50%;
  background: #1fa750;
  box-shadow: 0 0 0 0.2em var(--dh-raised, #fff);
}
.dh-avatar[data-status="away"]::after {
  background: #e39b0b;
}

.dh-avatar-group {
  display: inline-flex;
  padding-left: 0.35em;
}
.dh-avatar-group .dh-avatar {
  margin-left: -0.65em;
  box-shadow: 0 0 0 0.24em var(--dh-raised, #fff);
}
.dh-avatar-more {
  background: var(--dh-well, #ededeb);
  color: var(--dh-muted, #5c5c5c);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0;
}

.dh-avatar-card {
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  width: 23.5em;
  max-width: 100%;
  overflow: hidden;
  border-radius: 1em;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent),
    0 1em 2em -1em color-mix(in srgb, var(--dh-fg, #171717) 28%, transparent);
  color: var(--dh-fg, #171717);
  font-size: 0.8125em;
  line-height: 1.54;
  text-align: left;
}
.dh-avatar-card header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85em 1.1em 0.85em 1.25em;
  border-bottom: 1px solid var(--line);
}
.dh-avatar-card h3 {
  margin: 0;
  font-size: 1.08em;
  font-weight: 500;
  letter-spacing: -0.015em;
}
.dh-avatar-card ul {
  margin: 0;
  padding: 0.45em;
  list-style: none;
}
.dh-avatar-card li {
  display: flex;
  align-items: center;
  gap: 0.75em;
  padding: 0.45em 0.8em;
  border-radius: 0.7em;
  animation: dh-avatar-in 280ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
.dh-avatar-card li:nth-child(2) {
  animation-delay: 40ms;
}
.dh-avatar-card li:nth-child(3) {
  animation-delay: 80ms;
}
.dh-avatar-card p {
  display: grid;
  flex: 1;
  min-width: 0;
  margin: 0;
}
.dh-avatar-card b {
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.dh-avatar-card p span {
  color: var(--dh-muted, #5c5c5c);
  font-size: 0.92em;
  line-height: 1.35;
}
.dh-avatar-card em {
  color: var(--dh-faint, #8a8a8a);
  font-size: 0.92em;
  font-style: normal;
}
@keyframes dh-avatar-in {
  from {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(-4px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dh-avatar-card li {
    animation: none;
  }
}`,
    js: `/* A photo that fails to load is taken away, so the initials under it show. */
document.querySelectorAll(".dh-avatar img").forEach((photo) => {
  const drop = () => photo.remove();
  if (photo.complete && photo.naturalWidth === 0) drop();
  else photo.addEventListener("error", drop);
});`,
    react: `import { useState } from "react";
import "./avatar.css";

const initials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* <Avatar name="Maya Okafor" src="/maya.jpg" size="lg" status="online" />
   The initials show when there is no photo or it fails to load.
   size is "sm" or "lg"; status is "online" or "away". */
export function Avatar({ name, src, size, status }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="dh-avatar" data-size={size} data-status={status} role="img" aria-label={status ? name + ", " + status : name}>
      {initials(name)}
      {src && !failed && <img src={src} alt="" onError={() => setFailed(true)} />}
    </span>
  );
}

/* Shows the first few people, then how many more there are. */
export function AvatarGroup({ people, max = 4, size }) {
  const more = people.length - max;
  return (
    <div className="dh-avatar-group" role="group" aria-label={people.length + " people"}>
      {people.slice(0, max).map((person) => (
        <Avatar key={person.name} name={person.name} src={person.src} size={size} />
      ))}
      {more > 0 && (
        <span className="dh-avatar dh-avatar-more" data-size={size} role="img" aria-label={more + " more"}>
          +{more}
        </span>
      )}
    </div>
  );
}

const team = [
  { name: "Maya Okafor", src: "/blocks/dash-face-1.jpg", email: "maya@example.com", role: "Owner", status: "online" },
  { name: "Jonas Weber", email: "jonas@example.com", role: "Admin" },
  { name: "Priya Nair", src: "/blocks/dash-face-3.jpg", email: "priya@example.com", role: "Member", status: "away" },
  { name: "Tom Hale", src: "/blocks/dash-face-4.jpg" },
  { name: "Ana Ruiz" },
  { name: "Lee Park" },
  { name: "Sam Cole" },
];

export function Example() {
  return (
    <div className="dh-avatar-card">
      <header>
        <h3>People with access</h3>
        <AvatarGroup people={team} size="sm" />
      </header>
      <ul>
        {team.slice(0, 3).map((person) => (
          <li key={person.name}>
            <Avatar name={person.name} src={person.src} status={person.status} />
            <p>
              <b>{person.name}</b>
              <span>{person.email}</span>
            </p>
            <em>{person.role}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
  },
  {
    slug: 'empty-state',
    name: 'Empty state',
    group: 'Status',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'What a list shows before it has anything in it: a card with a dithered band in your accent colour, a small drawing of stacked cards, two lines of text and the one thing to do next.',
    hasAccent: true,
    html: `<div class="dh-empty">
  <div class="dh-empty-top" aria-hidden="true"></div>
  <div class="dh-empty-art" aria-hidden="true">
    <span></span>
    <span></span>
    <span><i></i><b></b><b></b></span>
  </div>
  <p class="dh-empty-title">No projects yet</p>
  <p class="dh-empty-text">Start your first one and it will show up here.</p>
  <div class="dh-empty-actions">
    <button class="dh-empty-action" type="button">
      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2.5v7M2.5 6h7" /></svg>
      New project
    </button>
    <a class="dh-empty-other" href="#">Import</a>
  </div>
</div>`,
    css: `/* What a list shows before it has anything in it: a card with a dithered band
   in your accent colour, a small drawing of stacked cards, two lines of text
   and the one thing to do next. */
.dh-empty {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  position: relative;
  display: grid;
  justify-items: center;
  width: 340px;
  max-width: 100%;
  overflow: hidden;
  padding: 0 24px 24px;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: center;
}

.dh-empty *,
.dh-empty *::before,
.dh-empty *::after {
  box-sizing: border-box;
}

/* The band is solid at the top and breaks into dots lower down. */
.dh-empty-top {
  position: absolute;
  inset: 0 0 auto;
  height: 112px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 82%, #000), var(--accent));
  -webkit-mask-image: linear-gradient(#000 30%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  mask-image: linear-gradient(#000 30%, transparent), radial-gradient(circle, #000 1.3px, transparent 1.6px);
  -webkit-mask-size: auto, 5px 5px;
  mask-size: auto, 5px 5px;
}

/* Three cards in a pile. The front one holds a dashed ring and two bars,
   standing in for a row that has not been made yet. */
.dh-empty-art {
  position: relative;
  width: 132px;
  height: 64px;
  margin-top: 44px;
  animation: dh-empty-in 0.5s var(--ease) both;
}

.dh-empty-art span {
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent),
    0 8px 16px -8px color-mix(in srgb, var(--dh-fg, #171717) 24%, transparent);
}

.dh-empty-art span:nth-child(1) {
  transform: translateY(-14px) scale(0.84);
  opacity: 0.6;
}

.dh-empty-art span:nth-child(2) {
  transform: translateY(-7px) scale(0.92);
  opacity: 0.85;
}

.dh-empty-art span:nth-child(3) {
  display: grid;
  grid-template-columns: auto 1fr;
  align-content: center;
  gap: 6px 10px;
  padding: 0 14px;
}

.dh-empty-art i {
  grid-row: span 2;
  align-self: center;
  width: 28px;
  height: 28px;
  border: 1.5px dashed color-mix(in srgb, var(--accent) 60%, var(--dh-faint, #8a8a8a));
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 8%, transparent);
}

.dh-empty-art b {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: var(--dh-well, #ededeb);
}

.dh-empty-art b:last-child {
  width: 58%;
}

.dh-empty p {
  margin: 0;
}

.dh-empty-title {
  margin-top: 20px !important;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.015em;
}

.dh-empty-text {
  max-width: 220px;
  margin-top: 2px !important;
  color: var(--dh-muted, #5c5c5c);
}

.dh-empty-actions {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}

.dh-empty-actions > * {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  font: inherit;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-decoration: none;
  cursor: pointer;
  transition: transform 150ms var(--ease);
}

.dh-empty-action {
  padding-left: 9px;
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
  color: var(--dh-on-accent, #fff);
}

.dh-empty-action svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
}

.dh-empty-other {
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: inherit;
}

.dh-empty-actions > *:active {
  transform: scale(0.97);
}

.dh-empty-actions > *:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}

@keyframes dh-empty-in {
  from {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-empty-art {
    animation: none;
  }

  .dh-empty-actions > * {
    transition: none;
  }
}`,
    react: `import "./empty-state.css";

/* <EmptyState title="No projects yet" text="Start your first one…" action="New project" onAction={create} other="Import" otherHref="/import" /> */
export function EmptyState({ title, text, action, onAction, other, otherHref = "#" }) {
  return (
    <div className="dh-empty">
      <div className="dh-empty-top" aria-hidden="true" />
      <div className="dh-empty-art" aria-hidden="true">
        <span />
        <span />
        <span>
          <i />
          <b />
          <b />
        </span>
      </div>
      <p className="dh-empty-title">{title}</p>
      <p className="dh-empty-text">{text}</p>
      {(action || other) && (
        <div className="dh-empty-actions">
          {action && (
            <button className="dh-empty-action" type="button" onClick={onAction}>
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M6 2.5v7M2.5 6h7" />
              </svg>
              {action}
            </button>
          )}
          {other && (
            <a className="dh-empty-other" href={otherHref}>
              {other}
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function Example() {
  return <EmptyState title="No projects yet" text="Start your first one and it will show up here." action="New project" other="Import" />;
}`,
  },
  {
    slug: 'timeline',
    name: 'Timeline',
    group: 'Status',
    kind: 'block',
    fit: 640,
    centre: true,
    description: 'A vertical project timeline in a card: a tick in your accent colour for each step that is done, a ringed dot for the one in progress, and empty rings on a dashed line for what is still to come.',
    hasAccent: true,
    html: `<section class="dh-timeline-card">
  <header>
    <div>
      <h3>Website redesign <em>On track</em></h3>
      <p>Logoipsum, launching 30 March</p>
    </div>
    <span class="dh-timeline-meter" role="img" aria-label="2 of 5 steps done"><i style="--done: 2; --of: 5"></i></span>
  </header>
  <ol class="dh-timeline">
    <li data-state="done">
      <span class="dh-timeline-mark" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.75 6.25 5 8.5l4.25-5" /></svg></span>
      <p>Brief approved <span class="dh-timeline-note">Done</span></p>
      <time datetime="2026-03-02">2 Mar</time>
    </li>
    <li data-state="done">
      <span class="dh-timeline-mark" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.75 6.25 5 8.5l4.25-5" /></svg></span>
      <p>Design signed off <span class="dh-timeline-note">Done</span></p>
      <time datetime="2026-03-09">9 Mar</time>
    </li>
    <li data-state="now" aria-current="step">
      <span class="dh-timeline-mark" aria-hidden="true"></span>
      <p>Build <span class="dh-timeline-note">In progress</span></p>
      <time datetime="2026-03-16">16 Mar</time>
      <p class="dh-timeline-text">Maya Okafor is working on the checkout pages.</p>
    </li>
    <li data-state="next">
      <span class="dh-timeline-mark" aria-hidden="true"></span>
      <p>Review with you <span class="dh-timeline-note">Upcoming</span></p>
      <time datetime="2026-03-24">24 Mar</time>
    </li>
    <li data-state="next">
      <span class="dh-timeline-mark" aria-hidden="true"></span>
      <p>Launch <span class="dh-timeline-note">Upcoming</span></p>
      <time datetime="2026-03-30">30 Mar</time>
    </li>
  </ol>
</section>`,
    css: `/* A vertical project timeline in a card: a tick in your accent colour for each
   step that is done, a ringed dot for the one in progress, and empty rings
   on a dashed line for what is still to come. */
.dh-timeline-card {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  width: 340px;
  max-width: 100%;
  overflow: hidden;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
}

.dh-timeline-card *,
.dh-timeline-card *::before,
.dh-timeline-card *::after {
  box-sizing: border-box;
}

.dh-timeline-card :is(h3, p, ol) {
  margin: 0;
  padding: 0;
}

.dh-timeline-card header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px 13px;
  border-bottom: 1px solid var(--line);
}

.dh-timeline-card h3 {
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.015em;
}

.dh-timeline-card h3 em {
  margin-left: 4px;
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, #1fa750 12%, transparent);
  color: color-mix(in srgb, #1fa750 72%, var(--dh-fg, #171717));
  font-size: 11px;
  font-style: normal;
  letter-spacing: 0;
  vertical-align: 1px;
}

.dh-timeline-card header p {
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
  line-height: 16px;
}

/* How far along the project is, as a short bar. */
.dh-timeline-meter {
  flex: none;
  width: 48px;
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--dh-well, #ededeb);
}

.dh-timeline-meter i {
  display: block;
  width: calc(var(--done) / var(--of) * 100%);
  height: 100%;
  border-radius: inherit;
  background: var(--accent);
}

.dh-timeline {
  display: grid;
  padding: 14px 16px 6px !important;
  list-style: none;
}

/* Each step is a marker, a title with its date at the far side, and
   sometimes a note. The line to the next step hangs under the marker. */
.dh-timeline li {
  position: relative;
  display: grid;
  grid-template-columns: 16px 1fr auto;
  column-gap: 10px;
  align-items: center;
  padding-bottom: 14px;
  animation: dh-timeline-in 0.4s var(--ease) both;
}

.dh-timeline li:nth-child(2) { animation-delay: 40ms; }
.dh-timeline li:nth-child(3) { animation-delay: 80ms; }
.dh-timeline li:nth-child(4) { animation-delay: 120ms; }
.dh-timeline li:nth-child(5) { animation-delay: 160ms; }

.dh-timeline li::before {
  content: "";
  position: absolute;
  top: 21px;
  bottom: -1px;
  left: 7.5px;
  border-left: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
}

.dh-timeline li:is([data-state="now"], [data-state="next"])::before {
  border-left: 1px dashed color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
}

.dh-timeline li:last-child::before {
  display: none;
}

.dh-timeline-mark {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
}

.dh-timeline li > p:not(.dh-timeline-text) {
  font-weight: 500;
  letter-spacing: -0.01em;
}

/* Says the state in words for screen readers. The marker shows it to everyone else. */
.dh-timeline-note {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.dh-timeline time {
  color: var(--dh-faint, #8a8a8a);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
}

.dh-timeline .dh-timeline-text {
  grid-column: 2 / -1;
  margin-top: 6px;
  padding: 6px 10px;
  border-radius: 7px;
  background: color-mix(in srgb, var(--accent) 7%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
  line-height: 18px;
}

.dh-timeline [data-state="done"] .dh-timeline-mark {
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000);
}

.dh-timeline-mark svg {
  width: 10px;
  height: 10px;
  fill: none;
  stroke: var(--dh-on-accent, #fff);
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* The step in progress: a dot inside a soft ring that breathes. */
.dh-timeline [data-state="now"] .dh-timeline-mark {
  position: relative;
  background: color-mix(in srgb, var(--accent) 16%, transparent);
}

.dh-timeline [data-state="now"] .dh-timeline-mark::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}

.dh-timeline [data-state="now"] .dh-timeline-mark::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 50%, transparent);
  animation: dh-timeline-ring 2.4s ease-out infinite;
}

.dh-timeline [data-state="next"] .dh-timeline-mark {
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
}

.dh-timeline [data-state="next"] > p {
  color: var(--dh-muted, #5c5c5c);
  font-weight: 400;
}

@keyframes dh-timeline-in {
  from {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(-4px);
  }
}

@keyframes dh-timeline-ring {
  from {
    opacity: 1;
    transform: scale(1);
  }
  70%,
  to {
    opacity: 0;
    transform: scale(1.9);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-timeline li,
  .dh-timeline [data-state="now"] .dh-timeline-mark::after {
    animation: none;
  }
}`,
    react: `import "./timeline.css";

const words = { done: "Done", now: "In progress", next: "Upcoming" };

/* <Timeline steps={[{ title: "Brief approved", when: "2 Mar", date: "2026-03-02", state: "done" }]} />
   A step's state is "done", "now" or "next". */
export function Timeline({ steps }) {
  return (
    <ol className="dh-timeline">
      {steps.map((step) => (
        <li key={step.title} data-state={step.state} aria-current={step.state === "now" ? "step" : undefined}>
          <span className="dh-timeline-mark" aria-hidden="true">
            {step.state === "done" && (
              <svg viewBox="0 0 12 12">
                <path d="M2.75 6.25 5 8.5l4.25-5" />
              </svg>
            )}
          </span>
          <p>
            {step.title} <span className="dh-timeline-note">{words[step.state]}</span>
          </p>
          <time dateTime={step.date}>{step.when}</time>
          {step.text && <p className="dh-timeline-text">{step.text}</p>}
        </li>
      ))}
    </ol>
  );
}

/* The timeline in a card, with the project's name, a status chip and a short
   bar that shows how many steps are done. */
export function TimelineCard({ title, status, note, steps }) {
  const done = steps.filter((step) => step.state === "done").length;
  return (
    <section className="dh-timeline-card">
      <header>
        <div>
          <h3>
            {title} {status && <em>{status}</em>}
          </h3>
          <p>{note}</p>
        </div>
        <span className="dh-timeline-meter" role="img" aria-label={done + " of " + steps.length + " steps done"}>
          <i style={{ "--done": done, "--of": steps.length }} />
        </span>
      </header>
      <Timeline steps={steps} />
    </section>
  );
}

const project = [
  { title: "Brief approved", when: "2 Mar", date: "2026-03-02", state: "done" },
  { title: "Design signed off", when: "9 Mar", date: "2026-03-09", state: "done" },
  { title: "Build", when: "16 Mar", date: "2026-03-16", state: "now", text: "Maya Okafor is working on the checkout pages." },
  { title: "Review with you", when: "24 Mar", date: "2026-03-24", state: "next" },
  { title: "Launch", when: "30 Mar", date: "2026-03-30", state: "next" },
];

export function Example() {
  return <TimelineCard title="Website redesign" status="On track" note="Logoipsum, launching 30 March" steps={project} />;
}`,
  },
  {
    slug: 'faq-section',
    name: 'FAQ section',
    group: 'Blocks',
    kind: 'block',
    fit: 1000,
    description: 'Common questions grouped by topic. A sliding pill picks the topic, and each question in the card opens its answer underneath, one at a time.',
    hasAccent: true,
    html: `<section class="dh-faq">
  <div class="dh-faq-inner">
    <header class="dh-faq-head">
      <h2>Questions, answered</h2>
      <p>The things people ask before they sign up, grouped by topic.</p>
    </header>
    <div class="dh-faq-tabs" role="tablist" aria-label="Topics" style="--count: 3; --at: 0">
      <button type="button" role="tab" id="dh-faq-tab-1" aria-controls="dh-faq-panel-1" aria-selected="true">General</button>
      <button type="button" role="tab" id="dh-faq-tab-2" aria-controls="dh-faq-panel-2" aria-selected="false" tabindex="-1">Billing</button>
      <button type="button" role="tab" id="dh-faq-tab-3" aria-controls="dh-faq-panel-3" aria-selected="false" tabindex="-1">Support</button>
    </div>
    <aside class="dh-faq-help">
      <p><b>Not here?</b> Write to us and a person will reply within a working day.</p>
      <a href="mailto:help@example.com">help@example.com</a>
    </aside>
    <div class="dh-faq-panel" role="tabpanel" id="dh-faq-panel-1" aria-labelledby="dh-faq-tab-1">
      <div class="dh-faq-item">
        <h3><button type="button" aria-expanded="true" aria-controls="dh-faq-answer-1-1">What does Logoipsum do?<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9" /><path d="M3.5 8h9" /></svg></button></h3>
        <div class="dh-faq-answer" id="dh-faq-answer-1-1" role="region"><p>It keeps your projects, files and feedback in one place, so the team and the client always look at the same thing.</p></div>
      </div>
      <div class="dh-faq-item">
        <h3><button type="button" aria-expanded="false" aria-controls="dh-faq-answer-1-2">Who is it for?<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9" /><path d="M3.5 8h9" /></svg></button></h3>
        <div class="dh-faq-answer" id="dh-faq-answer-1-2" role="region" inert><p>Small studios and freelancers who run a handful of client projects at a time and are tired of chasing email threads.</p></div>
      </div>
      <div class="dh-faq-item">
        <h3><button type="button" aria-expanded="false" aria-controls="dh-faq-answer-1-3">Can I try it before paying?<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9" /><path d="M3.5 8h9" /></svg></button></h3>
        <div class="dh-faq-answer" id="dh-faq-answer-1-3" role="region" inert><p>Yes. Every plan starts with 14 days free, and you do not need a card to begin.</p></div>
      </div>
    </div>
    <div class="dh-faq-panel" role="tabpanel" id="dh-faq-panel-2" aria-labelledby="dh-faq-tab-2" hidden>
      <div class="dh-faq-item">
        <h3><button type="button" aria-expanded="true" aria-controls="dh-faq-answer-2-1">How does billing work?<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9" /><path d="M3.5 8h9" /></svg></button></h3>
        <div class="dh-faq-answer" id="dh-faq-answer-2-1" role="region"><p>You pay per member, monthly or yearly. Clients you invite to a project are always free.</p></div>
      </div>
      <div class="dh-faq-item">
        <h3><button type="button" aria-expanded="false" aria-controls="dh-faq-answer-2-2">Can I change plan later?<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9" /><path d="M3.5 8h9" /></svg></button></h3>
        <div class="dh-faq-answer" id="dh-faq-answer-2-2" role="region" inert><p>At any time, from Settings. Moving up takes effect straight away, and moving down applies from your next bill.</p></div>
      </div>
      <div class="dh-faq-item">
        <h3><button type="button" aria-expanded="false" aria-controls="dh-faq-answer-2-3">Do you offer refunds?<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9" /><path d="M3.5 8h9" /></svg></button></h3>
        <div class="dh-faq-answer" id="dh-faq-answer-2-3" role="region" inert><p>If something is not right in the first 30 days, write to us and we will refund the payment in full.</p></div>
      </div>
    </div>
    <div class="dh-faq-panel" role="tabpanel" id="dh-faq-panel-3" aria-labelledby="dh-faq-tab-3" hidden>
      <div class="dh-faq-item">
        <h3><button type="button" aria-expanded="true" aria-controls="dh-faq-answer-3-1">How do I get help?<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9" /><path d="M3.5 8h9" /></svg></button></h3>
        <div class="dh-faq-answer" id="dh-faq-answer-3-1" role="region"><p>Write to help@example.com. A person answers within one working day, and usually much sooner.</p></div>
      </div>
      <div class="dh-faq-item">
        <h3><button type="button" aria-expanded="false" aria-controls="dh-faq-answer-3-2">Where is my data kept?<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9" /><path d="M3.5 8h9" /></svg></button></h3>
        <div class="dh-faq-answer" id="dh-faq-answer-3-2" role="region" inert><p>On servers in the EU, backed up every night. You can ask us to delete it for good whenever you like.</p></div>
      </div>
      <div class="dh-faq-item">
        <h3><button type="button" aria-expanded="false" aria-controls="dh-faq-answer-3-3">Can I export my work?<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9" /><path d="M3.5 8h9" /></svg></button></h3>
        <div class="dh-faq-answer" id="dh-faq-answer-3-3" role="region" inert><p>Yes. Any project can be downloaded as a zip of its files with the comments in a spreadsheet.</p></div>
      </div>
    </div>
  </div>
</section>`,
    css: `/* Common questions grouped by topic. The topics are a sunk track with a raised
   pill that slides; the questions sit in one card and open one at a time. */
.dh-faq {
  container: dh-faq / inline-size;
  padding: 24px;
  background: var(--dh-bg, #f7f7f6);
  color: var(--dh-fg, #171717);
  font-family: inherit;
}

.dh-faq *,
.dh-faq *::before,
.dh-faq *::after {
  box-sizing: border-box;
}

.dh-faq-inner {
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  --ring: 0 0 0 1px var(--line), 0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  display: grid;
  grid-template-columns: minmax(0, 280px) minmax(0, 1fr);
  grid-template-rows: auto auto 1fr;
  gap: 0 56px;
  max-width: 840px;
  margin: 0 auto;
  padding: 40px 0;
  font-size: 13px;
  line-height: 20px;
}

.dh-faq :is(h2, h3, p) {
  margin: 0;
}

.dh-faq-head h2 {
  font-size: 24px;
  font-weight: 500;
  line-height: 32px;
  letter-spacing: -0.025em;
}

.dh-faq-head p {
  margin-top: 6px;
  color: var(--dh-muted, #5c5c5c);
}

/* The topic switcher. --count is how many topics there are and --at is the chosen one. */
.dh-faq-tabs {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--count), 1fr);
  align-self: start;
  margin-top: 20px;
  padding: 3px;
  border-radius: 9px;
  background: var(--dh-well, #ededeb);
}

.dh-faq-tabs::before {
  content: "";
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 3px;
  width: calc((100% - 6px) / var(--count));
  border-radius: 6px;
  background: var(--dh-raised, #fff);
  box-shadow: var(--ring);
  translate: calc(var(--at) * 100%) 0;
  transition: translate 0.4s cubic-bezier(0.3, 1.25, 0.4, 1);
}

.dh-faq-tabs button {
  position: relative;
  height: 26px;
  padding: 0 10px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: color 0.15s var(--ease);
}

.dh-faq-tabs button[aria-selected="true"] {
  color: var(--dh-fg, #171717);
}

.dh-faq :is(button, a):focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}

/* A quiet note under the topics, for a question that is not in the list. */
.dh-faq-help {
  align-self: end;
  margin-top: 24px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
  color: var(--dh-muted, #5c5c5c);
  font-size: 12px;
  line-height: 18px;
}

.dh-faq-help b {
  color: var(--dh-fg, #171717);
  font-weight: 500;
}

.dh-faq-help a {
  display: inline-block;
  margin-top: 8px;
  padding: 1px 6px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: color-mix(in srgb, var(--accent) 80%, var(--dh-fg, #171717));
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  text-decoration: none;
}

/* The questions of one topic, in one card. */
.dh-faq-panel {
  grid-area: 1 / 2 / -1;
  align-self: start;
  overflow: hidden;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow: var(--ring);
  animation: dh-faq-in 0.3s var(--ease) both;
}

.dh-faq-panel[hidden] {
  display: none;
}

.dh-faq-item + .dh-faq-item {
  border-top: 1px solid var(--line);
}

.dh-faq-item button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  min-height: 48px;
  padding: 12px 14px 12px 16px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.015em;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.dh-faq-item button:focus-visible {
  outline-offset: -3px;
  border-radius: 12px;
}

/* The plus sits in a small raised tile. Opening the question turns it into
   a minus and colours the tile with your accent. */
.dh-faq-item svg {
  flex: none;
  width: 22px;
  height: 22px;
  padding: 5px;
  border-radius: 6px;
  background: var(--dh-raised, #fff);
  box-shadow: var(--ring);
  fill: none;
  stroke: var(--dh-muted, #5c5c5c);
  stroke-width: 1.5;
  stroke-linecap: round;
  transition:
    rotate 0.3s var(--ease),
    background-color 0.2s var(--ease),
    stroke 0.2s var(--ease);
}

.dh-faq-item svg path:first-child {
  transform-origin: center;
  transition: scale 0.3s var(--ease);
}

.dh-faq-item button[aria-expanded="true"] svg {
  background: color-mix(in srgb, var(--accent) 12%, var(--dh-raised, #fff));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 30%, transparent);
  stroke: color-mix(in srgb, var(--accent) 80%, var(--dh-fg, #171717));
  rotate: 180deg;
}

.dh-faq-item button[aria-expanded="true"] svg path:first-child {
  scale: 1 0;
}

/* The answer opens by growing a grid row from nothing to its own height. */
.dh-faq-answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s var(--ease);
}

.dh-faq-item:has(button[aria-expanded="true"]) .dh-faq-answer {
  grid-template-rows: 1fr;
}

.dh-faq-answer p {
  min-height: 0;
  overflow: hidden;
  max-width: 440px;
  padding: 0 16px;
  color: var(--dh-muted, #5c5c5c);
  opacity: 0;
  filter: blur(4px);
  transition:
    opacity 0.3s var(--ease),
    filter 0.3s var(--ease),
    padding 0.3s var(--ease);
}

.dh-faq-item:has(button[aria-expanded="true"]) .dh-faq-answer p {
  padding-bottom: 16px;
  opacity: 1;
  filter: none;
}

@media (hover: hover) and (pointer: fine) {
  .dh-faq-tabs button:hover {
    color: var(--dh-fg, #171717);
  }

  .dh-faq-item button:hover svg {
    stroke: var(--dh-fg, #171717);
  }

  .dh-faq-help a:hover {
    background: color-mix(in srgb, var(--accent) 18%, transparent);
  }
}

/* In a narrow space everything is one column, and the targets grow. */
@container dh-faq (max-width: 680px) {
  .dh-faq {
    padding: 16px;
  }

  .dh-faq-inner {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: none;
    padding: 16px 0;
    font-size: 15px;
    line-height: 22px;
  }

  .dh-faq-tabs button {
    height: 38px;
    font-size: 14px;
  }

  .dh-faq-panel {
    grid-area: auto;
    margin-top: 16px;
  }

  .dh-faq-help {
    order: 1;
    font-size: 14px;
    line-height: 20px;
  }

  .dh-faq-item button {
    min-height: 52px;
    font-size: 15px;
  }
}

@keyframes dh-faq-in {
  from {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(-4px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-faq-tabs::before,
  .dh-faq-item svg,
  .dh-faq-item svg path:first-child,
  .dh-faq-answer,
  .dh-faq-answer p {
    transition: none;
  }

  .dh-faq-panel {
    animation: none;
  }
}`,
    js: `document.querySelectorAll(".dh-faq").forEach((faq) => {
  const strip = faq.querySelector(".dh-faq-tabs");
  const tabs = [...strip.querySelectorAll("[role=tab]")];

  /* Choosing a topic slides the pill and swaps the list of questions. */
  const choose = (index, focus) => {
    tabs.forEach((tab, at) => {
      const on = at === index;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      faq.querySelector("#" + tab.getAttribute("aria-controls")).hidden = !on;
    });
    strip.style.setProperty("--at", index);
    if (focus) tabs[index].focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => choose(index));
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (step) choose((index + step + tabs.length) % tabs.length, true);
      if (event.key === "Home") choose(0, true);
      if (event.key === "End") choose(tabs.length - 1, true);
    });
  });

  /* Opening a question closes the one that was open in the same topic. */
  faq.querySelectorAll(".dh-faq-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.closest(".dh-faq-panel").querySelectorAll(".dh-faq-item button").forEach((other) => {
        const on = other === button && !open;
        other.setAttribute("aria-expanded", String(on));
        other.parentElement.nextElementSibling.inert = !on;
      });
    });
  });
});`,
    react: `import { useId, useState } from "react";
import "./faq-section.css";

const topics = [
  {
    name: "General",
    questions: [
      { q: "What does Logoipsum do?", a: "It keeps your projects, files and feedback in one place, so the team and the client always look at the same thing." },
      { q: "Who is it for?", a: "Small studios and freelancers who run a handful of client projects at a time and are tired of chasing email threads." },
      { q: "Can I try it before paying?", a: "Yes. Every plan starts with 14 days free, and you do not need a card to begin." },
    ],
  },
  {
    name: "Billing",
    questions: [
      { q: "How does billing work?", a: "You pay per member, monthly or yearly. Clients you invite to a project are always free." },
      { q: "Can I change plan later?", a: "At any time, from Settings. Moving up takes effect straight away, and moving down applies from your next bill." },
      { q: "Do you offer refunds?", a: "If something is not right in the first 30 days, write to us and we will refund the payment in full." },
    ],
  },
  {
    name: "Support",
    questions: [
      { q: "How do I get help?", a: "Write to help@example.com. A person answers within one working day, and usually much sooner." },
      { q: "Where is my data kept?", a: "On servers in the EU, backed up every night. You can ask us to delete it for good whenever you like." },
      { q: "Can I export my work?", a: "Yes. Any project can be downloaded as a zip of its files with the comments in a spreadsheet." },
    ],
  },
];

/* One question. Its answer stays in the page while closed, so it can open
   with a transition, and is inert so it cannot be tabbed into. */
function Question({ q, a, open, onToggle }) {
  const id = useId();
  return (
    <div className="dh-faq-item">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          {q}
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 3.5v9" />
            <path d="M3.5 8h9" />
          </svg>
        </button>
      </h3>
      <div className="dh-faq-answer" id={id} role="region" inert={!open}>
        <p>{a}</p>
      </div>
    </div>
  );
}

/* <FaqSection title="Questions, answered" topics={[{ name: "General", questions: [{ q: "…", a: "…" }] }]} /> */
export function FaqSection({
  title = "Questions, answered",
  text = "The things people ask before they sign up, grouped by topic.",
  email = "help@example.com",
  topics: list = topics,
}) {
  const id = useId();
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(0);

  const choose = (index) => {
    setAt(index);
    setOpen(0);
  };

  /* The arrow keys move between topics, as they do in any set of tabs. */
  const onKeyDown = (event) => {
    const last = list.length - 1;
    const next = { ArrowRight: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    choose(next);
    event.currentTarget.children[next].focus();
  };

  return (
    <section className="dh-faq">
      <div className="dh-faq-inner">
        <header className="dh-faq-head">
          <h2>{title}</h2>
          <p>{text}</p>
        </header>
        <div className="dh-faq-tabs" role="tablist" aria-label="Topics" style={{ "--count": list.length, "--at": at }} onKeyDown={onKeyDown}>
          {list.map((topic, index) => (
            <button
              type="button"
              role="tab"
              key={topic.name}
              id={id + "tab" + index}
              aria-controls={id + "panel"}
              aria-selected={index === at}
              tabIndex={index === at ? 0 : -1}
              onClick={() => choose(index)}
            >
              {topic.name}
            </button>
          ))}
        </div>
        <aside className="dh-faq-help">
          <p>
            <b>Not here?</b> Write to us and a person will reply within a working day.
          </p>
          <a href={"mailto:" + email}>{email}</a>
        </aside>
        {/* The key makes the list fade in again when the topic changes. */}
        <div className="dh-faq-panel" role="tabpanel" id={id + "panel"} aria-labelledby={id + "tab" + at} key={at}>
          {list[at].questions.map((item, index) => (
            <Question key={item.q} {...item} open={index === open} onToggle={() => setOpen(index === open ? -1 : index)} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Example() {
  return <FaqSection />;
}`,
  },
  {
    slug: 'cta-banner',
    name: 'CTA banner',
    group: 'Blocks',
    kind: 'block',
    description: 'A closing call to action: one panel in your accent colour that breaks into dots towards the bottom, with a headline, one line, a raised white button and a quieter second one.',
    hasAccent: true,
    html: `<section class="dh-cta">
  <div class="dh-cta-panel">
    <div class="dh-cta-fill" aria-hidden="true"></div>
    <div class="dh-cta-text">
      <h2>Ready when you are</h2>
      <p>Start free for 14 days. No card needed, and you can leave whenever you like.</p>
    </div>
    <div class="dh-cta-actions">
      <a class="dh-cta-main" href="#">
        Start free
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9M8.5 4l4 4-4 4" /></svg>
      </a>
      <a class="dh-cta-other" href="#">Talk to us</a>
    </div>
    <p class="dh-cta-note">14 days free <i></i> No card <i></i> Cancel in two clicks</p>
  </div>
</section>`,
    css: `/* A closing call to action. One panel in your accent colour that is solid at
   the top and breaks into dots towards the bottom, with a headline, one line,
   a raised white button and a quieter second one. */
.dh-cta {
  container: dh-cta / inline-size;
  padding: 24px;
  background: var(--dh-bg, #f7f7f6);
  font-family: inherit;
}

.dh-cta *,
.dh-cta *::before,
.dh-cta *::after {
  box-sizing: border-box;
}

.dh-cta-panel {
  --accent: var(--dh-accent, #2563ff);
  --on: var(--dh-on-accent, #fff);
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  --fade: 112px;
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: end;
  gap: 16px 32px;
  max-width: 1040px;
  margin: 0 auto;
  padding: 44px 48px calc(var(--fade) + 28px);
  color: var(--on);
  font-size: 13px;
  line-height: 20px;
}

/* The fill is its own layer so the mask that breaks it into dots does not
   touch the words and buttons. --fade is how tall the dotted part is. */
.dh-cta-fill {
  position: absolute;
  inset: 0;
  border-radius: 20px 20px 0 0;
  background:
    radial-gradient(90% 120% at 100% 0, color-mix(in srgb, var(--accent) 70%, #fff), transparent 60%),
    linear-gradient(color-mix(in srgb, var(--accent) 78%, #000), var(--accent));
  -webkit-mask-image: linear-gradient(to top, transparent 10px, #000 var(--fade)), radial-gradient(circle, #000 1.6px, transparent 2px);
  mask-image: linear-gradient(to top, transparent 10px, #000 var(--fade)), radial-gradient(circle, #000 1.6px, transparent 2px);
  -webkit-mask-size: auto, 6px 6px;
  mask-size: auto, 6px 6px;
  animation: dh-cta-fill 0.9s var(--ease) both;
}

.dh-cta-panel > :not(.dh-cta-fill) {
  position: relative;
  animation: dh-cta-in 0.6s var(--ease) 0.1s both;
}

.dh-cta-text {
  max-width: 460px;
}

.dh-cta h2 {
  margin: 0;
  font-size: 32px;
  font-weight: 500;
  line-height: 40px;
  letter-spacing: -0.03em;
}

.dh-cta-text p {
  margin: 8px 0 0;
  color: color-mix(in srgb, var(--on) 82%, transparent);
  font-size: 15px;
  line-height: 24px;
}

.dh-cta-actions {
  display: flex;
  gap: 8px;
  animation-delay: 0.18s !important;
}

.dh-cta-actions a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border-radius: 9px;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-decoration: none;
  white-space: nowrap;
  transition:
    transform 150ms var(--ease),
    background-color 150ms var(--ease);
}

/* The main button is raised white, so it stands off the accent. */
.dh-cta-main {
  padding-right: 11px !important;
  background: linear-gradient(#fff, color-mix(in srgb, var(--accent) 7%, #fff));
  box-shadow:
    inset 0 1px 0 #fff,
    0 0 0 1px color-mix(in srgb, var(--accent) 60%, #000),
    0 1px 2px rgb(0 0 0 / 0.3),
    0 8px 16px -8px rgb(0 0 0 / 0.4);
  color: color-mix(in srgb, var(--accent) 60%, #0b0c0f);
}

.dh-cta-main svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: translate 0.3s var(--ease);
}

.dh-cta-other {
  background: color-mix(in srgb, var(--on) 14%, transparent);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--on) 22%, transparent),
    0 0 0 1px color-mix(in srgb, var(--accent) 70%, #000);
  color: var(--on);
}

.dh-cta-actions a:active {
  transform: scale(0.97);
}

.dh-cta-actions a:focus-visible {
  outline: 2px solid var(--on);
  outline-offset: 2px;
}

/* A quiet line of small print, set in a fixed-width face. */
.dh-cta-note {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 12px 0 0;
  color: color-mix(in srgb, var(--on) 70%, transparent);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
  animation-delay: 0.24s !important;
}

.dh-cta-note i {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: currentColor;
}

@media (hover: hover) and (pointer: fine) {
  .dh-cta-main:hover svg {
    translate: 2px 0;
  }

  .dh-cta-other:hover {
    background: color-mix(in srgb, var(--on) 22%, transparent);
  }
}

@container dh-cta (max-width: 720px) {
  .dh-cta {
    padding: 12px;
  }

  .dh-cta-panel {
    grid-template-columns: 1fr;
    min-height: 0;
    --fade: 96px;
    padding: 28px 24px calc(var(--fade) + 24px);
  }

  .dh-cta-fill {
    border-radius: 16px 16px 0 0;
  }

  .dh-cta h2 {
    font-size: 26px;
    line-height: 32px;
  }

  .dh-cta-actions {
    flex-direction: column;
    margin-top: 8px;
  }

  .dh-cta-actions a {
    justify-content: center;
    height: 44px;
    font-size: 15px;
  }

  .dh-cta-note {
    flex-wrap: wrap;
    gap: 4px 10px;
  }
}

@keyframes dh-cta-fill {
  from {
    opacity: 0;
  }
}

@keyframes dh-cta-in {
  from {
    opacity: 0;
    filter: blur(6px);
    transform: translateY(8px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-cta-fill,
  .dh-cta-panel > :not(.dh-cta-fill) {
    animation: none;
  }

  .dh-cta-actions a,
  .dh-cta-main svg {
    transition: none;
  }
}`,
    react: `import "./cta-banner.css";

/* <CtaBanner title="Ready when you are" text="Start free for 14 days." action="Start free" href="/sign-up" other="Talk to us" otherHref="/contact" notes={["14 days free", "No card"]} /> */
export function CtaBanner({ title, text, action, href = "#", other, otherHref = "#", notes = [] }) {
  return (
    <section className="dh-cta">
      <div className="dh-cta-panel">
        <div className="dh-cta-fill" aria-hidden="true" />
        <div className="dh-cta-text">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="dh-cta-actions">
          <a className="dh-cta-main" href={href}>
            {action}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 8h9M8.5 4l4 4-4 4" />
            </svg>
          </a>
          {other && (
            <a className="dh-cta-other" href={otherHref}>
              {other}
            </a>
          )}
        </div>
        {notes.length > 0 && (
          <p className="dh-cta-note">
            {notes.map((note, index) => [index > 0 && <i key={"dot" + index} />, " ", note, " "])}
          </p>
        )}
      </div>
    </section>
  );
}

export function Example() {
  return (
    <CtaBanner
      title="Ready when you are"
      text="Start free for 14 days. No card needed, and you can leave whenever you like."
      action="Start free"
      other="Talk to us"
      notes={["14 days free", "No card", "Cancel in two clicks"]}
    />
  );
}`,
  },
  {
    slug: 'error-pages',
    name: 'Error pages',
    group: 'Blocks',
    kind: 'block',
    fit: 1000,
    description: 'Not found, server error and maintenance pages in one card: a big figure in the accent that breaks into dots, one line and the way back.',
    hasAccent: true,
    html: `<section class="dh-oops">
  <div class="dh-oops-card">
    <div class="dh-oops-switch" role="group" aria-label="Which page" style="--i: 0">
      <button type="button" aria-pressed="true">404</button>
      <button type="button" aria-pressed="false">500</button>
      <button type="button" aria-pressed="false">Maintenance</button>
    </div>
    <div class="dh-oops-page">
      <p class="dh-oops-code" aria-hidden="true">404</p>
      <h2>This page is not here</h2>
      <p>The link may be old, or the page has moved.</p>
      <div class="dh-oops-actions">
        <a class="dh-oops-main" href="#">Back to home</a>
        <a href="#">Search the site</a>
      </div>
    </div>
    <div class="dh-oops-page" hidden>
      <p class="dh-oops-code" aria-hidden="true">500</p>
      <h2>Something broke on our side</h2>
      <p>We have been told. Trying again in a minute usually works.</p>
      <div class="dh-oops-actions">
        <a class="dh-oops-main" href="#">Try again</a>
        <a href="#">Check status</a>
      </div>
    </div>
    <div class="dh-oops-page" hidden>
      <p class="dh-oops-code" aria-hidden="true">15:00</p>
      <h2>Back at 15:00 UTC</h2>
      <p>We are making a few changes. Nothing of yours is lost.</p>
      <div class="dh-oops-actions">
        <a href="#">Check status</a>
      </div>
    </div>
  </div>
</section>`,
    css: `/* Three error pages in one: not found, server error and maintenance. The
   switch at the top is only for the preview; on a real site, keep one page. */
.dh-oops {
  container: dh-oops / inline-size;
  padding: 24px;
  background: var(--dh-bg, #f7f7f6);
  color: var(--dh-fg, #171717);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
}

.dh-oops *,
.dh-oops *::before,
.dh-oops *::after {
  box-sizing: border-box;
}

.dh-oops-card {
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  --accent: var(--dh-accent, #2563ff);
  --line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  display: grid;
  grid-template-rows: auto 1fr;
  justify-items: center;
  max-width: 720px;
  min-height: 440px;
  margin: 0 auto;
  padding: 12px 24px 48px;
  border-radius: 14px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
}

/* The switch: three equal options and one raised pill that slides under
   the chosen one. --i is the chosen option's place, counted from 0. */
.dh-oops-switch {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 92px);
  padding: 2px;
  border-radius: 8px;
  background: var(--dh-well, #ededeb);
}

.dh-oops-switch::before {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 92px;
  height: 24px;
  border-radius: 6px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 12%, transparent);
  translate: calc(var(--i) * 100%) 0;
  transition: translate 0.35s var(--ease);
}

.dh-oops-switch button {
  position: relative;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--dh-muted, #5c5c5c);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: color 0.15s var(--ease);
}

.dh-oops-switch button[aria-pressed="true"] {
  color: var(--dh-fg, #171717);
}

.dh-oops-switch button:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 1px;
}

.dh-oops-page {
  display: grid;
  align-content: center;
  justify-items: center;
  text-align: center;
  animation: dh-oops-in 0.5s var(--ease) both;
}

.dh-oops-page[hidden] {
  display: none;
}

.dh-oops-page :is(h2, p) {
  margin: 0;
  font-weight: 500;
}

/* The big figure is the accent, breaking up into dots as it goes down. */
.dh-oops-code {
  background: linear-gradient(color-mix(in srgb, var(--accent) 82%, #000), var(--accent));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-mask-image: linear-gradient(#000 30%, transparent 92%), radial-gradient(circle, #000 1.5px, transparent 1.9px);
  mask-image: linear-gradient(#000 30%, transparent 92%), radial-gradient(circle, #000 1.5px, transparent 1.9px);
  -webkit-mask-size: auto, 6px 6px;
  mask-size: auto, 6px 6px;
  padding: 0 0.08em;
  color: transparent;
  font-size: min(26cqi, 184px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.06em;
  font-variant-numeric: tabular-nums;
  user-select: none;
}

.dh-oops-page h2 {
  margin-top: 4px;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: -0.02em;
}

.dh-oops-page h2 + p {
  max-width: 36ch;
  margin-top: 2px;
  color: var(--dh-muted, #5c5c5c);
  font-weight: 400;
}

.dh-oops-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 20px;
}

.dh-oops-actions a {
  display: grid;
  place-items: center;
  height: 32px;
  padding: 0 12px;
  border-radius: 8px;
  background: var(--dh-raised, #fff);
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 10%, transparent);
  color: var(--dh-fg, #171717);
  font-weight: 500;
  letter-spacing: -0.01em;
  text-decoration: none;
  transition:
    scale 0.15s var(--ease),
    filter 0.15s var(--ease);
}

.dh-oops-actions .dh-oops-main {
  background: linear-gradient(color-mix(in srgb, var(--accent) 84%, #fff), var(--accent));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.3),
    0 0 0 1px color-mix(in srgb, var(--accent) 78%, #000),
    0 1px 2px color-mix(in srgb, var(--dh-fg, #171717) 22%, transparent);
  color: var(--dh-on-accent, #fff);
}

.dh-oops-actions a:active {
  scale: 0.97;
}

.dh-oops-actions a:focus-visible {
  outline: 2px solid var(--dh-faint, #8a8a8a);
  outline-offset: 2px;
}

@media (hover: hover) and (pointer: fine) {
  .dh-oops-switch button:hover {
    color: var(--dh-fg, #171717);
  }

  .dh-oops-actions a:hover {
    filter: brightness(1.06);
  }
}

@container dh-oops (max-width: 560px) {
  .dh-oops {
    padding: 12px;
  }

  .dh-oops-card {
    min-height: 460px;
    padding: 12px 20px 40px;
    border-radius: 14px;
    font-size: 15px;
    line-height: 22px;
  }

  .dh-oops-switch {
    grid-template-columns: repeat(3, 1fr);
    width: 100%;
  }

  .dh-oops-switch::before {
    width: calc((100% - 4px) / 3);
    height: 40px;
  }

  .dh-oops-switch button {
    height: 40px;
    font-size: 14px;
  }

  .dh-oops-code {
    font-size: 34cqi;
  }


  .dh-oops-actions {
    flex-direction: column;
    align-self: stretch;
    justify-self: stretch;
  }

  .dh-oops-actions a {
    height: 44px;
  }
}

@keyframes dh-oops-in {
  from {
    opacity: 0;
    transform: translateY(10px);
    filter: blur(8px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dh-oops-page {
    animation: dh-oops-fade 0.2s both;
  }

  .dh-oops-switch::before,
  .dh-oops-actions a {
    transition: none;
  }
}

@keyframes dh-oops-fade {
  from {
    opacity: 0;
  }
}`,
    js: `/* The switch shows one page at a time and slides its pill to the chosen option. */
document.querySelectorAll(".dh-oops-card").forEach((card) => {
  const options = card.querySelectorAll(".dh-oops-switch button");
  const pages = card.querySelectorAll(".dh-oops-page");
  options.forEach((option, index) => {
    option.addEventListener("click", () => {
      option.parentElement.style.setProperty("--i", index);
      options.forEach((other) => other.setAttribute("aria-pressed", String(other === option)));
      pages.forEach((page, place) => {
        page.hidden = place !== index;
      });
    });
  });
});`,
    react: `import { useState } from "react";
import "./error-pages.css";

const sample = [
  {
    label: "404",
    code: "404",
    title: "This page is not here",
    text: "The link may be old, or the page has moved.",
    actions: [
      { label: "Back to home", href: "#" },
      { label: "Search the site", href: "#" },
    ],
  },
  {
    label: "500",
    code: "500",
    title: "Something broke on our side",
    text: "We have been told. Trying again in a minute usually works.",
    actions: [
      { label: "Try again", href: "#" },
      { label: "Check status", href: "#" },
    ],
  },
  {
    label: "Maintenance",
    code: "15:00",
    title: "Back at 15:00 UTC",
    text: "We are making a few changes. Nothing of yours is lost.",
    actions: [{ label: "Check status", href: "#", quiet: true }],
  },
];

/* One error page: a big quiet figure, a title, one line and its actions.
   The first action is the main one unless it is marked quiet. */
export function ErrorPage({ code, title, text, actions = [] }) {
  return (
    <div className="dh-oops-page">
      <p className="dh-oops-code" aria-hidden="true">{code}</p>
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="dh-oops-actions">
        {actions.map((action, index) => (
          <a className={index === 0 && !action.quiet ? "dh-oops-main" : undefined} href={action.href} key={action.label}>
            {action.label}
          </a>
        ))}
      </div>
    </div>
  );
}

/* All the pages behind a switch, for showing them off. On a real site, render
   one ErrorPage inside the section and card and leave the switch out. */
export function ErrorPages({ pages = sample, start = 0 }) {
  const [chosen, setChosen] = useState(start);
  return (
    <section className="dh-oops">
      <div className="dh-oops-card">
        <div className="dh-oops-switch" role="group" aria-label="Which page" style={{ "--i": chosen }}>
          {pages.map((page, index) => (
            <button type="button" aria-pressed={index === chosen} key={page.label} onClick={() => setChosen(index)}>
              {page.label}
            </button>
          ))}
        </div>
        <ErrorPage key={chosen} {...pages[chosen]} />
      </div>
    </section>
  );
}

export function Example() {
  return <ErrorPages />;
}`,
  },
  {
    slug: 'email-inquiry',
    name: 'Enquiry received email',
    group: 'Emails',
    kind: 'block',
    fit: 480,
    description: 'The email someone gets after using your contact form: a dithered blue header, a note that a person will reply, and a recap of what they wrote.',
    hasAccent: false,
    html: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="400" cellpadding="0" cellspacing="0" style="width:100%;max-width:400px;border:1px solid #e3e3e0;border-radius:10px;overflow:hidden;background:#ffffff;">
        <tr>
          <td height="96" valign="top" bgcolor="#1647d6" background="/emails/dither-header.png" style="height:76px;padding:20px 24px 0;background:#1647d6 url(/emails/dither-header.png) center top / 100% 96px no-repeat;"><img src="/emails/logo-white.png" width="114" height="20" alt="Logoipsum" style="display:block;border:0;" /></td>
        </tr>
        <tr>
          <td style="padding:12px 24px 20px;">
            <h1 style="margin:0 0 4px;font-size:16px;line-height:24px;font-weight:500;letter-spacing:-0.02em;color:#171717;">We got your message</h1>
            <p style="margin:0;font-size:13px;line-height:20px;color:#5c5c5c;">Thanks, Maya. A person will read it and reply within one working day, usually sooner.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:0 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-radius:8px;background:#f7f7f6;">
              <tr>
                <td style="padding:10px 12px 0;font-size:12px;line-height:18px;color:#8a8a8a;">Subject</td>
              </tr>
              <tr>
                <td style="padding:0 12px 10px;font-size:13px;line-height:20px;color:#171717;">New website for our studio</td>
              </tr>
              <tr>
                <td style="padding:10px 12px 0;border-top:1px solid #e3e3e0;font-size:12px;line-height:18px;color:#8a8a8a;">Your message</td>
              </tr>
              <tr>
                <td style="padding:0 12px 10px;font-size:13px;line-height:20px;color:#171717;">We are a team of six and need a new site with a small shop by spring. Could we talk through timing and cost next week?</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 24px 26px;">
            <p style="margin:0;font-size:12px;line-height:18px;color:#8a8a8a;">Sent 4 December 2026 at 10:42 from <a href="mailto:name@example.com" style="color:#171717;text-decoration:none;">name@example.com</a>. Want to add something? Reply to this email.</p>
          </td>
        </tr>
      </table>
      <p style="margin:16px 0 0;font-size:11px;line-height:16px;color:#8a8a8a;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">Logoipsum · 100 Example Street, Springfield</p>
    </td>
  </tr>
</table>`,
    htmlFile: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>We got your message</title>
  </head>
  <body style="margin:0;padding:0;background:#ffffff;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="400" cellpadding="0" cellspacing="0" style="width:100%;max-width:400px;border:1px solid #e3e3e0;border-radius:10px;overflow:hidden;background:#ffffff;">
            <tr>
              <td height="96" valign="top" bgcolor="#1647d6" background="https://designs.here/emails/dither-header.png" style="height:76px;padding:20px 24px 0;background:#1647d6 url(https://designs.here/emails/dither-header.png) center top / 100% 96px no-repeat;"><img src="https://designs.here/emails/logo-white.png" width="114" height="20" alt="Logoipsum" style="display:block;border:0;" /></td>
            </tr>
            <tr>
              <td style="padding:12px 24px 20px;">
                <h1 style="margin:0 0 4px;font-size:16px;line-height:24px;font-weight:500;letter-spacing:-0.02em;color:#171717;">We got your message</h1>
                <p style="margin:0;font-size:13px;line-height:20px;color:#5c5c5c;">Thanks, Maya. A person will read it and reply within one working day, usually sooner.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:0 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-radius:8px;background:#f7f7f6;">
                  <tr>
                    <td style="padding:10px 12px 0;font-size:12px;line-height:18px;color:#8a8a8a;">Subject</td>
                  </tr>
                  <tr>
                    <td style="padding:0 12px 10px;font-size:13px;line-height:20px;color:#171717;">New website for our studio</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px 0;border-top:1px solid #e3e3e0;font-size:12px;line-height:18px;color:#8a8a8a;">Your message</td>
                  </tr>
                  <tr>
                    <td style="padding:0 12px 10px;font-size:13px;line-height:20px;color:#171717;">We are a team of six and need a new site with a small shop by spring. Could we talk through timing and cost next week?</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 24px 26px;">
                <p style="margin:0;font-size:12px;line-height:18px;color:#8a8a8a;">Sent 4 December 2026 at 10:42 from <a href="mailto:name@example.com" style="color:#171717;text-decoration:none;">name@example.com</a>. Want to add something? Reply to this email.</p>
              </td>
            </tr>
          </table>
          <p style="margin:16px 0 0;font-size:11px;line-height:16px;color:#8a8a8a;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">Logoipsum · 100 Example Street, Springfield</p>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    css: '',
    react: `import { Body, Container, Head, Heading, Html, Img, Link, Preview, Section, Text } from "@react-email/components";

const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const images = "https://designs.here/emails";
const ink = "#171717";
const soft = "#5c5c5c";
const faint = "#8a8a8a";
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
const body = { margin: 0, padding: "32px 16px", background: "#ffffff", fontFamily: font };
const card = { width: "100%", maxWidth: 400, border: "1px solid #e3e3e0", borderRadius: 10, overflow: "hidden", background: "#ffffff" };
const title = { margin: "0 0 4px", fontSize: 16, lineHeight: "24px", fontWeight: 500, letterSpacing: "-0.02em", color: ink };
const footer = { margin: "16px 0 0", fontSize: 11, lineHeight: "16px", color: faint, textAlign: "center" };
const label = { margin: 0, fontSize: 12, lineHeight: "18px", color: faint };
const value = { margin: 0, fontSize: 13, lineHeight: "20px", color: ink };

const example = {
  name: "Maya",
  email: "name@example.com",
  subject: "New website for our studio",
  message: "We are a team of six and need a new site with a small shop by spring. Could we talk through timing and cost next week?",
  sent: "4 December 2026 at 10:42",
  reply: "within one working day, usually sooner",
};

/* Sent to someone straight after they use the contact form: it says a person
   will reply, and shows them what they wrote. */
export function InquiryEmail(props) {
  const { name, email, subject, message, sent, reply } = { ...example, ...props };
  return (
    <Html lang="en">
      <Head />
      <Preview>{"We got your message and will reply " + reply + "."}</Preview>
      <Body style={body}>
        <Container style={card}>
          <Section style={{ height: 96, background: "#1647d6 url(" + images + "/dither-header.png) center top / 100% 96px no-repeat" }}>
            <Img src={images + "/logo-white.png"} width={114} height={20} alt="Logoipsum" style={{ display: "block", margin: "20px 24px 56px" }} />
          </Section>
          <Section style={{ padding: "12px 24px 20px" }}>
            <Heading as="h1" style={title}>We got your message</Heading>
            <Text style={{ margin: 0, fontSize: 13, lineHeight: "20px", color: soft }}>
              Thanks, {name}. A person will read it and reply {reply}.
            </Text>
          </Section>
          <Section style={{ padding: "0 24px" }}>
            <Section style={{ borderRadius: 8, background: "#f7f7f6" }}>
              <Section style={{ padding: "10px 12px 10px" }}>
                <Text style={label}>Subject</Text>
                <Text style={value}>{subject}</Text>
              </Section>
              <Section style={{ padding: "10px 12px 10px", borderTop: "1px solid #e3e3e0" }}>
                <Text style={label}>Your message</Text>
                <Text style={value}>{message}</Text>
              </Section>
            </Section>
          </Section>
          <Section style={{ padding: "16px 24px 26px" }}>
            <Text style={label}>
              Sent {sent} from{" "}
              <Link href={"mailto:" + email} style={{ color: ink, textDecoration: "none" }}>{email}</Link>. Want to add something? Reply to this email.
            </Text>
          </Section>
        </Container>
        <Text style={{ ...footer, fontFamily: mono }}>Logoipsum · 100 Example Street, Springfield</Text>
      </Body>
    </Html>
  );
}

export default InquiryEmail;`,
  },
  {
    slug: 'email-reset',
    name: 'Password reset email',
    group: 'Emails',
    kind: 'block',
    fit: 480,
    description: 'A password reset email under a dithered blue header: one button, when the link expires, and the link to paste if the button fails.',
    hasAccent: false,
    html: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="400" cellpadding="0" cellspacing="0" style="width:100%;max-width:400px;border:1px solid #e3e3e0;border-radius:10px;overflow:hidden;background:#ffffff;">
        <tr>
          <td height="96" valign="top" bgcolor="#1647d6" background="/emails/dither-header.png" style="height:76px;padding:20px 24px 0;background:#1647d6 url(/emails/dither-header.png) center top / 100% 96px no-repeat;"><img src="/emails/logo-white.png" width="114" height="20" alt="Logoipsum" style="display:block;border:0;" /></td>
        </tr>
        <tr>
          <td style="padding:12px 24px 24px;">
            <h1 style="margin:0 0 4px;font-size:16px;line-height:24px;font-weight:500;letter-spacing:-0.02em;color:#171717;">Reset your password</h1>
            <p style="margin:0 0 20px;font-size:13px;line-height:20px;color:#5c5c5c;">Someone asked to reset the password for <span style="color:#171717;">name@example.com</span>. If that was you, choose a new one below.</p>
            <a href="https://example.com/reset?token=abc123" style="display:inline-block;padding:7px 14px;border:1px solid #1647d6;border-radius:7px;background:#2563ff;color:#ffffff;font-size:13px;line-height:18px;font-weight:500;letter-spacing:-0.01em;text-decoration:none;">Choose a new password</a>
            <p style="margin:20px 0 0;padding:10px 14px;border-radius:7px;background:#fdf6e7;font-size:12px;line-height:18px;color:#7a5200;">The link works once and expires in 30 minutes.</p>
            <div style="margin:22px 0 18px;border-top:1px solid #e3e3e0;font-size:0;line-height:0;">&nbsp;</div>
            <p style="margin:0 0 12px;font-size:12px;line-height:18px;color:#8a8a8a;">Button not working? Paste this link into your browser:<br /><a href="https://example.com/reset?token=abc123" style="color:#171717;text-decoration:none;word-break:break-all;">https://example.com/reset?token=abc123</a></p>
            <p style="margin:0;font-size:12px;line-height:18px;color:#8a8a8a;">Did not ask for this? Ignore this email and your password stays as it is.</p>
          </td>
        </tr>
      </table>
      <p style="margin:16px 0 0;font-size:11px;line-height:16px;color:#8a8a8a;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">Logoipsum · 100 Example Street, Springfield</p>
    </td>
  </tr>
</table>`,
    htmlFile: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>Reset your password</title>
  </head>
  <body style="margin:0;padding:0;background:#ffffff;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="400" cellpadding="0" cellspacing="0" style="width:100%;max-width:400px;border:1px solid #e3e3e0;border-radius:10px;overflow:hidden;background:#ffffff;">
            <tr>
              <td height="96" valign="top" bgcolor="#1647d6" background="https://designs.here/emails/dither-header.png" style="height:76px;padding:20px 24px 0;background:#1647d6 url(https://designs.here/emails/dither-header.png) center top / 100% 96px no-repeat;"><img src="https://designs.here/emails/logo-white.png" width="114" height="20" alt="Logoipsum" style="display:block;border:0;" /></td>
            </tr>
            <tr>
              <td style="padding:12px 24px 24px;">
                <h1 style="margin:0 0 4px;font-size:16px;line-height:24px;font-weight:500;letter-spacing:-0.02em;color:#171717;">Reset your password</h1>
                <p style="margin:0 0 20px;font-size:13px;line-height:20px;color:#5c5c5c;">Someone asked to reset the password for <span style="color:#171717;">name@example.com</span>. If that was you, choose a new one below.</p>
                <a href="https://example.com/reset?token=abc123" style="display:inline-block;padding:7px 14px;border:1px solid #1647d6;border-radius:7px;background:#2563ff;color:#ffffff;font-size:13px;line-height:18px;font-weight:500;letter-spacing:-0.01em;text-decoration:none;">Choose a new password</a>
                <p style="margin:20px 0 0;padding:10px 14px;border-radius:7px;background:#fdf6e7;font-size:12px;line-height:18px;color:#7a5200;">The link works once and expires in 30 minutes.</p>
                <div style="margin:22px 0 18px;border-top:1px solid #e3e3e0;font-size:0;line-height:0;">&nbsp;</div>
                <p style="margin:0 0 12px;font-size:12px;line-height:18px;color:#8a8a8a;">Button not working? Paste this link into your browser:<br /><a href="https://example.com/reset?token=abc123" style="color:#171717;text-decoration:none;word-break:break-all;">https://example.com/reset?token=abc123</a></p>
                <p style="margin:0;font-size:12px;line-height:18px;color:#8a8a8a;">Did not ask for this? Ignore this email and your password stays as it is.</p>
              </td>
            </tr>
          </table>
          <p style="margin:16px 0 0;font-size:11px;line-height:16px;color:#8a8a8a;font-family:ui-monospace, SFMono-Regular, Menlo, monospace;">Logoipsum · 100 Example Street, Springfield</p>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    css: '',
    react: `import { Body, Button, Container, Head, Heading, Hr, Html, Img, Link, Preview, Section, Text } from "@react-email/components";

const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const images = "https://designs.here/emails";
const ink = "#171717";
const soft = "#5c5c5c";
const faint = "#8a8a8a";
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
const body = { margin: 0, padding: "32px 16px", background: "#ffffff", fontFamily: font };
const card = { width: "100%", maxWidth: 400, border: "1px solid #e3e3e0", borderRadius: 10, overflow: "hidden", background: "#ffffff" };
const title = { margin: "0 0 4px", fontSize: 16, lineHeight: "24px", fontWeight: 500, letterSpacing: "-0.02em", color: ink };
const footer = { margin: "16px 0 0", fontSize: 11, lineHeight: "16px", color: faint, textAlign: "center" };
const small = { fontSize: 12, lineHeight: "18px", color: faint };

/* A password reset: one button, how long the link lasts, the link written out
   in case the button fails, and what to do if they did not ask. */
export function ResetEmail({ email = "name@example.com", link = "https://example.com/reset?token=abc123", minutes = 30 }) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{"Reset your password. The link expires in " + minutes + " minutes."}</Preview>
      <Body style={body}>
        <Container style={card}>
          <Section style={{ height: 96, background: "#1647d6 url(" + images + "/dither-header.png) center top / 100% 96px no-repeat" }}>
            <Img src={images + "/logo-white.png"} width={114} height={20} alt="Logoipsum" style={{ display: "block", margin: "20px 24px 56px" }} />
          </Section>
          <Section style={{ padding: "12px 24px 24px" }}>
            <Heading as="h1" style={title}>Reset your password</Heading>
            <Text style={{ margin: "0 0 20px", fontSize: 13, lineHeight: "20px", color: soft }}>
              Someone asked to reset the password for <span style={{ color: ink }}>{email}</span>. If that was you, choose a new one below.
            </Text>
            <Button href={link} style={{ display: "inline-block", padding: "7px 14px", border: "1px solid #1647d6", borderRadius: 7, background: "#2563ff", color: "#ffffff", fontSize: 13, lineHeight: "18px", fontWeight: 500, letterSpacing: "-0.01em", textDecoration: "none" }}>
              Choose a new password
            </Button>
            <Text style={{ margin: "20px 0 0", padding: "10px 14px", borderRadius: 7, background: "#fdf6e7", fontSize: 12, lineHeight: "18px", color: "#7a5200" }}>
              The link works once and expires in {minutes} minutes.
            </Text>
            <Hr style={{ margin: "22px 0 18px", border: 0, borderTop: "1px solid #e3e3e0" }} />
            <Text style={{ ...small, margin: "0 0 12px" }}>
              Button not working? Paste this link into your browser:
              <br />
              <Link href={link} style={{ color: ink, textDecoration: "none", wordBreak: "break-all" }}>{link}</Link>
            </Text>
            <Text style={{ ...small, margin: 0 }}>Did not ask for this? Ignore this email and your password stays as it is.</Text>
          </Section>
        </Container>
        <Text style={{ ...footer, fontFamily: mono }}>Logoipsum · 100 Example Street, Springfield</Text>
      </Body>
    </Html>
  );
}

export default ResetEmail;`,
  },
];

// Pro designs are kept in src/private, which the public repository leaves out.
// The animated backgrounds have a file of their own (backgrounds.ts).
const proFiles = import.meta.glob('../private/pro-designs.ts', { eager: true }) as Record<string, { proDesigns: Design[] }>;
export const designs: Design[] = [...freeDesigns, ...backgrounds, ...(Object.values(proFiles)[0]?.proDesigns ?? [])];


/** The free designs, split into small pieces and full-width blocks. Pro designs are in neither. */
export const pieces = designs.filter((design) => !design.pro && design.kind !== 'block');
export const blocks = designs.filter((design) => !design.pro && design.kind === 'block');

export const getDesign = (slug: string) => designs.find((design) => design.slug === slug);

/** All design CSS in one string, for pages that preview several designs. */
export const allDesignCss = designs.map((design) => design.css).join('\n');

/** The CSS and behaviour of just the designs named, and of the designs they are built with.
 *  For pages that preview only a few, so they do not carry every design's code. */
export function codeFor(slugs: string[]) {
  const wanted = new Set<string>();
  const add = (slug: string) => {
    const design = getDesign(slug);
    if (!design || wanted.has(slug)) return;
    wanted.add(slug);
    design.uses?.forEach(add);
  };
  slugs.forEach(add);
  const chosen = designs.filter((design) => wanted.has(design.slug));
  return {
    css: chosen.map((design) => design.css).join('\n'),
    js: chosen
      .filter((design) => design.js)
      .map((design) => design.js)
      .join('\n'),
  };
}

/** All design behaviour in one string. Each snippet is safe to run when its design is absent. */
export const allDesignJs = designs
  .filter((design) => design.js)
  .map((design) => design.js)
  .join('\n');
