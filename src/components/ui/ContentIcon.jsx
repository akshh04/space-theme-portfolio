import React from 'react';
import { Orbit, Radio, BookOpen, Mic, Telescope, GraduationCap, BarChart3, Users, Globe, FlaskConical } from 'lucide-react';

const icons = {
  'sample-data-dashboard': Telescope,
  'sample-research-project': Orbit,
  'sample-conference-talk': Mic,
  'sample-literature-review': BookOpen,
  'sample-rnd-internship': Radio,
  'sample-research-internship': Orbit,
  'sample-certificate': BarChart3,
  'sample-course': Telescope,
  'sample-training': GraduationCap,
  'sample-workshop': FlaskConical,
  'sample-conference': Mic,
  'sample-outreach': FlaskConical,
  'sample-club': Users,
  'sample-network': Globe,
};

export default function ContentIcon({ id, education = false }) {
  const Icon = education ? GraduationCap : icons[id] || Telescope;
  return <span className="content-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.6} /></span>;
}
