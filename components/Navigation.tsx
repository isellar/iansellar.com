import Link from 'next/link';
import { DarkModeToggle } from './DarkModeToggle';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/resume', label: 'Resume' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

/**
 * Main navigation component
 *
 * Displays the site header with navigation links and dark mode toggle.
 * Responsive design with proper styling for light/dark modes.
 *
 * @returns Rendered navigation header
 *
 * @example
 * <Navigation />
 */
export const Navigation: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <Link
            href="/"
            className="text-xl font-bold gradient-text hover:opacity-80 transition-opacity"
          >
            Ian Sellar
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1 sm:gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm sm:text-base font-medium rounded-lg text-gray-600 hover:text-primary-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-primary-400 dark:hover:bg-gray-800 transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}

            {/* Dark Mode Toggle */}
            <div className="ml-2 sm:ml-4 pl-2 sm:pl-4 border-l border-gray-200 dark:border-gray-800">
              <DarkModeToggle />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
