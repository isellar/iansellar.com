import { cn } from '@/lib/utils/cn';

interface SkillGroupProps {
  /** Group title */
  title: string;
  /** Array of skills */
  skills: string[];
  /** Optional variant for styling */
  variant?: 'default' | 'compact';
  /** Optional CSS class */
  className?: string;
}

/**
 * Skill group display component
 *
 * Displays a group of related skills with a title.
 * Skills are shown as styled badges or tags.
 * Responsive layout that adapts to screen size.
 *
 * @param props - Component props
 * @returns Rendered skill group
 *
 * @example
 * <SkillGroup
 *   title="Technical Skills"
 *   skills={["React", "TypeScript", "Node.js"]}
 * />
 *
 * @example
 * <SkillGroup
 *   title="Languages"
 *   skills={["JavaScript", "Python", "Java"]}
 *   variant="compact"
 * />
 */
export const SkillGroup: React.FC<SkillGroupProps> = ({
  title,
  skills,
  variant = 'default',
  className,
}) => {
  const isCompact = variant === 'compact';

  return (
    <div className={cn('', className)}>
      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-gray-50 mb-3">
        {title}
      </h3>

      <div
        className={cn('flex flex-wrap gap-2', {
          'gap-1.5': isCompact,
        })}
      >
        {skills.map((skill) => (
          <span
            key={skill}
            className={cn(
              'inline-block rounded-full font-medium text-gray-700 dark:text-gray-300 transition-all duration-200',
              {
                'bg-primary-100 dark:bg-primary-900/30 px-4 py-2 text-sm':
                  !isCompact,
                'bg-gray-100 dark:bg-gray-800 px-3 py-1 text-xs': isCompact,
              }
            )}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};
