// The key is a solid thing: a flat shape with a thickness, walked up to one ray at a time. cut[] is how deep
// each notch is, twelve along the top and then twelve along the bottom.
const KEY = `#version 300 es
precision highp float;
uniform vec2 size;
uniform vec2 lean;     // How it is tipped, up and down, then side to side.
uniform float along, roll, cut[24];
out vec4 ink;

float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
}
float solid(float d, float z, float thick, float r) {
  vec2 q = vec2(d, abs(z) - thick) + r;
  return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r;
}
const float FIRST = -.36, STEP = .186;
float notches(float x, int from) {
  float edge = .31;
  int near = clamp(int(floor((x - FIRST) / STEP + .5)), 0, 11);
  for (int i = max(near - 1, 0); i <= min(near + 1, 11); i++) edge = min(edge, .31 - cut[from + i] + max(0., abs(x - FIRST - float(i) * STEP) - .034) * 1.15);
  return edge;
}
float key(vec3 p) {
  // The part you hold, with a hole for the ring.
  vec2 b = p.xy - vec2(-1.46, 0.);
  float bow = max(box(b, vec2(.68, .74), .46), -(length(b - vec2(-.36, 0.)) - .17));
  // Pressed in a little, so that a thumb finds it.
  float dent = .022 * smoothstep(.01, -.02, box(b - vec2(.16, 0.), vec2(.27, .46), .2));
  float d = solid(bow, p.z, .115 - dent, .03);
  d = min(d, solid(box(p.xy - vec2(-.70, 0.), vec2(.12, .40), .05), p.z, .115, .03));
  // The blade, cut from both edges and with a groove along each face.
  float blade = max(p.y - notches(p.x, 0), -p.y - notches(p.x, 12)) * .74;
  blade = max(blade, max(abs(p.x - .62) - 1.26, (abs(p.y) + p.x - 1.98) * .707));
  float groove = p.z > 0. ? min(abs(p.y + .09) - .045, abs(p.y + .20) - .018) : abs(p.y - .02) - .05;
  float thick = .085 - .034 * smoothstep(.012, -.012, groove) * smoothstep(1.7, 1.6, p.x);
  return min(d, solid(blade, p.z, thick, .014) * .92);
}
float ring(vec3 p) {
  p -= vec3(-2.20, -.05, 0.);
  p.xz = mat2(.62, .785, -.785, .62) * p.xz;
  return length(vec2(length(p.xy) - .47, p.z)) - .036;
}
mat3 pose;
vec3 inside(vec3 p) { return pose * p - vec3(along, 0, 0); }
float all_(vec3 p) { vec3 q = inside(p); return min(key(q), ring(q)); }
vec3 facing(vec3 p) {
  vec2 e = vec2(.0016, -.0016);
  return normalize(e.xyy * all_(p + e.xyy) + e.yyx * all_(p + e.yyx) + e.yxy * all_(p + e.yxy) + e.xxx * all_(p + e.xxx));
}
float grain(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(grain(i), grain(i + vec2(1, 0)), f.x), mix(grain(i + vec2(0, 1)), grain(i + 1.), f.x), f.y);
}
// The room it reflects: a white studio, a long light overhead, a dark floor line and two black flags.
vec3 studio(vec3 d) {
  float up = d.y;
  vec3 c = mix(vec3(.30, .31, .34), vec3(.80, .81, .83), smoothstep(-.7, .5, up));
  c *= mix(1., .16, smoothstep(.20, .04, abs(up + .20)));
  c += vec3(1.0, .98, .95) * smoothstep(.20, .40, up) * smoothstep(1.02, .62, up) * (.35 + .65 * smoothstep(-.9, .4, d.x));
  c *= mix(1., .20, smoothstep(.16, .05, abs(d.x - .62 + up * .3)) * smoothstep(-.2, .3, up + .3));
  c += vec3(.55, .66, .9) * smoothstep(.10, .02, abs(d.x + .74 + up * .2)) * .7;
  return c;
}
vec4 look(vec2 at) {
  vec2 u = (at - size * .5) / size.x * 5.0 - vec2(.30, -.08);
  vec3 from = vec3(u * .62 + vec2(0, .06), 5.), way = normalize(vec3(u, 0.) - from);
  float t = 3.2;
  bool hit = false;
  for (int i = 0; i < 60; i++) {
    float d = all_(from + way * t);
    if (d < .0012) { hit = true; break; }
    t += d;
    if (t > 6.6) break;
  }
  // Its shadow on the card: how near the light passes to it on the way down. The light is up and to the left.
  vec3 ground = from + way * ((-.5 - from.z) / way.z);
  float d = all_(ground + vec3(-.13, .24, .5));
  float dark = pow(smoothstep(.40, -.10, d), 1.7) * .30;
  if (!hit) return vec4(0, 0, 0, dark);
  vec3 p = from + way * t, q = inside(p), n = facing(p), m = pose * n;
  bool wire = ring(q) < key(q);
  // Brushed along its length, on the faces only.
  float face = smoothstep(.9, .99, abs(m.z)) * (wire ? 0. : 1.);
  float brush = noise(vec2(q.x * 5., q.y * 170.)) - .5 + (noise(vec2(q.x * 1.5, q.y * 60.)) - .5) * .6;
  n = normalize(n + transpose(pose) * vec3(0, brush * .055 * face, 0));
  vec3 r = reflect(way, n);
  vec3 c = mix(studio(r), (studio(normalize(r + vec3(0, .10, 0))) + studio(normalize(r - vec3(0, .10, 0))) + studio(normalize(r + vec3(.12, 0, 0)))) / 3., .4 + .6 * face);
  c *= vec3(.90, .905, .92);
  // Corners it can't see much from are darker: the hole, the grooves, the feet of the notches.
  float shut = clamp(all_(p + n * .07) / .07, 0., 1.);
  c *= mix(.35, 1., shut);
  // Never quite white, so that it stands out from a white card.
  c = .87 * (1. - exp(-pow(c, vec3(1.25)) * 1.25));
  c *= 1. + brush * .22 * face;
  return vec4(c, 1.);
}
void main() {
  // The page's up and down, then across, then the turn of the key on its own length.
  float a = lean.x, b = lean.y, g = roll;
  mat3 x = mat3(1, 0, 0, 0, cos(a), -sin(a), 0, sin(a), cos(a)), y = mat3(cos(b), 0, sin(b), 0, 1, 0, -sin(b), 0, cos(b)), z = mat3(1, 0, 0, 0, cos(g), -sin(g), 0, sin(g), cos(g));
  pose = z * y * x;
  vec4 c = vec4(0);
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i == 0 || i == 3 ? .125 : -.375, 0) + vec2(i < 2 ? 0. : .25, i == 0 ? -.375 : i == 1 ? .125 : i == 2 ? -.125 : .375);
    vec4 l = look(gl_FragCoord.xy + o);
    c += vec4(l.rgb * l.a, l.a);
  }
  ink = c / 4.;
}`;

