import React from 'react';
import { cn } from '@/lib/utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button display variant */
  variant?: 'primary' | 'secondary' | 'ghost' | 'light';
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
  /** Display as full width */
  fullWidth?: boolean;
}

/**
 * Reusable button component with multiple variants
 *
 * Provides consistent button styling with support for different variants
 * and sizes. Uses Tailwind CSS for styling.
 *
 * @param props - Button props extending HTML button attributes
 * @returns Rendered button element
 *
 * @example
 * <Button variant="primary" size="md">
 *   Click me
 * </Button>
 *
 * @example
 * <Button variant="secondary" onClick={() => console.log('clicked')}>
 *   Secondary Action
 * </Button>
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  ...props
}) => {
  const baseClasses =
    'button-base font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all';

  const variantClasses = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-800',
    secondary:
      'bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-50 dark:hover:bg-gray-700',
    ghost:
      'bg-transparent text-primary-600 hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-primary-900/20',
    light:
      'bg-white text-gray-900 hover:bg-gray-50 shadow-lg hover:shadow-xl',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        {
          'w-full': fullWidth,
        },
        className
      )}
      {...props}
    />
  );
};
