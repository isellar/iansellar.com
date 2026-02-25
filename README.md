# iansellar.com - Interactive Resume & Portfolio

A modern, AI-driven personal website showcasing engineering expertise, leadership experience, and technical projects.

**Live Site:** [iansellar.com](https://iansellar.com)

## Overview

This is an interactive resume and project portfolio built with Next.js 14, TypeScript, and Tailwind CSS. The site is designed for AI-assisted development, featuring a clean architecture, comprehensive documentation, and minimal custom logic.

**Key Features:**
- Modern, catchy design with purple accent color scheme
- Dark mode with system preference detection
- Fully responsive and accessible
- SEO optimized
- PDF resume download
- Project portfolio (extensible architecture)
- LinkedIn integration
- Type-safe with TypeScript

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) with App Router
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Deployment:** [Vercel](https://vercel.com)
- **Source Control:** GitHub

## Quick Start

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/isellar/iansellar.com.git
cd iansellar.com

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Create production build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

## Project Structure

```
iansellar.com/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with nav/footer
│   ├── globals.css              # Global styles
│   ├── page.tsx                 # Home page
│   ├── resume/
│   │   └── page.tsx             # Full resume page
│   ├── projects/
│   │   └── page.tsx             # Project portfolio
│   └── contact/
│       └── page.tsx             # Contact/social links
├── components/                   # Reusable React components
│   ├── Navigation.tsx           # Header with dark mode toggle
│   ├── Footer.tsx               # Footer
│   ├── Hero.tsx                 # Hero section
│   ├── Timeline.tsx             # Experience/education timeline
│   ├── SkillGroup.tsx           # Skills display
│   ├── ProjectCard.tsx          # Project card component
│   ├── Card.tsx                 # Generic card wrapper
│   ├── Button.tsx               # Button component
│   ├── DarkModeToggle.tsx       # Theme switcher
│   └── SocialLinks.tsx          # LinkedIn/GitHub links
├── lib/
│   ├── types/                   # TypeScript type definitions
│   │   ├── resume.ts            # Resume data types
│   │   └── project.ts           # Project data types
│   ├── utils/
│   │   └── cn.ts                # Class name utility
│   └── hooks/
│       └── useTheme.ts          # Dark mode hook
├── content/
│   ├── resume.json              # Resume content data
│   └── projects.json            # Project portfolio data
├── public/
│   ├── ResumeATS.pdf            # Downloadable PDF resume
│   └── favicon.ico              # Site favicon
├── .cursorrules                 # Claude AI instructions
├── ARCHITECTURE.md              # Detailed architecture docs
├── CONTRIBUTING.md              # Development guidelines
├── README.md                    # This file
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
├── next.config.js               # Next.js configuration
├── postcss.config.js            # PostCSS configuration
└── package.json                 # Dependencies & scripts
```

## Design & Branding

### Color Scheme

The site uses a modern purple accent color scheme:

- **Primary Purple:** `#7C3AED` (vibrant, catchy)
- **Dark Mode:** Slate/charcoal grays with purple accents
- **Light Mode:** White background with subtle grays

Configured in `tailwind.config.ts` with full color palettes.

### Typography

- **Font:** System sans-serif stack for optimal performance
- **Headings:** Bold, clear hierarchy
- **Body:** Readable, accessible line height and spacing

### Animations

- Subtle fade-in and slide-in animations
- Smooth transitions on hover states
- No excessive motion (respects `prefers-reduced-motion`)

## Content Structure

### Resume Content

Resume data is stored in `content/resume.json` with the following structure:

```typescript
{
  personal: {
    name: string;
    title: string;
    location: string;
    summary: string;
    links: { linkedin: string; github: string };
  };
  experience: Array<{
    company: string;
    position: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
    highlights: string[];
    technologies: string[];
  }>;
  skills: {
    technical: string[];
    soft: string[];
    languages: string[];
  };
  education: Array<{
    school: string;
    degree: string;
    year: number;
  }>;
  volunteering: Array<{
    organization: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
}
```

### Project Data

Project data is stored in `content/projects.json`:

```typescript
{
  projects: Array<{
    id: string;
    title: string;
    description: string;
    technologies: string[];
    featured: boolean;
    links: Array<{
      label: 'GitHub' | 'Live Site' | 'Demo';
      url: string;
    }>;
    date?: string;
  }>;
}
```

## Pages

### Home (`/`)
- Hero section with introduction
- Featured highlights from resume
- Calls-to-action to resume and projects
- LinkedIn link

### Resume (`/resume`)
- Full experience timeline
- Education section
- Comprehensive skills breakdown
- Leadership highlights
- Volunteering information
- PDF download button

### Projects (`/projects`)
- Project portfolio grid (currently "coming soon")
- Designed for easy expansion when projects are added
- Filter by technology (when populated)

### Contact (`/contact`)
- Simple social links (LinkedIn, GitHub)
- Privacy-conscious (no email exposed)

## Development

### For AI Assistants

This codebase is optimized for AI-assisted development. Key practices:

1. **Type Safety:** Full TypeScript coverage with strict mode
2. **Clear Patterns:** Consistent component and file structure
3. **Separation of Concerns:** Data in JSON, logic in components
4. **Documentation:** JSDoc comments on all public functions
5. **Examples:** See `CONTRIBUTING.md` for code patterns

### Adding Content

#### Adding a Project

1. Update `content/projects.json` with project data
2. Verify the project displays on `/projects`
3. Commit with message: `content: add project [name]`

#### Modifying Resume

1. Update `content/resume.json`
2. Changes reflect immediately on `/resume` page
3. Commit with message: `content: update resume`

### Making Changes

See `CONTRIBUTING.md` for detailed development guidelines and AI-optimized workflows.

## Deployment

### To Vercel

```bash
# Push to GitHub
git push origin main

# Vercel auto-deploys on push to main
```

For manual deployment:
```bash
npm run build && npm start
```

### Custom Domain

Configure your domain (iansellar.com) in Vercel settings:
1. Add domain in project settings
2. Update DNS records (provided by Vercel)
3. Verify domain activation

## SEO & Performance

### SEO
- Metadata configured in `app/layout.tsx`
- Open Graph tags for social sharing
- Semantic HTML structure
- Mobile-responsive design

### Performance
- Next.js image optimization
- CSS-in-JS elimination (Tailwind)
- Minimal JavaScript
- Lighthouse targeting: 90+ across all metrics

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## Dark Mode

- Automatically detects system preference via `prefers-color-scheme`
- User can toggle manually (preference stored in localStorage)
- Smooth transitions between light and dark themes

## Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML
- Proper heading hierarchy
- Color contrast ratios ≥ 4.5:1
- Focus indicators on interactive elements
- Keyboard navigation support

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on adding features or content.

For architectural details, see [ARCHITECTURE.md](./ARCHITECTURE.md).

## License

MIT © 2025 Ian Sellar

## Contact

- **LinkedIn:** [linkedin.com/in/ian-sellar](https://linkedin.com/in/ian-sellar)
- **GitHub:** [github.com/isellar](https://github.com/isellar)
- **Website:** [iansellar.com](https://iansellar.com)

---

**Built with Claude and OpenCode** - AI-driven development in action.
