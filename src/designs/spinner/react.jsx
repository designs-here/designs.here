import "./spinner.css";

const some = (many) => Array.from({ length: many }, (_, n) => <i key={n} />);

export const Spinner = ({ label = "Loading" }) => <span className="dh-spinner" role="status" aria-label={label} />;
export const Spokes = ({ label = "Loading" }) => <span className="dh-spokes" role="status" aria-label={label}>{some(8)}</span>;
export const Cells = ({ label = "Loading" }) => <span className="dh-cells" role="status" aria-label={label}>{some(9)}</span>;
