export function pixelReveal(root, { time = 1700, across = 6 } = {}) {
  const photo = root.querySelector("img");
  const canvas = root.querySelector("canvas");
  const pen = canvas.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let turn = 0;

  async function play() {
    const mine = ++turn;
    cancelAnimationFrame(frame);
    try {
      await photo.decode();
    } catch {
      return;
    }
    if (mine !== turn || calm.matches) return;
    // The canvas is cut into whole squares, a little past the bottom edge if need be.
    const wide = root.clientWidth * Math.min(2, devicePixelRatio || 1);
    const cell = Math.ceil(wide / across / 32) * 32;
    canvas.width = cell * across;
    canvas.height = Math.round((canvas.width * root.clientHeight) / root.clientWidth);
    const down = Math.ceil(canvas.height / cell);
    // How the photo is cropped to fill the space, as object-fit: cover does it.
    const scale = Math.max(canvas.width / photo.naturalWidth, canvas.height / photo.naturalHeight);
    const crop = [(photo.naturalWidth - canvas.width / scale) / 2, (photo.naturalHeight - canvas.height / scale) / 2, canvas.width / scale, canvas.height / scale];
    // The same picture at 1, 2, 4, 8 and 16 squares to a cell, and at full size.
    const sheets = [1, 2, 4, 8, 16, cell].map((fine) => {
      const sheet = document.createElement("canvas");
      sheet.width = fine * across;
      sheet.height = fine * down;
      const ink = sheet.getContext("2d", { alpha: false });
      ink.imageSmoothingQuality = "high";
      ink.drawImage(photo, ...crop, 0, 0, sheet.width, (canvas.height / cell) * fine);
      return { sheet, fine };
    });
    // The bottom corner goes first and the rest follow, each a little early or late.
    const starts = Array.from({ length: across * down }, (_, n) => {
      const [x, y] = [n % across, Math.floor(n / across)];
      const far = (x / (across - 1) + (down - 1 - y) / (down - 1)) / 2;
      return far * 0.42 + ((n * 7919) % 13) / 13 * 0.14;
    });
    pen.imageSmoothingEnabled = false;
    root.setAttribute("data-playing", "");
    const from = performance.now();
    const shown = new Int8Array(starts.length).fill(-1);
    const tick = (now) => {
      const at = Math.min(1, (now - from) / time);
      starts.forEach((start, n) => {
        const level = Math.min(sheets.length - 1, Math.max(0, Math.floor(((at - start) / 0.44) * sheets.length)));
        if (level === shown[n]) return;
        shown[n] = level;
        const { sheet, fine } = sheets[level];
        const [x, y] = [n % across, Math.floor(n / across)];
        pen.drawImage(sheet, x * fine, y * fine, fine, fine, x * cell, y * cell, cell, cell);
      });
      if (at < 1) frame = requestAnimationFrame(tick);
      else root.removeAttribute("data-playing");
    };
    frame = requestAnimationFrame(tick);
  }
  root.addEventListener("play", play);
  play();
  return () => {
    turn += 1;
    cancelAnimationFrame(frame);
    root.removeAttribute("data-playing");
    root.removeEventListener("play", play);
  };
}
