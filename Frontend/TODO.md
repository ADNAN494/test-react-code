# Wello Frontend — TODO

## Setup & Configuration
- [x] Vite + React + TypeScript scaffold
- [x] Tailwind CSS configuration
- [x] Zustand global state setup
- [x] React Router DOM routing
- [x] Axios with auth interceptors
- [x] Path alias `@/` → `src/`
- [ ] Add `.env` with real API URL
- [ ] Set up ESLint + Prettier rules

## Authentication
- [ ] Login API integration
- [ ] Register page & API integration
- [ ] Forgot password flow
- [ ] Token refresh logic
- [ ] Protected route guard (redirect if not authenticated)
- [ ] Persist auth state on page refresh (already wired, test it)

## Pages
- [ ] Dashboard page
- [ ] Profile page
- [ ] Settings page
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
- [ ] Set up Vitest
- [ ] Unit tests for Zustand stores
- [ ] Component tests with React Testing Library
- [ ] E2E tests with Playwright (optional)

## Build & Deploy
- [ ] Production environment config
- [ ] CI/CD pipeline
- [ ] Docker setup (optional)
