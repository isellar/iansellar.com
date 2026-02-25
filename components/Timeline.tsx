interface TimelineItem {
  /** Item title/heading */
  title: string;
  /** Subtitle (company, school, etc.) */
  subtitle?: string;
  /** Start date */
  startDate: string;
  /** End date */
  endDate: string;
  /** Item description */
  description?: string;
  /** Highlighted bullet points */
  highlights?: string[];
  /** Tags/technologies */
  tags?: string[];
}

interface TimelineProps {
  /** Array of timeline items to display */
  items: TimelineItem[];
  /** Optional section title */
  title?: string;
}

/**
 * Timeline component for displaying chronological events
 *
 * Displays a vertical timeline with items for experience, education, etc.
 * Each item includes title, dates, description, and optional tags.
 * Responsive design with proper styling for dark mode.
 *
 * @param props - Component props
 * @returns Rendered timeline
 *
 * @example
 * <Timeline
 *   title="Experience"
 *   items={[
 *     {
 *       title: "Senior Engineer",
 *       subtitle: "Company Inc",
 *       startDate: "Jan 2024",
 *       endDate: "Present",
 *       description: "Role description",
 *       highlights: ["Achievement 1", "Achievement 2"],
 *       tags: ["React", "TypeScript"]
 *     }
 *   ]}
 * />
 */
export const Timeline: React.FC<TimelineProps> = ({ items, title }) => {
  return (
    <div>
      {title && (
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-8">
          {title}
        </h2>
      )}

      <div className="space-y-8">
        {items.map((item, index) => (
          <div key={index} className="relative">
            {/* Timeline dot and line */}
            <div className="absolute left-0 top-2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-gray-950 -ml-2">
            </div>

            {/* Timeline line */}
            {index !== items.length - 1 && (
              <div className="absolute left-0 top-6 w-0.5 h-24 bg-gray-200 dark:bg-gray-800 -ml-1.5" />
            )}

            {/* Content */}
            <div className="ml-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-50">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                      {item.subtitle}
                    </p>
                  )}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 sm:mt-0">
                  {item.startDate} — {item.endDate}
                </div>
              </div>

              {item.description && (
                <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base mb-3">
                  {item.description}
                </p>
              )}

              {item.highlights && item.highlights.length > 0 && (
                <ul className="space-y-1.5 mb-3">
                  {item.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="text-gray-700 dark:text-gray-300 text-sm sm:text-base flex items-start"
                    >
                      <span className="mr-3 text-primary-600 dark:text-primary-400 font-bold">
                        •
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
