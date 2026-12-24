# Frontend Quality Standards

## Responsive Design

### Required Breakpoints

Test and verify layouts at these viewport widths:

- **Mobile**: 375px, 414px (iPhone SE, iPhone 12/13 Pro)
- **Tablet**: 768px, 834px (iPad, iPad Air)
- **Desktop**: 1280px, 1440px, 1920px (Laptop, desktop, large display)

### Layout Requirements

- **Mobile-first approach** — Default styles for small screens, progressively enhance
- **No horizontal overflow** — Content must fit within viewport at all breakpoints
- **Touch targets** — Minimum 44x44px for all interactive elements on mobile
- **Readable text** — Minimum 16px font size on mobile, appropriate line length
- **Stack layouts appropriately** — Multi-column grids should collapse to single column on mobile
- **Navigation** — Mobile navigation must be accessible (hamburger menu if needed, but prefer visible simple nav)
- **Images** — Use responsive images with appropriate sizes for each breakpoint
- **Tables** — Make tables horizontally scrollable or reformat for mobile

### Testing Process

1. Test in Chrome DevTools responsive mode at all required widths
2. Verify on actual mobile device (iPhone or Android) when possible
3. Test landscape and portrait orientations
4. Verify touch interaction and scroll behavior

## Typography

### Consistency

- Use defined type scale from design system (xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl, 7xl)
- Match font weights to hierarchy (400 for body, 500-600 for headings, 700 for emphasis)
- Maintain consistent line height per use case
- Never use arbitrary font sizes or weights

### Readability

- Body text: `max-w-prose` (65ch) for optimal reading
- Line height: 1.5-1.625 for body text, 1.1-1.25 for headings
- Color contrast: Minimum WCAG AA (4.5:1 for normal text, 3:1 for large text)
- Text hierarchy: Clear visual distinction between heading levels
- Paragraph spacing: Consistent vertical rhythm using design system spacing

### Verification

- Read through all copy at each breakpoint
- Verify no orphaned words or awkward line breaks in headings
- Check that code blocks and technical text use monospace font
- Ensure text remains readable on all background colors

## Spacing

### Vertical Rhythm

- Use spacing scale consistently: 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 (in px)
- Section spacing: 96px (py-24) or 128px (py-32) between major sections
- Component spacing: 32px (gap-8) or 48px (gap-12) between related items
- Paragraph spacing: 16px (space-y-4) between paragraphs
- Maintain consistent padding within cards and containers

### Horizontal Alignment

- Content centered with max-width containers
- Consistent page gutters (px-4 mobile, px-6 tablet, px-8 desktop)
- Align text, headings, and components to consistent grid
- Equal spacing between columns in multi-column layouts

### Verification

- Check spacing is visually consistent across pages
- Verify no arbitrary spacing values
- Ensure spacing collapses appropriately on mobile
- Inspect DevTools to confirm spacing values match design system

## Visual Alignment

### Pixel-Perfect Standards

- Icons aligned vertically with adjacent text (use `inline-flex items-center`)
- Buttons aligned in button groups
- Form labels and inputs aligned consistently
- Grid items aligned to baseline or top edge consistently
- Navigation items aligned horizontally and vertically

### Verification Process

1. Overlay a grid in DevTools to verify alignment
2. Check alignment at multiple viewport widths
3. Verify icon and text alignment within buttons and links
4. Ensure card heights are equal in grid layouts (or intentionally varied)
5. Check that borders and dividers align properly

## Accessibility

### Semantic HTML

- Use `<nav>` for navigation regions
- Use `<main>` for primary content
- Use `<section>` with headings for distinct content areas
- Use `<article>` for self-contained content
- Use `<button>` for actions, `<a>` for navigation
- Use heading hierarchy (`h1` → `h2` → `h3`) without skipping levels
- Use `<ul>`/`<ol>` for lists, not `<div>` elements

### ARIA and Labels

- Provide `aria-label` or `aria-labelledby` for icon-only buttons
- Use `aria-current="page"` for current navigation item
- Use `aria-expanded`, `aria-controls` for expandable UI
- Use `role` attributes only when semantic HTML isn't sufficient
- Provide `alt` text for all meaningful images
- Use `aria-hidden="true"` for decorative icons

