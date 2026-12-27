export function planPicker(root, { currency = "£" } = {}) {
  const price = root.querySelector(".dh-plan-price b");
  const note = root.querySelector(".dh-plan-price > span");
  const faces = [...root.querySelectorAll("li")];
  const terms = [...root.querySelectorAll("[data-term]")];
  const steps = [...root.querySelectorAll("[data-by]")];
  const count = root.querySelector(".dh-plan-go b");
  let people = Number(root.dataset.people);
  let term = "monthly";
  const strip = Array.from({ length: 10 }, (_, digit) => `<span>${digit}</span>`).join("");

  // Figures are matched from the right, so the units stay the units when a figure is gained or lost.
  function roll(value) {
    const digits = String(value).split("");
    let strips = [...price.querySelectorAll("i")];
    while (strips.length > digits.length) strips.shift().remove();
    while (strips.length < digits.length) {
      const item = document.createElement("i");
      item.innerHTML = strip;
      price.querySelector("[data-figures]").prepend(item);
      strips.unshift(item);
      void item.offsetHeight;
    }
    digits.forEach((digit, place) => {
      strips[place].style.setProperty("--from-end", digits.length - 1 - place);
      strips[place].style.translate = `0 ${digit * -10}%`;
    });
    price.setAttribute("aria-label", currency + value);
  }
  function show() {
    const each = Number(root.dataset[term]);
    roll(each * people);
    note.textContent = term === "yearly" ? "a month, paid yearly" : "a month";
    root.style.setProperty("--count", people);
    faces.forEach((face, place) => face.toggleAttribute("data-off", place >= people));
    steps[0].disabled = people === 1;
    steps[1].disabled = people === faces.length;
    count.textContent = people;
    count.nextSibling.textContent = people === 1 ? " person" : " people";
    terms.forEach((button) => button.setAttribute("aria-pressed", button.dataset.term === term));
  }
  const step = (event) => {
    people += Number(event.currentTarget.dataset.by);
    show();
  };
  const pick = (event) => {
    term = event.currentTarget.dataset.term;
    show();
  };

  price.innerHTML = `${currency}<span data-figures class="dh-plan-figures" aria-hidden="true"></span>`;
  steps.forEach((button) => button.addEventListener("click", step));
  terms.forEach((button) => button.addEventListener("click", pick));
  show();
  return () => {
    steps.forEach((button) => button.removeEventListener("click", step));
    terms.forEach((button) => button.removeEventListener("click", pick));
    price.textContent = price.getAttribute("aria-label");
  };
}
