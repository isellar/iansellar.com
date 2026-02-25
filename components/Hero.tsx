import { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

interface HeroProps {
  /** Hero heading/title */
  title: string;
  /** Hero subtitle or tagline */
  subtitle?: string;
  /** Hero description or longer text */
  description?: string;
  /** Call-to-action content (buttons, links, etc.) */
  cta?: ReactNode;
  /** Background variant */
  variant?: 'default' | 'gradient';
  /** Optional CSS class */
  className?: string;
}

/**
 * Hero section component
 *
 * Displays a prominent hero section with title, subtitle, description,
 * and optional call-to-action elements. Responsive and supports light/dark modes.
 *
 * @param props - Component props
 * @returns Rendered hero section
 *
 * @example
 * <Hero
 *   title="Welcome to My Portfolio"
 *   subtitle="Senior Software Engineer"
 *   description="Building scalable solutions with modern technologies"
 *   cta={<Button>Explore Projects</Button>}
 * />
 */
export const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  description,
  cta,
  variant = 'default',
  className,
}) => {
  const isGradient = variant === 'gradient';

  return (
    <section
      className={cn(
        'py-16 sm:py-24 md:py-32 lg:py-40',
        {
          'bg-gradient-hero dark:bg-gradient-hero-dark': isGradient,
        },
        className
      )}
    >
      <div className={cn('container-custom', {
        'text-white': isGradient,
      })}>
        <div className="max-w-3xl mx-auto text-center">
          {/* Title */}
          <h1 className={cn(
            'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight',
            {
              'text-gray-900 dark:text-gray-50': !isGradient,
            }
          )}>
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p className={cn(
              'text-lg sm:text-xl md:text-2xl font-semibold mb-4',
              {
                'text-primary-600 dark:text-primary-400': !isGradient,
                'text-white/90': isGradient,
              }
            )}>
              {subtitle}
            </p>
          )}

          {/* Description */}
          {description && (
            <p className={cn(
              'text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed',
              {
                'text-gray-600 dark:text-gray-300': !isGradient,
                'text-white/80': isGradient,
              }
            )}>
              {description}
            </p>
          )}

          {/* CTA */}
          {cta && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              {cta}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
