export type StrapiImage = {
  url: string;
  alternativeText?: string | null;
};

export type Project = {
  id: number;
  documentId: string;
  title: string;
  description: string;
  techStack: string[];
  githubLink: string;
  liveLink?: string | null;
  image?: StrapiImage | null;
};

export type BlogPost = {
  id: number;
  documentId: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  publishedDate: string;
};

export type Skill = {
  id: number;
  documentId: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  percentage: number;
};

export type Experience = {
  id: number;
  documentId: string;
  role: string;
  company: string;
  startDate: string;
  endDate?: string | null;
  description: string;
};

type StrapiListResponse<T> = {
  data: T[];
};

export type { StrapiListResponse };
