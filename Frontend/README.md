# Wello Frontend

Mental health companion app built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — build tool & dev server
- **Tailwind CSS v3** — utility-first styling
- **Zustand v5** — global state management
- **React Router DOM v7** — client-side routing
- **Axios** — HTTP client with auth interceptors

## Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9

### Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

App runs at `http://localhost:5173`

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── components/
│   ├── layout/        # Layout, Navbar
│   └── ui/            # Reusable UI components (Button, etc.)
├── hooks/             # Custom React hooks
├── lib/               # Axios instance & config
├── pages/             # Page-level components
├── routes/            # Route definitions
├── store/             # Zustand global stores
│   ├── authStore.ts   # Auth state (persisted)
│   └── uiStore.ts     # UI state (sidebar, toasts)
└── types/             # TypeScript type definitions
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:8000/api` |

## State Management

Global state is managed with Zustand:

- **`authStore`** — user session, token, authentication status (persisted to `localStorage`)
- **`uiStore`** — sidebar open/close, toast notifications (in-memory only)

## Path Alias

`@/` resolves to `src/` — use instead of relative imports:

```ts
import { useAuthStore } from '@/store/authStore'
```
