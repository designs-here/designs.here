// Presses a key chip while the key it names is held down.
export function keyChip(chip) {
  const match = (event) => event.key.toLowerCase() === chip.dataset.key.toLowerCase();
  const down = (event) => match(event) && chip.setAttribute("data-down", "");
  const up = (event) => match(event) && chip.removeAttribute("data-down");
  const clear = () => chip.removeAttribute("data-down");
  addEventListener("keydown", down);
  addEventListener("keyup", up);
  addEventListener("blur", clear);
  return () => {
    removeEventListener("keydown", down);
    removeEventListener("keyup", up);
    removeEventListener("blur", clear);
  };
}
