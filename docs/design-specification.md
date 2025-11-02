# Design Specification - Lightmake L4 Product Page

**Project**: Lightmake L4 3D Printer Product Page Redesign  
**Style**: Dark Mode First (P2S-Inspired)  
**Target Audience**: Professional makers, developers, enthusiasts (20-40 years)  
**Document Version**: 2.0 (P2S Redesign)  
**Date**: 2025-11-01

---

## 1. Direction & Rationale

### 1.1 Visual Essence

Dark-dominant design with pure black backgrounds (#000000, #0a0a0a) and vibrant electric blue accents (#3b82f6), creating cinematic product showcases with dramatic lighting and high-contrast UI. Inspired directly by Bambu Lab P2S product page's sophisticated visual hierarchy and storytelling approach.

### 1.2 Design Philosophy

**90% Dark Surfaces, 10% Vibrant Accents**: Pure blacks create depth through surface elevation (not shadows), while saturated accent colors provide navigation and interaction clarity. OLED-optimized for power efficiency and reduced eye strain during extended 3D printing monitoring sessions.

**Cinematic Storytelling**: Full-screen hero sections with dramatic product photography, flowing into technology deep-dives with technical illustrations, then application scenarios, culminating in comprehensive specifications—matching P2S's emotional-to-rational narrative flow.

### 1.3 Real-World References

- **Bambu Lab P2S**: Primary inspiration for layout patterns, dark theme execution, and technical product storytelling
- **Apple Pro Products**: Mac Studio, Mac Pro (dark mode product showcases)
- **NVIDIA RTX Series**: Graphics card product pages (technical specifications presentation)
- **DJI Professional Drones**: Cinematic hero sections with product renders

---

## 2. Design Tokens

### 2.1 Color Palette

**Dark Background Hierarchy** (Layered Depth via Lightness)

| Token | Value | Usage | Contrast |
|-------|-------|-------|----------|
| Pure Black | `#000000` | Hero sections, OLED optimization | Base |
| Near-Black | `#0a0a0a` | Main page background | +2% |
| Dark Surface | `#141414` | Elevated cards, modals | +5% |
| Hover Surface | `#1e1e1e` | Interactive states, active elements | +8% |

**Text Colors** (High Contrast on Dark)

| Token | Value | Usage | WCAG Ratio |
|-------|-------|-------|------------|
| Primary Text | `#e4e4e7` (Zinc-200) | Headlines, body text | 15.2:1 (AAA) |
| Secondary Text | `#a1a1aa` (Zinc-400) | Descriptions, labels | 8.9:1 (AAA) |
| Tertiary Text | `#71717a` (Zinc-500) | Captions, metadata | 5.2:1 (AA) |

**Accent Colors** (Cyber Blue - Developer Tools Palette)

| Token | Value | Usage | Notes |
|-------|-------|-------|-------|
| Primary Accent | `#3b82f6` (Blue-500) | CTAs, links, active states | 100% saturation |
| Accent Hover | `#60a5fa` (Blue-400) | Hover states | Lighter variant |
| Accent Glow | `rgba(59, 130, 246, 0.5)` | Glow effects, focus rings | 50% opacity |
| Accent Subtle | `rgba(59, 130, 246, 0.1)` | Backgrounds, borders | 10% opacity |

**Semantic Colors**

| Token | Value | Usage |
|-------|-------|-------|
| Success | `#22c55e` (Green-500) | Success states, confirmations |
| Warning | `#f59e0b` (Amber-500) | Warnings, attention |
| Error | `#ef4444` (Red-500) | Errors, critical alerts |

**Surface Borders**

| Token | Value | Usage |
|-------|-------|-------|
| Subtle Border | `rgba(255, 255, 255, 0.1)` | Card outlines, separators |
| Moderate Border | `rgba(255, 255, 255, 0.15)` | Hover states, emphasis |
| Strong Border | `rgba(255, 255, 255, 0.2)` | Focus states, active |

### 2.2 Typography

**Font Families**

| Category | Stack | Usage |
|----------|-------|-------|
| Primary | `'Inter', -apple-system, BlinkMacSystemFont, sans-serif` | All UI text, body, headlines |
| Display | `'Outfit', 'Inter', sans-serif` | Hero headlines, section titles (optional) |
| Monospace | `'JetBrains Mono', 'Fira Code', monospace` | Code snippets, technical values |

**Type Scale** (Desktop)

| Element | Size | Weight | Line Height | Letter Spacing | Usage |
|---------|------|--------|-------------|----------------|-------|
| Hero (H1) | 56px | 700 Bold | 1.1 | -0.02em | Landing hero headline |
| Headline (H2) | 36px | 600 Semibold | 1.2 | -0.01em | Section headers |
| Subhead (H3) | 24px | 600 Semibold | 1.3 | 0 | Card titles, subsections |
| Body Large | 18px | 400 Regular | 1.6 | 0 | Intro paragraphs |
| Body | 16px | 400 Regular | 1.5 | 0 | Standard text |
| Small | 14px | 400 Regular | 1.5 | 0.01em | Captions, labels |
| Code | 14px | 400 Monospace | 1.4 | 0 | Technical specifications |

**Responsive Type Scale** (Mobile ≤640px)

| Element | Mobile Size |
|---------|-------------|
| Hero (H1) | 36px |
| Headline (H2) | 24px |
| Subhead (H3) | 20px |
| Body | 16px (maintain) |

**Typography Rules for Dark Mode**

- ✅ Use Zinc-200 (#e4e4e7) instead of pure white to reduce halation
- ✅ Reduce font weights: 400-500 for body text (vs 500-600 on light)
- ✅ Apply anti-aliasing: `-webkit-font-smoothing: antialiased`
- ❌ Never use pure white (#ffffff) for large text blocks

### 2.3 Spacing System

**4-Point Grid** (Prefer 8-Point Multiples)

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Icon padding, micro-spacing |
| sm | 8px | Inline spacing, tight gaps |
| md | 16px | Element gaps, card inner spacing |
| lg | 24px | Card padding (compact) |
| xl | 32px | Card padding (standard) |
| 2xl | 48px | Section margins |
| 3xl | 64px | Large section spacing |
| 4xl | 96px | Hero section padding |
| 5xl | 128px | Extra large section spacing |

**Generous Spacing for Dark Mode**

Dark backgrounds allow more whitespace without feeling empty:
- Section vertical padding: 64-96px (vs 48-64px light mode)
- Card padding: 32-40px (vs 24-32px light mode)
- Hero padding: 96-128px vertical

### 2.4 Border Radius

**Sharp to Moderate** (Technical Precision Feel)

| Token | Value | Usage |
|-------|-------|-------|
| Small | 8px | Buttons, small cards |
| Medium | 12px | Standard buttons, inputs |
| Large | 16px | Cards, modals |
| XL | 24px | Hero cards, feature sections |

### 2.5 Elevation System

**Surface Lightness Hierarchy** (No Drop Shadows)

| Level | Background | Border | Usage |
|-------|------------|--------|-------|
| Level 0 | `#0a0a0a` | None | Page base |
| Level 1 | `#141414` | `rgba(255,255,255,0.1)` | Cards, content blocks |
| Level 2 | `#1e1e1e` | `rgba(255,255,255,0.15)` | Modals, hover states |
| Level 3 | `#282828` | `rgba(255,255,255,0.2)` | Tooltips, popovers |

**Glow Effects** (Instead of Shadows)

| Type | Value | Usage |
|------|-------|-------|
| Button Glow | `0 0 20px rgba(59, 130, 246, 0.5), 0 0 40px rgba(59, 130, 246, 0.3)` | Primary button hover |
| Card Elevation | `0 0 0 1px rgba(255, 255, 255, 0.1), 0 4px 12px rgba(0, 0, 0, 0.5)` | Elevated cards |
| Icon Glow | `drop-shadow(0 0 8px rgba(59, 130, 246, 0.6))` | Interactive icons |

### 2.6 Animation Timing

| Token | Duration | Easing | Usage |
|-------|----------|--------|-------|
| Fast | 150ms | ease-out | Button hover, icon changes |
| Standard | 250ms | ease-out | Card elevation, transitions |
| Slow | 400ms | ease-out | Modals, side panels |
| Glow Pulse | 2000ms | ease-in-out | Subtle pulsing effects |

---

## 3. Component Specifications

### 3.1 Hero Section (Full-Screen Cinematic)

**Structure:**
- Full viewport height (90-100vh)
- Pure black background (`#000000`)
- Centered content with dramatic product image
- Headline + subheadline + dual CTA buttons
- Scroll indicator (optional accent-colored down arrow)

**Layout Pattern:**
```
[Pure Black #000000 Background with Product Image]
  ├─ Headline (H1, 56px, Zinc-200, centered)
  ├─ Subheadline (18px, Zinc-400, centered, max-width 600px)
  ├─ Button Group (flex row, gap 16px, centered)
  │   ├─ Primary CTA (Accent fill + glow)
  │   └─ Secondary CTA (Ghost style)
  └─ Scroll Indicator (animated bounce, accent color)
```

**Tokens:**
- Background: Pure Black (#000000)
- Product Image: `l4_hero_main.png` (centered, max-width 800px, subtle glow)
- Padding: 96px vertical, 32px horizontal
- Content max-width: 1200px centered

**States:**
- Scroll: Fade out product image opacity 100% → 50% on scroll
- CTA hover: Primary button glow effect + scale(1.05)

**Notes:** Matches P2S hero pattern with dramatic dark background and centered product focus. Image should have professional studio lighting to stand out against pure black.

### 3.2 Button (Primary, Secondary, Ghost)

**Primary Button (Accent Fill with Glow):**
```
Height:     48px
Padding:    16px 32px
Radius:     12px
Font:       Semibold 600, 16px
Background: #3b82f6 (Blue-500)
Color:      #ffffff
Border:     None
Hover:      Background #60a5fa + glow (0 0 20px rgba(59,130,246,0.5))
Active:     scale(0.98)
```

**Secondary Button (Outline with Accent):**
```
Same dimensions as Primary
Background: Transparent
Border:     2px solid #3b82f6
Color:      #3b82f6
Hover:      Background #3b82f6, Color #ffffff, glow effect
```

**Ghost Button (Subtle):**
```
Same dimensions
Background: Transparent
Border:     None
Color:      #a1a1aa (Zinc-400)
Hover:      Background #1e1e1e, Color #e4e4e7 (Zinc-200)
```

**Accessibility:**
- Minimum touch target: 48×48px
- Focus ring: 2px solid accent with 2px offset
- Keyboard navigation: visible focus states

### 3.3 Card (Feature Cards, Technology Sections)

**Structure:**
```
Background:   #141414 (Level 1)
Padding:      32-40px
Radius:       16px
Border:       1px solid rgba(255, 255, 255, 0.1)
Elevation:    0 0 0 1px rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.5)
```

**Hover State:**
```
Background:   #1e1e1e (Level 2)
Border:       1px solid rgba(255, 255, 255, 0.15)
Transform:    translateY(-4px)
Transition:   250ms ease-out
```

**Content Pattern:**
```
Card Container
  ├─ Icon (32-48px, accent color with subtle glow)
  ├─ Title (H3, 24px, Zinc-200, margin-top 16px)
  ├─ Description (Body, 16px, Zinc-400, margin-top 8px)
  └─ Optional CTA Link (14px, accent color, margin-top 16px)
```

**Variants:**
- **Feature Card**: Icon top, text center-aligned, compact padding (32px)
- **Technology Card**: Image left/right, text opposite, generous padding (40px)
- **Application Card**: Full-width image top, text below, 16px radius

### 3.4 Navigation (Fixed Top Bar)

**Structure:**
```
Height:       64px
Background:   rgba(10, 10, 10, 0.9) with backdrop-blur(10px)
Border-bottom: 1px solid rgba(255, 255, 255, 0.1)
Position:     Fixed top, z-index 100
```

**Layout:**
```
Container (max-width 1400px, padding 0 32px)
  ├─ Logo (left, height 32px, Zinc-200)
  ├─ Nav Links (center, gap 32px)
  │   └─ Link (16px, Zinc-400, hover Zinc-200 + accent underline)
  └─ CTA Button (right, Primary style, height 40px)
```

**Active State:**
- Active link: Zinc-200 color + 3px accent bottom border

**Mobile (<768px):**
- Hamburger menu (right side, accent color)
- Full-screen overlay menu (background #0a0a0a)

### 3.5 Image Gallery (Product Views)

**Layout Pattern:**
```
3-Column Grid (desktop) → 1-Column Stack (mobile)
Gap:          24px
Image Radius: 12px
Border:       1px solid rgba(255, 255, 255, 0.1)
```

**Image Treatment:**
- Aspect ratio: 4:3 or 16:9 (consistent)
- Object-fit: cover
- Hover: scale(1.05) + border accent glow

**Lightbox (Optional):**
- Click to expand full-screen
- Dark overlay: rgba(0, 0, 0, 0.95)
- Close button: top-right, accent color

### 3.6 Specification Table

**Structure:**
```
Table Container (width 100%, max-width 1200px)
  ├─ Header Row
  │   ├─ Category (H3, 20px, Zinc-200, padding 16px)
  │   └─ Value (Body, 16px, padding 16px)
  ├─ Data Rows
  │   ├─ Label (Zinc-400, padding 12px 16px)
  │   ├─ Value (Zinc-200, Monospace, padding 12px 16px)
  │   └─ Border-bottom: 1px solid rgba(255,255,255,0.05)
```

**Styling:**
- Alternating row backgrounds: transparent / rgba(255,255,255,0.02)
- Header background: #141414
- Hover row: background rgba(255,255,255,0.05)

**Responsive:**
- Mobile: Stack label/value vertically within each row

---

## 4. Layout & Responsive

### 4.1 Website Architecture (SPA)

Based on content-structure-plan.md, the single-page application follows this section flow:

**Section Sequence:**
1. **Hero** (90-100vh) - Cinematic product introduction
2. **Features Grid** (auto height) - 4-column key features → 2-col tablet → 1-col mobile
3. **Technology Deep Dive** (multiple subsections) - Alternating 2-column layouts with diagrams
4. **Applications Showcase** (auto height) - 3-column scenario cards → 1-col mobile
5. **Product Gallery** (auto height) - 3-column image grid → 1-col mobile
6. **Specifications** (auto height) - Tabbed or accordion technical specs
7. **Final CTA** (60vh) - Centered conversion block
8. **Footer** (minimal, auto height) - Copyright and links

**Navigation Pattern:**
- Fixed header with smooth-scroll anchor links
- Active section highlighting based on scroll position
- Scroll progress indicator (optional, 3px accent line at top)

**Visual Hierarchy:**
- Hero dominates (full viewport)
- Sections 64-96px vertical spacing
- Dark backgrounds create seamless flow (no harsh visual breaks)

### 4.2 Grid System

**Container:**
- Max-width: 1400px
- Padding: 32px horizontal (desktop), 16px (mobile)
- Margin: 0 auto (centered)

**Column Grid:**
- 12-column flexible grid
- Gap: 24px (desktop), 16px (mobile)
- Breakpoint behavior:
  - Desktop (≥1024px): Full 12-column
  - Tablet (768-1023px): 8-column
  - Mobile (<768px): 4-column or stack

### 4.3 Breakpoints

| Name | Min Width | Usage |
|------|-----------|-------|
| sm | 640px | Mobile landscape |
| md | 768px | Tablet portrait |
| lg | 1024px | Desktop |
| xl | 1280px | Large desktop |
| 2xl | 1536px | Extra large |

### 4.4 Responsive Strategy

**Typography:**
- Scale down 30-40% on mobile (Hero: 56px → 36px)
- Maintain 16px body minimum for readability
- Reduce line-height slightly (1.6 → 1.5) on mobile

**Spacing:**
- Section padding: 96px → 64px → 48px (desktop → tablet → mobile)
- Card padding: 40px → 32px → 24px
- Grid gaps: 24px → 16px

**Components:**
- Feature grid: 4-col → 2-col → 1-col
- Technology sections: 2-col → stack (image full-width above text)
- Navigation: Desktop full → Mobile hamburger
- Touch targets: Increase to 48×48px minimum on mobile

**Images:**
- Hero image: Scale to fit viewport, maintain aspect ratio
- Product gallery: 3-col → 2-col → 1-col
- Technology diagrams: Full-width on mobile with horizontal scroll if needed

**Performance:**
- Reduce glow effects complexity on mobile (single layer vs multi-layer)
- Lazy load images below fold
- Preload hero image for immediate impact

---

## 5. Interaction & Animation

### 5.1 Animation Principles

**Dark Mode Specific:**
- Reduce motion intensity (dark amplifies perception)
- Subtle transforms (max 8px translateY vs 16px light mode)
- Slower durations (300ms vs 200ms light mode)
- Support `prefers-reduced-motion: reduce`

**Performance Rule:**
- ✅ Animate only `transform` and `opacity` (GPU-accelerated)
- ❌ Never animate width/height/margin/padding

### 5.2 Standard Transitions

**Button Interactions:**
```
Hover:    background 150ms ease-out, transform 150ms ease-out
Glow:     box-shadow 250ms ease-out
Active:   transform 100ms ease-out (scale 0.98)
```

**Card Interactions:**
```
Hover:    background 250ms ease-out, transform 250ms ease-out (translateY -4px)
Border:   border-color 250ms ease-out
```

**Scroll Animations:**
```
Fade In:  opacity 0 → 1, 400ms ease-out, triggered at 80% viewport
Slide Up: translateY(32px) → 0, 400ms ease-out, stagger 100ms between elements
```

### 5.3 Glow Effects

**Primary Button Glow (Hover):**
```
box-shadow: 0 0 20px rgba(59, 130, 246, 0.5),
            0 0 40px rgba(59, 130, 246, 0.3);
transition: box-shadow 250ms ease-out;
```

**Icon Interactive Glow:**
```
filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.6));
transition: filter 150ms ease-out;
```

**Subtle Pulse (Accent Elements):**
```
@keyframes glow-pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
animation: glow-pulse 2s ease-in-out infinite;
```

### 5.4 Scroll Behavior

**Smooth Scroll:**
```css
html {
  scroll-behavior: smooth;
}
```

**Scroll Progress Indicator:**
- 3px height accent bar at page top
- Width: 0% → 100% based on scroll position
- Background: linear-gradient(to right, #3b82f6, #60a5fa)

**Parallax (Subtle, Hero Only):**
- Hero product image: translateY(scrollY * 0.3)
- Maximum 16px offset (reduced for dark mode)
- Disable on `prefers-reduced-motion`

### 5.5 Loading States

**Skeleton Screens:**
- Background: #141414
- Shimmer: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)
- Animation: 1.5s linear infinite

**Spinner (Minimal):**
- Accent color (#3b82f6) rotating circle
- Size: 32px
- Stroke-width: 3px

---

## 6. Accessibility & Best Practices

**WCAG Compliance:**
- ✅ Text contrast ≥7:1 for primary text (AAA level)
- ✅ Text contrast ≥4.5:1 for secondary text (AA level)
- ✅ Interactive elements ≥44×44px touch targets
- ✅ Keyboard navigation with visible focus states
- ✅ Support `prefers-reduced-motion`

**Dark Mode Optimization:**
- ✅ Pure black (#000) for OLED power savings
- ✅ Zinc-200 (#e4e4e7) text to reduce halation
- ✅ Reduced font weights (400-500) on dark backgrounds
- ✅ Anti-aliasing for smooth rendering

**Performance:**
- ✅ Lazy load images below fold
- ✅ Preload hero image and critical fonts
- ✅ GPU-accelerated animations only
- ✅ Optimize glow effects (single layer on mobile)

---

**End of Design Specification**

*Document optimized for senior frontend engineers to implement P2S-inspired dark mode experience with cinematic visual impact.*
