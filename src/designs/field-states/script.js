// Checks a moment after you stop typing. `check` gets the text and returns { state, words, ideas }, now or
// later: "good", "bad", or "" for nothing to say. `ideas` are other names to offer.
export function fieldState(root, { check, wait = 450 } = {}) {
  const input = root.querySelector("input");
  const word = root.querySelector("p");
  const offers = root.querySelector("div");
  const taken = (root.dataset.taken ?? "").split(" ");
  check ??= (text) => {
    if (!text) return { state: "", words: "" };
    if (text.length < 3) return { state: "bad", words: "Three letters or more." };
    if (/[^a-z0-9-]/.test(text)) return { state: "bad", words: "Small letters, numbers and dashes only." };
    if (taken.includes(text)) return { state: "bad", words: "That one has gone. These haven’t:", ideas: [`${text}-studio`, `hey-${text}`] };
    return { state: "good", words: "It’s yours." };
  };
  let timer = 0;
  let turn = 0;
  const size = () => input.style.setProperty("--letters", Math.max(1, input.value.length));
  const type = () => {
    clearTimeout(timer);
    size();
    const mine = ++turn;
    root.dataset.state = input.value ? "checking" : "";
    word.textContent = "";
    offers.replaceChildren();
    timer = setTimeout(async () => {
      const { state, words, ideas = [] } = await check(input.value.trim());
      if (mine !== turn) return; // An older answer, for text that has since changed.
      root.dataset.state = state;
      word.textContent = words;
      input.setAttribute("aria-invalid", String(state === "bad"));
      offers.replaceChildren(
        ...ideas.map((idea) => {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = idea;
          return button;
        }),
      );
    }, wait);
  };
  const take = (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    input.value = button.textContent;
    input.focus();
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };
  size();
  input.addEventListener("input", type);
  root.addEventListener("click", take);
  return () => {
    turn += 1;
    clearTimeout(timer);
    input.removeEventListener("input", type);
    root.removeEventListener("click", take);
  };
}
