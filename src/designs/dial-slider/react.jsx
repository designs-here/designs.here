import { useEffect, useRef } from "react";
import { dialSlider } from "./dial-slider.js";
import "./dial-slider.css";

const sets = [["light", "Light"], ["warmth", "Warmth"], ["colour", "Colour"]];

/** `start` gives each setting its first value, from -50 to 50. `onChange` gets (setting, value). */
export function DialSlider({ src, alt, start = { light: 0, warmth: 0, colour: 0 }, onChange }) {
  const root = useRef(null);
  const latest = useRef(onChange);
  latest.current = onChange;
  useEffect(() => dialSlider(root.current, { onChange: (setting, value) => latest.current?.(setting, value) }), []);
  return (
    <div ref={root} className="dh-dial" style={{ "--warmth": 0 }}>
      <div className="dh-dial-photo"><img src={src} alt={alt} /></div>
      <output className="dh-dial-value" />
      <canvas className="dh-dial-ruler" role="slider" tabIndex={0} aria-label="Light" aria-valuemin={-50} aria-valuemax={50} aria-valuenow={start.light} />
      <div className="dh-dial-tabs" role="group" aria-label="Adjust">
        {sets.map(([setting, name], n) => (
          <button key={setting} type="button" aria-pressed={n === 0} data-set={setting} data-value={start[setting]}>{name}</button>
        ))}
      </div>
    </div>
  );
}
