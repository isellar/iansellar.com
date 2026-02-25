'use client';

import Link from 'next/link';
import { ProjectCard } from '@/components/ProjectCard';
import { Button } from '@/components/Button';

/**
 * Projects page - Portfolio of completed projects
 */
export default function ProjectsPage() {
  const projects: any[] = [];
  const hasProjects = projects && projects.length > 0;

  return (
    <div>
      {/* Header Section */}
      <section className="section-padding border-b border-gray-200 dark:border-gray-800">
        <div className="container-custom">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-50 mb-4">
            Featured Projects
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            A collection of projects showcasing my work in software development, system design,
            and engineering leadership.
          </p>
        </div>
      </section>

      {/* Projects Grid or Coming Soon */}
      <section className="section-padding">
        <div className="container-custom">
          {hasProjects ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    title={project.title}
                    description={project.description}
                    technologies={project.technologies}
                    links={project.links}
                    date={project.date}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="max-w-2xl mx-auto text-center py-16">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
                  Projects Coming Soon
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                  I'm currently working on documenting and showcasing my recent projects.
                  Check back soon for updates, or explore my work on GitHub in the meantime.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="https://github.com/isellar" target="_blank">
                  <Button variant="primary" size="lg">
                    View on GitHub
                  </Button>
                </Link>
                <Link href="/resume">
                  <Button variant="secondary" size="lg">
                    View My Resume
                  </Button>
                </Link>
              </div>

              {/* Feature Preview */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-800">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-50 mb-2">
                    Project Showcase
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Beautiful grid display of completed projects
                  </p>
                </div>
                <div className="p-6 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-800">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-50 mb-2">
                    Technology Filtering
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Filter projects by technology stack
                  </p>
                </div>
                <div className="p-6 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-800">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-50 mb-2">
                    Detailed Pages
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Individual project pages with full details
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4">
            Want to Add a Project?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            See CONTRIBUTING.md in the repository for instructions on adding new projects to
            this portfolio.
          </p>
          <Link href="/resume">
            <Button variant="primary" size="lg">
              View My Experience
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
