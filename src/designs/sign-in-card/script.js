// `send` emails the code. `check` gets the email and the code and says whether it was right.
export function signInCard(root, { send = async () => {}, check = async () => true, onIn } = {}) {
  const steps = Object.fromEntries([...root.querySelectorAll("[data-step]")].map((step) => [step.dataset.step, step]));
  const email = steps.email.querySelector("input");
  const code = steps.code.querySelector("input");
  const boxes = [...steps.code.querySelectorAll("i")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let now = "email";
  let busy = false;

  function go(next) {
    const back = next === "email";
    const from = root.offsetHeight;
    steps[now].hidden = true;
    steps[next].hidden = false;
    now = next;
    steps[next].querySelector("input")?.focus({ preventScroll: true });
    if (calm.matches) return;
    const timing = { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" };
    root.animate([{ height: from + "px" }, { height: root.offsetHeight + "px" }], timing);
    steps[next].animate([{ opacity: 0, filter: "blur(6px)", transform: `translateX(${back ? "-" : ""}1.5em)` }, { opacity: 1, filter: "none", transform: "none" }], timing);
  }
  const draw = () => {
    code.value = code.value.replace(/\D/g, "").slice(0, 6);
    const at = Math.min(code.value.length, 5);
    boxes.forEach((box, n) => {
      box.textContent = code.value[n] ?? "";
      box.toggleAttribute("data-at", n === at);
    });
  };
  const ask = async (event) => {
    event.preventDefault();
    if (busy) return;
    busy = true;
    try {
      await send(email.value);
      steps.code.querySelector("b").textContent = email.value;
      code.value = "";
      draw();
      go("code");
    } finally {
      busy = false;
    }
  };
  const type = async () => {
    code.parentElement.removeAttribute("data-no");
    draw();
    if (code.value.length < 6 || busy) return;
    busy = true;
    const right = await check(email.value, code.value).catch(() => false);
    busy = false;
    if (right) {
      go("in");
      onIn?.(email.value);
      return;
    }
    code.parentElement.setAttribute("data-no", "");
    code.value = "";
    setTimeout(draw, 360);
  };
  const stay = (event) => event.preventDefault();
  const end = () => code.setSelectionRange(code.value.length, code.value.length);
  const back = () => go("email");
  steps.email.addEventListener("submit", ask);
  steps.code.addEventListener("submit", stay);
  code.addEventListener("input", type);
  code.addEventListener("focus", end);
  code.addEventListener("click", end);
  steps.code.querySelector("[data-back]").addEventListener("click", back);
  draw();
  return () => {
    steps.email.removeEventListener("submit", ask);
    steps.code.removeEventListener("submit", stay);
    code.removeEventListener("input", type);
    code.removeEventListener("focus", end);
    code.removeEventListener("click", end);
    steps.code.querySelector("[data-back]").removeEventListener("click", back);
  };
}
