// Designs that live in folders: one folder each in src/designs/, with real files in it.
//
//   about.json   its name, group and description (see About below)
//   index.html   the markup, exactly as previewed and copied
//   style.css    its styles
//   script.js    its behaviour, if it has any: one exported function that takes the root element,
//                sets it going, and returns a function that stops it
//   react.jsx    the React version. It imports ./<slug>.css, and ./<slug>.js where there is a script
//
// Pro designs do the same in src/private/designs/, which is not in the public repository. Their React
// version is never read here: members get it from the API.
import type { Design, Group } from './designs';

interface About {
  name: string;
  group: Group;
  description: string;
  kind?: 'block';
  fit?: number;
  centre?: boolean;
  /** Short enough for a shorter tile where there are many. */
  small?: boolean;
  uses?: string[];
  credit?: Design['credit'];
  hasAccent?: boolean;
  /** The script's function, and what to give it: every element that matches `on`. */
  script?: { name: string; on: string };
  /** When its picture is taken, in milliseconds after it starts (see scripts/tiles.mjs). */
  shot?: number;
  /** For an effect: how often it plays again while someone points at it, in milliseconds. */
  again?: number;
}

const open = import.meta.glob(['../designs/*/*'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const closed = import.meta.glob(['../private/designs/*/*', '!../private/designs/*/react.jsx'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function read(files: Record<string, string>, pro: boolean): Design[] {
  const folders = new Map<string, Record<string, string>>();
  for (const [path, text] of Object.entries(files)) {
    const [slug, file] = path.split('/').slice(-2);
    folders.set(slug, { ...folders.get(slug), [file]: text.trimEnd() });
  }
  return [...folders].map(([slug, file]) => {
    const { script, ...about } = JSON.parse(file['about.json']) as About;
    const start = script && `document.querySelectorAll(${JSON.stringify(script.on)}).forEach((root) => ${script.name}(root));`;
    const plain = file['script.js']?.replace(/^export (?=(async )?function|const)/gm, '');
    return {
      slug,
      hasAccent: false,
      ...about,
      ...(pro ? { pro } : {}),
      html: file['index.html'],
      css: file['style.css'],
      react: file['react.jsx'] ?? '',
      // Copied as HTML, the script starts itself. Imported from React, the component starts it.
      ...(script ? { js: `(() => {\n${plain}\n\n${start}\n})();`, script: file['script.js'], copyJs: `${plain}\n\n${start}` } : {}),
    };
  });
}

export const inFolders = [...read(open, false), ...read(closed, true)];
