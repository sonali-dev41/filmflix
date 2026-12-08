# Project memory

## Product intent & audience

- Netflix-style streaming site clone (browse experience, not actual video playback).
- Audience: users familiar with Netflix UX — expects dark streaming interface, rows, search, personalization.
- Scope: hero banner, content rows, detail popup, search, persistent "My List", footer.

## Brand personality & voice

- Classic Netflix-inspired identity: dark UI, red brand accents.
- Confident, entertainment-forward tone; UI copy mimics streaming platform conventions (e.g., "Top 10 Today", match score).

## Visual design & UX direction

- Dark theme with red accent branding; full-bleed hero banner that auto-rotates between 3 featured titles with Play / More Info CTAs.
- Horizontally scrolling content rows with arrow controls; cards reveal hover state with match score, maturity rating, and quick actions (+ add, like, info).
- Modal detail popup with description, genres, Play / add-to-list / like buttons.
- Top-bar search with as-you-type filtering across title, genre, and type.
- Hiding-scrollbar utility + custom animations defined in project CSS.
- Catalog artwork uses real license-free photography; 28 fictional titles seeded (genres: Sci-Fi, Thrillers, Comedies, Documentaries, etc.).

## Decisions, constraints & rationale

- Vite + React + JSX + Tailwind; lucide-react icons; `@/` path alias.
- Supabase backs the catalog and My List so saved items persist across reloads; env variable names were verified before wiring.
- Titles are fictional to avoid trademark/copyright issues while using real photography for artwork.
- Global UX/content guidelines live in `.bolt/prompt` and are followed.

## Open questions & assumptions

- Play buttons currently navigate to a detail view; actual video playback is out of scope — confirm if a player (e.g., trailer embed) is desired.
- Auth is not implemented; My List works without user accounts (single shared data set) — clarify if per-user lists are needed.
- Row ordering and "Top 10" ranking logic are static/seeded, not dynamic popularity.