// Runs of keys and letters people reach for, and the words that turn up in most lists of leaked passwords.
const RUNS = ["abcdefghijklmnopqrstuvwxyz", "qwertyuiop", "asdfghjkl", "zxcvbnm", "01234567890"];
const WORDS = ["password", "passw0rd", "letmein", "welcome", "iloveyou", "admin", "login", "monkey", "dragon", "football", "baseball", "sunshine", "princess", "master", "shadow", "secret", "liverpool", "arsenal", "chelsea"];

/** What a password still needs, in words. Nothing when it needs nothing. */
export function needs(password) {
  const low = password.toLowerCase();
  const count = [...password].length;
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z\d\s]/].filter((kind) => kind.test(password)).length;
  const words = password.split(/[\s\-_.]+/).filter((word) => word.length > 2).length;
  // Take out the obvious parts, and see whether enough is left.
  let rest = low;
  WORDS.forEach((word) => (rest = rest.split(word).join(" ")));
  for (let from = 0; from + 3 <= low.length; from++) {
    const part = low.slice(from, from + 3);
    const back = [...part].reverse().join("");
    if (new Set(part).size === 1 || RUNS.some((run) => run.includes(part) || run.includes(back))) rest = rest.replace(part, " ");
  }
  if (!count) return "Every character cuts a notch.";
  if (count >= 4 && (rest.replace(/\s/g, "").length < Math.min(7, count - 2) || new Set(low).size < Math.min(5, count - 1))) return "That’s one of the first keys anyone would try.";
  if (count < 12) return `${12 - count} more to go.`;
  if (kinds < 3 && words < 3) return "Add a capital, a symbol or another word.";
  return "";
}

