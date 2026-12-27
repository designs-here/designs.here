import "./button.css";

export function Button({ quiet = false, children, ...props }) {
  return (
    <button className={quiet ? "dh-button dh-button--quiet" : "dh-button"} type="button" {...props}>
      {children}
    </button>
  );
}
