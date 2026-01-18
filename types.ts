
export interface Experience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface LeadershipImpact {
  role: string;
  period?: string;
  organization: string;
  achievements: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Achievement {
  title: string;
  description: string;
}

export interface Project {
  title: string;
  tagline: string;
  steps: string[];
  outcome: string;
}

export interface BlogPost {
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
  link: string;
  fullContent?: string;
  image?: string;
}

export interface TalkShow {
  title: string;
  guest?: string;
  image: string;
  category: string;
  description: string;
}
