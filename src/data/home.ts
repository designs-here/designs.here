// What the home page shows of the library.
import { designs, getDesign, type Group } from './designs';
import { pictureOf, pictureSize } from './pictures';

export type Tone = 'stone' | 'sky' | 'sun' | 'coral' | 'mint' | 'lilac' | 'pink';

/**
 * The wall of live designs under the headline. Each tile has a set height, so nothing moves
 * as the page loads, and a column at each width of the wall (four, three and two across).
 * The heights in a column add up to the same total, so the wall ends in a straight line:
 * after changing one, change another in its column to match. `phone` tiles are the ones
 * shown when the wall is one column. All of them are free.
 */
const tiles: { slugs: string[]; tone: Tone; height: number; columns: [number, number, number]; phone?: boolean }[] = [
  { slugs: ['dial-slider'], tone: 'stone', height: 424, columns: [1, 3, 1], phone: true },
  { slugs: ['prompt-box'], tone: 'lilac', height: 180, columns: [2, 1, 2], phone: true },
  { slugs: ['voice-note'], tone: 'sky', height: 276, columns: [3, 2, 1], phone: true },
  { slugs: ['date-range'], tone: 'pink', height: 400, columns: [4, 3, 2], phone: true },
  { slugs: ['plan-picker'], tone: 'sun', height: 312, columns: [2, 1, 2], phone: true },
  { slugs: ['flap-board'], tone: 'stone', height: 240, columns: [2, 2, 1], phone: true },
  { slugs: ['tabs'], tone: 'mint', height: 372, columns: [3, 3, 1] },
  { slugs: ['like-button', 'toggle'], tone: 'coral', height: 140, columns: [4, 2, 2] },
  { slugs: ['timeline'], tone: 'sky', height: 348, columns: [4, 2, 2] },
  { slugs: ['toast'], tone: 'lilac', height: 240, columns: [3, 1, 2], phone: true },
  { slugs: ['avatar'], tone: 'sun', height: 168, columns: [1, 2, 1] },
  { slugs: ['save-button', 'theme-switch'], tone: 'pink', height: 144, columns: [2, 1, 2] },
  { slugs: ['ai-orb'], tone: 'coral', height: 296, columns: [1, 1, 1], phone: true },
];

export const wall = tiles.map(({ slugs, ...tile }) => ({ ...tile, designs: slugs.flatMap((slug) => getDesign(slug) ?? []) }));

const order: Group[] = ['Effects', 'Blocks', 'Backgrounds', 'Emails', 'Forms', 'Controls', 'Status', 'Actions'];
export const groups = order.map((name) => ({ name, total: designs.filter((design) => design.group === name).length }));

/**
 * The strip under the wall: pictures of whole pages, backgrounds and emails, in this order. Each is the
 * picture the browse page uses, so one without an up-to-date picture is left out until `npm run tiles`.
 * Pages and backgrounds take turns, so that a plain one always has colour beside it.
 */
const strip = [
  'film-citrus',
  'index-hero',
  'daylight-hero',
  'glass-moons',
  'grain-meadow',
  'light-door',
  'film-bloom',
  'email-welcome',
  'daybreak',
  'dashboard-sidebar',
  'lamp-bento',
  'ascii-wave',
  'sealed-fields',
  'grain-sky',
  'finance-dashboard',
  'film-coast',
  'hero-etching',
  'film-dusk',
  'hero',
  'email-dither',
  'aurora',
];
export const pictures = strip.flatMap((slug) => {
  const design = getDesign(slug);
  const file = design && pictureOf(design);
  return file ? [{ slug, name: design.name, group: design.group, file, ...pictureSize(design) }] : [];
});
