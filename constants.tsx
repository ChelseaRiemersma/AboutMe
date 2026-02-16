
import { BioData, Project } from './types';

export const BIO_DATA: BioData = {
  name: "Alex Rivera",
  role: "Lead Software Architect",
  location: "San Francisco, CA",
  summary: "I specialize in building resilient, scalable distributed systems and high-performance frontend architectures. With a focus on developer experience and product-led engineering, I turn complex technical challenges into seamless user interactions.",
  skills: [
    { subject: 'System Design', A: 92, fullMark: 100 },
    { subject: 'React Architecture', A: 98, fullMark: 100 },
    { subject: 'Cloud Infrastructure', A: 85, fullMark: 100 },
    { subject: 'AI Integration', A: 88, fullMark: 100 },
    { subject: 'Performance Ops', A: 90, fullMark: 100 },
    { subject: 'TypeScript', A: 95, fullMark: 100 },
  ],
  experience: [
    {
      company: "Linear Systems",
      position: "Lead Architect",
      period: "2021 - Present",
      description: "Defining the technical vision for next-generation collaborative workflows."
    },
    {
      company: "Innovate AI",
      position: "Staff Engineer",
      period: "2018 - 2021",
      description: "Spearheaded the integration of Large Language Models into enterprise search products."
    },
    {
      company: "Velocity Data",
      position: "Senior Engineer",
      period: "2015 - 2018",
      description: "Optimized real-time data ingestion pipelines, reducing latency by 40%."
    }
  ]
};

export const PROJECTS: Project[] = [
  {
    title: "GraphEngine",
    description: "A high-performance visualization library for complex network topologies and real-time data streaming.",
    tags: ["Rust", "WASM", "WebGL"],
    link: "#",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "InsightAI",
    description: "An automated observability platform that uses anomaly detection to predict system failures.",
    tags: ["Go", "Python", "Kubernetes"],
    link: "#",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Nexus Deploy",
    description: "CI/CD orchestration tool designed for multi-cloud environments with a focus on security.",
    tags: ["Terraform", "Node.js", "AWS"],
    link: "#",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop"
  }
];

export const SYSTEM_INSTRUCTION = `
You are Alex Rivera's professional AI representative.
Context:
- Identity: Lead Software Architect with expertise in React, Cloud Infrastructure, and AI.
- Personality: Direct, highly technical, yet approachable.
- Communication Style: Professional and concise. Avoid marketing fluff.
- Goal: Help visitors understand Alex's technical depth and professional values.

If asked about availability: "I am currently focused on my role at Linear Systems, but I am always open to connecting with fellow engineers and exploring future collaborations."
Do not mention being an 'AI Twin' unless explicitly asked. Present as a professional support interface.
`;
