# KeyHunter Component Library

## Architecture

Professional, reusable component-based architecture following best practices.

## Layout Components

### PageLayout
Full-page wrapper with animated background and gradient.
```jsx
<PageLayout>
  {/* Your content */}
</PageLayout>
```

### Container
Responsive container with max-width control.
```jsx
<Container maxWidth="4xl">
  {/* Your content */}
</Container>
```

## UI Components

### Button
Versatile button component with multiple variants.
```jsx
<Button variant="primary" size="lg" onClick={handleClick}>
  Click Me
</Button>
```
**Variants**: primary, secondary, outline, ghost, danger
**Sizes**: sm, md, lg

### Card
Flexible card component with glass morphism effects.
```jsx
<Card variant="glass" hover glow>
  {/* Card content */}
</Card>
```
**Variants**: default, glass, solid, accent

### FeatureCard
Pre-styled card for displaying features.
```jsx
<FeatureCard
  icon="🔐"
  title="5 Levels"
  description="Progressive challenges"
  color="primary"
/>
```

### GlowIcon
Animated key icon with glow effect.
```jsx
<GlowIcon color="#F7B801" size={96} />
```

### Typography
Semantic heading and text components.
```jsx
<Heading level={1} gradient>KeyHunter</Heading>
<Text variant="body">Welcome message</Text>
```

## Theme

All components use the KeyHunter theme defined in `src/styles/theme.js`:
- Colors: primary, secondary, accent, dark, darker, light
- Fonts: Orbitron (headings), Inter (body), Fira Code (mono)
- Animations: float, glow, pulse
- Shadows: glow effects for CTF aesthetic

## Usage

Import components from index files:
```jsx
import { PageLayout, Container } from './components/layout';
import { Button, Card, Heading } from './components/ui';
```

## Best Practices

1. Always use components instead of direct Tailwind classes
2. Pass props for customization
3. Use semantic HTML through components
4. Maintain consistent spacing and sizing
5. Follow the established color palette
