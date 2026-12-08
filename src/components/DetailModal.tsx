import { useEffect } from 'react';
import { Check, Play, Plus, ThumbsUp, X } from 'lucide-react';
import type { Title } from '@/lib/supabase';

interface DetailModalProps {
  item: Title;
  saved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export function DetailModal({ item, saved, onToggleSave, onClose }: DetailModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/70 px-4 py-8 md:py-12"
      onClick={onClose}
    >
      <div
        className="relative mx-auto w-full max-w-3xl bg-[#181818] rounded-lg overflow-hidden shadow-2xl animate-[fadeIn_0.25s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#181818]/90 flex items-center justify-center text-white hover:bg-[#282828] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative aspect-video">
          {item.backdrop_url && (
            <img
              src={item.backdrop_url}
              alt={item.title}
              className="w-full h-full object-cover object-top"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/30 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="text-white text-3xl md:text-5xl font-black mb-4 drop-shadow-lg">
              {item.title}
            </h2>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 bg-white text-black font-semibold px-6 py-2 rounded-sm hover:bg-white/80 transition-colors">
                <Play className="w-5 h-5 fill-black" />
                Play
              </button>
              <button
                onClick={() => onToggleSave(item.id)}
                aria-label={saved ? 'Remove from My List' : 'Add to My List'}
                className="w-10 h-10 rounded-full border-2 border-white/50 flex items-center justify-center text-white hover:border-white transition-colors bg-black/30"
              >
                {saved ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>
              <button
                aria-label="Like"
                className="w-10 h-10 rounded-full border-2 border-white/50 flex items-center justify-center text-white hover:border-white transition-colors bg-black/30"
              >
                <ThumbsUp className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 text-sm mb-4">
              <span className="text-green-500 font-bold">{item.match_score}% Match</span>
              <span className="text-gray-300">{item.year}</span>
              {item.rating && (
                <span className="border border-gray-500 px-1.5 text-gray-300 text-xs">
                  {item.rating}
                </span>
              )}
              <span className="text-gray-300">{item.duration}</span>
              <span className="border border-gray-500 px-1.5 text-gray-300 text-xs rounded-sm">
                HD
              </span>
            </div>
            <p className="text-white leading-relaxed">{item.description}</p>
          </div>

          <div className="text-sm space-y-3">
            <p className="text-gray-300">
              <span className="text-gray-500">Genres: </span>
              {item.genres.join(', ')}
            </p>
            <p className="text-gray-300">
              <span className="text-gray-500">Type: </span>
              {item.kind === 'series' ? 'Series' : 'Film'}
            </p>
            <p className="text-gray-300">
              <span className="text-gray-500">This title is: </span>
              {item.match_score >= 93 ? 'Exciting, Bingeworthy' : 'Suspenseful, Atmospheric'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
