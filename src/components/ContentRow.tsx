import { useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ChevronDown, Play, Plus } from 'lucide-react';
import type { Title } from '@/lib/supabase';

interface RowProps {
  title: string;
  items: Title[];
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onOpenDetails: (t: Title) => void;
}

export function ContentRow({ title, items, savedIds, onToggleSave, onOpenDetails }: RowProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = useState({ atStart: true, atEnd: false });

  if (items.length === 0) return null;

  const updateScrollState = () => {
    const el = scroller.current;
    if (!el) return;
    setScrollState({
      atStart: el.scrollLeft < 10,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 10,
    });
  };

  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' });
  };

  return (
    <section className="relative group/row mb-8 md:mb-12">
      <h2 className="text-white text-lg md:text-2xl font-semibold px-4 md:px-12 mb-3 flex items-center gap-2">
        {title}
        <span className="text-red-500 text-xs font-bold opacity-0 group-hover/row:opacity-100 transition-opacity">
          Explore All ›
        </span>
      </h2>

      <div className="relative">
        {!scrollState.atStart && (
          <button
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            className="absolute left-0 top-0 bottom-0 z-10 w-8 md:w-12 bg-black/50 hover:bg-black/70 items-center justify-center hidden group-hover/row md:flex transition-colors"
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>
        )}
        {!scrollState.atEnd && (
          <button
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
            className="absolute right-0 top-0 bottom-0 z-10 w-8 md:w-12 bg-black/50 hover:bg-black/70 items-center justify-center hidden group-hover/row md:flex transition-colors"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>
        )}

        <div
          ref={scroller}
          onScroll={updateScrollState}
          className="flex gap-2 overflow-x-auto scrollbar-hide px-4 md:px-12 scroll-smooth"
        >
          {items.map((item) => {
            const saved = savedIds.has(item.id);
            return (
              <div
                key={item.id}
                className="relative shrink-0 w-[45vw] sm:w-[30vw] md:w-[22vw] lg:w-[17vw] xl:w-[14.5vw] group/card"
              >
                <button
                  onClick={() => onOpenDetails(item)}
                  className="block w-full text-left focus:outline-none"
                >
                  <div className="relative rounded-md overflow-hidden bg-neutral-800 aspect-[2/3] transition-transform duration-300 group-hover/card:scale-[1.03] group-hover/card:shadow-2xl">
                    {item.poster_url ? (
                      <img
                        src={item.poster_url}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-500 text-sm">
                        {item.title}
                      </div>
                    )}

                    {item.badge && (
                      <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wide">
                        {item.badge}
                      </span>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity" />

                    <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 translate-y-2 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-300">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center hover:bg-white/80 transition-colors">
                          <Play className="w-3.5 h-3.5 text-black fill-black ml-0.5" />
                        </span>
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSave(item.id);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.stopPropagation();
                              e.preventDefault();
                              onToggleSave(item.id);
                            }
                          }}
                          className="w-7 h-7 rounded-full border border-white/50 flex items-center justify-center hover:border-white transition-colors cursor-pointer"
                          aria-label={saved ? 'Remove from My List' : 'Add to My List'}
                        >
                          {saved ? (
                            <Check className="w-3.5 h-3.5 text-white" />
                          ) : (
                            <Plus className="w-3.5 h-3.5 text-white" />
                          )}
                        </span>
                        <span className="ml-auto w-7 h-7 rounded-full border border-white/50 flex items-center justify-center hover:border-white transition-colors">
                          <ChevronDown className="w-3.5 h-3.5 text-white" />
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="text-green-500 font-bold">{item.match_score}% Match</span>
                        <span className="border border-white/40 text-gray-200 px-1">
                          {item.rating}
                        </span>
                        <span className="text-gray-300">{item.duration}</span>
                      </div>
                      <div className="text-gray-300 text-[11px] mt-1 truncate">
                        {item.genres.join(' • ')}
                      </div>
                    </div>
                  </div>
                </button>

                <p className="text-gray-300 text-xs md:text-sm mt-2 truncate px-0.5 group-hover/card:text-white transition-colors">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
