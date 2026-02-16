
export interface Skill {
  subject: string;
  A: number;
  fullMark: number;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  image: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface BioData {
  name: string;
  role: string;
  location: string;
  summary: string;
  skills: Skill[];
  experience: {
    company: string;
    position: string;
    period: string;
    description: string;
  }[];
}
