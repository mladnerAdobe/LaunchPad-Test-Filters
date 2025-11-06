# Design Specifications - Pixel-Perfect Implementation

This document outlines the exact specifications extracted from Figma and implemented in the prototype.

## Add-on Cards

### Dimensions
- **Card Width**: 79.333px
- **Card Height**: 115px
- **Preview Area Height**: 79px (top portion)
- **Text Area Height**: 36px (bottom portion)
- **Border Radius**: 8px

### Spacing
- **Horizontal Gap**: 17px (between cards)
- **Vertical Gap**: 16px (between rows)
- **Panel Padding**: 24px (left and right)
- **Grid Columns**: 3 cards per row

### Colors (From Figma Design System)
```css
Fuchsia:  #b247c2  (collab-colors/fuchsia)
Orange:   #f69500  (collab-colors/orange)
Lemon:    #ffd000  (collab-colors/lemon)
Green:    #50ec93  (collab-colors/green)
Seafoam:  #008cb8  (collab-colors/seafoam)
Cyan:     #00c7ff  (collab-colors/cyan)
```

### Typography
- **Font Family**: Flow Rounded (with fallback to Adobe Clean)
- **Font Size**: 12px
- **Line Height**: 1.2
- **Color**: #838383
- **Alignment**: Center
- **Text**: "Enhance\nand revive" (two lines)

## Search Bar

### Dimensions
- **Height**: 32px
- **Border Radius**: 200px (pill shape)
- **Border Width**: 2px
- **Border Color**: #909090

### Elements
- **Search Icon**: 18px × 18px, positioned 12px from left
- **Input Padding**: 6px top/bottom, 12px left (after icon), 38px left total
- **Font Size**: 14px
- **Font Weight**: 400 (Regular)
- **Placeholder**: "Search add-ons"
- **Text Color**: #222222

### Control Buttons
- **Filter Button**: 18px × 18px
- **Sort Button**: 18px × 18px (with flip transform)
- **View Toggle Button**: 18px × 18px
- **Button Spacing**: 12px gap between each

## Tabs (Pill Style)

### Dimensions
- **Height**: Auto (content-based)
- **Padding**: 3px top, 12px left/right, 5px bottom
- **Border Radius**: 12px
- **Gap**: 8px between tabs

### States
- **Active Tab**:
  - Background: #e6e6e6
  - Text Color: #222222
  - Font Weight: 700 (Bold)
- **Inactive Tab**:
  - Background: transparent
  - Text Color: #464646
  - Font Weight: 700 (Bold)

### Typography
- **Font Size**: 12px
- **Font Family**: Adobe Clean
- **Line Height**: 1.3

## Panel Header

### Dimensions
- **Padding**: 16px all sides
- **Background**: #ffffff

### Title
- **Font Family**: Adobe Clean Black
- **Font Size**: 18px
- **Font Weight**: 900
- **Line Height**: 23px
- **Color**: #000000

### Close Button
- **Size**: 32px × 32px
- **Icon Size**: 18px × 18px
- **Padding**: 7px
- **Border**: 2px transparent
- **Border Radius**: 6px

## Add-ons Panel

### Dimensions
- **Total Width**: 320px
- **Total Height**: 804px
- **Background**: #ffffff
- **Border Right**: 2px solid #d5d5d5

### Top Navigation Section
- **Height**: 170px
- **Header**: 64px
- **Tabs**: 32px
- **Search Bar**: 32px
- **Control Buttons**: 18px

### Body Section
- **Height**: 610px (scrollable)
- **Padding Top**: 194px offset
- **Overflow**: scroll (vertical)

## Left Sidebar Navigation

### Dimensions
- **Width**: 72px
- **Padding**: 24px top/bottom, 0 left/right
- **Background**: #ffffff
- **Border Right**: 2px solid #d5d5d5

### Nav Items
- **Width**: 56px
- **Icon Size**: 32px × 32px (container)
- **Icon Image**: 18px × 18px (actual icon)
- **Icon Border Radius**: 8px
- **Text Font Size**: 12px
- **Text Color**: #222222
- **Gap between items**: 16px
- **Gap between icon and text**: 2px

### Active State
- **Icon Background**: #e6e6e6
- **Text Weight**: 700 (Bold)

## Typography System

### Font Families
```
Primary: Adobe Clean
Secondary: Flow Rounded (for add-on cards)
Weights: 400 (Regular), 700 (Bold), 900 (Black)
```

### Text Styles
- **Large Screen/Body/S**: 14px, Regular, 1.3 line-height
- **Large Screen/Title/M**: 16px, Bold, 1.3 line-height
- **Large Screen/Body/XS**: 12px, Regular, 1.3 line-height
- **Large Screen/Title/XS**: 12px, Bold, 1.3 line-height
- **Heading/Sans/Sans Default S**: 18px, Black, 23px line-height

## Color Palette

### Neutrals
```css
Gray 800:              #222222  (primary text)
Gray 400:              #464646  (secondary text)
Gray 300:              #838383  (tertiary text)
Gray 200:              #909090  (borders)
Gray 100:              #d5d5d5  (dividers)
Gray 50:               #e6e6e6  (backgrounds)
White:                 #ffffff
```

### Accent Colors
```css
Accent Blue:           #5258e4  (primary action)
Focus Blue:            #5258e4  (input focus)
```

### Backgrounds
```css
Layer 1:               #f8f8f8  (app background)
Layer 2:               #ffffff  (panel background)
Extra Subdued:         #e6e6e6  (secondary background)
```

## Implementation Notes

1. All measurements use exact pixel values from Figma
2. Border-radius values match Figma's corner radius system
3. Colors use exact hex values from Adobe's design tokens
4. Typography follows Adobe Clean font system
5. Spacing uses consistent 8px-based grid system
6. Interactive states include hover and active treatments
7. All icons are 18px × 18px with proper alignment

## Browser Compatibility

- Modern browsers with CSS Grid support
- Flexbox for component layouts
- CSS custom properties for theming
- No vendor prefixes needed for target browsers

## Performance Considerations

- Simple HTML structure for fast rendering
- Minimal JavaScript for interactions
- No external dependencies
- CSS-only animations and transitions
- Optimized for 60fps interactions

