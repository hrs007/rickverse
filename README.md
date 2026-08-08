# Rickverse

A polished reference project with a modern React stack: **React 19 + TypeScript, React Router, TanStack Query, Zustand, Axios, and Tailwind CSS v4**, wired up against a real public API.

**Data source:** [rickandmortyapi.com](https://rickandmortyapi.com) — a free public REST API of Rick and Morty characters, episodes, and locations.

## What it does

- Browse a paginated grid of characters, live from the API
- Debounced search-by-name, plus status / gender / species filters (all synced to server requests)
- Character detail page with stats and the episodes they appeared in
- "Roster" (favorites) page — pick characters into a list that **persists in localStorage** via Zustand's `persist` middleware
- Loading, error, and empty states designed intentionally rather than left as afterthoughts
- A cohesive dark, sci-fi "interdimensional scanner" visual identity — portal-ring avatar frames, scanline hover textures, status-pulse dots, monospace data readouts

## Stack, and where each piece lives

| Tool | Purpose | Where |
|---|---|---|
| **React Router** | Client-side routing (`/`, `/character/:id`, `/favorites`) | `src/App.tsx` |
| **TanStack Query** | Server-state fetching, caching, pagination, loading/error states | `src/hooks/useCharacters.ts`, provider in `src/main.tsx` |
| **Axios** | HTTP client with a shared instance + error interceptor | `src/api/client.ts`, `src/api/characters.ts` |
| **Zustand** | Client state: favorites (persisted) and filter/search UI state | `src/store/useFavoritesStore.ts`, `src/store/useFilterStore.ts` |
| **Tailwind CSS v4** | Styling, using the new CSS-first `@theme` token system (no `tailwind.config.js` needed) | `src/index.css` |

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL. To produce a production build:

```bash
npm run build
npm run preview
```