import React from 'react';
import Link from 'next/link';

interface SocialLink {
  /** Display label */
  label: string;
  /** Full URL to social profile */
  url: string;
  /** Icon name (simple text label) */
  icon: string;
}

interface SocialLinksProps {
  /** Array of social media links */
  links: SocialLink[];
  /** Optional CSS class for styling */
  className?: string;
}

/**
 * Social media links display component
 *
 * Displays a list of social media links (LinkedIn, GitHub, etc.)
 * with hover effects and proper styling.
 *
 * @param props - Component props
 * @returns Rendered social links
 *
 * @example
 * <SocialLinks
 *   links={[
 *     { label: 'LinkedIn', url: 'linkedin.com/in/ian-sellar', icon: 'in' },
 *     { label: 'GitHub', url: 'github.com/isellar', icon: 'gh' }
 *   ]}
 * />
 */
export const SocialLinks: React.FC<SocialLinksProps> = ({
  links,
  className = '',
}) => {
  return (
    <div className={`flex gap-4 ${className}`}>
      {links.map((link) => (
        <Link
          key={link.label}
          href={`https://${link.url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
};
