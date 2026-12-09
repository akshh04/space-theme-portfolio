import { OWNER_EMAIL } from './contact.js';
import { assistantSources } from './assistantPolicy.js';
import { skillCategories } from '../data/skills.js';
import { projects } from '../data/projects.js';
import { education } from '../data/education.js';
import { site } from '../config/site.js';

const source = (...ids) => assistantSources.filter(item => ids.includes(item.id));
const programming = skillCategories.find(item => item.id === 'programming');
const featured = projects.find(item => item.featured) || projects[0];
const currentStudy = education.find(item => item.ongoing) || education[0];
const name = site.firstName;

// Verified shortcuts work without a model request and use the same public data.
export const assistantStarters = [
  { id: 'contact', title: 'Get in touch', label: `How can I contact ${name}?`, icon: 'mail',
    answer: { text: `You can email ${name} at ${OWNER_EMAIL}, or use the contact form on this website. About and Contact offer a generated portfolio CV, not the original CV. Request the original by email or through “Request original CV” in the contact section.`, sources: source('contact') } },
  { id: 'research', title: 'Research interests', label: `What does ${name} research?`, icon: 'telescope',
    answer: { text: `${name}'s research interests include ${site.interests.join(', ').toLowerCase()}. Current study: ${currentStudy.degree} at ${currentStudy.institution}.`, sources: source('about', 'experience') } },
  { id: 'projects', title: 'Explore the work', label: `What has ${name} built?`, icon: 'orbit',
    answer: { text: `${featured.title}: ${featured.shortDesc} The portfolio lists ${projects.length} projects in total.`, sources: source('projects', featured.slug) } },
  { id: 'skills', title: 'Tools & skills', label: `Which tools does ${name} use?`, icon: 'code',
    answer: { text: `Programming and data skills include ${programming.skills.map(item => item.name).join(', ')}.`, sources: source('skills') } },
  { id: 'background', title: 'Academic background', label: `What is ${name}’s background?`, icon: 'graduation',
    answer: { text: education.filter(item => item.id === 'current-degree' || item.id === 'previous-degree').map(item => `${item.degree}, ${item.institution} (${item.period}${item.grade ? `, ${item.grade}` : ''}).`).join(' '), sources: source('about', 'experience') } },
  { id: 'collaborate', title: 'Work together', label: `Can I collaborate with ${name}?`, icon: 'collaborate',
    answer: { text: `${name} welcomes collaboration ideas. Email ${OWNER_EMAIL} with your project, the kind of contribution you have in mind, and your timeline, and ask to confirm current availability.`, sources: source('contact', 'experience') } },
];
