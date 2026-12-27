export function amountField(root, { most = 999999, onChange } = {}) {
  const input = root.querySelector("input");
  const write = () => {
    const digits = input.value.replace(/\D/g, "");
    const bad = /[^\d,\s]/.test(input.value) || Number(digits) > most;
    const value = Math.min(Number(digits), most);
    const back = input.value.length - (input.selectionStart ?? input.value.length);
    input.value = digits ? value.toLocaleString("en-GB") : "";
    const at = Math.max(0, input.value.length - back);
    if (document.activeElement === input) input.setSelectionRange(at, at);
    // A comma is about half as wide as a digit.
    const commas = (input.value.match(/,/g) ?? []).length;
    input.style.setProperty("--letters", Math.max(1, input.value.length - commas * 0.55));
    if (bad) {
      root.removeAttribute("data-no");
      void root.offsetWidth;
      root.setAttribute("data-no", "");
    }
    return value;
  };
  const type = () => onChange?.(write());
  const quiet = () => write();
  const listen = onChange ? type : quiet;
  input.placeholder = "0";
  input.addEventListener("input", listen);
  write();
  return () => input.removeEventListener("input", listen);
}
