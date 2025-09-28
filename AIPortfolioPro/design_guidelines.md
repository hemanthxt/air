# AI Resume & Portfolio Builder - Design Guidelines

## Design Approach: Reference-Based (Productivity Tools)
**Primary Reference**: Notion, Linear, Canva
**Justification**: Student-focused productivity tool requiring professional presentation with creative portfolio elements

## Core Design Elements

### A. Color Palette
**Light Mode:**
- Primary: 236 100% 94% (soft purple background)
- Brand: 262 83% 58% (vibrant purple)
- Accent: 204 100% 59% (complementary blue - used sparingly)
- Text: 240 10% 9% (near black)
- Borders: 240 6% 90% (light gray)

**Dark Mode:**
- Primary: 262 83% 58% (vibrant purple)
- Background: 240 10% 9% (dark)
- Surface: 240 6% 14% (elevated surfaces)
- Text: 0 0% 98% (near white)
- Borders: 240 6% 20% (subtle borders)

### B. Typography
- **Primary**: Inter (clean, professional)
- **Display**: Inter (600-700 weight for headings)
- **Body**: Inter (400-500 weight)
- **Scale**: text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl

### C. Layout System
**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16
- Consistent rhythm using p-4, m-6, gap-8, etc.
- Component spacing: space-y-6
- Section padding: p-8, p-12

### D. Component Library

**Navigation**: Clean sidebar with grouped sections (Profile, Resume, Cover Letter, Portfolio, Export)

**Forms**: Multi-step wizard with progress indicators, floating labels, and smart validation

**Templates**: Card-based template gallery with live previews

**Editor Interface**: Split-pane layout with real-time preview (similar to Notion's editing experience)

**Data Displays**: Clean cards for projects, experience entries, and skill tags

**AI Integration**: Inline suggestion panels and loading states with subtle animations

### E. Key UX Patterns

**Progressive Disclosure**: Step-by-step onboarding starting with basic profile information

**Smart Defaults**: AI-suggested content with easy customization options

**Live Preview**: Real-time document preview alongside editing interface

**Template Switching**: Instant template application with content preservation

**Export Flow**: Clear format selection (PDF/Word) with download progress

## Visual Hierarchy
- **Primary Actions**: Bold purple buttons for AI generation and export
- **Secondary Actions**: Outline buttons with subtle backgrounds
- **Navigation**: Consistent left sidebar with clear section grouping
- **Content Areas**: Clean white/dark cards with subtle shadows and proper spacing

## Interaction Design
- Smooth transitions between editing modes
- Loading states for AI generation with progress indicators
- Contextual tooltips for guidance
- Auto-save with visual confirmation
- Responsive design optimizing for both desktop editing and mobile preview

This design balances professional presentation tools with creative portfolio aesthetics, ensuring students can create compelling career materials while maintaining ease of use.