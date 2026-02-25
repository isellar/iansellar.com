import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with proper precedence handling
 *
 * Combines clsx for conditional classes with tailwind-merge to handle
 * conflicting Tailwind utilities. Allows safe class overrides.
 *
 * @param inputs - Class values (strings, objects, or arrays)
 * @returns Merged class string
 *
 * @example
 * // Basic usage
 * cn('p-4', 'text-lg')
 * // => 'p-4 text-lg'
 *
 * @example
 * // Conditional classes
 * cn('text-gray-900', { 'text-white': isDark })
 * // => 'text-gray-900 text-white' (or just first if isDark is false)
 *
 * @example
 * // Override utilities
 * cn('p-4', 'p-6') // p-6 wins
 * // => 'p-6'
 *
 * @example
 * // Common pattern: allow prop override
 * cn('base-color', props.className)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
