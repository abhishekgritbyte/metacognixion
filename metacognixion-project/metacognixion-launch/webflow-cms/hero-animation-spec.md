# MetaCognixion Home Hero Animation Specification

## Overview
The hero section establishes MetaCognixion's brand identity: elite, mission-critical, tech-forward. Think "NORAD meets Silicon Valley."

## Layout Structure

```
┌────────────────────────────────────────────────────────────────────┐
│  [EYEBROW]  FLORIDA HQ • GLOBAL EXECUTION                          │
│                                                                    │
│  ████████████████████████                                          │
│  █ GLOBAL EXECUTION.    █         ┌─────────────────────┐         │
│  █ AMERICAN COMMAND.    █         │                     │         │
│  ████████████████████████         │   ORBITAL VISUAL    │         │
│                                    │   (Animated)        │         │
│  [Subheadline text here]          │                     │         │
│                                    └─────────────────────┘         │
│  [CTA Primary]  [CTA Secondary]                                    │
│                                                                    │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│   150+ Projects    │    72hr Response    │    24/7 Coverage        │
└────────────────────────────────────────────────────────────────────┘
```

## Animation Sequences

### 1. Page Load Sequence (0-2s)

| Element | Animation | Timing | Easing |
|---------|-----------|--------|--------|
| Background grid | Fade in | 0-500ms | ease-out |
| Orbital visual | Scale from 0.8 + fade | 0-800ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Eyebrow | Slide up + fade | 200-600ms | ease-out |
| Headline line 1 | Slide up + fade | 300-700ms | ease-out |
| Headline line 2 | Slide up + fade | 400-800ms | ease-out |
| Subheadline | Fade in | 600-1000ms | ease-out |
| CTAs | Scale up + fade | 800-1200ms | spring(1, 100, 10, 0) |
| Stats bar | Slide up + fade | 1000-1400ms | ease-out |

### 2. Orbital Visual (Continuous)

**Structure:**
- 3 concentric orbital rings
- Glowing center node (pulsing)
- 3-4 orbiting particles (different speeds)
- Floating tech icons around perimeter

**Ring Animations:**
```css
/* Inner ring - fastest */
.orbit-inner {
  animation: rotate 15s linear infinite;
}

/* Middle ring - medium, reverse */
.orbit-middle {
  animation: rotate 25s linear infinite reverse;
}

/* Outer ring - slowest */
.orbit-outer {
  animation: rotate 40s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

**Center Glow:**
```css
.center-glow {
  animation: pulse-glow 3s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% { 
    opacity: 0.4; 
    transform: scale(1);
    filter: blur(40px);
  }
  50% { 
    opacity: 0.7; 
    transform: scale(1.1);
    filter: blur(60px);
  }
}
```

**Orbiting Particles:**
```css
.particle {
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}
```

### 3. Background Grid

**CSS Grid Pattern:**
```css
.bg-grid {
  background-image: 
    linear-gradient(rgba(0, 255, 136, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 136, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: grid-pulse 10s ease-in-out infinite;
}

@keyframes grid-pulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.5; }
}
```

### 4. Headline Gradient Animation

```css
.gradient-text {
  background: linear-gradient(
    135deg, 
    #00ff88 0%, 
    #00d4ff 50%, 
    #ff00ff 100%
  );
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient-shift 5s ease infinite;
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

### 5. CTA Button Hover

```css
.cta-primary {
  transition: all 0.3s ease;
  box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
}

.cta-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 40px rgba(0, 255, 136, 0.5);
}
```

### 6. Stats Counter Animation

On scroll into view, animate numbers from 0:
- Duration: 2000ms
- Easing: ease-out
- Format numbers with appropriate suffixes (150+, 72hr, 24/7)

```javascript
// Intersection Observer trigger
// Count up animation on view
function animateValue(element, start, end, duration) {
  const range = end - start;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out
    element.textContent = Math.floor(start + range * eased);
    if (progress < 1) requestAnimationFrame(update);
  }
  
  requestAnimationFrame(update);
}
```

## Responsive Behavior

### Desktop (1200px+)
- Full two-column layout
- Orbital visual visible
- All animations active

### Tablet (768px - 1199px)
- Single column, orbital visual below headline
- Reduced orbital size (60%)
- Simplified particle animations

### Mobile (< 768px)
- Hide orbital visual entirely
- Simplified background grid (larger cells)
- Faster animation timings (reduce by 30%)
- Stats bar stacks vertically

## Lottie Alternative

If implementing with Lottie instead of CSS:

**File:** `hero-orbital.json`
**Dimensions:** 600x600
**Frame rate:** 30fps
**Duration:** 10s (loop)

**Layers:**
1. Outer ring rotation
2. Middle ring rotation (reverse)
3. Inner ring rotation
4. Center glow pulse
5. Particle 1 orbit
6. Particle 2 orbit
7. Particle 3 orbit
8. Ambient particles (sparkles)

## Performance Considerations

1. **Use `will-change`** on animated elements
2. **GPU acceleration** via `transform` and `opacity` only
3. **Reduce motion** media query support:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

4. **Intersection Observer** for below-fold animations
5. **Lazy load** Lottie if used

## Color Palette Reference

| Name | Hex | Usage |
|------|-----|-------|
| Primary | #00ff88 | CTAs, accents, primary glow |
| Secondary | #00d4ff | Secondary elements, gradients |
| Accent | #ff00ff | Highlights, tertiary |
| Dark BG | #030508 | Main background |
| Dark Surface | #0a0e14 | Cards, elevated surfaces |
| Text Primary | #ffffff | Headlines |
| Text Secondary | #8892a4 | Body text |
