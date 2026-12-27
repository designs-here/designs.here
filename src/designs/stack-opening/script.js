export function stackOpening(root) {
  const pile = [...root.querySelectorAll(".dh-pile-pile img")];
  const screen = root.querySelector(".dh-pile-screen");
  const picture = screen.querySelector("img");
  const count = root.querySelector(".dh-pile-count");
  const button = root.querySelector(".dh-pile-words a");
  const lines = [...root.querySelectorAll("h1 span")];
  const text = lines.map((line) => line.textContent);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const TILT = [-7, 5, -3, 4];
  const LAND = 240; // One card lands this long after the last.
  const LOADED = LAND * pile.length + 620;
  const settle = "cubic-bezier(.22,1,.36,1)";
  const open = "cubic-bezier(.76,0,.18,1)";
  let moves = [];
  let frame = 0;

  // Each letter rises on its own.
  lines.forEach((line) => {
    line.setAttribute("aria-label", line.textContent);
    line.innerHTML = [...line.textContent].map((letter) => `<i aria-hidden="true">${letter === " " ? "&nbsp;" : letter}</i>`).join("");
  });
  const letters = [...root.querySelectorAll("h1 i")];

  function stop() {
    moves.forEach((move) => move.cancel());
    moves = [];
    cancelAnimationFrame(frame);
    root.removeAttribute("data-playing");
  }
  function play() {
    stop();
    const move = (item, steps, options) => moves.push(item.animate(steps, { fill: "backwards", ...options }));
    if (calm.matches) return move(root, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    root.setAttribute("data-playing", "");

    const wide = root.clientWidth;
    const tall = root.clientHeight;
    const short = Math.min(wide, tall);
    const side = (wide - short * 0.42) / 2;
    const top = (tall - short * 0.54) / 2;
    const card = `inset(${top}px ${side}px round ${short * 0.03}px)`;

    pile.forEach((item, place) =>
      move(item, [{ transform: `translateY(${tall * 0.9}px) rotate(${TILT[place] * 4}deg)` }, { transform: `rotate(${TILT[place]}deg)` }], { duration: 800, delay: place * LAND, easing: settle }),
    );
    // The pile holds its tilt until the screen has covered it.
    pile.forEach((item, place) => (item.style.transform = `rotate(${TILT[place]}deg)`));
    move(screen, [{ transform: `translateY(${tall}px)`, clipPath: card }, { transform: "none", clipPath: card }], { duration: 800, delay: pile.length * LAND, easing: settle, fill: "both" });
    move(screen, [{ clipPath: card }, { clipPath: "inset(0px 0px round 0px)" }], { duration: 1000, delay: LOADED, easing: open, fill: "forwards" });
    move(picture, [{ transform: "scale(1.35)" }, { transform: "scale(1)" }], { duration: 1500, delay: LOADED, easing: "cubic-bezier(.3,0,.1,1)" });
    letters.forEach((letter, place) => move(letter, [{ transform: "translateY(115%) rotate(6deg)" }, { transform: "none" }], { duration: 900, delay: LOADED + 560 + place * 22, easing: settle }));
    move(button, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: LOADED + 900, easing: settle });
    move(count, [{ opacity: 1 }, { opacity: 1, offset: 0.92 }, { opacity: 0 }], { duration: LOADED + 120 });

    // Yours to swap for real loading: call it with how much has arrived.
    const from = performance.now();
    const tick = (now) => {
      const time = Math.min(1, (now - from) / LOADED);
      count.textContent = Math.round((1 - (1 - time) ** 2.2) * 100);
      if (time < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  root.addEventListener("play", play);
  play();
  return () => {
    stop();
    root.removeEventListener("play", play);
    lines.forEach((line, place) => (line.textContent = text[place]));
  };
}
