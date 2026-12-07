// Used for structured data. Only facts Aayush has stated on the site.
export const person = {
  '@type': 'Person',
  '@id': 'https://aayushict.space/#aayush',
  name: 'Aayush Namdev',
  url: 'https://aayushict.space',
  image: 'https://aayushict.space/og-default-v2.png',
  sameAs: ['https://www.instagram.com/aayush_ict/', 'https://x.com/AayushICT', 'https://substack.com/@aayushnamdev', 'https://t.me/notiltroom'],
} as const;

// Where to find Aayush. Used by the footer and the About page.
export const social = [
  { label: 'Instagram', handle: '@aayush_ict', href: 'https://www.instagram.com/aayush_ict/' },
  { label: 'X', handle: '@AayushICT', href: 'https://x.com/AayushICT' },
  { label: 'Substack', handle: '@aayushnamdev', href: 'https://substack.com/@aayushnamdev' },
  { label: 'Telegram', handle: 'No Tilt Room', href: 'https://t.me/notiltroom' },
] as const;

// Telegram channel. Also in `social` above (rail, footer, about). Used by name on /confirmed and in the style test email.
export const telegram = { label: 'Telegram', name: 'No Tilt Room', href: 'https://t.me/notiltroom' };

// Discord invite. The one place to change it. /join (and /discord) send people here.
// Made from #welcome (never archive it). Invite must point to a channel @everyone can see, or Discord shows "expired".
export const discord = { name: 'No Tilt Room', code: 'XeT8RC3psV', href: 'https://discord.com/invite/XeT8RC3psV' };

export const site = {
  name: 'aayushict',
  url: 'https://aayushict.space',
  tagline: "Know what's priced in. Trade what changes.",
  ogAlt: 'Aayush Namdev. I trade Nasdaq futures from India. My payouts are shown with proof.',
  signOff: 'Not advice. Stop loss on.',
  footerLine: 'Not a signal service. Not advice. Stop loss on.',
  // Lean launch: only pages that are real. Add Macro, Learn, Journal, Watch back when each has content.
  // Header: About only, plus the Follow button. The rest live in the footer (brief: 00-strategy/homepage-spec-2026-10.md).
  nav: [{ label: 'About', href: '/about' }],
  footerNav: [
    { label: 'Start here', href: '/start-here' },
    { label: 'About', href: '/about' },
    { label: 'Learn', href: '/learn' },
    { label: 'Journal', href: '/journal' },
    { label: 'How I trade', href: '/how-i-trade' },
    { label: 'Trading style test', href: '/test' },
  ],
  // Paths of pages that exist but are not ready. They get noindex and stay out of the sitemap.
  // Add a path while building a new page, remove it when the page is real. /confirmed stays here on purpose.
  pending: ['/confirmed', '/join'] as string[], // /confirmed is real but noindex: it is only for people who just confirmed
  legal: [
    { label: 'Disclosure', href: '/disclosure' },
    { label: 'Disclaimer', href: '/disclaimer' },
    { label: 'Privacy', href: '/privacy' },
  ],
} as const;
