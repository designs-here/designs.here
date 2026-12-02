// What each design page is called in a search result. The page itself keeps the
// design's own name; this is the longer title people actually type into a search.
import type { Design } from './designs';

const titles: Record<string, string> = {
  button: 'Tactile button in React, HTML and CSS',
  'rim-button': 'Glossy 3D button in CSS and React',
  'glow-button': 'Glow button in CSS and React',
  'dither-button': 'Dither effect button in CSS and React',
  'notch-toolbar': 'Floating notch toolbar in React and CSS',
  'status-island': 'Dynamic island status pill in React and CSS',
  toggle: 'Toggle switch in CSS and React',
  'segmented-control': 'iOS-style segmented control in React and CSS',
  dock: 'macOS-style dock in React and CSS',
  spinner: 'Loading spinner in CSS and React',
  skeleton: 'Skeleton loader in CSS and React',
  'progress-bar': 'Progress bar in CSS and React',
  'dot-matrix': 'Dot matrix loader animation in CSS and React',
  'dither-wave': 'Dither effect background in CSS and React',
  'dither-hero': 'Dither effect hero section in React and HTML',
  'ascii-background': 'ASCII animated background in React and HTML',
  'ascii-clouds': 'ASCII art background from a photo, in React',
  'grain-sky': 'Grainy night sky background in CSS and React',
  'film-bloom': 'Film grain background in CSS and React',
  'ascii-moon': 'ASCII art moon background in React',
  'ascii-wave': 'ASCII art wave background in React',
  'ascii-city': 'ASCII art city background in React',
  'grain-dunes': 'Grainy desert background in CSS and React',
  'grain-sea': 'Grainy night sea background in CSS and React',
  'grain-meadow': 'Grainy meadow background in CSS and React',
  'film-coast': 'Film grain coast background in CSS and React',
  'film-citrus': 'Film grain citrus background in CSS and React',
  'film-dusk': 'Film grain sunset background in CSS and React',
  'ribbon-glow': 'Animated gradient background, a WebGL shader',
  'code-diff': 'Animated code diff viewer in React and HTML',
  'code-card': 'OTP verification code input in React and HTML',
  'command-bar': 'Command bar UI in React and HTML',
  'sign-in': 'Login page design in React and HTML',
  'sign-in-card': 'Sign-in card: login form design in React and HTML',
  'invite-modal': 'Invite modal design in React and HTML',
  hero: 'Hero section with nav in React and HTML',
  'hero-grid': 'Hero section with grid and glow in React and HTML',
  pricing: 'Pricing table in React and HTML',
  'feature-grid': 'Feature grid section in React and HTML',
  'review-wall': 'Testimonial wall in React and HTML',
  'review-marquee': 'Scrolling testimonial wall in React and CSS',
  'bento-grid': 'Bento grid in React, HTML and CSS',
  'bento-glow': 'Bento grid in React and HTML, lit from below',
  'footer-glow': 'Footer design with glow in React and HTML',
  'closing-footer': 'Website footer design in React and HTML',
  portfolio: 'Portfolio website template in React and HTML',
  dashboard: 'Dashboard UI design in React and HTML',
  'ai-chat': 'AI chat interface in React and HTML',
  'ai-home': 'AI assistant start screen in React and HTML',
  'wallet-scene': 'Wallet widgets over a photo hero in React and HTML',
  'held-folder': 'Folder held by a hand hero in React and HTML',
  'prompt-box': 'AI prompt input box in React and CSS',
  'ai-orb': 'Animated AI orb in React and CSS',
  'finance-dashboard': 'Finance dashboard template in React and HTML',
  'dashboard-sidebar': 'Dashboard sidebar in React and HTML',
  'card-stack': 'Card stack animation in React and CSS',
  'glass-card-marquee': 'Glass card marquee in React and CSS',
  'email-welcome': 'Welcome email template in HTML',
  'email-receipt': 'Receipt email template in HTML',
  'email-sign-in': 'Sign-in email template in HTML',
};

export function searchTitle(design: Design): string {
  if (titles[design.slug]) return titles[design.slug];
  if (design.group === 'Emails') return `${design.name}: HTML email template`;
  return `${design.name} in React and HTML`;
}

export function searchDescription(design: Design): string {
  const ending = design.pro
    ? 'Code in React and HTML, with designs.here Pro.'
    : design.group === 'Emails'
      ? 'Free code to copy.'
      : 'Free code in React, HTML and Figma.';
  return `${design.description} ${ending}`;
}
