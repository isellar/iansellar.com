import React from 'react';
import { cn } from '@/lib/utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Whether to show hover effects */
  interactive?: boolean;
  /** Card padding size */
  padding?: 'sm' | 'md' | 'lg';
}

/**
 * Generic card wrapper component
 *
 * Provides consistent card styling with optional hover effects.
 * Can be used for displaying content in a contained, styled box.
 *
 * @param props - Card props extending HTML div attributes
 * @returns Rendered card element
 *
 * @example
 * <Card padding="md">
 *   <h3>Card Title</h3>
 *   <p>Card content goes here</p>
 * </Card>
 */
export const Card: React.FC<CardProps> = ({
  interactive = false,
  padding = 'md',
  className,
  children,
  ...props
}) => {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={cn(
        'card-base',
        paddingClasses[padding],
        {
          'hover:shadow-lg cursor-pointer': interactive,
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
