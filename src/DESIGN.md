---
name: Cinema Noir
colors:
  surface: '#121315'
  surface-dim: '#121315'
  surface-bright: '#38393b'
  surface-container-lowest: '#0d0e10'
  surface-container-low: '#1b1c1e'
  surface-container: '#1f2022'
  surface-container-high: '#292a2c'
  surface-container-highest: '#343537'
  on-surface: '#e3e2e4'
  on-surface-variant: '#c4c9ae'
  inverse-surface: '#e3e2e4'
  inverse-on-surface: '#303033'
  outline: '#8e937a'
  outline-variant: '#434934'
  surface-tint: '#a6d700'
  primary: '#fcffe8'
  on-primary: '#273500'
  primary-container: '#bef22c'
  on-primary-container: '#526c00'
  inverse-primary: '#4e6700'
  secondary: '#c6c6cb'
  on-secondary: '#2e3035'
  secondary-container: '#4a4b50'
  on-secondary-container: '#bbbbc1'
  tertiary: '#fffcff'
  on-tertiary: '#2d3037'
  tertiary-container: '#dee0e9'
  on-tertiary-container: '#60636b'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c0f42f'
  primary-fixed-dim: '#a6d700'
  on-primary-fixed: '#151f00'
  on-primary-fixed-variant: '#3a4d00'
  secondary-fixed: '#e2e2e7'
  secondary-fixed-dim: '#c6c6cb'
  on-secondary-fixed: '#1a1c20'
  on-secondary-fixed-variant: '#45474b'
  tertiary-fixed: '#e0e2eb'
  tertiary-fixed-dim: '#c4c6cf'
  on-tertiary-fixed: '#191c22'
  on-tertiary-fixed-variant: '#44474e'
  background: '#121315'
  on-background: '#e3e2e4'
  surface-variant: '#343537'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-padding: 24px
  gutter-md: 16px
  stack-sm: 8px
  stack-md: 20px
  stack-lg: 32px
---

## Brand & Style

The design system is crafted for a premium, high-octane entertainment marketplace. The aesthetic is "Cinematic Modernism"—blending deep, atmospheric dark modes with high-frequency neon accents to evoke the feeling of a luxury theater or a private screening room.

The primary objective is to immerse the user in content. This is achieved through:
- **Immersive Dark Mode:** Utilizing deep charcoal and obsidian surfaces to make media assets pop.
- **Glassmorphism:** Subtle translucent overlays for search bars and controls to maintain a sense of spatial depth.
- **Vibrant Functionalism:** Using a singular, electric accent color for primary actions and status indicators to guide the eye through the dark environment.
- **High-End Tactility:** Large corner radii and soft, diffused glows that create a premium, physical feel.

## Colors

The palette is anchored by a high-contrast relationship between a "Toxic Neon" green and a tiered dark background system.

- **Primary (Neon Green):** Reserved exclusively for calls-to-action (CTAs), selected states (like seating), and critical brand moments.
- **Background (Neutral):** A pure near-black (`#0F1012`) for the base canvas to maximize OLED display efficiency and focus.
- **Surface (Secondary/Tertiary):** Graded grays used for card containers and inputs. Use subtle linear gradients (top-left to bottom-right) to simulate a soft overhead light source hitting the UI.
- **Status Colors:** Use the primary green for success/positive states. Use a muted red for errors, ensuring it is sufficiently desaturated to maintain the premium feel.

## Typography

This design system utilizes **Plus Jakarta Sans** for its modern, geometric construction and high legibility in dark environments. 

- **Weight Strategy:** Use Bold (700) for titles to provide a strong structural anchor. Medium (500) is the default for body text to ensure it doesn't appear too thin against dark backgrounds.
- **Hierarchy:** Titles should remain white (`#FFFFFF`) or very light gray (`#E1E1E1`). Secondary information (genres, dates, metadata) should use a mid-tone gray (`#8A8A8A`) to recede visually.
- **Tracking:** Apply slight negative letter-spacing on larger headlines to create a tighter, more "editorial" look. Labels and small caps should have increased letter-spacing for clarity.

## Layout & Spacing

The layout philosophy follows a **Fluid Grid** approach with generous inner-container breathing room.

- **Grid:** A 12-column grid for desktop and 4-column for mobile.
- **Margins:** Standardize on 24px horizontal margins for mobile to create a "contained" cinematic feel. 
- **Content Spacing:** Use a base 4px unit. Vertical spacing between sections should be aggressive (32px+) to prevent the dark UI from feeling cluttered.
- **Padding:** Internal card padding should be a minimum of 20px to accommodate the large corner radii without content clipping.

## Elevation & Depth

Depth is established through tonal layering and light-refraction effects rather than traditional heavy shadows.

- **Tiers:** 
  - **Level 0 (Base):** Obsidian Black (`#0F1012`).
  - **Level 1 (Cards):** Deep Charcoal (`#1A1C20`) with a 1px border at 10% white opacity to define edges.
  - **Level 2 (Modals/Overlays):** Semi-transparent background blur (20px) with a subtle "inner glow" border.
- **Glow Effects:** Use a soft, 40px radius Gaussian blur with 15% opacity of the primary color behind active elements (like the seating map "screen" or the selected bottom nav icon) to simulate light emission.

## Shapes

The shape language is "Hyper-Rounded." This softens the technical nature of the dark mode and makes the interface feel more approachable.

- **Base Radius:** 20px for primary cards and containers.
- **Button Radius:** Fully rounded (pill-shaped) for primary actions to distinguish them from content containers.
- **Input Fields:** 16px radius to match the softening of the overall system.

## Components

- **Buttons:** 
  - **Primary:** Solid Neon Green background with black text. No shadow, but a subtle outer glow on hover.
  - **Ghost:** White border (15% opacity) with white text.
- **Cards:** 
  - Media cards should use a vertical 2:3 aspect ratio with 20px rounded corners.
  - "Product" cards (like snacks/add-ons) use a horizontal layout with a background gradient to separate them from movie posters.
- **Chips:** Small, pill-shaped tags with a 10% white background blur and 12px Medium typography.
- **Input Fields:** Dark gray (`#1A1C20`) with a glassmorphic blur. The search icon should be a muted gray, turning white on focus.
- **Bottom Navigation:** A floating bar or high-contrast dock. The active state is indicated by a primary color icon and a subtle glow underneath.
- **Seating Map:** Seats are represented by simplified "couch" icons. Available = Muted Gray; Selected = Neon Green; Occupied = Low-opacity Charcoal.