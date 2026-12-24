import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "nexusai",
    title: "NexusAI",
    tagline: "Full-Stack Conversational Agent & RAG Platform",
    description:
      "Production-ready conversational AI platform featuring Retrieval-Augmented Generation (RAG) for context-aware responses. Built with modern full-stack architecture to deliver intelligent, scalable AI-powered conversations.",
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "OpenAI API",
      "Vector Databases",
      "React",
      "TypeScript",
      "PostgreSQL",
    ],
    highlights: [
      "Implemented RAG pipeline with document ingestion and semantic search",
      "Designed conversational flow with context management and memory",
      "Built RESTful API backend with FastAPI for real-time interactions",
      "Developed responsive frontend interface for chat and document management",
    ],
    year: "2024",
    status: "completed",
    images: [
      "/projects/nexusai-1.jpg",
      "/projects/nexusai-2.jpg",
      "/projects/nexusai-3.jpg",
    ],
    links: {
      live: "https://nexusai-31dk.onrender.com/",
      github: "https://github.com/MohammedQadeer2/NexusAI",
    },
  },
  {
    id: "help-me-buddy",
    title: "Help Me Buddy",
    tagline: "AI-Powered Service Marketplace",
    description:
      "Intelligent service marketplace platform leveraging AI to connect service providers with customers. Features smart matching algorithms, automated workflows, and real-time communication infrastructure.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "AI/ML APIs",
      "WebSockets",
      "Tailwind CSS",
    ],
    highlights: [
      "Architecting full-stack marketplace with AI-driven recommendation engine",
      "Building real-time messaging and notification system",
      "Implementing secure authentication and authorization flows",
      "Designing scalable database schema for multi-tenant architecture",
    ],
    year: "2024",
    status: "ongoing",
    images: [
      "/projects/help-me-buddy-1.jpg",
      "/projects/help-me-buddy-2.jpg",
    ],
    links: {
      live: "https://help-me-buddy.onrender.com/",
      github: "https://github.com/MohammedQadeer2/Help-Me-Buddy",
    },
  },
  {
    id: "ai-voice-assistant",
    title: "AI Voice-Enabled Virtual Assistant",
    tagline: "Intelligent Voice Interaction System",
    description:
      "Voice-activated virtual assistant capable of natural language understanding and task automation. Integrates speech recognition, natural language processing, and text-to-speech for seamless voice interactions.",
    technologies: [
      "Python",
      "Speech Recognition APIs",
      "NLP Models",
      "OpenAI Whisper",
      "Text-to-Speech",
      "FastAPI",
    ],
    highlights: [
      "Integrated speech-to-text and text-to-speech pipelines",
      "Developed intent recognition and entity extraction system",
      "Implemented context-aware conversation management",
      "Built modular architecture for extensible command handling",
    ],
    year: "2024",
    status: "completed",
    images: [
      "/projects/ai-voice-assistant-1.jpg",
      "/projects/ai-voice-assistant-2.jpg",
    ],
    links: {
      live: "https://virtual-assistant-55r7.onrender.com/",
      github: "https://github.com/MohammedQadeer2/AI-Voice-Assistant",
    },
  },
  {
    id: "ai-data-analyst",
    title: "AI Data Analyst Dashboard",
    tagline: "Automated Data Analysis & Visualization",
    description:
      "Intelligent dashboard that automates data analysis workflows using AI. Generates insights, visualizations, and reports from raw data through natural language queries and automated pattern recognition.",
    technologies: [
      "Python",
      "Pandas",
      "Machine Learning",
      "LLM APIs",
      "React",
      "D3.js",
      "FastAPI",
      "PostgreSQL",
    ],
    highlights: [
      "Built natural language interface for querying complex datasets",
      "Implemented automated insight generation using machine learning",
      "Designed interactive visualization components for data exploration",
      "Created data pipeline for cleaning, processing, and analysis",
    ],
    year: "2023",
    status: "completed",
    images: [
      "/projects/ai-data-analyst-1.jpg",
    ],
    links: {
      github: "https://github.com/MohammedQadeer2/AI-Data-Analyst",
    },
  },
];
