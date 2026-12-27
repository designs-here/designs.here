// `show([...rows])` flips it to new words. On a "play" event it goes back and forth between its own and data-next.
export function flapBoard(root, { turn = 78 } = {}) {
  const rows = [...root.querySelectorAll("li")];
  const first = rows.map((row) => row.textContent);
  const sets = [first, root.dataset.next.split("|")];
  const widths = root.dataset.widths.split(" ").map(Number);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const DRUM = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:";
  let set = 0;
  let round = 0;

  const boards = rows.map((row) => {
    row.replaceChildren();
    const cells = [];
    widths.forEach((width) => {
      const group = document.createElement("span");
      group.setAttribute("aria-hidden", "true");
      for (let place = 0; place < width; place++) {
        const cell = document.createElement("span");
        cell.className = "dh-flap";
        cell.innerHTML = '<i data-letter=" "></i>'.repeat(4);
        group.append(cell);
        cells.push({ letter: " ", parts: [...cell.children] });
      }
      row.append(group);
    });
    return cells;
  });
  const spread = (line) => line.split(" ").map((word, place) => word.padEnd(widths[place]).slice(0, widths[place])).join("");
  const write = (part, letter) => part.setAttribute("data-letter", letter);

  // One turn: the top half falls away from the old letter, and lands as the bottom half of the new one.
  async function flip(cell, letter, time) {
    const [top, bottom, falling, landing] = cell.parts;
    write(top, letter);
    write(falling, cell.letter);
    write(bottom, cell.letter);
    write(landing, letter);
    cell.letter = letter;
    falling.style.visibility = "visible";
    await falling.animate([{ transform: "rotateX(0)" }, { transform: "rotateX(-90deg)" }], { duration: time / 2, easing: "ease-in" }).finished;
    falling.style.visibility = "";
    landing.style.visibility = "visible";
    await landing.animate([{ transform: "rotateX(90deg)" }, { transform: "rotateX(0)" }], { duration: time / 2, easing: "ease-out" }).finished;
    landing.style.visibility = "";
    write(bottom, letter);
  }
  async function run(cell, letter, wait, turns, mine) {
    if (cell.letter === letter) return;
    await new Promise((done) => setTimeout(done, wait));
    const end = DRUM.indexOf(letter);
    for (let left = turns; left >= 0 && mine === round; left--) await flip(cell, DRUM.at((end - left + DRUM.length) % DRUM.length), left ? turn : turn * 2.2);
  }
  function show(lines) {
    const mine = ++round;
    rows.forEach((item, row) => {
      const line = lines[row] ?? "";
      item.setAttribute("aria-label", line);
      [...spread(line)].forEach((letter, place) => {
        const cell = boards[row][place];
        if (calm.matches) {
          cell.letter = letter;
          cell.parts.forEach((part) => write(part, letter));
        } else run(cell, letter, row * 90 + place * 28, 3 + ((place * 7 + row * 5) % 6), mine);
      });
    });
  }

  const play = () => show(sets[(set = (set + 1) % sets.length)]);
  root.addEventListener("play", play);
  show(first);
  const stop = () => {
    round++;
    root.removeEventListener("play", play);
    rows.forEach((row, place) => (row.textContent = first[place]));
  };
  stop.show = show;
  return stop;
}
