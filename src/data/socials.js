import { Github, Instagram, Linkedin } from 'lucide-react';

// Contact cards and footer links must always point to the same profiles.
// Placeholder handles: replace each with your own profile, or remove the entry.
export const socials = [
  { icon: Linkedin, label: 'LinkedIn', handle: 'in/your-handle', href: 'https://www.linkedin.com/in/your-handle/', desc: 'Professional profile' },
  { icon: Github, label: 'GitHub', handle: '@your-username', href: 'https://github.com/your-username', desc: 'Code & repositories' },
  { icon: Instagram, label: 'Instagram', handle: '@your-handle', href: 'https://www.instagram.com/your-handle/', desc: 'Private personal profile', privateProfile: true },
];
