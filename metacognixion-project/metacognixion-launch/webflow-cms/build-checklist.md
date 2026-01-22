# MetaCognixion Webflow Build Checklist

## Pre-Build Setup

- [ ] Create Webflow project with custom domain
- [ ] Configure hosting settings
- [ ] Add Google Fonts: Orbitron, Rajdhani, JetBrains Mono
- [ ] Import brand color swatches to global styles
- [ ] Set up style guide page

## Global Styles Configuration

### Typography Classes
```
Naming Convention: [element]-[variant]

h1-display     - Hero headlines (Orbitron, 72px desktop)
h1-page        - Page titles (Orbitron, 48px)
h2-section     - Section headers (Orbitron, 36px)
h3-card        - Card headers (Orbitron, 24px)
h4-label       - Labels (Rajdhani, 14px, uppercase, tracking)

p-body         - Body text (Rajdhani, 18px)
p-body-sm      - Small body (Rajdhani, 16px)
p-caption      - Captions (Rajdhani, 14px)
p-code         - Code text (JetBrains Mono, 14px)
```

### Color Classes
```
bg-dark-1      - #030508 (Darkest)
bg-dark-2      - #0a0e14 
bg-dark-3      - #111820
bg-dark-4      - #1a2230 (Lightest dark)

text-primary   - #ffffff
text-secondary - #8892a4
text-accent    - #00ff88

accent-primary    - #00ff88 (Green)
accent-secondary  - #00d4ff (Cyan)
accent-tertiary   - #ff00ff (Magenta)
accent-warning    - #ffaa00 (Orange)
```

### Spacing Scale
```
space-xs   - 8px
space-sm   - 16px
space-md   - 24px
space-lg   - 40px
space-xl   - 64px
space-2xl  - 100px
space-3xl  - 150px
```

## Component Library

### Buttons
- [ ] `btn-primary` - Gradient green/cyan, dark text
- [ ] `btn-secondary` - Outline green, green text
- [ ] `btn-tertiary` - Text only, underline hover
- [ ] `btn-emergency` - Red/orange gradient
- [ ] Button hover states with glow
- [ ] Button loading state

### Cards
- [ ] `card-service` - Service overview cards
- [ ] `card-proof` - Case study cards
- [ ] `card-testimonial` - Quote cards
- [ ] `card-insight` - Blog post cards
- [ ] Card hover lift effect

### Forms
- [ ] `input-default` - Standard input
- [ ] `input-textarea` - Multi-line
- [ ] `select-default` - Dropdown
- [ ] `checkbox-custom` - Custom checkbox
- [ ] `radio-custom` - Custom radio
- [ ] Form validation states

### Navigation
- [ ] `nav-main` - Desktop navigation
- [ ] `nav-mobile` - Mobile hamburger menu
- [ ] `nav-link` - Navigation links with underline effect
- [ ] `nav-cta` - Nav button
- [ ] Scroll state (sticky, background change)

### Sections
- [ ] `section-hero` - Full-height hero
- [ ] `section-standard` - Standard padding
- [ ] `section-compact` - Reduced padding
- [ ] `section-cta` - Call-to-action blocks
- [ ] Background grid overlay option

## Page Templates

### Static Pages Checklist

#### Home Page
- [ ] Hero section with animation
- [ ] Services grid (6 cards)
- [ ] Proof section (3 featured)
- [ ] Why Us / Differentiators
- [ ] Emergency CTA banner
- [ ] Industries overview
- [ ] Testimonials slider
- [ ] Final CTA
- [ ] Atlas widget enabled

#### Services (Landing)
- [ ] Services hero
- [ ] CMS collection list
- [ ] Service filter (optional)
- [ ] Cross-link to Industries

#### Government
- [ ] Government-specific hero
- [ ] Compliance messaging
- [ ] Capabilities grid
- [ ] Security section
- [ ] Engagement models
- [ ] Government CTA (briefing)
- [ ] Contact form (government variant)

#### Education
- [ ] Education hero
- [ ] LMS capabilities
- [ ] XR learning features
- [ ] Institution vs Corporate tabs
- [ ] Case studies

#### Enterprise
- [ ] Enterprise hero
- [ ] Scalability messaging
- [ ] Technology stack section
- [ ] Integration capabilities

#### Emergency / Takeover
- [ ] HIGH URGENCY design
- [ ] Scenario recognition
- [ ] Process timeline
- [ ] Trust indicators
- [ ] Prominent phone number
- [ ] Emergency form
- [ ] Quick response time indicators

#### About
- [ ] Company story
- [ ] Leadership (optional)
- [ ] Global execution model
- [ ] Florida HQ emphasis
- [ ] Partner relationship mention

#### Contact
- [ ] Contact form
- [ ] Location info
- [ ] Direct contact options
- [ ] Map (optional)
- [ ] Atlas widget integration

