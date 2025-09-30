# 🎨 Color System Documentation

## Overview

This project uses a **professional, scalable color system** built with **OKLCH** color space.

---

### OKLCH Format

```css
oklch(L% C H)
```

- **L** (Lightness): 0-100%
- **C** (Chroma): 0-0.4 (saturation)
- **H** (Hue): 0-360 degrees

---

## Color Palette

### 1. Neutral Colors (Slate-based)

**Use for:** Text, borders, backgrounds, UI structure

```css
--neutral-50   /* Lightest - backgrounds */
--neutral-100  /* Very light - subtle backgrounds */
--neutral-200  /* Light - borders */
--neutral-300  /* Medium-light - disabled states */
--neutral-400  /* Medium - placeholders */
--neutral-500  /* Base - secondary text */
--neutral-600  /* Medium-dark - muted text */
--neutral-700  /* Dark - body text */
--neutral-800  /* Darker - headings */
--neutral-900  /* Very dark - primary text */
--neutral-950  /* Darkest - emphasis */
```

### 2. Primary Colors (Professional Blue)

**Use for:** Main actions, links, focus states, brand elements

```css
--primary-50   /* Lightest - hover backgrounds */
--primary-100  /* Very light - subtle highlights */
--primary-200  /* Light - disabled buttons */
--primary-300  /* Medium-light */
--primary-400  /* Medium */
--primary-500  /* Base - default primary */
--primary-600  /* Medium-dark - primary buttons */
--primary-700  /* Dark - hover states */
--primary-800  /* Darker */
--primary-900  /* Very dark */
--primary-950  /* Darkest - emphasis */
```

### 3. Success Colors (Green)

**Use for:** Completed actions, confirmations, resolved grievances

```css
--success-500  /* Base success color */
--success-600  /* Success buttons */
--success-700  /* Success hover states */
```

### 4. Warning Colors (Amber)

**Use for:** Caution messages, pending states, in-progress grievances

```css
--warning-500  /* Base warning color */
--warning-600  /* Warning buttons */
--warning-700  /* Warning hover states */
```

### 5. Error Colors (Red)

**Use for:** Errors, destructive actions, rejected grievances

```css
--error-500    /* Base error color */
--error-600    /* Error buttons */
--error-700    /* Error hover states */
```

### 6. Info Colors (Cyan)

**Use for:** Informational messages, tips, help text

```css
--info-500     /* Base info color */
--info-600     /* Info buttons */
--info-700     /* Info hover states */
```

---

## Semantic Tokens (Recommended)

**Always use semantic tokens instead of direct color values** for better maintainability and automatic dark mode support.

### Background & Foreground

```tsx
className = "bg-background text-foreground";
```

### Cards & Surfaces

```tsx
className = "bg-card text-card-foreground";
```

### Primary Actions

```tsx
className = "bg-primary text-primary-foreground hover:bg-primary-700";
```

### Secondary Actions

```tsx
className = "bg-secondary text-secondary-foreground";
```

### Muted/Subtle Elements

```tsx
className = "bg-muted text-muted-foreground";
```

### Destructive Actions

```tsx
className = "bg-destructive text-destructive-foreground";
```

### Borders & Inputs

```tsx
className = "border border-border";
className = "border border-input";
```

### Focus Rings

```tsx
className = "focus:ring-2 focus:ring-ring";
```

---

## Usage Examples

### 1. Button Component

```tsx
// Primary Button
<button className="bg-primary text-primary-foreground hover:bg-primary-700 px-4 py-2 rounded-lg transition-colors">
  Submit Grievance
</button>

// Secondary Button
<button className="bg-secondary text-secondary-foreground hover:bg-neutral-200 px-4 py-2 rounded-lg transition-colors">
  Cancel
</button>

// Destructive Button
<button className="bg-destructive text-destructive-foreground hover:bg-error-700 px-4 py-2 rounded-lg transition-colors">
  Delete
</button>
```

### 2. Status Badges

