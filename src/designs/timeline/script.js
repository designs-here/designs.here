// Marks what is over and what is on now by the clock, and again every half minute. `data-now="11:25"` holds
// it at one time instead.
export function dayTimeline(root) {
  const minutes = (text) => text.split(":").reduce((hours, rest) => hours * 60 + Number(rest), 0);
  const rows = [...root.querySelectorAll("li")].map((row) => ({ row, from: minutes(row.dataset.from), to: minutes(row.dataset.to) }));
  const mark = () => {
    const clock = new Date();
    const now = root.dataset.now ? minutes(root.dataset.now) : clock.getHours() * 60 + clock.getMinutes();
    for (const { row, from, to } of rows) {
      row.toggleAttribute("data-past", now >= to);
      if (now >= from && now < to) row.setAttribute("aria-current", "time");
      else row.removeAttribute("aria-current");
      row.style.setProperty("--done", Math.max(0, Math.min(1, (now - from) / (to - from))).toFixed(3));
    }
  };
  mark();
  const timer = setInterval(mark, 30000);
  return () => clearInterval(timer);
}
