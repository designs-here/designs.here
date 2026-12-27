export function voiceNote(root, { sound = root.dataset.sound, paces = [1, 1.5, 2] } = {}) {
  const wave = root.querySelector(".dh-voice-wave");
  const play = root.querySelector(".dh-voice-play button");
  const pace = root.querySelector(".dh-voice-pace");
  const clock = root.querySelector("time");
  const line = root.querySelector(".dh-voice-words");
  const length = Number(root.dataset.seconds);
  // With no sound file it keeps time by itself.
  const audio = sound ? new Audio(sound) : null;
  let at = Number(root.dataset.start ?? 0) * length;
  let speed = 0;
  let playing = false;
  let last = 0;
  let frame = 0;
  let held = false;

  const bars = wave.dataset.peaks.split(" ").map((peak) => `<i style="--peak:${peak}"></i>`).join("");
  wave.innerHTML = `<div>${bars}</div><div>${bars}</div>`;

  // Longer words take longer to say, and a full stop takes a breath.
  const text = line.textContent;
  const said = text.split(" ");
  const weights = said.map((word) => word.length + 2 + (/[.,]$/.test(word) ? 3 : 0));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let sum = 0;
  line.replaceChildren(
    ...said.flatMap((word, place) => {
      const span = document.createElement("span");
      span.textContent = word;
      span.dataset.at = (sum / total) * length;
      sum += weights[place];
      return place ? [" ", span] : [span];
    }),
  );
  const spans = [...line.children];

  function show() {
    wave.style.setProperty("--at", at / length);
    const left = Math.ceil(length - at);
    clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
    wave.setAttribute("aria-valuenow", Math.round(at));
    wave.setAttribute("aria-valuetext", `${Math.round(at)} of ${length} seconds`);
    spans.forEach((span) => span.toggleAttribute("data-said", at > Number(span.dataset.at)));
  }
  function step(now) {
    if (audio) at = audio.currentTime;
    else at += ((now - last) / 1000) * paces[speed];
    last = now;
    if (at >= length) {
      at = 0;
      set(false);
      return show();
    }
    show();
    frame = requestAnimationFrame(step);
  }
  function set(on) {
    playing = on;
    root.toggleAttribute("data-playing", on);
    play.setAttribute("aria-label", on ? "Pause" : "Play");
    cancelAnimationFrame(frame);
    if (audio) on ? audio.play() : audio.pause();
    if (on) (last = performance.now()), (frame = requestAnimationFrame(step));
  }
  function to(seconds) {
    at = Math.min(length - 0.01, Math.max(0, seconds));
    if (audio) audio.currentTime = at;
    show();
  }

  const toggle = () => set(!playing);
  const faster = () => {
    speed = (speed + 1) % paces.length;
    pace.textContent = paces[speed] + "×";
    if (audio) audio.playbackRate = paces[speed];
  };
  const point = (event) => {
    const box = wave.getBoundingClientRect();
    to(((event.clientX - box.left) / box.width) * length);
  };
  const down = (event) => {
    held = true;
    wave.setPointerCapture(event.pointerId);
    point(event);
  };
  const move = (event) => held && point(event);
  const up = () => (held = false);
  const key = (event) => {
    const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    to(at + by);
  };
  const jump = (event) => {
    if (!event.target.dataset.at) return;
    to(Number(event.target.dataset.at) + 0.01);
    set(true);
  };

  play.addEventListener("click", toggle);
  pace.addEventListener("click", faster);
  wave.addEventListener("pointerdown", down);
  wave.addEventListener("pointermove", move);
  wave.addEventListener("pointerup", up);
  wave.addEventListener("pointercancel", up);
  wave.addEventListener("keydown", key);
  line.addEventListener("click", jump);
  show();
  return () => {
    set(false);
    play.removeEventListener("click", toggle);
    pace.removeEventListener("click", faster);
    wave.removeEventListener("pointerdown", down);
    wave.removeEventListener("pointermove", move);
    wave.removeEventListener("pointerup", up);
    wave.removeEventListener("pointercancel", up);
    wave.removeEventListener("keydown", key);
    line.removeEventListener("click", jump);
    line.textContent = text;
    wave.replaceChildren();
  };
}
