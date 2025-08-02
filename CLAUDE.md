# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
This is a Next.js 15 project intended for a Taylored Consultancy CRM system. Currently in initial setup phase with default Next.js template structure.

## Technology Stack
- **Framework**: Next.js 15.4.5 with App Router
- **Runtime**: React 19.1.0
- **Language**: TypeScript 5
- **Styling**: TailwindCSS 4 with PostCSS
- **Linting**: ESLint 9 with Next.js TypeScript configuration
- **Fonts**: Geist Sans and Geist Mono from Google Fonts

## Development Commands
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Project Structure
```
src/
├── app/                    # Next.js App Router directory
│   ├── layout.tsx         # Root layout with font configuration
│   ├── page.tsx           # Homepage component
│   ├── globals.css        # Global styles
│   └── favicon.ico
public/                     # Static assets
├── next.config.ts         # Next.js configuration
├── tsconfig.json          # TypeScript configuration with path aliases (@/*)
├── eslint.config.mjs      # ESLint configuration
└── postcss.config.mjs     # PostCSS configuration for TailwindCSS
```

## Key Configuration Details
- **TypeScript**: Strict mode enabled with ES2017 target
- **Path Aliases**: `@/*` maps to `./src/*`
- **ESLint**: Uses Next.js core-web-vitals and TypeScript rules
- **TailwindCSS**: Configured via PostCSS plugin
- **Fonts**: Geist fonts are preloaded and configured as CSS variables

## Architecture Notes
- Uses Next.js App Router (not Pages Router)
- Font optimization handled through `next/font/google`
- TailwindCSS configured for dark mode support with CSS variables
- Component structure follows standard Next.js App Router patterns
- Authentication system with demo credentials (harry@elyv8.agency / password123)
- Protected routes using middleware and React context
- Local state management with TypeScript interfaces for CRM data

## CRM Functionality
- **Company Management**: Full CRUD operations with company profiles
- **Contact Management**: Multiple contacts per company with primary contact designation
- **Activity Timeline**: Detailed activity tracking with different activity types
- **Status Management**: Lead → Prospect → Client → Inactive pipeline
- **Search & Filtering**: Real-time search and status-based filtering
- **Mock Data**: Comprehensive demo data for development and testing