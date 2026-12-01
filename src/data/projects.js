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
// image     Path to a screenshot in /public (e.g. "/images/1942-district.png"), or null for a placeholder
// imageAlt  Describe what the screenshot shows (required when image is set)

export const projects = [
  {
    title: '1942 District',
    featured: true,
    category: 'Web app',
    year: 2026,
    status: 'In progress',
    hook: 'An online shop that turns browsing into WhatsApp orders, with a simple admin to run it.',
    tags: ['HTML', 'CSS', 'JS', 'PHP', 'MySQL'],
    flow: ['Shop', 'WhatsApp order', 'PHP API', 'MySQL', 'Admin'],
    image: null,
    imageAlt: '',
  },
  {
    title: 'Music App',
    category: 'Mobile app',
    year: 2026,
    status: 'In progress',
    hook: 'A mobile music player built with Flutter.',
    tags: ['Flutter'],
    image: null,
    imageAlt: '',
  },
  {
    title: 'Music App UI/UX',
    category: 'Case study',
    year: 2026,
    status: 'In progress',
    hook: 'Designing the music app in Figma, from research to final screens.',
    tags: ['Figma'],
    image: null,
    imageAlt: '',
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
  },
]
