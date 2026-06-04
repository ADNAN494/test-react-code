# Wello Frontend

Mental health companion app built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 16** — React framework with App Router & SSR
- **React 19** + **TypeScript 6**
- **Tailwind CSS v4** — utility-first styling (CSS-based config)
- **Zustand v5** — global state management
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
cp .env.example .env.local

# Start development server
npm run dev
```

App runs at `http://localhost:3000`

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx     # Root layout (Navbar + main wrapper)
│   ├── page.tsx       # Home page
│   ├── not-found.tsx  # 404 page
│   └── globals.css    # Tailwind base styles + theme
├── components/
│   ├── layout/        # Navbar
│   └── ui/            # Reusable UI components (Button, etc.)
├── hooks/             # Custom React hooks
├── lib/               # Axios instance & config
├── store/             # Zustand global stores
│   ├── authStore.ts   # Auth state (persisted)
│   └── uiStore.ts     # UI state (sidebar, toasts)
└── types/             # TypeScript type definitions
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:8000/api` |

## State Management

Global state is managed with Zustand:

- **`authStore`** — user session, token, authentication status (persisted to `localStorage`)
- **`uiStore`** — sidebar open/close, toast notifications (in-memory only)

## Path Alias

`@/` resolves to `src/` — use instead of relative imports:

```ts
import { useAuthStore } from '@/store/authStore'
```
