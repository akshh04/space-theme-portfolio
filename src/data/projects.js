/*
 * Work produced — research projects, papers, and talks.
 *
 * Roles held live in src/data/experience.js. Every entry below is a
 * placeholder: replace the text, links, and images with your own work.
 *
 * `preview: 'app'` shows a screenshot card; supply `images` for it. Other
 * preview kinds ('matter', 'talk', 'paper') render a text brief from
 * src/components/ui/ProjectPreview.jsx. An optional `demo` adds a recorded
 * video: { src, poster, posterAlt, captions, steps }.
 */
export const projects = [
  {
    id: 1,
    slug: 'sample-data-dashboard',
    featured: true,
    title: 'Sample Data Dashboard',
    preview: 'app',
    images: {
      card: { src: '/previews/sample-app-card.jpg', alt: 'Placeholder screenshot of a data dashboard with filters and a bar chart', width: 1280, height: 900, caption: 'Placeholder screenshot · replace with your own' },
      full: { src: '/previews/sample-app-full.jpg', alt: 'Placeholder full-size screenshot of a data dashboard', width: 1440, height: 1000 },
      annotations: ['Filter the dataset', 'Compare results'],
    },
    contribution: { scope: 'Application development', role: 'Developer & data analyst', deliverable: 'Interactive dashboard' },
    summary: { aim: 'Placeholder: the problem this project addresses.', contribution: 'Placeholder: what you built or did.', outcome: 'Placeholder: the result or deliverable.' },
    period: 'Jan – Mar 2025',
    type: 'Python / Data Science — live web application',
    link: 'https://example.com/',
    source: 'https://github.com/your-username/your-project',
    result: 'Placeholder: one headline result.',
    overview: 'Placeholder: a two-sentence overview of the project and your part in it.',
    linkLabel: 'Open the application',
    shortDesc: 'Placeholder: a one-sentence description shown on the project card.',
    fullDesc: 'Placeholder: a longer technical description of the data sources, methods, validation, and presentation of the project.',
    highlights: [
      'Placeholder: data ingestion or collection method.',
      'Placeholder: analysis or modelling approach.',
      'Placeholder: how the results were validated.',
      'Placeholder: how the results are presented to users.',
    ],
    tags: ['Python', 'Plotly', 'Data Viz'],
    /*
     * green-600, not green-500. Green is the most luminous of the accents, so
     * the light theme's .tag-chip mix (72% toward black) left #22c55e chip
     * text at 4.04:1 on #fafafa — under the 4.5:1 floor, where every other
     * project colour clears it comfortably. This measures 5.07:1.
     */
    color: '#16a34a',
    icon: '🛰️',
    status: 'completed',
  },
  {
    id: 2,
    slug: 'sample-research-project',
    title: 'Sample Research Project',
    result: 'Placeholder: the main finding.',
    overview: 'Placeholder: an overview of the research question and approach.',
    preview: 'matter',
    contribution: { scope: 'Independent research', role: 'Researcher', deliverable: 'Theoretical synthesis' },
    summary: { aim: 'Placeholder: research aim.', contribution: 'Placeholder: your contribution.', outcome: 'Placeholder: outcome.' },
    period: 'Jun – Jul 2024',
    type: 'Independent Research',
    shortDesc: 'Placeholder: a one-sentence description of the research.',
    fullDesc: 'Placeholder: a longer description of the background, methods, and conclusions.',
    tags: ['Dark Matter', 'Cosmology', 'Research'],
    color: '#7c3aed',
    icon: '🌌',
    status: 'completed',
  },
  {
    id: 3,
    slug: 'sample-conference-talk',
    title: 'Sample Conference Talk',
    result: 'Placeholder: where and when it was presented.',
    overview: 'Placeholder: what the talk covered.',
    preview: 'talk',
    contribution: { scope: 'Research presentation', role: 'Presenter', deliverable: 'Conference talk' },
    summary: { aim: 'Placeholder: the question the talk addresses.', contribution: 'Placeholder: what you prepared.', outcome: 'Placeholder: where it was delivered.' },
    period: 'May 2025',
    type: 'Research Presentation',
    shortDesc: 'Placeholder: a one-sentence description of the talk.',
    fullDesc: 'Placeholder: a longer description of the talk and its reception.',
    tags: ['Exoplanets', 'Astrobiology', 'Conference Talk'],
    color: '#2563eb',
    icon: '🪐',
    status: 'completed',
  },
  {
    id: 4,
    slug: 'sample-literature-review',
    title: 'Sample Literature Review',
    result: 'Placeholder: what the review produced.',
    overview: 'Placeholder: the scope of the review.',
    preview: 'paper',
    contribution: { scope: 'Literature review', role: 'Researcher & writer', deliverable: 'Research paper' },
    summary: { aim: 'Placeholder: review aim.', contribution: 'Placeholder: your contribution.', outcome: 'Placeholder: outcome.' },
    period: 'Jan – Apr 2024',
    type: 'Research Paper',
    shortDesc: 'Placeholder: a one-sentence description of the review.',
    fullDesc: 'Placeholder: a longer description of the sources reviewed and the conclusions drawn.',
    tags: ['Literature Review', 'Research Paper', 'Academic Writing'],
    color: '#06b6d4',
    icon: '📡',
    status: 'completed',
  },
];
