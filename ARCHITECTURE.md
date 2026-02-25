# Architecture Guide

Comprehensive documentation of the project structure, patterns, and conventions for AI-assisted development.

## Overview

This is a Next.js 14 portfolio website built with TypeScript and Tailwind CSS. The architecture prioritizes clarity, consistency, and AI-friendly code generation.

### Design Principles

1. **Data-Driven:** Content stored in JSON, components render data
2. **Type-Safe:** Full TypeScript with strict mode enabled
3. **Modular:** Small, focused components with single responsibilities
4. **Consistent:** Predictable patterns throughout codebase
5. **Documented:** JSDoc on all public exports, clear comments on complex logic

## Directory Structure

```
app/                 - Next.js App Router routes
├── layout.tsx       - Root layout wrapping all pages
├── globals.css      - Global styles and Tailwind directives
├── page.tsx         - Home page route
├── resume/
│   └── page.tsx     - Resume page route
├── projects/
│   └── page.tsx     - Projects page route
└── contact/
    └── page.tsx     - Contact page route

components/          - Reusable React components
├── Navigation.tsx   - Header with navigation and dark mode toggle
├── Footer.tsx       - Page footer with links
├── Hero.tsx         - Hero section component
├── Timeline.tsx     - Timeline for experience/education
├── SkillGroup.tsx   - Skills display with categories
├── ProjectCard.tsx  - Individual project card
├── Card.tsx         - Generic card wrapper
├── Button.tsx       - Reusable button component
├── DarkModeToggle.tsx - Theme switcher
└── SocialLinks.tsx  - Social media links

lib/                 - Utilities and helpers
├── types/           - TypeScript type definitions
│   ├── resume.ts    - Resume data types
│   └── project.ts   - Project data types
├── utils/           - Utility functions
│   └── cn.ts        - Class name merging utility
└── hooks/           - Custom React hooks
    └── useTheme.ts  - Dark mode management hook

content/             - Data files (JSON)
├── resume.json      - Resume content structure
└── projects.json    - Project portfolio data

public/              - Static assets
├── ResumeATS.pdf    - Downloadable resume PDF
└── favicon.ico      - Site favicon
```

## Type System

### Resume Types

**File:** `lib/types/resume.ts`

```typescript
/**
 * Complete resume data structure
 * Mirrors the structure of content/resume.json
 */
export interface Resume {
  personal: PersonalInfo;
  experience: Experience[];
  skills: Skills;
  education: Education[];
  volunteering: VolunteerWork[];
}

interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  summary: string;
  links: {
    linkedin: string;
    github: string;
  };
}

interface Experience {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

interface Skills {
  technical: string[];
  soft: string[];
  languages: string[];
}

interface Education {
  school: string;
  degree: string;
  year: number;
}

interface VolunteerWork {
  organization: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}
```

### Project Types

**File:** `lib/types/project.ts`

```typescript
/**
 * Portfolio project data structure
 */
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  featured: boolean;
  links: ProjectLink[];
  date?: string;
}

interface ProjectLink {
  label: 'GitHub' | 'Live Site' | 'Demo';
  url: string;
}

export interface ProjectsData {
  projects: Project[];
}
```

## Component Patterns

### React Component Pattern

All components follow this consistent structure:

```typescript
'use client';

import React from 'react';
import { cn } from '@/lib/utils/cn';

interface ComponentNameProps {
  /** Description of required prop */
  required: string;
  /** Description of optional prop */
  optional?: boolean;
}

/**
 * Brief description of what component does
 * 
 * Longer description if needed, explain when/where to use this component.
 * 
 * @param props - Component props
 * @returns Rendered component
 * 
 * @example
 * <ComponentName required="value" optional={true} />
 */
export const ComponentName: React.FC<ComponentNameProps> = ({
  required,
  optional = false,
}) => {
  return (
    <div className={cn('base-classes', {
      'conditional-classes': optional,
    })}>
      {/* Component content */}
    </div>
  );
};
```

### Server/Client Component Rules

