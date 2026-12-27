// `onSend` gets the answers. If it returns a promise, the thank-you waits for it.
export function contactForm(form, { onSend, thanks = (answers) => `Thanks, ${answers.name.trim().split(" ")[0]}. We’ll write back within a day.` } = {}) {
  const done = form.querySelector(".dh-letter-done");
  const button = form.querySelector("button");
  const send = async (event) => {
    event.preventDefault();
    if (form.hasAttribute("data-sent") || button.disabled) return;
    const answers = Object.fromEntries(new FormData(form));
    button.disabled = true;
    try {
      await onSend?.(answers);
    } finally {
      button.disabled = false;
    }
    done.textContent = thanks(answers);
    form.setAttribute("data-sent", "");
    for (const field of form.elements) field.tabIndex = -1;
  };
  form.addEventListener("submit", send);
  return () => form.removeEventListener("submit", send);
}
