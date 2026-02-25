# Contributing Guide

Development guidelines for adding features, content, and improvements to the portfolio website. Optimized for AI-assisted development.

## Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm or pnpm
- Git
- Code editor (VS Code recommended)

### Setup

```bash
# Clone repository
git clone https://github.com/isellar/iansellar.com.git
cd iansellar.com

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) - site hot-reloads on file changes.

## Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feature/description-of-change
```

Branch naming conventions:
- `feature/add-something` - New feature or content
- `fix/bug-description` - Bug fix
- `refactor/improvement` - Code improvements
- `docs/update-something` - Documentation updates

### 2. Make Changes

See task-specific sections below for detailed instructions.

### 3. Test Locally

```bash
npm run dev       # Start dev server
npm run type-check  # Check TypeScript
npm run lint      # Check code quality
npm run build     # Test production build
```

### 4. Commit Changes

Use clear, descriptive commit messages:

```bash
# Good examples
git commit -m "feat: add projects page grid layout"
git commit -m "content: add new portfolio project"
git commit -m "fix: dark mode toggle persistence"
git commit -m "docs: update CONTRIBUTING.md"

# Bad examples
git commit -m "update stuff"
git commit -m "WIP"
```

**Commit message format:**
```
<type>: <subject>

<optional body>
```

**Types:** `feat`, `fix`, `refactor`, `docs`, `content`, `style`, `chore`

### 5. Push and Create Pull Request

```bash
git push origin feature/description-of-change
```

Then create PR on GitHub with:
- Clear title describing changes
- Description of what changed and why
- Screenshots for UI changes
- Testing notes

## Common Tasks

### Adding a New Project

#### Step 1: Update Project Data

Edit `content/projects.json`:

```json
{
  "projects": [
    {
      "id": "project-slug",
      "title": "Project Title",
      "description": "Brief description of the project and its key features.",
      "technologies": ["React", "TypeScript", "Tailwind"],
      "featured": true,
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/username/repo"
        },
        {
          "label": "Live Site",
          "url": "https://project-url.com"
        }
      ],
      "date": "2024-01"
    }
  ]
}
```

**Guidelines:**
- `id`: Unique identifier, lowercase with hyphens (no spaces)
- `title`: 2-5 words, clear and descriptive
- `description`: 1-2 sentences explaining the project
- `technologies`: 3-5 main technologies used
- `featured`: Boolean - show on homepage (max 3-4 featured projects)
- `links`: GitHub link recommended, live site optional
- `date`: ISO format YYYY-MM (e.g., "2024-01")

#### Step 2: Verify Display