- **Server Components (default):** Use for data fetching, server-side logic
- **Client Components:** Use `'use client'` directive only when needed (interactivity, hooks)
- **Recommendation:** Keep most components as server components, client components for interactive features

### Naming Conventions

| Item | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `ProjectCard.tsx`, `Timeline.tsx` |
| Functions | camelCase | `useTheme()`, `formatDate()` |
| Constants | UPPER_SNAKE_CASE | `API_BASE_URL`, `ANIMATION_DURATION` |
| Files | Match component name | `ProjectCard.tsx` |
| Interfaces | PascalCase, prefix `I` optional | `Resume`, `Project` |
| CSS Classes | kebab-case | `container-custom`, `card-base` |

## Styling System

### Tailwind CSS Configuration

**File:** `tailwind.config.ts`

Custom configuration includes:
- **Color palette:** Purple accent theme with extended colors
- **Custom utilities:** `gradient-text`, `card-base`, `button-base`
- **Animations:** Fade-in, slide-in transitions
- **Dark mode:** Class-based with system preference detection

### CSS Architecture

**Global styles:** `app/globals.css`
- Tailwind directives (@tailwind, @layer)
- Base HTML resets
- Component layer utilities
- Utility layer custom classes
- Smooth scroll and selection styling

### Utility Classes

**Commonly used custom classes:**

```css
.container-custom    /* Full-width container with max-width and padding */
.section-padding     /* Consistent vertical padding for sections */
.gradient-text       /* Gradient text effect */
.card-base          /* Card styling with border, shadow, hover states */
.button-base        /* Base button styling */
```

### Dark Mode

Dark mode is controlled via `dark` class on `<html>` element:

```typescript
// Light mode
<html>

// Dark mode
<html class="dark">
```

Preference detection:
1. Check localStorage for user preference
2. Fall back to system `prefers-color-scheme`
3. Default to light mode if no preference

## Data Structure

### Resume JSON (`content/resume.json`)

```json
{
  "personal": {
    "name": "Ian Sellar",
    "title": "Senior Software Engineer",
    "location": "Rancho Santa Margarita, CA",
    "summary": "...",
    "links": {
      "linkedin": "linkedin.com/in/ian-sellar",
      "github": "github.com/isellar"
    }
  },
  "experience": [
    {
      "company": "First American",
      "position": "Senior Software Engineer",
      "location": "Remote",
      "startDate": "July 2025",
      "endDate": "Present",
      "description": "...",
      "highlights": ["..."],
      "technologies": ["C#", "TypeScript", "Claude Code"]
    }
  ],
  "skills": {
    "technical": ["..."],
    "soft": ["..."],
    "languages": ["JavaScript", "React", "C#", "Java", "Python"]
  },
  "education": [
    {
      "school": "Cal Poly San Luis Obispo",
      "degree": "BS Computer Science",
      "year": 2014
    }
  ],
  "volunteering": [
    {
      "organization": "CASA of Orange County",
      "position": "Volunteer Court Appointed Special Advocate",
      "startDate": "December 2025",
      "endDate": "Present",
      "description": "..."
    }
  ]
}
```

### Projects JSON (`content/projects.json`)

```json
{
  "projects": [
    {
      "id": "project-slug",
      "title": "Project Name",
      "description": "Project description",
      "technologies": ["React", "TypeScript"],
      "featured": true,
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/..."
        }
      ],
      "date": "2024-01"
    }
  ]
}
```

## Utilities

### Class Name Utility

**File:** `lib/utils/cn.ts`

Uses `clsx` and `tailwind-merge` to safely merge Tailwind classes:

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Usage:**
```typescript
<div className={cn(
  'base-class',
  {
    'conditional-class': condition,
  },
  props.className // Allow class override
)}>
```

## Hooks

### useTheme Hook

**File:** `lib/hooks/useTheme.ts`

Manages dark mode state and system preference detection:

```typescript
/**
 * Hook for managing dark mode theme
 * 
 * Detects system preference on mount, respects user preference in localStorage
 * 
 * @returns Object with isDark boolean and toggle function
 */
export function useTheme() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check localStorage, then system preference
  }, []);

  const toggle = () => {
    // Toggle theme and persist
  };

  return { isDark, toggle };
}
```

