export function curtainOpening(root) {
  const cloth = root.querySelector("path");
  const word = root.querySelector(".dh-curtain-cloth p");
  const page = root.querySelector(".dh-curtain-page");
  const words = root.dataset.words.split("|");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const FIRST = 520; // The first word stays longest; the rest go by quickly.
  const EACH = 170;
  const LIFT = 1050;
  let moves = [];
  let frame = 0;

  function stop() {
    cancelAnimationFrame(frame);
    moves.forEach((move) => move.cancel());
    moves = [];
    root.removeAttribute("data-playing");
  }
  // The cloth is one shape: straight at the sides, and bent along the bottom by `bend`.
  const hang = (low, bend) => cloth.setAttribute("d", `M0 0H100V${low}Q50 ${low + bend} 0 ${low}Z`);

  function play() {
    stop();
    if (calm.matches) return void moves.push(page.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 }));
    root.setAttribute("data-playing", "");
    hang(100, 0);
    const said = FIRST + EACH * (words.length - 1) + 260;
    word.textContent = words[0];
    moves.push(word.animate([{ opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "none" }], { duration: 420, easing: "ease-out" }));
    moves.push(word.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-120%)" }], { duration: 420, delay: said - 60, easing: "cubic-bezier(.6,0,.9,.4)", fill: "forwards" }));
    // The page is on its way up while the cloth is still leaving.
    [...page.children].forEach((part, n) => moves.push(part.animate([{ transform: `translateY(${root.clientHeight * (0.28 + n * 0.12)}px)` }, { transform: "none" }], { duration: 1250, delay: said + 60 + n * 70, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" })));

    const from = performance.now();
    const tick = (now) => {
      const time = now - from;
      const place = Math.min(words.length - 1, Math.max(0, Math.floor((time - FIRST) / EACH) + 1));
      if (word.textContent !== words[place]) word.textContent = words[place];
      const at = Math.min(1, Math.max(0, (time - said) / LIFT));
      const eased = at < 0.5 ? 8 * at ** 4 : 1 - (-2 * at + 2) ** 4 / 2;
      // It trails in the middle most when it moves fastest.
      hang(100 - eased * 100, Math.sin(eased * Math.PI) * 44);
      if (at < 1) frame = requestAnimationFrame(tick);
      else root.removeAttribute("data-playing");
    };
    frame = requestAnimationFrame(tick);
  }

  root.addEventListener("play", play);
  play();
  return () => {
    stop();
    root.removeEventListener("play", play);
  };
}
