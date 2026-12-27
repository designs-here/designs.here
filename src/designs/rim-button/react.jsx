import "./rim-button.css";

export function RimButton({ children, ...props }) {
  return (
    <button className="dh-rim-button" type="button" {...props}>
      {children}
    </button>
  );
}