1. Start dev server: `npm run dev`
2. Navigate to [/projects](http://localhost:3000/projects)
3. Verify project displays correctly
4. Test all links
5. Responsive check (desktop, tablet, mobile)

#### Step 3: Commit

```bash
git add content/projects.json
git commit -m "content: add project [project-title]"
```

### Updating Resume Content

#### Step 1: Edit Resume Data

Edit `content/resume.json` with updated information:

```json
{
  "personal": {
    "name": "Ian Sellar",
    "title": "Senior Software Engineer | Engineering Leadership",
    "location": "City, State",
    "summary": "Updated summary...",
    "links": {
      "linkedin": "linkedin.com/in/ian-sellar",
      "github": "github.com/isellar"
    }
  },
  "experience": [
    {
      "company": "Company Name",
      "position": "Job Title",
      "location": "Remote/City",
      "startDate": "Month Year",
      "endDate": "Present",
      "description": "One-line description of role.",
      "highlights": [
        "Key accomplishment 1",
        "Key accomplishment 2",
        "Key accomplishment 3"
      ],
      "technologies": ["Tech1", "Tech2"]
    }
  ]
}
```

**Guidelines for entries:**
- `startDate`/`endDate`: Use format "Month Year" (e.g., "January 2024", "Present")
- `highlights`: 3-5 bullet points of key achievements
- `description`: Single line summarizing the role
- `technologies`: List main technologies used

#### Step 2: Verify Display

1. Navigate to [/resume](http://localhost:3000/resume)
2. Verify all sections display correctly
3. Check responsiveness
4. Ensure PDF download still works

#### Step 3: Commit

```bash
git add content/resume.json
git commit -m "content: update resume - [change description]"
```

### Creating a New Component

#### Step 1: Create Component File

Create file in `components/` with PascalCase name:

**File:** `components/NewComponent.tsx`

```typescript
import React from 'react';
import { cn } from '@/lib/utils/cn';

interface NewComponentProps {
  /** Description of required prop */
  title: string;
  /** Description of optional prop */
  size?: 'sm' | 'md' | 'lg';
  /** Optional CSS classes to merge */
  className?: string;
}

/**
 * Brief one-line description of component
 * 
 * More detailed explanation if needed. When would you use this component?
 * What problem does it solve?
 * 
 * @param props - Component props
 * @returns Rendered component
 * 
 * @example
 * <NewComponent 
 *   title="Example" 
 *   size="md"
 * />
 */
export const NewComponent: React.FC<NewComponentProps> = ({
  title,
  size = 'md',
  className,
}) => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <div className={cn(
      'component-base-styles',
      sizeClasses[size],
      className
    )}>
      <h2>{title}</h2>
      {/* Component content */}
    </div>
  );
};
```

#### Step 2: Add Component to Page

```typescript
// app/some-page/page.tsx
import { NewComponent } from '@/components/NewComponent';

export default function SomePage() {
  return (
    <div className="container-custom section-padding">
      <NewComponent 
        title="Example Title" 
        size="md"
      />
    </div>
  );
}
```

#### Step 3: Test Component

1. View page in browser
2. Check mobile responsive
3. Test interactive elements (if applicable)
4. Verify dark mode (if component has styling)

#### Step 4: Commit

```bash
git add components/NewComponent.tsx app/some-page/page.tsx
git commit -m "feat: add NewComponent component"
```

### Adding a New Page

#### Step 1: Create Route Directory

```bash
mkdir -p app/new-page
touch app/new-page/page.tsx
```

#### Step 2: Create Page Component

**File:** `app/new-page/page.tsx`

```typescript
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Title',
  description: 'Page description for SEO',
};

export default function NewPage() {
  return (
    <div className="container-custom section-padding">
      <h1 className="text-4xl font-bold mb-6">Page Title</h1>
      {/* Page content */}
    </div>
  );
}
```

#### Step 3: Update Navigation

Edit `components/Navigation.tsx` to add link to new page:

```typescript
const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/resume', label: 'Resume' },
  { href: '/projects', label: 'Projects' },
  { href: '/new-page', label: 'New Page' }, // Add this
  { href: '/contact', label: 'Contact' },
];
```

#### Step 4: Test

1. Verify page loads at `/new-page`
2. Check navigation link works
3. Verify metadata in browser title/inspector
4. Test mobile responsive

#### Step 5: Commit

```bash
git add app/new-page/page.tsx components/Navigation.tsx
git commit -m "feat: add new page with routing"
```

### Styling Components

#### Using Tailwind Classes

Build styles from Tailwind utilities:

```typescript
<div className="flex flex-col gap-4 p-6 rounded-lg border border-gray-200">
  <h2 className="text-xl font-bold text-gray-900">Title</h2>
  <p className="text-gray-600">Description</p>
</div>
```

#### Using Custom Utilities

Use custom classes defined in `app/globals.css`:

```typescript
<div className="card-base">
  {/* Card with base styling */}
</div>

<button className="button-base bg-primary-600">
  Click me
</button>
```

#### Responsive Design

Use Tailwind breakpoints:

```typescript
<div className="text-sm sm:text-base md:text-lg lg:text-xl">
  {/* Scales from small to large screens */}
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 column on mobile, 2 on tablet, 3 on desktop */}
</div>
```

#### Dark Mode

Use `dark:` prefix for dark mode styles:

```typescript
<div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
  {/* Light mode: white background, dark text */}
  {/* Dark mode: dark background, light text */}
</div>
```

### Code Style Guidelines

#### TypeScript

- Use `interface` for object types
- Use `type` for unions and primitives
- Always specify return types on functions
- No `any` - use `unknown` if necessary and narrow the type

```typescript
// GOOD
interface User {
  name: string;
  email: string;
}

function getUser(id: string): Promise<User> {
  // Implementation
}

// AVOID
interface User {
  name: any;
}

function getUser(id: any) {
  // Implementation
}
```

#### React Components

- Use functional components with TypeScript
- Use `React.FC<Props>` for explicit typing
- Props interface should end with `Props`
- One component per file

```typescript
// GOOD
interface ButtonProps {
  label: string;
  onClick: () => void;
}

export const Button: React.FC<ButtonProps> = ({ label, onClick }) => {
  return <button onClick={onClick}>{label}</button>;
};

// AVOID
export const Button = ({ label, onClick }) => {
  return <button onClick={onClick}>{label}</button>;
};
```

#### Naming

- Components: `PascalCase` (e.g., `ProjectCard`)
- Functions: `camelCase` (e.g., `formatDate`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `MAX_ITEMS`)
- Files: Match export (e.g., `Button.tsx`)

#### Comments

- Explain **why**, not **what** (what is obvious from code)
- Use JSDoc for public functions and components
- Keep comments concise

```typescript
// GOOD - explains intent
// Prefer dark mode on first visit if user has it enabled in OS
const isDark = getSystemPreference();

// BAD - just repeats the code
// Set isDark to system preference
const isDark = getSystemPreference();
```

#### Imports

Group imports by category, separated by blank lines:

```typescript
// External dependencies
import React from 'react';
import { useEffect } from 'react';

// Internal modules
import { cn } from '@/lib/utils/cn';
import { useTheme } from '@/lib/hooks/useTheme';

// Components
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

// Types
import type { Resume } from '@/lib/types/resume';
```

## Testing Checklist

Before submitting changes:

### Code Quality

- [ ] Run `npm run type-check` - no TypeScript errors
- [ ] Run `npm run lint` - no linting issues
- [ ] Code follows style guidelines
- [ ] No console errors in browser DevTools

### Functionality

- [ ] All links work correctly
- [ ] Form submissions work (if applicable)
- [ ] Navigation functions properly
- [ ] Dark mode toggle works

### Responsive Design

- [ ] Test at 375px (mobile)
- [ ] Test at 768px (tablet)
- [ ] Test at 1024px (desktop)
- [ ] Test at 1920px (large desktop)

### Browser Compatibility

- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Safari (iOS)
- [ ] Chrome Android

### Accessibility

- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Color contrast acceptable
- [ ] Heading hierarchy correct
- [ ] Images have alt text

## Performance Best Practices

### Image Optimization

- Use Next.js `<Image>` component
- Provide `width` and `height`
- Set `priority={true}` for above-fold images only

```typescript
import Image from 'next/image';

<Image
  src="/image.jpg"
  alt="Description"
  width={400}
  height={300}
  priority={true}
/>
```

### Component Performance

- Keep components small and focused
- Use server components by default
- Use `'use client'` only when needed
- Avoid unnecessary re-renders

### CSS Performance

- Use Tailwind only (no custom CSS except globals)
- No CSS-in-JS libraries
- Minimal JavaScript

## Troubleshooting

### Development Server Issues

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

### Type Errors

```bash
# Run type checker
npm run type-check

# Check for specific errors
npx tsc --noEmit
```

### Build Failures

```bash
# Test production build locally
npm run build
npm run start
```

## Pull Request Process

1. **Push branch** to GitHub
2. **Create PR** with:
   - Clear title: "feat: add [feature name]"
   - Description of changes
   - Testing notes
   - Screenshots (for UI changes)
3. **Respond to feedback** if any
4. **Merge** when approved

## Commit Message Format

Follow conventional commits:

```
feat: add new feature description
fix: fix bug description
refactor: reorganize code
docs: update documentation
content: update content
style: formatting changes
chore: dependency updates
```

Example commits:
```
feat: add projects portfolio grid
content: add new project
fix: dark mode toggle not persisting
refactor: extract timeline component
docs: update CONTRIBUTING.md
```

## Questions?

- Check `README.md` for overview
- Check `ARCHITECTURE.md` for technical details
- Review existing code for patterns
- Ask in GitHub issues/discussions

## AI Development Tips

### For Claude/GPT Assistants

1. **Always use established patterns** - Look at existing components
2. **Check types first** - Types guide implementation
3. **Keep it simple** - Components should do one thing
4. **Test responsiveness** - Always think mobile-first
5. **Follow naming** - Consistency helps everyone

### Good Instructions for AI

```
Create a SkillGroup component that:
- Accepts a title (string) and skills array (string[])
- Displays skills as gray badges with rounded corners
- Has proper TypeScript types
- Follows the component pattern in components/Card.tsx
- Includes JSDoc comments
- Uses Tailwind classes only
```

### Vague Instructions to Avoid

```
Make a component for skills
```

---

**Last Updated:** February 2025

**For questions about architecture, see [ARCHITECTURE.md](./ARCHITECTURE.md)**
