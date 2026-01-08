export interface TimelineItem {
  title: string;
  location: string;
  date: string;
  description: string;
  achievements?: string[];
}

export interface Skill {
  name: string;
  level: number;
  icon: any;
  description: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  date: string;
  technologies: string[];
  features: string[];
  demoUrl: string;
  githubUrl: string;
  challenges?: string;
  screenshots?: string[];
}