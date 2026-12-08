import { useMemo, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ContentRow } from '@/components/ContentRow';
import { DetailModal } from '@/components/DetailModal';
import { useCatalog, useMyListIds } from '@/hooks/useCatalog';
import type { Title } from '@/lib/supabase';

function Footer() {
  const links = ['Audio Description', 'Help Center', 'Gift Cards', 'Media Center', 'Privacy', 'Contact Us'];
  return (
    <footer className="px-4 md:px-12 py-12 text-gray-500 text-sm border-t border-white/5 mt-8">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {links.map((l) => (
          <a key={l} href="#" onClick={(e) => e.preventDefault()} className="hover:text-gray-300 transition-colors">
            {l}
          </a>
        ))}
      </div>
      <p>© 2026 Filmflix — a demo streaming experience</p>
    </footer>
  );
}

export default function App() {
  const { titles, loading, error } = useCatalog();
  const { ids: savedIds, toggle } = useMyListIds();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Title | null>(null);

  const byGenre = (genre: string) => titles.filter((t) => t.genres.includes(genre));

  const rows = useMemo(() => {
    if (titles.length === 0) return [];
    const top10 = [...titles].sort((a, b) => b.match_score - a.match_score).slice(0, 10);
    return [
      { key: 'top10', title: 'Top 10 Today', items: top10 },
      { key: 'trending', title: 'Trending Now', items: titles.slice(0, 12) },
      { key: 'new', title: 'New Releases', items: titles.filter((t) => t.year !== null && t.year >= 2025) },
      { key: 'scifi', title: 'Sci-Fi & Beyond', items: byGenre('Sci-Fi') },
      { key: 'thrillers', title: 'Edge-of-Your-Seat Thrillers', items: byGenre('Thriller') },
      { key: 'drama', title: 'Award-Winning Dramas', items: byGenre('Drama') },
      { key: 'comedy', title: 'Comedies', items: byGenre('Comedy') },
      { key: 'docs', title: 'Documentaries', items: byGenre('Documentary') },
    ].filter((r) => r.items.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [titles]);

  const savedTitles = titles.filter((t) => savedIds.has(t.id));

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return titles.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.genres.some((g) => g.toLowerCase().includes(q)) ||
        (t.kind === 'series' ? 'series' : 'movie').includes(q)
    );
  }, [titles, query]);

  const heroTitles = useMemo(() => titles.filter((t) => t.featured).slice(0, 3), [titles]);

  return (
    <div className="min-h-screen bg-[#141414] font-sans">
      <Navbar query={query} onQueryChange={setQuery} />

      {searchResults ? (
        <main className="pt-24 px-4 md:px-12 pb-16 min-h-screen">
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-6">
            {searchResults.length > 0
              ? `Results for "${query}"`
              : `No matches for "${query}" — try a different title or genre`}
          </h2>
          {searchResults.length > 0 && (
            <div className="flex flex-wrap gap-4">
              {searchResults.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className="w-[45vw] sm:w-[30vw] md:w-[22vw] lg:w-[17vw] xl:w-[14.5vw] text-left group/card"
                >
                  <div className="rounded-md overflow-hidden bg-neutral-800 aspect-[2/3] transition-transform duration-300 group-hover/card:scale-[1.03]">
                    {item.poster_url && (
                      <img
                        src={item.poster_url}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <p className="text-gray-300 text-xs md:text-sm mt-2 truncate group-hover/card:text-white">
                    {item.title}
                  </p>
                </button>
              ))}
            </div>
          )}
        </main>
      ) : (
        <main>
          {error && (
            <div className="pt-28 px-4 md:px-12">
              <p className="text-red-500">{error}</p>
            </div>
          )}
          {loading && (
            <div className="pt-40 text-center text-gray-400 animate-pulse text-lg">
              Loading Filmflix…
            </div>
          )}
          {!loading && !error && (
            <>
              <Hero titles={heroTitles} onOpenDetails={setSelected} />
              <div className="relative z-10 -mt-16 md:-mt-24 pb-4">
                <ContentRow
                  title="My List"
                  items={savedTitles}
                  savedIds={savedIds}
                  onToggleSave={toggle}
                  onOpenDetails={setSelected}
                />
                {rows.map((row) => (
                  <ContentRow
                    key={row.key}
                    title={row.title}
                    items={row.items}
                    savedIds={savedIds}
                    onToggleSave={toggle}
                    onOpenDetails={setSelected}
                  />
                ))}
              </div>
              <Footer />
            </>
          )}
        </main>
      )}

      {selected && (
        <DetailModal
          item={selected}
          saved={savedIds.has(selected.id)}
          onToggleSave={toggle}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
