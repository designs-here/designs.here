import "./theme-switch.css";

export function ThemeSwitch({ dark, onChange }) {
  return (
    <button className="dh-theme" type="button" role="switch" aria-checked={dark} aria-label="Dark theme" onClick={() => onChange(!dark)}>
      <span className="dh-theme-rays">{Array.from({ length: 8 }, (_, n) => <i key={n} />)}</span>
      <span className="dh-theme-disc" />
    </button>
  );
}
