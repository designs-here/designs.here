// Things people build with the designs, each with a prompt to hand to a coding agent.
// A page is made for each one at /build/<slug>/, and the home page links to them.
export interface Build {
  slug: string;
  /** The page's title in a search result. */
  title: string;
  heading: string;
  /** A shorter name, for links and cards. */
  short: string;
  intro: string;
  /** The finished screen shown at the top of the page, by slug. */
  example: string;
  /** What to say to the agent once the designs.here MCP is added. */
  prompt: string;
  /** The designs the build is made from, by slug, in order. */
  pieces: string[];
  notes: [title: string, text: string][];
}

export const builds: Build[] = [
  {
    slug: 'dashboard',
    title: 'Build a dashboard with your coding agent',
    heading: 'Build a dashboard',
    short: 'A dashboard',
    intro: 'A sidebar, a table of records, filters, a dialog to edit one and a toast to say it saved. Every piece is in the same look, so the screen your agent builds reads as one product.',
    example: 'dashboard',
    prompt: 'Build the invoices screen of my app with designs.here.\nUse the dashboard sidebar, data table, tabs, dropdown menu, drawer for filters, dialog to edit an invoice and a toast when it saves.\nKeep every colour on the --dh variables and do not restyle the pieces.',
    pieces: ['dashboard-sidebar', 'data-table', 'tabs', 'dropdown-menu', 'drawer', 'dialog', 'toast', 'pagination', 'avatar', 'empty-state', 'select', 'date-picker'],
    notes: [
      ['The agent fetches, it does not guess', 'With the MCP added, your agent looks up each design by name and gets the real code. Nothing is redrawn from memory.'],
      ['One set of colours', 'Every piece reads the same few variables for its colours. Set them once and the whole screen follows, in light and dark.'],
      ['Empty and loading are done', 'The table, the list and the page each have their empty and loading states, so the first run of your app does not look broken.'],
    ],
  },
  {
    slug: 'client-site',
    title: 'Build a client website with your coding agent',
    heading: 'Build a client site',
    short: 'A client site',
    intro: 'A studio or small-business site from start to finish: the hero, what you do, the team, questions, a contact form that checks itself, and the emails it sends.',
    example: 'hero',
    prompt: 'Build a website for a small design studio with designs.here.\nUse the hero, feature grid, team section, FAQ section, contact section and CTA banner, then the footer.\nAdd the enquiry received email for the contact form. Keep every colour on the --dh variables.',
    pieces: ['hero', 'feature-grid', 'team-section', 'faq-section', 'contact-section', 'cta-banner', 'footer-glow', 'onboarding-form', 'error-pages', 'mobile-nav', 'email-inquiry', 'email-invoice'],
    notes: [
      ['Sections that fit together', 'Each block lays itself out for the space it is given and shares its spacing and type with the others, so a page of them does not look stitched.'],
      ['The form is the hard part', 'The contact and onboarding forms come with their checks, their error messages and their sent state already built.'],
      ['Yours to bill for', 'The licence covers personal and client work. Build the site, hand it over, charge for it.'],
    ],
  },
  {
    slug: 'sign-in-flow',
    title: 'Build a sign-in flow with your coding agent',
    heading: 'Build a sign-in flow',
    short: 'A sign-in flow',
    intro: 'The sign-in page, the code check, the reset link and the emails that carry them. The part of every app nobody wants to design twice.',
    example: 'sign-in',
    prompt: 'Build sign-in for my app with designs.here.\nUse the sign-in page, the code card for the six-digit check, field states for errors and a toast when it works.\nAdd the sign-in email and the password reset email. Keep every colour on the --dh variables.',
    pieces: ['sign-in', 'sign-in-card', 'code-card', 'field-states', 'toast', 'alert', 'email-sign-in', 'email-reset', 'email-welcome', 'error-pages'],
    notes: [
      ['Screens and emails match', 'The emails use the same blue, the same button and the same quiet type as the pages, so the link in the inbox looks like it came from your app.'],
      ['Every state is drawn', 'Wrong code, expired link, checking, done. The states are part of the designs, not left for the agent to invent.'],
      ['Works without an agent too', 'Each piece has its React and HTML on its own page. Copy them by hand if you would rather.'],
    ],
  },
];