### CMS Template Pages

#### Service Template (/services/{slug})
- [ ] Dynamic hero with service name
- [ ] Rich text description
- [ ] Features list
- [ ] Related use cases (Scenarios)
- [ ] Related industries
- [ ] CTA section

#### Industry Template (/industries/{slug})
- [ ] Industry hero
- [ ] Challenges section
- [ ] Solutions (Services reference)
- [ ] Proof points
- [ ] Compliance notes (if present)
- [ ] Industry-specific CTA

#### Scenario Template (/scenarios/{slug})
- [ ] Urgency indicator
- [ ] Problem statement
- [ ] Solution approach
- [ ] Recommended services
- [ ] Timeline indicator
- [ ] CTA to contact/booking

#### Proof Template (/proof/{slug})
- [ ] Case study hero
- [ ] Challenge section
- [ ] Solution section
- [ ] Results section
- [ ] Related testimonial
- [ ] Services used tags

#### Insights Template (/insights/{slug})
- [ ] Article hero with featured image
- [ ] Author info
- [ ] Category/tags
- [ ] Rich text body
- [ ] Related articles
- [ ] CTA section
- [ ] Social share buttons

## CMS Collections Setup

- [ ] Create Services collection (import CSV)
- [ ] Create Industries collection (import CSV)
- [ ] Create Scenarios collection (import CSV)
- [ ] Create Proof collection (import CSV)
- [ ] Create Testimonials collection (import CSV)
- [ ] Create Insights collection (import CSV)
- [ ] Set up multi-reference relationships
- [ ] Configure collection page URLs

## Integrations

### Atlas Widget
- [ ] Add custom code to site-wide footer
- [ ] Test widget opens correctly
- [ ] Test chat flow
- [ ] Test booking integration
- [ ] Verify CORS working

### Analytics
- [ ] Google Analytics 4
- [ ] Google Tag Manager (optional)
- [ ] Conversion tracking setup
- [ ] Form submission tracking

### Forms
- [ ] Contact form → GoHighLevel webhook
- [ ] Government form → GHL (tagged)
- [ ] Emergency form → GHL (priority)
- [ ] Form success/error states

## SEO Configuration

- [ ] Page-level meta titles
- [ ] Page-level meta descriptions
- [ ] Open Graph images
- [ ] Twitter cards
- [ ] Sitemap generation
- [ ] Robots.txt
- [ ] Schema.org markup (Organization, LocalBusiness)

## Accessibility

- [ ] Alt text on all images
- [ ] ARIA labels on interactive elements
- [ ] Keyboard navigation
- [ ] Focus states visible
- [ ] Color contrast (WCAG AA minimum)
- [ ] Screen reader testing

## Responsive Breakpoints

```
Desktop:  1440px (design baseline)
Laptop:   1200px
Tablet:   992px
Mobile L: 768px
Mobile M: 480px
Mobile S: 320px
```

### Responsive Checklist
- [ ] Navigation collapses to hamburger at 992px
- [ ] Hero adjusts at each breakpoint
- [ ] Card grids reflow appropriately
- [ ] Font sizes scale down
- [ ] Spacing reduces on mobile
- [ ] Forms remain usable on mobile
- [ ] Widget positioned correctly on mobile

## Performance

- [ ] Images optimized (WebP where supported)
- [ ] Lazy loading on below-fold images
- [ ] Minimize custom CSS
- [ ] Audit Webflow interactions for performance
- [ ] Test Lighthouse score (target: 90+)

## Launch Checklist

### Pre-Launch
- [ ] Content review complete
- [ ] Legal pages present (Privacy, Terms)
- [ ] All forms tested
- [ ] All links verified
- [ ] Mobile testing on real devices
- [ ] Cross-browser testing
- [ ] Atlas widget fully functional
- [ ] Analytics firing correctly

### Launch Day
- [ ] DNS configured
- [ ] SSL certificate active
- [ ] 301 redirects (if migrating)
- [ ] Publish site
- [ ] Verify all pages load
- [ ] Test forms in production
- [ ] Test Atlas widget in production

### Post-Launch
- [ ] Submit sitemap to Google Search Console
- [ ] Monitor analytics
- [ ] Check for 404 errors
- [ ] Verify form submissions reaching GHL
- [ ] Verify Atlas conversations logging

## Maintenance

### Weekly
- [ ] Check form submissions
- [ ] Review analytics
- [ ] Monitor Atlas conversations

### Monthly
- [ ] Content freshness review
- [ ] SEO performance check
- [ ] Page speed audit
- [ ] Security updates (if any)

### Quarterly
- [ ] Full content audit
- [ ] Conversion rate analysis
- [ ] A/B testing review
- [ ] Widget performance review
