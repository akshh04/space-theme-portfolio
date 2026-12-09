/*
 * Work experience — roles held, not work produced.
 *
 * This used to be mixed into src/data/projects.js: the radio-astronomy R&D
 * internship sat in the Projects grid alongside a literature review and a
 * conference talk, so a reader had no way to tell which entries were paid
 * positions and which were pieces of work. The two are separate sections now,
 * and the rule for which file an entry belongs in is simply whether it names
 * an employer.
 *
 * Entries are shaped for src/components/ui/ProjectCard.jsx, which both
 * sections render: `subtitle` and `highlights` are the two fields a role uses
 * and a project does not. `shortDesc` is what the card face shows and
 * `highlights` is what the dialog opens to — a role has no `fullDesc`, since
 * the bullets are the description.
 *
 * Newest first, matching the education timeline's ordering.
 */
export const experience = [
  {
    id: 'sample-rnd-internship',
    title: 'R&D Intern — Radio Astronomy Instrumentation',
    subtitle: 'Company or Lab Name',
    period: 'Jan – Jun 2025',
    type: 'Industry R&D · City, Country',
    shortDesc:
      'Placeholder: one sentence on the role, shown on the card face.',
    highlights: [
      'Placeholder: a concrete contribution you made in this role.',
      'Placeholder: a second contribution, ideally with a measurable result.',
      'Placeholder: tools, methods, or teams you worked with.',
    ],
    tags: ['RF Systems', 'Instrumentation', 'Field Testing'],
    icon: '📻',
    color: '#06b6d4',
    status: 'completed',
  },
  {
    id: 'sample-research-internship',
    title: 'Research Internship in Astrophysics',
    subtitle: 'Institute Name',
    period: 'Jun – Jul 2024',
    type: 'Research Internship · City, Country',
    shortDesc:
      'Placeholder: one sentence summarising the research project.',
    highlights: [
      'Placeholder: what you investigated.',
      'Placeholder: how you approached it.',
      'Placeholder: what you produced or presented.',
    ],
    tags: ['Black Holes', 'Literature Review', 'Scientific Writing'],
    icon: '🕳️',
    color: '#7c3aed',
    status: 'completed',
  },
];

/*
 * Conferences and seminars. They sit under the experience section rather than
 * in Projects because what is being recorded is attendance and delivery — a
 * date and a venue — not a body of work.
 */
export const conferences = [
  {
    id: 'sample-conference',
    name: 'Annual Astronomy Conference',
    venue: 'Host Institution, City',
    period: 'May 2025',
    role: 'Oral presentation',
    description:
      'Placeholder: the talk you gave and what it covered.',
    tags: ['Exoplanets', 'Oral Presentation'],
    icon: '🎤',
    color: '#7c3aed',
  },
  {
    id: 'sample-outreach',
    name: 'Science Open Day',
    venue: 'Host Institution, City',
    period: 'Mar 2024',
    role: 'Attended',
    description:
      'Placeholder: a short description of the event.',
    tags: ['Outreach'],
    icon: '🔬',
    color: '#06b6d4',
  },
];
