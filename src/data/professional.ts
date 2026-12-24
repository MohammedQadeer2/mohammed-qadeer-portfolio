import { Experience, Education, Skill } from "@/types";

export const experience: Experience[] = [
  {
    id: "exp-1",
    role: "Web Development Intern",
    company: "Labmentix Pvt Ltd",
    period: "April 2026 – June 2026",
    location: "Remote",
    description: [
      "Developed and maintained web applications using modern frameworks and technologies",
      "Collaborated with the development team on feature implementation and bug fixes",
      "Participated in code reviews and contributed to improving development practices",
    ],
    technologies: ["React", "JavaScript", "HTML/CSS", "Git"],
    certificatePath: "/certificates/Mohammed_Qadeer_mr0060195_96bae1_Certificate (1).pdf",
  },
];

export const education: Education[] = [
  {
    id: "edu-1",
    degree: "B.E. — Computer Science and Engineering",
    institution: "ISL Engineering College, Hyderabad",
    period: "2024–2028",
    focus: "CGPA: 8.5",
  },
  {
    id: "edu-2",
    degree: "Intermediate",
    institution: "Gowtham Junior College, Hyderabad",
    period: "2022–2024",
    focus: "91%",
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
