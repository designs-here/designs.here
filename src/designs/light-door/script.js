// The room: a door of light in a dark wall, and what comes through it lying along the floor.
// open is how far the door is open, 0 to 1. light and pale are the chosen job's two colours.
const ROOM = `precision highp float;
uniform vec2 size, room;
uniform float time, open, flash;
uniform vec3 light, pale, pane;

float grain(vec2 p) {
  p = fract(p * vec2(443.897, 441.423));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x);
}
void main() {
  // In CSS pixels, from the foot of the door in the middle; up is positive.
  vec2 p = gl_FragCoord.xy / size * room;
  float foot = room.y * .3;
  p -= vec2(room.x * .5, foot);
  float wide = max(2., min(room.x * .33, 176.) * open), tall = room.y * .62;
  float power = .25 + .75 * open;
  vec3 night = vec3(.027, .023, .051), deep = light * light * .55;
  vec3 c = night;

  // The panel is frosted glass: what is behind it is drawn soft here, which every browser can do.
  // pane is half its width, half its height, and how high its middle is.
  vec2 corner = abs(p - vec2(0., pane.z)) - pane.xy + 28.;
  float frost = step(length(max(corner, 0.)) + min(max(corner.x, corner.y), 0.), 28.);
  float blur = mix(.9, 46., frost);

  float side = abs(p.x) - wide;
  if (p.y > 0.) {
    // Light leaking round the door on to the wall.
    float reach = exp(-max(side, 0.) / (46. + 90. * open)) * smoothstep(tall * 1.25, 0., p.y);
    c += deep * reach * .55 * power;
    // Through the door: white at the foot, then the pale colour, then the full one, then dark.
    float up = p.y / tall, edge = smoothstep(-blur, blur, p.x + wide) - smoothstep(-blur, blur, p.x - wide);
    vec3 beam = mix(vec3(1.), pale, smoothstep(.015, .16, up));
    beam = mix(beam, light, smoothstep(.10, .42, up));
    beam = mix(beam, deep, smoothstep(.36, .74, up));
    beam = mix(beam, c, smoothstep(.6, .92, up));
    // Faint shafts in it, drifting.
    float shaft = sin(p.x * .045 + time * .35) * sin(p.x * .021 - time * .22);
    beam *= 1. + .10 * shaft * smoothstep(0., .4, up);
    beam += light * .35 * smoothstep(14., 0., abs(side)) * (1. - up) * step(side, 0.) * (1. - frost);
    c = mix(c, beam, edge);
    c = max(vec3(0.), mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1. + .15 * frost));
  } else {
    // The floor comes towards you: the light on it widens, softens and fades.
    float near = -p.y / foot, spread = wide + near * (70. + 150. * open);
    float soft = 1.5 + near * 74.;
    float lit = smoothstep(soft, -soft, abs(p.x) - spread);
    vec3 spill = mix(pale, light, smoothstep(0., .3, near)) * pow(1. - min(near, 1.), 1.7) * power;
    c += spill * lit * .95;
    c += deep * exp(-near * 2.2) * exp(-max(abs(p.x) - spread, 0.) / 150.) * .5 * power;
    // Boards, seen only where the light catches them.
    float depth = 1. / (near + .16);
    vec2 board = abs(fract(vec2(p.x * depth * .0052 + .5, depth * 1.9)) - .5);
    float thick = .0052 * depth * 1.1;
    float seam = smoothstep(thick * 1.6, thick * .4, board.x) * .8 + smoothstep(.09, .02, board.y) * .35 * smoothstep(0., .25, near);
    c += (light * .5 + pale * .12) * seam * (1. - near) * (.10 + .32 * lit) * exp(-max(abs(p.x) - spread, 0.) / 260.);
  }
  // The sill, where the wall meets the floor.
  c += mix(pale, vec3(1.), .5) * smoothstep(1.4, 0., abs(p.y)) * smoothstep(60., -10., side) * power * .8;
  c += light * .12 * exp(-abs(p.y) / 9.) * exp(-max(side, 0.) / 200.) * power;
  c += light * flash * .16 * exp(-length(p - vec2(0., tall * .3)) / 420.);

  // Nothing reaches the edges of the drawing, so it has none.
  float fade = smoothstep(0., .16, gl_FragCoord.y / size.y) * smoothstep(1., .72, gl_FragCoord.y / size.y) * smoothstep(.0, .2, gl_FragCoord.x / size.x) * smoothstep(1., .8, gl_FragCoord.x / size.x);
  c = mix(night, c, fade);
  c += (grain(gl_FragCoord.xy * .37 + floor(time * 12.) * 7.1) - .5) * (.012 + .045 * dot(c, vec3(.3, .5, .2)));
  gl_FragColor = vec4(c, 1.);
}`;

