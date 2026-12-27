export function dialog(root, { onAnswer } = {}) {
  const opener = root.querySelector(".dh-dialog-open");
  const box = root.querySelector("dialog");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let leaving = false;

  // The box, squeezed into the shape and place of the button.
  const asButton = () => {
    const from = opener.getBoundingClientRect();
    const to = box.getBoundingClientRect();
    const drawn = to.width / box.offsetWidth; // Not 1 when a parent is scaled.
    const x = (from.left + from.width / 2 - to.left - to.width / 2) / drawn;
    const y = (from.top + from.height / 2 - to.top - to.height / 2) / drawn;
    const inX = (box.offsetWidth - from.width / drawn) / 2;
    const inY = (box.offsetHeight - from.height / drawn) / 2;
    return { translate: `${x}px ${y}px`, clipPath: `inset(${inY}px ${inX}px round ${from.height / drawn / 2}px)` };
  };
  const whole = () => ({ translate: "0 0", clipPath: `inset(0px 0px round ${getComputedStyle(box).borderRadius})` });
  const fade = (from, to, duration) => {
    for (const part of box.children) part.animate([{ opacity: from }, { opacity: to }], { duration, fill: "backwards", delay: to ? 90 : 0 });
  };

  const open = () => {
    if (box.open) box.close("");
    box.style.setProperty("--shade", 1);
    box.showModal();
    if (still.matches) return;
    box.animate([asButton(), whole()], { duration: 460, easing: "cubic-bezier(0.3, 1.15, 0.4, 1)" });
    fade(0, 1, 220);
  };
  const leave = async (answer) => {
    if (leaving) return;
    leaving = true;
    box.style.setProperty("--shade", 0);
    if (!still.matches) {
      fade(1, 0, 120);
      await box.animate([whole(), asButton()], { duration: 280, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }).finished.catch(() => {});
    }
    leaving = false;
    box.close(answer);
    opener.focus({ preventScroll: true }); // Safari doesn’t go back to it by itself.
    onAnswer?.(answer);
  };
  const submit = (event) => {
    event.preventDefault();
    leave(event.submitter?.value ?? "");
  };
  const cancel = (event) => {
    event.preventDefault();
    leave("");
  };
  const outside = (event) => event.target === box && leave("");
  opener.addEventListener("click", open);
  box.addEventListener("submit", submit);
  box.addEventListener("cancel", cancel);
  box.addEventListener("pointerdown", outside);
  return () => {
    opener.removeEventListener("click", open);
    box.removeEventListener("submit", submit);
    box.removeEventListener("cancel", cancel);
    box.removeEventListener("pointerdown", outside);
  };
}
