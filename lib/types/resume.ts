/**
 * TypeScript types for resume data
 * Mirrors the structure of content/resume.json
 */

/**
 * Personal contact information and overview
 */
export interface PersonalInfo {
  /** Full name */
  name: string;
  /** Professional title/role */
  title: string;
  /** Location (city, state) */
  location: string;
  /** Professional summary/tagline */
  summary: string;
  /** Links to social profiles */
  links: {
    /** LinkedIn profile URL (short format: linkedin.com/in/username) */
    linkedin: string;
    /** GitHub profile URL (short format: github.com/username) */
    github: string;
  };
}

/**
 * Work experience entry
 */
export interface Experience {
  /** Company name */
  company: string;
  /** Job title/position */
  position: string;
  /** Work location (Remote, City, State, etc.) */
  location: string;
  /** Start date (format: "Month Year", e.g., "January 2024") */
  startDate: string;
  /** End date (format: "Month Year" or "Present") */
  endDate: string;
  /** One-line description of role */
  description: string;
  /** Key accomplishments (3-5 bullet points) */
  highlights: string[];
  /** Technologies used in role */
  technologies: string[];
}

/**
 * Skills grouped by category
 */
export interface Skills {
  /** Technical and domain skills */
  technical: string[];
  /** Soft skills and practices */
  soft: string[];
  /** Programming languages and frameworks */
  languages: string[];
}

/**
 * Education entry
 */
export interface Education {
  /** School/University name */
  school: string;
  /** Degree and major */
  degree: string;
  /** Graduation year */
  year: number;
}

/**
 * Volunteer work entry
 */
export interface VolunteerWork {
  /** Organization name */
  organization: string;
  /** Position/role title */
  position: string;
  /** Start date (format: "Month Year") */
  startDate: string;
  /** End date (format: "Month Year" or "Present") */
  endDate: string;
  /** Description of volunteer work */
  description: string;
}

/**
 * Complete resume data structure
 *
 * This interface defines the complete structure of resume.json
 *
 * @example
 * const resume: Resume = {
 *   personal: { name: "Ian Sellar", ... },
 *   experience: [ { company: "...", ... } ],
 *   skills: { technical: [...], soft: [...], languages: [...] },
 *   education: [ { school: "...", ... } ],
 *   volunteering: [ { organization: "...", ... } ]
 * }
 */
export interface Resume {
  /** Personal information and contact details */
  personal: PersonalInfo;
  /** Work experience (chronological order, newest first) */
  experience: Experience[];
  /** Skills grouped by category */
  skills: Skills;
  /** Education history */
  education: Education[];
  /** Volunteer work and community involvement */
  volunteering: VolunteerWork[];
}

/**
 * Leadership highlights to display on home/resume
 *
 * Key accomplishments from the resume to showcase
 */
export interface LeadershipHighlight {
  /** Brief title of achievement */
  title: string;
  /** Description of the achievement */
  description: string;
  /** Optional icon or category for display */
  category?: string;
}
