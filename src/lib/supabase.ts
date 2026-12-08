import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export interface Title {
  id: string;
  title: string;
  description: string;
  kind: 'movie' | 'series';
  year: number | null;
  rating: string | null;
  match_score: number;
  duration: string | null;
  genres: string[];
  badge: string | null;
  backdrop_url: string | null;
  poster_url: string | null;
  featured: boolean;
  sort_order: number;
}

export interface MyListRow {
  id: string;
  title_id: string;
  titles: Title | Title[];
}
