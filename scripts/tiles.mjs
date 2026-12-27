// Takes the pictures of full-page designs that the browse page shows (see src/data/pictures.ts).
// Only the ones that are missing or out of date. Needs Google Chrome.
//
//   npm run dev                          in one terminal
//   npm run tiles [address of the site]  in another
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const site = process.argv[2] ?? 'http://localhost:4321';
const folder = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const browser = await chromium.launch({ channel: 'chrome', args: ['--ignore-gpu-blocklist', '--use-angle=metal'] });

const list = await browser.newPage();
await list.goto(`${site}/designs/`);
// While developing, a tile that needs a picture says where it goes.
const wanted = await list.$$eval('[data-picture]', (tiles) =>
  tiles.map((tile) => ({ slug: tile.dataset.slug, file: tile.dataset.picture, size: tile.dataset.size.split(',').map((side) => side / 2), shot: Number(tile.dataset.shot) })),
);
await list.close();
console.log(`${wanted.length} to take`);

async function take({ slug, file, size: [width, height], shot }) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  const answer = await page.goto(`${site}/live/${slug}/`, { waitUntil: 'load' });
  if (!answer.ok() || !(await page.$('.stage'))) {
    await page.close();
    throw new Error(`its page answered ${answer.status()}`);
  }
  // Time for an entrance to finish and a slow scene to fill in. An effect says when it looks its best.
  await page.waitForTimeout(shot || 3500);
  const picture = await sharp(await page.screenshot()).webp({ quality: 80, effort: 6 }).toBuffer();
  await page.close();
  const home = join(folder, dirname(file));
  await mkdir(home, { recursive: true });
  for (const old of await readdir(home)) if (new RegExp(`^${slug}\\.[0-9a-f]{8}\\.webp$`).test(old)) await rm(join(home, old));
  await writeFile(join(folder, file), picture);
  console.log(`${slug} ${Math.round(picture.length / 1024)} KB`);
}
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let next; (next = wanted.shift()); ) await take(next).catch((error) => {
    console.error(`${next.slug} failed: ${error.message.split('\n')[0]}`);
    process.exitCode = 1;
  });
}));
await browser.close();