export function lightDoor(root) {
  const canvas = root.querySelector("canvas");
  const glass = root.querySelector(".dh-door-glass");
  const tabs = [...root.querySelectorAll("[role=tab]")];
  const panels = tabs.map((tab) => root.querySelector("#" + tab.getAttribute("aria-controls")));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const gl = canvas.getContext("webgl", { antialias: false });
  let set = {};
  if (gl) {
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, "attribute vec2 at; void main() { gl_Position = vec4(at, 0., 1.); }"], [gl.FRAGMENT_SHADER, ROOM]].forEach(([type, source]) => {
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
    set = Object.fromEntries(["size", "room", "time", "open", "flash", "light", "pale", "pane"].map((key) => [key, gl.getUniformLocation(program, key)]));
  }

  const colours = tabs.map((tab) =>
    ["--light", "--pale"].map((name) => tab.style.getPropertyValue(name).trim().match(/[\da-f]{2}/gi).map((part) => parseInt(part, 16) / 255)),
  );
  let chosen = Math.max(0, tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true"));
  let [light, pale] = colours[chosen].map((colour) => [...colour]);
  // The door shuts to a slit, takes the new colour, and swings open again.
  let open = calm ? 1 : 0;
  let speed = 0;
  let since = calm ? 1e9 : 0;
  let played = calm;
  let frame = 0;
  let last = 0;
  let seen = false;

  let pane = [0, 0, 0];

  const SHUT = 240;
  const CROSS = 1150;
  const draw = (now) => {
    frame = 0;
    const step = Math.min(40, now - last || 16);
    last = now;
    if (seen && !calm) since += step;
    const shut = since < SHUT;
    for (let left = step; left > 0; left -= 8) {
      const part = Math.min(8, left) / 1000;
      const goal = shut ? 0.03 : 1;
      speed += ((goal - open) * (shut ? 420 : 90) - speed * (shut ? 38 : 13)) * part;
      open = calm ? 1 : Math.max(0.02, open + speed * part);
    }
    if (!shut || calm) {
      const ease = calm ? 1 : 1 - Math.exp(-step / 70);
      [light, pale].forEach((colour, which) => colour.forEach((value, part) => (colour[part] += (colours[chosen][which][part] - value) * ease)));
    }
    const way = Math.min(1, Math.max(0, (since - SHUT - 120) / CROSS));
    const bar = way < 0.5 ? 4 * way ** 3 : 1 - (2 - 2 * way) ** 3 / 2;
    glass.style.setProperty("--bar", bar.toFixed(4));
    root.toggleAttribute("data-crossing", bar > 0 && bar < 1);
    if (gl) {
      const sharp = canvas.width / canvas.clientWidth;
      gl.uniform2f(set.size, canvas.width, canvas.height);
      gl.uniform2f(set.room, canvas.width / sharp, canvas.height / sharp);
      gl.uniform1f(set.time, calm ? 0 : now / 1000);
      gl.uniform1f(set.open, open);
      gl.uniform1f(set.flash, Math.sin(way * Math.PI));
      gl.uniform3fv(set.light, light);
      gl.uniform3fv(set.pale, pale);
      gl.uniform3fv(set.pane, pane);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (seen && !calm) start();
  };
  const start = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const choose = (index, focus) => {
    const next = tabs[index];
    if (focus) {
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    if (index === chosen && since < SHUT + CROSS) return;
    chosen = index;
    tabs.forEach((tab, place) => {
      tab.setAttribute("aria-selected", String(place === index));
      tab.tabIndex = place === index ? 0 : -1;
      panels[place].hidden = place !== index;
    });
    ["--light", "--pale"].forEach((name) => root.style.setProperty(name, next.style.getPropertyValue(name)));
    if (!calm) since = 0;
    if (!calm) glass.style.setProperty("--bar", 0);
    start();
  };
  const press = (event) => {
    const index = tabs.indexOf(event.target.closest("[role=tab]"));
    if (index >= 0) choose(index);
  };
  const key = (event) => {
    const to = { ArrowRight: chosen + 1, ArrowLeft: chosen - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    choose((to + tabs.length) % tabs.length, true);
  };

  const sized = new ResizeObserver(() => {
    const sharp = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * sharp));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * sharp));
    gl?.viewport(0, 0, canvas.width, canvas.height);
    const [half, high] = [glass.offsetWidth / 2, glass.offsetHeight / 2];
    pane = [half, high, canvas.clientHeight * 0.7 - glass.offsetTop - high];
    start();
  });
  const watched = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    last = 0;
    if (seen && !played) {
      played = true;
      since = 0;
    }
    if (seen) start();
  }, { threshold: 0.35 });
  const list = root.querySelector("[role=tablist]");
  if (!calm) glass.style.setProperty("--bar", 0);
  sized.observe(canvas);
  watched.observe(canvas);
  list.addEventListener("click", press);
  list.addEventListener("keydown", key);
  return () => {
    cancelAnimationFrame(frame);
    sized.disconnect();
    watched.disconnect();
    list.removeEventListener("click", press);
    list.removeEventListener("keydown", key);
    glass.style.removeProperty("--bar");
    root.removeAttribute("data-crossing");
  };
}
