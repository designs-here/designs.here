// The light the cards stand in: a bright edge where the floor starts, what rises from it, and what it leaves
// on the floor. light is the front card's colour. half is half the width of the cards.
const ROOM = `precision highp float;
uniform vec2 size, room;
uniform float time, floor_, half_, flash;
uniform vec3 light;

float grain(vec2 p) {
  p = fract(p * vec2(443.897, 441.423));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x);
}
float drift(float x) {
  float i = floor(x), f = fract(x);
  f = f * f * (3. - 2. * f);
  return mix(fract(sin(i * 127.1) * 43758.5), fract(sin((i + 1.) * 127.1) * 43758.5), f);
}
void main() {
  // In CSS pixels, from the middle of the floor's edge; up is positive.
  vec2 p = gl_FragCoord.xy / size * room - vec2(room.x * .5, floor_);
  float x = abs(p.x), wide = half_ * 1.5, power = 1. + .5 * flash;
  vec3 night = vec3(.014, .020, .085), pale = mix(light, vec3(1.), .62);
  vec3 c = night;
  if (p.y >= 0.) {
    c += light * light * .62 * exp(-p.y / (room.y * .36)) * (.45 + .55 * exp(-x * x / (wide * wide * 1.6)));
    c += light * .62 * power * exp(-p.y / 120.) * exp(-x * x / (wide * wide));
    // Rays, fanning out from under the floor.
    float turn = atan(p.x, p.y + 170.), far = length(p + vec2(0., 170.));
    float ray = drift(turn * 9. + time * .11) * drift(turn * 21. - time * .07 + 9.);
    c += light * ray * .75 * power * exp(-far / (room.y * .42)) * smoothstep(0., 90., p.y + 40.);
    c += pale * .9 * exp(-p.y / 15.) * exp(-x * x / (half_ * half_ * 1.1)) * power;
  } else {
    float near = -p.y / floor_;
    float spread = half_ * (1. + near * .7);
    c = mix(night * .5, light * light * .7, exp(-near * 1.6) * exp(-x * x / (spread * spread * 1.7)));
    c += light * .95 * power * exp(-near * 3.) * exp(-x * x / (spread * spread));
    c += pale * .85 * power * exp(-near * 10.) * exp(-x * x / (half_ * half_));
    // The front card, seen in the floor.
    float inside = smoothstep(26. * near + 1., -26. * near - 1., x - half_ * (1. + near * .12));
    c = mix(c, c * .55 + light * .12, inside * exp(-near * 2.2) * .7);
  }
  c += vec3(1.) * exp(-abs(p.y) / 1.1) * exp(-x * x / (half_ * half_ * 1.5)) * power;
  c += (grain(gl_FragCoord.xy * .37 + floor(time * 12.) * 7.1) - .5) * (.014 + .035 * dot(c, vec3(.3, .5, .2)));
  gl_FragColor = vec4(c, 1.);
}`;