export function keyCutter(root) {
  const canvas = root.querySelector("canvas");
  const field = root.querySelector("input");
  const eye = root.querySelector(".dh-cutter-eye");
  const save = root.querySelector(".dh-cutter-save");
  const note = root.querySelector("p");
  const label = save.textContent;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl2", { antialias: false });

  // Which character makes which notch is drawn by lot each time, so the key gives nothing away.
  const lot = new Map();
  const depth = (character) => {
    if (!lot.has(character)) lot.set(character, 0.06 + Math.floor(Math.random() * 5) * 0.052);
    return lot.get(character);
  };
  const cuts = Array.from({ length: 24 }, () => ({ at: 0, to: 0, speed: 0 }));
  const REST = [-0.4, 0.3];
  const now_ = { lean: [...REST], along: 0, roll: 0 };
  let lean = REST;
  let jolt = 0;
  let turning = null; // When it was last put in the lock.
  let frame = 0;
  let last = 0;
  let timer = 0;
  let set = {};

  if (gl) {
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, "#version 300 es\nin vec2 at; void main() { gl_Position = vec4(at, 0., 1.); }"], [gl.FRAGMENT_SHADER, KEY]].forEach(([type, source]) => {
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
    set = Object.fromEntries(["size", "lean", "along", "roll", "cut"].map((name) => [name, gl.getUniformLocation(program, name)]));
  }

  const smooth = (value) => {
    const way = Math.min(1, Math.max(0, value));
    return way * way * (3 - 2 * way);
  };
  const draw = (now) => {
    frame = 0;
    const step = Math.min(40, now - last || 16) / 1000;
    last = now;
    let moving = false;
    cuts.forEach((cut) => {
      if (calm) return (cut.at = cut.to);
      for (let left = step; left > 0; left -= 0.004) {
        cut.speed += ((cut.to - cut.at) * 900 - cut.speed * 42) * Math.min(0.004, left);
        cut.at += cut.speed * Math.min(0.004, left);
      }
      if (Math.abs(cut.to - cut.at) > 0.0004 || Math.abs(cut.speed) > 0.004) moving = true;
      else Object.assign(cut, { at: cut.to, speed: 0 });
    });
    jolt *= Math.exp(-step * 16);
    lean.forEach((to, index) => {
      now_.lean[index] = calm ? to : now_.lean[index] + (to - now_.lean[index]) * (1 - Math.exp(-step * 9));
      if (Math.abs(to - now_.lean[index]) > 0.0008) moving = true;
      else now_.lean[index] = to;
    });
    if (jolt > 0.002) moving = true;
    else jolt = 0;
    // Into the edge of the card, a quarter turn, and back out.
    if (turning !== null) {
      const at = (now - turning) / 1000;
      now_.along = (smooth(at / 0.42) - smooth((at - 1.35) / 0.5)) * 2.5;
      now_.roll = (smooth((at - 0.46) / 0.3) - smooth((at - 1.02) / 0.3)) * 1.5;
      if (at > 1.9) turning = null;
      moving = true;
    }
    gl.uniform2f(set.size, canvas.width, canvas.height);
    gl.uniform2f(set.lean, now_.lean[0] - jolt * 0.16, now_.lean[1]);
    gl.uniform1f(set.along, now_.along);
    gl.uniform1f(set.roll, now_.roll);
    gl.uniform1fv(set.cut, cuts.map((cut) => Math.max(0, cut.at)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (moving && !calm) start();
  };
  // Nothing is drawn unless something has moved.
  const start = () => {
    if (!frame && gl) {
      last = 0;
      frame = requestAnimationFrame(draw);
    }
  };

  const say = () => {
    const letters = [...field.value];
    cuts.forEach((cut, index) => {
      // The second edge gets shallower notches, so that it never cuts right through.
      const to = letters[index] === undefined ? 0 : depth(letters[index]) * (index < 12 ? 1 : 0.55);
      if (to > cut.to) jolt = 1;
      cut.to = to;
    });
    const left = needs(field.value);
    note.textContent = left || "That’s a good key.";
    save.disabled = Boolean(left);
    start();
  };
  const show = () => {
    const shown = field.type === "password";
    field.type = shown ? "text" : "password";
    eye.setAttribute("aria-pressed", String(shown));
    eye.setAttribute("aria-label", shown ? "Hide the password" : "Show the password");
  };
  // Send it from here. The button says so either way.
  const send = (event) => {
    event.preventDefault();
    if (save.disabled) return;
    clearTimeout(timer);
    save.textContent = "Saved";
    timer = setTimeout(() => (save.textContent = label), 2600);
    if (calm) return;
    turning ??= performance.now();
    start();
  };
  const tip = (event) => {
    if (calm || event.pointerType === "touch") return;
    const box = root.getBoundingClientRect();
    lean = [REST[0] + ((event.clientY - box.top) / box.height - 0.4) * 0.36, REST[1] + ((event.clientX - box.left) / box.width - 0.5) * 0.7];
    start();
  };
  const rest = () => {
    lean = REST;
    start();
  };
  const sized = new ResizeObserver(() => {
    const sharp = Math.min(devicePixelRatio, 2);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * sharp));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * sharp));
    gl?.viewport(0, 0, canvas.width, canvas.height);
    start();
  });
  say();
  cuts.forEach((cut) => (cut.at = cut.to));
  jolt = 0;
  sized.observe(canvas);
  const heard = [[field, "input", say], [eye, "click", show], [root, "submit", send], [root, "pointermove", tip], [root, "pointerleave", rest]];
  heard.forEach(([on, name, run]) => on.addEventListener(name, run));
  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    save.textContent = label;
    sized.disconnect();
    heard.forEach(([on, name, run]) => on.removeEventListener(name, run));
  };
}
