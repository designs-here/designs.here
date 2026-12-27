import "./slider.css";

export function Slider({ label, value, onChange, min = 0, max = 100, ...props }) {
  const words = <><span>{label}</span><output>{value}</output></>;
  return (
    <label className="dh-slider" style={{ "--at": (value - min) / (max - min) }}>
      <span className="dh-slider-words">{words}</span>
      <span className="dh-slider-words dh-slider-level" aria-hidden="true">{words}</span>
      <input type="range" min={min} max={max} value={value} aria-label={label} onChange={(event) => onChange(Number(event.target.value))} {...props} />
    </label>
  );
}
