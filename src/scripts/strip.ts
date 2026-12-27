// The strip of pictures on the home page (components/Library.astro). The middle of the window is clear.
// Towards its edges the pictures drag outwards and split into colours, as they would at the edge of a thick
// lens, and the whole strip waves like cloth when the page or the strip is moved.
//
// The row underneath is a real one and does the scrolling; this reads where it is and draws it. It draws
// only while something is moving.

const VERTEX = `#version 300 es
uniform vec4 box; // Left, top, right and bottom, from -1 to 1.
layout(location = 0) in vec2 spot;
out vec2 at;
void main() {
  at = spot;
  gl_Position = vec4(mix(box.xy, box.zw, at), 0., 1.);
}`;

/** One picture, or the words under it, with round corners. */
const PIECE = `#version 300 es
precision highp float;
uniform sampler2D look;
uniform vec3 ground;
uniform vec2 size;
uniform float corner, line, near, shown;
in vec2 at;
out vec4 colour;
void main() {
  vec2 from = (at - .5) / (1. + near * .035) + .5;
  vec4 picture = texture(look, from);
  if (corner == 0.) { colour = vec4(mix(ground, picture.rgb, picture.a * shown), picture.a * shown); return; }
  vec2 edge = abs(at - .5) * size - size * .5 + corner;
  float past = length(max(edge, 0.)) + min(max(edge.x, edge.y), 0.) - corner, inside = clamp(.5 - past, 0., 1.);
  // A hair of a line inside the edge, so that a white page still has one.
  picture.rgb = mix(picture.rgb, vec3(.086, .086, .078), .09 * clamp(past + line + .5, 0., 1.));
  colour = vec4(mix(ground, picture.rgb, inside), inside);
}`;

/** The lens, over the finished strip. */
const LENS = `#version 300 es
precision highp float;
uniform sampler2D strip;
uniform vec2 size;
uniform vec3 ground;
uniform float sharp, wave, phase, clear, pull, middle;
uniform int most;
out vec4 colour;
// An even grain: neighbours never land on the same step, so what is left of the steps reads as fine dust.
float dust(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
vec4 look(vec2 p) { return texture(strip, vec2(p.x, size.y - p.y) / size); }
// The strip is drawn over the page's own colour. Where there is none of it, the page itself shows.
vec4 clearly(vec3 seen, vec3 there) {
  float some = max(there.r, max(there.g, there.b));
  return vec4(max(seen - ground * (1. - some), 0.), some);
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * sharp - gl_FragCoord.y) / sharp;
  float side = p.x / size.x * 2. - 1.;
  float edge = clamp((abs(side) - clear) / (1. - clear), 0., 1.);
  // The cloth: up and down only, so that upright lines stay upright.
  p.y -= wave * sin(side * 3.3 + phase);
  // The glass swells towards its edge, so the strip grows a little taller there.
  p.y = middle + (p.y - middle) / (1. + .075 * edge * edge);
  float drag = pull * edge * edge * (.35 + .65 * edge);
  if (drag < .4) { vec4 one = look(p); colour = clearly(one.rgb, one.aaa); return; }
  // Red, green and blue each land a little further along, which is what colours the edges.
  float grain = dust(gl_FragCoord.xy), count = float(most);
  vec3 sum = vec3(0.), there = vec3(0.), weight = vec3(0.);
  for (int i = 0; i < most; i++) {
    float s = (float(i) + grain) / count;
    vec3 hue = clamp(1.65 - abs(s * 4. - vec3(1., 2., 3.)) * 1.05, 0., 1.);
    vec4 one = look(vec2(p.x - sign(side) * (s - .25) * drag, p.y));
    sum += hue * one.rgb;
    there += hue * one.a;
    weight += hue;
  }
  colour = clearly(sum / weight, there / weight);
}`;

type Card = {
  link: HTMLAnchorElement;
  image: HTMLImageElement;
  words: HTMLElement;
  left: number;
  wide: number;
  picture?: WebGLTexture;
  /** The width in pixels the picture was made at. */
  made: number;
  asked: boolean;
  line?: { texture: WebGLTexture; wide: number; tall: number };
  shown: number;
  near: number;
};

