# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a Next.js 15 application project named "gpt-new-image-gen" set up as a starting point for AI/ML image generation experimentation. The project uses modern React 19 with TypeScript and is integrated with shadcn/ui component library.

## Development Commands

- `npm run dev` - Start development server with Turbopack enabled
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint for code quality

## Architecture and Configuration

### Framework Stack
- **Next.js 15.4.6** with App Router architecture
- **React 19.1.0** with TypeScript 5
- **Tailwind CSS 4** for styling with PostCSS integration

### shadcn/ui Integration
- Configured with "new-york" style preset
- RSC (React Server Components) enabled
- Base color scheme: slate with CSS variables
- Icon library: Lucide React
- Component aliases configured for clean imports:
  - `@/components` → components directory
  - `@/lib` → lib directory  
  - `@/hooks` → hooks directory
  - `@/components/ui` → UI components

### Key Files Structure
- `app/page.tsx` - Main page component (currently displays "Hello World")
- `app/layout.tsx` - Root layout with Geist font configuration
- `app/globals.css` - Tailwind imports with custom design tokens and dark mode support
- `lib/utils.ts` - Utility functions including `cn()` for class merging
- `components.json` - shadcn/ui configuration

### Styling System
- Uses Tailwind CSS 4 with custom theme configuration
- Full dark mode support with CSS custom properties
- Comprehensive design token system with color variables
- Animation support via tw-animate-css
- OKLCH color space for better color consistency

### TypeScript Configuration
- Target: ES2017 with strict mode enabled
- Path mapping configured for `@/*` imports
- Next.js plugin integrated for enhanced development experience

This is a minimal starting template ready for extending with image generation features and additional UI components.