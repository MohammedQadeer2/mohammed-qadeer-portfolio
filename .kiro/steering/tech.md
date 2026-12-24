# Technology Stack

## Core Technologies

- **Next.js**: 16.5.3 (App Router)
- **React**: 19.3.1
- **TypeScript**: ^5
- **Tailwind CSS**: 4.3.3 (with @tailwindcss/turbopack 4.3.3)
- **Node.js**: ^20

## Installed Packages

### Dependencies
- `framer-motion`: ^15.0.3 — Animation library
- `lucide-react`: ^1.96.0 — Icon library
- `mongodb`: ^8.0.0 — Database client (if needed for future features)
- `zod`: ^4.6.7 — Schema validation

### Dev Dependencies
- `eslint`: ^10
- `eslint-config-next`: 16.5.3

## Package Manager

`pnpm` 12.21.0 is the required package manager for this project.

## Application Architecture

### App Router Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles and Tailwind imports
└── (future)
    ├── components/         # Shared React components
    ├── lib/               # Utilities, helpers, and configuration
    └── types/             # TypeScript type definitions
```

### Path Aliases

- `@/*` maps to `./src/*` (configured in tsconfig.json)

## Styling Approach

### Tailwind CSS 4.x Configuration

This project uses **Tailwind CSS v4**, which has a fundamentally different configuration approach than v3:

- **No `tailwind.config.ts` file** — Configuration is done in CSS using `@theme` blocks
- CSS variables are defined in `globals.css` using `@theme inline { }`
- Import Tailwind with `@import "tailwindcss";`
- Theme customization happens in CSS, not JavaScript

### Current Theme Setup

Located in `src/app/globals.css`:

```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}
```

**Important:** All design tokens, color palette, spacing scale, typography, and other theme values must be added to the `@theme inline` block in `globals.css`. Do not create a `tailwind.config.ts` file.

### Font Loading

Fonts are loaded in `layout.tsx` using Next.js Font Optimization:

- **Geist Sans** (variable font) → `--font-geist-sans`
- **Geist Mono** (variable font) → `--font-geist-mono`

Both fonts are variable fonts with `subsets: ["latin"]`.

## Component Strategy

- Use functional components with TypeScript
- Prefer composition over prop drilling
- Extract reusable components only when patterns emerge across multiple pages
- Avoid premature abstraction
- Keep components colocated with their usage until they're genuinely shared

## State Management

- Start with React hooks and built-in state management
- Avoid introducing global state libraries unless complexity demands it
- Use URL state for shareable UI states when appropriate

## Styling Conventions

- Utility-first with Tailwind CSS
- Use design system tokens (from `@theme` block) instead of arbitrary values
- Component-specific styles via Tailwind utilities
- Responsive design using Tailwind breakpoints (sm, md, lg, xl, 2xl)
- Dark mode via CSS variables and `dark:` variants

## Animation

Use `framer-motion` for:
- Page transitions
- Scroll-triggered animations
- Interactive hover states
- Loading states

Keep animations subtle and purposeful. Respect `prefers-reduced-motion`.

## Icons

Use `lucide-react` for all icons. It provides a consistent, well-designed icon set.

## Data Validation

Use `zod` for:
- Form validation
- API request/response validation
- Environment variable validation
- Configuration schema enforcement

## API Routes (if needed)

- Use Next.js App Router Route Handlers (`app/api/*/route.ts`)
- Validate inputs with zod
- Return appropriate HTTP status codes
- Handle errors gracefully with typed error responses

## TypeScript Configuration

- Strict mode enabled
- Path aliases configured
- Target ES2017 for broad compatibility
- JSX compiled to `react-jsx`

## Development Workflow

```bash
pnpm dev      # Start development server
pnpm build    # Production build
pnpm start    # Start production server
pnpm lint     # Run ESLint
```

## Constraints

- **No CSS-in-JS libraries** — Use Tailwind utilities and CSS variables
- **No jQuery or legacy dependencies**
- **Avoid heavy dependencies** — Keep the bundle size reasonable
- **Prefer web platform APIs** over abstractions when practical
- **No arbitrary Tailwind values** — All values should come from design tokens
- **Do not create `tailwind.config.ts`** — Use CSS `@theme` blocks instead
