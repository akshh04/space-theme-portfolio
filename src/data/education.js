/*
 * `side` is derived from the index rather than stored per entry: hard-coding it
 * meant that inserting a new degree at the top silently put two cards on the
 * same side of the timeline until every following entry was edited by hand.
 */
const entries = [
  {
    id: 'current-degree',
    degree: 'M.Sc. Physics',
    institution: 'Your University',
    university: 'City, Country',
    period: 'Sep 2025 – Present',
    grade: 'In progress',
    ongoing: true,
    description:
      'Placeholder: describe your current programme and research focus in one or two sentences.',
    icon: '🔭',
    color: '#7c3aed',
  },
  {
    id: 'previous-degree',
    degree: 'B.Sc. Physics',
    institution: 'Your College',
    university: 'Awarding University',
    period: 'Aug 2021 – May 2024',
    grade: 'GPA 0.0 / 10',
    description:
      'Placeholder: summarise your specialisation, research experience, and notable coursework.',
    icon: '🎓',
    color: '#2563eb',
  },
  {
    id: 'higher-secondary',
    degree: 'Higher Secondary',
    institution: 'Your School',
    university: 'Examination Board',
    period: '2019 – 2021',
    grade: '00%',
    description:
      'Placeholder: subjects studied and anything relevant to your current field.',
    icon: '📚',
    color: '#06b6d4',
  },
];

export const education = entries.map((item, index) => ({
  ...item,
  side: index % 2 === 0 ? 'right' : 'left',
}));

/*
 * Short courses and professional training. Kept out of `education` so the
 * timeline stays a record of degrees — a six-month certificate rendered at the
 * same visual weight as a master's misrepresents both.
 *
 * Newest first, matching the education timeline's ordering. Every entry below
 * is a placeholder.
 */
export const certifications = [
  {
    id: 'sample-certificate',
    title: 'Data Analysis Certificate',
    issuer: 'Training Provider',
    period: 'Jan – Jun 2025',
    description:
      'Placeholder: what the course covered and how you use it in your work.',
    skills: ['SQL', 'Python', 'Data Visualization'],
    icon: '📊',
    color: '#06b6d4',
  },
  {
    id: 'sample-course',
    title: 'Course on Astronomy',
    issuer: 'Course Provider',
    period: 'Dec 2024',
    description:
      'Placeholder: a short description of the programme and its outcomes.',
    skills: ['Astrophysics Fundamentals', 'Observational Astronomy'],
    icon: '🌠',
    color: '#7c3aed',
  },
];

/*
 * Short courses and workshops that are not certificate-bearing in their own
 * right. Kept separate from `certifications` so the two render at different
 * weights — a two-day workshop and a month-long assessed course are not the
 * same claim.
 */
export const professionalDevelopment = [
  {
    id: 'sample-training',
    title: 'Online Training Program on Astrophysics',
    issuer: 'Institute Name',
    period: 'Dec 2023 – Jan 2024',
    detail: 'Placeholder: topics covered in this programme.',
    tags: ['General Relativity', 'Stellar Dynamics'],
    icon: '🎓',
    color: '#7c3aed',
  },
  {
    id: 'sample-workshop',
    title: 'Workshop on Cosmology',
    issuer: 'Institute Name',
    period: 'Jan 2024',
    detail: 'Placeholder: a short description of the workshop.',
    tags: ['Cosmology', 'Data Interpretation'],
    icon: '🔬',
    color: '#2563eb',
  },
];

/*
 * Networks and memberships. Rendered on the About page under the education
 * timeline — they say who the work is done alongside, which neither the
 * timeline nor the certificate cards record.
 */
export const memberships = [
  {
    id: 'sample-club',
    name: 'Astronomy Club Name',
    period: 'Jan 2024 – Present',
    location: 'City, Country',
    description:
      'Placeholder: what the group does and your involvement in it.',
    icon: '🔭',
    color: '#7c3aed',
  },
  {
    id: 'sample-network',
    name: 'Research Network Name',
    period: 'Jan 2025 – Present',
    location: 'Online',
    description:
      'Placeholder: a one- or two-sentence description of this network.',
    icon: '🌍',
    color: '#06b6d4',
  },
];

/*
 * Keep these counts in step with the data files: experience.js for
 * internships, completed entries in projects.js, and
 * certifications.length + professionalDevelopment.length for courses.
 */
export const stats = [
  { value: 2, suffix: '', label: 'Research Internships', icon: '🔬', showInHero: true },
  { value: 3, suffix: '', label: 'Research Projects', icon: '🌌', showInHero: true },
  { value: 4, suffix: '', label: 'Courses & Training', icon: '🎓' },
  { value: 0.0, suffix: '', label: 'GPA (placeholder)', icon: '⭐', isDecimal: true },
];
