# YogaSahasra Theme Documentation

## Overview
YogaSahasra is a comprehensive yoga and wellness website theme built with React, Tailwind CSS, and custom CSS variables. The theme provides a calming, professional aesthetic perfect for yoga studios, wellness centers, and meditation practices.

## Color Palette

### Primary Colors (Sage Green)
- **Primary 50-100**: Light sage greens for backgrounds
- **Primary 500-600**: Main brand colors for CTAs and accents
- **Primary 700-900**: Dark greens for text and strong elements

### Secondary Colors (Ocean Blue)
- **Secondary 50-100**: Light blues for secondary backgrounds
- **Secondary 500-600**: Supporting brand colors
- **Secondary 700-900**: Dark blues for text and borders

### Accent Colors (Golden Yellow)
- **Accent 50-100**: Light yellows for highlights
- **Accent 500-600**: Warm accent colors
- **Accent 700-900**: Rich golds for special elements

### Yoga Semantic Colors
- **Sage**: `#84cc16` - Nature-inspired green
- **Mint**: `#10b981` - Fresh, calming green
- **Ocean**: `#06b6d4` - Tranquil blue
- **Sunset**: `#f59e0b` - Warm golden yellow
- **Earth**: `#a3a3a3` - Grounding neutral

## Typography

### Fonts
- **Primary**: Inter (sans-serif) - Clean, modern, highly readable
- **Headings**: Playfair Display (serif) - Elegant, sophisticated
- **Monospace**: JetBrains Mono - For code elements

### Font Sizes
- Responsive scaling from mobile to desktop
- Optimized line heights for readability
- Consistent spacing ratios

## Components

### Buttons
```jsx
// Primary CTA Button
<button className="yoga-btn-primary">Start Your Journey</button>

// Secondary Button
<button className="yoga-btn-secondary">Learn More</button>

// Ghost Button
<button className="yoga-btn-ghost">Watch Video</button>
```

### Cards
```jsx
// Standard Card
<div className="yoga-card">
  <h3>Card Title</h3>
  <p>Card content...</p>
</div>

// Elevated Card
<div className="yoga-card-elevated">
  <h3>Premium Card</h3>
  <p>Enhanced content...</p>
</div>
```

### Typography Classes
```jsx
<h1 className="yoga-heading-1">Main Heading</h1>
<h2 className="yoga-heading-2">Section Heading</h2>
<h3 className="yoga-heading-3">Subsection Heading</h3>

<p className="yoga-body-large">Large body text</p>
<p className="yoga-body">Regular body text</p>
<p className="yoga-body-small">Small body text</p>
<span className="yoga-caption">Caption text</span>
```

### Layout Classes
```jsx
<div className="yoga-container">
  <section className="yoga-section">
    <h2>Section Content</h2>
  </section>

  <section className="yoga-section-lg">
    <h2>Large Section</h2>
  </section>
</div>
```

### Background Gradients
```jsx
<div className="yoga-gradient-primary">Primary gradient background</div>
<div className="yoga-gradient-secondary">Secondary gradient background</div>
<div className="yoga-gradient-accent">Accent gradient background</div>
<div className="yoga-gradient-sunset">Sunset gradient background</div>
<div className="yoga-gradient-ocean">Ocean gradient background</div>
```

### Animations
```jsx
<div className="yoga-animate-float">Floating element</div>
<div className="yoga-animate-pulse-gentle">Gentle pulsing</div>
<div className="yoga-animate-breathe">Breathing animation</div>
```

## Usage Examples

### Hero Section
```jsx
<section className="yoga-hero-bg yoga-section">
  <div className="yoga-container">
    <h1 className="yoga-heading-1">Find Inner Peace</h1>
    <p className="yoga-body-large">Transform your practice...</p>
    <button className="yoga-btn-primary">Get Started</button>
  </div>
</section>
```

### Feature Cards
```jsx
<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
  <div className="yoga-card text-center">
    <div className="yoga-feature-icon mb-4">
      <HeartIcon />
    </div>
    <h3 className="yoga-heading-3">Mindfulness</h3>
    <p className="yoga-body">Connect breath to motion...</p>
  </div>
</div>
```

### Call-to-Action Section
```jsx
<section className="yoga-cta-section yoga-section">
  <div className="yoga-container text-center">
    <h2 className="yoga-heading-2">Ready to Begin?</h2>
    <button className="yoga-btn-secondary">Join Now</button>
  </div>
</section>
```

## Customization

### Color Customization
Modify the CSS custom properties in `src/theme.css` to adjust colors:

```css
:root {
  --yoga-primary-500: #your-color;
  --yoga-primary-600: #your-darker-color;
  /* ... */
}
```

### Font Customization
Update font families in the Tailwind config or CSS variables:

```javascript
// tailwind.config.cjs
fontFamily: {
  sans: ['Your-Font', 'Inter', 'system-ui', 'sans-serif'],
  serif: ['Your-Serif-Font', 'Playfair Display', 'Georgia', 'serif'],
}
```

### Spacing Customization
Adjust spacing variables in `src/theme.css`:

```css
:root {
  --yoga-space-md: 1.25rem; /* Increase default spacing */
  --yoga-space-lg: 2rem;
}
```

## Accessibility
- High contrast ratios for text readability
- Focus indicators for keyboard navigation
- Screen reader support with semantic HTML
- Responsive design for all devices
- Reduced motion support for animations

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox support required
- CSS Custom Properties support required
- ES6+ JavaScript features

## File Structure
```
src/
├── theme.css          # Main theme styles and variables
├── index.css          # Tailwind imports and global styles
├── components/
│   ├── Header.jsx     # Navigation component
│   └── ...
├── screens/
│   ├── HomeScreen.jsx # Main landing page
│   └── ...
└── ...
```

## Contributing
When adding new components, use the established naming conventions:
- `yoga-` prefix for custom classes
- Semantic color names
- Consistent spacing and typography scales