export function indexHero(root) {
  const canvas = root.querySelector("canvas");
  const box = root.querySelector(".dh-index-box");
  const send = root.querySelector(".dh-index-send button");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = [...box.children].map((element, index) => ({
    element,
    tab: element.querySelector("button"),
    sheet: element.querySelector(".dh-index-sheet"),
    light: element.style.getPropertyValue("--light").trim().match(/[\da-f]{2}/gi).map((part) => parseInt(part, 16) / 255),
    depth: index, // How many cards are in front of it, on its way to its place in the order.
    fall: -1, // 0 to 1 as it tips on to the floor, then 1 to 2 as it comes back up behind the others.
    wait: 0,
  }));
  let order = [...cards];
  let light = [...cards[0].light];
  let flash = 0;
  let frame = 0;
  let last = 0;
  let seen = false;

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
    set = Object.fromEntries(["size", "room", "time", "floor_", "half_", "flash", "light"].map((name) => [name, gl.getUniformLocation(program, name)]));
  }

  // One line round each card and its tab.
  const outline = ({ element, tab }) => {
    const [w, h] = [element.offsetWidth - 0.5, element.offsetHeight - 0.5];
    const [a, b] = [tab.offsetLeft, tab.offsetLeft + tab.offsetWidth];
    const [top, big, small, foot] = [44, 28, 16, 12];
    const path = `M.5 ${top + big}A${big} ${big} 0 0 1 ${big} ${top}H${a - foot}Q${a} ${top} ${a} ${top - foot}V${small}A${small} ${small} 0 0 1 ${a + small} .5H${b - small}A${small} ${small} 0 0 1 ${b} ${small}V${top - foot}Q${b} ${top} ${b + foot} ${top}H${w - big}A${big} ${big} 0 0 1 ${w} ${top + big}V${h - big}A${big} ${big} 0 0 1 ${w - big} ${h}H${big}A${big} ${big} 0 0 1 .5 ${h - big}Z`;
    element.querySelector(".dh-index-pane").style.clipPath = `path("${path}")`;
    element.querySelector("path").setAttribute("d", path);
  };

  const pose = ({ element, depth, fall }) => {
    const back = `translateY(${(-20 * depth).toFixed(2)}px) scale(${(1 - depth * 0.035).toFixed(4)})`;
    if (fall < 0) {
      element.style.transform = back;
      element.style.opacity = "";
    } else if (fall < 1) {
      // It drops the way things do: slowly, then all at once.
      const way = fall ** 2.1;
      element.style.transform = `${back} rotateX(${(-88 * way).toFixed(2)}deg)`;
      element.style.opacity = Math.min(1, (1 - way) * 2.4).toFixed(3);
    } else {
      const way = 1 - (2 - fall) ** 3;
      element.style.transform = `translateY(${((1 - way) * 34).toFixed(2)}px) ${back}`;
      element.style.opacity = way.toFixed(3);
    }
  };

  const draw = (now) => {
    frame = 0;
    const step = Math.min(40, now - last || 16);
    last = now;
    cards.forEach((card) => {
      if (card.fall >= 0) {
        card.wait -= step;
        if (card.wait <= 0) {
          const before = card.fall;
          card.fall += step / (card.fall < 1 ? 460 : 420);
          if (before < 1 && card.fall >= 1) {
            // Down. The floor lights up, and it goes round to the back.
            flash = 1;
            card.fall = 1;
            card.depth = order.indexOf(card);
          }
          if (card.fall >= 2) card.fall = -1;
        }
      }
      if (card.fall < 0 || card.fall >= 1) card.depth += (order.indexOf(card) - card.depth) * (1 - Math.exp(-step / 110));
      card.element.style.zIndex = card.fall >= 0 && card.fall < 1 ? 20 - card.depth : 10 - order.indexOf(card);
      card.element.toggleAttribute("data-falling", card.fall >= 0 && card.fall < 1);
      pose(card);
    });
    flash *= Math.exp(-step / 260);
    light.forEach((value, part) => (light[part] += (order[0].light[part] - value) * (1 - Math.exp(-step / 220))));
    paint(now);
    if (seen) start();
  };
  const paint = (now) => {
    if (!gl) return;
    const [wide, high] = [canvas.clientWidth, canvas.clientHeight];
    gl.uniform2f(set.size, canvas.width, canvas.height);
    gl.uniform2f(set.room, wide, high);
    gl.uniform1f(set.time, calm ? 0 : now / 1000);
    gl.uniform1f(set.floor_, high - box.offsetTop - box.offsetHeight);
    gl.uniform1f(set.half_, box.offsetWidth / 2);
    gl.uniform1f(set.flash, flash);
    gl.uniform3fv(set.light, light);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const start = () => {
    if (!frame && !calm) frame = requestAnimationFrame(draw);
  };

  const say = () =>
    cards.forEach((card) => {
      card.tab.setAttribute("aria-pressed", String(card === order[0]));
      card.sheet.inert = card !== order[0];
    });
  const choose = (card) => {
    const front = order.slice(0, order.indexOf(card));
    if (!front.length) return;
    order = [...order.slice(front.length), ...front];
    say();
    if (calm) {
      light = [...card.light];
      cards.forEach((each) => {
        each.depth = order.indexOf(each);
        each.element.style.zIndex = 10 - each.depth;
        pose(each);
      });
      return paint(0);
    }
    front.forEach((each, index) => {
      if (each.fall < 0 || each.fall >= 1) Object.assign(each, { fall: 0, wait: index * 90 });
    });
    start();
  };
  const press = (event) => {
    const card = cards.find(({ tab }) => tab.contains(event.target));
    if (card) choose(card);
    if (send?.contains(event.target)) send.setAttribute("aria-pressed", String(send.getAttribute("aria-pressed") === "false"));
  };
  const key = (event) => {
    const at = cards.findIndex(({ tab }) => tab === event.target);
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: cards.length - 1 }[event.key];
    if (at < 0 || to === undefined) return;
    event.preventDefault();
    const card = cards[(to + cards.length) % cards.length];
    card.tab.focus({ preventScroll: true });
    choose(card);
  };

  const sized = new ResizeObserver(() => {
    const sharp = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * sharp));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * sharp));
    gl?.viewport(0, 0, canvas.width, canvas.height);
    cards.forEach(outline);
    if (calm) paint(0);
    else start();
  });
  const watched = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    last = 0;
    if (seen) start();
  });
  say();
  sized.observe(canvas);
  watched.observe(canvas);
  box.addEventListener("click", press);
  box.addEventListener("keydown", key);
  return () => {
    cancelAnimationFrame(frame);
    sized.disconnect();
    watched.disconnect();
    box.removeEventListener("click", press);
    box.removeEventListener("keydown", key);
  };
}
