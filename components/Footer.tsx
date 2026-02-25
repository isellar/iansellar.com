import Link from 'next/link';
import { SocialLinks } from './SocialLinks';

/**
 * Page footer component
 *
 * Displays footer with social links, copyright, and additional navigation.
 * Appears at the bottom of every page.
 *
 * @returns Rendered footer element
 *
 * @example
 * <Footer />
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      label: 'LinkedIn',
      url: 'linkedin.com/in/ian-sellar',
      icon: 'in',
    },
    {
      label: 'GitHub',
      url: 'github.com/isellar',
      icon: 'gh',
    },
  ];

  const footerLinks = [
    { href: '/resume', label: 'Resume' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div className="container-custom py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Info */}
          <div>
            <h3 className="text-lg font-bold gradient-text mb-2">Ian Sellar</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Senior Software Engineer specializing in engineering leadership and system architecture.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-50 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-50 mb-4">
              Connect
            </h4>
            <SocialLinks links={socialLinks} />
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              © {currentYear} Ian Sellar. All rights reserved.
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-xs">
              Built with Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
