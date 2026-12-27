export function textReveal(root, { each = 70 } = {}) {
  const text = root.textContent;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // Real spaces are kept between the words, so it wraps, copies and is read out as before.
  root.replaceChildren(...text.split(/(\s+)/).map((part) => (part.trim() ? Object.assign(document.createElement("span"), { textContent: part }) : document.createTextNode(" "))));
  const words = [...root.children];
  let moves = [];
  const play = () => {
    moves.forEach((move) => move.cancel());
    moves = calm.matches
      ? [root.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 })]
      : words.map((word, n) =>
          word.animate([{ opacity: 0, filter: "blur(10px)", transform: "translateY(.25em)" }, { opacity: 1, filter: "blur(0)", transform: "none" }], { duration: 900, delay: n * each, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }),
        );
  };
  // Waits until it can be seen.
  const watch = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    watch.disconnect();
    play();
  }, { threshold: 0.4 });
  watch.observe(root);
  root.addEventListener("play", play);
  return () => {
    watch.disconnect();
    moves.forEach((move) => move.cancel());
    root.removeEventListener("play", play);
    root.textContent = text;
  };
}
