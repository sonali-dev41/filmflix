import { useEffect, useState } from 'react';
import { ChevronDown, Info, Play } from 'lucide-react';
import type { Title } from '@/lib/supabase';

interface HeroProps {
  titles: Title[];
  onOpenDetails: (t: Title) => void;
}

export function Hero({ titles, onOpenDetails }: HeroProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (titles.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % titles.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [titles.length]);

  if (titles.length === 0) return <div className="h-[62vw] max-h-[88vh] min-h-[480px]" />;
  const hero = titles[index];

  return (
    <section className="relative h-[62vw] max-h-[88vh] min-h-[480px] w-full">
      {titles.map((t, i) => (
        <img
          key={t.id}
          src={t.backdrop_url ?? ''}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-1000 ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#141414] to-transparent" />

      <div className="absolute bottom-[22%] left-4 md:left-12 right-4 max-w-2xl">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-red-600 font-black text-xl tracking-tighter uppercase">F</span>
          <span className="text-gray-200 text-xs md:text-sm tracking-[0.35em] uppercase">
            {hero.kind === 'series' ? 'Series' : 'Film'}
          </span>
        </div>

        <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-black leading-[1.05] mb-4 drop-shadow-lg">
          {hero.title}
        </h1>

        <div className="flex items-center gap-3 text-sm md:text-base mb-4 text-gray-200">
          {hero.badge && (
            <span className="text-red-500 font-bold text-xs md:text-sm tracking-wide">
              {hero.badge}
            </span>
          )}
          <span>{hero.year}</span>
          {hero.rating && (
            <span className="border border-gray-400/60 px-1.5 text-xs">{hero.rating}</span>
          )}
          <span>{hero.duration}</span>
        </div>

        <p className="text-gray-200 text-sm md:text-lg leading-relaxed mb-6 drop-shadow line-clamp-3 max-w-xl">
          {hero.description}
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenDetails(hero)}
            className="flex items-center gap-2 bg-white text-black font-semibold px-6 md:px-8 py-2.5 rounded-sm hover:bg-white/80 transition-colors"
          >
            <Play className="w-5 h-5 fill-black" />
            Play
          </button>
          <button
            onClick={() => onOpenDetails(hero)}
            className="flex items-center gap-2 bg-gray-500/60 text-white font-semibold px-6 md:px-8 py-2.5 rounded-sm hover:bg-gray-500/40 transition-colors backdrop-blur-sm"
          >
            <Info className="w-5 h-5" />
            More Info
          </button>
        </div>
      </div>

      <div className="absolute bottom-6 right-4 md:right-12 flex items-center gap-3">
        {titles.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setIndex(i)}
            aria-label={`Show ${t.title}`}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === index ? 'w-8 bg-white' : 'w-4 bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
        <button
          className="hidden md:flex items-center justify-center w-9 h-9 border-2 border-white/50 rounded-full text-white hover:border-white transition-colors ml-2"
          aria-label="More details"
          onClick={() => onOpenDetails(hero)}
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
