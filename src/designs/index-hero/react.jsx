import { useEffect, useRef } from "react";
import { indexHero } from "./index-hero.js";
import "./index-hero.css";

const Tick = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>
);
const Logo = () => (
  <svg className="dh-index-logo" role="img" aria-label="Logoipsum" viewBox="0 0 240 40" fill="none"><g><path fill="currentColor" d="M201.495 9.38013H211.275L220.377 25.0806L229.509 9.38013H239.288V30H234.693V9.58633L222.822 30H217.961L206.061 9.58633V30H201.495V9.38013ZM172.037 21.9877C168.561 21.9877 165.763 19.1893 165.763 15.6839C165.763 12.208 168.561 9.38013 172.037 9.38013H198.696V13.9754H172.037C171.095 13.9754 170.329 14.7413 170.329 15.6839C170.329 16.656 171.095 17.4219 172.037 17.4219H192.392C195.868 17.4219 198.696 20.2203 198.696 23.7256C198.696 27.2015 195.868 30 192.392 30H165.763V25.4341H192.392C193.335 25.4341 194.1 24.6682 194.1 23.7256C194.1 22.7535 193.335 21.9877 192.392 21.9877H172.037ZM155.34 9.38013C159.758 9.38013 163.352 12.9739 163.352 17.4219C163.352 21.8404 159.758 25.4341 155.34 25.4341H134.72V30H130.154V9.38013H155.34ZM155.31 20.8388C157.225 20.8388 158.757 19.3071 158.757 17.4219C158.757 15.5072 157.225 13.9754 155.31 13.9754H134.72V20.8388H155.31ZM105.592 13.9754C102.41 13.9754 99.8477 16.5382 99.8477 19.69C99.8477 22.8714 102.41 25.4341 105.592 25.4341H122.618V21.8404H105.15V17.2746H127.213V30H105.592C99.8772 30 95.2819 25.4047 95.2819 19.69C95.2819 14.0049 99.8772 9.38013 105.592 9.38013H127.213V13.9754H105.592ZM65.7168 30V9.38013H70.2826V25.4341H93.3474V30H65.7168Z"/></g><g><path fill="currentColor" d="M52 40H33L25.6569 32.6569C24.596 31.596 24 30.1571 24 28.6569C24 25.5327 26.5327 23 29.6569 23H36L45 32H52V40ZM29 40H9L0 31V23H8.27208C10.659 23 12.9482 23.9482 14.636 25.636L29 40ZM19 12H0V3H28L31 0L46 15V23H36L22 9L19 12ZM0 13H10V14H0V13ZM0 15H10V16H0V15ZM0 17H10V18H0V17ZM0 19H10V20H0V19ZM0 21H10V22H0V21Z"/></g></svg>
);

// One card to a stage, front first. `light` is the colour it throws on the room, and `show` is what is on its right.
const STAGES = [
  {
    name: "Brief",
    light: "#4f8dff",
    title: "Pick a new name",
    text: "One word, easy to say on the phone.",
    who: "Maya, by Tuesday",
    show: (
      <ul className="dh-index-names"><li><s>Taskerly</s></li><li><s>Flowzo</s></li><li>Fold <Tick /></li></ul>
    ),
  },
  {
    name: "Design",
    light: "#8f6bff",
    title: "Draw the icon",
    text: "It has to read at the size of a crumb.",
    who: "Leo, by Thursday",
    show: (
      <div className="dh-index-icons">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 11h22v26H13zM13 24h22" /></svg>
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 37V11h22L13 27" /></svg>
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M24 10 38 24 24 38 10 24zM24 10v28" /></svg>
      </div>
    ),
  },
  {
    name: "Build",
    light: "#1fb8d8",
    title: "Put it in the app",
    text: "Every screen, and the one nobody opens.",
    who: "Ines, by Monday",
    show: (
      <pre className="dh-index-code">
        <code>
          <span>app.name</span> = <del>"Untitled"</del>{"\n"}
          <span>app.name</span> = <ins>"Fold"</ins>{"\n"}
          <span>app.icon</span> = <ins>"fold.svg"</ins>{"\n"}
          <em><Tick />14 of 14 tests pass</em>
        </code>
      </pre>
    ),
  },
  {
    name: "Launch",
    light: "#ff5f8a",
    title: "Tell everyone",
    text: "Short, friendly, and before lunch.",
    who: "Sam, by Wednesday",
    show: (
      <div className="dh-index-send">
        <p>We’re called Fold now. Same people, same prices, better name.</p>
        <button type="button" aria-pressed="false"><span>Send on Wednesday, 09:00</span><span><Tick />It’s on its way</span></button>
      </div>
    ),
  },
];

/** Give each stage's `light` as six hex digits. The room takes the colour of whichever card is in front. */
export function IndexHero({
  logo = <Logo />,
  links = ["Product", "Teams", "Pricing"],
  title = "The next job is always at the front.",
  text = "Logoipsum files work by stage, so nobody has to go looking for it.",
  action = "Start free",
  stages = STAGES,
}) {
  const root = useRef(null);
  useEffect(() => indexHero(root.current), []);
  return (
    <section ref={root} className="dh-index">
      <canvas aria-hidden="true" />
      <header>
        <a className="dh-index-brand" href="#">{logo}</a>
        <nav>
          {links.map((link) => (
            <a key={link} href="#">{link}</a>
          ))}
        </nav>
        <a className="dh-index-go" href="#">Sign in</a>
      </header>
      <div className="dh-index-words">
        <h1>{title}</h1>
        <p>{text}</p>
        <a className="dh-index-go" href="#">{action}</a>
      </div>
      <div className="dh-index-box" role="group" aria-label="One job, stage by stage">
        {stages.map((stage, index) => (
          <article key={stage.name} style={{ "--i": index, "--light": stage.light }}>
            <div className="dh-index-pane" />
            <svg className="dh-index-edge" aria-hidden="true"><path /></svg>
            <button type="button" aria-pressed={index === 0}>{stage.name}</button>
            <div className="dh-index-sheet">
              <div>
                <h2>{stage.title}</h2>
                <p>{stage.text}</p>
                <p className="dh-index-who"><b>{stage.who[0]}</b> {stage.who}</p>
              </div>
              {stage.show}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
