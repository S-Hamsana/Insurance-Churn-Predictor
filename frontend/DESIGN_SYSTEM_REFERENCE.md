# Design System Reference

## Color Palette
```css
Primary Blue:      #2563EB (bg-blue-600)
Secondary Blue:    #1E40AF (bg-blue-700)
Soft Background:   #F8FAFC (bg-slate-50)
Card Background:   #FFFFFF (bg-white)
Success Green:     #16A34A (bg-green-600)
Warning Yellow:    #F59E0B (bg-yellow-600)
Danger Red:        #DC2626 (bg-red-600)
Text Primary:      #0F172A (text-slate-900)
Text Muted:        #64748B (text-slate-600)
Border Light:      #E5E7EB (border-slate-200)
```

## Tailwind Utility Classes

### Buttons
```tsx
// Primary Button - Blue with white text
<button className="btn-primary">Click me</button>

// Secondary Button - Slate background
<button className="btn-secondary">Click me</button>

// Danger Button - Red background
<button className="btn-danger">Delete</button>

// Size variations
<button className="btn-primary px-4 py-2">Small</button>
<button className="btn-primary px-6 py-3">Medium</button>
<button className="btn-primary px-8 py-4">Large</button>

// Full width
<button className="btn-primary w-full">Full Width</button>

// With hover effects (included by default)
<button className="btn-primary hover:shadow-lg">Hover Effect</button>
```

### Cards
```tsx
// Standard card
<div className="card">Content</div>

// Card with color accent
<div className="card bg-blue-50 border-l-4 border-blue-600">Content</div>
<div className="card bg-red-50 border-l-4 border-red-600">Content</div>
<div className="card bg-green-50 border-l-4 border-green-600">Content</div>
<div className="card bg-yellow-50 border-l-4 border-yellow-600">Content</div>

// Card without shadow
<div className="card border-0">Content</div>

// Card with background
<div className="card bg-slate-50">Content</div>
```

### Input Fields
```tsx
// Standard input
<input type="text" className="input-field" placeholder="Type here..." />

// With label
<div>
  <label className="block text-sm font-semibold text-slate-900 mb-3">
    Field Label
  </label>
  <input type="text" className="input-field" />
</div>

// Full width
<input type="text" className="input-field w-full" />
```

### Badges
```tsx
// Success badge (green)
<span className="badge-success">✓ Renew</span>

// Danger badge (red)
<span className="badge-danger">⚠️ Churn</span>
```

### Typography
```tsx
// Page title
<h1 className="text-3xl font-semibold text-slate-900">Page Title</h1>

// Section title
<h2 className="text-xl font-semibold text-slate-900">Section Title</h2>

// Label
<label className="text-sm font-semibold text-slate-900">Label</label>

// Body text
<p className="text-base text-slate-700">Body text</p>

// Muted text
<p className="text-sm text-slate-600 font-medium">Muted text</p>
```

### Layout
```tsx
// Max-width container
<div className="max-w-6xl mx-auto">Content</div>

// Spacing
<div className="space-y-8">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

// Grid layouts
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  <div>Column 1</div>
  <div>Column 2</div>
  <div>Column 3</div>
  <div>Column 4</div>
</div>

// Flexbox
<div className="flex items-center justify-between">
  <div>Left</div>
  <div>Right</div>
</div>
```

## Component Patterns

### Dashboard Metric Card
```tsx
<div className="card border-l-4 border-blue-600">
  <p className="text-sm font-semibold text-slate-600">Metric Label</p>
  <p className="text-4xl font-bold text-slate-900 mt-3">12,345</p>
</div>
```

### Table Header
```tsx
<thead>
  <tr className="bg-slate-100 border-b border-slate-200">
    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
      Column Header
    </th>
  </tr>
</thead>
```

### Status Badge
```tsx
{status === 'active' ? (
  <span className="badge-success">✓ Active</span>
) : (
  <span className="badge-danger">⚠️ Inactive</span>
)}
```

### Info Card
```tsx
<div className="card bg-yellow-50 border-l-4 border-yellow-600">
  <p className="text-yellow-900 font-medium">
    ⚠️ Important information
  </p>
</div>
```

### Form Field
```tsx
<div>
  <label className="block text-sm font-semibold text-slate-900 mb-3">
    Email Address
  </label>
  <input
    type="email"
    className="input-field"
    placeholder="user@example.com"
  />
</div>
```

## Hover & Transition Effects

### Standard Transitions
All elements have smooth transitions:
```css
transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
```

### Button Hover
```css
/* Buttons lift up on hover */
hover:transform translate(-1px)
hover:shadow-lg
```

### Input Focus
```css
/* Blue ring on focus */
focus:border-blue-600
focus:ring-2
focus:ring-blue-500
focus:ring-opacity-20
```

## Spacing Scale
```
p-4 = 1rem (16px)
p-6 = 1.5rem (24px)
px-4 = 1rem horizontal
py-3 = 0.75rem vertical

gap-4 = 1rem
gap-6 = 1.5rem
gap-8 = 2rem

space-y-3 = 0.75rem between items
space-y-6 = 1.5rem between items
space-y-8 = 2rem between items
```

## Responsive Breakpoints
```
Mobile:     < 768px (default)
Tablet:     768px+  (md:)
Desktop:    1024px+ (lg:)

Example:
grid-cols-1 md:grid-cols-2 lg:grid-cols-4
(1 column on mobile, 2 on tablet, 4 on desktop)
```

## Animation Classes
```tsx
// Spin animation (for loading)
<span className="animate-spin">⏳</span>

// Custom slide-in
@keyframes slideIn {
  from { opacity: 0; transform: translateY(-2px); }
  to { opacity: 1; transform: translateY(0); }
}
```

## Best Practices

1. **Always use the utility classes** defined in index.css instead of custom styles
2. **Maintain consistent spacing**: Use gap-6 or space-y-8 between sections
3. **Apply font-semibold** to all labels and headings
4. **Use color-coded left borders** on status cards
5. **Add hover effects** to interactive elements
6. **Keep animations minimal** (0.2s duration)
7. **Use badges** for status indicators
8. **Maintain text contrast** for accessibility

## Color Usage Guidelines

### Backgrounds
- Page: bg-slate-50
- Cards: bg-white
- Hover: bg-slate-100 or hover:bg-opacity-50

### Accents
- Primary actions: bg-blue-600
- Positive state: green (success)
- Warning state: yellow (caution)
- Negative state: red (danger)
- Info state: blue (information)

### Text
- Primary: text-slate-900
- Secondary: text-slate-700
- Muted: text-slate-600
- Disabled: text-slate-400
