// data-bars is how many there are at each price, cheapest first. The heights and the total come from it.
export function rangeSlider(root, { format = (value) => "£" + value, count = (many) => `${many.toLocaleString("en-GB")} ${many === 1 ? "place" : "places"}`, onChange } = {}) {
  const [low, high] = root.querySelectorAll("input");
  const words = root.querySelectorAll("output");
  const total = root.querySelector("p span");
  const box = root.querySelector(".dh-range-bars");
  const track = root.querySelector(".dh-range-track");
  const counts = root.dataset.bars.split(" ").map(Number);
  const most = Math.max(...counts);
  const bars = counts.map((many) => {
    const bar = document.createElement("i");
    bar.style.setProperty("--h", many / most);
    return bar;
  });
  box.replaceChildren(...bars);
  const draw = () => {
    const from = Number(low.value);
    const to = Number(high.value);
    const max = Number(low.max);
    let many = 0;
    words[0].textContent = format(from);
    words[1].textContent = format(to) + (to === max ? "+" : "");
    bars.forEach((bar, n) => {
      const middle = ((n + 0.5) / bars.length) * max;
      const inside = middle >= from && middle <= to;
      bar.toggleAttribute("data-in", inside);
      if (inside) many += counts[n];
    });
    total.textContent = count(many);
    track.style.setProperty("--from", from / max);
    track.style.setProperty("--to", to / max);
  };
  // Neither handle can pass the other.
  const slide = (event) => {
    if (event.target === low) low.value = Math.min(low.value, high.value - low.step);
    else high.value = Math.max(high.value, Number(low.value) + Number(low.step));
    draw();
    onChange?.([Number(low.value), Number(high.value)]);
  };
  root.addEventListener("input", slide);
  draw();
  return () => root.removeEventListener("input", slide);
}