```tsx
// Success Badge
<span className="bg-success-100 text-success-700 px-3 py-1 rounded-full text-sm font-medium">
  Resolved
</span>

// Warning Badge
<span className="bg-warning-100 text-warning-700 px-3 py-1 rounded-full text-sm font-medium">
  Pending
</span>

// Error Badge
<span className="bg-error-100 text-error-700 px-3 py-1 rounded-full text-sm font-medium">
  Rejected
</span>

// Info Badge
<span className="bg-info-100 text-info-700 px-3 py-1 rounded-full text-sm font-medium">
  New
</span>
```

### 3. Cards

```tsx
<div className="bg-card text-card-foreground border border-border rounded-lg p-6 shadow-sm">
  <h3 className="text-lg font-semibold text-foreground">Grievance #1234</h3>
  <p className="text-muted-foreground mt-2">Description of the issue...</p>
</div>
```

### 4. Form Inputs

```tsx
<input
  type="text"
  className="w-full px-4 py-2 border border-input bg-background text-foreground rounded-lg focus:ring-2 focus:ring-ring focus:border-primary outline-none transition-all"
  placeholder="Enter your grievance..."
/>
```

### 5. Alert Messages

```tsx
// Success Alert
<div className="bg-success-50 border border-success-200 text-success-800 p-4 rounded-lg">
  Your grievance has been submitted successfully!
</div>

// Error Alert
<div className="bg-error-50 border border-error-200 text-error-800 p-4 rounded-lg">
  Failed to submit grievance. Please try again.
</div>

// Warning Alert
<div className="bg-warning-50 border border-warning-200 text-warning-800 p-4 rounded-lg">
  Your session will expire in 5 minutes.
</div>

// Info Alert
<div className="bg-info-50 border border-info-200 text-info-800 p-4 rounded-lg">
  You have 3 pending grievances.
</div>
```

### 6. Navigation

```tsx
<nav className="bg-card border-b border-border">
  <a href="/" className="text-foreground hover:text-primary transition-colors">
    Home
  </a>
  <a href="/dashboard" className="text-primary font-medium">
    Dashboard
  </a>
</nav>
```

---

## Best Practices

### ✅ DO:

- Use semantic tokens (`bg-primary`, `text-foreground`) instead of direct colors
- Use appropriate status colors for grievance states
- Maintain consistent spacing and sizing
- Test color contrast for accessibility
- Use `hover:` and `focus:` states for interactive elements

### ❌ DON'T:

- Don't use arbitrary color values like `bg-[#3b82f6]`
- Don't mix color systems (stick to the defined palette)
- Don't use colors without considering accessibility
- Don't hardcode colors in components

---

## Extending the Color System

### Adding a New Color Scale

1. Define the scale in `globals.css`:

```css
:root {
  --custom-50: oklch(96% 0.03 180);
  --custom-100: oklch(92% 0.06 180);
  /* ... continue the scale */
  --custom-900: oklch(25% 0.07 180);
}
```

2. Add to Tailwind theme:

```css
@theme inline {
  --color-custom-50: var(--custom-50);
  --color-custom-100: var(--custom-100);
  /* ... */
}
```

3. Use in components:

```tsx
<div className="bg-custom-100 text-custom-700">Custom color</div>
```

---

## Color Accessibility

All color combinations meet **WCAG AA** standards for contrast:

- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum
- UI components: 3:1 minimum

Test your color combinations:

- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [OKLCH Color Picker](https://oklch.com/)

---

## Quick Reference

| Use Case         | Tailwind Classes                                                 |
| ---------------- | ---------------------------------------------------------------- |
| Page background  | `bg-background text-foreground`                                  |
| Card/Panel       | `bg-card text-card-foreground border border-border`              |
| Primary button   | `bg-primary text-primary-foreground hover:bg-primary-700`        |
| Secondary button | `bg-secondary text-secondary-foreground hover:bg-neutral-200`    |
| Danger button    | `bg-destructive text-destructive-foreground hover:bg-error-700`  |
| Input field      | `border border-input bg-background focus:ring-2 focus:ring-ring` |
| Muted text       | `text-muted-foreground`                                          |
| Success state    | `bg-success-100 text-success-700`                                |
| Warning state    | `bg-warning-100 text-warning-700`                                |
| Error state      | `bg-error-100 text-error-700`                                    |
| Info state       | `bg-info-100 text-info-700`                                      |

---

## Support

For questions or issues with the color system, refer to:

- This documentation
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [OKLCH Color Picker](https://oklch.com/)
