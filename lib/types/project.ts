export type ProjectCategory = "saas" | "b2b-integration" | "ai-automation";

export type ProjectContext = "freelance-client" | "personal-lab";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  context: ProjectContext;
  featured: boolean;
  architectureHighlights: string[];
  stack: string[];
  status: "in-progress" | "planned" | "live";
  repoUrl?: string;
  liveUrl?: string;
  caseStudyHref?: string;
}
