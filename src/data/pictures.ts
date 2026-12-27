// Pictures of the full-page designs, for the browse page. A page of a hundred live dashboards,
// heroes and shaders stutters as it scrolls; pictures of them don't. The small pieces stay live.
//
// `npm run tiles` takes the pictures (scripts/tiles.mjs). A picture's name carries a mark made from
// the design's code, so once a design changes its old picture no longer counts, and the browse page
// shows that design live until a new one is taken.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Design } from './designs';

/** Raise this when the way pictures are taken changes, to retake them all. */
const TAKE = 3;

/** Where a design's picture belongs. Pro designs' pictures stay out of the public repository, as their code does. */
export function pictureFile(design: Design) {
  if (design.kind !== 'block') return null;
  const mark = createHash('sha256').update(JSON.stringify([TAKE, design.html, design.css, design.js ?? '', design.fit ?? 0, design.centre ?? false, design.shot ?? 0]));
  return `/tiles/${design.pro ? 'pro/' : ''}${design.slug}.${mark.digest('hex').slice(0, 8)}.webp`;
}

/** The design's picture, if there is an up-to-date one. */
export function pictureOf(design: Design) {
  const file = pictureFile(design);
  return file && existsSync(join(process.cwd(), 'public', file)) ? file : undefined;
}

/** A picture has the shape of its tile (see .tile in global.css): whole pages are wide, emails are tall, and
 *  the rest share rows with the small pieces, whose tiles are nearly square. */
export function pictureSize(design: Design) {
  if (design.group === 'Emails') return { width: 1000, height: 1250 };
  if (['Blocks', 'Backgrounds', 'Actions'].includes(design.group)) return { width: 1280, height: 800 };
  return { width: 1280, height: 1352 };
}
