'use client';

import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import resumeData from '@/content/resume.json';

/**
 * Home page - Landing page with hero section and featured highlights
 */
export default function Home() {
  const { personal, experience } = resumeData;

  // Leadership highlights to showcase
  const highlights = [
    {
      title: '100% Promotion Rate',
      description: 'All 4 mentees advanced to senior roles at Workday',
    },
    {
      title: 'Technical Leadership',
      description: 'Led critical initiatives and technical review groups supporting 20+ teams',
    },
    {
      title: 'System Modernization',
      description: 'Architected and delivered complex system migrations handling millions of records',
    },
    {
      title: 'AI Evangelism',
      description: '50% estimated productivity growth through AI tool adoption',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title={personal.name}
        subtitle={personal.title}
        description={personal.summary}
        variant="gradient"
        cta={
           <>
             <Link href="/resume">
               <Button variant="primary" size="lg">
                 View Full Resume
               </Button>
             </Link>
             <Link href="/projects">
               <Button variant="light" size="lg">
                 Explore Projects
               </Button>
             </Link>
           </>
         }
      />

      {/* Leadership Highlights Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4 text-center">
            Leadership Highlights
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Key achievements from my career in engineering leadership and team management
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <Card key={index} padding="lg">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-2">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {highlight.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Current Role Section */}
      {experience.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4 text-center">
              Current Role
            </h2>

            <div className="max-w-2xl mx-auto">
              <Card padding="lg">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-2">
                  {experience[0].position}
                </h3>
                <p className="text-lg text-primary-600 dark:text-primary-400 font-semibold mb-4">
                  {experience[0].company}
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {experience[0].description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {experience[0].technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section-padding bg-gradient-hero dark:bg-gradient-hero-dark">
        <div className="container-custom text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Learn More?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Check out my full resume and explore my project portfolio
          </p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <Link href="/resume">
               <Button variant="primary" size="lg">
                 Full Resume
               </Button>
             </Link>
             <Link href="/contact">
               <Button variant="light" size="lg">
                 Get in Touch
               </Button>
             </Link>
           </div>
        </div>
      </section>
    </div>
  );
}