function draw(strip: HTMLElement) {
  const row = strip.querySelector<HTMLElement>('[data-strip-row]')!;
  const list = row.querySelector<HTMLElement>('ul')!;
  const view = document.createElement('canvas');
  view.setAttribute('aria-hidden', 'true');
  const gl = view.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'high-performance' });
  if (!gl) return;

  const make = (source: string) => {
    const program = gl.createProgram()!;
    for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, source]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, text);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'The strip cannot be drawn.');
    const places = new Map<string, WebGLUniformLocation | null>();
    return {
      use: () => gl.useProgram(program),
      at: (name: string) => {
        if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name));
        return places.get(name)!;
      },
    };
  };
  const piece = make(PIECE);
  const lens = make(LENS);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

  const texture = (from?: TexImageSource) => {
    const made = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, made);
    for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
    if (from) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, from);
    return made;
  };
  const sheet = texture();
  const frame = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sheet, 0);

  const cards: Card[] = [...list.querySelectorAll('a')].map((link) => ({
    link,
    image: link.querySelector('img')!,
    words: link.querySelector('span')!,
    left: 0,
    wide: 0,
    made: 0,
    asked: false,
    shown: 0,
    near: 0,
  }));
  const ground = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)!.slice(0, 3).map((part) => Number(part) / 255);

  let wide = 0;
  let tall = 0;
  let sharp = 1;
  let top = 0;
  let high = 0;
  let corner = 0;
  /** Where the strip is now, and where the page was when it was last drawn. */
  let place = 0;
  let page = scrollY;
  let wave = 0;
  let speed = 0;
  let phase = 0;
  let over: Card | undefined;
  let held = false;
  let seen = false;
  let next = 0;
  let last = 0;
  let samples = 44;
  let slow = 0;

  function measure() {
    wide = strip.clientWidth;
    tall = view.offsetHeight;
    // Sharp enough for the screen, but never more than about five million dots.
    sharp = Math.min(devicePixelRatio, 2, Math.sqrt(5e6 / (wide * tall)));
    view.width = Math.round(wide * sharp);
    view.height = Math.round(tall * sharp);
    gl!.bindTexture(gl!.TEXTURE_2D, sheet);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, view.width, view.height, 0, gl!.RGBA, gl!.UNSIGNED_BYTE, null);
    const first = cards[0].image;
    corner = parseFloat(getComputedStyle(first).borderTopLeftRadius);
    high = first.offsetHeight;
    top = parseFloat(getComputedStyle(list).paddingTop) - view.offsetTop;
    for (const card of cards) {
      card.left = card.link.offsetLeft;
      card.wide = card.link.offsetWidth;
      card.line = undefined;
    }
  }

  /** The strip also slides as the page scrolls past it. In the middle of the window it is exactly where it was left. */
  const slide = () => {
    const box = strip.getBoundingClientRect();
    return ((innerHeight - box.top - box.bottom) / 2 / innerHeight) * Math.min(wide * 0.42, 560);
  };

  /** Pictures are fetched as they come near, and made at the size they are shown, away from the page's own work. */
  async function fetchPicture(card: Card) {
    const width = Math.min(card.image.width ? Number(card.image.getAttribute('width')) : 1280, Math.round(card.wide * sharp));
    if (card.asked || card.made === width) return;
    card.asked = true;
    try {
      const file = await (await fetch(card.image.src)).blob();
      const made = await createImageBitmap(file, { resizeWidth: width, resizeHeight: Math.round((width * high) / card.wide), resizeQuality: 'high' });
      if (card.picture) gl!.deleteTexture(card.picture);
      card.picture = texture(made);
      card.made = width;
      made.close();
    } finally {
      card.asked = false;
      wake();
    }
  }

  /** The words under a picture, in the page's own type. */
  function write(card: Card) {
    const type = getComputedStyle(card.words);
    const pad = { left: parseFloat(type.paddingLeft), top: parseFloat(type.paddingTop) };
    const sheet = document.createElement('canvas');
    const pen = sheet.getContext('2d')!;
    const set = () => {
      pen.font = `${type.fontWeight} ${type.fontSize} ${type.fontFamily}`;
      if ('letterSpacing' in pen) pen.letterSpacing = type.letterSpacing;
    };
    set();
    const size = { wide: Math.ceil(pad.left + pen.measureText(card.words.textContent!).width + 4), tall: Math.ceil(pad.top + parseFloat(type.lineHeight)) };
    sheet.width = Math.round(size.wide * sharp);
    sheet.height = Math.round(size.tall * sharp);
    pen.scale(sharp, sharp);
    set();
    pen.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-ink');
    pen.textBaseline = 'middle';
    pen.fillText(card.words.textContent!, pad.left, pad.top + parseFloat(type.lineHeight) / 2 + 0.5);
    card.line = { texture: texture(sheet), wide: sheet.width / sharp, tall: sheet.height / sharp };
  }

  const box = (left: number, up: number, width: number, height: number) =>
    gl!.uniform4f(piece.at('box'), (left / wide) * 2 - 1, 1 - (up / tall) * 2, ((left + width) / wide) * 2 - 1, 1 - ((up + height) / tall) * 2);

  function paint(step: number) {
    let busy = false;
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, frame);
    gl!.viewport(0, 0, view.width, view.height);
    gl!.clearColor(ground[0], ground[1], ground[2], 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    piece.use();
    gl!.uniform3f(piece.at('ground'), ground[0], ground[1], ground[2]);
    for (const card of cards) {
      const left = card.left - place;
      // A smear reaches past the edge of the window, so what is just outside is needed too.
      if (left > wide * 1.6 || left + card.wide < -wide * 0.6) continue;
      void fetchPicture(card).catch(() => {});
      if (left > wide + 260 || left + card.wide < -260) continue;
      if (card.picture && card.shown < 1) {
        card.shown = Math.min(1, card.shown + step / 260);
        busy = true;
      }
      const near = card === over && !held ? 1 : 0;
      if (Math.abs(near - card.near) > 0.002) {
        card.near += (near - card.near) * (1 - Math.exp(-step / 110));
        busy = true;
      } else card.near = near;

      gl!.uniform2f(piece.at('size'), card.wide * sharp, high * sharp);
      gl!.uniform1f(piece.at('corner'), corner * sharp);
      gl!.uniform1f(piece.at('line'), Math.max(1, sharp * 0.75));
      gl!.uniform1f(piece.at('near'), card.near);
      box(left, top, card.wide, high);
      if (card.shown < 1) {
        gl!.bindTexture(gl!.TEXTURE_2D, blank);
        gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
      }
      if (card.picture) {
        // A picture that has just arrived fades in over its blank.
        gl!.enable(gl!.BLEND);
        gl!.blendColor(0, 0, 0, card.shown);
        gl!.blendFunc(gl!.CONSTANT_ALPHA, gl!.ONE_MINUS_CONSTANT_ALPHA);
        gl!.bindTexture(gl!.TEXTURE_2D, card.picture);
        gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
        gl!.disable(gl!.BLEND);
      }
      if (!card.line) write(card);
      const line = card.line!;
      gl!.uniform1f(piece.at('corner'), 0);
      gl!.uniform1f(piece.at('shown'), 0.66 + 0.34 * card.near);
      gl!.uniform1f(piece.at('near'), 0);
      gl!.bindTexture(gl!.TEXTURE_2D, line.texture);
      box(left, top + high, line.wide, line.tall);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    }

    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
    gl!.viewport(0, 0, view.width, view.height);
    lens.use();
    gl!.bindTexture(gl!.TEXTURE_2D, sheet);
    gl!.uniform4f(lens.at('box'), -1, -1, 1, 1);
    gl!.uniform2f(lens.at('size'), wide, tall);
    gl!.uniform3f(lens.at('ground'), ground[0], ground[1], ground[2]);
    gl!.uniform1f(lens.at('sharp'), sharp);
    gl!.uniform1f(lens.at('middle'), top + high / 2);
    gl!.uniform1f(lens.at('wave'), wave * Math.min(high * 0.1, 46));
    gl!.uniform1f(lens.at('phase'), phase);
    gl!.uniform1f(lens.at('clear'), wide < 640 ? 0.74 : 0.46);
    gl!.uniform1f(lens.at('pull'), Math.min(wide * 0.2, 340));
    gl!.uniform1i(lens.at('most'), samples);
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    return busy;
  }
  const blank = texture(new ImageData(new Uint8ClampedArray([243, 243, 240, 255]), 1, 1));

  function move(now: number) {
    next = 0;
    const step = Math.min(50, last ? now - last : 16);
    // A computer that can't keep up gets a coarser smear. It is the only part that costs anything.
    if (last && now - last > 24 && now - last < 120) slow += 1;
    else slow = Math.max(0, slow - 0.25);
    if (slow > 12 && samples > 14) {
      samples -= 10;
      slow = 0;
    }
    last = now;

    const aside = slide();
    const goal = Math.round((row.scrollLeft + aside) * sharp) / sharp;
    const before = place;
    place += (goal - place) * (1 - Math.exp(-step / (held ? 28 : 75)));
    if (Math.abs(goal - place) < 0.05) place = goal;
    // The page's speed and the strip's own both shake the cloth, and it springs back.
    const push = Math.max(-1, Math.min(1, ((scrollY - page) / step) * 0.4 + ((place - before) / step) * 0.36));
    page = scrollY;
    for (let left = step; left > 0; left -= 8) {
      const part = Math.min(8, left) / 1000;
      speed += ((push - wave) * 170 - speed * 14) * part;
      wave += speed * part;
    }
    phase += (place - before) / (wide * 0.3);
    if (Math.abs(wave) < 0.004 && Math.abs(speed) < 0.02 && push === 0) wave = speed = 0;

    // What is pressed has to be where it is seen.
    list.style.transform = `translateX(${-aside}px)`;
    const busy = paint(step);
    if (!strip.hasAttribute('data-drawn')) strip.toggleAttribute('data-drawn', true);
    if (seen && (busy || place !== goal || wave || push)) wake();
    else last = 0;
  }
  function wake() {
    if (!next && seen) next = requestAnimationFrame(move);
  }

  // Dragging with a mouse. Fingers and trackpads scroll the row by themselves.
  let from = 0;
  let start = 0;
  let pull = 0;
  let moved = false;
  let when = 0;
  let glide = 0;
  row.addEventListener('pointerdown', (event) => {
    cancelAnimationFrame(glide);
    moved = false;
    if (event.pointerType !== 'mouse' || event.button) return;
    held = true;
    from = event.clientX;
    start = row.scrollLeft;
    pull = 0;
    when = event.timeStamp;
  });
  addEventListener('pointermove', (event) => {
    if (!held) return;
    if (!moved && Math.abs(event.clientX - from) < 5) return;
    if (!moved) {
      moved = true;
      strip.toggleAttribute('data-held', true);
    }
    const to = start - (event.clientX - from);
    const gap = Math.max(1, event.timeStamp - when);
    pull += ((to - row.scrollLeft) / gap - pull) * Math.min(1, gap / 40);
    when = event.timeStamp;
    row.scrollLeft = to;
  });
  const release = (event: PointerEvent) => {
    if (!held) return;
    held = false;
    strip.removeAttribute('data-held');
    wake();
    if (!moved || event.timeStamp - when > 80) return;
    // It carries on, and slows down.
    let before = performance.now();
    let to = row.scrollLeft;
    const carry = (now: number) => {
      const step = Math.min(50, now - before);
      before = now;
      to += pull * step;
      pull *= Math.exp(-step / 260);
      row.scrollLeft = to;
      if (Math.abs(pull) > 0.02) glide = requestAnimationFrame(carry);
    };
    glide = requestAnimationFrame(carry);
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  // Letting go of a drag over a picture isn't a press.
  row.addEventListener('click', (event) => {
    if (moved) event.preventDefault();
    moved = false;
  }, true);
  row.addEventListener('wheel', () => cancelAnimationFrame(glide), { passive: true });

  const point = (target: EventTarget | null) => {
    const link = target instanceof Element ? target.closest('a') : null;
    over = cards.find((card) => card.link === link);
    wake();
  };
  if (matchMedia('(hover: hover)').matches) {
    row.addEventListener('pointerover', (event) => point(event.target));
    row.addEventListener('pointerleave', () => point(null));
  }
  // Tabbing to a picture brings it to the middle.
  row.addEventListener('focusin', (event) => {
    const card = cards.find((one) => one.link === event.target);
    if (card && card.link.matches(':focus-visible')) row.scrollLeft = card.left + card.wide / 2 - wide / 2 - slide();
    wake();
  });

  row.addEventListener('scroll', wake, { passive: true });
  addEventListener('scroll', wake, { passive: true });
  let again = 0;
  new ResizeObserver(() => {
    clearTimeout(again);
    again = window.setTimeout(() => {
      if (strip.clientWidth === wide && view.offsetHeight === tall) return;
      measure();
      place = row.scrollLeft + slide();
      wake();
    }, 80);
  }).observe(strip);
  // The browser took the drawing away (a sleeping laptop, a busy graphics card): the plain row takes over.
  view.addEventListener('webglcontextlost', () => {
    seen = false;
    cancelAnimationFrame(next);
    strip.removeAttribute('data-drawn');
    list.style.transform = '';
    view.remove();
    watch.disconnect();
  });

  strip.append(view);
  measure();
  place = row.scrollLeft + slide();
  const watch = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    page = scrollY;
    last = 0;
    if (seen) place = row.scrollLeft + slide();
    wake();
  }, { rootMargin: '400px 0px' });
  watch.observe(strip);
}

const strip = document.querySelector<HTMLElement>('[data-strip]');
const second = strip?.querySelectorAll('a')[1];
if (strip && second) {
  // The second picture starts in the middle, so that there is one on each side.
  const row = strip.querySelector('[data-strip-row]')!;
  if (!row.scrollLeft) row.scrollLeft = second.offsetLeft + second.offsetWidth / 2 - row.clientWidth / 2;
}
if (strip && second && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // Nothing is set up until the strip is nearly here, and the type it is labelled in has arrived.
  new IntersectionObserver(async ([entry], watcher) => {
    if (!entry.isIntersecting) return;
    watcher.disconnect();
    await document.fonts.ready;
    draw(strip);
  }, { rootMargin: '900px 0px' }).observe(strip);
}