### Keyboard Navigation

- All interactive elements must be keyboard accessible
- Visible focus indicators on all focusable elements (using `focus-visible:outline-2`)
- Logical tab order matching visual layout
- Skip links for bypassing navigation (if nav is complex)
- Escape key closes modals/menus
- Arrow keys navigate within menus/lists (if applicable)
- Enter/Space activates buttons

### Focus Management

- Never remove focus indicators (`outline: none` without replacement is forbidden)
- Use `focus-visible:` for visible keyboard-only focus rings
- Focus should move logically when opening/closing dialogs
- Return focus to trigger element when closing overlays
- Trap focus within modals while open

### Color and Contrast

- Body text: Minimum 4.5:1 contrast ratio
- Large text (18px+ or 14px+ bold): Minimum 3:1 contrast
- UI components and icons: Minimum 3:1 contrast
- Do not rely on color alone to convey information
- Test with browser DevTools contrast checker

### Screen Reader Support

- Announce dynamic content changes (use ARIA live regions if needed)
- Provide descriptive link text (not "click here" or "read more" alone)
- Label form inputs properly (using `<label>` with `htmlFor`)
- Group related form inputs with `<fieldset>` and `<legend>`
- Announce loading states and errors clearly

### Reduced Motion

- Respect `prefers-reduced-motion: reduce` preference
- Use `motion-reduce:transition-none` to disable animations
- Provide non-animated alternatives for critical UI feedback

## Interaction States

### Required States

Every interactive element must handle:

1. **Default** — Base appearance
2. **Hover** — Visible feedback on mouse hover (desktop only)
3. **Focus** — Visible focus ring for keyboard navigation
4. **Active** — Pressed/clicked state
5. **Disabled** — Clearly non-interactive appearance

### Implementation

- Hover states: Subtle color change, no dramatic transforms
- Focus states: 2px outline with offset using design system accent color
- Active states: Quick visual press feedback (darker shade)
- Disabled states: Reduced opacity (50%) + `cursor-not-allowed`
- Transitions: 150-200ms for state changes

### Touch Devices

- Use `:active` for touch feedback, not just `:hover`
- Touch targets minimum 44x44px
- Avoid hover-dependent interactions (no hover-only content reveals)

## UI States

### Loading States

- Show loading indicator for async operations > 500ms
- Disable interactive elements during loading
- Provide clear loading text or spinner
- Use skeleton screens for content placeholders (if applicable)
- Avoid blocking the entire UI unless necessary

### Error States

- Display error messages clearly and near the relevant field/component
- Use red accent color for errors (define in design system)
- Provide actionable error text ("Email is required" not "Invalid input")
- Do not clear form fields on error
- Move focus to first error field (forms)

### Empty States

- Provide helpful empty state messages
- Explain what content will appear here
- Offer actions to populate the content (if applicable)
- Avoid showing just blank space with no context

### Success States

- Confirm successful actions clearly
- Use green accent color for success messages (define in design system)
- Auto-dismiss success messages after 3-5 seconds (or provide manual dismiss)
- Avoid intrusive modals for minor successes

## Forms

### Field Design

- Clear, descriptive labels above or beside inputs
- Placeholder text is optional and must not replace labels
- Required fields marked visibly (asterisk or "(required)" text)
- Appropriate input types (`email`, `tel`, `url`, `number`)
- Visible validation feedback (error message below field)
- Focus ring on active input field

### Validation

- Validate on blur or submit, not on every keystroke (unless helpful, e.g., password strength)
- Show validation errors clearly below each field
- Error messages must be specific ("Email is required" not "Error")
- Highlight invalid fields with red border or background
- Do not block form submission unnecessarily

### Usability

- Autofocus first field if form is primary page action (use cautiously)
- Tab order follows visual layout
- Enter key submits form (unless textarea is focused)
- Disable submit button while processing, show loading indicator
- Confirm before discarding unsaved changes (if applicable)

## Performance

### Load Time

- Initial page load: < 2 seconds on fast 3G
- Time to Interactive: < 3.5 seconds
- Largest Contentful Paint: < 2.5 seconds
- Cumulative Layout Shift: < 0.1

### Optimization

