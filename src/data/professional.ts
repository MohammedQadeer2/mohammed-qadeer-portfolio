import { Experience, Education, Skill } from "@/types";

export const experience: Experience[] = [
  // Note: Placeholder structure. Replace with actual professional experience.
  {
    id: "exp-1",
    role: "AI/ML Engineer",
    company: "[Company Name]",
    period: "[Start Date] - Present",
    description: [
      "Develop and deploy production AI/ML systems and backend infrastructure",
      "Design and implement scalable APIs and data pipelines",
      "Collaborate with cross-functional teams on AI-powered features",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
  },
];

export const education: Education[] = [
  // Note: Placeholder structure. Replace with actual education details.
  {
    id: "edu-1",
    degree: "Bachelor of Science in Computer Science",
    institution: "[University Name]",
    period: "[Start Year] - [End Year]",
    focus: "Artificial Intelligence and Software Engineering",
  },
];

export const skills: Skill[] = [
  {
    category: "AI & Machine Learning",
    items: [
      "LangChain",
      "RAG Systems",
      "OpenAI API",
      "NLP",
      "Machine Learning",
      "Vector Databases",
      "Model Fine-tuning",
    ],
  },
  {
    category: "Backend Development",
    items: [
      "Python",
      "FastAPI",
      "Node.js",
      "RESTful APIs",
      "GraphQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
    ],
  },
  {
    category: "Frontend Development",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "State Management",
      "Responsive Design",
    ],
  },
  {
    category: "DevOps & Cloud",
    items: [
      "Docker",
      "AWS",
      "CI/CD",
      "GitHub Actions",
      "Linux",
      "Nginx",
      "System Architecture",
    ],
  },
  {
    category: "Tools & Practices",
    items: [
      "Git",
      "Agile/Scrum",
      "System Design",
      "API Design",
      "Testing",
      "Documentation",
      "Code Review",
    ],
  },
];
