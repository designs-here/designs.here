// `set(13945)` rolls to a new number. On a "play" event it goes to the next one in data-values.
export function rollingNumber(root, { format = (value) => "£" + value.toLocaleString("en-GB"), time = 1100 } = {}) {
  const box = root.querySelector("b");
  const values = root.dataset.values.split("|").map(Number);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let at = 0;
  let value = values[0];

  // Writes the number out as wheels. Each holds the digits it passes on the way, `from` first.
  function write(from, to, up) {
    // Lined up from the right, so that units stay units when a digit is added.
    const long = Math.max(from.length, to.length);
    const [old, fresh] = [from.padStart(long), to.padStart(long)];
    box.replaceChildren(
      ...[...fresh].map((letter, n) => {
        const wheel = document.createElement("i");
        const was = old[n];
        const digits = [was];
        if (letter !== was) {
          if (/\d/.test(letter) && /\d/.test(was)) for (let digit = Number(was); digit !== Number(letter); ) digits.push(String((digit = (digit + (up ? 1 : 9)) % 10)));
          else digits.push(letter);
        }
        const shown = up ? digits : digits.reverse();
        wheel.append(...shown.map((digit) => Object.assign(document.createElement("i"), { textContent: digit })));
        if (digits.length > 1) {
          const far = `translateY(-${(digits.length - 1) * 100}%)`;
          const steps = up ? [{ transform: "none" }, { transform: far }] : [{ transform: far }, { transform: "none" }];
          for (const digit of wheel.children) digit.animate(steps, { duration: time, delay: (long - 1 - n) * 45, easing: "cubic-bezier(.3,0,.1,1)", fill: "both" });
        }
        return wheel;
      }),
    );
  }
  const set = (next) => {
    if (next === value) return;
    const [from, to] = [format(value), format(next)];
    box.setAttribute("aria-label", to);
    if (calm.matches) box.textContent = to;
    else write(from, to, next > value);
    value = next;
  };
  const play = () => set(values[(at = (at + 1) % values.length)]);
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", format(value));
  box.textContent = format(value);
  root.addEventListener("play", play);
  const stop = () => root.removeEventListener("play", play);
  stop.set = set;
  return stop;
}
