export function dateRange(root, { locale = "en-GB" } = {}) {
  const grid = root.querySelector(".dh-dates-grid");
  const title = root.querySelector("strong");
  const said = root.querySelector(".dh-dates-said");
  const go = root.querySelector(".dh-dates-go");
  const DAY = 864e5;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // Days are counted in UTC, so a clock change can't add or lose one.
  const read = (text) => Date.parse(text + "T00:00Z");
  const words = (day, options) => new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options }).format(day);
  let from = read(root.dataset.from);
  let to = read(root.dataset.to);
  let month = new Date(from).setUTCDate(1);
  let first = 0;
  let held = false;
  let picking = false;
  let anchor = from;

  const part = (name) => {
    const item = document.createElement("i");
    item.className = name;
    item.setAttribute("data-off", "");
    return item;
  };

  function build() {
    const weekday = (new Date(month).getUTCDay() + 6) % 7;
    const next = new Date(month);
    next.setUTCMonth(next.getUTCMonth() + 1);
    first = month - weekday * DAY;
    const rows = Math.ceil(((next - month) / DAY + weekday) / 7);
    title.textContent = words(month, { month: "long", year: "numeric" });
    const cells = [];
    for (let day = month, place = weekday; day < next; day += DAY, place++) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.day = day;
      button.textContent = new Date(day).getUTCDate();
      button.setAttribute("aria-label", words(day, { weekday: "long", day: "numeric", month: "long" }));
      if (day === month) button.style.gridColumnStart = weekday + 1;
      cells.push(button);
    }
    grid.replaceChildren(...Array.from({ length: rows }, () => part("dh-dates-bar")), part("dh-dates-disc"), part("dh-dates-disc"), ...cells);
    show();
  }

  function show() {
    const [a, b] = from < to ? [from, to] : [to, from];
    const count = grid.querySelectorAll("[data-day]");
    const last = Number(count[count.length - 1].dataset.day);
    grid.querySelectorAll(".dh-dates-bar").forEach((bar, row) => {
      const start = Math.max(first + row * 7 * DAY, month);
      const end = Math.min(first + (row * 7 + 6) * DAY, last);
      const left = Math.max(a, start);
      const right = Math.min(b, end);
      const on = left <= right && a !== b;
      bar.toggleAttribute("data-off", !on);
      bar.style.setProperty("--row", row);
      // Out of sight it waits at the end it will come in from.
      const wait = b < start ? start : end;
      bar.style.setProperty("--a", (((on ? left : wait) - first) / DAY) % 7);
      bar.style.setProperty("--b", (((on ? right : wait) - first) / DAY) % 7);
    });
    [a, b].forEach((day, side) => {
      const disc = grid.querySelectorAll(".dh-dates-disc")[side];
      const place = (day - first) / DAY;
      const on = day >= month && day <= last;
      disc.toggleAttribute("data-off", !on);
      if (!on) return;
      disc.style.setProperty("--row", Math.floor(place / 7));
      disc.style.setProperty("--col", place % 7);
    });
    count.forEach((button) => {
      const day = Number(button.dataset.day);
      button.toggleAttribute("data-end", day === a || day === b);
      button.setAttribute("aria-pressed", day >= a && day <= b);
    });
    const nights = Math.round((b - a) / DAY);
    const same = new Date(a).getUTCMonth() === new Date(b).getUTCMonth();
    said.textContent = nights ? `${words(a, same ? { day: "numeric" } : { day: "numeric", month: "short" })} to ${words(b, { day: "numeric", month: same ? "long" : "short" })}` : "Pick the last day";
    const label = nights ? ["Book ", nights, nights === 1 ? " night" : " nights"] : ["Book ", 0, " nights"];
    const number = go.querySelector("b");
    if (number.textContent !== String(label[1])) {
      const up = label[1] > Number(number.textContent);
      number.textContent = label[1];
      if (!calm.matches) number.animate([{ transform: `translateY(${up ? 45 : -45}%)`, opacity: 0, filter: "blur(2px)" }, { transform: "none", opacity: 1, filter: "none" }], { duration: 260, easing: "cubic-bezier(.22,1,.36,1)" });
    }
    go.lastChild.textContent = label[2];
    go.disabled = !nights;
    if (!held) root.dispatchEvent(new CustomEvent("change", { detail: { from: new Date(a), to: new Date(b) } }));
  }

  const dayAt = (event) => Number(document.elementFromPoint(event.clientX, event.clientY)?.closest(".dh-dates-grid [data-day]")?.dataset.day) || null;
  function choose(day) {
    if (picking) {
      to = day;
      picking = false;
    } else {
      from = to = anchor = day;
      picking = true;
    }
    show();
  }
  const down = (event) => {
    const day = dayAt(event);
    if (!day || event.button) return;
    held = true;
    root.setAttribute("data-held", "");
    const wasPicking = picking && day !== from;
    choose(day);
    if (wasPicking) anchor = from;
    grid.setPointerCapture(event.pointerId);
  };
  const move = (event) => {
    const day = dayAt(event);
    if (!held || !day || (day === to && !picking)) return;
    if (picking && day === anchor) return;
    from = anchor;
    to = day;
    picking = false;
    show();
  };
  const up = () => {
    held = false;
    root.removeAttribute("data-held");
  };
  // Enter and Space arrive as a click with no pointer behind it. Arrows walk the days.
  const click = (event) => event.detail === 0 && event.target.dataset.day && choose(Number(event.target.dataset.day));
  const key = (event) => {
    const by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[event.key];
    if (!by || !event.target.dataset.day) return;
    event.preventDefault();
    const day = Number(event.target.dataset.day) + by * DAY;
    if (!grid.querySelector(`[data-day="${day}"]`)) turn(Math.sign(by));
    grid.querySelector(`[data-day="${day}"]`)?.focus();
  };
  function turn(by) {
    const next = new Date(month);
    next.setUTCMonth(next.getUTCMonth() + by);
    month = next.getTime();
    root.setAttribute("data-jump", "");
    build();
    void grid.offsetWidth;
    root.removeAttribute("data-jump");
    if (!calm.matches) grid.animate([{ transform: `translateX(${by * 1.25}em)`, opacity: 0, filter: "blur(3px)" }, { transform: "none", opacity: 1, filter: "none" }], { duration: 320, easing: "cubic-bezier(.22,1,.36,1)" });
  }
  const page = (event) => turn(Number(event.currentTarget.dataset.by));

  const arrows = root.querySelectorAll("[data-by]");
  arrows.forEach((arrow) => arrow.addEventListener("click", page));
  grid.addEventListener("pointerdown", down);
  grid.addEventListener("pointermove", move);
  grid.addEventListener("pointerup", up);
  grid.addEventListener("pointercancel", up);
  grid.addEventListener("click", click);
  grid.addEventListener("keydown", key);
  build();
  return () => {
    arrows.forEach((arrow) => arrow.removeEventListener("click", page));
    grid.removeEventListener("pointerdown", down);
    grid.removeEventListener("pointermove", move);
    grid.removeEventListener("pointerup", up);
    grid.removeEventListener("pointercancel", up);
    grid.removeEventListener("click", click);
    grid.removeEventListener("keydown", key);
    grid.replaceChildren();
  };
}
