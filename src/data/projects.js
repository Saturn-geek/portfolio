// All project content lives here. To add a project, add an object to this list.
//
// title     Project name
// featured  true = shown as the big full-width project (use for one project)
// category  Short type, e.g. "Web app", "Case study"
// year      Year shown on the card
// status    e.g. "In progress", or "" to hide the label
// hook      One-line description
// tags      Tech or tools used
// flow      Optional: steps for the featured project's diagram
// image     Path to a screenshot in /public (e.g. "/images/1942-district.webp"), or null to show a designed cover
// imageAlt  Describe what the screenshot shows (required when image is set)
// icon      Cover icon when there's no screenshot: "bag", "music", "pen" or "network"

export const projects = [
  {
    title: '1942 District',
    featured: true,
    category: 'Web app',
    year: 2026,
    status: 'In progress',
    hook: 'A discreet e-commerce store for a Nigerian brand, with WhatsApp ordering, a PHP and MySQL backend, and a homepage under 150 KB for slow mobile data.',
    tags: ['HTML', 'CSS', 'JS', 'PHP', 'MySQL'],
    flow: ['Shop', 'WhatsApp order', 'PHP API', 'MySQL', 'Admin'],
    image: null,
    imageAlt: '',
    icon: 'bag',
  },
  {
    title: 'Music App',
    category: 'Mobile app',
    year: 2026,
    status: 'In progress',
    hook: 'A music streaming app for Android and iOS, built with Flutter from my own Figma designs.',
    tags: ['Flutter'],
    image: null,
    imageAlt: '',
    icon: 'music',
  },
  {
    title: 'Music App UI/UX',
    category: 'Case study',
    year: 2026,
    status: 'In progress',
    hook: '20+ screens, a clickable prototype and a full design system for a music streaming app, inspired by Spotify and Apple Music.',
    tags: ['Figma'],
    image: null,
    imageAlt: '',
    icon: 'pen',
  },
  {
    title: 'Yam Quality Classification',
    category: 'AI / Machine Learning',
    year: 2025,
    status: 'Completed',
    hook: 'A neural network in Python and MATLAB that sorts yam tubers from images as good, bad or broken.',
    tags: ['Python', 'MATLAB', 'Machine Learning', 'Image Processing'],
    image: null,
    imageAlt: '',
    icon: 'network',
  },
]
