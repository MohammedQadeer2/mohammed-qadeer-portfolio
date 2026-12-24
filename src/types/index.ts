export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  highlights: string[];
  year: string;
  status: "ongoing" | "completed";
  images?: string[]; // Array of image paths for carousel
  links?: {
    live?: string;
    github?: string;
    demo?: string;
  };
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string[];
  technologies?: string[];
  certificatePath?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location?: string;
  focus?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  type: string;
  date?: string;
  certificatePath: string;
  thumbnailPath?: string;
}
