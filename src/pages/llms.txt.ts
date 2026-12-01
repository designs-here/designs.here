// A plain-text guide to the site for AI assistants and AI search (llmstxt.org).
import type { APIRoute } from 'astro';
import { designs, groups } from '../data/designs';
import { site as about } from '../data/site';
import { topics } from '../data/topics';

export const GET: APIRoute = ({ site }) => {
  const link = (path: string) => new URL(path, site).href;
  const sections = groups
    .map((group) => {
      const lines = designs
        .filter((design) => design.group === group)
        .map((design) => `- [${design.name}](${link(`/designs/${design.slug}/`)}): ${design.description}${design.pro ? ' (Pro)' : ' (free)'}`);
      return lines.length ? `## ${group}\n\n${lines.join('\n')}` : '';
    })
    .filter(Boolean)
    .join('\n\n');
  const text = `# ${about.name}

> Interface designs with complete code in React, HTML and Figma. Free designs can be copied from their page; Pro adds more designs, an MCP licence key and agent skills for better design.

## Main pages

- [All designs](${link('/designs/')}): every design, by group
- [Recently shipped](${link('/shipped/')}): the newest designs
- [MCP](${link('/mcp/')}): lets an AI coding agent (Claude Code, Cursor, VS Code) find a design and add it to a project
- [Pro](${link('/pro/')}): what Pro includes and what it costs
- [Affiliates](${link('/affiliates/')}): earn half of each Pro sale you send, and get Pro free with the first
- [Design skill](${link('/skills/')}): the frontend design skill for Claude Code that comes with Pro
- [Licence](${link('/licence/')}): what you can and cannot do with the designs

## Guides

${topics.map((topic) => `- [${topic.heading}](${link(`/${topic.slug}/`)}): ${topic.intro}`).join('\n')}

${sections}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
