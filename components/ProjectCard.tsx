import Link from 'next/link';
import { Card } from './Card';

interface ProjectLink {
  /** Link label */
  label: string;
  /** Link URL */
  url: string;
}

interface ProjectCardProps {
  /** Project title */
  title: string;
  /** Project description */
  description: string;
  /** Technologies used */
  technologies?: string[];
  /** Project links (GitHub, live site, etc.) */
  links?: ProjectLink[];
  /** Project date */
  date?: string;
}

/**
 * Project card component for portfolio display
 *
 * Displays a single project with title, description, technologies, and links.
 * Used in the projects portfolio grid.
 *
 * @param props - Component props
 * @returns Rendered project card
 *
 * @example
 * <ProjectCard
 *   title="AI Resume Builder"
 *   description="Tool to generate resumes using AI"
 *   technologies={["React", "TypeScript"]}
 *   links={[{ label: "GitHub", url: "https://github.com/..." }]}
 * />
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  technologies = [],
  links = [],
  date,
}) => {
  return (
    <Card interactive padding="lg">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-1">
            {title}
          </h3>
          {date && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {date}
            </p>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 flex-grow">
          {description}
        </p>

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        {links.length > 0 && (
          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
            {links.map((link) => (
              <Link
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};