- Use Next.js Image component for all images
- Lazy load images below the fold
- Minimize JavaScript bundle size (avoid unnecessary dependencies)
- Use code splitting for route-based loading
- Preload critical fonts and assets
- Avoid layout shifts by reserving space for dynamic content

### Verification

- Run Lighthouse audit in Chrome DevTools
- Test on throttled network (Slow 3G, Fast 3G)
- Monitor bundle size with `pnpm build`
- Check for console warnings and errors

## Layout Stability

### Prevent Layout Shift

- Reserve space for images with `width` and `height` attributes
- Reserve space for ads, embeds, and iframes
- Avoid inserting content above existing content after load
- Use CSS aspect ratio for responsive images and videos
- Avoid changing font sizes or layout after font load

### Font Loading

- Fonts are loaded via Next.js Font Optimization (already set up)
- Use `font-display: swap` behavior (Next.js default)
- Variables `--font-geist-sans` and `--font-geist-mono` are defined in layout

### Verification

- Measure Cumulative Layout Shift (CLS) with Lighthouse
- Record page load and watch for content jumping
- Check that images and fonts load without layout shift

## Browser Testing

### Required Browsers

Test in:
- **Chrome** (latest, primary target)
- **Firefox** (latest)
- **Safari** (latest, desktop and iOS)
- **Edge** (latest)

### Fallbacks

- Provide graceful degradation for unsupported features
- Use feature detection, not browser detection
- Test with JavaScript disabled (content should be readable)

### CSS and JavaScript

- Use PostCSS autoprefixer for vendor prefixes (handled by Next.js)
- Avoid experimental CSS features without fallbacks
- Test WebP images with JPEG/PNG fallbacks (Next.js handles this)

## Screenshot-Based Verification

### Process

1. Take screenshots at all required breakpoints
2. Compare visual output to design system standards
3. Verify alignment, spacing, and typography
4. Check color accuracy and contrast
5. Identify and fix visual inconsistencies

### Tools

- Browser DevTools responsive mode
- Percy, Chromatic, or similar visual regression tools (if budget allows)
- Manual side-by-side comparison with design references

## Overflow and Clipping

### Prevention

- Test all content at narrow widths (320px minimum)
- Ensure text wraps, doesn't overflow horizontally
- Tables and code blocks must scroll horizontally if needed, not clip
- Long URLs or unbroken text must use `break-words` or `overflow-wrap`
- Avoid fixed widths that cause clipping on small screens

### Verification

- Scroll horizontally at each breakpoint; there should be no overflow
- Check DevTools for overflow warnings
- Inspect elements with `overflow: hidden` to ensure no unintended clipping

## Code Quality

### Component Structure

- One component per file unless tightly coupled
- Functional components with TypeScript types
- Props interfaces defined explicitly
- Avoid prop drilling beyond 2 levels (consider composition or context)

### TypeScript

- No `any` types (use `unknown` and type guards if necessary)
- Define interfaces for all component props
- Use type inference where clear, explicit types where needed
- Validate external data with zod

### Code Style

- Follow ESLint rules (run `pnpm lint`)
- Use Prettier or consistent formatting (match existing code style)
- Descriptive variable and function names
- Extract magic numbers and strings into constants
- Comment only when logic is non-obvious

## Testing Checklist

Before claiming a page or component is complete:

- [ ] Renders correctly at 375px, 768px, 1280px, 1920px
- [ ] No horizontal overflow at any breakpoint
- [ ] Typography follows design system (sizes, weights, line heights)
- [ ] Spacing is consistent and uses design system values
- [ ] All interactive elements have hover, focus, active, and disabled states
- [ ] Focus indicators are visible and high-contrast
- [ ] Color contrast meets WCAG AA
- [ ] Semantic HTML used appropriately
- [ ] All images have alt text
- [ ] Keyboard navigation works (tab through all interactive elements)
- [ ] No console errors or warnings
- [ ] Lighthouse score > 90 for Accessibility and Performance
- [ ] Works in Chrome, Firefox, Safari
- [ ] Respects `prefers-reduced-motion`
- [ ] Loading, error, empty states are handled
- [ ] No layout shift on page load

This checklist is not optional. Every component and page must meet these standards before it is considered done.
