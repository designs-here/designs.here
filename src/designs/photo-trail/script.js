export function photoTrail(root) {
  const photos = [...root.querySelectorAll("img")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let turn = 0;
  let last = null;
  let touched = -Infinity;
  let frame = 0;

  // Puts the next photo down at x, y, still drifting a little the way it was going.
  function put(x, y, dx, dy) {
    const photo = photos[turn % photos.length];
    const tilt = Math.max(-9, Math.min(9, dx * 0.12));
    photo.style.zIndex = ++turn;
    photo.getAnimations().forEach((move) => move.cancel());
    const at = (scale, along, angle) => `translate(${x + dx * along}px, ${y + dy * along}px) rotate(${angle}deg) scale(${scale})`;
    photo.animate(
      [
        { opacity: 0, transform: at(0.5, -0.5, tilt * 2), easing: "cubic-bezier(.22,1,.36,1)" },
        { opacity: 1, transform: at(1, 0, tilt), offset: 0.3, easing: "linear" },
        { opacity: 1, transform: at(1, 0.12, tilt), offset: 0.62, easing: "cubic-bezier(.6,0,.8,.3)" },
        { opacity: 0, transform: at(0.6, 0.3, tilt * 0.4) },
      ],
      { duration: 1500 },
    );
  }
  // Only every so often along the way, or they would hide each other.
  function pass(x, y) {
    const step = Math.min(root.clientWidth, root.clientHeight) * 0.17;
    if (!last) return void (last = { x, y });
    const dx = x - last.x;
    const dy = y - last.y;
    if (Math.hypot(dx, dy) < step) return;
    last = { x, y };
    put(x, y, dx, dy);
  }
  const move = (event) => {
    if (calm.matches) return;
    cancelAnimationFrame(frame);
    touched = performance.now();
    const box = root.getBoundingClientRect();
    const scale = box.width / root.clientWidth || 1; // In case it is shown smaller than it is.
    pass((event.clientX - box.left) / scale, (event.clientY - box.top) / scale);
  };
  const leave = () => (last = null);

  function play() {
    cancelAnimationFrame(frame);
    if (calm.matches) {
      // At rest: three of them, laid out.
      const [wide, tall] = [root.clientWidth, root.clientHeight];
      photos.slice(0, 3).forEach((photo, n) => Object.assign(photo.style, { opacity: 1, transform: `translate(${wide * (0.2 + n * 0.3)}px, ${tall * (n === 1 ? 0.8 : 0.24)}px) rotate(${(n - 1) * 5}deg)` }));
      return;
    }
    if (performance.now() - touched < 2500) return;
    last = null;
    const from = performance.now();
    const tick = (now) => {
      const time = (now - from) / 4200;
      if (time > 1) return;
      const angle = time * Math.PI * 2 - 0.9;
      pass(root.clientWidth * (0.5 + 0.36 * Math.cos(angle)), root.clientHeight * (0.5 + 0.3 * Math.sin(angle * 2)));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", leave);
  root.addEventListener("play", play);
  play();
  return () => {
    cancelAnimationFrame(frame);
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", leave);
    root.removeEventListener("play", play);
  };
}
