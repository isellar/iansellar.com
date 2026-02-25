/**
 * TypeScript types for project portfolio data
 * Mirrors the structure of content/projects.json
 */

/**
 * Link to project resource (GitHub, live site, etc.)
 */
export interface ProjectLink {
  /** Label for the link */
  label: 'GitHub' | 'Live Site' | 'Demo' | 'Documentation';
  /** URL to the resource */
  url: string;
}

/**
 * Portfolio project entry
 *
 * Represents a single project in the portfolio
 */
export interface Project {
  /** Unique identifier (lowercase, hyphenated, no spaces) */
  id: string;
  /** Project title (2-5 words) */
  title: string;
  /** Brief description (1-2 sentences) */
  description: string;
  /** Technologies used (3-5 main technologies) */
  technologies: string[];
  /** Whether to feature on homepage (limit to 3-4) */
  featured: boolean;
  /** Links to project resources (GitHub, live site, etc.) */
  links: ProjectLink[];
  /** Project creation date (ISO format: YYYY-MM) */
  date?: string;
  /** Optional image path for project thumbnail */
  image?: string;
}

/**
 * Projects data container
 *
 * Root structure for projects.json
 *
 * @example
 * const projects: ProjectsData = {
 *   projects: [
 *     {
 *       id: "ai-resume-builder",
 *       title: "AI Resume Builder",
 *       description: "Tool to generate resumes using AI",
 *       technologies: ["React", "TypeScript", "OpenAI"],
 *       featured: true,
 *       links: [
 *         { label: "GitHub", url: "https://github.com/..." }
 *       ],
 *       date: "2024-01"
 *     }
 *   ]
 * }
 */
export interface ProjectsData {
  /** Array of portfolio projects */
  projects: Project[];
}

/**
 * Filtered projects for display
 *
 * Used when filtering projects by technology or featured status
 */
export interface FilteredProjects {
  /** Filtered projects */
  projects: Project[];
  /** Available technologies across all projects */
  technologies: string[];
  /** Count of projects */
  total: number;
}
