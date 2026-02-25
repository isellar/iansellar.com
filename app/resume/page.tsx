'use client';

import Link from 'next/link';
import { Timeline } from '@/components/Timeline';
import { SkillGroup } from '@/components/SkillGroup';
import { Button } from '@/components/Button';
import resumeData from '@/content/resume.json';

/**
 * Resume page - Full resume with experience, education, and skills
 */
export default function ResumePage() {
  const { personal, experience, skills, education, volunteering } = resumeData;

  // Transform experience data for timeline component
  const experienceTimeline = experience.map((exp) => ({
    title: exp.position,
    subtitle: exp.company,
    startDate: exp.startDate,
    endDate: exp.endDate,
    description: exp.description,
    highlights: exp.highlights,
    tags: exp.technologies,
  }));

  // Transform education data for timeline component
  const educationTimeline = education.map((edu) => ({
    title: edu.degree,
    subtitle: edu.school,
    startDate: edu.year.toString(),
    endDate: edu.year.toString(),
  }));

  // Transform volunteering data for timeline component
  const volunteeringTimeline = volunteering.map((vol) => ({
    title: vol.position,
    subtitle: vol.organization,
    startDate: vol.startDate,
    endDate: vol.endDate,
    description: vol.description,
  }));

  return (
    <div>
      {/* Header Section */}
      <section className="section-padding border-b border-gray-200 dark:border-gray-800">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-50 mb-2">
                {personal.name}
              </h1>
              <p className="text-lg text-primary-600 dark:text-primary-400 font-semibold">
                {personal.title}
              </p>
            </div>
            <Link href="/ResumeATS.pdf" download>
              <Button variant="primary" size="lg">
                Download PDF
              </Button>
            </Link>
          </div>

          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl">
            {personal.summary}
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section-padding border-b border-gray-200 dark:border-gray-800">
        <div className="container-custom">
          <Timeline title="Experience" items={experienceTimeline} />
        </div>
      </section>

      {/* Skills Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-12">
            Skills & Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Technical Skills */}
            <SkillGroup
              title="Technical Skills"
              skills={skills.technical}
              variant="default"
            />

            {/* Languages & Frameworks */}
            <SkillGroup
              title="Languages & Frameworks"
              skills={skills.languages}
              variant="default"
            />

            {/* Soft Skills */}
            <div className="md:col-span-2">
              <SkillGroup
                title="Soft Skills & Practices"
                skills={skills.soft}
                variant="default"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="section-padding border-b border-gray-200 dark:border-gray-800">
        <div className="container-custom">
          <Timeline title="Education" items={educationTimeline} />
        </div>
      </section>

      {/* Volunteering Section */}
      {volunteering.length > 0 && (
        <section className="section-padding bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="container-custom">
            <Timeline title="Volunteering & Community" items={volunteeringTimeline} />
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4">
            Let's Connect
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Interested in working together? Reach out on LinkedIn or check out my GitHub.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={`https://${personal.links.linkedin}`} target="_blank">
              <Button variant="primary" size="lg">
                LinkedIn
              </Button>
            </Link>
            <Link href={`https://${personal.links.github}`} target="_blank">
              <Button variant="secondary" size="lg">
                GitHub
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
