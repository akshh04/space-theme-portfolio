import { OWNER_EMAIL } from './contact.js';
import { site } from '../config/site.js';

export const ORIGINAL_CV_EMAIL = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent('Original CV request')}&body=${encodeURIComponent(`Hi ${site.firstName}, I'd like to request your original CV.`)}`;

export const PUBLIC_CV = {
  href: `/${site.cvFilename}`,
  filename: site.cvFilename,
  label: 'View portfolio CV',
};
