# Design System

## Design Direction

- 80% premium personal developer portfolio
- 20% subtle AI engineering studio aesthetic
- Dark, sophisticated, and minimal
- Strong editorial typography with generous whitespace
- Restrained emerald/green accents for intentional highlights
- Subtle technical details that reward attention

**Avoid:** Generic AI website aesthetics, excessive gradients, glowing effects, unnecessary glassmorphism, repetitive cards, decorative elements without purpose.

## Color Palette

### Base Colors

Define in `@theme inline` block in `globals.css`:

```css
/* Neutrals - Dark-first palette */
--color-neutral-950: #0a0a0a;    /* True black background */
--color-neutral-900: #171717;    /* Elevated surfaces */
--color-neutral-800: #262626;    /* Card backgrounds */
--color-neutral-700: #404040;    /* Borders, dividers */
--color-neutral-600: #525252;    /* Disabled text */
--color-neutral-500: #737373;    /* Muted text */
--color-neutral-400: #a3a3a3;    /* Secondary text */
--color-neutral-300: #d4d4d4;    /* Primary text on dark */
--color-neutral-200: #e5e5e5;    /* Hover states */
--color-neutral-100: #f5f5f5;    /* Light backgrounds */
--color-neutral-50: #fafafa;     /* White surfaces */

/* Emerald Accents - Restrained and intentional */
--color-accent-950: #022c22;
--color-accent-900: #064e3b;
--color-accent-800: #065f46;
--color-accent-700: #047857;
--color-accent-600: #059669;     /* Primary accent */
--color-accent-500: #10b981;     /* Hover state */
--color-accent-400: #34d399;
--color-accent-300: #6ee7b7;
--color-accent-200: #a7f3d0;
--color-accent-100: #d1fae5;
--color-accent-50: #ecfdf5;
```

### Semantic Colors

```css
--color-background: var(--color-neutral-950);
--color-surface: var(--color-neutral-900);
--color-surface-elevated: var(--color-neutral-800);
--color-border: var(--color-neutral-700);
--color-border-subtle: rgba(255, 255, 255, 0.05);

--color-text-primary: var(--color-neutral-300);
--color-text-secondary: var(--color-neutral-400);
--color-text-muted: var(--color-neutral-500);
--color-text-accent: var(--color-accent-500);

--color-link: var(--color-neutral-300);
--color-link-hover: var(--color-accent-500);

--color-focus-ring: var(--color-accent-600);
```

## Typography

### Font Families

Already loaded in `layout.tsx`:
- **Geist Sans** (`--font-geist-sans`) — Primary UI font, variable weight
- **Geist Mono** (`--font-geist-mono`) — Code and technical details, variable weight

Apply via Tailwind classes: `font-sans` and `font-mono`

### Type Scale

Define in `@theme inline`:

```css
/* Font sizes with editorial scale */
--font-size-xs: 0.75rem;      /* 12px */
--font-size-sm: 0.875rem;     /* 14px */
--font-size-base: 1rem;        /* 16px */
--font-size-lg: 1.125rem;     /* 18px */
--font-size-xl: 1.25rem;      /* 20px */
--font-size-2xl: 1.5rem;      /* 24px */
--font-size-3xl: 1.875rem;    /* 30px */
--font-size-4xl: 2.25rem;     /* 36px */
--font-size-5xl: 3rem;        /* 48px */
--font-size-6xl: 3.75rem;     /* 60px */
--font-size-7xl: 4.5rem;      /* 72px */
```

### Font Weights

Geist Sans is a variable font. Use these weights:

```css
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
```

### Line Heights

```css
--line-height-tight: 1.1;
--line-height-snug: 1.25;
--line-height-normal: 1.5;
--line-height-relaxed: 1.625;
--line-height-loose: 1.75;
```

### Typography Hierarchy

| Element | Size | Weight | Line Height | Use Case |
|---------|------|--------|-------------|----------|
| Display | 5xl-7xl | 600-700 | tight | Hero headlines |
| H1 | 4xl-5xl | 600 | tight | Page titles |
| H2 | 3xl-4xl | 600 | snug | Major sections |
| H3 | 2xl-3xl | 600 | snug | Subsections |
| H4 | xl-2xl | 600 | snug | Card titles |
| Body Large | lg | 400 | relaxed | Intro paragraphs |
| Body | base | 400 | normal | Standard text |
| Body Small | sm | 400 | normal | Secondary text |
| Caption | xs | 400 | normal | Labels, metadata |
| Code | sm | 400 | normal | Inline code |

### Maximum Line Width

For optimal readability:
- Body text: `max-w-prose` (65ch, ~650px)
- Display text: `max-w-4xl` (~896px)
- Narrow content: `max-w-2xl` (~672px)

## Spacing Scale

Use Tailwind's default scale (consistent with 4px base):

```
0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10,
11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96
```

Values are in 0.25rem increments (4px base).

### Vertical Rhythm

- Section spacing: `py-24` (96px) or `py-32` (128px) for major sections
- Subsection spacing: `py-16` (64px) or `py-20` (80px)
- Component spacing: `gap-8` (32px), `gap-12` (48px), `gap-16` (64px)
- Typography spacing: `space-y-4` (16px) for paragraphs, `space-y-6` (24px) for sections

## Layout

### Container Widths

```css
--width-container-sm: 640px;
--width-container-md: 768px;
--width-container-lg: 1024px;
--width-container-xl: 1280px;
--width-container-2xl: 1536px;
```

Default content container: `max-w-6xl` (1152px) with `mx-auto px-6 lg:px-8`

### Page Gutters

