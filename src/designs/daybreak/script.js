// Each horizon is a pile of colours, night at the top and rose at the very bottom. In the middle the warm
// ones are thick; towards the sides they thin out until blue meets the ground.
const LIGHT = `precision highp float;
uniform vec2 size;
uniform float time, rise, side;

float grain(vec2 p) {
  p = fract(p * vec2(443.897, 441.423));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x);
}
vec3 layer(vec3 under, vec3 colour, float from, float to, float up) {
  return mix(colour, under, smoothstep(from, max(to, from + .0001), up));
}
// up: how far above the horizon, as a share of how far the light reaches. across: from the brightest point.
vec3 sky(float up, float across, float day) {
  float s = min(across * across, 1.4), thick = exp(-s * 2.3) * smoothstep(1.4, .5, s), warm = smoothstep(.1, .8, day);
  float white = pow(thick, .8) * smoothstep(.2, .75, day), edge = min(s, 1.);
  vec3 c = vec3(.012, .008, .026);
  c = layer(c, vec3(.13, .05, .25), .5, 1.2, up);
  c = layer(c, vec3(.17, .12, .56), .34 * (1. - .7 * edge), .8 * (1. - .3 * edge), up);
  c = layer(c, vec3(.20, .38, .86), .2 * (1. - edge), .52 * (1. - .62 * edge), up);
  c = layer(c, vec3(.62, .82, .95), .13 * white, .34 * white, up);
  c = layer(c, vec3(1., .985, .93), .085 * white, .2 * white, up);
  c = layer(c, vec3(1., .85, .24), .04 * thick * warm, .098 * thick * warm, up);
  c = layer(c, vec3(1., .47, .19), .018 * thick, .058 * (.12 + .88 * thick), up);
  c = layer(c, vec3(.85, .17, .46), 0., .024 * (1. - .5 * edge), up);
  return c * (1. - .45 * edge * smoothstep(.4, 0., up));
}
void main() {
  vec2 p = gl_FragCoord.xy / size;
  float near = .062, far = .535, day = rise;
  float line = 1.2 / size.y;
  float x = (p.x - .5 - side * .3) * 2.;

  // The near sky, up to the far ground.
  vec3 c = sky(max(p.y - near, 0.) / (.2 + .34 * day), x * .97, day);
  vec3 ground = mix(vec3(.03, .012, .05), vec3(.012, .008, .02), smoothstep(0., .06, near - p.y));
  ground += vec3(.22, .05, .2) * exp(-(near - p.y) * 90.) * (1. - .7 * x * x) * day;
  c = mix(ground, c, smoothstep(-line, line, p.y - near));

  // The far one: smaller, a little behind the other, and set over a band of brown.
  float late = smoothstep(.12, 1., day), across = (p.x - .5 - side * .2) * 2.;
  float below = far - p.y;
  c += vec3(.115, .058, .05) * smoothstep(.055, .035, below) * (1. - .35 * across * across) * (.35 + .65 * late);
  vec3 high = sky(max(-below, 0.) / (.13 + .2 * late), across * 1.24, late * .86);
  c = mix(c, high, smoothstep(-line, line, -below));

  // Paper, not glass: a fine grain, a little stronger in the light.
  float g = grain(gl_FragCoord.xy * .37 + floor(time * 12.) * 7.1) - .5;
  c += g * (.028 + .05 * dot(c, vec3(.3, .5, .2)));
  gl_FragColor = vec4(c, 1.);
}`;

export function daybreak(root) {
  const canvas = root.querySelector("canvas");
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return () => {};
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, "attribute vec2 at; void main() { gl_Position = vec4(at, 0., 1.); }"], [gl.FRAGMENT_SHADER, LIGHT]].forEach(([type, source]) => {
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
  const set = Object.fromEntries(["size", "time", "rise", "side"].map((name) => [name, gl.getUniformLocation(program, name)]));

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const REST = 0.78;
  let rise = calm ? REST : 0;
  let side = 0;
  let pointer = null;
  let frame = 0;
  let last = 0;
  let begun = 0;
  let seen = false;

  const draw = (now) => {
    frame = 0;
    const step = Math.min(50, now - last || 16);
    last = now;
    begun = begun || now;
    if (!calm) {
      // Left alone it breathes. Coming up takes a while; following the pointer doesn't.
      const goal = pointer ? 0.35 + 0.85 * pointer.up : REST + Math.sin((now - begun) / 3800) * 0.07;
      const ease = 1 - Math.exp(-step / (now - begun < 3200 ? 760 : 420));
      rise += (goal - rise) * ease;
      side += ((pointer ? pointer.side : Math.sin((now - begun) / 6100) * 0.14) - side) * ease;
    }
    gl.uniform2f(set.size, canvas.width, canvas.height);
    gl.uniform1f(set.time, calm ? 0 : now / 1000);
    gl.uniform1f(set.rise, rise);
    gl.uniform1f(set.side, side);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (seen && !calm) start();
  };
  const start = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const sized = new ResizeObserver(() => {
    const sharp = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * sharp));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * sharp));
    gl.viewport(0, 0, canvas.width, canvas.height);
    start();
  });
  const watched = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    last = 0;
    if (seen) start();
  });
  const move = (event) => {
    const box = root.getBoundingClientRect();
    pointer = { side: ((event.clientX - box.left) / box.width) * 2 - 1, up: 1 - (event.clientY - box.top) / box.height };
  };
  const leave = () => (pointer = null);
  sized.observe(canvas);
  watched.observe(canvas);
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", leave);
  return () => {
    cancelAnimationFrame(frame);
    sized.disconnect();
    watched.disconnect();
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", leave);
  };
}
