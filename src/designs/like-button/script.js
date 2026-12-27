export function likeButton(button, { onChange } = {}) {
  const [from, to] = button.querySelectorAll(".dh-like-count span");
  const count = Number(button.dataset.count);
  from.textContent = count.toLocaleString();
  to.textContent = (count + 1).toLocaleString();
  const press = () => {
    const liked = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(liked));
    button.removeAttribute("data-pop");
    if (liked) {
      void button.offsetWidth; // Lets the burst play again.
      button.setAttribute("data-pop", "");
    }
    onChange?.(liked);
  };
  button.addEventListener("click", press);
  return () => button.removeEventListener("click", press);
}
