export interface SectionMeta {
  id: string;
  kicker: string;   // "01 / Experience"
  title: string;
}

export interface Fact {
  value: string;
  label: string;
}

export interface Job {
  id: string;
  role: string;
  company: string;
  location: string;
  dates: string;
  summary: string;
  bullets: string[];
  tools: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface Project {
  id: string;
  eyebrow: string;
  title: string;
  problem: string;
  description: string;
  result: string;
  tech: string[];
  href?: string;
  repo?: string;
}

export interface Profile {
  name: string;
  initials: string;
  role: string;
  headline: { lead: string; emphasis: string };
  value: string;
  bio: string;
  location: string;
  availability: string;
  email: string;
  linkedin: string;
  github: string;
  cv: string;
  portrait: { src: string; alt: string };
  heroNote: string;
  facts: Fact[];
  sections: Record
    "experience" | "skills" | "projects" | "education" | "beyond" | "contact",
    SectionMeta
  >;
  experience: Job[];
  skills: SkillGroup[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  thesis: string;
  openSource: string;
  contact: { eyebrow: string; headlineLead: string; headlineEmphasis: string };
  footerNote: string;
}