- Mobile: `px-4` (16px)
- Tablet: `px-6` (24px)
- Desktop: `px-8` (32px)

### Grid System

Use CSS Grid or Flexbox with Tailwind utilities:
- `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Consistent gap: `gap-6` (24px) or `gap-8` (32px)

## Responsive Breakpoints

Tailwind default breakpoints:

```css
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

**Design mobile-first.** Default styles are for mobile, then add `md:`, `lg:`, etc.

## Border Radius

```css
--radius-sm: 0.25rem;   /* 4px - small elements */
--radius-md: 0.375rem;  /* 6px - buttons, inputs */
--radius-lg: 0.5rem;    /* 8px - cards */
--radius-xl: 0.75rem;   /* 12px - large cards */
--radius-2xl: 1rem;     /* 16px - prominent elements */
--radius-full: 9999px;  /* Fully rounded */
```

Default for cards and surfaces: `rounded-lg`

## Borders

- Default border: `border border-neutral-700`
- Subtle border: `border border-neutral-700/30` or `border-neutral-700/50`
- Accent border: `border border-accent-600`

Border width: Use default `border` (1px). Avoid thick borders.

## Shadows

Subtle shadows only, avoid heavy drop shadows:

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.3);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.3);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -4px rgba(0, 0, 0, 0.4);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.4);
```

Prefer subtle elevation changes over heavy shadows. Use `shadow-sm` or `shadow-md` sparingly.

## Component Patterns

### Buttons

**Primary Button:**
```tsx
className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md
           bg-accent-600 hover:bg-accent-500 active:bg-accent-700
           text-neutral-950 font-medium text-base
           transition-colors duration-150
           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 
           focus-visible:outline-accent-600"
```

**Secondary Button:**
```tsx
className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md
           border border-neutral-700 hover:border-neutral-600 hover:bg-neutral-800
           text-neutral-300 font-medium text-base
           transition-colors duration-150
           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 
           focus-visible:outline-neutral-600"
```

**Ghost Button:**
```tsx
className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md
           text-neutral-400 hover:text-neutral-300 hover:bg-neutral-800
           font-medium text-sm
           transition-colors duration-150"
```

### Links

**Standard Link:**
```tsx
className="text-neutral-300 hover:text-accent-500 underline-offset-4 
           hover:underline transition-colors duration-150
           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 
           focus-visible:outline-accent-600"
```

**Nav Link:**
```tsx
className="text-neutral-400 hover:text-neutral-300 transition-colors duration-150
           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 
           focus-visible:outline-accent-600"
```

### Cards

**Standard Card:**
```tsx
className="rounded-lg border border-neutral-700 bg-neutral-900 p-6
           hover:border-neutral-600 transition-colors duration-200"
```

**Elevated Card:**
```tsx
className="rounded-xl border border-neutral-700 bg-neutral-800 p-8
           shadow-md hover:shadow-lg hover:border-neutral-600 
           transition-all duration-200"
```

### Navigation

Keep navigation minimal:
- Sticky header with subtle backdrop blur: `sticky top-0 z-50 backdrop-blur-md bg-neutral-950/80 border-b border-neutral-700/50`
- Logo on left, nav links on right
- Horizontal padding: `px-6 lg:px-8`
- Vertical padding: `py-4`

## Icons

- Use `lucide-react` icons
- Default size: `size-5` (20px) for inline, `size-6` (24px) for standalone
- Stroke width: `strokeWidth={2}` (default) or `strokeWidth={1.5}` for lighter feel
- Align with text using `inline-flex items-center gap-2`

## Animation

### Duration

```css
--duration-fast: 150ms;
--duration-base: 200ms;
--duration-slow: 300ms;
```

### Easing

```css
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in: cubic-bezier(0.4, 0, 1, 1);
```

Use `transition-colors`, `transition-opacity`, `transition-transform` with appropriate duration.

### Reduced Motion

Always respect user preferences:

```tsx
"transition-colors duration-200 motion-reduce:transition-none"
```

Disable animations for users with `prefers-reduced-motion: reduce`.

## Interactive States

### Hover
- Subtle color shifts
- Slight border brightness increase
- Background lightening on dark surfaces
- No dramatic scale changes

### Focus
- Visible focus ring using `focus-visible:outline-2 focus-visible:outline-offset-2`
- Accent color ring: `focus-visible:outline-accent-600`
- Never remove focus indicators

### Active
- Slightly darker/pressed appearance
- Quick feedback (100-150ms)

### Disabled
- Reduced opacity: `opacity-50`
- Cursor: `cursor-not-allowed`
- Remove hover states

## Accessibility

- Minimum touch target: 44x44px (use `min-h-11 min-w-11` or padding)
- Color contrast: WCAG AA minimum (4.5:1 for body text, 3:1 for large text)
- Focus indicators: Always visible and high contrast
- Semantic HTML: Use `<nav>`, `<main>`, `<section>`, `<article>`, `<button>`, `<a>` appropriately
- Alt text for all images
- ARIA labels where needed

## Usage Rules

1. **Always use design tokens** — No arbitrary values like `text-[#abc123]` or `p-[13px]`
2. **Maintain vertical rhythm** — Use consistent spacing multipliers
3. **Limit color palette** — Primarily neutrals with restrained accent usage
4. **Prioritize readability** — Generous line height and appropriate text width
5. **Keep animations subtle** — Purposeful motion, not decoration
6. **Test in dark mode** — This is a dark-first design
7. **Respect accessibility** — Focus states, semantic HTML, keyboard navigation
8. **Verify responsive behavior** — Test mobile, tablet, and desktop layouts
