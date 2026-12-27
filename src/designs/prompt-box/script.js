// `onSend` gets the words, the photos and a signal that says when to give up. While its promise is open the
// arrow is a stop button.
export function promptBox(form, { onSend = () => new Promise((done) => setTimeout(done, 2400)) } = {}) {
  const area = form.querySelector("textarea");
  const button = form.querySelector(".dh-ask-bar button");
  const hint = form.querySelector(".dh-ask-words span");
  const picker = form.querySelector('input[type="file"]');
  const shelf = form.querySelector(".dh-ask-photos");
  const hints = form.dataset.hints.split("|");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const photos = new Map();
  let stop = null;
  let turn = 0;
  hint.textContent = hints[0];

  const timer = setInterval(async () => {
    if (area.value || document.hidden || still.matches || hints.length < 2) return;
    const move = (from, to, easing) => hint.animate([from, to], { duration: 260, easing, fill: "both" }).finished;
    try {
      await move({ opacity: 1, filter: "none", translate: "0 0" }, { opacity: 0, filter: "blur(4px)", translate: "0 -0.4em" }, "ease-in");
      hint.textContent = hints[(turn = (turn + 1) % hints.length)];
      await move({ opacity: 0, filter: "blur(4px)", translate: "0 0.4em" }, { opacity: 1, filter: "none", translate: "0 0" }, "cubic-bezier(.22,1,.36,1)");
    } catch {}
  }, 3400);

  const draw = () => {
    form.toggleAttribute("data-full", area.value !== "");
    form.toggleAttribute("data-busy", Boolean(stop));
    button.disabled = !stop && !area.value.trim() && !photos.size;
    button.setAttribute("aria-label", stop ? "Stop" : "Send");
    if (CSS.supports("field-sizing", "content")) return;
    area.style.height = "auto";
    area.style.height = area.scrollHeight + "px";
  };
  const drop = (thumb) => {
    URL.revokeObjectURL(thumb.firstChild.src);
    photos.delete(thumb);
    thumb.remove();
  };
  const add = () => {
    for (const file of picker.files) {
      const thumb = document.createElement("button");
      const picture = document.createElement("img");
      thumb.type = "button";
      thumb.setAttribute("aria-label", "Take off " + file.name);
      picture.alt = "";
      picture.src = URL.createObjectURL(file);
      thumb.append(picture);
      photos.set(thumb, file);
      shelf.append(thumb);
    }
    picker.value = "";
    draw();
  };
  const take = (event) => {
    const thumb = event.target.closest("button");
    if (!thumb) return;
    drop(thumb);
    draw();
  };
  const send = async (event) => {
    event.preventDefault();
    if (stop) return stop.abort();
    if (!area.value.trim() && !photos.size) return;
    const mine = (stop = new AbortController());
    const files = [...photos.values()];
    const words = area.value.trim();
    area.value = "";
    [...photos.keys()].forEach(drop);
    draw();
    const given = new Promise((done) => mine.signal.addEventListener("abort", done));
    try {
      await Promise.race([onSend(words, files, mine.signal), given]);
    } finally {
      stop = null;
      draw();
    }
  };
  const key = (event) => {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    if (!stop) form.requestSubmit();
  };
  area.addEventListener("input", draw);
  area.addEventListener("keydown", key);
  picker.addEventListener("change", add);
  shelf.addEventListener("click", take);
  form.addEventListener("submit", send);
  return () => {
    clearInterval(timer);
    stop?.abort();
    [...photos.keys()].forEach(drop);
    area.removeEventListener("input", draw);
    area.removeEventListener("keydown", key);
    picker.removeEventListener("change", add);
    shelf.removeEventListener("click", take);
    form.removeEventListener("submit", send);
  };
}
