// `stops` are how much of the sheet shows at each rest, from 0 to 1, lowest first.
export function drawer(root, { stops = [0.24, 0.62, 1], start = 1, onStop } = {}) {
  const sheet = root.querySelector(".dh-drawer-sheet");
  let at = start;
  let held = null;
  const height = () => sheet.offsetHeight;
  const place = (index) => (1 - stops[index]) * height();
  const put = (y) => sheet.style.setProperty("--down", y + "px");
  const rest = (index) => {
    at = Math.min(stops.length - 1, Math.max(0, index));
    put(place(at));
    onStop?.(at);
  };
  // Past either end it gives, less and less the further it is pulled.
  const give = (over) => (Math.sign(over) * Math.sqrt(Math.abs(over)) * 2.4);
  const scale = () => sheet.getBoundingClientRect().height / height() || 1;
  const down = (event) => {
    held = { from: event.clientY, y: place(at), last: event.clientY, time: event.timeStamp, speed: 0 };
    sheet.setPointerCapture(event.pointerId);
    sheet.setAttribute("data-held", "");
  };
  const move = (event) => {
    if (!held) return;
    const y = held.y + (event.clientY - held.from) / scale();
    const low = place(0);
    put(y < 0 ? give(y) : y > low ? low + give(y - low) : y);
    held.speed = (event.clientY - held.last) / Math.max(1, event.timeStamp - held.time);
    held.last = event.clientY;
    held.time = event.timeStamp;
  };
  const up = (event) => {
    if (!held) return;
    const y = held.y + (event.clientY - held.from) / scale();
    const flick = held.speed;
    held = null;
    sheet.removeAttribute("data-held");
    if (Math.abs(flick) > 0.4) return rest(at + (flick < 0 ? 1 : -1));
    rest(stops.map((_, n) => Math.abs(place(n) - y)).reduce((best, far, n, all) => (far < all[best] ? n : best), 0));
  };
  const key = (event) => {
    const by = { ArrowUp: 1, ArrowDown: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    rest(at + by);
  };
  const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, keydown: key };
  for (const name in events) sheet.addEventListener(name, events[name]);
  const watcher = new ResizeObserver(() => put(place(at)));
  watcher.observe(root);
  return () => {
    watcher.disconnect();
    for (const name in events) sheet.removeEventListener(name, events[name]);
  };
}
