export function textArea(root) {
  const area = root.querySelector("textarea");
  const ring = root.querySelector("output");
  const left = root.querySelector("b");
  const limit = Number(area.dataset.limit);
  const draw = () => {
    const rest = limit - area.value.length;
    ring.style.setProperty("--at", Math.min(1, area.value.length / limit));
    ring.toggleAttribute("data-near", rest <= 20);
    ring.toggleAttribute("data-over", rest < 0);
    left.textContent = rest <= 20 ? rest : "";
    area.setCustomValidity(rest < 0 ? `${-rest} too many letters` : "");
    // For browsers that don't size a field to its words by themselves.
    if (!CSS.supports("field-sizing", "content")) {
      area.style.height = "auto";
      area.style.height = area.scrollHeight + "px";
    }
  };
  area.addEventListener("input", draw);
  draw();
  return () => area.removeEventListener("input", draw);
}
