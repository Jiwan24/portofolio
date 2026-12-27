export type ProjectCategory =
  | "Backend Development"
  | "Web Application"
  | "Full-Stack Development";

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectImplementation {
  title: string;
  description: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  label: string;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  features: ProjectFeature[];
  responsibilities: string[];
  technicalImplementation: ProjectImplementation[];
  challenges: ProjectChallenge[];
  screenshots: ProjectScreenshot[];
  technologies: string[];
  category: ProjectCategory;
  thumbnail: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  role: string;
}

export type ProjectCardData = Pick<
  Project,
  | "id"
  | "title"
  | "slug"
  | "description"
  | "technologies"
  | "category"
  | "thumbnail"
  | "githubUrl"
  | "demoUrl"
  | "featured"
>;
