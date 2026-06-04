# Wello Frontend — TODO

## Setup & Configuration
- [x] Next.js 16 + React 19 + TypeScript 6 scaffold
- [x] Tailwind CSS v4 configuration (CSS-based theme)
- [x] Zustand v5 global state setup
- [x] Axios with auth interceptors
- [x] Path alias `@/` → `src/`
- [x] Next.js App Router structure (`src/app/`)
- [ ] Add `.env.local` with real API URL
- [ ] Set up Prettier rules

## Authentication
- [ ] Login page & API integration
- [ ] Register page & API integration
- [ ] Forgot password flow
- [ ] Token refresh logic
- [ ] Protected route middleware (Next.js `middleware.ts`)
- [ ] Persist auth state on page refresh (already wired, test it)

## Pages
- [ ] Dashboard page (`src/app/dashboard/page.tsx`)
- [ ] Profile page (`src/app/profile/page.tsx`)
- [ ] Settings page (`src/app/settings/page.tsx`)
- [ ] Login page (`src/app/login/page.tsx`)
- [ ] Onboarding flow

## Components
- [ ] Input component (with validation states)
- [ ] Modal component
- [ ] Toast notification system (uiStore is ready)
- [ ] Loading spinner / skeleton screens
- [ ] Error boundary
- [ ] Form components

## API & Data
- [ ] Define all API service functions in `src/services/`
- [ ] React Query / SWR for server state (optional)
- [ ] Error handling for failed requests

## UX / Styling
- [ ] Responsive mobile layout
- [ ] Dark mode support
- [ ] Accessibility audit (ARIA, keyboard nav)
- [ ] Loading states for async actions

## Testing
- [ ] Set up Jest / Vitest
- [ ] Unit tests for Zustand stores
- [ ] Component tests with React Testing Library
- [ ] E2E tests with Playwright (optional)

## Build & Deploy
- [ ] Production environment config
- [ ] CI/CD pipeline
- [ ] Docker setup (optional)
