export function slider(root) {
  const input = root.querySelector("input");
  const draw = () => {
    const { min, max, value } = input;
    root.style.setProperty("--at", (value - min) / (max - min));
    for (const output of root.querySelectorAll("output")) output.textContent = value;
  };
  input.addEventListener("input", draw);
  draw();
  return () => input.removeEventListener("input", draw);
}
