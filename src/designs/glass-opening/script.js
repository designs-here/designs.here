const VERTEX = "attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }";
const FRAGMENT = `
precision highp float;
uniform sampler2D page;
uniform vec2 size;
uniform vec3 ground;
uniform float sharp, tile, appear, settle;

float rnd(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// Added up as ink, not as light: on a white page that keeps a smear of colour or type strong.
vec3 look(vec2 p) { return -log(max(texture2D(page, clamp(p / size, .002, .998)).rgb, .04)); }

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * sharp - gl_FragCoord.y) / sharp, mid = size * .5;
  vec2 cell = floor((p - mid) / tile), heart = mid + (cell + .5) * tile, q = (p - heart) / tile;
  float far = length((p - mid) / size) * 1.414, cellFar = length((heart - mid) / size) * 1.414;

  // Two fronts leave the middle: the first lets the picture in, the second straightens each block as it passes.
  float cover = smoothstep(-.62, .04, far + (rnd(cell + 31.) - .5) * .12 - mix(-.02, 1.72, appear));
  cover = pow(cover, 2.6);
  float bend = smoothstep(-.5, .22, mix(cellFar, far, .45) + (rnd(cell) - .5) * .34 - mix(-.25, 1.72, settle));
  if (bend < .001 && cover < .001) { gl_FragColor = vec4(0.); return; }

  // Most blocks nearly agree with their neighbours. A few are thick: they shove and magnify, and show a rounded edge.
  float thick = smoothstep(.62, .95, rnd(cell + 17.));
  vec2 corner = abs(q) - .4;
  float rim = length(max(corner, 0.)) + min(max(corner.x, corner.y), 0.) - .1;
  float lip = smoothstep(-.14, 0., rim);
  vec2 shove = (vec2(rnd(cell + 7.), rnd(cell + 13.)) - .5) * tile * (.3 + 1.1 * thick);
  vec2 from = p + bend * (shove - q * tile * (.1 + .4 * thick + lip * lip * (.12 + .9 * thick)));

  // Light drags outwards and splits: red, green and blue each land a little further along.
  vec2 away = normalize(mix(p, heart, .35) - mid + .001);
  float drag = bend * tile * (.55 + 1.5 * rnd(cell + 3.)) * (.35 + far), grain = rnd(p + bend);
  vec3 sum = vec3(0.), weight = vec3(0.);
  for (int i = 0; i < 20; i++) {
    float s = (float(i) + grain) / 20.;
    vec3 hue = clamp(1.7 - abs(s * 4. - vec3(1., 2., 3.)) * 1.1, 0., 1.);
    sum += hue * look(from + away * (s - .5) * drag);
    weight += hue;
  }
  vec3 colour = exp(-1.12 * sum / weight);
  // Large plain areas give the glass little to bend, so each block has a body of its own: a cool tint that
  // differs from block to block, deeper at the bottom right, with a lit edge and a shaded one on the thick ones.
  float slope = q.x + q.y;
  float film = .02 + .07 * rnd(cell + 23.) + .06 * thick;
  colour *= 1. - bend * film * vec3(1.3, .8, .25) * (1. + .9 * slope);
  float line = smoothstep(.022, .0, abs(rim + .025)) * bend * (.35 + .65 * thick);
  colour += line * .5 * max(-slope, 0.);
  colour *= 1. - line * vec3(.42, .34, .2) * max(slope, 0.);
  colour = mix(clamp(colour, 0., 1.), ground, cover);

  float solid = max(smoothstep(0., .06, bend), cover);
  gl_FragColor = vec4(colour * solid, solid);
}`;

export function glassOpening(root, { length = 1900 } = {}) {
  const image = root.querySelector("img");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const span = (time, from, to) => Math.min(1, Math.max(0, (time - from) / (to - from)));
  let view = null;
  let frame = 0;
  let turn = 0;

  function clear() {
    cancelAnimationFrame(frame);
    view?.getContext("webgl")?.getExtension("WEBGL_lose_context")?.loseContext();
    view?.remove();
    view = null;
    root.removeAttribute("data-waiting");
  }

  async function play() {
    clear();
    const mine = ++turn;
    if (calm.matches) return void image.animate([{ opacity: 0 }, { opacity: 1 }], 250);
    root.setAttribute("data-waiting", "");
    await image.decode().catch(() => {});
    if (mine !== turn) return;

    const wide = root.clientWidth;
    const tall = root.clientHeight;
    const sharp = Math.min(devicePixelRatio, 1.5);
    view = document.createElement("canvas");
    view.setAttribute("aria-hidden", "true");
    view.width = Math.round(wide * sharp);
    view.height = Math.round(tall * sharp);
    const gl = view.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return clear();

    // The picture as it is cropped on the page.
    const shot = document.createElement("canvas");
    shot.width = view.width;
    shot.height = view.height;
    const fit = Math.max(shot.width / image.naturalWidth, shot.height / image.naturalHeight);
    const size = [image.naturalWidth * fit, image.naturalHeight * fit];
    shot.getContext("2d").drawImage(image, (shot.width - size[0]) / 2, (shot.height - size[1]) / 2, ...size);

    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "a");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return clear();
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, shot);
    for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
    const at = (name) => gl.getUniformLocation(program, name);
    const ground = getComputedStyle(root).backgroundColor.match(/[\d.]+/g).slice(0, 3).map((part) => part / 255);
    gl.viewport(0, 0, view.width, view.height);
    gl.uniform2f(at("size"), wide, tall);
    gl.uniform3f(at("ground"), ...ground);
    gl.uniform1f(at("sharp"), sharp);
    gl.uniform1f(at("tile"), Math.max(40, Math.min(Math.max(wide, tall) / 9, 130)));
    const appear = at("appear");
    const settle = at("settle");
    root.append(view);

    let start;
    const draw = (now) => {
      start ??= now;
      const time = (now - start) / length;
      gl.uniform1f(appear, span(time, 0, 0.72));
      gl.uniform1f(settle, span(time, 0.16, 1));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      root.removeAttribute("data-waiting"); // The glass covers the picture from its first frame.
      if (time < 1) frame = requestAnimationFrame(draw);
      else clear();
    };
    frame = requestAnimationFrame(draw);
  }

  root.addEventListener("play", play);
  play();
  return () => {
    turn++;
    clear();
    root.removeEventListener("play", play);
  };
}