## Next.js Configuration

### App Router Structure

Using Next.js 14 App Router with file-based routing:

```
app/
├── page.tsx           → /
├── resume/
│   └── page.tsx       → /resume
├── projects/
│   └── page.tsx       → /projects
└── contact/
    └── page.tsx       → /contact
```

### Metadata

Metadata is configured in root `layout.tsx` using Next.js metadata API:

```typescript
export const metadata: Metadata = {
  title: { default: '...', template: '...' },
  description: '...',
  keywords: [...],
  openGraph: { ... },
  twitter: { ... }
};
```

Each page can override metadata:

```typescript
export const metadata: Metadata = {
  title: 'Resume',
  description: 'Full resume...'
};
```

## Performance Considerations

### Image Optimization

- Use Next.js `<Image>` component (not `<img>`)
- Set `priority` for above-fold images
- Provide `width` and `height` for proper aspect ratio

### CSS Strategy

- **Tailwind only** - No custom CSS except globals
- **No CSS-in-JS** - Avoids runtime overhead
- **Utility-first** - Build components from small, reusable utilities

### JavaScript Minimization

- **Server components by default** - Most components don't need interactivity
- **Client components sparingly** - Only for interactive features (dark mode toggle)
- **No external libraries** - Minimal dependencies

## Testing Strategy

### Manual Testing Checklist

- [ ] All pages render correctly
- [ ] Navigation works on all pages
- [ ] Dark mode toggle functions
- [ ] Mobile responsive (test at 375px, 768px, 1024px+)
- [ ] PDF download works
- [ ] Links to LinkedIn/GitHub work
- [ ] Metadata/SEO tags present

### Browser Compatibility

Test in:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari (iOS)
- Chrome Android

## Common Tasks

### Adding a New Page

1. Create folder in `app/` (e.g., `app/new-page/`)
2. Create `page.tsx` in that folder
3. Add navigation link in `Navigation.tsx`
4. Update metadata in page

Example structure:
```typescript
// app/new-page/page.tsx
export const metadata: Metadata = {
  title: 'Page Title',
  description: 'Page description for SEO'
};

export default function NewPage() {
  return (
    <div className="container-custom section-padding">
      {/* Content */}
    </div>
  );
}
```

### Adding a New Component

1. Create file in `components/` with PascalCase name
2. Use component pattern documented above
3. Export as named export
4. Add to import statements in pages that use it

### Updating Content

1. Edit JSON file in `content/`
2. Data automatically reflects on pages that import it
3. No component changes needed
4. Test page to verify changes

## AI Development Notes

### Tips for Claude/AI Assistants

1. **Consistency is key:** Follow established patterns exactly
2. **Type everything:** Use TypeScript types to prevent errors
3. **Keep components pure:** No side effects in render logic
4. **Data first:** Put logic in data files, keep components simple
5. **Document intent:** JSDoc comments explain why, not what

### Prompt Examples

✅ "Add a new section to the resume page showing volunteer work"

❌ "Update the resume"

✅ "Create a ProjectCard component that displays a project title, description, and technology tags, with hover effects"

❌ "Make a cool project component"

## Deployment Configuration

### Vercel Deployment

No special configuration needed. Vercel auto-detects Next.js:

1. Connect GitHub repo to Vercel
2. Configure environment variables (if needed)
3. Set custom domain in Vercel settings
4. Auto-deploys on push to main branch

### Build Output

```bash
npm run build
# Creates .next/ directory with optimized build
# Ready for npm start or Vercel deployment
```

## Environment Variables

None required for current setup. If needed in future:

Create `.env.local`:
```
NEXT_PUBLIC_SITE_URL=https://iansellar.com
```

(Only `NEXT_PUBLIC_*` variables are accessible in browser)

## Monitoring & Analytics

Future additions could include:
- Vercel Analytics (no config needed)
- Web Vitals monitoring
- Error tracking

Currently intentionally minimal for privacy.

---

**For development questions, see CONTRIBUTING.md**
