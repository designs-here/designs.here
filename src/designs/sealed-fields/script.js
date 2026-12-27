const PEOPLE = [
  ["name", "Maya Okafor", "card", "4242 4242 4242 4242", "email", "maya@example.com"],
  ["phone", "07700 900142", "born", "14 March 1991", "name", "Tom Hale"],
  ["note", "allergic to penicillin", "card", "5555 5555 5555 4444", "phone", "07700 900318"],
  ["email", "ines@example.org", "address", "18 Harbour Street", "born", "2 July 1984"],
  ["sort code", "00-00-00", "name", "Priya Raman", "note", "ring the side bell"],
  ["address", "4 Mill Lane", "email", "leo@example.net", "card", "4000 0566 5566 5556"],
  ["born", "30 November 1978", "phone", "07700 900877", "name", "Ana Ruiz"],
];
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const any = () => LETTERS[Math.floor(Math.random() * 64)];
const written = (bytes) => btoa(String.fromCharCode(...bytes));

export function sealedFields(root) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stream = root.querySelector(".dh-sealed-stream");
  const slider = stream.querySelector("input");
  const canvas = stream.querySelector("canvas");
  const pen = canvas.getContext("2d");
  const typed = root.querySelector(".dh-sealed-try input");
  const sealed = root.querySelector(".dh-sealed-try output");
  const opened = root.querySelector(".dh-sealed-open p");
  const button = root.querySelector("button");
  let gone = false;

  // A key made here and kept here. The browser only offers encryption on https and on your own machine.
  const secret = crypto.subtle?.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  const seal = async (text) => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const data = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await secret, new TextEncoder().encode(text)));
    return { iv, data, line: written([...iv, ...data]) };
  };
  const open = async ({ iv, data }) => new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv }, await secret, data));

  // ---- The stream. Every value has its encrypted self beside it, letter for letter.
  const rows = PEOPLE.map((parts, row) => {
    let at = 0;
    const fields = [];
    for (let i = 0; i < parts.length; i += 2) {
      const [label, value] = [parts[i], parts[i + 1]];
      const field = { label, value, at, hidden: Array.from(value, any).join("") };
      if (secret) seal(value).then(({ data }) => (field.hidden = written(data).slice(0, value.length))).catch(() => {});
      fields.push(field);
      at += label.length + 1 + value.length + 5;
    }
    return { fields, long: at, shift: row * 17, pace: [15, 22, 18, 26, 16, 21, 24][row] };
  });
  let wide = 0;
  let tall = 0;
  let cell = 9;
  let line = 0;
  let frame = 0;
  let last = 0;
  let seen = false;
  let held = 0;
  let holding = false;

  const place = () => {
    const at = slider.value / 100;
    stream.style.setProperty("--at", at);
    slider.setAttribute("aria-valuetext", `${Math.round(at * 100)}% across`);
    line = wide * 0.06 + 22 + (wide * 0.88 - 44) * at;
  };
  const paint = (now, step) => {
    pen.clearRect(0, 0, wide, tall);
    const gap = tall / rows.length;
    rows.forEach((row, index) => {
      const length = row.long * cell;
      if (!calm) row.shift = (row.shift + (row.pace * step) / 1000) % length;
      const y = gap * (index + 0.5);
      for (let from = row.shift - length; from < wide; from += length) {
        for (const { label, value, hidden, at } of row.fields) {
          const x = from + at * cell;
          const start = x + (label.length + 1) * cell;
          if (start + value.length * cell < 0 || x > wide) continue;
          pen.fillStyle = "rgb(255 255 255 / 0.5)";
          pen.fillText(label, x, y);
          // The last letters reach the line first. Just past it they are still making up their mind.
          const plain = Math.max(0, Math.min(value.length, Math.round((line - start) / cell)));
          const set = Math.max(plain, Math.min(value.length, Math.round((line - start) / cell) + 4));
          pen.fillStyle = "#fff";
          if (plain) pen.fillText(value.slice(0, plain), start, y);
          if (set < value.length) {
            pen.fillStyle = "#9fb6ff";
            pen.fillText(hidden.slice(set), start + set * cell, y);
          }
          if (set > plain) {
            pen.fillStyle = "#ffdf8c";
            const beat = calm ? 0 : Math.floor(now / 70);
            for (let i = plain; i < set; i++) pen.fillText(LETTERS[(beat * 7 + i * 13 + index * 5) % 64], start + i * cell, y);
          }
        }
      }
    });
  };

  // ---- Your own words, really encrypted, and opened again only while the key is held.
  let latest = { line: "" };
  let words = "";
  let turn = 0;
  const show = () => {
    const line = latest.line;
    const clear = Math.round(words.length * held);
    const left = Math.round(line.length - (line.length - words.length) * held);
    opened.replaceChildren(Object.assign(document.createElement("b"), { textContent: words.slice(0, clear) }), line.slice(clear, left));
    button.style.setProperty("--held", held);
  };
  const type = async () => {
    const mine = ++turn;
    if (!secret) return (sealed.textContent = opened.textContent = "Open this page over https to try it.");
    const next = await seal(typed.value);
    if (mine !== turn || gone) return;
    latest = next;
    sealed.textContent = next.line;
    words = "";
    held = 0;
    show();
  };
  const hold = async () => {
    if (holding || !latest.iv) return;
    holding = true;
    const mine = turn;
    const clear = await open(latest);
    if (mine === turn && !gone) words = clear;
    start();
  };
  const release = () => {
    holding = false;
    start();
  };

  const draw = (now) => {
    frame = 0;
    const step = Math.min(50, now - last || 16);
    last = now;
    if (seen) paint(now, step);
    const goal = holding ? 1 : 0;
    if (held !== goal && words) {
      held = calm ? goal : Math.max(0, Math.min(1, held + (holding ? step / 620 : -step / 320)));
      show();
    }
    if ((seen && !calm) || (words && held !== goal)) start();
  };
  const start = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const sized = new ResizeObserver(() => {
    const sharp = Math.min(devicePixelRatio, 2);
    wide = canvas.clientWidth;
    tall = canvas.clientHeight;
    canvas.width = Math.round(wide * sharp);
    canvas.height = Math.round(tall * sharp);
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.font = `15px ${getComputedStyle(canvas).fontFamily}`;
    pen.textBaseline = "middle";
    cell = pen.measureText("0").width;
    place();
    start();
  });
  const watched = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    last = 0;
    if (seen) start();
  });
  const slide = () => {
    place();
    start();
  };
  // The line can be taken hold of anywhere in the card, not only by its handle.
  const drag = (event) => {
    if (event.target === slider || (event.type === "pointermove" && !event.buttons)) return;
    if (event.type === "pointerdown") stream.setPointerCapture(event.pointerId);
    const box = stream.getBoundingClientRect();
    const scale = box.width / stream.offsetWidth;
    slider.value = (((event.clientX - box.left) / scale - wide * 0.06 - 22) / (wide * 0.88 - 44)) * 100;
    slide();
  };
  const key = (event) => {
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    if (event.type === "keydown") hold();
    else release();
  };
  const on = [
    [slider, "input", slide], [stream, "pointerdown", drag], [stream, "pointermove", drag],
    [typed, "input", type], [button, "pointerdown", hold], [button, "pointerup", release], [button, "pointercancel", release], [button, "pointerleave", release],
    [button, "keydown", key], [button, "keyup", key], [button, "blur", release],
  ];
  on.forEach(([where, name, run]) => where.addEventListener(name, run));
  sized.observe(canvas);
  watched.observe(stream);
  type();
  return () => {
    gone = true;
    cancelAnimationFrame(frame);
    sized.disconnect();
    watched.disconnect();
    on.forEach(([where, name, run]) => where.removeEventListener(name, run));
  };
}
