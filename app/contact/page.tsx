import Link from 'next/link';
import { Card } from '@/components/Card';

/**
 * Contact page - Ways to connect and get in touch
 */
export default function ContactPage() {

  return (
    <div>
      {/* Header Section */}
      <section className="section-padding border-b border-gray-200 dark:border-gray-800">
        <div className="container-custom">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-50 mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            I'm always interested in hearing about new opportunities and collaborations.
            Feel free to reach out on LinkedIn or check out my GitHub.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {/* LinkedIn Card */}
              <Card padding="lg" interactive>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3">
                  LinkedIn
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Connect with me on LinkedIn to follow my career journey and industry insights.
                </p>
                <Link
                  href="https://linkedin.com/in/ian-sellar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors"
                >
                  View Profile →
                </Link>
              </Card>

              {/* GitHub Card */}
              <Card padding="lg" interactive>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3">
                  GitHub
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Check out my repositories, contributions, and projects on GitHub.
                </p>
                <Link
                  href="https://github.com/isellar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors"
                >
                  View GitHub →
                </Link>
              </Card>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-2">
                Privacy First
              </h3>
              <p className="text-blue-800 dark:text-blue-200">
                I prioritize privacy and do not publicly expose my email address on this website.
                Please reach out via LinkedIn or GitHub for professional inquiries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Other Ways Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-8 text-center">
            More About Me
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card padding="lg">
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-3">
                My Resume
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Download or view my detailed resume with complete work history.
              </p>
              <Link
                href="/resume"
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors"
              >
                View Resume →
              </Link>
            </Card>

            <Card padding="lg">
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-3">
                Projects
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Explore my featured projects and technical work.
              </p>
              <Link
                href="/projects"
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors"
              >
                View Projects →
              </Link>
            </Card>

            <Card padding="lg">
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-3">
                Home
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Return to the home page to learn more about me.
              </p>
              <Link
                href="/"
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors"
              >
                Back Home →
              </Link>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
