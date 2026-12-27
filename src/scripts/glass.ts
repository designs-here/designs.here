// The opening: the first screen arrives through a wall of glass blocks, from the middle out.
// It takes a picture of the screen, bends that picture with WebGL, and goes see-through wherever
// a block has cleared, so what is left at the end is the real page.
//
// pages/index.astro decides whether to play it (the `glass` class on the root) and gives up on it
// if this is slow.

const LENGTH = 1700;
const root = document.documentElement;
const wanted = () => root.classList.contains('glass');
const giveUp = () => root.classList.remove('glass', 'playing');

const asData = async (url: string) => {
  const blob = await (await fetch(url)).blob();
  return new Promise<string>((done, fail) => {
    const reader = new FileReader();
    reader.onload = () => done(reader.result as string);
    reader.onerror = fail;
    reader.readAsDataURL(blob);
  });
};

/** The page's own rules that apply right now, as text, and the typefaces it has loaded. */
function styles() {
  const faces: CSSFontFaceRule[] = [];
  const read = (rules: CSSRuleList): string =>
    [...rules]
      .map((rule) => {
        // Answered here, for this screen: a picture has no pointer or motion setting to ask about.
        if (rule instanceof CSSMediaRule) return matchMedia(rule.conditionText).matches ? read(rule.cssRules) : '';
        if (rule instanceof CSSSupportsRule) return CSS.supports(rule.conditionText) ? read(rule.cssRules) : '';
        if (rule instanceof CSSFontFaceRule) faces.push(rule);
        // The rest (rules that go by a part's own width, say) work in a picture as they do on the page.
        return rule instanceof CSSFontFaceRule || rule instanceof CSSKeyframesRule ? '' : rule.cssText;
      })
      .join('\n');
  const text = [...document.styleSheets]
    .map((sheet) => {
      try {
        return read(sheet.cssRules);
      } catch {
        return ''; // Another site's sheet, which can't be read.
      }
    })
    .join('\n');
  return { text, faces };
}

