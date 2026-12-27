// One sky for the whole day. "day" goes from 0 at night to 1 at noon; "warm" is how red the horizon is.
// The light is brightest where the sun is, and thins out along the horizon to either side of it.
const SKY = `precision highp float;
uniform vec2 size;
uniform float time, sun, day, warm, dusk;

float grain(vec2 p) {
  p = fract(p * vec2(443.897, 441.423));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x);
}
vec3 layer(vec3 under, vec3 colour, float from, float to, float up) {
  return mix(colour, under, smoothstep(from, max(to, from + .0001), up));
}
void main() {
  vec2 p = gl_FragCoord.xy / size;
  float line = 1.2 / size.y, base = .18;
  float up = max(p.y - base, 0.), aspect = size.x / size.y;
  float across = (p.x - sun) * mix(1.5, 1.1, day) * clamp(aspect / 1.55, .55, 1.15), s = across * across;
  float thick = exp(-s * 2.6), lit = smoothstep(.0, .16, day), open = smoothstep(.1, .7, day);
  float red = warm * mix(.16, 1., smoothstep(0., .06, day));

  // Night, with a few stars in it.
  vec3 c = mix(vec3(.012, .01, .035), vec3(.045, .03, .13), exp(-up * 3.));
  vec2 cell = floor(gl_FragCoord.xy / 3.), at = fract(gl_FragCoord.xy / 3.) - .5;
  float star = step(.9985, grain(cell * .173)) * smoothstep(.5, .1, length(at));
  c += star * (.5 + .5 * sin(time * 1.3 + cell.x)) * smoothstep(.12, 0., day) * smoothstep(.1, .5, up) * .8;

  // Then the day over it: deep blue high up, always dark enough for white words.
  vec3 high = mix(mix(vec3(.10, .05, .24), vec3(.17, .05, .22), dusk), vec3(.06, .22, .62), open);
  vec3 middle = mix(mix(vec3(.18, .14, .60), vec3(.34, .10, .44), dusk), vec3(.10, .34, .78), open);
  vec3 low = mix(mix(vec3(.24, .43, .90), vec3(.62, .24, .56), dusk), vec3(.40, .68, .95), open);
  float reach = lit * (.34 + .3 * open);
  c = mix(c, high, lit * smoothstep(1.5, .1, up / (.2 + reach)));
  c = layer(c, middle, reach * .45 * (.45 + .55 * thick), reach * 1.35 * (.6 + .4 * thick), up);
  c = layer(c, low, reach * .22 * thick, reach * .84 * (.35 + .65 * max(thick, open * .8)), up);
  float glow = mix(thick, max(thick, .5), open * .7) * lit;
  c = layer(c, mix(vec3(.66, .84, .96), vec3(.98, .70, .62), dusk * (1. - open)), .10 * glow, .27 * glow, up);
  c = layer(c, vec3(1., .985, .94), .055 * glow, .155 * glow, up);
  c = layer(c, vec3(1., .84, .27), .024 * thick * red, .072 * thick * red, up);
  c = layer(c, vec3(1., .46, .2), .010 * thick * red, .040 * (.1 + .9 * thick) * red, up);
  c = layer(c, vec3(.86, .18, .46), 0., .016 * (.35 + .65 * thick) * red, up);

  // The ground, with a little of the sky's light lying on it.
  float down = base - p.y;
  vec3 ground = mix(vec3(.02, .012, .032), vec3(.03, .045, .09), open);
  vec3 spill = mix(mix(vec3(.5, .13, .34), vec3(.2, .3, .5), open), vec3(.04, .03, .1), 1. - lit);
  ground = ground * smoothstep(.22, .0, down) + spill * exp(-down * 46.) * (.12 + .5 * thick);
  c = mix(ground, c, smoothstep(-line, line, p.y - base));
  c += (grain(gl_FragCoord.xy * .37 + floor(time * 12.) * 7.1) - .5) * (.022 + .04 * dot(c, vec3(.3, .5, .2)));
  gl_FragColor = vec4(c, 1.);
}`;

const TIMES = [[0, "Night"], [320, "First light"], [365, "Sunrise"], [450, "Morning"], [690, "Midday"], [790, "Afternoon"], [1030, "Golden hour"], [1115, "Sunset"], [1170, "Dusk"], [1230, "Night"]];
const between = (from, to, x) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

export function daylightHero(root) {
  const canvas = root.querySelector("canvas");
  const slider = root.querySelector("input");
  const [clock, name] = root.querySelectorAll("output > *");
  const low = Number(slider.min);
  const high = Number(slider.max);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const gl = canvas.getContext("webgl", { antialias: false });
  let set = {};
  if (gl) {
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, "attribute vec2 at; void main() { gl_Position = vec4(at, 0., 1.); }"], [gl.FRAGMENT_SHADER, SKY]].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.bindAttribLocation(program, 0, "at");
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    set = Object.fromEntries(["size", "time", "sun", "day", "warm", "dusk"].map((key) => [key, gl.getUniformLocation(program, key)]));
  }

  let minutes = Number(slider.value);
  let shown = calm ? minutes : low;
  let frame = 0;
  let last = 0;
  let seen = false;
  let touched = false;

  const say = () => {
    const label = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
    const part = TIMES.filter(([from]) => minutes >= from).at(-1)[1];
    clock.textContent = label;
    name.textContent = part;
    slider.setAttribute("aria-valuetext", `${label}, ${part.toLowerCase()}`);
    root.style.setProperty("--at", (minutes - low) / (high - low));
  };
  const draw = (now) => {
    frame = 0;
    const step = Math.min(50, now - last || 16);
    last = now;
    // The first sunrise takes its time. After that the sky keeps up with the hand.
    shown += (minutes - shown) * (calm ? 1 : 1 - Math.exp(-step / (touched ? 130 : 900)));
    if (gl) {
      const morning = between(290, 640, shown);
      const evening = between(1210, 830, shown);
      const box = canvas.getBoundingClientRect();
      const knob = 22 * (box.width / canvas.offsetWidth || 1);
      const left = 0.08 + knob / box.width;
      gl.uniform2f(set.size, canvas.width, canvas.height);
      gl.uniform1f(set.time, calm ? 0 : now / 1000);
      gl.uniform1f(set.sun, left + (1 - 2 * left) * ((shown - low) / (high - low)));
      gl.uniform1f(set.day, Math.min(morning, evening));
      gl.uniform1f(set.warm, Math.max(1 - between(400, 610, shown), between(900, 1090, shown)));
      gl.uniform1f(set.dusk, between(760, 1080, shown));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (seen && !calm) start();
  };
  const start = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const move = () => {
    touched = true;
    minutes = Number(slider.value);
    say();
    start();
  };

  const sized = new ResizeObserver(() => {
    const sharp = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * sharp));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * sharp));
    gl?.viewport(0, 0, canvas.width, canvas.height);
    start();
  });
  const watched = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    last = 0;
    if (seen) start();
  });
  say();
  sized.observe(canvas);
  watched.observe(canvas);
  slider.addEventListener("input", move);
  return () => {
    cancelAnimationFrame(frame);
    sized.disconnect();
    watched.disconnect();
    slider.removeEventListener("input", move);
  };
}
