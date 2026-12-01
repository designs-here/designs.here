// Pages for things people search for by name ("bento grid", "login page design").
// Each gathers the designs that answer the search, with a few plain notes and questions.
export interface Topic {
  slug: string;
  /** The page's title in a search result. */
  title: string;
  heading: string;
  /** A shorter name, for links to this page. */
  short?: string;
  intro: string;
  /** Designs shown on the page, by slug, in order. */
  designs: string[];
  notesTitle: string;
  notes: [title: string, text: string][];
  /** A command worth copying, shown under the notes. */
  code?: { label: string; text: string; more: { label: string; href: string } };
  faq: { q: string; a: string; link?: { label: string; href: string } }[];
}

export const topics: Topic[] = [
  {
    slug: 'bento-grid',
    title: 'Bento grid in React and HTML: examples with code',
    heading: 'Bento grid',
    intro:
      'A bento grid packs cards of different sizes into one tidy block, like the compartments of a lunch box. These are ours, with the code in React, HTML and CSS.',
    designs: ['bento-grid', 'bento-glow', 'feature-grid', 'feature-card'],
    notesTitle: 'What makes a good one',
    notes: [
      ['Two sizes, three at most', 'One wide card and a few small ones is enough. Once every card is a different size, it stops reading as a grid.'],
      ['One idea per card', 'A small picture of the feature, a title and one sentence. A card that needs a paragraph wants to be its own section.'],
      ['Let it fold', 'Six columns on a desktop, two on a tablet, one on a phone. The free one here folds to whatever space it is given.'],
    ],
    faq: [
      { q: 'What is a bento grid?', a: 'A layout of cards in two or three sizes that fit together into one rectangle. It is named after the bento lunch box, and it is a common way to show several features of a product at once.' },
      { q: 'How do I build a bento grid in CSS?', a: 'With CSS grid. Set a number of equal columns, then let some cards cover more than one with grid-column: span 2. The free Bento grid here uses six columns and two card widths.' },
      { q: 'Is the code free?', a: 'Bento grid and Feature grid are free: copy the React or HTML from their pages. Bento, lit from below and Feature card on a photo come with Pro.' },
    ],
  },
  {
    slug: 'login-page-design',
    title: 'Login page design: examples in React and HTML',
    heading: 'Login page design',
    intro:
      'A login page has one job: get someone in. Here are a full sign-in page, a small sign-in card, the code step that follows it and the email that carries the link, all with code.',
    designs: ['sign-in', 'sign-in-card', 'code-card', 'email-sign-in'],
    notesTitle: 'What makes a good one',
    notes: [
      ['Ask for one thing', 'An email field and one button is a complete login page. Each extra field is a reason to leave.'],
      ['One coloured button', 'The way in gets the accent colour. Other ways in, such as Google or a passkey, are plain buttons under it.'],
      ['Fields big enough to tap', 'On a phone, make fields 44px tall with 16px text, so the browser does not zoom in when one is tapped.'],
    ],
    faq: [
      { q: 'What should a login page include?', a: 'A logo, a heading, the email field, one button, and a link for people who do not have an account yet. If you use passwords, add a way to reset one.' },
      { q: 'Should I use a password or an emailed link?', a: 'An emailed link or code means nobody has a password to forget. The sign-in card here asks for an email only, and the code card is the step after it.' },
      { q: 'Is the code free?', a: 'The sign-in page and the sign-in card are free, in React, HTML and Figma. The code card and the sign-in email come with Pro.' },
    ],
  },
  {
    slug: 'react-diff-viewer',
    title: 'React diff viewer: an animated code diff component',
    heading: 'React diff viewer',
    intro:
      'Two ways to show a code change in React: a diff you can watch happen, and two versions behind a divider you drag. Both are plain React and CSS, with nothing else to install.',
    designs: ['code-diff', 'code-compare'],
    notesTitle: 'What makes a good one',
    notes: [
      ['Before, the change, after', 'A reader wants to see what the code was, what moved and what it is now. Code diff switches between the three.'],
      ['Mark the words too', 'A changed line is easier to read when the changed words inside it are lit, not only the line.'],
      ['Motion that explains', 'Removed lines fold away and new ones open up, so the eye can follow what happened.'],
    ],
    faq: [
      { q: 'Does it work out the diff for me?', a: 'No. These show a change that you write out: which lines were removed, added and kept. To compare two files as they are, work out the lines with a library such as jsdiff and pass them in.' },
      { q: 'What is it good for?', a: 'Showing one change well: a release note, a step in a tutorial, or a landing page for a developer tool.' },
      { q: 'Is the code free?', a: 'Code diff is free, in React and HTML. Code compare comes with Pro.' },
    ],
  },
  {
    slug: 'glow-button',
    title: 'Glow button in CSS and React: examples with code',
    heading: 'Glow button',
    intro:
      'A glow button is lit from inside and throws a soft halo of its own colour. Here is ours, next to three quieter buttons for the rest of the page.',
    designs: ['glow-button', 'rim-button', 'dither-button', 'button'],
    notesTitle: 'What makes a good one',
    notes: [
      ['One per page', 'A glow draws the eye, so give it to the one action you most want pressed. Two glowing buttons cancel each other out.'],
      ['Glow in its own colour', 'The halo is the colour of the button at low strength, not a white or grey blur. That is what makes it read as light.'],
      ['Still a button', 'It should squeeze a little when pressed and show a ring when reached by keyboard, like any other button.'],
    ],
    faq: [
      { q: 'How do I make a button glow in CSS?', a: 'Give it a box-shadow in its own colour with a wide blur and no offset, such as box-shadow: 0 0 24px rgb(37 99 255 / 0.5). A light line along the inside of the top edge makes it look lit from within.' },
      { q: 'Does a glow button need a dark page?', a: 'A glow shows best on a dark page. On white, keep the halo tight, or it reads as a smudge.' },
      { q: 'Is the code free?', a: 'Button, Rim button and Dither button are free, in React, HTML and Figma. Glow button comes with Pro.' },
    ],
  },
  {
    slug: 'otp-input',
    title: 'OTP input design: a verification code input in React',
    heading: 'OTP input design',
    intro:
      'Six boxes for the code from an email or a text. Typing moves along by itself, pasting fills every box, a wrong code shakes and clears, and a right one turns the boxes green.',
    designs: ['code-card', 'sign-in-card', 'email-sign-in'],
    notesTitle: 'What makes a good one',
    notes: [
      ['Let people paste', 'Most people copy the code from their email. A paste into any box should fill all six.'],
      ['Move for them', 'Typing a digit moves to the next box, so nobody has to press tab between numbers.'],
      ['Say when it is wrong', 'A wrong code should clear the boxes and start again, not leave six red digits to delete.'],
    ],
    faq: [
      { q: 'What is an OTP input?', a: 'A one-time passcode input: a row of boxes, one for each digit of the code sent by email or text when someone signs in.' },
      { q: 'How many digits should the code have?', a: 'Six is the usual length. Four is quicker to type but easier to guess.' },
      { q: 'Is the code free?', a: 'The code card comes with Pro, in React and HTML. The sign-in card that comes before it is free.' },
    ],
  },
  {
    slug: 'shadcn-mcp',
    title: 'Using the shadcn MCP? Add a design MCP beside it',
    heading: 'A design MCP to sit beside the shadcn MCP',
    short: 'Design MCP',
    intro:
      'The shadcn MCP gives your agent the shadcn/ui components. The designs.here MCP gives it finished designs: hero sections, sign-in pages, pricing, backgrounds and emails. You can run both.',
    designs: ['hero', 'pricing', 'sign-in', 'dither-wave'],
    notesTitle: 'How they fit together',
    notes: [
      ['Different jobs', 'shadcn/ui is a kit of parts, such as dialogs, menus and tables. designs.here is whole designs. An agent with both can lay out a page and fill it.'],
      ['No clash', 'Our designs are plain React and CSS files with their own class names. They do not need Tailwind and do not touch your shadcn components.'],
      ['Free to start', 'The free designs need no key. A Pro key unlocks the Pro designs on the same server.'],
    ],
    code: {
      label: 'Add it to Claude Code',
      text: 'claude mcp add --transport http designs-here https://api.designs.here/mcp',
      more: { label: 'Cursor, VS Code and others', href: '/mcp/' },
    },
    faq: [
      { q: 'Is this the official shadcn MCP?', a: 'No. designs.here is a separate project and is not connected to shadcn/ui. The shadcn MCP is documented at ui.shadcn.com.' },
      { q: 'Can I use both in one project?', a: 'Yes. Add each as its own server. Ask for a shadcn component by its name, and for a design by what it is, such as "add a pricing section".' },
      { q: 'Which agents does it work with?', a: 'Claude Code, Cursor, VS Code and any other agent that can add an MCP server by its address.', link: { label: 'How to add it', href: '/mcp/' } },
    ],
  },
];