/** The loaded typefaces, carried in the picture itself: it can't fetch anything. */
async function typefaces(faces: CSSFontFaceRule[]) {
  const plain = (text: string) => text.replace(/["'\s]/g, '').toLowerCase();
  const key = (family: string, range: string) => plain(family) + plain(range);
  const loaded = new Set([...document.fonts].filter((face) => face.status === 'loaded').map((face) => key(face.family, face.unicodeRange)));
  const rules = faces
    .filter((face) => loaded.has(key(face.style.getPropertyValue('font-family'), face.style.getPropertyValue('unicode-range') || 'U+0-10FFFF')))
    .map(async (face) => {
      const file = face.style.getPropertyValue('src').match(/url\(["']?([^"')]+)/)?.[1];
      if (!file) return '';
      const data = await asData(new URL(file, face.parentStyleSheet?.href ?? location.href).href);
      return face.cssText.replace(/src:[^;]+;/, `src: url(${data}) format("woff2");`);
    });
  return (await Promise.all(rules)).join('\n');
}

/** What is on the screen now, as a picture: a copy of the page's first screen, drawn by the browser itself. */
async function picture() {
  const wide = root.clientWidth;
  const tall = innerHeight;
  const { text, faces } = styles();

  const page = document.body.cloneNode(true) as HTMLElement;
  // The copy keeps only what shows. Emptied parts keep their place, so nothing beside them moves.
  const real = [...document.body.querySelectorAll('*')];
  const copies = [...page.querySelectorAll('*')];
  const images: Promise<void>[] = [];
  real.forEach((item, place) => {
    const copy = copies[place];
    if (!copy.isConnected && !page.contains(copy)) return;
    if (item.matches('script, style, template, [popover], .notch-results, .notch-backdrop')) return copy.remove();
    const box = item.getBoundingClientRect();
    if (item.matches('.wrap > *, .wall-tile, .foot') && box.top > tall + 40) return copy.replaceChildren();
    if (item instanceof HTMLInputElement) {
      copy.setAttribute('value', item.value);
      copy.toggleAttribute('checked', item.checked);
    }
    if (item instanceof HTMLImageElement) {
      copy.removeAttribute('src');
      copy.removeAttribute('srcset');
      copy.removeAttribute('loading');
      if (box.width && box.top < tall) images.push(asData(item.currentSrc || item.src).then((data) => copy.setAttribute('src', data)));
    }
  });
  const [type] = await Promise.all([typefaces(faces), ...images]);

  const space = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(space, 'svg');
  // It stands in for the page's root, so rules about the root apply to it.
  for (const { name, value } of root.attributes) if (name !== 'class' && name !== 'style') svg.setAttribute(name, value);
  svg.setAttribute('width', String(wide));
  svg.setAttribute('height', String(tall));
  const style = document.createElementNS(space, 'style');
  // Pieces that make an entrance are shown as they end up.
  style.textContent = `${type}\n${text}\n*, *::before, *::after { animation: none !important; transition: none !important; }`;
  const frame = document.createElementNS(space, 'foreignObject');
  frame.setAttribute('width', '100%');
  frame.setAttribute('height', '100%');
  page.style.minHeight = tall + 'px';
  frame.append(page);
  svg.append(style, frame);

  const image = new Image();
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  await image.decode();
  const scale = Math.min(devicePixelRatio, 2, 4096 / Math.max(wide, tall));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(wide * scale);
  canvas.height = Math.round(tall * scale);
  const pen = canvas.getContext('2d')!;
  pen.fillStyle = getComputedStyle(document.body).backgroundColor;
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

const VERTEX = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }';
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

async function open() {
  if (!wanted()) return;
  // Every script on the page has run, and the type has arrived. Reading the layout first is what asks for the fonts.
  if (document.readyState !== 'complete') await new Promise((done) => addEventListener('DOMContentLoaded', done, { once: true }));
  void document.body.offsetHeight;
  await document.fonts.ready;
  if (!wanted()) return;
  if (scrollY > 20) return giveUp();
  const shot = await picture();
  if (!wanted()) return;

  const wide = root.clientWidth;
  const tall = innerHeight;
  const sharp = Math.min(devicePixelRatio, 1.5);
  const view = document.createElement('canvas');
  view.className = 'pane';
  view.setAttribute('aria-hidden', 'true');
  view.width = Math.round(wide * sharp);
  view.height = Math.round(tall * sharp);
  const gl = view.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return giveUp();
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, 'a');
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return giveUp();
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, shot);
  for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const ground = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)!.slice(0, 3).map((part) => Number(part) / 255);
  gl.viewport(0, 0, view.width, view.height);
  gl.uniform2f(at('size'), wide, tall);
  gl.uniform3f(at('ground'), ground[0], ground[1], ground[2]);
  gl.uniform1f(at('sharp'), sharp);
  gl.uniform1f(at('tile'), Math.max(58, Math.min(wide / 15, 120)));
  const appear = at('appear');
  const settle = at('settle');

  // Play it once. Anyone who starts using the page skips the rest.
  const span = (time: number, from: number, to: number) => Math.min(1, Math.max(0, (time - from) / (to - from)));
  const HURRY = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'scroll', 'resize'];
  let start: number | undefined;
  let over = false;
  const end = () => {
    if (over) return;
    over = true;
    HURRY.forEach((name) => removeEventListener(name, hurry));
    view.remove();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    giveUp();
  };
  const hurry = () => {
    view.style.opacity = '0';
    setTimeout(end, 200);
  };
  const frame = (now: number) => {
    if (over) return;
    if (!wanted()) return end();
    start ??= now;
    const time = (now - start) / LENGTH;
    gl.uniform1f(appear, span(time, 0, 0.72));
    gl.uniform1f(settle, span(time, 0.16, 1));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (time === 0) root.classList.add('playing');
    if (time < 1) requestAnimationFrame(frame);
    else end();
  };
  HURRY.forEach((name) => addEventListener(name, hurry, { passive: true }));
  document.body.append(view);
  requestAnimationFrame(frame);
}

open().catch(giveUp);
