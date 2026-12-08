/*
# Create catalog and my_list tables (single-tenant, no auth)

1. New Tables
- `titles` — the streaming catalog: movies and shows
  - `id` (uuid, primary key)
  - `title` (text, not null) — display name
  - `description` (text, not null) — synopsis shown in the detail view
  - `kind` (text, not null) — 'movie' or 'series'
  - `year` (integer) — release year
  - `rating` (text) — maturity rating (e.g. 'TV-MA')
  - `match_score` (integer) — percentage match shown in the UI
  - `duration` (text) — runtime or seasons text
  - `genres` (text array) — genre tags
  - `badge` (text) — optional label like 'NEW EPISODES' or 'Recently added'
  - `backdrop_url` (text) — wide image for the hero banner
  - `poster_url` (text) — card image
  - `logo_url` (text) — optional title treatment image
  - `featured` (boolean) — whether it can appear as the hero banner
  - `sort_order` (integer) — manual ordering within rows
  - `created_at` (timestamp)
- `my_list` — saved titles
  - `id` (uuid, primary key)
  - `title_id` (uuid, references `titles`, unique) — one row per saved title
  - `created_at` (timestamp)

2. Security
- Enable RLS on both tables.
- Grant SELECT on `titles` and full CRUD on `my_list` to `anon` + `authenticated` (no sign-in in this app, so the anon role is the app's role).
- Policies allow public read of the catalog and full CRUD on `my_list` because this is an intentionally shared, single-tenant demo.

3. Notes
- Catalog data is seeded separately by a follow-up migration.
- `title_id` unique constraint prevents duplicate saves.
*/

CREATE TABLE IF NOT EXISTS titles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  kind text NOT NULL DEFAULT 'movie' CHECK (kind IN ('movie', 'series')),
  year integer,
  rating text,
  match_score integer DEFAULT 90,
  duration text,
  genres text[] NOT NULL DEFAULT '{}',
  badge text,
  backdrop_url text,
  poster_url text,
  logo_url text,
  featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS my_list (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_id uuid NOT NULL UNIQUE REFERENCES titles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE titles ENABLE ROW LEVEL SECURITY;
ALTER TABLE my_list ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON titles TO anon, authenticated;
GRANT SELECT, INSERT, DELETE ON my_list TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read catalog" ON titles;
CREATE POLICY "Public can read catalog" ON titles
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read my list" ON my_list;
CREATE POLICY "Public can read my list" ON my_list
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can add to my list" ON my_list;
CREATE POLICY "Public can add to my list" ON my_list
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Public can remove from my list" ON my_list;
CREATE POLICY "Public can remove from my list" ON my_list
FOR DELETE TO anon, authenticated USING (true);