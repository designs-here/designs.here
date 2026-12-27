import "./dither-button.css";

export function DitherButton({ children, ...props }) {
  return (
    <button className="dh-dither-button" type="button" {...props}>
      <span>{children}</span>
    </button>
  );
}
